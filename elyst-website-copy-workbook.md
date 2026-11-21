# Elyst AI website copy workbook

**Prepared:** 30 August 2026<br>
**Source of truth:** rendered pages at `http://localhost:3000`<br>
**Use:** mix and match the drafts below; each section has one recommended default.

## Read this first

This is a copy workbook, not a claim-approval sheet. Any number, client name, testimonial, source statistic, founder credential, or delivery promise marked `[verify]` needs evidence or permission before publication.

The live server was running from the isolated worktree `.codex-worktrees/live-hero-test-blend-20260829`, while this Markdown file is being created in the current checkout root. I used the live rendered DOM, including opened tabs and FAQs, as the content inventory. No website UI code was changed.

The writing system follows three deliberate directions:

- **Draft A — plain:** clearest, safest, easiest to scan.
- **Draft B — human:** starts from the visitor's lived experience.
- **Draft C — sharp:** more distinctive and commercially assertive.

This revision treats each visible content unit as its own decision: section heading, workflow label, step label, step description, caption, supporting line, and CTA. Every unit below has three copy options and a recommendation. Workflow descriptions stay to one or two short sentences so the page remains scannable.

## Direction to preserve

Elyst AI is an implementation company first and a corporate-training company second.

The primary commercial story is:

> Find one costly workflow, decide whether AI should be involved, build the smallest useful system, keep human approval where it matters, and hand it over so the client can run it.

The secondary story is:

> Design practical AI training around a team's roles, approved tools, and real work, then leave the sponsor with a clear next step.

The primary route is `Home → Services → Book an audit call`. The secondary route is `Training → Plan a team session`. About is the trust path. Circle is a separate consumer/community offer and should not regain equal prominence in the main navigation without a separate commercial decision.

Keep the language operational: enquiries, RFQs, approvals, follow-ups, reports, documents, owners, handovers. Prefer “human review” to “human in the loop,” and “a system your team owns” to “AI-native.” Do not use unverified scale or implementation outcomes as proof.

## Live route inventory

| Requested route | Live result | Current role |
|---|---|---|
| `/` | 200, homepage | Implementation diagnosis and orientation |
| `/services` | 200, Services | Audit → Build → Handover explanation |
| `/training` | 200, Training | Corporate training offer |
| `/about` | 200, About | Founder and accountability story |
| `/circle` | 200, Circle | Paid professional community; secondary route |
| `/training/arvind-fashions` | 200, session snapshot | Training proof page; contains sample/placeholder evidence |
| `/book/identify` | 200, booking page | No-index audit-call scheduler wrapper |
| `/book/training` | 200, booking page | No-index training scheduler wrapper |
| `/booking-complete?intent=identify` | 200, confirmation | Audit booking confirmation |
| `/booking-complete?intent=training` | 200, confirmation | Training booking confirmation |
| `/register` | 200, closed page | AI for Work Batch 1 closed; Batch 2 coming soon |
| `/privacy` | 200, legal placeholder | Not a complete privacy policy |
| `/terms` | 200, legal placeholder | Not complete terms of service |
| `/404` and unknown paths | 404 page | Recovery navigation |
| `/aios` | Redirects to `/services` | No unique live page |
| `/learn` | Redirects to `/training` | No unique live page |
| `/ai-for-work` | Redirects to `/training` | No unique live page |
| `/juniors` | Redirects to `/training` | No unique live page |
| `/waitlist` | Redirects to `/training` | No unique live page |
| `/register/onboarding` | Redirects to `/training` | No unique live page in the live build |
| `/register/confirmation` | Redirects to `/training` | No unique live page in the live build |

The live page also repeats a footer typewriter that ends in fragments such as `Making AI work for your team.|`. Remove it from final copy and the accessibility tree.

## Shared shell

### Navigation

**Current live content:** `Services · Training · About · Book a Call`.

**Draft A — Recommended**

`Services · Training · About · Book an audit call`

On `/training`, use `Plan a team session` as the route-specific CTA.

**Draft B**

`How we work · Training · About · Bring us one workflow`

More conversational, but “How we work” is less explicit and less searchable than “Services.”

**Draft C**

`Services · Training · About` with a persistent `Start with one workflow` button.

Strong differentiation, but test the label at tablet widths before using it.

**Recommendation:** Draft A. It makes the commercial path legible in one glance. Keep the current dark floating navigation treatment; change the label from `Book a Call` to the actual outcome.

### Footer

**Current live content:** `Making AI work for your team.|`; `Kozhikode, Kerala, India`; `info@elystai.com`; `+91 96332 88931`; `About`; `Services`; `Training`; `LinkedIn`; `Instagram`; `WhatsApp community`; `© 2026 Elyst AI · All rights reserved.`

**Draft A — Recommended**

`Elyst AI`<br>
`Kozhikode, Kerala, India`<br>
`info@elystai.com` · `+91 96332 88931`<br>
`Services` · `Training` · `About` · `Privacy` · `Terms`<br>
`LinkedIn` · `Instagram` · `WhatsApp`<br>
`© 2026 Elyst AI · All rights reserved.`

**Draft B**

Add: `Serving GCC teams remotely from India; on-site delivery by agreement.`

Use only after the delivery model is confirmed.

**Draft C**

Replace the giant closing line with: `Bring one workflow to the first call. We will help you decide what happens next.`

More useful, but it gives up a distinctive visual ending.

**Recommendation:** Draft A, plus the sentence from Draft B only when true. Remove the typewriter. Rename `WhatsApp community` to `WhatsApp` unless the link is genuinely a community destination.

## Home page — `/`

**Page job:** Make a buyer recognise one broken workflow, understand the method and ownership boundary, and book an audit call.

### H1 — Hero

**Current live content:** `Don't just use AI, we change how your team works with it.`<br>
Support: `We understand how your company works, identify where AI can elevate the business, build the right AI system, and train your team to run it.`<br>
CTAs: `Book a Call`; `See how we work`.

**Draft A — Recommended**

**Fix one costly workflow with AI. Leave with a system your team owns.**

We map the work, decide what is worth changing, build the smallest useful system, and train your team to run it.

CTA: `Book a Call`<br>
Secondary: `See how it works`

**Draft B**

**Your team has AI tools. The work still runs the old way.**

Elyst finds where time, leads, or decisions are being lost and fixes one workflow properly.

CTA: `Bring us one workflow`

**Draft C**

**Stop buying AI. Start changing the work.**

Audit. Build. Handover. One bounded engagement built around the tools your team already uses.

CTA: `Book an audit call`

**User-supplied final content:** keep the headline and support line from Draft A, with CTA `Book a Call` and secondary CTA `See how it works`.

**Recommendation:** Use the Draft A headline and support line. Use the user's CTA labels exactly: `Book a Call` and `See how it works`.

### H2 — Proof strip / numbers

**Current live content:** `Elyst AI by the numbers`; `Businesses advised — 10+ — AI workflows shaped around how teams actually work`; `People trained — 3,000+ — Founders and functional leads across India and the Middle East`; `Industries — 4+ — Different operating contexts, one practical approach.`

**Draft A — Recommended**

**Elyst AI by the numbers**

`10+` Businesses advised — `AI workflows shaped around how teams actually work with AI`<br>
`3,000+` People trained — `Founders and functional leads across India and the GCC.`<br>
`4+` Industries — `Different operating contexts but one practical approach.`

Use the exact captions above; verify the figures and their definitions before publication.

**Draft B**

**A small team, practical work**

We work with teams on the workflow in front of them: enquiries, RFQs, documents, follow-ups, and reports.

**Draft C**

**Proof of method, not scale theatre**

Workflow maps, tested examples, training exercises, and handover packs show what we do. Numbers appear only when their definition is clear.

**Recommendation:** Draft A only after the figures and definitions are verified. Until then, use Draft B or C. Current `10+`, `3,000+`, and `4+` claims should not be treated as self-proving.

### H2 — Problem mirror

**Current live content:** `You bought AI subscriptions for the team. But the work output has not changed much. You are not the problem. A subscription is not an AI system. That is the gap we built Elyst AI to close.`

**Draft A**

**The AI tool is not the problem. The workflow is.**

The same information is still copied, the same follow-ups are still remembered manually, and the same report still takes hours.

**Draft B — Recommended**

**You bought the subscriptions. The work did not change.**

Someone is good with ChatGPT. A pilot worked once. But the process still depends on copying, chasing, searching, and remembering.

**Draft C**

**If one person has to remember it, AI has not changed it.**

Look for the queue, handoff, document, approval, or follow-up that keeps returning. That is where useful work starts.

**Recommendation:** Draft B. It recognises the visitor's situation without blaming them or attacking the tools.

### H3 — Workflow examples / industry selector

**Current live content:** `A tool gives your team answers. A system does the work.` Three live selectors: `Real Estate`, `Trade & Logistics`, `Professional Services`. The current comparison shows:

- **Real Estate:** a property enquiry moves through `Enquiry → Qualify → Respond → Follow up`; the system captures budget, area, timeline, and intent, then keeps a human approval point.
- **Trade & Logistics:** an RFQ moves through `Request → Price → Build → Send & chase`; the system reads the request, prepares a draft quote, and a human checks it before sending.
- **Professional Services:** onboarding moves through `Kickoff → Requirements → Delivery → Reporting`; the system turns the call into a brief and drafts the report from delivery data.

Current comparison lines include `The tool made writing the reply faster. It didn't change who gets replied to.`, `AI helped write the covering email. The two days were never the email.`, and `AI drafted the report faster. Someone still spent a day assembling what went into it.`

#### Section title

1. **A tool gives your team answers. A system does the work.**
2. **Start with the queue, not the industry.**
3. **Where does work keep leaking?**

**Recommendation:** Option 1. It names the distinction the section must teach; use Option 2 only if the industry selector needs a stronger commercial lead-in.

#### Shared support line

1. `These are examples, not packages. The audit starts with your workflow.`
2. `The examples are representative. We start with the work your team actually repeats.`
3. `Different industries, same question: where does the work wait, repeat, or disappear?`

**Recommendation:** Option 1. It prevents the examples from reading like packaged vertical products.

#### Workflow 1 — Real Estate

**Workflow label**

1. `THE WORKFLOW — A PROPERTY ENQUIRY COMES IN`
2. `THE WORKFLOW — A PROPERTY LEAD NEEDS A NEXT STEP`
3. `THE WORKFLOW — FROM ENQUIRY TO QUALIFIED CONVERSATION`

**Recommendation:** Option 1. It is the clearest plain-language entry point and matches the existing page.

**Step 1 — label: Enquiry**

1. `Enquiry`
2. `A lead arrives`
3. `Capture the enquiry`

**Recommendation:** Option 1. It is shortest and keeps the four-step strip easy to scan.

**With-system description**

1. `The AI agent handles any enquiry 24/7, and the lead gets exactly what they were looking for in their language too.`
2. `Portal, WhatsApp, and other channel enquiries arrive in one shared queue.`
3. `The moment a property enquiry arrives, the system captures it before an agent reaches for it.`

**Recommendation:** Option 1 — user-supplied final copy, with punctuation corrected.

**Without-system description**

1. `Leads get your reply when you see the enquiry. That could mean the difference between landing and losing the lead.`
2. `An enquiry arrives somewhere different each time, and the first person to spot it becomes responsible.`
3. `The lead is spread across inboxes and channels, with no shared starting point.`

**Recommendation:** Option 1 — user-supplied final copy, with the opening typo corrected.

**Step 2 — label: Qualify**

1. `Qualify`
2. `Understand the lead`
3. `Capture what matters`

**Recommendation:** Option 1. It is the familiar sales term and matches the handoff language later in the flow.

**With-system description**

1. `Budget, area, timeline, and intent are all captured before a human takes over for the next steps.`
2. `The lead is briefed with the details an agent needs before the call.`
3. `Key qualifying details are gathered first, so the agent starts with context.`

**Recommendation:** Option 1 — user-supplied final copy, with punctuation corrected.

**Without-system description**

1. `The human takes time to find out budget, area, and timeline. Some get called. Some do not.`
2. `Qualification begins from a phone number, so the agent has to ask for the basics again.`
3. `Budget, area, and timeline are collected one call at a time, when someone gets to it.`

**Recommendation:** Option 1 — user-supplied final copy.

**Step 3 — label: Respond**

1. `Respond`
2. `Take the conversation`
3. `Start with context`

**Recommendation:** Option 1. It keeps the contrast between response and qualification clear.

**With-system description**

1. `The human already has all the information they need from the AI agent and knows which lead to contact.`
2. `A person picks up a lead with the useful context already in front of them.`
3. `The next response starts from a brief, with human judgement still in the call.`

**Recommendation:** Option 1 — user-supplied final copy, with grammar and pronouns made natural.

**Without-system description**

1. `The human has to understand which leads are worth handling and prepare for them before reaching out.`
2. `The person handling the lead still has to prepare the response after opening the enquiry.`
3. `The tool helps write a reply, but the agent still decides who gets answered and when.`

**Recommendation:** Option 1 — user-supplied final copy.

**Step 4 — label: Follow-up**

1. `Follow up`
2. `Keep the conversation moving`
3. `Follow up when needed`

**Recommendation:** Option 1. It is direct and fits the existing selector.

**With-system description**

1. `Follow-ups are sequenced and logged by the AI agent, and a human steps in when a reply needs one.`
2. `The next follow-up is recorded instead of left to memory, with a person handling exceptions.`
3. `The system keeps the sequence moving and hands a reply to a human when judgement is needed.`

**Recommendation:** Option 1 — user-supplied final copy, with punctuation corrected.

**Without-system description**

1. `Follow-up happens rarely, when an agent remembers, and the conversation history stays scattered.`
2. `Follow-up happens when an agent remembers, and the conversation history may stay scattered.`
3. `A quiet lead waits for someone to remember the next message.`

**Recommendation:** Option 1 — user-supplied final copy, with grammar corrected.

**Workflow contrast line**

1. `The tool made writing the reply faster. It did not change who gets replied to.`
2. `A faster reply is not the same as a workflow that knows what happens next.`
3. `The useful change is not a quicker sentence. It is a lead with context, ownership, and a next step.`

**Recommendation:** Option 1. It is already distinctive and grounded in the current comparison.

**Workflow outcome line**

1. `Your agents spend the day on leads worth a call, not a queue of unanswered numbers.`
2. `Agents start with the leads that have context, not a queue of unanswered numbers.`
3. `The team spends more of its time on qualified conversations and less on sorting the queue.`

**Recommendation:** Option 2. It keeps the benefit without carrying an unverified lead count.

#### Workflow 2 — Trade & Logistics

**Workflow label**

1. `THE WORKFLOW — A CUSTOMER ASKS FOR A QUOTE`
2. `THE WORKFLOW — AN RFQ ARRIVES`
3. `THE WORKFLOW — FROM RFQ TO APPROVED QUOTE`

**Recommendation:** Option 1. It starts from the customer's action, then lets the interface introduce the RFQ term.

**Step 1 — label: Request**

1. `Request`
2. `Read the RFQ`
3. `Capture the request`

**Recommendation:** Option 1. It is broad enough for the different formats shown in the current page.

**With-system description**

1. `The RFQ is read on arrival, whatever format it came in, and its line items are pulled out.`
2. `An incoming request is read first, with its line items pulled into a usable list.`
3. `The request is captured on arrival instead of waiting for someone to rebuild it by hand.`

**Recommendation:** Option 1. It covers the format edge case already represented in the live workflow.

**Without-system description**

1. `An RFQ arrives as an email, a PDF, or a photo of a list on WhatsApp.`
2. `The same request can arrive as an email, PDF, or WhatsApp image, depending on the customer.`
3. `Someone first has to find the request and turn its format into something the team can price.`

**Recommendation:** Option 1. It is concrete without inventing a new source.

**Step 2 — label: Price**

1. `Price`
2. `Find the right price`
3. `Match the items`

**Recommendation:** Option 1. It is the simplest label for the current action.

**With-system description**

1. `Each item is matched to your catalogue and what you last quoted for it.`
2. `The system brings the item, catalogue entry, and previous quote together for review.`
3. `Pricing starts from the catalogue and the last quote, not a blank sheet.`

**Recommendation:** Option 1. It retains the two named sources used in the current copy.

**Without-system description**

1. `Someone digs through old quotes and supplier sheets to find what you charged last time.`
2. `The person pricing the request searches old quotes and supplier sheets item by item.`
3. `Previous prices sit in old quotes and supplier sheets, so comparison happens manually.`

**Recommendation:** Option 1. It shows the search burden clearly and avoids a fabricated time claim.

**Step 3 — label: Build**

1. `Build`
2. `Prepare the quote`
3. `Draft the response`

**Recommendation:** Option 2. It is clearest to a non-technical buyer while preserving the workflow meaning.

**With-system description**

1. `A draft quote in your format, in minutes. A human checks and approves before anything leaves.`
2. `The quote is drafted in your format, then checked and approved by a person.`
3. `The system prepares the draft; a human reviews it before it goes to the customer.`

**Recommendation:** Option 1. It keeps the format and human approval points visible.

**Without-system description**

1. `The quote gets rebuilt in Excel. Two people quoting the same item quote it differently.`
2. `The person handling the RFQ rebuilds the quote in Excel, and consistency depends on who does it.`
3. `The quote is assembled manually, so the same item can receive different treatment.`

**Recommendation:** Option 1. It retains the current edge case without turning it into a quantified claim.

**Step 4 — label: Send & chase**

1. `Send & chase`
2. `Send and follow up`
3. `Send, then keep track`

**Recommendation:** Option 1. It matches the existing compact label and makes the second action visible.

**With-system description**

1. `Sent the same day. Follow-ups run on schedule and stop when the customer replies.`
2. `The quote goes out once approved, and scheduled follow-ups stop when a reply arrives.`
3. `Sending and follow-up have a defined path, with the sequence ending when the customer responds.`

**Recommendation:** Option 1. It preserves the current operating detail without adding a response SLA.

**Without-system description**

1. `Sent a day or two later. Chased if anyone remembers.`
2. `The quote goes out when the manual rebuild is finished, and someone follows up if they remember.`
3. `After sending, the next message depends on someone keeping track of it.`

**Recommendation:** Option 1. It is the clearest before-state contrast and is already in the live copy.

**Workflow contrast line**

1. `AI helped write the covering email. The two days were never the email.`
2. `The email was not the bottleneck. Finding, pricing, and rebuilding the RFQ was.`
3. `A better email does not fix a quote that still waits two days to be built.`

**Recommendation:** Option 1. It is memorable and explains the real bottleneck in the current workflow.

**Workflow outcome line**

1. `Quotes go out the same day, at consistent prices, without your senior person doing the typing.`
2. `Approved quotes can go out the same day without a senior person rebuilding every line.`
3. `The team gets a consistent draft to review instead of starting the quote from scratch.`

**Recommendation:** Option 3. It is the safest benefit statement when the page is not carrying measured delivery data.

#### Workflow 3 — Professional Services

**Workflow label**

1. `THE WORKFLOW — A NEW CLIENT COMES ON BOARD`
2. `THE WORKFLOW — A NEW CLIENT BRIEF ENTERS THE TEAM`
3. `THE WORKFLOW — FROM KICKOFF TO A SHARED CLIENT RECORD`

**Recommendation:** Option 1. It describes the moment the workflow starts in language the buyer already uses.

**Step 1 — label: Kickoff**

1. `Kickoff`
2. `Capture the kickoff`
3. `Turn the call into a brief`

**Recommendation:** Option 1. It keeps the familiar project term while the description explains the action.

**With-system description**

1. `The call is transcribed and turned into a structured brief the same day.`
2. `A transcript becomes a structured brief, ready for the team the same day.`
3. `The kickoff leaves the team with a structured brief instead of notes that need rebuilding.`

**Recommendation:** Option 1. It keeps the timing claim already present in the live workflow.

**Without-system description**

1. `Notes live in one person's notebook, or a recording nobody rewatches.`
2. `The useful detail stays in personal notes or in a recording the team may not revisit.`
3. `The kickoff is captured in fragments, with no shared brief for people who were not there.`

**Recommendation:** Option 1. It is direct and keeps the current before-state image.

**Step 2 — label: Requirements**

1. `Requirements`
2. `Share the brief`
3. `Create one client record`

**Recommendation:** Option 1. It names the information the team must carry forward.

**With-system description**

1. `One client record. Everyone works from it, including the people who were not on the call.`
2. `The structured brief gives the whole team one client record to work from.`
3. `Requirements are kept in one shared record, so the next person starts with the same context.`

**Recommendation:** Option 1. It covers the handoff edge case for people absent from the kickoff.

**Without-system description**

1. `Scattered across WhatsApp, email, and a call that only two people were on.`
2. `Requirements sit across messages, email, and the memories of whoever joined the call.`
3. `The team reconstructs the brief from separate messages and a meeting not everyone attended.`

**Recommendation:** Option 1. It retains the current channel mix without adding a new system claim.

**Step 3 — label: Delivery**

1. `Delivery`
2. `Work from the brief`
3. `Keep the context`

**Recommendation:** Option 1. It is the most recognisable stage label for the selector.

**With-system description**

1. `Nobody asks the client a question that has already been answered.`
2. `The team can check the shared record before asking the client to repeat something.`
3. `Delivery starts from the agreed context, so answered questions do not have to travel back to the client.`

**Recommendation:** Option 1. It states the client-facing benefit without claiming perfect performance.

**Without-system description**

1. `The team asks the client things they already told you.`
2. `When the context is scattered, someone asks the client to repeat what was already covered.`
3. `The client has to repeat information because the delivery team cannot see the full brief.`

**Recommendation:** Option 1. It is the shortest and matches the current live contrast.

**Step 4 — label: Reporting**

1. `Reporting`
2. `Prepare the report`
3. `Review and send`

**Recommendation:** Option 1. It stays consistent with the existing flow labels.

**With-system description**

1. `Drafted from your actual delivery data, reviewed by a human, and sent.`
2. `Delivery data forms the draft; a person reviews it before it is sent.`
3. `The report starts from the data already created in delivery, then passes through human review.`

**Recommendation:** Option 1. It retains the source and approval boundary in one line.

**Without-system description**

1. `The monthly report is rebuilt by hand, every month, from scratch.`
2. `Someone rebuilds the monthly report manually each time the reporting cycle comes around.`
3. `Reporting starts again from a blank document instead of the delivery data already available.`

**Recommendation:** Option 1. It is the clearest description of the repeated manual work.

**Workflow contrast line**

1. `AI drafted the report faster. Someone still spent a day assembling what went into it.`
2. `A faster draft does not remove the work of assembling the report inputs.`
3. `The report is only faster when the information behind it is already structured.`

**Recommendation:** Option 1. It makes the distinction between drafting and workflow change explicit.

**Workflow outcome line**

1. `The monthly report takes an hour to check instead of a day to build.`
2. `The team reviews a report draft built from delivery data instead of assembling it from scratch.`
3. `Reporting becomes a review step, with the work starting from the data already in the business.`

**Recommendation:** Option 2. It keeps the benefit concrete without carrying an unverified time comparison as a general promise.

#### Workflow disclosure

1. `Representative workflow examples. They are not packaged products or client results.`
2. `Examples only: the audit decides whether the same pattern fits your workflow.`
3. `These flows show the kind of work we inspect. They do not promise the same outcome for every team.`

**Recommendation:** Option 1. Keep this visible near the selector so the examples cannot be mistaken for case-study claims.

### H4 — Operating model

**Current live content:** `First, we map it. Then we prove it. Then you own it.` Tabs: `01 Identify — Find the one area worth doing first.`; `02 Build — Build around the tools your team already runs.`; `03 Handover — Leave with a system your team can own.`

**Draft A**

**Audit. Build. Handover.**

Audit: workflow map and first opportunity. Build: tested working slice and exception paths. Handover: trained owner, runbook, access, and limits.

**Draft B — Recommended**

**First we map it. Then we prove it. Then you own it.**

Visible outcome line: `Map → Test → Own`. Keep `Audit → Build → Handover` as the service labels.

**Draft C**

**Three phases. No black box.**

We decide what is worth doing, test the smallest useful system, and leave your team able to run it.

**Recommendation:** Draft B. It is memorable while still describing a deliverable sequence.

### H5 — Delivery principles

**Current live content:** `Built around your business, not around a demo.` Four principles: `Custom by design`; `Secure by default`; `Built around your tools`; `Tested on real work`.

**Draft A — Recommended**

**Built around your business, not around a demo.**

Work before tools · smallest useful build · human approval · clear exceptions · documented handover.

**Draft B**

**What stays human.**

AI can prepare, classify, retrieve, or draft. A named owner approves high-impact actions, exceptions, and anything outside the agreed boundary.

**Draft C**

**What we refuse to automate.**

Unowned workflows. Unsupported claims. High-risk decisions without review. Systems nobody can test or take over.

**Recommendation:** Draft A. Keep the current four principles, but add “human approval” and “clear exceptions” so the section describes delivery behaviour rather than generic values.

### H6 — Proof

**Current live content:** a proof card labelled `One lead process, made visible.` It currently contains sample implementation copy and a sample testimonial. Replace the sample with the compact, fact-bounded version below; use the full case study in Services S7 for the detail page.

#### Case-study label

1. `WhatsApp lead qualification — edtech`
2. `An edtech company`
3. `From inbound message to qualified conversation`

**Recommendation:** Option 1. It identifies the type of work without naming the client or implying a product.

#### Proof heading

1. **Every lead got an answer first.**
2. **A lead conversation, ready for sales.**
3. **From first WhatsApp message to qualified handover.**

**Recommendation:** Option 2. It captures the useful change and leaves room for the human handoff.

#### Problem line

1. `Sales replied when someone was free. Average response time was around three hours, and follow-up depended on memory.`
2. `Messages arrived in different languages and asked different questions. Whether a lead got the information they wanted depended on who was available.`
3. `The sales person had to stay reachable while leads waited for answers and follow-up.`

**Recommendation:** Option 1. It is concise while retaining the two clearest before-state frictions.

#### Solution line

1. `A custom AI agent handled inbound WhatsApp messages, answered the lead's actual question, gathered qualifying details, and followed up when a lead went quiet.`
2. `The agent responded in multiple languages, gave leads the information they came for, and prepared a qualified starting point for a human sales person.`
3. `The first response, qualification questions, and quiet-lead follow-up ran on the inbound WhatsApp channel before sales took over.`

**Recommendation:** Option 1. It names the custom build and covers the full sequence without calling it a product.

#### Results line

1. `Average first response fell from around three hours to under 30 seconds. The company reported conversions increased by around 40%.`
2. `Under 30 seconds to first response, measured from an average of around three hours. The company put the conversion increase at around 40%.`
3. `Measured response time: under 30 seconds. Company-reported conversion increase: around 40%.`

**Recommendation:** Option 1. It keeps the measured result and the company's attribution in the same visible card.

#### Why it changed

1. `The company attributed the increase primarily to leads getting the information they wanted immediately.`
2. `Leads got an answer straight away instead of waiting for someone to become available, which the company linked to the increase.`
3. `The main explanation from the company was simple: leads received the information they wanted immediately.`

**Recommendation:** Option 1. It preserves the client's explanation without presenting it as independently measured causation.

#### Human outcome line

1. `The sales team no longer had to be reachable around the clock.`
2. `Sales no longer had to stay available at all hours for the first response.`
3. `The first response no longer depended on someone being reachable at every hour.`

**Recommendation:** Option 1. It states the human outcome exactly and keeps the focus on the sales team.

#### Feedback block

[NEEDS: permissioned client quote — do not draft]

1. `The engagement wound down early because of internal changes at the company; the results above are from the period it ran.`
2. `The work ended early because of internal changes on the company's side; the results above cover the period it ran.`
3. `Internal changes at the company brought the engagement to an early close; the results above are from the period it ran.`

**Recommendation:** Option 1. It is factual, one sentence, and does not suggest the engagement ended because of performance.

#### Case-study link

1. `See the full case study`
2. `Read how the conversation changed`
3. `See the WhatsApp qualification workflow`

**Recommendation:** Option 1. It is the clearest link label and does not overstate the result.

### H7 — FAQ

**Current live content and answers:**

- `How is it priced?` — `Per project, paid in phases.`
- `How long does it take?` — `We commit to a timeline after the audit, not before.`
- `What if AI isn't the answer?` — `We say so, and tell you what would help instead.`
- `Who owns it afterwards?` — `You do. Accounts and access transfer at handover.`

**Draft A — Recommended**

**Questions worth answering before we start.**

Keep the four current questions and add:

- `What data do you need?` — `Only what the workflow requires, agreed in writing first.`
- `What happens on the audit call?` — `We map the task, owner, inputs, friction, and useful next measure. The answer can be a process fix, an existing tool, a bounded build, or not yet.`

**Draft B**

Group the questions as `Before the audit`, `During the build`, and `After handover`.

**Draft C**

Replace the FAQ with **Five decisions we make before building**: owner, workflow, data, human review, and measure. Keep at least four visible FAQ answers for search and accessibility.

**Recommendation:** Draft A. It answers the actual objections without turning the homepage into a full Services page.

### H8 — Training bridge

**Current live content:** `Need to train the team on AI first?`<br>
`We run practical AI sessions for teams.`<br>
`3,000+ people trained so far.`<br>
CTA: `Explore training`.

**Draft A — Recommended**

**Need to train the team first?**

We design practical AI sessions around your roles, approved tools, and real work.

CTA: `Explore training`

**Draft B**

**Not every team needs a build first.**

Sometimes the right next step is a shared method, safe-use rules, and practice on real work.

**Draft C**

**Build capability before you build the system.**

Role-specific workshops for teams that need to use AI consistently and safely.

**Recommendation:** Draft A. Keep Training clearly secondary and remove the number until it is reconciled with the other live references.

### H9 — Final CTA

**Current live content:** `Change how your team uses AI at work.`<br>
`Bring tasks that take too long and we will tell you if AI is the answer.`<br>
CTA: `Book a Call`.

**Draft A**

**Start with one workflow.**

Bring the task that takes too long. We will tell you whether to fix the process, adopt a tool, or build.

CTA: `Book an audit call`

**Draft B — Recommended**

**Bring the task your team keeps chasing.**

One call to understand where it breaks, who owns it, and whether AI should be involved.

CTA: `Book an audit call`

**Draft C**

**One workflow. One owner. One honest next step.**

CTA: `Discuss a workflow`

**Recommendation:** Draft B. It gives the first call a concrete subject and keeps the promise modest.

### Home metadata

**Current live title:** `Elyst AI | AI Strategy, Implementation & Custom AI Development.`

**Draft A — Recommended**<br>
Title: `AI Workflow Audits and Implementation | Elyst AI`<br>
Description: `Elyst AI finds one costly workflow, builds the smallest useful AI system, and hands it over with training, documentation, and clear human review.`

**Draft B**<br>
Title: `Change How Your Team Works With AI | Elyst AI`<br>
Description: `Bring one workflow that takes too long. Elyst AI helps you decide whether to fix the process, use an existing tool, or build a small system.`

**Draft C**<br>
Title: `One Workflow. A Working System. | Elyst AI`<br>
Description: `AI workflow audits, bounded implementation, human review, and handover for teams in India and the GCC.`

**Recommendation:** Draft A. Remove “custom AI development” from the title unless it is a deliberate offer.

## Services page — `/services`

**Page job:** Make a bounded engagement and its ownership model easier to understand than a generic consulting proposal.

### S1 — Hero

**Current live content:** `We don't sell AI automations. chatbots. subscriptions. automations. We make your team AI-Native.`<br>
Support: `We work out what is worth building, build it, then teach your team to run it.`<br>
CTA: `See our process`.

**Draft A — Recommended**

**From a workflow problem to a system your team owns.**

We audit the work, build the smallest useful system, and hand it over with training, documentation, and clear limits.

CTA: `Book an audit call`

**Draft B**

**We build it so your team can run it without us.**

One engagement covering discovery, testing, deployment, and handover.

**Draft C**

**One workflow in. A working system out. No black box.**

Audit. Build. Handover. Scope and exclusions are visible before work starts.

**Recommendation:** Draft A. Remove the “AI-Native” claim and the repeated “automations” animation; both distract from the owned outcome.

### S2 — Process introduction

**Current live content:** `What actually happens in the process.` Tabs: `1. Identify`; `2. Build`; `3. Handover`.

**Draft A**

**Audit. Build. Handover.**

Three phases, each with an input, an output, and a clear stop condition.

**Draft B — Recommended**

**First, stop the wrong project. Then prove the right one. Then hand it over.**

We do not begin with a tool. We begin with the work and the owner.

**Draft C**

**A working system has a beginning, a boundary, and an owner.**

Here is what happens between the first workflow map and handover.

**Recommendation:** Draft B. It turns the method into a buyer benefit and makes “not yet” a legitimate outcome.

### S3 — Identify phase

**Current live content:** `We understand how your team operates, find where AI can help, and share that with you before we start building.`<br>
What we look at: `How the team works now`; `Where AI can help`; `What data exists and how clean it is`; `What it costs in time and errors`; `What you have already tried`.<br>
What you get: `A map of the workflow today`; `The one opportunity worth doing first`; `Risks and data readiness`; `A success measure and a next step`.<br>
Boundary: `Not every audit ends in a build. Sometimes the answer is a process fix.`

**Draft A — Recommended**

**1. Audit — decide what is worth building.**

We inspect the current workflow, owner, volume, source material, previous attempts, risks, and useful measure. You receive a current-state map, a ranked opportunity, and an honest next step.

**Draft B**

**Find the point where the work actually stalls.**

We follow the task from input to decision, then decide whether the answer is a process change, an existing tool, a bounded build, or “not yet.”

**Draft C**

**The audit earns the build.**

Nothing moves forward until the workflow, owner, evidence, risk, and success measure are clear.

**Recommendation:** Draft A. It makes the audit deliverable concrete without promising a build.

### S4 — Build phase

**Current live content:** `We build the chosen system around the tools you already run.`<br>
What we do: `Scoping and architecture`; `Prototype and testing on real work`; `Integration with tools you already use`; `Human review and exception paths`; `Deployment and documentation`.<br>
Every proposal defines: `Scope and exclusions`; `Milestones, by phase`; `How success is measured`; `A phased payment schedule`.<br>
Boundary: `You will know what's in scope, what isn't, and what each phase costs before we start.`

**Draft A — Recommended**

**2. Build — prove the smallest useful system.**

Approved scope and representative test cases go in. A working slice, human review, exception paths, documented limits, and measured test results come out.

**Draft B**

**Build into the work your team already uses.**

We preserve the system of record, add only the required components, and make every write-back or action explicit.

**Draft C**

**A prototype is not the finish line.**

The system must survive real inputs, predictable failures, human review, and a named owner before rollout.

**Recommendation:** Draft A. It explains the build boundary and avoids an enterprise-scale claim.

### S5 — Handover phase

**Current live content:** `We train your team, document it, and step back.`<br>
What you get: `Training for the people who use it`; `A runbook and a named owner`; `Known limits and an escalation path`.<br>
What that means: `You are not locked in`; `Your team can run it without us`; `Support continues only if you want it`.<br>
Boundary: `We build it so you don't need us. We can stick around if the system needs maintenance.`

**Draft A**

**3. Handover — your team takes control.**

Named owner · role-based training · runbook · known limits · access transfer · agreed support period.

**Draft B — Recommended**

**After handover, can your team still run it?**

That is the handover test. We train the people who use it, transfer access, document the limits, and agree what happens when something falls outside them.

**Draft C**

**We build it so you do not need us.**

Ongoing improvement can be scoped separately. Dependency is not the business model.

**Recommendation:** Draft B. It makes the differentiator memorable and puts ownership at the centre.

### S6 — Example workflows — recommended addition, not currently live

**Current live content:** No separate workflow-example section. The live page jumps from process to proof.

**Draft A — Recommended**

**Examples of a useful first workflow.**

Real-estate lead intake · RFQ-to-brief · appointment follow-up · document/report preparation.

Caption: `Examples to adapt, not packaged products.`

**Draft B**

**What comes in messy and leaves ready for a decision?**

Enquiries, RFQs, bookings, and recurring documents are common starting points.

**Draft C**

**Choose the queue that costs you most.**

Sales queue · operations queue · service queue · reporting queue.

**Recommendation:** Draft A. It is specific enough to help a buyer self-identify and broad enough not to create fake vertical products.

### S7 — Case study / WhatsApp lead qualification (edtech)

**Publication rules:** Refer to the client only as `an edtech company`, `the company`, or `their sales team`. Do not add a client name, logo, product claim, invented tool, invented timeline, or invented metric. The `<30 sec` result was measured by Elyst; the `~40%` conversion increase was reported by the company and must be labelled that way on the page.

#### Problem

**Heading options**

1. **Every enquiry waited three hours.**
2. **Answers depended on who was free.**
3. **The sales team had to stay reachable.**

**Recommendation:** Option 1. It names the situation before introducing the system.

**Paragraph options**

1. `Nearly all lead qualification happened over WhatsApp and phone calls. Enquiries arrived in multiple languages and covered a wide range of questions, so the sales team replied when someone was free; average response time was around three hours. Follow-up depended on someone remembering, and the sales person had to stay reachable at all times.`
2. `Leads asked different questions in different languages, mostly over WhatsApp and phone. Whether they got the information they wanted depended on whether someone was available, and a quiet lead could wait until someone remembered to follow up.`

**Recommendation:** Option 1. It covers the channel, language, query-range, response-time, availability, and follow-up problems in three short sentences.

**Friction-label options**

1. `Multiple languages` · `Mixed questions` · `Follow-up by memory`
2. `Different languages` · `A wide range of enquiries` · `Follow-up depended on memory`
3. `Messages in many languages` · `Questions across the full range` · `Quiet leads needed to be remembered`

**Recommendation:** Option 1. It is the shortest set and keeps the friction strip scannable.

#### Solution

**Heading options**

1. **Answer the lead before sales takes over.**
2. **A qualified conversation, ready for sales.**
3. **The first response no longer waited.**

**Recommendation:** Option 2. It describes the handoff without presenting the custom build as a product.

**Paragraph options**

1. `We built a custom AI agent for the inbound WhatsApp channel. It responds in multiple languages, answers the lead's actual question first, and gathers the information a sales person needs before taking over.`
2. `The agent handles incoming WhatsApp messages at any hour, across the different languages and query types the business receives. It gives the lead the information they came for, collects qualifying details, and follows up when the conversation goes quiet.`

**Recommendation:** Option 1. It makes the custom nature of the work clear and introduces the four actions that follow.

**Item 1 — answers immediately, in the lead's language**

1. `It responds to each inbound WhatsApp message as it arrives, at any hour, in the lead's language.`
2. `The first response does not wait for someone to be free; the agent handles messages in multiple languages.`
3. `Every incoming message gets a response as it arrives, including outside someone else's working hours.`

**Recommendation:** Option 1. It is the most direct version and preserves both the channel and timing.

**Item 2 — gives the lead the information they asked for**

1. `It answers the lead's actual question first, so they get the information they came for immediately.`
2. `The lead gets an answer to the question they asked before the qualification process continues.`
3. `Information comes first: the agent responds to the lead's question instead of making them wait for sales.`

**Recommendation:** Option 1. It states the client-identified reason for the result without overclaiming causation.

**Item 3 — collects what the sales person needs before taking over**

1. `It gathers the qualifying information a human sales person needs before they pick the conversation up.`
2. `The agent collects the details sales needs, then hands over a qualified, briefed starting point.`
3. `By the time a sales person takes over, the conversation has the information needed to move forward.`

**Recommendation:** Option 1. It stays closest to the source fact and keeps the human action explicit.

**Item 4 — follows up when a lead goes quiet**

1. `It follows up automatically when a lead goes quiet or does not reply.`
2. `A quiet conversation receives follow-up without relying on someone remembering.`
3. `When a lead stops replying, the next follow-up runs on its own.`

**Recommendation:** Option 1. It covers both silence and non-response in the shortest form.

**Human handoff line**

1. `The AI qualified the conversation. A person closed.`
2. `AI did the qualification; a human sales person took the conversation forward.`
3. `The system prepared a qualified, briefed starting point. A person took it from there.`

**Recommendation:** Option 1. It makes the promised human-review boundary impossible to miss.

#### Results

**Figure 1 — `<30 sec`**

1. `Average first response, down from around three hours.`
2. `From around three hours to under 30 seconds.`
3. `The average first response fell below 30 seconds.`

**Recommendation:** Option 1. It labels the figure without turning it into a broader performance claim.

**Figure 2 — `~40%`**

1. `Conversion increase, as reported by the company.`
2. `The company reported around 40% higher conversions.`
3. `Around 40% conversion increase, reported by the company.`

**Recommendation:** Option 1. Keep the attribution visible directly below the figure.

**Why the conversion increase was reported**

1. `The company attributed the increase primarily to leads getting the information they wanted immediately.`
2. `Leads got an answer straight away instead of waiting for someone to become available, which the company linked to the increase.`
3. `The company's explanation was simple: leads received the information they wanted immediately.`

**Recommendation:** Option 1. It preserves the company's explanation without presenting it as independently measured causation.

**Human outcome line**

1. `The sales team no longer had to be reachable around the clock.`
2. `Sales no longer had to stay available at all hours for the first response.`
3. `The first response no longer depended on someone being reachable at every hour.`

**Recommendation:** Option 1. It states the operational outcome plainly.

#### Client feedback

[NEEDS: permissioned client quote — do not draft]

**Framing-line options**

1. `The engagement wound down early because of internal changes at the company; the results above are from the period it ran.`
2. `The work ended early because of internal changes on the company's side; the results above cover the period it ran.`
3. `Internal changes at the company brought the engagement to an early close; the results above are from the period it ran.`

**Recommendation:** Option 1. It is factual, one sentence, and does not imply that performance ended the engagement.

#### Visual direction

Reuse existing components and palette. Build the primary visual as two stacked lanes sharing one timeline: `Before` shows an inbound message, a long empty gap marked `+3 hrs`, then a reply; `After` shows an inbound message, a reply at `+22 sec`, two or three short exchanges collecting details, and `Handed to sales — qualified`. Use stylised bubbles only, with no screenshots, real names, phone numbers, client branding, or invented message text beyond generic placeholders.

Use the existing four-step strip for the four solution items. Use the existing dark proof-band treatment for the two large results figures in accent green, with the company attribution under `~40%` visible at every size. Do not build a fake dashboard, chat screenshot, analytics chart, or graphic implying data that is not in the source facts.

### S8 — Fit gate

**Current live content:** `Is this for you?`<br>
Does not work if: `We want to add AI to the business.`; `Nobody really owns this process.`; `We want AI to decide and nobody checks.`; `We just want to try something and see.`<br>
Will work if: `A specific task is costing us time or leads.`; `One person owns it and wants it fixed.`; `I want to make my team AI-Native`; `We can describe what good looks like.`

**Draft A**

**Is this for you?**

It works when the workflow repeats, has an owner, uses accessible source material, and has a measurable consequence. It is not ready when the request begins with a tool, has no owner, or expects unreviewed high-risk decisions.

**Draft B — Recommended**

**A good first project has five things.**

A repeated task · one owner · usable source material · a visible cost or delay · a person who can approve the change.

Add: `High-impact decisions remain human-approved.`

**Draft C**

**Before you book, read this.**

If nobody owns the workflow or nobody can describe a useful outcome, do not automate it yet. Start by fixing the brief.

**Recommendation:** Draft B. It qualifies without making a poor-fit visitor feel rejected.

### S9 — Engagement boundaries — recommended addition, not currently live

**Current live content:** A “Working together” section exists in source but is disabled in the live render.

**Draft A — Recommended**

**What the first project looks like.**

One workflow · one owner · one agreed measure · bounded test set · visible human review.

Integrations, live systems, sensitive data, monitoring, support, and broader rollout are separately scoped.

**Draft B**

**What we bring. What you bring.**

Elyst brings discovery, architecture, build, testing, training, and documentation. The client brings a decision owner, lawful access, representative work, reviewers, and timely decisions.

**Draft C**

**Scope changes are decisions, not surprises.**

Every proposal names inclusions, exclusions, milestones, measures, payment phases, and change control.

**Recommendation:** Draft A. It is the clearest answer to scope anxiety.

### S10 — FAQ

**Current live content and answers:**

- `How long does it take?` — `It depends on the workflow. We commit to timelines after we understand it, not before.`
- `What data access do you need?` — `Only what the workflow requires, agreed in writing first.`
- `What if AI is not the answer?` — `We say so, and tell you what would help instead.`
- `Who owns it afterwards?` — `You do. Accounts and admin transfer at handover.`
- `What support is included?` — `An agreed period, defined in the proposal.`
- `How is it priced?` — `Per project, paid in phases. Never one upfront sum.`
- `How are scope changes handled?` — `Written down and agreed before anything changes. Nothing moves on a verbal note.`
- `How do we share credentials?` — `Through secure channels only. Never by email or web form.`
- `Can you guarantee a result?` — `No. We do not promise an outcome before discovery and testing. We promise what the system will do, not what it will earn you.`

**Draft A**

Keep the first six questions and answers. It is the shortest usable version.

**Draft B — Recommended**

Keep all nine. Rename the heading to **Questions clients ask before they start** and add one answer that explains what the handover pack contains.

**Draft C**

Replace the section with a downloadable **Before we build** checklist, but keep at least four visible FAQ answers on the page.

**Recommendation:** Draft B. Services is the right place for procurement, credential, support, scope, and guarantee questions.

### S11 — Training bridge

**Current live content:** `Need to train the team on AI first?`; `We run practical AI sessions for teams.`; `3,000+ PEOPLE TRAINED SO FAR.`; CTA: `Explore training`.

**Draft A — Recommended**

**Need to train the team first?**

We design practical AI sessions around your roles, approved tools, and real work.

CTA: `Explore training`

**Draft B**

**Not every team needs a build first.**

Sometimes the right next step is shared practice, safe-use rules, and a clearer view of where AI belongs.

**Draft C**

**Build capability before you build the system.**

Role-specific workshops for teams that need consistent, safe use.

**Recommendation:** Draft A. It keeps the service path primary and avoids carrying an unresolved count.

### S12 — Final CTA

**Current live content:** `Pick the task your team complains about most. That is where we start.`<br>
CTA: `See how we work` linking back to the process section.

**Draft A — Recommended**

**Bring us one workflow that is not working.**

Tell us what comes in, where it stalls, who owns it, and what a useful improvement would look like.

CTA: `Book an audit call`

**Draft B**

**Pick the task your team complains about most.**

That is usually where the first conversation should start.

CTA: `Discuss the workflow`

**Draft C**

**If the workflow has no owner, start there. If it does, bring it to us.**

CTA: `Book an audit call`

**Recommendation:** Draft A. The current CTA loops back into the page instead of starting a qualified conversation.

### Services metadata

**Draft A — Recommended**<br>
Title: `AI Workflow Audit, Build and Handover | Elyst AI`<br>
Description: `Elyst AI audits one costly workflow, builds the smallest useful system, and hands it over with human review, training, documentation, and client ownership.`

**Draft B**<br>
Title: `How Elyst AI Builds Systems Your Team Owns`<br>
Description: `From workflow diagnosis to tested implementation and handover, Elyst AI builds around the tools your team already uses.`

**Draft C**<br>
Title: `One Workflow In. A Working System Out. | Elyst AI`<br>
Description: `A bounded AI implementation process with visible scope, human review, clear limits, and a named owner.`

**Recommendation:** Draft A.

## Training page — `/training`

**Page job:** Make a corporate session safe to sponsor, relevant to the room, and useful after the room.

### T1 — Hero

**Current live content:** `AI training built around the work your team already does.`<br>
Support: `We build a training session around your roles, your tools, and the work your team actually does.`<br>
CTA: `Plan a team session`.

**Draft A**

**AI training built around the work your team already does.**

We design the session around your roles, approved tools, real tasks, and operating constraints.

**Draft B — Recommended**

**A session your team can use on Monday.**

Not a tour of AI tools. Your team practises relevant work, learns where human review belongs, and leaves with a repeatable method.

CTA: `Plan a team session`

**Draft C**

**Become genuinely good with AI, not just aware of it.**

Role-specific practice for teams that need consistent, safe use — not another awareness session.

**Recommendation:** Draft B. It states what the sponsor is buying after the room, not just what happens inside it.

### T2 — Session inputs

**Current live content:** `Every session starts with`; `01 Your Role`; `02 Your Tools`; `03 Your Work`. The active copy alternates between `We start with the people who will use the session.`, `We work inside the tools your team already runs.`, and `We practise on the tasks that matter in the room.`

**Draft A — Recommended**

**Every useful session starts with three things.**

Your roles · your approved tools · your real work.

**Draft B**

**Before we choose the exercises, we ask three questions.**

Who is in the room? What tools can they use? Which task should they practise?

**Draft C**

**No generic room. No generic demo.**

The session is shaped around the people, tools, and tasks that need to change.

**Recommendation:** Draft A. It is the cleanest reusable device across the page.

### T3 — Why training / current data section

**Current live content:** `The AI investment has not worked for most companies.` Support says investment is heavy but adoption and measurable return are inconsistent. Current figures shown: `7% of AI spend goes to the workforce. 93% goes to technology. Source: Deloitte, 2025`; `12% of employees say they get enough AI training to actually benefit from it. Source: EY, 2025`; `88% use AI, but mostly for basic tasks like search and summarising. Source: EY, 2025`.

**Draft A — Recommended**

**Buying tools is not the same as changing how people work.**

Teams need time to practise relevant tasks, clear boundaries for safe use, and a next step their manager can support.

**Draft B**

**Your team may already use AI. That does not mean it uses it well.**

The gap is usually not access. It is relevance, confidence, verification, and ownership.

**Draft C**

**Most AI training stops at awareness.**

People see what a tool can do, then return to the same work with no shared method.

**Recommendation:** Draft A. Keep the source statistics only after the original reports and wording are verified; otherwise the claims become a distraction.

### T4 — Who it is for

**Current live content:** `Who it is for.` Two audience cards: `Companies rolling out AI tools to a team`; `Departments needing role-specific workflows`. Both currently use `Built around the roles, tools, and real work already inside the team.`

**Draft A — Recommended**

**Built for the sponsor. Designed for the room.**

Sponsor: relevant outcomes, safe-use boundaries, format, and follow-through. Participant: practical exercises, clear examples, no assumed technical background, and no tool theatre.

**Draft B**

**Who we run these for.**

Leadership teams · functional departments · cross-functional teams · internal champions · institutions.

**Draft C**

**Different roles need different practice.**

Leaders decide where AI belongs. Teams practise the work. Champions help the habit survive.

**Recommendation:** Draft A. It addresses the buyer and the participant without splitting the page into a catalogue.

### T5 — Session design

**Current live content:** `How we build your session.` Tabs: `Discover — We learn the roles, the tools and the tasks that matter.`; `Design — A small set of concepts and tailor-made hands-on exercises.`; `Deliver — Practice on real work with a clear view of what AI can do.`

**Draft A**

**Discover. Design. Deliver. Follow through.**

Roles, tools, and tasks → tailored exercises → live practice and critique → resources and next action.

**Draft B — Recommended**

**Before the room. In the room. After the room.**

Before: role and task discovery. In: frame the work, use AI, verify, decide. After: reusable artefacts, manager-owned action, and an agreed check-in where included.

**Draft C**

**No session starts with a slide deck.**

It starts with the work the team needs to do better and the risks the sponsor needs controlled.

**Recommendation:** Draft B. It is easier for a sponsor to explain internally and makes follow-through visible.

### T6 — What the team gets

**Current live content:** `What your team walks out with.` Outcomes: `CLARITY — A realistic view of what AI can and cannot do.`; `HABITS — Better habits with the tools you already pay for.`; `PRACTICE — Role-specific workflows practised in the room.`; `NEXT STEP — A clear next step after the session.`

**Draft A — Recommended**

**What your team walks out with.**

One practised workflow · reusable task checklist or prompt pattern · agreed data boundaries · human-review rule · next-step plan.

**Draft B**

**What changes after the session.**

The team can frame tasks more clearly, verify outputs, use approved tools consistently, and identify work worth improving next.

**Draft C**

**Less blank-page prompting. More repeatable work.**

Participants leave with a method they can explain, inspect, and improve.

**Recommendation:** Draft A. It names tangible outputs and avoids claiming measured productivity change.

### T7 — Training proof and numbers

**Current live content:** `Training by the numbers`; `People trained — 3,000+`; `Live sessions — 50+`; `Industries — 4+`. Descriptions say founders and functional leads across India and the Middle East, practical sessions, and different operating contexts.

**Draft A — Recommended**

**What we can substantiate today.**

`[verified number]` people trained · `[verified number]` live sessions · `[verified number]` operating contexts.

Add a source or definition beside each figure.

**Draft B**

**Training experience, shown honestly.**

We show the session, the audience, the exercises, and the artefact participants left with. Scale follows evidence.

**Draft C**

**The room is the proof.**

Show a real exercise, a verified quote, and the next step — not a counter without context.

**Recommendation:** Draft B until the live counts are reconciled. The master direction records conflicting training totals and an unresolved `50+` definition.

### T8 — Recent session / Arvind Fashions

**Current live content:** `AI training in the room, not just on the slide.`<br>
Description: `A working session for a fashion and retail team exploring where AI can make everyday work clearer, faster, and easier to repeat.`<br>
What was pulled off: role-specific exercises, hands-on practice with real work patterns, and a clearer next step.<br>
Feedback: `The practical exercises made it easier to see where AI could fit into the work I already do.`<br>
Status: `Sample attendee feedback · wording to be replaced with approved quote`.

**Draft A**

**A practical team session, built around everyday work.**

We used role-specific exercises and hands-on practice to help the team see where AI could make work clearer and easier to repeat.

**Draft B — Recommended if permission is not yet complete**

**A recent team-training session.**

Participants mapped familiar tasks, practised useful AI patterns, and left with a clearer next step. This is a session snapshot, not an implementation case study.

**Draft C — Recommended only with written permission**

**Arvind Fashions: AI training in the room, not just on the slide.**

Show the approved audience, session date, exercises, image, quote, and what the team took forward.

**Recommendation:** Draft B until the client name, quote, images, and details are explicitly permissioned. Do not leave `sample attendee feedback` visible in production.

### T9 — Programs history

**Current live content:** `Programs we have run.` `AI Yathra — For working professionals and career switchers`; `AI for Juniors — For school students, Classes 5 to 10`; `Elyst AI Circle — For professionals who want to stay ahead of AI`; `AI for Work — The deep-dive program for professionals`.

**Draft A**

**Programs we have run.**

List each programme with audience, dates, and status.

**Draft B — Recommended**

**Relevant proof first. History second.**

Corporate session story → approved corporate quote → smaller archive of prior public programmes and participant comments.

**Draft C**

**Different rooms. One practical approach.**

Show how the examples change by audience without implying that every programme is currently open.

**Recommendation:** Draft B. It stops public-programme history from being mistaken for the corporate offer.

### T10 — FAQ

**Current live content and answers:**

- `Can it be customised?` — `Yes. That happens before we design anything.`
- `Can you use our tools?` — `Yes, and we prefer it.`
- `How many people?` — `Confirmed in the proposal, based on format.`
- `Suitable for beginners?` — `Yes. Sessions are built around the room.`
- `On site or remote?` — `Both.`
- `What do you need from us?` — `Real work examples and your tool list.`

**Draft A — Recommended**

Keep the six questions and add: `What preparation is needed?`; `What follow-through is included?`; `How is it priced?`; `Are certificates provided?` Answer only what the proposal and current operations support.

**Draft B**

Group as `Fit`, `Delivery`, and `Afterwards`.

**Draft C**

Add a short **What we need from you** readiness checklist above six FAQs.

**Recommendation:** Draft A. Sponsors usually need logistics and preparation answered before they need more programme description.

### T11 — Final CTA

**Current live content:** `Ready to build around the work?`; `We map the workflow, build what helps, and hand it over to your team.`; `3 STAGES TO A WORKING SYSTEM.`; CTA: `Explore services`. Separate close: `Tell us what your team is stuck on. We will build the session around it.`; CTA: `Plan a team session`.

**Draft A**

**Tell us who it is for and what should change.**

CTA: `Plan a team session`

**Draft B — Recommended**

**Tell us what your team is stuck on. We will build the session around it.**

Ask for role mix, team size, approved tools, sample work, preferred format, and desired change. Do not request confidential files at this stage.

CTA: `Plan a team session`

**Draft C**

**A useful session starts before the room.**

CTA: `Plan the session`

**Recommendation:** Draft B. It qualifies the conversation while preserving the training page's central promise.

### Training metadata

**Draft A — Recommended**<br>
Title: `AI Training Built Around Your Team's Work | Elyst AI`<br>
Description: `Role-specific AI training for companies and institutions, designed around approved tools, real work, human review, and practical follow-through.`

**Draft B**<br>
Title: `Practical AI Training for Teams | Elyst AI`<br>
Description: `Help your team practise AI on relevant work, use approved tools safely, and leave with a method they can repeat.`

**Draft C**<br>
Title: `A Team AI Session You Can Use on Monday | Elyst AI`<br>
Description: `Tailored AI workshops for leaders and teams who want practical exercises instead of generic tool demonstrations.`

**Recommendation:** Draft A.

## About page — `/about`

**Page job:** Make a two-person team feel selective, complementary, and accountable through handover.

### A1 — Hero

**Current live content:** Eyebrow `ABOUT ELYST AI`; H1 `Your AI partner`. Support: `The hard part of AI is not opening another tool. It is choosing what to change, fitting it into how the business already runs, and getting people to actually use it. That is the part we do.`

**Draft A — Recommended**

**Your AI partner.**

The two people on this page handle discovery, technical decisions, implementation, training, and handover. We take only a few clients at a time because we do the work ourselves.

**Draft B**

**A team of two, from the first call to the handover.**

Small enough to stay close to the work. Broad enough to cover discovery, adoption, engineering, and ownership.

**Draft C**

**The people who scope it are the people who build and hand it over.**

There is no sales handoff to an unknown delivery team.

**Recommendation:** Draft A. It turns team size into an accountability promise without pretending to be larger.

### A2 — Shirin founder strip

**Current live content:** `Fathima Shirin P is Co-founder and CEO of Elyst AI.` Her current bio says her focus for over six years has been turning AI from an abstract idea into a practical skill for non-technical people, and that she has trained `3,000+` people through `50+` live sessions across `4+` industries. It says she leads discovery, training, and adoption.

**Draft A — Recommended after fact check**

**Fathima Shirin P**<br>
Co-founder and CEO

Shirin leads discovery, training, and adoption. She helps teams turn a broad AI ambition into a useful workflow, a safe way to practise it, and a next step the business can support.

**Draft B**

**What Shirin owns**

Discovery · solution mapping · training · adoption.

Clients can expect the work to be grounded in how people actually operate, not only in what a tool can demonstrate.

**Draft C**

**The part Shirin keeps close**

The people who will use the system should help shape it before anything is built.

Use Draft C only if it is a genuine founder-written point of view.

**Recommendation:** Draft A, with every duration and count verified. Replace the current number-heavy bio if evidence is not ready.

### A3 — Nihal founder strip

**Current live content:** `Nihal Anas is Co-founder and Chief AI Officer of Elyst AI, where he leads the entire AI transformation journey.` The bio lists five AI disciplines and says he builds systems that survive handover. It also says `One of the first AI engineers in Kerala`.

**Draft A — Recommended**

**Nihal Anas**<br>
Co-founder and Chief AI Officer

Nihal leads technical scoping, implementation, deployment, and handover. His focus is making the system testable, understandable, and usable by the client's team after delivery.

**Draft B**

**What Nihal owns**

Technical scope · architecture · implementation · deployment · handover.

The client should know what the system does, where it stops, and how to run it.

**Draft C**

**A system is not finished at the demo.**

Nihal takes the work through testing, limits, access transfer, and the point where the client owner can run it.

**Recommendation:** Draft A. Remove `one of the first AI engineers in Kerala` unless independently evidenced.

### A4 — Company / why Elyst exists

**Current live content:** Eyebrow `COMPANY`. `Elyst AI exists because most AI projects stop at a demo. We start by understanding how a business actually runs, not by pitching a tool. We make the trade-offs visible before anything gets built, so every decision is made with open eyes rather than in the dark. What we hand back is not a black box someone has to maintain forever, but a working system, fully explained, that keeps running.`

**Draft A — Recommended**

**Most AI projects stop at the demo. We start with the work.**

We map the operating reality, make the trade-offs visible, build only what earns its place, and hand back a system the client can understand and own.

**Draft B**

**Why Elyst exists**

Tools are easy to buy. Useful change is harder. We help teams choose one workflow, test the smallest useful intervention, and leave the owner with a clear way to run it.

**Draft C**

**No tool pitch before the work makes sense.**

The first question is not “Which AI should we use?” It is “Where is the work breaking, and who owns the next decision?”

**Recommendation:** Draft A. It is strongest when paired with the founder responsibility map.

### A5 — Responsibility map — recommended addition, not currently live

**Current live content:** No explicit responsibility map is rendered.

**Draft A**

**Who owns what.**

Shirin: discovery, solution map, training, adoption.<br>
Nihal: technical scope, build, deployment, handover.<br>
Client owner: decisions, access, review, adoption.

**Draft B — Recommended**

**From first question to client ownership.**

Discovery passes into technical scope, build moves through client review, and handover ends with the client owner in control.

**Draft C**

**Two founders. One accountable delivery chain.**

Use a simple phase-by-phase responsibility view; avoid unexplained RACI language.

**Recommendation:** Draft B. It describes the relationship rather than presenting three job titles.

### A6 — Operating principles — recommended addition, not currently live

**Draft A**

**How we operate.**

Diagnose before building · bounded systems · explicit human review · workflow measures · honest refusal.

**Draft B**

**What we will do. What we will not do.**

Map the work / pitch a tool first. Test the smallest useful system / sell transformation theatre. Keep a human owner / hide decisions in a black box.

**Draft C — Recommended**

**The trade-offs we make visible.**

What AI does · what a person decides · what data is used · what failure looks like · who owns it afterwards.

**Recommendation:** Draft C. It converts values into buyer-relevant decisions.

### A7 — Company facts — recommended addition, not currently live

**Draft A — Recommended after verification**

Legal entity · registration jurisdiction · Kozhikode, Kerala, India · domain email · company LinkedIn · remote/on-site delivery model · truthful GCC focus.

**Draft B**

**Based in Kerala. Built to work across teams.**

Add one verified sentence on remote GCC delivery and on-site availability by agreement.

**Draft C**

**Why we remain a small team.**

We take `[verified capacity]` clients at a time so the founders stay involved.

**Recommendation:** Draft A. Do not publish a legal entity, office, service area, or capacity number until confirmed.

### A8 — Final CTA

**Current live content:** `Change how your team uses AI at work.`; `Bring tasks that take too long and we will tell you if AI is the answer.`; CTA: `See how we work` linking to Services.

**Draft A — Recommended**

**Bring us one workflow. Speak to the people who will do the work.**

CTA: `Book an audit call`

**Draft B**

**Change how your team uses AI at work.**

Bring the task that takes too long and we will tell you whether AI is the answer.

CTA: `See how we work`

**Draft C**

**Two people. One honest answer about the work.**

CTA: `Book an audit call`

**Recommendation:** Draft A. About should end in the same bounded commercial action as the trust path.

### About metadata

**Draft A — Recommended**<br>
Title: `Your AI Partner | About Elyst AI`<br>
Description: `Meet the founders who lead Elyst AI's discovery, implementation, training, and handover work from Kozhikode, Kerala.`

**Draft B**<br>
Title: `The Team Behind Elyst AI`<br>
Description: `See who leads workflow discovery, technical implementation, training, and client ownership at Elyst AI.`

**Draft C**<br>
Title: `A Small Team Close to the Work | Elyst AI`<br>
Description: `Elyst AI is a founder-led team helping businesses decide what to change, build what helps, and run it after handover.`

**Recommendation:** Draft A.

## Circle page — `/circle`

**Status:** Live secondary offer. Keep it out of the primary implementation navigation unless Circle is an active priority again.

### C1 — Hero

**Current live content:** `The Elyst AI Circle — The people in this circle are already ahead of you.` CTA: `Join them`. Opening story says the gap does not close by following more people on LinkedIn; it closes by being in the right circle.

**Draft A — Recommended**

**A focused AI community for people who apply what they learn.**

Weekly signals, practical workflows, and honest conversations with professionals using AI in their work.

CTA: `See what is included`

**Draft B**

**Stop collecting AI updates. Start applying them.**

The Circle helps professionals decide what is worth their time and practise it with people doing the same.

**Draft C**

**The people building with AI are in a room.**

Join a small, paid WhatsApp community for useful signals, working examples, and conversations that do not belong on a public feed.

**Recommendation:** Draft A. The current “ahead of you” framing creates unnecessary status pressure; the offer is stronger when defined by use.

### C2 — What members join

**Current live content:** `What you’re actually joining`; private paid WhatsApp Circle; weekly AI signals; monthly catchup; network; content library; member-only events; deals in AI.

**Draft A — Recommended**

**What you get inside.**

Weekly AI Signal · monthly catchup · practical workflow library · peer network · member-only sessions · curated tool offers.

**Draft B**

**A small rhythm, not a noisy feed.**

Five-minute weekly signal. One monthly conversation. Useful resources when you need them.

**Draft C**

**Less noise. More working examples.**

Every item should help a member decide, practise, or apply something.

**Recommendation:** Draft A. It makes the paid membership concrete without repeating the same promise six times.

### C3 — Who it is for

**Current live content:** Professionals: tried tools but nothing stuck; want to know what is worth their time; want to be around people ahead, not guessing. Founders: want clarity on where to start; delay lets others move ahead; want people building, not just talking.

**Draft A**

**For professionals who want a practical way to keep up.**

You do not need a technical background. You do need a reason to apply what you learn.

**Draft B — Recommended**

**You have tried AI. Now you want it to stick.**

For working professionals and founders who want useful signals, clearer starting points, and peers who are actually applying the work.

**Draft C**

**If your question is “What is worth using?” start here.**

The Circle is for people who want judgement and practice, not another stream of updates.

**Recommendation:** Draft B. It mirrors the actual problem without manufacturing urgency.

### C4 — Pricing

**Current live content:** `Simple, transparent pricing.`; `One membership. Everything included. No hidden charges.` Standard: `₹299/month`, cancel anytime. Early Bird: `₹199 one-time payment`, `SOLD OUT`, plus priority access/offers and a locked rate, marked `Early Bird Closed`.

**Draft A — Recommended after pricing check**

**One membership. Everything listed.**

`₹299/month` · cancel anytime

Includes the Weekly AI Signal, Monthly Catchup, Content Library, and Network.

**Draft B**

**A paid room for useful AI practice.**

The price covers the full Circle rhythm. There is no separate charge for the library or catchup.

**Draft C**

**Founding offers are closed.**

Join at the current monthly rate; if you leave and return, the rate at that time applies.

**Recommendation:** Draft A. Keep only the current price and cancellation terms after confirming the payment destination and offer status.

### C5 — FAQ

**Current live content and answers:**

- `Is this just another WhatsApp group?` — `No. The Circle is small, paid, and every member is reviewed before they get in. The experience inside is nothing like a free group, no random forwards, no noise, no irrelevant links. Everything that comes into the Circle is deliberate.`
- `How much time does this actually take?` — `As much or as little as you want to put in. The Weekly AI Signal takes five minutes to read. The Monthly Catchup is an hour at most. The library is there when you need it. There is no pressure to be active every day, the value is in the quality of what's there, not the volume.`
- `Can I cancel anytime?` — `Yes. There is no lock-in. If you decide the Circle is not for you, you can leave. The only thing you cannot take back is your founding rate; if you leave and want to rejoin later, you come back at whatever the current price is.`
- `What makes this different from following Elyst AI on social media?` — `Social media is a broadcast. The Circle is a room. What gets shared inside is more specific, more honest, and more useful than anything designed for a public audience, and the people you're in it with are having conversations you won't find anywhere else.`
- `I am not very technical. Will I be lost?` — `The Circle is not built for people who already have it figured out; it is built for people who are in the process of figuring it out. You do not need a technical background. You need the intention to actually apply what you learn.`

**Draft A — Recommended**

Keep the five questions, shorten the answers, and lead each answer with the direct response.

**Draft B**

Group under `What it is`, `What it takes`, and `Who it is for`.

**Draft C**

Replace the FAQ with **What the Circle is not**: not a free group, not a news feed, not a technical club, not a daily obligation. Retain at least three FAQ answers for objections.

**Recommendation:** Draft A. The current answers are persuasive but longer than they need to be.

### C6 — Final CTA

**Current live content:** `Everyone in this circle is moving. The only question is whether you’re in it.`; `Apply now and join the people already ahead.`; CTA: `Apply now`.

**Draft A — Recommended**

**Decide whether the Circle fits your work.**

See what is included, check the current rate, and apply.

CTA: `Apply to join`

**Draft B**

**A better AI habit needs a place to practise.**

CTA: `See membership`

**Draft C**

**Join the room, not another feed.**

CTA: `Apply to join`

**Recommendation:** Draft A. It is clear and low-pressure.

## Arvind Fashions session page — `/training/arvind-fashions`

**Publication rule:** Version A names Arvind Fashions and stays unpublished until written permission lands. Version B is the anonymised fallback. Neither version may contain a participant quote, a post-session result, or a productivity claim.

### Version A — Named client: Arvind Fashions

#### Hero

**Eyebrow:** `RECENT SESSION`

**H1 options**

1. **A full day of AI practice at Arvind Fashions**
2. **Arvind Fashions moved from AI basics to real work**
3. **One room, many functions, one day of AI practice**

**Recommendation:** Option 1. It says what happened, names the client, and does not promise an outcome.

**Sub-line options**

1. `An on-site, full-day session for around 35 people, from assistant managers to senior directors across marketing, design, finance, support, and other functions.`
2. `A full-day session at Arvind Fashions' Bangalore office, built around the work represented by a mixed room of around 35 people.`
3. `A practical on-site day that moved from AI fundamentals to function-specific application for a mixed-seniority team.`

**Recommendation:** Option 1. It gives the sponsor the room size, seniority spread, functions, and format in one line.

**Meta-strip options**

1. `Date — 20 August 2026` · `Location — Arvind Fashions South India office, Bangalore` · `Format — On site, one full day` · `Room — Around 35 people`
2. `Session date — 20 August 2026` · `Office — Arvind Fashions South India office, Bangalore` · `Format — One full day, on site` · `People — Around 35`
3. `20 August 2026` · `South India office, Bangalore` · `Full-day on-site session` · `Around 35 people`

**Recommendation:** Option 1. Use clear labels so the facts can be scanned quickly.

#### The brief

**Heading options**

1. **They wanted more from the work already happening.**
2. **The team had seen AI. They wanted to use it.**
3. **What else could AI do for the work in the room?**

**Recommendation:** Option 1. It starts from the company's request rather than from Elyst's credentials.

**Paragraph options**

1. `The team wanted to get more out of the work they already did using AI, and to see what else the technology could do that they had not considered.`
2. `People in the room had seen glimpses of what AI could do, but most did not yet have working knowledge they could apply to their own work.`
3. `The brief was practical: explore how AI could support existing work and surface uses the team had not yet considered.`

**Recommendation:** Option 1. It carries both parts of the request in one short sentence.

#### What we ran

**Heading options**

1. **Fundamentals, then work from each function.**
2. **Start with the basics. Practise on the work.**
3. **A shared starting point for a mixed room.**

**Recommendation:** Option 2. It gives the section a clear sequence without inventing an agenda or timings.

**Paragraph options**

1. `We started with fundamentals, then moved into function-specific application. Participants practised on their own real work alongside exercises we set.`
2. `The day moved from basics to examples across the functions in the room, then into practice on tasks participants recognised.`
3. `The session combined shared foundations, function-specific application, and practice on real work, with exercises set for the room.`

**Recommendation:** Option 1. It follows the actual structure most closely.

**Item 1 — fundamentals**

1. `Fundamentals first — establish a shared starting point.`
2. `Start with the basics — build a common foundation.`
3. `Begin at the fundamentals, with some prior exposure in the room.`

**Recommendation:** Option 1. It is factual and avoids implying that everyone began at the same level.

**Item 2 — function-specific application**

1. `Function-specific application — show what AI could do across the work represented in the room.`
2. `Move into each function's work — connect AI to the areas participants actually worked in.`
3. `Across the functions — explore where the technology could support different kinds of work.`

**Recommendation:** Option 1. It describes the breadth without naming unsupported tools or outputs.

**Item 3 — participants' real work**

1. `Own work — practise on tasks participants brought from their roles.`
2. `Real tasks — apply the session to work participants already understood.`
3. `Work from the room — try AI on the tasks each function recognised.`

**Recommendation:** Option 1. It makes the practice relevant to the sponsor's own team.

**Item 4 — set exercises**

1. `Set exercises — practise alongside exercises designed for the session.`
2. `Guided practice — work through exercises as well as personal tasks.`
3. `Try and compare — move between the team's work and exercises we set.`

**Recommendation:** Option 1. It preserves the two practice modes in the source facts.

**Mixed-room constraint line**

1. `Assistant managers and senior directors worked in the same room across marketing, design, finance, support, and other functions.`
2. `The material had to work for a designer and a finance manager while serving assistant managers through senior directors.`
3. `Different functions and seniority levels shared one session, so the work had to travel across the room.`

**Recommendation:** Option 1. It states the constraint directly and includes the full spread a sponsor needs to recognise.

#### The room

**Heading options**

1. **The room did not start from zero.**
2. **Exposure is not working knowledge.**
3. **What changed in the room.**

**Recommendation:** Option 2. It captures the starting point without judging the participants.

**Option 1**

`Most people had seen AI before, but mainly as glimpses of what it could do. They had not yet used it on their own work.`

`By the end, one participant called us afterwards to say that something from the day had changed how she looked at her work. Several people stayed back after the session because they wanted to build something their team could actually use, not a demo.`

**Option 2**

`The room started with exposure, questions, and no shared working knowledge. The session had to meet assistant managers and senior directors across different functions at the same time.`

`Afterwards, one participant rang to say that something covered during the day had changed how she looked at her work. Several participants stayed back to build something their team could actually use.`

**Option 3**

`People knew enough about AI to have seen its possibilities, but not enough to apply it consistently to their own work. That gave the day a clear starting point: fundamentals first, then practice.`

`One participant called after the session and told us that something covered during the day had changed how she looked at her work. Several others stayed back because they wanted to build a working thing for their team, not watch another demo.`

**Recommendation:** Option 2. It gives the mixed-room constraint room to matter and uses both real moments without adding a result claim.

#### What they left with

**Heading options**

1. **What the room left with**
2. **Work they had already tried**
3. **The day ended with something to take back**

**Recommendation:** Option 1. It is direct and does not imply measured impact.

**Item 1 — things set up during the session**

1. `Things participants had set up during the session itself.`
2. `Work they had already put into place before the day ended.`
3. `Set-ups made during the session, not left as future homework.`

**Recommendation:** Option 1. It stays closest to the source fact.

**Item 2 — things tried and seen working**

1. `Things they had tried and seen working.`
2. `Approaches participants had tested in the room and seen work.`
3. `Practice they had completed, with the output visible in front of them.`

**Recommendation:** Option 1. It is short and makes no broader performance claim.

**Item 3 — visible outputs**

1. `Outputs they could see, not just concepts described.`
2. `Visible work from the session, rather than ideas left on a slide.`
3. `Something concrete to inspect, not only a concept to remember.`

**Recommendation:** Option 1. It retains the important distinction in the brief.

**Item 4 — repeatable workflows**

1. `Workflows they could repeat afterwards.`
2. `Ways of working they could try again after the session.`
3. `Repeatable workflows to take back into their roles.`

**Recommendation:** Option 1. It keeps the claim bounded to repeatability, not business results.

**Honesty-line options**

1. `We did not measure productivity after the session. This page shows what the day was like, not a return figure.`
2. `There is no post-session productivity measure here. The evidence is the work practised and left behind, not an ROI claim.`
3. `Anyone quoting a productivity percentage after this one session would be guessing. This page records the day, not a return figure.`

**Recommendation:** Option 1. It says exactly what is and is not evidenced.

#### Feedback

[NEEDS: permissioned participant quote — do not draft]

1. `One participant called us afterwards and said that something from the day had changed how she looked at her work.`
2. `After the session, one participant rang to tell us that something covered during the day had changed how she looked at her work.`
3. `One participant followed up afterwards to say the session had changed the way she saw her work.`

**Recommendation:** Option 1. It is unmistakably reported speech and does not disclose the technique.

#### CTA

**Headline options**

1. **What would your team use AI for?**
2. **Tell us what your team needs to do better with AI.**
3. **Plan a session around the work already in your room.**

**Button:** `Plan a team session`

**Recommendation:** Option 1. It invites the reader to bring their own situation without promising a result.

### Version B — Anonymised client

#### Hero

**Eyebrow:** `RECENT SESSION`

**H1 options**

1. **A full day of AI practice at a national fashion and retail company**
2. **From AI basics to real work in one full day**
3. **A mixed-room AI training session in Bangalore**

**Recommendation:** Option 1. It keeps the client anonymous while naming the setting supplied for this version.

**Sub-line options**

1. `An on-site, full-day session for around 35 people, from assistant managers to senior directors across marketing, design, finance, support, and other functions.`
2. `A full-day session at the company's Bangalore office, built around the work represented by a mixed room of around 35 people.`
3. `A practical on-site day that moved from AI fundamentals to function-specific application for a mixed-seniority team.`

**Recommendation:** Option 1. It gives the sponsor the room size, seniority spread, functions, and format in one line.

**Meta-strip options**

1. `Date — 20 August 2026` · `Location — the company's South India office, Bangalore` · `Format — On site, one full day` · `Room — Around 35 people`
2. `Session date — 20 August 2026` · `Office — the company's South India office, Bangalore` · `Format — One full day, on site` · `People — Around 35`
3. `20 August 2026` · `South India office, Bangalore` · `Full-day on-site session` · `Around 35 people`

**Recommendation:** Option 1. Use clear labels so the facts can be scanned quickly without identifying the company.

#### The brief

**Heading options**

1. **They wanted more from the work already happening.**
2. **The team had seen AI. They wanted to use it.**
3. **What else could AI do for the work in the room?**

**Recommendation:** Option 1. It begins with the company's request and works without a client name.

**Paragraph options**

1. `The company wanted to get more out of the work its teams already did using AI, and to see what else the technology could do that they had not considered.`
2. `People in the room had seen glimpses of what AI could do, but most did not yet have working knowledge they could apply to their own work.`
3. `The brief was practical: explore how AI could support existing work and surface uses the company had not yet considered.`

**Recommendation:** Option 1. It holds both parts of the brief in one short sentence.

#### What we ran

**Heading options**

1. **Fundamentals, then work from each function.**
2. **Start with the basics. Practise on the work.**
3. **A shared starting point for a mixed room.**

**Recommendation:** Option 2. It gives the section a clear sequence without inventing an agenda or timings.

**Paragraph options**

1. `We started with fundamentals, then moved into function-specific application. Participants practised on their own real work alongside exercises we set.`
2. `The day moved from basics to examples across the functions in the room, then into practice on tasks participants recognised.`
3. `The session combined shared foundations, function-specific application, and practice on real work, with exercises set for the room.`

**Recommendation:** Option 1. It follows the actual structure most closely.

**Item 1 — fundamentals**

1. `Fundamentals first — establish a shared starting point.`
2. `Start with the basics — build a common foundation.`
3. `Begin at the fundamentals, with some prior exposure in the room.`

**Recommendation:** Option 1. It is factual and avoids implying that everyone began at the same level.

**Item 2 — function-specific application**

1. `Function-specific application — show what AI could do across the work represented in the room.`
2. `Move into each function's work — connect AI to the areas participants actually worked in.`
3. `Across the functions — explore where the technology could support different kinds of work.`

**Recommendation:** Option 1. It describes the breadth without naming unsupported tools or outputs.

**Item 3 — participants' real work**

1. `Own work — practise on tasks participants brought from their roles.`
2. `Real tasks — apply the session to work participants already understood.`
3. `Work from the room — try AI on the tasks each function recognised.`

**Recommendation:** Option 1. It makes the practice relevant to the sponsor's own team.

**Item 4 — set exercises**

1. `Set exercises — practise alongside exercises designed for the session.`
2. `Guided practice — work through exercises as well as personal tasks.`
3. `Try and compare — move between the team's work and exercises we set.`

**Recommendation:** Option 1. It preserves the two practice modes in the source facts.

**Mixed-room constraint line**

1. `Assistant managers and senior directors worked in the same room across marketing, design, finance, support, and other functions.`
2. `The material had to work for a designer and a finance manager while serving assistant managers through senior directors.`
3. `Different functions and seniority levels shared one session, so the work had to travel across the room.`

**Recommendation:** Option 1. It states the constraint directly and includes the full spread a sponsor needs to recognise.

#### The room

**Heading options**

1. **The room did not start from zero.**
2. **Exposure is not working knowledge.**
3. **What changed in the room.**

**Recommendation:** Option 2. It captures the starting point without judging the participants.

**Option 1**

`Most people had seen AI before, but mainly as glimpses of what it could do. They had not yet used it on their own work.`

`By the end, one participant called us afterwards to say that something from the day had changed how she looked at her work. Several people stayed back after the session because they wanted to build something their team could actually use, not a demo.`

**Option 2**

`The room started with exposure, questions, and no shared working knowledge. The session had to meet assistant managers and senior directors across different functions at the same time.`

`Afterwards, one participant rang to say that something covered during the day had changed how she looked at her work. Several participants stayed back to build something their team could actually use.`

**Option 3**

`People knew enough about AI to have seen its possibilities, but not enough to apply it consistently to their own work. That gave the day a clear starting point: fundamentals first, then practice.`

`One participant called after the session and told us that something covered during the day had changed how she looked at her work. Several others stayed back because they wanted to build a working thing for their team, not watch another demo.`

**Recommendation:** Option 2. It gives the mixed-room constraint room to matter and uses both real moments without adding a result claim.

#### What they left with

**Heading options**

1. **What the room left with**
2. **Work they had already tried**
3. **The day ended with something to take back**

**Recommendation:** Option 1. It is direct and does not imply measured impact.

**Item 1 — things set up during the session**

1. `Things participants had set up during the session itself.`
2. `Work they had already put into place before the day ended.`
3. `Set-ups made during the session, not left as future homework.`

**Recommendation:** Option 1. It stays closest to the source fact.

**Item 2 — things tried and seen working**

1. `Things they had tried and seen working.`
2. `Approaches participants had tested in the room and seen work.`
3. `Practice they had completed, with the output visible in front of them.`

**Recommendation:** Option 1. It is short and makes no broader performance claim.

**Item 3 — visible outputs**

1. `Outputs they could see, not just concepts described.`
2. `Visible work from the session, rather than ideas left on a slide.`
3. `Something concrete to inspect, not only a concept to remember.`

**Recommendation:** Option 1. It retains the important distinction in the brief.

**Item 4 — repeatable workflows**

1. `Workflows they could repeat afterwards.`
2. `Ways of working they could try again after the session.`
3. `Repeatable workflows to take back into their roles.`

**Recommendation:** Option 1. It keeps the claim bounded to repeatability, not business results.

**Honesty-line options**

1. `We did not measure productivity after the session. This page shows what the day was like, not a return figure.`
2. `There is no post-session productivity measure here. The evidence is the work practised and left behind, not an ROI claim.`
3. `Anyone quoting a productivity percentage after this one session would be guessing. This page records the day, not a return figure.`

**Recommendation:** Option 1. It says exactly what is and is not evidenced.

#### Feedback

[NEEDS: permissioned participant quote — do not draft]

1. `One participant called us afterwards and said that something from the day had changed how she looked at her work.`
2. `After the session, one participant rang to tell us that something covered during the day had changed how she looked at her work.`
3. `One participant followed up afterwards to say the session had changed the way she saw her work.`

**Recommendation:** Option 1. It is unmistakably reported speech and does not disclose the technique.

#### CTA

**Headline options**

1. **What would your team use AI for?**
2. **Tell us what your team needs to do better with AI.**
3. **Plan a session around the work already in your room.**

**Button:** `Plan a team session`

**Recommendation:** Option 1. It invites the reader to bring their own situation without promising a result.

### Visual direction for both versions

Reuse existing components and palette. Photography is the main asset if publication permission is granted: plan for three to five real photographs showing the room, people working at laptops, someone presenting, and the stay-back conversation if it was captured. If permission does not come through, ship the composition without photographs; do not substitute stock or generated imagery.

Use a thin meta strip under the hero for date, location, format, and room size. Show `Marketing` · `Design` · `Finance` · `Support` as quiet chips. Reuse the existing proof-band treatment where appropriate.

Do not build a fake agenda timeline with invented timings, a fake certificate, a fake results chart, a testimonial card with placeholder text, or a logo wall.

## Component-level options for the remaining repeated content

The sections above cover the main narrative choices. Use this appendix for the smaller visible units: stat captions, tabs, cards, repeated item lines, and FAQ answers. Each unit has three alternatives and a recommendation.

### Home — repeated content

#### H2 proof strip

**Section heading**

1. `What we can substantiate today`
2. `A small team, practical work`
3. `Proof of method, not scale theatre`

**Recommendation:** Option 1 once every number has a source; otherwise use Option 2.

**Businesses advised — value and caption**

1. `10+` — `AI workflows shaped around how teams actually work with AI`
2. `[verified number]` — `Workflows mapped with teams`
3. `[verified number]` — `Businesses we have advised`

**Recommendation:** Option 1 — user-supplied final caption. Verify the `10+` figure and its definition before publication.

**People trained — value and caption**

1. `3,000+` — `Founders and functional leads across India and the GCC.`
2. `[verified number]` — `Founders and functional leads trained`
3. `[verified number]` — `People who have attended our sessions`

**Recommendation:** Option 1 — user-supplied final caption. Verify the `3,000+` figure and its definition before publication.

**Industries — value and caption**

1. `4+` — `Different operating contexts but one practical approach.`
2. `[verified number]` — `Industries represented`
3. `[verified number]` — `Different kinds of work examined`

**Recommendation:** Option 1 — user-supplied final caption. Verify the `4+` figure and whether `Industries` is the correct label.

#### H4 operating model tabs

**Section heading**

1. `First, we map it. Then we prove it. Then you own it.`
2. `Three phases. One working system.`
3. `From workflow map to handover.`

**Recommendation:** Option 1. It is already the strongest explanation of the sequence.

**Tab 1 label**

1. `01 Identify`
2. `01 Audit`
3. `01 Find the first opportunity`

**Recommendation:** Option 1. Keep the service label consistent with Services.

**Tab 1 title**

1. `Find the one area worth doing first.`
2. `Understand where the work stalls.`
3. `Decide whether this deserves a build.`

**Recommendation:** Option 1. It keeps discovery focused and non-technical.

**Tab 1 description**

1. `We understand the workflow, the friction, and the cost before anything gets built.`
2. `We map what comes in, what happens next, who owns it, and where the work waits.`
3. `We inspect the work first, then tell you whether AI belongs in the answer.`

**Recommendation:** Option 1. It is concise and preserves the audit boundary.

**Tab 2 label**

1. `02 Build`
2. `02 Prove`
3. `02 Build the useful slice`

**Recommendation:** Option 1. It matches the Services phase name.

**Tab 2 title**

1. `Build around the tools your team already runs.`
2. `Prove the smallest useful system.`
3. `Turn the agreed workflow into something testable.`

**Recommendation:** Option 1. It is practical and avoids a broad transformation promise.

**Tab 2 description**

1. `We build the smallest useful system, with human review where it matters.`
2. `We test the working slice on representative work and make exceptions visible.`
3. `We fit the build into the tools and approvals the team already uses.`

**Recommendation:** Option 1. It keeps the sentence simple and leaves detailed testing to Services.

**Tab 3 label**

1. `03 Handover`
2. `03 Own it`
3. `03 Run it`

**Recommendation:** Option 1. Handover is the clearest delivery term.

**Tab 3 title**

1. `Leave with a system your team can own.`
2. `Train the people who will run it.`
3. `Make the handover part of the build.`

**Recommendation:** Option 1. It states the client's ownership outcome.

**Tab 3 description**

1. `We train your team, document the limits, and hand the system over.`
2. `Access, runbook, known limits, and a named owner are clear before we step back.`
3. `The client team gets the context and access needed to operate what was built.`

**Recommendation:** Option 1. It is the safest version until every handover artefact is standardised.

#### H5 delivery-principle cards

**Card 1 — title**

1. `Custom by design`
2. `Built for the workflow`
3. `Work before tools`

**Recommendation:** Option 1. It retains the existing principle label.

**Card 1 — description**

1. `We build the system around your team, not around another AI tool.`
2. `The workflow decides what gets built; the tool does not decide the workflow.`
3. `We start with the work and fit the technology around it.`

**Recommendation:** Option 1. It is closest to the current live copy.

**Card 2 — title**

1. `Secure by default`
2. `Agree the boundary first`
3. `Data and access, decided early`

**Recommendation:** Option 1. It is familiar and short.

**Card 2 — description**

1. `Data, access, and limits are agreed before we build.`
2. `The system only gets the access the workflow requires, agreed in writing.`
3. `We make the data boundary and approval boundary visible before testing.`

**Recommendation:** Option 1. It avoids implying a security certification.

**Card 3 — title**

1. `Built around your tools`
2. `Fit the existing stack`
3. `Work where your team already works`

**Recommendation:** Option 1. It is direct and matches the existing label.

**Card 3 — description**

1. `We fit the system into the tools your team already runs.`
2. `The useful system should meet the team in its existing tools.`
3. `We add only what the workflow needs to the tools already in use.`

**Recommendation:** Option 1. It is the cleanest promise.

**Card 4 — title**

1. `Tested on real work`
2. `Proof before rollout`
3. `Test the exception, too`

**Recommendation:** Option 1. It states the method without introducing a new term.

**Card 4 — description**

1. `We test against the work the system is meant to improve, and iterate before it goes live.`
2. `Representative work and likely exceptions are tested before the team relies on the system.`
3. `The system is checked on real inputs, human review, and the cases that fall outside the normal path.`

**Recommendation:** Option 1. It is already clear and appropriately bounded.

#### H7 FAQ answers

**Section heading**

1. `Questions worth answering before we start.`
2. `Before you book, know this.`
3. `The useful questions come first.`

**Recommendation:** Option 1. It is neutral and search-friendly.

**How is it priced?**

1. `Per project, paid in phases.`
2. `We scope the work first, then price it by phase.`
3. `The proposal sets the scope, phases, and payment schedule before work starts.`

**Recommendation:** Option 1. It is the verified current answer and avoids an unapproved pricing model.

**How long does it take?**

1. `We commit to a timeline after the audit, not before.`
2. `The workflow decides the timeline. We do not guess before we understand it.`
3. `You get a timeline with the proposal, after the workflow and scope are clear.`

**Recommendation:** Option 1. It is the least likely to create a promise.

**What if AI is not the answer?**

1. `We say so, and tell you what would help instead.`
2. `The answer can be a process fix, an existing tool, a bounded build, or not yet.`
3. `We will not force AI into a workflow that needs a different fix.`

**Recommendation:** Option 1. It is short enough for the homepage; use Option 2 on Services.

**Who owns it afterwards?**

1. `You do. Accounts and access transfer at handover.`
2. `Your named owner receives the access, runbook, limits, and agreed support terms.`
3. `The handover ends with your team able to run what was built.`

**Recommendation:** Option 1. It is the clearest ownership statement.

#### H8 training bridge

**Heading**

1. `Need to train the team first?`
2. `Not every team needs a build first.`
3. `Build capability before you build the system.`

**Recommendation:** Option 1. It creates a clear secondary path without distracting from implementation.

**Description**

1. `We design practical AI sessions around your roles, approved tools, and real work.`
2. `Sometimes the right next step is shared practice before a workflow build.`
3. `Your team can practise the work first, then decide what deserves a system.`

**Recommendation:** Option 1. It is specific and aligned with the Training page.

**CTA**

1. `Explore training`
2. `Plan a team session`
3. `See the training approach`

**Recommendation:** Option 1 on Home; use Option 2 only on the route-specific Training CTA.

### Services — repeated content

#### S3 Identify items

**What we look at: workflow today**

1. `How the team works now`
2. `What comes in, what happens next, and who owns it`
3. `The current path from input to decision`

**Recommendation:** Option 1. It is short enough for a card.

**What we look at: where AI can help**

1. `Where AI can help`
2. `Which step is worth changing`
3. `Where a system could remove repeat work`

**Recommendation:** Option 1. It avoids saying AI will help before the audit.

**What we look at: data**

1. `What data exists and how clean it is`
2. `The source material the workflow depends on`
3. `What information is available, missing, or restricted`

**Recommendation:** Option 1. It is concrete and already part of the live content.

**What we look at: cost**

1. `What it costs in time and errors`
2. `Where delay, rework, or mistakes show up`
3. `The visible cost of leaving the workflow as it is`

**Recommendation:** Option 1. Keep both time and errors visible.

**What we look at: previous attempts**

1. `What you have already tried`
2. `Which tools or pilots did not stick`
3. `What the team has tested so far`

**Recommendation:** Option 1. It does not assume a failed implementation.

**What you get: current-state map**

1. `A map of the workflow today`
2. `A clear view of how the work moves now`
3. `The current workflow, written down`

**Recommendation:** Option 1. It names the deliverable plainly.

**What you get: first opportunity**

1. `The one opportunity worth doing first`
2. `A ranked first step`
3. `A decision on what to examine next`

**Recommendation:** Option 1 when ranking is genuinely delivered; otherwise Option 3.

**What you get: risks and readiness**

1. `Risks and data readiness`
2. `Known limits, dependencies, and missing inputs`
3. `What could block the work before it starts`

**Recommendation:** Option 1. It is concise and uses the current service language.

**What you get: next step**

1. `A success measure and a next step`
2. `A useful measure and a clear decision`
3. `The next action, including a reason not to build if that is the answer`

**Recommendation:** Option 1 only when the measure is agreed; use Option 2 if it is still being defined.

**Boundary line**

1. `Not every audit ends in a build. Sometimes the answer is a process fix — and we will say so.`
2. `If the workflow needs a process change, an existing tool, or more evidence, that is what we will recommend.`
3. `The audit can end with a build, a different fix, or a decision to wait.`

**Recommendation:** Option 1. It is the strongest trust signal and already fits the site voice.

#### S4 Build items

**Item: scoping and architecture**

1. `Scoping and architecture`
2. `Define the useful system before building it`
3. `Turn the approved workflow into a build plan`

**Recommendation:** Option 1. Keep the technical label available for buyers who need it.

**Item: testing on real work**

1. `Prototype and testing on real work`
2. `Test a working slice on representative inputs`
3. `Build, test, and inspect the output`

**Recommendation:** Option 1. It is specific without promising deployment.

**Item: existing tools**

1. `Integration with tools you already use`
2. `Fit the workflow into the existing tools`
3. `Connect only what the workflow requires`

**Recommendation:** Option 1. It matches the current live item.

**Item: review and exceptions**

1. `Human review and exception paths`
2. `Make the approval point and edge cases explicit`
3. `Decide what happens when the normal path breaks`

**Recommendation:** Option 1. It preserves the human boundary in the service list.

**Item: deployment and documentation**

1. `Deployment and documentation`
2. `Put it into use and explain how it runs`
3. `Release the system with its limits documented`

**Recommendation:** Option 1. It avoids claiming that every build is deployed.

**Proposal item: scope**

1. `Scope and exclusions`
2. `What is included and what is not`
3. `The boundary of this phase`

**Recommendation:** Option 1. It is easiest to scan in a proposal list.

**Proposal item: milestones**

1. `Milestones, by phase`
2. `What happens in each phase`
3. `The work and decision at each stage`

**Recommendation:** Option 1. It makes the phased model explicit.

**Proposal item: measurement**

1. `How success is measured`
2. `The measure we agree before testing`
3. `What we will inspect to judge the build`

**Recommendation:** Option 1. It is clear without pretending every outcome is guaranteed.

**Proposal item: payment**

1. `A phased payment schedule`
2. `Payment tied to the agreed phases`
3. `When payment is due at each stage`

**Recommendation:** Option 1. Use the exact commercial terms from the signed proposal.

#### S5 Handover items

**What you get: user training**

1. `Training for the people who use it`
2. `Practice for the people who will run it`
3. `A working handover for the team that takes over`

**Recommendation:** Option 1. It is the clearest and least expansive.

**What you get: ownership pack**

1. `A runbook and a named owner`
2. `A named owner, access, and a runbook`
3. `The person, documents, and access needed to run it`

**Recommendation:** Option 1. Keep the expected artefacts explicit.

**What you get: limits and escalation**

1. `Known limits and an escalation path`
2. `What the system cannot do and what happens next`
3. `Exceptions, limits, and the route to human help`

**Recommendation:** Option 1. It is direct and already evidence-bounded.

**What handover means: independence**

1. `You are not locked in`
2. `Your team has the access to operate it`
3. `The system is explained, not held by the builder`

**Recommendation:** Option 1. It is the cleanest commercial reassurance.

**What handover means: operation**

1. `Your team can run it without us`
2. `The named owner knows what to do next`
3. `The workflow can continue after the handover meeting`

**Recommendation:** Option 1 only when training and access transfer are complete.

**What handover means: support**

1. `Support continues only if you want it`
2. `Any ongoing support is agreed separately`
3. `Maintenance is scoped only where the system needs it`

**Recommendation:** Option 2. It is the safest general statement before a support period is signed.

#### S8 fit-gate items

**Does not work if: broad ambition**

1. `We want to add AI to the business.`
2. `We have an AI goal but no workflow to examine.`
3. `The starting point is a tool, not a task.`

**Recommendation:** Option 1. It mirrors the visitor's likely language.

**Does not work if: no owner**

1. `Nobody really owns this process.`
2. `There is no person who can decide or review.`
3. `The workflow has no accountable owner.`

**Recommendation:** Option 1. It is plain and non-technical.

**Does not work if: no review**

1. `We want AI to decide and nobody checks.`
2. `We want high-impact decisions made without human review.`
3. `Nobody is available to approve an exception.`

**Recommendation:** Option 1. It makes the safety boundary clear.

**Does not work if: no definition of success**

1. `We just want to try something and see.`
2. `We cannot describe what a useful change would look like.`
3. `The project has no test, owner, or next decision.`

**Recommendation:** Option 1. It is the most recognisable phrase from the live page.

**Works if: concrete cost**

1. `A specific task is costing us time or leads.`
2. `A repeated workflow is creating visible delay or rework.`
3. `The team can name the task that needs attention.`

**Recommendation:** Option 1. It keeps the invitation practical.

**Works if: owner**

1. `One person owns it and wants it fixed.`
2. `A named owner can make decisions and review the work.`
3. `Someone can stay accountable from audit to handover.`

**Recommendation:** Option 1. It is the shortest.

**Works if: capability goal**

1. `I want to make my team more capable with AI.`
2. `The team needs a consistent way to use AI on this work.`
3. `We want the people doing the work to help shape the change.`

**Recommendation:** Option 2. It avoids the vague `AI-Native` label.

**Works if: clear outcome**

1. `We can describe what good looks like.`
2. `We can name the next decision the workflow should support.`
3. `We know what we want to inspect after the test.`

**Recommendation:** Option 1. It is the clearest qualification line.

#### S10 FAQ answers

**How long does it take?**

1. `It depends on the workflow. We commit to timelines after we understand it, not before.`
2. `We will give you a timeline once the workflow, scope, and test are clear.`
3. `There is no honest timeline until we know what is being built.`

**Recommendation:** Option 1. It is already the strongest bounded answer.

**What data access do you need?**

1. `Only what the workflow requires, agreed in writing first.`
2. `The minimum access needed to inspect, test, and run the agreed workflow.`
3. `We define the data boundary before access is granted.`

**Recommendation:** Option 1. It does not promise a fixed access pattern for every project.

**What if AI is not the answer?**

1. `We say so, and tell you what would help instead.`
2. `We may recommend a process fix, an existing tool, a bounded build, or not yet.`
3. `The audit is allowed to end without an AI build.`

**Recommendation:** Option 1 for brevity; Option 2 for the detailed Services page.

**Who owns it afterwards?**

1. `You do. Accounts and admin transfer at handover.`
2. `Your team owns the agreed system, access, and documentation after handover.`
3. `The named client owner receives the access and runbook.`

**Recommendation:** Option 1. It is the clearest current answer.

**What support is included?**

1. `An agreed period, defined in the proposal.`
2. `Support is included only where the proposal says it is.`
3. `Any maintenance or follow-on support is scoped and priced separately.`

**Recommendation:** Option 1. It keeps the answer tied to the proposal.

**How is it priced?**

1. `Per project, paid in phases. Never one upfront sum.`
2. `The proposal sets the phase payments after scope is agreed.`
3. `Pricing follows the workflow and is broken into the agreed phases.`

**Recommendation:** Option 1 only if the commercial policy is confirmed; otherwise use Option 2.

**How are scope changes handled?**

1. `Written down and agreed before anything changes. Nothing moves on a verbal note.`
2. `A scope change is recorded, priced, and agreed before work moves.`
3. `The original boundary stays visible; changes are decisions, not assumptions.`

**Recommendation:** Option 1. It is operational and unambiguous.

**How do we share credentials?**

1. `Through secure channels only. Never by email or web form.`
2. `We agree a secure access method before credentials are shared.`
3. `Do not send credentials in email or forms; use the agreed secure channel.`

**Recommendation:** Option 1. Keep the instruction short and prominent.

**Can you guarantee a result?**

1. `No. We promise what the system will do, not what it will earn you.`
2. `No. We agree the test and measure, then report what the evidence shows.`
3. `We can define the system and the test; we cannot promise a business result before either exists.`

**Recommendation:** Option 1. It is the strongest honest answer and matches the site's tone.

### Training — repeated content on `/training`

#### T2 session-input tabs

**Section heading**

1. `Every useful session starts with three things.`
2. `Before the room, we ask three questions.`
3. `No generic room. No generic demo.`

**Recommendation:** Option 1. It creates a simple three-part frame.

**Your Role — description**

1. `We start with the people who will use the session.`
2. `We shape the session around the roles in the room.`
3. `The exercises begin with who needs to use the work afterwards.`

**Recommendation:** Option 1. It is the clearest version of the current copy.

**Your Tools — description**

1. `We work inside the tools your team already runs.`
2. `We use the approved tools the team already has access to.`
3. `The session stays close to the tools people will actually use.`

**Recommendation:** Option 1. It avoids naming tools that were not supplied.

**Your Work — description**

1. `We practise on the tasks that matter in the room.`
2. `Participants bring the work they want to understand and improve.`
3. `The exercises connect to real tasks, not only generic examples.`

**Recommendation:** Option 1. It is short and credible.

#### T4 audience cards

**Card 1 — title**

1. `Companies rolling out AI tools to a team`
2. `Teams that need a shared way to use AI`
3. `Leaders making AI practical across a team`

**Recommendation:** Option 1. It describes the buyer situation without claiming scale.

**Card 1 — description**

1. `Built around the roles, tools, and real work already inside the team.`
2. `Give people a common method for using approved AI tools on relevant work.`
3. `Help a team move from individual experiments to shared practice.`

**Recommendation:** Option 1. It is closest to the current live promise.

**Card 2 — title**

1. `Departments needing role-specific workflows`
2. `Functions that need different AI practice`
3. `Cross-functional teams working from different tasks`

**Recommendation:** Option 1. It preserves the established category.

**Card 2 — description**

1. `Built around the roles, tools, and real work already inside the team.`
2. `Make the session useful to each function without splitting the room into separate programmes.`
3. `Connect a shared foundation to the different work each function actually does.`

**Recommendation:** Option 3. It explains the value of role-specific design without promising separate modules.

#### T5 session-design tabs

**Section heading**

1. `How we build your session.`
2. `Discover. Design. Deliver.`
3. `Make the session fit before it starts.`

**Recommendation:** Option 1. It is simple and works with the three tabs.

**Discover — title**

1. `Learn the roles, tools, and tasks that matter.`
2. `Understand who is in the room and what they do.`
3. `Find the work the session needs to serve.`

**Recommendation:** Option 1. It retains the current three-part input.

**Discover — description**

1. `We learn the roles, the tools, and the tasks that matter.`
2. `We use the team's context to decide what belongs in the session.`
3. `We find the common foundation and the function-specific work.`

**Recommendation:** Option 1. It is the clearest factual description.

**Design — title**

1. `A small set of concepts and tailor-made hands-on exercises.`
2. `Choose the concepts the room needs, then build the practice around them.`
3. `Turn the team's work into exercises people can try.`

**Recommendation:** Option 1. It stays closest to the existing service description.

**Design — description**

1. `We keep the concepts focused and shape the exercises around the work.`
2. `The material has to work for the different roles and starting points in the room.`
3. `We make the practice specific enough to use without inventing a new agenda.`

**Recommendation:** Option 2. It addresses the mixed-room constraint directly.

**Deliver — title**

1. `Practise on real work with a clear view of what AI can do.`
2. `Use the method on tasks the team recognises.`
3. `Leave with work the room has tried, not only heard about.`

**Recommendation:** Option 1. It is clear about what happens during delivery.

**Deliver — description**

1. `Participants practise on real work and leave with a clear next step.`
2. `The room tries the work, checks what happens, and decides what to carry forward.`
3. `The session ends with practice and a next action, not a list of tools.`

**Recommendation:** Option 1. It is appropriately bounded for the general training page.

#### T6 outcome cards

**Card 1 — title**

1. `Clarity`
2. `Know what AI can do`
3. `A realistic starting point`

**Recommendation:** Option 1. Keep the existing short card label.

**Card 1 — description**

1. `A realistic view of what AI can and cannot do.`
2. `The team leaves with useful expectations, not a collection of impressive demos.`
3. `People can see where AI may fit and where it should not be forced.`

**Recommendation:** Option 1. It is the most fact-bounded.

**Card 2 — title**

1. `Habits`
2. `Use the tools better`
3. `A method people can repeat`

**Recommendation:** Option 1. It matches the current content model.

**Card 2 — description**

1. `Better habits with the tools you already pay for.`
2. `Small changes that fit into the work people already recognise and repeat.`
3. `A shared way to approach familiar tasks with the approved tools.`

**Recommendation:** Option 1. Keep the existing proof level; do not imply adoption data.

**Card 3 — title**

1. `Practice`
2. `Try the real work`
3. `Workflows practised in the room`

**Recommendation:** Option 1. It is simple and clear.

**Card 3 — description**

1. `Role-specific workflows practised in the room.`
2. `Exercises shaped around the tasks that matter to each group.`
3. `Participants try relevant work instead of watching a generic demonstration.`

**Recommendation:** Option 1. It keeps the unit short for a card.

**Card 4 — title**

1. `Next step`
2. `What happens next`
3. `A clear continuation`

**Recommendation:** Option 1. It is the most direct label.

**Card 4 — description**

1. `A clear next step after the session.`
2. `The room knows what to try next and what needs a deeper look first.`
3. `Participants leave knowing which task to carry forward.`

**Recommendation:** Option 1. It avoids claiming that the next step was completed.

#### T7 proof figures and training proof card

**Figure 1 — people trained**

1. `[verified number]` — `People trained`
2. `[verified number]` — `People who have attended our sessions`
3. `[verified number]` — `Founders and functional leads trained`

**Recommendation:** Option 1 until the number's definition and source are reconciled.

**Figure 2 — live sessions**

1. `[verified number]` — `Live sessions`
2. `[verified number]` — `Sessions delivered`
3. `[verified number]` — `Rooms we have worked in`

**Recommendation:** Option 1. Keep the word `live` only if the count excludes other formats.

**Figure 3 — industries**

1. `[verified number]` — `Industries`
2. `[verified number]` — `Operating contexts`
3. `[verified number]` — `Kinds of work represented`

**Recommendation:** Option 2 if the source counts contexts rather than formal industries.

**Recent-session heading**

1. `AI training in the room, not just on the slide.`
2. `A recent session, built around real work.`
3. `What practical AI training looks like in a mixed room.`

**Recommendation:** Option 1 for the Training landing page; use the detailed Arvind page copy after permission is resolved.

**Recent-session description**

1. `A session for a fashion and retail team, moving from fundamentals to function-specific practice.`
2. `See how a full-day session worked across different roles, tools, and tasks.`
3. `A practical training day with shared foundations and work from the functions in the room.`

**Recommendation:** Option 1. It stays close to the supplied Arvind facts without adding results.

**Recent-session feedback state**

1. [NEEDS: permissioned participant quote — do not draft]
2. `Participant feedback will be added after written permission.`
3. `No written participant feedback is available for publication yet.`

**Recommendation:** Option 1 on the proof card, with the reported-speech line kept on the detail page only.

**Recent-session CTA**

1. `See the session`
2. `Read the session snapshot`
3. `See how the day worked`

**Recommendation:** Option 1. It is the shortest route label.

#### T9 programme-history items

Keep programme names only if each programme remains current and has a live destination.

**AI Yathra — description**

1. `A practical AI learning programme.`
2. `A programme for learning how AI fits into everyday work.`
3. `AI learning built around use, not only awareness.`

**Recommendation:** Option 1 until the original programme description is reverified.

**AI for Juniors — description**

1. `AI learning for younger participants.`
2. `A programme introducing practical AI use to juniors.`
3. `An earlier learning programme for a younger audience.`

**Recommendation:** Option 3 if the programme is no longer actively open.

**Elyst AI Circle — description**

1. `A paid WhatsApp community for people applying AI at work.`
2. `A smaller room for useful signals, workflows, and conversations.`
3. `Ongoing AI practice outside a one-day session.`

**Recommendation:** Option 1. It keeps the separate Circle offer distinct.

**AI for Work — description**

1. `A practical AI programme for work.`
2. `A programme for building better AI habits at work.`
3. `An earlier cohort-based AI learning offer.`

**Recommendation:** Option 3 unless a current cohort is open.

#### T10 FAQ answers

**Can it be customised?**

1. `Yes. That happens before we design anything.`
2. `Yes. We shape the session around the roles, tools, and work in the room.`
3. `Yes. The audience and work decide what the session contains.`

**Recommendation:** Option 1. It is the shortest direct answer.

**Can you use our tools?**

1. `Yes, and we prefer it.`
2. `Yes. We work with the approved tools your team already uses.`
3. `Where access allows, practice happens in the tools people will use afterwards.`

**Recommendation:** Option 1. Use Option 2 when the approval boundary needs stating.

**How many people?**

1. `Confirmed in the proposal, based on format.`
2. `We confirm the room size and format before we design the session.`
3. `The right format depends on who needs to practise together.`

**Recommendation:** Option 1. It avoids a universal headcount claim.

**Suitable for beginners?**

1. `Yes. Sessions are built around the room.`
2. `Yes. We start from the room's current level and move towards its real work.`
3. `Yes, provided the session is designed for the people attending.`

**Recommendation:** Option 1. It is concise and already true to the offer.

**On site or remote?**

1. `Both.`
2. `Both, depending on the format and the work to be practised.`
3. `We confirm the delivery format during planning.`

**Recommendation:** Option 1. Add the qualifier only where operationally necessary.

**What do you need from us?**

1. `Real work examples and your tool list.`
2. `The audience, the tools they can use, and examples of the work they want to practise.`
3. `Enough context to shape the session around the people and tasks in the room.`

**Recommendation:** Option 1. It is concrete and easy for a sponsor to prepare.

### Circle — repeated content

#### C2 membership benefits

**Weekly AI Signal — title**

1. `Weekly AI Signal`
2. `The weekly signal`
3. `What matters this week`

**Recommendation:** Option 1. It preserves the named benefit.

**Weekly AI Signal — description**

1. `AI updates that matter to work, filtered.`
2. `A short filter for the AI news worth your attention.`
3. `The useful signal without the daily stream.`

**Recommendation:** Option 1. It does not promise a fixed reading time.

**Monthly Catchup — title**

1. `Monthly Catchup`
2. `The monthly room`
3. `One useful conversation each month`

**Recommendation:** Option 1. It matches the current offer name.

**Monthly Catchup — description**

1. `Honest conversations about what members are trying.`
2. `A monthly conversation about what is working, unclear, or worth testing.`
3. `A place to bring the questions that do not fit a public feed.`

**Recommendation:** Option 1. It is specific without promising outcomes.

**The Network — title**

1. `The Network`
2. `People applying AI at work`
3. `A room of practical peers`

**Recommendation:** Option 1. Retain the existing named benefit.

**The Network — description**

1. `People building with AI, not just talking about it.`
2. `A peer room for people figuring out where AI belongs in their work.`
3. `Other professionals who are trying, applying, and comparing notes.`

**Recommendation:** Option 2. It avoids an unsupported claim about what every member is doing.

**The Content Library — title**

1. `The Content Library`
2. `Practical workflows, kept in one place`
3. `The library of things worth trying`

**Recommendation:** Option 1. Keep the existing content label if the library exists at launch.

**The Content Library — description**

1. `Step-by-step workflows you can return to when you need them.`
2. `Practical resources for applying the ideas after the signal.`
3. `A place to find the workflows discussed inside the Circle.`

**Recommendation:** Option 1, if step-by-step material is actually available.

**Member-Only Events — title**

1. `Member-Only Events`
2. `Sessions for members`
3. `Occasional member sessions`

**Recommendation:** Option 1 only when events are an active part of the offer.

**Member-Only Events — description**

1. `Sessions and conversations available to members.`
2. `Events built for the questions members are working through.`
3. `Private sessions when there is something worth bringing the room together for.`

**Recommendation:** Option 3. It avoids implying a fixed event calendar.

**Deals in AI — title**

1. `Deals in AI`
2. `Member offers`
3. `Useful offers, when available`

**Recommendation:** Option 3 if offers are occasional; otherwise Option 1.

**Deals in AI — description**

1. `Access to member offers in AI.`
2. `Relevant discounts and offers shared when they are worth sharing.`
3. `Offers connected to the tools and resources members are considering.`

**Recommendation:** Option 2. It does not imply that a deal is always available.

#### C3 audience lines

**Professionals — title**

1. `You have tried AI. Now you want it to stick.`
2. `For professionals who want a practical way to keep up.`
3. `For people who want judgement, not another feed.`

**Recommendation:** Option 1. It starts from the problem the reader recognises.

**Professionals — description**

1. `You do not need a technical background. You do need a reason to apply what you learn.`
2. `You want to know what is worth your time and how to use it in your work.`
3. `You have seen the tools; now you want useful signals and a place to practise.`

**Recommendation:** Option 1. It is direct and sets the right expectation.

**Founders — title**

1. `For founders who want clarity on where to start.`
2. `You want AI to move from idea to useful work.`
3. `For founders who want to apply, not just follow.`

**Recommendation:** Option 1. It is the least inflated version.

**Founders — description**

1. `You want people building, not just talking.`
2. `The Circle gives you a place to compare practical choices before you take them into the business.`
3. `You want a clearer starting point and peers who are trying the work.`

**Recommendation:** Option 3. It keeps the benefit grounded in clarity and peer context.

#### C4 pricing units

**Pricing heading**

1. `Simple, transparent pricing.`
2. `One membership. Everything listed.`
3. `A paid room with one clear rate.`

**Recommendation:** Option 1. Use it only while the payment flow and rate are current.

**Membership line**

1. `₹299/month · cancel anytime`
2. `₹299 per month · no lock-in`
3. `Current rate: ₹299/month · cancel when you choose`

**Recommendation:** Option 1. It matches the live offer and is easiest to scan.

**Included line**

1. `One membership. Everything included. No hidden charges.`
2. `The monthly rate includes the full Circle offer listed here.`
3. `Weekly signal, monthly catchup, library, network, events, and offers in one membership.`

**Recommendation:** Option 1 only if every listed benefit is active; otherwise use Option 2.

**Closed early-bird line**

1. `Founding offers are closed.`
2. `The early-bird rate is no longer available.`
3. `Join at the current monthly rate; founding access has ended.`

**Recommendation:** Option 1. It does not repeat a sold-out price that visitors cannot buy.

#### C5 FAQ answers

**Is this just another WhatsApp group?**

1. `No. It is a small, paid room with deliberate content and reviewed membership.`
2. `No. The value is in the filter, the people, and the conversations — not the volume of messages.`
3. `No. It is built for useful signals and application, not random forwards.`

**Recommendation:** Option 1. It answers the objection directly without overpromising an experience.

**How much time does this actually take?**

1. `As much or as little as you want to put in. The value is in the quality, not the volume.`
2. `There is a weekly signal, a monthly catchup, and a library you can use when relevant.`
3. `You do not need to be active every day; use the parts that help you apply the work.`

**Recommendation:** Option 1. Remove exact time claims unless the schedule remains current.

**Can I cancel anytime?**

1. `Yes. There is no lock-in.`
2. `Yes. Cancel when you choose; a later return uses the then-current rate.`
3. `Yes. You can leave, but a founding rate cannot be reclaimed after it ends.`

**Recommendation:** Option 1 for the short FAQ; use Option 2 if return pricing matters operationally.

**What makes this different from following Elyst AI on social media?**

1. `Social media is a broadcast. The Circle is a room.`
2. `The Circle is more specific and interactive than a public feed.`
3. `You get a place to ask, compare, and apply — not only receive updates.`

**Recommendation:** Option 1. It is the strongest concise distinction.

**I am not very technical. Will I be lost?**

1. `No. You do not need a technical background; you need the intention to apply what you learn.`
2. `No. The Circle is for people figuring out how AI fits their work.`
3. `No. We keep the focus on useful work, not technical jargon.`

**Recommendation:** Option 1. It sets the participation expectation honestly.

## Utility and lifecycle pages

These pages are not primary marketing pages, but their copy still affects trust and conversion.

### Booking page — `/book/identify`

**Current live content:** Eyebrow `SERVICES`; H1 `Book an AI workflow call.`; support `Choose a suitable time below.`; calendar wrapper; no-script fallback says JavaScript is required and offers a direct Cal.com link.

**Draft A — Recommended**

**Book an AI workflow call.**

Bring one task that takes too long. Choose a time below.

Fallback: `The calendar needs JavaScript. You can also open the direct booking link.`

**Draft B**

**Choose a time to discuss one workflow.**

We will use the call to understand what comes in, where it stalls, and what a useful next step could be.

**Draft C**

**Start with the work, not the tool.**

Book a short call about the workflow you want to change.

**Recommendation:** Draft A. It preserves the route's purpose and gives the visitor a useful preparation cue.

### Booking page — `/book/training`

**Current live content:** Eyebrow `TRAINING`; H1 `Plan a team AI training session.`; support `Choose a suitable time below.`; calendar wrapper.

**Draft A — Recommended**

**Plan a team AI training session.**

Bring the audience, work, and tools you want the session to fit. Choose a time below.

**Draft B**

**Choose a time to plan the session.**

We will discuss who is in the room, what should change, and what participants can practise.

**Draft C**

**Make the session relevant before it starts.**

Book a planning call around your team's roles, tools, and work.

**Recommendation:** Draft A.

### Booking confirmation — `/booking-complete`

**Current live content:** Eyebrow `CONFIRMED`; H1 `We will see you soon.`; audit support: `Your booking is confirmed. We will use the time to understand the workflow you want to change.`; training support: `Your booking is confirmed. We will use the time to understand your team, tools, and training goals.`; CTA: `Return home`.

**Draft A — Recommended**

**We will see you soon.**

Your booking is confirmed. We will use the time to understand `[your workflow / your team, tools, and training goals]`.

CTA: `Return home`

**Draft B**

**Your conversation is booked.**

Bring one workflow or one training challenge. We will start there.

**Draft C**

**Next: a useful conversation about the work.**

Your time is confirmed. No preparation deck is required.

**Recommendation:** Draft A. The current copy is already clear; only add preparation guidance if operationally true.

### Closed registration — `/register`

**Current live content:** Eyebrow `ENROLLMENT CLOSED`; H1 `Batch 1 is full. Batch 2 is coming soon.`; support `We have closed registrations for this cohort. The next batch will open in a few weeks — stay tuned.`; CTA: `Explore Training`.

**Draft A — Recommended**

**This cohort is full.**

Registration for Batch 1 is closed. Visit Training to see the current team-session offer, or return when Batch 2 opens.

CTA: `Explore training`

**Draft B**

**Batch 1 is closed. Batch 2 will open soon.**

Leave this page as a status message only; do not imply a date until one is known.

CTA: `See training`

**Draft C**

**AI for Work is between cohorts.**

The next opening will be announced here. For teams, explore the custom training route.

CTA: `Explore team training`

**Recommendation:** Draft A. It gives the visitor a relevant current route instead of asking them to “stay tuned.”

### Privacy placeholder — `/privacy`

**Current live content:** H1 `Privacy`; `This page is being updated. For questions about your information, contact us at info@elystai.com.`

This is legal content, not marketing copy. Do not invent a policy.

**Draft A — Recommended pending legal review**

**Privacy**

We are updating this page. For questions about how Elyst AI handles your information, contact `info@elystai.com`.

**Draft B**

**Privacy policy coming soon**

Until the full policy is published, contact `info@elystai.com` with privacy questions.

**Draft C**

**How we handle your information**

This page will explain what we collect, why we collect it, how long we keep it, and how to contact us. The complete policy is pending legal review.

**Recommendation:** Draft A. It is accurate without pretending the page is a complete policy. Publish the full legal document before collecting more personal data.

### Terms placeholder — `/terms`

**Current live content:** H1 `Terms`; `This page is being updated. For questions about our services, contact us at info@elystai.com.`

**Draft A — Recommended pending legal review**

**Terms**

We are updating this page. For questions about Elyst AI services, contact `info@elystai.com`.

**Draft B**

**Terms of service coming soon**

Please contact `info@elystai.com` if you need service terms before proceeding.

**Draft C**

**Service terms**

The complete terms will describe scope, payment, access, ownership, support, and limitations. This page is pending legal review.

**Recommendation:** Draft A. Do not create legal obligations through improvised marketing text.

### 404 page

**Current live content:** `404`; H1 `This page doesn’t exist.`; support `The link might be old, mistyped, or we may have moved it. Everything you need is a click away.`; CTAs `Go to Home`; `Explore Services`.

**Draft A — Recommended**

**This page does not exist.**

The link may be old or mistyped. Start at the homepage or see how we work.

CTAs: `Go to home` · `Explore services`

**Draft B**

**The workflow moved.**

This page is no longer here. The main routes are still open.

CTAs: `Go to home` · `See services`

**Draft C**

**Wrong turn.**

Try the homepage, Services, or Training.

CTAs: `Go to home` · `Explore training`

**Recommendation:** Draft A. It is direct and helpful without turning a navigation error into a joke.

## Redirected routes

There is no unique live content to rewrite for `/aios`, `/learn`, `/ai-for-work`, `/juniors`, `/waitlist`, `/register/onboarding`, or `/register/confirmation`; the live build redirects them to `/services` or `/training`.

**Draft A — Recommended:** keep the redirects and let the destination page carry the copy.

**Draft B:** show a short transitional message before redirecting: `This offer has moved. Taking you to the current training page.`

**Draft C:** preserve a dedicated landing page for each old offer only if there is a current owner, audience, and conversion goal.

**Recommendation:** Draft A. Transitional copy adds friction and dedicated pages would recreate the route sprawl the current direction deliberately removed.

## Final terminology checklist

Use consistently:

- `Book an audit call` for implementation discovery.
- `Plan a team session` for corporate training.
- `One workflow` for the starting scope.
- `Human review` for the approval boundary.
- `Named owner` for client responsibility.
- `Handover` for training, documentation, access, limits, and support terms.
- `Demonstration` or `Representative workflow` for unclaimed examples.
- `Permissioned` only when written approval exists.

Avoid unless verified or deliberately redefined:

- `AI-Native` as the main promise.
- `AI transformation` as a broad outcome claim.
- `50+ companies`, `50+ sessions`, `10+ businesses`, or `4+ industries` without definitions.
- `One of the first AI engineers in Kerala` without evidence.
- `client`, `testimonial`, `case study`, or `results` labels for sample content.
- “guarantee” language before discovery and testing.

## Recommended implementation order

1. Replace the shared navigation CTA and remove the footer typewriter.
2. Rewrite Home and Services around one workflow, human review, and owned handover.
3. Reconcile every number and evidence status before retaining counters or testimonials.
4. Rewrite Training around sponsor safety, room relevance, practice, and follow-through.
5. Complete About with verified founder bios and responsibility ownership.
6. Keep Circle separate until its commercial priority is confirmed.
7. Finish Privacy and Terms with proper legal text; keep the placeholders only as temporary states.
