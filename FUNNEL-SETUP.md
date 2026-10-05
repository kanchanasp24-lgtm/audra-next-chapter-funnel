# Crafting Your Next Chapter: Lead Magnet Funnel

Setup guide for Dr. Audra and her VA / tech team.

---

## 1. The funnel at a glance

```
LinkedIn · Instagram · Facebook · Substack · BNI · Land of the Good · Referrals
                                │
                                ▼
          index.html ─ Free guide opt-in (name + email + "where did we meet?")
                                │  → CC360 contact created, tagged, nurture starts
                                ▼
          thank-you.html ─ Guide delivered · "Are you in a transition?" message
                                │  · bridge offer: join for first month
                                ▼
          join.html ─ The offer page ("Apply")
              ├─ Pay first month ──────────────┐
              ├─ Upsell: 3-month package ──────┤──▶ welcome.html (Audra's welcome letter + text to say hi)
              └─ "Start a conversation" form ──▶ applied.html (personal audio/video reply, no discovery call)
                    └─ FAQ → tiny link at the very bottom → VA's Calendly (only if they truly need a call)

          guide.html ─ The lead magnet itself (fill in on screen, or save as PDF)
```

| File | Purpose | Indexed by Google? |
|---|---|---|
| `index.html` | Opt-in landing page, the main SEO page | Yes |
| `join.html` | Offer, pricing, 3-month upsell, application, FAQ | Yes |
| `thank-you.html` | After opt-in | No (noindex) |
| `applied.html` | After the application form | No |
| `welcome.html` | After purchase (set as the CC360 order-form success page) | No |
| `guide.html` | The free guide | No (so it stays gated) |
| `privacy.html`, `terms.html` | Legal templates. **Have these reviewed before launch** | No |

---

## 2. Before launch: fill in these values

Everything is in **one place**: the top of `assets/js/funnel.js`.

| Setting | What to paste |
|---|---|
| `leadWebhook` | CC360 inbound-webhook URL for the guide opt-in (see §3) |
| `applicationWebhook` | CC360 inbound-webhook URL for the application form |
| `checkoutMonthly` | CC360 order-form URL for the first month |
| `checkoutThreeMonth` | CC360 order-form URL for the 3-month package |
| `priceMonthly` / `priceThreeMonth` | Display prices, e.g. `"$97"`. **Currently show "$—"** |
| `calendlyUrl` | VA's Calendly link (hidden on the page until filled in) |
| `textNumber` | Audra's number for "text me to say hi", digits only, e.g. `13105551234` (hidden until filled in) |
| `qualifierVideoUrl` | Optional YouTube/Vimeo embed or .mp4 of the "Are you in a transition?" message |

**Also replace:**
- **Audra's photo.** In `index.html`, search for `REPLACE with Audra's photo` and save the photo as `assets/img/dr-audra-verrier.jpg`.
- **Community photos.** In `join.html`, search for `REPLACE the gradient placeholders`.
- **Social links.** All pages point to `@audraverrier` on Instagram, LinkedIn (`/in/audraverrier`), Facebook and Substack (`audraverrier.substack.com`). Confirm each URL is correct.
- **Domain.** Canonical URLs, the sitemap and social tags assume `https://audraverrier.com/`. If the funnel lives somewhere else (e.g. `go.audraverrier.com`), find and replace `https://audraverrier.com/`.

> While the webhook and checkout values are empty, the funnel runs in **preview mode**: forms skip sending and just move to the next page, and checkout buttons go straight to `welcome.html`. That makes it easy to click through.

---

## 3. CC360 / HighLevel wiring

### Forms → CC360
1. **Automation → Workflows → New → Trigger: Inbound Webhook.** Copy the URL into `leadWebhook`.
2. Submit a test from `index.html`, then in the trigger click **Fetch sample** and map the fields:
   `first_name`, `email`, `heard_from`, `utm_source`, `utm_medium`, `utm_campaign`, `ref`, `tags`.
3. Action **Create/Update Contact** → add tag `lead: next chapter guide` + the source tag sent in `tags`.
4. Repeat with a second workflow for `applicationWebhook`. Extra fields: `last_name`, `phone`, `city`, `state`, `social_media`, `linkedin_url`, `business_info`, `transition_status`, `vision_goals`, `vision_morning`, `vision_daily`, `vision_weekly`, `vision_life_feels`, `vision_work_is`, `vision_highest_self`, `referred_by`, `sms_consent`, `documents` (files).
   - Create matching **custom fields** in CC360 for the vision answers so Audra can read them on the contact record.
   - **File uploads:** test that resumes arrive through the webhook. If they don't, replace the form in `join.html` (`#apply`) with a CC360 native form embed that has a File Upload field, and keep the same questions.

### Checkout
- Build two **order forms** (monthly subscription; 3-month payment plan) and add a custom field **"Who can I thank for the referral?"** to each. You asked for this on the checkout.
- Set each order form's success / redirect URL to `welcome.html`.
- The funnel passes `utm_source` / `ref` along to the checkout URL, so purchases can be tagged by source.

### Contact tags (sent automatically)
`lead: next chapter guide` · `lead: application` · `source: linkedin` · `source: instagram` · `source: facebook` · `source: whatsapp` · `source: substack` · `source: land of the good` · `source: bni` · `source: referral` · `source: other` · `source: direct`
Add manually or by workflow: `referral: <name>` (from the referral field), `member: monthly`, `member: 3-month`, `substack cohort`.

### Pipeline: "Next Chapter Journey"
| Stage | Moves here when… |
|---|---|
| New Lead | Downloads the guide |
| Conversation | Submits the application form |
| Stage One | Monthly member, 3-week cohort, or one course (under $300/mo) |
| Stage Two | 3+ months, retreat, or 1-2-1 sessions |
| Stage Three | 6–12 month programs (future) |
| Alumni | Transitioned out → WhatsApp + LinkedIn alumni community |

### Notifications
- New lead / application → internal email to **hi@audraverrier.com** + task for the VA: *"Warm welcome call / text within 1 business day."*
- New application → task for Audra: *"Record a 1–2 min audio/video reply."* No discovery call.

---

## 4. Nurture email sequence (after guide opt-in). Drafts for approval

Send from Dr. Audra, plain-text style. Stop the sequence when the contact purchases.

**Email 1 · Immediately**
**Subject:** Your Next Chapter Starter Guide is here ✨
> Hi {{contact.first_name}},
>
> Welcome! Here is your Next Chapter Starter Guide: **[Open your guide]**
>
> A tip before you dive in: don't rush. Pour a cup of tea, start with Chapter One, and be honest about where you are. There are no right answers, only yours.
>
> Over the next few days I'll send a few short notes to help you get the most from it.
>
> Yours in solidarity,
> Dr. Audra

**Email 2 · Day 2**
**Subject:** You're not lost. You're in the messy middle.
> Hi {{contact.first_name}},
>
> One thing I hear again and again from the women I work with: *"I should have this figured out by now."*
>
> You don't. Nobody does. The messy middle isn't a sign you've failed. It's a sign that the life you built for an earlier version of yourself doesn't fit who you're becoming.
>
> Did you try the transition self-check in Chapter One? Hit reply and tell me what you noticed. I read every reply.
>
> Dr. Audra

**Email 3 · Day 4**
**Subject:** The story that keeps you small
> Hi {{contact.first_name}},
>
> "It's too late." "Who am I to want more?" "Just be grateful."
>
> Chapter Two of your guide is about these stories. They once kept you safe. They don't have to keep you small.
>
> Here's what Shivani shared after working with me: *"I cut through layers of fog and self-doubt and the warm and friendly group environment gave me lots of joyous momentum."*
>
> That's what happens when you stop doing this work alone.
>
> Dr. Audra

**Email 4 · Day 6 (the invitation)**
**Subject:** Want to craft your next chapter together?
> Hi {{contact.first_name}},
>
> The guide is a beautiful start. If you'd love support turning it into a real plan, I'd love to welcome you into **Crafting Your Next Chapter**, my membership and coaching cohort for purpose-driven women in the messy middle.
>
> - Live small-group cohort calls with me on Google Meet
> - Guided content in your portal and inbox
> - A warm, inclusive circle of women who get it
>
> You can start with just one month: **[Join for your first month]**
> Or go deeper with the 3-month package, which adds two private 45-minute sessions with me and a LinkedIn audit.
>
> Dr. Audra

**Email 5 · Day 9**
**Subject:** Is it the right time? (an honest answer)
> Hi {{contact.first_name}},
>
> If you're wondering whether now is the right time: there will never be a perfectly quiet season. Your next chapter is built in the middle of real life, around the school pickups, the caregiving and the full calendar.
>
> That's exactly why our community exists.
>
> If you have a question first, just reply to this email. I'll answer you personally, often with a quick voice or video message. No sales calls, I promise.
>
> **[See everything included]**
>
> Dr. Audra

**Email 6 · Day 14 (last call, then move to the regular newsletter)**
**Subject:** One small step, {{contact.first_name}}
> Chapter Five of your guide ends with one grounded step. If yours is finding your circle, the doors are open: **[Join Crafting Your Next Chapter]**
>
> Either way, I'm cheering for you.
> Dr. Audra

---

## 5. SMS / no-show reminders. Drafts for approval

*Only send to contacts who opted in to SMS. Include STOP language on the first message.*

**Cohort call reminders (members)**
- **24 hours before:** `Hi {{first_name}}! Our Crafting Your Next Chapter call is tomorrow at {{time}}. Here's your link: {{meet_link}}. Bring one question you're sitting with 💛 - Dr. Audra. Reply STOP to opt out.`
- **1 hour before:** `See you in 1 hour, {{first_name}}! {{meet_link}}`
- **Missed call (2 hours after):** `We missed you today, {{first_name}}! The notes and next steps are in your portal. No catch-up needed, just pick up where you are. 💛`

**VA call reminders (Calendly, only when someone truly needs a call)**
- **Booked:** `Hi {{first_name}}, you're booked with Dr. Audra's team on {{date}} at {{time}}. Need to change it? {{reschedule_link}}`
- **24 hours before:** `Friendly reminder: your call with Dr. Audra's team is tomorrow at {{time}}. {{reschedule_link}} if anything has changed.`
- **1 hour before:** `Talk soon, {{first_name}}! Your call is in 1 hour.`
- **No-show (15 min after):** `Hi {{first_name}}, we missed you! Life happens. Grab a new time here whenever it suits: {{reschedule_link}}`

**After application (qualification, no discovery call)**
- **Immediately:** `Hi {{first_name}}, it's Dr. Audra. Thank you for sharing your vision with me! I'm reading it now and will send you a short personal message within 2 business days. 💛`

---

## 6. Qualifier message script (record as video or audio, ~60 sec)

Used on `thank-you.html` and sent by text/email after applications.

> "Hi, it's Audra. I'm so glad you're here. I want to ask you one question: **are you in a transition in your life right now, or can you feel one coming?**
> If you said yes, even a quiet yes, I want you to know you're not behind and you're not alone. The messy middle is where the next chapter gets written.
> Start with the guide. And if you'd love support, people who get it, and a real plan, come join us in Crafting Your Next Chapter. I'd love to work with you."

---

## 7. SEO: what's built in

- Keyword-focused titles and meta descriptions (*midlife career change*, *women*, *career & life coaching*)
- One H1 per page with a clean heading structure
- Structured data (JSON-LD): Person, ProfessionalService, WebSite, WebPage, Service, FAQPage, BreadcrumbList, and the free guide as a CreativeWork
- Open Graph and Twitter cards with a custom 1200×630 share image (`assets/img/og-next-chapter.jpg`)
- Canonical URLs, `robots.txt`, `sitemap.xml`; thank-you, applied, welcome and guide pages set to `noindex`
- Fast loading: no frameworks, one small CSS file and one small JS file, fonts with `display=swap`, no layout-shifting images
- Accessible: skip link, labelled form fields, focus styles, reduced-motion support, alt-text placeholders

**After launch:** submit `sitemap.xml` in Google Search Console, then add the Meta pixel and GA4 (or CC360 tracking) before the closing `</head>`.

---

## 8. Launch-readiness checklist

- [ ] All values in `funnel.js` filled in; prices updated
- [ ] Photo and community images added
- [ ] Mobile check on a real phone (layout tested at 375px)
- [ ] Speed test at pagespeed.web.dev
- [ ] Test lead submitted, contact appears in CC360 with correct tags
- [ ] Test application with a resume upload, files arrive
- [ ] Both checkouts tested (test mode), redirect to `welcome.html`
- [ ] Nurture emails and SMS reminders approved and turned on
- [ ] Calendly link tested
- [ ] Privacy Policy and Terms reviewed
- [ ] Instagram / Linktree bio links to `index.html?utm_source=instagram` (use a `utm_source` for each platform so tagging is automatic)

---

## 9. On the Substack cohort idea

The funnel is ready for it. Point Substack readers to `index.html?utm_source=substack`. They're tagged `source: substack` and land in the same CRM, so they get the same nurture and pipeline. For **paid** Substack cohort members, Substack has no native CC360 integration. The simplest options:
1. **Zapier / Make:** "New paid Substack subscriber" (via the email notification or a CSV export) → create/update the CC360 contact with tag `substack cohort`.
2. Or keep **checkout in CC360** and use Substack only for content. That keeps payments, tags and pipeline stages in one place. This is the recommended option.
