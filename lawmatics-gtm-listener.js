/* Lawmatics listener by MD Niamul - mdniamul.com */
/* Free basic version for Lawmatics forms and schedulers embedded as an iframe.
   After a successful submit, and only when a Redirect Link is set on the form
   or scheduler, Lawmatics sends {type:'redirect', url:'...'} from
   https://app.lawmatics.com and moves the page to that URL. This listener saves
   a one-time flag on that message and pushes the event on the thank-you page
   Lawmatics sends the visitor to: lawmatics_form_submit for forms,
   lawmatics_booking_complete for bookings. Popup opens, iframe loads and
   resize messages push nothing. Refresh or a direct visit to the thank-you
   page pushes nothing. It never sends answers, email or phone. */
(function () {
  if (window.__mdnLawmaticsListener) return; // tag fired twice: keep one copy
  window.__mdnLawmaticsListener = true;
  window.dataLayer = window.dataLayer || [];

  var ORIGIN = 'https://app.lawmatics.com';
  var BOOKING_WORDS = /(intro-?call|book-a-call|consultation|appointment|schedul|booking)/i;
  var KEY = 'mdn_lm_basic_pending';

  function path(u) {
    try { var p = new URL(u, location.href).pathname.toLowerCase(); return p.charAt(p.length - 1) === '/' ? p : p + '/'; } catch (e) { return ''; }
  }
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; } }
  function write(v) { try { localStorage.setItem(KEY, JSON.stringify(v.slice(-10))); } catch (e) {} }
  function iframeSrc(source) {
    var f = document.getElementsByTagName('iframe');
    for (var i = 0; i < f.length; i++) { try { if (f[i].contentWindow === source) return f[i].src || ''; } catch (e) {} }
    return '';
  }

  // 1) Thank-you page: push the saved success once, then remove it
  var here = path(location.href), list = read(), now = Date.now(), keep = [];
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    if (!c || now - c.t > 30 * 60 * 1000) continue;                 // older than 30 minutes: drop
    if (c.p === here) {
      window.dataLayer.push({ event: c.k === 'booking' ? 'lawmatics_booking_complete' : 'lawmatics_form_submit', form_type: c.k, page_path: location.pathname });
    } else keep.push(c);
  }
  write(keep);

  // 2) Lawmatics success message: save the flag (the page is about to change)
  var last = 0;
  window.addEventListener('message', function (e) {
    if (e.origin !== ORIGIN) return;
    var d = e.data;
    if (!d || typeof d !== 'object' || d.type !== 'redirect' || typeof d.url !== 'string' || !d.url) return;
    if (Date.now() - last < 3000) return;                            // same success twice: once
    last = Date.now();
    var kind = (BOOKING_WORDS.test(d.url) || /schedul|booking|appointment/i.test(iframeSrc(e.source))) ? 'booking' : 'form';
    var l = read();
    l.push({ p: path(d.url), k: kind, t: Date.now() });
    write(l);
  });
})();
