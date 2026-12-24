R-Guard checks the messages people send to a company's AI agents and blocks the risky ones. During my traineeship at SCG Digital, I redesigned its dashboard. I designed all of the UI and helped with the design system, which was the other designer's main job. The goal was simple to say and harder to design: a product owner should be able to see how well their agent is protected without reading technical logs.

![Two laptops. The larger one behind shows the R-Guard overview page with total, allowed and blocked requests. The smaller one in front shows the R-Guard logo over a view of Earth from above the clouds](/images/r-guard/hero-laptops.webp "The final overview page. All figures are sample data.")

## Empathize

The people who open this dashboard look after AI agents, sometimes several at once. They have to explain to others whether an agent is safe. The original dashboard was built around system data, so it answered a developer's questions instead of theirs.

I went through the existing screens and wrote down what got in the way:

- **Technical columns came first.** The table showed request ID, path, method and status. It didn't show the message or why it was blocked.
- **Blocked requests were almost invisible.** They are a very small share of all traffic, so they disappeared at the top of tall green bars.
- **The numbers had no order.** Nine figures had nearly the same visual weight.
- **Details opened as raw code.** A product owner would need a developer to read them.

![The original dark dashboard: seven number cards of equal size, a bar chart where blocked requests can't be seen, and a table of request IDs, paths, methods and status codes](/images/r-guard/original-dashboard.webp "The original dashboard. Figures, names, tokens and IDs are covered.")

The R-Guard product owner was also one of its users. That made their feedback user feedback, and it shaped most of the decisions below.

## Define

The question behind the project became: *is my agent safe, and can I explain why?*

I followed one person through the whole product, the product owner of an agent called Ginii, and worked out what each role needed:

- **Agent owner or product owner:** see whether the agent is protected, and explain it to others
- **Admin:** set up guardrails and check blocked messages
- **Developer:** get the API token and the technical details

That gave us one main flow. Log in, choose a guardrail, read the overview, open the request log, filter it, and open one request to see the message and the reason. A shortcut goes from a blocked topic straight to the log with that topic already filtered, so "something looks high" is one click away from the actual messages.

## Ideate

My first idea was one score that told the product owner everything. I called it the R-Guard Quality Index, a number out of 100 with weather words, where 93 meant "clear sky". Around it sat a trend line, a donut chart of blocked topics and a list of recent corrections made by people.

![First wireframe: a large quality score of 93 at the top left, next to message counts, a trend line, a donut chart of blocked topics and a table of recent human corrections](/images/r-guard/first-concept.webp "First concept. The score is the biggest thing on the page.")

It was the wrong idea, for two reasons. A product owner wouldn't know what the index meant, so I had added a new term instead of removing one. It also went beyond the brief, and the feedback asked for a simpler overview that works at a glance.

So I dropped the score and went back to numbers anyone can check: total, allowed and blocked. Then I worked on making the small number visible:

- Separate views for blocked, all requests and a comparison, so blocked requests get their own scale
- A bar list by topic in place of the donut chart, because lengths are easier to compare
- Today drawn as an outline, so an unfinished day doesn't look like a drop
- The message and the reason in the table, in place of paths and status codes

## Prototype

We presented the full flow to the R-Guard product owner, told as one person's journey from first login to checking a blocked message. I logged the feedback as comments in Figma. These points changed the design most:

- **Usage should count from day one.** Totals became all-time, with the date range shown.
- **Trends and topics need their own period.** One switch for today, 7 days and 30 days now controls both cards, and the table has its own date picker.
- **"LLM attack" should follow OWASP,** the security community's list of top risks. I renamed the topic and added a window that explains it.
- **Remove the review column.** The product owner had asked for it, so I had built it. Taking it out was a small change because the components were separate.

The lesson was about time. My first version used one date filter for the whole page, but the product owner needed two answers at once: how much R-Guard has done in total, and what is happening now. Splitting the filters solved that.

![Wireframe after the review: all-time totals at the top, a period switch above the trend and topic cards, and a request log with its own date picker](/images/r-guard/wireframe-after-review.webp "The wireframe after the review. Figures are sample data.")

For the final screens I moved from a dark theme to a light one. A page full of numbers and tables is easier to read that way, and a clear blue sky suggests that things are safe. The weather idea from my first concept survived as a mood instead of a score.

![Final R-Guard dashboard for an agent called Ginii. Three cards show total, allowed and blocked requests, followed by a daily trend chart, blocked requests by topic, and a table of the latest requests](/images/r-guard/dashboard.webp "The final dashboard. All figures are sample data.")

The request log filters by topic, decision and stage. Opening a request shows the message and the reason first, with technical details in their own section at the bottom for developers.

<div class="image-pair">

![Request log with the topic, decision and stage filters open above the table](/images/r-guard/request-log.webp "Request log with the filters open")

![Request details window: topic, decision and stage at the top, then the message and the reason, then a section of technical details](/images/r-guard/request-details.webp "Request details, with the message and reason first")

</div>

![Window titled OWASP Top 10 for LLM, listing the six risks R-Guard covers in plain language, and the four it doesn't cover](/images/r-guard/owasp-window.webp "The OWASP window, added after the review")

## Handoff

I handed over the behavior as well as the screens, so developers wouldn't have to guess. That meant component states (default, hover, today, loading and empty), notes in Figma, and a written chart spec with formulas, edge cases and a testing checklist.

![Six versions of the trend chart: 7 days, 30 days and today by the hour, each in its default state and with a tooltip open](/images/r-guard/trend-states.webp "Trend chart states for 7 days, 30 days and today")

Accessibility was part of the spec. The notes for one small tooltip cover keyboard, touch and screen reader behavior, including where focus goes when it closes.

![Handoff notes for the OWASP tooltip, grouped into what it shows, how it opens and closes, and how it works with keyboard, touch and screen readers](/images/r-guard/handoff-notes.webp "Handoff notes for one tooltip")

Writing the spec also exposed a real edge case. Just after midnight there is no complete hour yet, so the hourly average has nothing to count. I raised it as a question before anyone built it.

## Reflect

- **Simple beats clever.** A score I had to explain was worse than three plain numbers.
- **Small numbers need their own space.** Blocked requests only became visible once they had their own view.
- **Feedback can reverse.** The product owner asked for the review column, then asked to remove it. Keeping components separate made that cheap.

I used AI tools along the way, including for the presentation script and the chart spec.
