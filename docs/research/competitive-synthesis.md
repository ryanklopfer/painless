# PainLess competitor synthesis: JuggernautAI, [P]rehab, Hinge Health, plus Repsense and PRISM
> As of 2026-12 · Built from the five teardowns in [`competitors/`](competitors/): three major competitors (sections 1–8) and two small emerging apps (section 9, added 2026-12-11). Every row links to the teardown section that holds its evidence and sources. Abbreviations: **J** = JuggernautAI, **P** = [P]rehab, **H** = Hinge Health. Evidence tags inside the teardowns: **[O]** observed, **[R]** reported, **[I]** inferred.

## The finding

**None of the three changes what you do next set based on how much it hurts.** Each app adapts a different thing:
- **JuggernautAI adapts load to effort.** A daily readiness check-in, warm-up feedback and per-set RPE change your weights and set count at six levels. Pain is only an opt-in "rehab" flag for squat, bench and deadlift ([J 3.2](competitors/juggernautai.md#32-autoregulation-loop), [J 3.3](competitors/juggernautai.md#33-pain-flare--regression-handling)).
- **[P]rehab adapts once, at the start.** A 4-question BodyScan routes you into a fixed program by pain band (0–4/10 vs 5+/10). Nothing inside a session reads effort or pain ([P 3.2](competitors/prehab.md#32-autoregulation-loop), [P 3.3](competitors/prehab.md#33-pain-flare--regression-handling)).
- **Hinge adapts exercise difficulty, never load.** It uses an irreversible "Too easy / Too hard" tap and camera range-of-motion tracking. Pain is logged only now and then, and flares go to a human physical therapist ([H 3.2](competitors/hinge-health.md#32-autoregulation-loop), [H 3.3](competitors/hinge-health.md#33-pain-flare--regression-handling)).

All three publish pain-monitoring advice as *content*, but none runs it as *logic*:
- JuggernautAI's knee article says "3–4/10 pain… acceptable if it doesn't worsen or persist beyond 24 hours" ([J 3.3](competitors/juggernautai.md#33-pain-flare--regression-handling)).
- Hinge teaches a "movement sweet spot" for flares ([H 3.3](competitors/hinge-health.md#33-pain-flare--regression-handling)).
- Prehab has a "Muscle Soreness Vs Bad Pain" video ([P 3.3](competitors/prehab.md#33-pain-flare--regression-handling)).

That gap is PainLess's opening: **adjust real training load, set by set, from both effort and pain, for people training around pain, sold direct.**

**Two small 2026 apps already do part of it** ([§9](#9-emerging-entrants-compared-repsense-and-prism)):
- Repsense backs load off after a binary per-set "Pain" rating.
- PRISM swaps knee exercises for gentler variants after pain and difficulty ratings, with no load.

Neither grades pain, re-checks it the next day, screens for safety in the product, or explains what changed. So the opening is narrower than "nobody does this", and the combination is what has to differentiate PainLess.

## 1. Where each product sits

```mermaid
quadrantChart
  title How much the dose adapts vs how much clinical support
  x-axis Fixed dose --> Load autoregulated per set
  y-axis No clinical layer --> Screening plus care team
  quadrant-1 Open space
  quadrant-2 Clinical, coarse dosing
  quadrant-3 Content library
  quadrant-4 Adaptive, not clinical
  JuggernautAI: [0.88, 0.12]
  Prehab: [0.22, 0.42]
  Hinge Health: [0.48, 0.9]
  PainLess target: [0.84, 0.62]
```

Placement is our judgment [I], from the evidence in each teardown's §3.2, §4.5 and §4.8. "PainLess target" is a proposal, not a measurement. It assumes a rule-based safety screen and flare protocol, without a human care team at launch.

## 2. Side-by-side matrix

| Dimension | JuggernautAI | [P]rehab | Hinge Health | Evidence |
|---|---|---|---|---|
| Who pays | Consumer: App Store, Play, web (Stripe) | Consumer (plus clinician portal; enterprise from 2026) | Employer or health plan; **$0 to member** | [J 1](competitors/juggernautai.md#1-snapshot) · [P 1](competitors/prehab.md#1-snapshot) · [H 1](competitors/hinge-health.md#1-snapshot) |
| Price | $34.99/mo in-app; $349.99/yr on web | $49.99/mo or $199.99/yr | ~$995 per member per year paid by the client (inferred); engagement-based fees | [J 4.6](competitors/juggernautai.md#46-monetization--paywall) · [P 4.6](competitors/prehab.md#46-monetization--paywall) · [H 4.6](competitors/hinge-health.md#46-monetization--paywall) |
| Trial | 2 weeks, **web only**; none in-app | 7 days, **annual plan only** | n/a (coverage check) | same as above |
| Ratings | iOS 4.8★ (5.7K); Play 4.5★ | iOS 4.8★ (1.7K); Play 4.5★ | iOS 4.9★ (180K); Play 4.9★ (34.8K) | §1 of each |
| Scale signal | Play 100K+ downloads; "250,000+ athletes coached" (unaudited) | "12,000+ active subscribers" (Feb 2026) | 782,890 members (2025); FY2025 revenue $587.9M | §1 of each |
| Onboarding length | 25 chapters / 46 screens; 16-step quiz | 21 screens to first session; 4-question BodyScan | ~25 steps over web + app (reconstructed) | [J 2.1](competitors/juggernautai.md#21-summary-metrics) · [P 2.1](competitors/prehab.md#21-summary-metrics) · [H 2.1](competitors/hinge-health.md#21-summary-metrics) |
| Time to gate | Paywall at 4:21 | Paywall at 0:39 | ~25–35 min total; 64% onboard same day | §2.1 of each |
| Account creation | 0:06, before any value | 0:12, before any value | Step 5, after the coverage match | §2.1 of each |
| Gate type | Hard paywall at the end, after "Program Ready" | Paywall **before** personalization | Coverage plus identity match; no paywall | §2.1 of each |
| Permissions in onboarding | Apple Health (sleep, weight, workouts) at 0:41 | Notifications only, after program start | Camera (optional) at first session; reminders after session 2; Bluetooth for Enso | §2.1 of each |
| Safety screen | **None** | **None** (disclaimers in Terms) | **Yes:** clinical eligibility plus contraindications (fracture, cauda equina, recent surgery…) | [J 4.8](competitors/juggernautai.md#48-safety-clinical--compliance) · [P 4.8](competitors/prehab.md#48-safety-clinical--compliance) · [H 4.8](competitors/hinge-health.md#48-safety-clinical--compliance) |
| Baseline calibration | 1RMs, or a weight × reps × RPE calculator | None (2026 enterprise "mini-session" adds a re-test) | 3 stretches rated Easy / Moderate / Hard | §2.2 of each |
| Adaptation inputs | Daily 1–5 check-in, per-muscle soreness, warm-up emoji, per-set RPE/RIR, session score, weekly, block and program check-ins | Completion only; "Prehab Coach" recommends content | Too easy / Too hard per exercise (irreversible), camera range of motion and reps, periodic 24 h pain log, activity 0–10 | [J 4.5](competitors/juggernautai.md#45-autoregulation--personalization-logic) · [P 4.5](competitors/prehab.md#45-autoregulation--personalization-logic) · [H 4.5](competitors/hinge-health.md#45-autoregulation--personalization-logic) |
| What changes | **Load, sets, volume** | **Which program** (router); manual exercise swap | **Exercise variant, reps, level**; no load | §4.5 of each |
| How often it adapts | Within the session (set by set), daily, weekly, per block, per program | At intake, and when the user switches program | Session to session, plus physical-therapist review | §3.2 of each |
| Pain in the loop | Opt-in rehab flag for 3 lifts; range-of-motion regressions for ≤6 weeks; no pain scale | Pain band at program level only | Periodic pain log; "stop immediately" cue in session | §3.3 of each |
| Flare handling | User-declared; "stop when you feel ready" | Manual: Modify, switch to Rehab, retake BodyScan | AI assistant (Robin) → physical therapist → video visit, Enso device, in-person care | §3.3 of each |
| Automatic deload | No (scheduled only; low readiness → user's choice) | No | No (relies on difficulty feedback and humans) | §3.2–3.3 of each |
| Progression ceiling | None (strength sport) | Chains to Performance programs | Level 40/55, then "start over at Level 1" with 2–5 more reps | [J 3.4](competitors/juggernautai.md#34-program-completion--progression) · [P 3.4](competitors/prehab.md#34-program-completion--progression) · [H 3.4](competitors/hinge-health.md#34-program-completion--progression) |
| Logging | Full sets / reps / load / RPE | Completion timestamp; timed circuits; no rep counter | Reps and range of motion via camera | §4.4 of each |
| Clinicians | None | Content authored by physical therapists (DPTs); none live in the consumer app | DPTs, health coaches, orthopedic specialists, in-person network | §4.8 of each |
| Regulatory | Not medical advice | "General information" wellness | Enso FDA 510(k)-cleared; global app CE-marked | §4.8 of each |
| Outcome claims | Testimonials | Survey of 506 current members (93% "got out of pain") | 68% pain reduction in 12 weeks (single-arm, n=10,264); knee and back RCTs | §4.8 of each |
| Top complaints | Needs RPE skill; loads feel too light; bugs; rigid days; trial confusion | Trial/billing distrust; auto-complete with no undo; no rep counter; Android reliability | Reliability; odd jumps in difficulty; low ceiling; employer gate | §5 of each |

## 3. Onboarding sequences compared

```mermaid
flowchart LR
  subgraph J["JuggernautAI: earn the payment"]
    J1["Account 0:06"] --> J2["Apple Health 0:41"] --> J3["16-step quiz incl. 1RMs"] --> J4["Program Ready"] --> J5["Hard paywall 4:21"]
  end
  subgraph P["Prehab: pay, then personalize"]
    P1["Account 0:12"] --> P2["Paywall 0:39"] --> P3["4-question BodyScan"] --> P4["Pick program"] --> P5["Reminders, first session"]
  end
  subgraph H["Hinge: prove coverage, screen, calibrate"]
    H1["Coverage check"] --> H2["Account"] --> H3["Questionnaire plus safety screen"] --> H4["3 calibration stretches"] --> H5["Weekly goal, first session"]
  end
```

- **What the user gives before seeing value differs sharply.** JuggernautAI asks for about 4 minutes of high-effort input, then builds perceived value with coach videos and a staged "building your program" loader before charging ([J 2.4](competitors/juggernautai.md#24-onboarding-patterns-worth-noting)). Prehab charges before asking a single question ([P 2.4](competitors/prehab.md#24-onboarding-patterns-worth-noting)). Hinge's "gate" is coverage, and its first payoff is "completely covered" ([H 2.4](competitors/hinge-health.md#24-onboarding-patterns-worth-noting)).
- **Only Hinge calibrates by movement before session 1**, and only Hinge screens for red flags. Both matter for a therapeutic app, but Hinge's 3-button calibration records neither load nor pain ([H 2.2](competitors/hinge-health.md#22-screen-by-screen)).
- **Prehab's own 2026 direction is "questions, assessment, two exercises, re-assess."** A re-test before payment is where the market is heading ([P 2.2](competitors/prehab.md#22-screen-by-screen)).

## 4. Autoregulation signals compared

| Signal | JuggernautAI | [P]rehab | Hinge Health |
|---|---|---|---|
| Daily readiness check-in | Yes (1–5 items → 0–100 score) | No | No |
| Per-set effort (RPE / RIR) | Yes | No | No |
| Warm-up as a probe | Yes (emoji nudges target ±1–3%) | No | No |
| Per-set or per-exercise pain | No | No | No (in-session "stop" cue only) |
| Pain 24 h after a session | No (only as article advice) | No | Partial (periodic "last 24 h" pain log, not tied to each session) |
| Difficulty rating | Via RPE | No | Yes (Too easy / Too hard, irreversible) |
| Movement quality | No (separate SmartBarbell app for bar speed) | No | Yes (camera range of motion, form cues) |
| Changes load | Yes | No | No |
| Changes set count / volume | Yes | No | Reps only |
| Swaps exercise variant | Manual swap list | Manual Modify | Yes (automatic plus physical-therapist edits) |
| Automatic deload on bad signals | No | No | No |
| Human escalation | No | No | Yes |
| Explains why it changed | Partly (help center explains the rules) | n/a | No (users call jumps random) |

Sources: §3.2 and §4.5 of each teardown.

**The pain-monitoring model PainLess could encode.** Sports-rehab research describes continued loading guided by a pain-monitoring model. In an Achilles tendinopathy RCT, pain-monitored continued activity showed no negative effects compared with active rest (Silbernagel et al., *Am J Sports Med* 2007, [doi:10.1177/0363546506298279](https://doi.org/10.1177/0363546506298279), via PubMed). The competitors' own content describes a comparable rule: JuggernautAI's "3–4/10… not beyond 24 hours." **Exact thresholds and how they generalize beyond tendinopathy need sign-off from PainLess's clinical advisors before they become product logic** [I].

## 5. Onboarding pattern library

**Adopt or adapt**
| Pattern | Seen in | Adapt for PainLess |
|---|---|---|
| A coach explains *why* a question is asked (short video or line) | J ([J 2.4](competitors/juggernautai.md#24-onboarding-patterns-worth-noting)) | One sentence per question in the brand voice: "We ask so we can start gently." |
| Calculators and smart defaults for hard inputs | J (rep-max calculator; "AI select accessories: recommended") | Estimate starting load from one comfortable set: weight, reps and how hard it felt. No max testing. |
| Movement calibration before the first session | H (3 stretches) | Calibrate 2–3 movements, capturing effort **and** pain per movement, and make each rating undoable. |
| Fit criteria the user can read | P ("Best for 5+/10 pain") | State plainly who PainLess is for and not for, next to the safety screen. |
| Red-flag screen before the first session | H (contraindications; "need physical support to exercise") | A short, plain-language screen, with "see a clinician first" routes that never scold. |
| Reminders asked for at the moment of commitment, after a soft pre-prompt | P (after program start), H (after session 2) | Ask after the first completed session, not during intake. |
| Show a re-test, then ask for payment | P (2026 mini-session) | Calibration session → show the change → then the paywall. |
| Save and resume; most users finish the same day | H (auto-save, 64% same day) | Allow a two-minute "start now" path; profile the rest over week 1. |

**Avoid**
| Anti-pattern | Seen in | Why |
|---|---|---|
| Account wall before any value | J, P | Both lose users before they see the product. |
| Payment before personalization | P | No reason to trust the plan yet. |
| Trial rules that differ by plan or channel | J (web only), P (annual only) | Both draw billing-distrust reviews ("deceptive free trial"). |
| Max testing as intake | J | Wrong for people in pain; excludes beginners. |
| Irreversible feedback; auto-complete with no undo | H, P | Anxious users fear a mis-tap changes their plan. |
| No safety screen | J, P | Not acceptable for a therapeutic product. |
| Two surfaces and ~30 minutes before session 1 | H | Works when an employer pushes users in; not for a consumer app. |

## 6. Openings for PainLess

1. **Make pain a first-class input to dosing.** Capture pain (0–10, with location) before, during and after sets, and 24 h later. Let it change load, range, tempo or sets within the same program. No competitor does this ([§4](#4-autoregulation-signals-compared)).
2. **Turn the pain-monitoring rule into the progression gate**: progress when pain stays within the agreed limit and settles by the next day; otherwise hold or ease off. Thresholds to be set by clinicians ([§4](#4-autoregulation-signals-compared)).
3. **One-tap flare mode** that eases the dose automatically and re-checks in 24–48 h without restarting the program. Today flares mean a manual switch (J, P) or a human (H) ([J 3.3](competitors/juggernautai.md#33-pain-flare--regression-handling), [P 3.3](competitors/prehab.md#33-pain-flare--regression-handling), [H 3.3](competitors/hinge-health.md#33-pain-flare--regression-handling)).
4. **Safety screen up front, with clear routes out**: Hinge-grade contraindication questions in a consumer app, where J and P have none ([H 4.8](competitors/hinge-health.md#48-safety-clinical--compliance)).
5. **Submaximal, symptom-anchored baselines.** No 1RM testing; teach the effort scale over the first sessions instead of requiring RPE literacy on day one, JuggernautAI's top complaint ([J 5](competitors/juggernautai.md#5-strengths-weaknesses-openings-for-painless)).
6. **Explain every change** in one line, e.g. "Adapted from yesterday's pain score." That line is the caption sample already in the PainLess design system. Hinge's changes feel random to users ([H 5](competitors/hinge-health.md#5-strengths-weaknesses-openings-for-painless)).
7. **Value before the paywall, with one trial rule for every plan** (intake → calibration session → paywall). This avoids both billing-trust failures ([J 4.6](competitors/juggernautai.md#46-monetization--paywall), [P 4.6](competitors/prehab.md#46-monetization--paywall)).
8. **Real strength logging**: sets, reps, load and reps in reserve; undoable completion; flexible days; a defined re-entry dose after missed sessions. These answer complaints across all three ([P 5](competitors/prehab.md#5-strengths-weaknesses-openings-for-painless), [J 6](competitors/juggernautai.md#6-gaps--unknowns)).
9. **A ceiling that keeps going.** Graduate users from symptom-limited work to genuine progressive loading. Hinge's answer to finishing is to restart with extra reps or household items as weights ([H 3.4](competitors/hinge-health.md#34-program-completion--progression)).
10. **Continuous outcomes.** Baseline plus weekly pain and function scores, using named instruments, instead of a one-off survey of current members ([P 4.8](competitors/prehab.md#48-safety-clinical--compliance), [H 4.8](competitors/hinge-health.md#48-safety-clinical--compliance)).

**Where not to compete yet:** human care teams at scale, employer sales, and medical-device claims (Hinge's moat; see [H 4.6](competitors/hinge-health.md#46-monetization--paywall) and [H 4.8](competitors/hinge-health.md#48-safety-clinical--compliance)).

**Emerging entrants (added 2026-12-01; two torn down 2026-12-11).** The finding above covers the three major competitors. Four small apps checked on the App Store each do a slice of the PainLess idea, though none combines the parts:
- Repsense: a per-set "Pain" rating that backs off load ([full teardown](competitors/repsense.md)).
- PRISM: knee exercises that adapt to pain and difficulty feedback ([full teardown](competitors/prism.md)).
- FlexPath: effort and pain notes that generate the next session.
- RehabFlow: tracks pain before and after each session.

The idea is easy to copy at a basic level, so depth and trust have to carry the difference. See [§9](#9-emerging-entrants-compared-repsense-and-prism) and the [SWOT watchlist](swot.md#4-emerging-entrants-watchlist).

## 7. Pricing reference

| Product | Monthly | Annual | Trial | Notes |
|---|---|---|---|---|
| JuggernautAI | $34.99 | $349.99 (web) | 2 weeks, web only | Referral $31.99/mo; annual bonuses (consult, seminars) |
| [P]rehab | $49.99 | $199.99 (shown as "$16.67/mo") | 7 days, annual only | HSA/FSA via Truemed; BFCM $149.99 for year one |
| Hinge Health | $0 to member | ~$995 per member per year to the payer (inferred) | n/a | Annual per-member fee plus per-session fees; outcome guarantees |
| Repsense | n/a | n/a: $5.99 once (AU$9.99) | None; no in-app purchases | No account; Family Sharing |
| PRISM | $9.99 | $79.99 | 4 free exercises with no account, then a free trial of unpublished length | Website shows $11.99 / $99; no refunds |

Sources: [J 4.6](competitors/juggernautai.md#46-monetization--paywall) · [P 4.6](competitors/prehab.md#46-monetization--paywall) · [H 4.6](competitors/hinge-health.md#46-monetization--paywall) · [Repsense 4.6](competitors/repsense.md#46-monetization--paywall) · [PRISM 4.6](competitors/prism.md#46-monetization--paywall).

## 8. Decisions only the PainLess team can make

1. **Primary user.** Post-PT graduates, lifters training around a niggle, or people with chronic pain new to strength work? This sets how deep intake goes: JuggernautAI-style depth vs Hinge-style screening.
2. **Clinician involvement.** None at launch, asynchronous physical-therapist review, or a clinic partner? This decides whether flare escalation can end in a human.
3. **Regulatory stance.** General-wellness positioning vs claims that may make the software a medical device. Automated pain-based dosing deserves early regulatory advice; this report is not legal advice.
4. **Channel.** Consumer only, or a B2B path later? Prehab added enterprise sales in 2026; Hinge shows the payer model ([P 1](competitors/prehab.md#1-snapshot), [H 4.6](competitors/hinge-health.md#46-monetization--paywall)).
5. **Outcome instruments.** Which validated pain and function measures PainLess will report.

## 9. Emerging entrants compared: Repsense and PRISM

Two small 2026 apps already put pain into the loop, each in a narrow way. This section compares them with the PainLess target; evidence is in each teardown's §3.2, §3.3 and §4.5 ([Repsense](competitors/repsense.md#45-autoregulation--personalization-logic), [PRISM](competitors/prism.md#45-autoregulation--personalization-logic)).

| Dimension | Repsense | PRISM: The Knee Pain App | PainLess target [I] |
|---|---|---|---|
| Who it's for | Barbell lifters past linear progression; returning lifters | Adults with chronic or age-related knee pain, many of them older | People training around pain or injury |
| Platforms, price | iOS only (Android advertised, not found); $5.99 once, no account, no data leaves the phone | iOS and Android; 4 free exercises with no account, then $9.99/mo or $79.99/yr | Consumer app (decision open) |
| Effort input | Per set: Easy "4+ reps left", Controlled "3", Hard "2" = RPE 6 / 7 / 8 (stated) | Per exercise: difficulty or exertion, plotted as RPE 0–10 | Per set, reps-in-reserve anchored |
| Pain input | **A fourth button, "Pain", that replaces the effort rating** and maps to "stop": no intensity or location | **A pain rating after every exercise**, probably 0–10 (scale inferred from the chart) | 0–10 with location, before, during and after sets, plus 24 h later |
| What changes | **Load** on that exercise and role: up, hold, or back off; missed reps step load down | **Exercise variant** (gentler or harder) and perhaps sets/reps within bounds; never load | Load, sets, reps, tempo, range and variant |
| Pain response scope | Local to one lift's weight track; size and duration of the back-off unpublished; not a deload input | In-session swap to a gentler option; nothing between sessions shown | Graded thresholds, cross-lift carry-over, flare mode |
| 24 h re-check | No | No | Yes |
| Systemic layer | Data-triggered deload (fatigue, RPE drift, volume ceilings) plus a planned deload every 5-week block; "gentle return ramp" after a break | 3 phases at 2x/week, then "Functional Programs"; no deload evidence | Flare mode, deloads, return ramps with published sizes |
| Reintroducing a lift | Calibration: start light, hold for "two clean exposures", then promote | Not described | Reuse as a graded-exposure gate defined by pain response |
| Safety screen | "Any injuries" question that filters exercises; no disclaimer or red flags | Red-flag prompts claimed; eligibility exclusions only in the Terms | Red-flag screen in onboarding, with clear routes out |
| Explains changes | No | A generic "Program Adapted" overlay that doesn't say what changed | One line per change ("Adapted from yesterday's pain score") |
| Scale and proof | 0 ratings; no reviews or press | 5.0★ from 27 iOS ratings; 500+ Play installs | — |
| Confidence | Low-Medium | Low-Medium | — |

**What this changes for PainLess**
- **The core loop is not unique on its own.** Repsense proves a per-set pain button that changes load ships in a $5.99 app; PRISM proves consumers pay for pain-and-difficulty adaptation in a therapeutic framing. PainLess's edge has to be the **combination**:
  - graded pain *and* effort on the same set;
  - real load *and* regressions beyond load (range, tempo, variant);
  - a 24 h re-check, flare mode and a safety screen;
  - explanations of every change;
  - breadth beyond one joint.
- **Borrow:**
  - Repsense's reps-in-reserve captions on effort buttons ("4+ / 3 / 2 reps left").
  - Repsense's calibration gate for new or returning lifts.
  - PRISM's sample-first funnel: four exercises before any account.
  - PRISM's weekly pain and effort trend chart.
  - PRISM's "Active Weeks" streak, which suits a 2x/week plan.
- **Avoid:**
  - Pain as an *alternative* to an effort rating (Repsense): a set can't be both "Controlled" and mildly painful.
  - An opaque adaptation notice (PRISM).
  - Eligibility rules that live only in legal text (PRISM).
  - Rule copy that contradicts itself across listing, help and app (Repsense's deload claim).

## 10. Confidence

| Teardown | Confidence | Main gap |
|---|---|---|
| JuggernautAI | Medium-High | Screens after the paywall; load change per RPE point; missed-session handling |
| [P]rehab | Medium | Only a Nov 2024 screen recording; how Prehab Coach works |
| Hinge Health | Medium | US enrollment screens reconstructed (gated host); progression thresholds |
| Repsense | Low-Medium | No onboarding screenshots; pain back-off size and scope unpublished; no reviews |
| PRISM | Low-Medium | No onboarding or rating-prompt screens; thresholds unknown; FAQ answers on a blocked host |

Method, verification and limitations: [README](README.md).
