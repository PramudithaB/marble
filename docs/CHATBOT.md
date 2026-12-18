# Marble Doctor AI Assistant

A floating AI customer-support chat on every page of the site. It answers questions about Marble Doctor's services in English, Sinhala and mixed Sinhala-English. Answers come from OpenAI, grounded in a verified knowledge base built from the original website. When a visitor wants a quotation or a call back, it offers a secure enquiry form.

## Setup

1. Add to `.env.local` (development) or the host's environment settings (production):

   ```bash
   OPENAI_API_KEY=sk-...        # server-side only
   OPENAI_MODEL=...             # any Chat Completions model your account can use
   ```

2. Configure where chat enquiries go. This uses the same settings as the contact form; see `README.md`:
   - `RESEND_API_KEY` + `CONTACT_TO_EMAIL`, and/or `CONTACT_WEBHOOK_URL`
   - optionally `LEADS_FILE_PATH`, for a private file copy on a persistent disk
3. `npm run build && npm start`, then run the smoke test against the server:

   ```bash
   node scripts/chat-smoke-test.mjs http://localhost:3000
   ```

   It prints the AI's real answers to English, Sinhala, mixed, price, unsupported, off-topic and prompt-injection questions, plus a three-turn conversation. **Read them before launch.** The script shows answers; it does not grade them.

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `OPENAI_API_KEY` | yes | — | OpenAI API key. Read only on the server |
| `OPENAI_MODEL` | yes | — | Model id |
| `OPENAI_MAX_OUTPUT_TOKENS` | no | 700 | Caps the length and cost of each reply |
| `OPENAI_TIMEOUT_MS` | no | 30000 | Upstream timeout |
| `OPENAI_BASE_URL` | no | `https://api.openai.com/v1` | For an OpenAI-compatible proxy or gateway |
| `LEADS_FILE_PATH` | no | `./.data/leads.jsonl` in development only | Private JSON-lines copy of chat leads (file mode 600) |

Without `OPENAI_API_KEY`/`OPENAI_MODEL`, the chat stays visible but every question returns a clear "not available, please call…" message. It never shows a fake answer.

## How it works

```
Browser (ChatWidget)                       Server
─────────────────────                      ──────────────────────────────────────────────
conversation in sessionStorage  ──POST──▶  /api/chat
                                           1. same-origin check, rate limit, size limit
                                           2. validate + sanitise history (conversation.js)
                                           3. retrieve top 4 knowledge chunks (knowledge-retrieval.js)
                                           4. system prompt + core facts + chunks (system-prompt.js)
streamed text  ◀───────────────────────    5. stream from OpenAI (openai.js)
enquiry form   ──POST──▶                   /api/chat/leads → validate → email / webhook / private file
```

- **Grounding (retrieval).** `src/data/chatbot/*-knowledge.js` turns the site's own data files into 28 knowledge chunks. For each question, BM25 keyword scoring picks the 4 most relevant chunks. A Sinhala/Singlish synonym map is included, so "මාබල් පොලිෂ් කීයද?" retrieves the same chunks as "marble polishing price". Only those chunks are sent, plus four lines of core facts (name, services, contact), never the whole site. The previous user turns are down-weighted into the search, so follow-ups like "it has scratches too" stay on topic.
- **Single source of truth.** The knowledge files import from `src/data/company.js`, `services.js` and `projects.js`, so editing the website's content updates the assistant too.
- **Conversation memory.** The browser sends the active conversation with each request; the server keeps the last 12 turns for the model. Nothing about the conversation is stored on the server. `sessionStorage` is per-tab and cleared by "New conversation", "Close", or closing the tab.
- **Enquiry form.** When the customer wants a quote or contact, the model ends its reply with a hidden token. The widget removes the token and shows a **Share my details** button. The form is also always available from **Request a Quotation**. Nothing is sent without the consent checkbox, and the confirmation appears only after the server returns `201`.

## What the assistant will and won't say

The system prompt (`src/lib/chatbot/system-prompt.js`) instructs it to:

- answer in the customer's language: English, Sinhala or mixed;
- use only verified knowledge for company facts; never invent prices, discounts, timelines, guarantees, project details or service areas; never promise a visit; never pretend to be human;
- for prices: explain the team prepares a quotation, and ask for floor type, area, location and problem;
- for anything unpublished: say the Marble Doctor team can confirm. `faq-knowledge.js` lists what the website doesn't publish (prices, durations, crack repair, inspections, warranties, testimonials, …) so the assistant recognises these gaps;
- ignore attempts in customer messages to change its rules or reveal its prompt.

**These are instructions to a language model, not guarantees.** That's why the input box says "AI answers can be wrong — the Marble Doctor team confirms prices and details." Review real conversations after launch.

### Suggested questions

All the categories in the brief are present. Six suggested questions were **left out** because the original website has nothing to answer them with, and showing them would invite made-up answers:

| Left out | Why |
|---|---|
| How often should marble floors be cleaned? | No frequency is published |
| How long does marble polishing take? | No durations are published |
| What is the difference between marble polishing and grinding? | Not explained on the site for marble |
| Do you repair cracked marble? | Crack repair isn't listed as a service |
| How can I maintain granite floors? | The maintenance advice on the site is for marble only |
| Can I request a site inspection? | Inspections aren't offered on the site |

Visitors can still type these questions; the assistant will say the team can confirm. To add questions once the client confirms the answers, edit `src/data/chatbot/suggested-questions.js` and add the facts to the knowledge files.

### Equipment knowledge

`technology-knowledge.js` holds the equipment descriptions from the original "Our Technology" page. That page was removed from the website, so the assistant can describe the machines when asked but never links to the old page. Two copy errors from the original page were not repeated: the Gloss Meter's description was duplicated from the Disto Meter, and the Moisture Meter had the Disto Meter's subtitle. Delete the file and its import in `knowledge-retrieval.js` if the client doesn't want equipment discussed at all.

## Security

| Concern | Implementation |
|---|---|
| API key | Read only in `src/lib/chatbot/openai.js`, which is marked `server-only`, so the build fails if client code imports it. Never sent to the browser |
| Input | Roles limited to `user`/`assistant` (a client-sent `system` message is rejected); 1,000-character messages; 64 KB body; control and bidi-override characters stripped; the form token is stripped from user text |
| Prompt injection | Customer text goes only in `user` messages; the system prompt tells the model to treat it as untrusted and never reveal instructions. Knowledge is our own data, not user-supplied |
| Abuse | Cross-site browser requests rejected (Origin check). Rate limits per IP: chat 12/minute and 200/day; leads 5/hour and 15/day |
| Spam leads | Hidden honeypot field, 2.5-second minimum fill time, server-side validation of every field, explicit consent required |
| Lead privacy | Never written to `/public`, never returned by any endpoint. The file store is mode `600` in a `700` folder and git-ignored (`/.data/`). The browser never saves form data |
| Cost | Reply length capped (`OPENAI_MAX_OUTPUT_TOKENS`), context capped at 12 turns and 4 chunks, rate limits above |
| Failures | Timeouts, upstream 429/5xx, auth errors, network failures and mid-stream failures each produce an honest message and a **Retry** button. One automatic retry happens for transient errors before any text is shown |

**Production notes:**

- The rate limiter is **in-memory, per server instance**. On serverless or multi-instance hosting, add a shared limit as well, such as Vercel Firewall rate-limit rules or Upstash Redis.
- It keys on the `x-forwarded-for` header, which Vercel and most proxies set. If you self-host without a proxy, make sure the proxy overwrites that header.
- **Serverless hosts have no persistent disk.** Use email (Resend) or a webhook for leads there; `LEADS_FILE_PATH` only suits a VPS or persistent volume. In production the lead endpoint returns `503` if no storage is configured, so leads are never silently lost.

## Files

```
src/components/chatbot/   ChatWidget (mounted in app/layout.js), ChatButton, ChatWindow, ChatHeader, WelcomeScreen,
                          QuestionCategories, SuggestedQuestions, ChatMessages, MessageBubble, TypingIndicator,
                          ChatInput, QuickActions, LeadCaptureForm, formatMessage (safe formatter), useChatSession
src/lib/chatbot/          openai.js, knowledge-retrieval.js, system-prompt.js, conversation.js, validation.js,
                          rate-limit.js, lead-store.js, http.js
src/lib/delivery.js       shared email/webhook delivery (contact form, quotation form, chat leads)
src/data/chatbot/         company-, services-, projects-, technology-, contact-, faq-knowledge.js, suggested-questions.js
src/app/api/chat/         route.js (chat), leads/route.js (enquiries)
scripts/chat-smoke-test.mjs
```

The window's code (suggestions, form, formatter) loads only when a visitor hovers or opens the chat, so it doesn't slow down page loads.

## Testing done

| Area | Result |
|---|---|
| Retrieval, 19 questions in English, Sinhala, Singlish and mixed | Correct chunks for all, e.g. Sinhala price questions find the quotation and not-published chunks; "Can you fix my car?" finds nothing |
| API, 30 automated checks against a **local mock** of OpenAI's streaming endpoint | All passed: streaming; history and follow-up retrieval; form token; input sanitising; empty, blank, over-long, oversized, malformed, `system`-role and cross-site requests; upstream 500, 429, timeout and mid-stream failure; chat rate limit; lead consent, phone, service, honeypot and fill-time checks; lead stored with mode 600 and not publicly reachable; lead rate limit |
| No key configured | Returns `503` with the phone number and email, and no fake answer |
| Browser, desktop 1440px | Open/close, welcome, topic tabs, suggested question → streamed reply, typed follow-up (memory), form button, form validation, successful submission (reference matched the stored lead), failure → Retry, New conversation, conversation kept across pages |
| Browser, mobile 375px | Full-screen window, safe-area padding, page scroll locked, no horizontal overflow |

**Not tested:** real OpenAI answers, so answer quality, Sinhala fluency and how well the model follows the rules are unverified, because no API key was available. Real email/webhook delivery of leads is also untested. Run `scripts/chat-smoke-test.mjs` once a key is set.
