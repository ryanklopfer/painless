# PainLess competitor research
> As of 2026-12-11 · 5 competitors (3 major, 2 emerging) · 157 cited sources · 36 diagrams · Every claim tagged Observed / Reported / Inferred

PainLess is an auto-regulating, therapeutic strength-training app: *therapeutic exercise that adapts to you.* This folder tears down three competitors. For each, it covers how onboarding works screen by screen, and a PRD-style breakdown worked backwards from the product: features, navigation, data model, adaptation logic, pricing, safety and core workflows.

## What's here

| File | What it is |
|---|---|
| [competitive-synthesis.md](competitive-synthesis.md) | **Start here.** Cross-competitor matrix, onboarding sequences, autoregulation signals, adopt/avoid patterns, 10 openings for PainLess, open decisions |
| [swot.md](swot.md) | SWOT for PainLess (with likelihood and impact on threats), a TOWS strategy matrix, a SWOT for each competitor, and a watchlist of four emerging apps |
| [competitors/juggernautai.md](competitors/juggernautai.md) | JuggernautAI teardown: AI powerlifting coach with the deepest effort-based autoregulation |
| [competitors/prehab.md](competitors/prehab.md) | [P]rehab teardown: consumer rehab app built by physical therapists; routes users by pain band into fixed programs |
| [competitors/hinge-health.md](competitors/hinge-health.md) | Hinge Health teardown: employer-paid digital MSK leader with clinical screening and a care team |
| [competitors/repsense.md](competitors/repsense.md) | Repsense teardown (emerging): a $5.99 lifting app whose per-set Easy / Controlled / Hard / Pain rating moves load; pain is a binary "stop" |
| [competitors/prism.md](competitors/prism.md) | PRISM teardown (emerging): a knee-pain app whose pain and difficulty ratings swap in gentler bodyweight variants; no load |
| [report.html](report.html) | The same research as one designed web page (synthesis first, all five teardowns and the full SWOT in tabs). Published privately at https://claude.ai/artifact/FKxxJy8r8PXM3GFDdsZiEP (the owner shares it from the page's Share menu) |

Every teardown follows one template:
1. Snapshot
2. Onboarding: summary metrics, a screen-by-screen table, a flow diagram, patterns
3. Core workflows: session loop, autoregulation loop, pain flares, progression, retention
4. Work-backwards PRD: users and jobs, feature inventory, information architecture, inferred data model, adaptation logic, monetization, integrations, safety and compliance, metrics
5. Strengths, weaknesses and openings for PainLess
6. Gaps
7. Numbered sources

## Executive summary

**The question.** How do the closest competitors onboard users and adapt training? Where is the space for an app that adapts strength training to effort *and* pain?

**Why these three.** Each covers one angle of PainLess:
- **JuggernautAI:** the autoregulation engine.
- **[P]rehab:** the consumer therapeutic app.
- **Hinge Health:** the clinical standard.

**The finding.** None of them changes what you do next set based on how much it hurts.

- **JuggernautAI adapts load to effort, at six levels.** A daily 1–5 readiness check-in feeds a 0–100 score; warm-up feedback nudges the target weight by about ±1–3%; per-set RPE re-targets the rest of the session; weekly, block and program check-ins re-plan. Its onboarding is long (25 chapters, 4:21 to a hard paywall) and makes payment feel earned. But there is no safety screen, pain is only an opt-in rehab flag for three lifts, and users must already understand RPE.
- **[P]rehab adapts once, at intake.** Account and paywall come first (0:39). Then a 4-question BodyScan routes the user to one of 56 fixed programs by pain band (Rehab for 5+/10, Prehab for 0–4/10). Inside a session nothing reads effort or pain: regression means tapping "Modify" or switching program. It is a strong content brand (4.8★, 12,000+ subscribers), but users complain about billing and trials.
- **Hinge Health adapts difficulty, never load, and sends flares to humans.** It is paid by employers ($0 to members), screens out red flags before enrollment, and calibrates with 3 stretches rated Easy / Moderate / Hard. It then adjusts exercises from an irreversible "Too easy / Too hard" tap and camera tracking of range of motion. Pain is logged only periodically; flares go through an AI assistant to a physical therapist. After the last level, users are told to start over with more reps.

**The opening.** All three publish pain-monitoring advice as *content* (JuggernautAI: "3–4/10… not beyond 24 hours"), but none runs it as *logic*. PainLess can:
1. Make pain (before, during, after a set, and 24 h later) a first-class input that changes real load, set by set.
2. Use a pain-monitoring rule as the progression gate, with thresholds set by clinical advisors.
3. Ship a one-tap flare mode that eases the dose automatically and re-checks.
4. Screen for red flags up front, Hinge-style, in a consumer app.
5. Start from submaximal, symptom-anchored baselines; no max testing.
6. Explain every change in one line ("Adapted from yesterday's pain score").
7. Show value before the paywall, with one trial rule for every plan.

**The window is narrowing.** Four small apps launched in 2025–26 each do a slice of this: Repsense, PRISM, FlexPath and RehabFlow. The two closest were torn down in full ([synthesis §9](competitive-synthesis.md#9-emerging-entrants-compared-repsense-and-prism)):
- **Repsense** backs load off after a per-set "Pain" tap, but pain is binary, replaces the effort rating and stays local to one lift.
- **PRISM** swaps knee exercises for gentler variants after pain and difficulty ratings, but never changes load and never says what changed.

None combines a graded pain scale, effort, real load, a 24 h re-check, a safety screen and therapeutic positioning. PainLess's edge has to be that combination, plus depth and trust; see the [SWOT](swot.md).

**Decisions for the team** (detailed in the synthesis, §8): primary user; how involved clinicians are; wellness vs medical-device stance; consumer only or B2B later; which outcome measures to report.

## How to read the evidence

| Tag | Meaning |
|---|---|
| **[O] Observed** | Seen directly in the product's own materials: screens in a timed onboarding capture, App Store and Play listings, official site, help center, user manual, SEC filings |
| **[R] Reported** | Third-party reviews, analyst pages, press, user reviews |
| **[I] Inferred** | Our reasoning from the evidence; the text says what it rests on |

`[S12]`-style references point to the numbered **Sources** list at the end of each teardown. Each source has its URL and access date.

## Method

1. **Scope.** Three competitors were proposed from a market scan of autoregulated strength apps and digital rehab/MSK apps. Alternates considered: Fitbod, Exakt Health, Sword Health.
2. **Sources.**
   - Timed, screen-by-screen onboarding captures from ScreensDesign (JuggernautAI: 46 screens; Prehab: 74 screens).
   - App Store and Google Play listings and reviews.
   - Official sites, the JuggernautAI help center (36 articles) and the Hinge Health user manual and support pages.
   - Hinge Health's 10-K, 10-Q and IPO prospectus on SEC EDGAR, plus independent reviews.
3. **Research.** Three research agents worked in parallel from one shared template and the same evidence rules. Each wrote only its own teardown.
4. **Emerging entrants (2026-12-11).** Repsense and PRISM have no screen recordings online. Their teardowns rest on:
   - App Store screenshots, viewed and described in words;
   - full version histories;
   - the developers' own sites, privacy policies and terms;
   - store reviews.

   Both are rated Low-Medium confidence.
5. **Boundaries.** No accounts, sign-ups, purchases or trials were created. No company was contacted. No competitor screenshots or videos were copied; screens are described in words and linked. Requests used a generic user agent.

## Verification (run before every commit)

| Check | Result |
|---|---|
| Citation lint: every `[Sn]` defined, every source used, no empty Evidence/Source cells | Pass: 157 sources across 5 teardowns |
| Diagram render (each Mermaid block rendered in Chromium) | 36 of 36 render |
| Link check (every section link in the synthesis resolves) | Pass |
| Independent spot-checks (sources re-fetched and compared) | 15 claims checked: **14 confirmed, 1 corrected** (below) |

| Competitor | Claim | Result |
|---|---|---|
| [P]rehab | Low Back Rehab is for "5+/10" pain and runs 8 weeks | Confirmed on the program page |
| [P]rehab | $199.99/yr, $49.99/mo; 4.8★ from ~1.7K ratings | Confirmed on the App Store |
| [P]rehab | Paywall (0:39) comes before the personalization quiz (1:17) | Confirmed in the timed capture |
| JuggernautAI | Help article: "3–4/10 pain… acceptable if it doesn't worsen or persist beyond 24 hours" | Confirmed, verbatim |
| JuggernautAI | 4.8★ from 5.7K ratings; one $34.99 in-app plan | Confirmed on the App Store |
| JuggernautAI | Warm-up emoji shift the target, e.g. 190 kg → 192.5 or 185 kg | Confirmed, verbatim |
| Hinge Health | 3 calibration stretches rated "Easy / Moderate / Hard"; "Too easy / Too hard" feedback "cannot be taken back or undone" | Confirmed in the user manual |
| Hinge Health | 4.9★ from ~180K ratings | Confirmed on the App Store |
| Hinge Health | After the last level: restart at Level 1 with 2–5 more reps; resistance from "cans of soup" | **Corrected:** true, but the "cans of soup" quote comes from a separate Hinge tips article. Citation fixed (source S46) |
| Repsense | Developer site: "Easy / Controlled / Hard / Pain maps to RPE 6 / 7 / 8 / stop" | Confirmed, verbatim |
| Repsense | Support page: onboarding asks for "available equipment, units, and any injuries"; new lifts need "two clean exposures at moderate effort" | Confirmed, verbatim |
| Repsense | Set screen buttons read Easy "4+ reps left", Controlled "3 reps left", Hard "2 reps left", and Pain | Confirmed in the App Store screenshot |
| PRISM | App Store: PRISM Monthly $9.99, PRISM Yearly $79.99; 27 ratings | Confirmed on the App Store |
| PRISM | Disclaimer: "strictly a wellness support tool"; "automated red flag symptom prompts that notify users when to seek in-person care" | Confirmed, verbatim; the founder is named on PRISM's own site |
| PRISM | A "Program Adapted / Based on your pain and difficulty feedback" overlay that doesn't say what changed | Confirmed in the App Store screenshot |

## Limitations

- **No hands-on use.** Screens after a paywall or enrollment gate are known from documentation, not from use.
- **Captures are dated.** Prehab's recording is from Nov 2024; JuggernautAI's from Sep 2026. Each teardown notes later changes it found.
- **The emerging-app teardowns show no onboarding screens.** Repsense's and PRISM's store screenshots show only in-app screens, so their onboarding order is inferred; neither publishes its thresholds; PRISM's FAQ answers, preview video and Play screenshots sit on hosts this environment can't reach.
- **Hinge's US enrollment screens are reconstructed** from the global user manual and US FAQs, because its enrollment site and help center were not reachable from this research environment.
- **Reviews are under-sampled.** App stores show curated reviews and Reddit could not be fetched, so the negative-review picture is partial.
- **Revenue and scale estimates conflict** across trackers; the teardowns show each figure with its source rather than picking one.
- **This is product research, not clinical or legal advice.** Any pain thresholds or medical-device questions need qualified review.
