# Lawmatics GTM Event Listener

**Free Google Tag Manager listener for Lawmatics tracking.** It fires `lawmatics_form_submit` for form submits and `lawmatics_booking_complete` for scheduler bookings, once, on your thank-you page, so you can track real Lawmatics leads in GA4, Google Ads and Meta without fake registrations.

![Lawmatics GTM Event Listener](docs/banner.png)

**Full guide, install video and copy button:** https://mdniamul.com/gtm-event-listeners/lawmatics-gtm-listener/

---

## Why this exists

Many Lawmatics listeners fire on any message from the Lawmatics iframe, or on the iframe load. Lawmatics sends load and resize messages all the time, so opening the popup counts as a registration. One law firm's Meta account showed 886 CompleteRegistration events for 1 real Lawmatics record.

After a **successful** submit, and only when a Redirect Link is set, Lawmatics sends `{type: 'redirect', url: '...'}` from `https://app.lawmatics.com` and moves the page. This listener reacts only to that message, saves a one-time flag, and pushes the event on the thank-you page:

```js
{
  event: 'lawmatics_form_submit',   // or 'lawmatics_booking_complete'
  form_type: 'form',
  page_path: '/thank-you-webinar/'
}
```

Built-in safety:

- Exact origin check (`https://app.lawmatics.com`), only the redirect success message counts
- Popup opens, iframe loads and resize messages push nothing
- Fires once on the thank-you page; refresh or a direct visit pushes nothing
- Never sends answers, email or phone

## Install in 6 steps

1. In **Lawmatics**, set a **Redirect Link** on your form and scheduler, pointing to your own thank-you page.
2. **GTM → Tags → New → Custom HTML.** Paste [`lawmatics-gtm-listener.html`](lawmatics-gtm-listener.html).
3. Trigger: **All Pages** (it must run on the form page and the thank-you page). Save.
4. **Triggers → New → Custom Event**: `lawmatics_form_submit` and `lawmatics_booking_complete`.
5. Fire your **GA4 event**, **Google Ads conversion** and **Meta** CompleteRegistration / Schedule on those triggers.
6. **Preview**: submit a test entry, check the event fires once on the thank-you page, then **Publish**.

## Files

| File | What it is |
|---|---|
| `lawmatics-gtm-listener.html` | Ready to paste into a GTM Custom HTML tag |
| `lawmatics-gtm-listener.js` | Same code without the `<script>` tags |
| `examples/sample-datalayer-output.json` | What the pushes look like |

## Videos

- Install the free code: https://mdniamul.com/gtm-event-listeners/lawmatics-gtm-listener/#install-video
- What the advanced version collects: https://mdniamul.com/gtm-event-listeners/lawmatics-gtm-listener/#advanced

## Need more data? Advanced version

The **advanced version** adds email, phone and name from Redirect Link merge fields (SHA-256 hashed at once, raw values removed from the URL), hashed city, state, zip and country, funnel and conversion labels, the Lawmatics form ID, first and last touch UTMs, every ad click ID, first-party cookies, IP location, a stable external_id, `lawmatics_page_view` and an `event_id` for browser + server deduplication. Ready for Google Ads Enhanced Conversions, Meta CAPI, TikTok Events API and server-side GTM.

It comes with a setup video, a PDF guide and a GTM import file in your client portal. Price on request:

- WhatsApp: https://api.whatsapp.com/send?phone=8801776485758
- Book a call: https://calendly.com/mdniamul
- All listeners: https://mdniamul.com/gtm-event-listeners/

Want another form tracked? Try the free [form tracking listener generator](https://mdniamul.com/free-form-tracking-listener-generator/). Want it done for you? See my [Google Ads tracking specialist](https://mdniamul.com/google-ads-tracking-specialist/) and [server-side tracking service](https://mdniamul.com/server-side-tracking-service/) pages.

## Troubleshooting

- **Nothing fires:** the form or scheduler has no Redirect Link, or the tag does not run on the thank-you page.
- **Booking shows as a form:** use a thank-you URL with words like `intro-call` or `booking`.
- **See what Lawmatics sends:** `window.addEventListener('message', e => { if (String(e.origin).includes('lawmatics')) console.log(e.origin, e.data); });`

## About

Built by **[MD Niamul](https://mdniamul.com)**, GoHighLevel & AI Agent Automation, Marketing Attribution and Server-Side Tracking Specialist. Founder of Digital Soldier Agency and official Stape partner.

[Website](https://mdniamul.com) · [Free GTM listeners](https://mdniamul.com/gtm-event-listeners/) · [Book a call](https://calendly.com/mdniamul) · [LinkedIn](https://linkedin.com/in/mdniamul)

## License

MIT. Free to use on your own and your clients' sites. See [LICENSE](LICENSE). Lawmatics is a trademark of its owner. This project is not made by Lawmatics.
