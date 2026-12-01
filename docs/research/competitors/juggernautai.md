# JuggernautAI: competitor teardown
> As of 2026-12 · Researched by Claude for Painless · Overall confidence: Medium (the onboarding is observed screen by screen in a timed capture and the pricing comes from official code; the in-app autoregulation internals come only from marketing claims, help-center excerpts read through search (host blocked), and reviews; no hands-on use)

## 1. Snapshot

| Field | Detail | Evidence | Source |
|---|---|---|---|
| Company / HQ / Founded | Juggernaut Apps, LLC, the app arm of Juggernaut Training Systems (JTS; founded 2009 by Chad Wesley Smith). Tim Arnold joined in 2018 as technical co-founder. Apps released Dec 2020 (iOS Dec 7, Play Dec 19). HQ not stated officially; the arbitration venue (JAMS Orange County) suggests Southern California, and a directory lists Laguna Hills, CA. | [O] company, dates; [I] region; [R] address | [S3] [S9] [S10] [S1] [S5] [S28] |
| Platforms | iOS/iPadOS (15.6+) and Android. The web is for sign-up, billing and account only. Sister apps: SmartBarbell (camera velocity tracking) and JuggernautBJJ. | [O] | [S3] [S5] [S8] [S21] |
| Sales channel | Direct to consumer only: App Store and Play in-app purchase, plus web checkout (Stripe). No employer or health-plan channel. | [O] channels; [I] no B2B (none found) | [S3] [S5] [S7] |
| Target user | Intermediate-to-advanced barbell lifters and meet preppers. FAQ: "We recommend having some experience with the squat, bench press, and deadlift before you start." | [O] FAQ; [R] "would likely intimidate a complete beginner" | [S8] [S2] |
| Pricing & trial | **App Store:** one IAP, "JuggernautAI Monthly" $34.99. **Play:** "$29.99 – $34.99 per item". **Web:** Monthly $34.99, Yearly $349.99, Referral monthly $31.99. **2-week trial on the web only** (none with referral codes). **BFCM 2026** (ended Nov 30): $1 first month or $249.99/yr, no trial. **In-app paywall:** one plan, no trial. **Conflicts:** GGR says "$35/mo or $350/yr"; 2021–22 reviews say "$30 a month"; the earlier-scan $43.99/mo appears in no source. I trust the official code and App Store ($34.99 / $349.99). | [O] stores, site code; [R] GGR, reviews | [S3] [S5] [S7] [S8] [S1] [S20] [S4] |
| Ratings & review count | App Store 4.8★ (5.7K ratings); Google Play 4.5★ (2.62K reviews) | [O] | [S3] [S5] |
| Scale signals | "250,000+ athletes coached" (official; may include pre-app JTS coaching); Play 100K+ downloads (page data: 103,517). ScreensDesign revenue estimates conflict: "$16k/mo" vs "$45,000" monthly. Third-party estimates are low confidence. | [O] official, Play; [R] ScreensDesign | [S6] [S9] [S5] [S1] [S2] |
| Regulatory status | Not a medical device; no FDA or HIPAA claims. Terms: "NOT PROVIDING MEDICAL ADVICE". Age conflict: Terms 13+, App Store 18+. | [O] | [S10] [S3] |
| Positioning one-liner | "The Smartest Program for You": 1-on-1-coach detail ($200–400+/mo elsewhere) "with adjustments no human coach can make in real time". | [O] | [S3] [S6] |

## 2. Onboarding teardown
### 2.1 Summary metrics

| Metric | Value | Evidence | Source |
|---|---|---|---|
| Total steps and how counted | **25 chapters** from Splash to Paywall (my primary count) holding **46 screens** (every frame on the page, including 6 video-player states, picker/confirm modals and 3 loaders). Reconciling ScreensDesign's labels: "22 onboarding steps" = chapters 3–24 (Account Creation → Program Ready); "16-step quiz" = the app's own progress bar, seen as "step 5 of 15" (Program Selection), "step 11 of 16" (Periodization) and "step 12" (Bridge Block). The denominator rising from 15 to 16 after the program pick suggests a conditional step, probably the Program Focus slider. | [O] chapters, screens, indicators; [I] reconciliation | [S1] [S2] |
| Time to complete | 4:21 to the paywall (video is 4:28). Account Creation alone takes 30 s. Watching the coach videos would take longer. | [O] timestamps; [I] longer in practice | [S1] |
| Account creation position | Chapter 3 (00:06), before any value: Apple, Google or email, a details form, a terms checkbox | [O] | [S1] |
| Paywall position + type | Last (04:21), after "Program Ready". **Hard paywall**: one monthly plan ($34.99), no trial in-app. The trial exists only on the web. | [O] | [S1] [S2] [S8] |
| Permission prompts | Apple Health only: a custom primer with "Skip for Now" (00:41), then the iOS sheet for sleep, weight and workouts (00:47). No notification or camera prompt before the paywall. | [O] | [S1] |
| Safety / medical screening | **None.** No red-flag, contraindication or injury questions; the Terms checkbox is the only gate. Injury handling lives in the daily questionnaire (§3.3). | [O] absence | [S1] [S17] |
| Time to first workout / value | Unknown (the capture ends at the paywall). First value: "Program Ready" before payment. GGR's first week "involved a lot of testing" of PRs. | [O] capture end; [R] GGR | [S1] [S20] |
| Personalization inputs | Units, sex, birth date, size (Health import), lifting history, preferences, job activity, life stress, program, nutrition/diet goal, powerlifting↔bodybuilding focus, target muscles, days, start date, meet/test date, AI accessories y/n, periodization style, bridge block length, SBD 1RMs (or a weight×reps×RPE calculator), lift styles, per-lift sticking point; the FAQ adds high/low volume preference | [O] | [S1] [S8] |

### 2.2 Screen-by-screen

| # | Screen | Asks / shows | Input type | Data captured → what it drives | Friction / UX note | Evidence | Source |
|---|---|---|---|---|---|---|---|
| 1 | Splash (00:00–00:03, 2 screens) | Icon, then logo plus tagline "The Coach In Your Pocket" and a loader | None | — | Coach framing from the first second | [O] | [S1] |
| 2 | Login & Sign Up Options (00:03–00:06) | Social proof plus sign-up with Apple, Google or email | Buttons | Auth method → account | No guest mode | [O] | [S1] |
| 3 | Account Creation (00:06–00:36, 2 screens) | Personal-details form, terms agreement checkbox, "Create account", then a loader | Text fields, checkbox | Name/email → identity; terms consent | Slowest early chapter (30 s), before any value | [O] screens; [I] fields | [S1] |
| 4 | Welcome (00:38–00:41) | Checkmark plus a button to build the first program | Button | — | Goal-gradient: "build your program" | [O] | [S1] |
| 5 | Apple Health warmup (00:41–00:46, 2 screens) | Integration graphic, "Next", "Skip for Now", then a category list with toggles | Toggles, button | Opt-in intent | Primer before the OS sheet; skippable | [O] | [S1] |
| 6 | System Health permission (00:47–00:52) | iOS sheet: sleep, weight, workouts; Allow / Don't Allow | OS dialog | Sleep, weight, workouts → recovery metrics and bodyweight trends | Asked before any program value is shown | [O] screen; [I] use, based on v3 "Recovery Metrics" | [S1] [S12] |
| 7 | Profile Information Quiz (00:52–01:17, 4 screens) | Profile form with Health import, units, gender modal, birth-date picker; progress bar starts | Form, pickers | Sex, age, units, body size → baseline volume and load estimates | Health import cuts typing | [O] screens; [I] drives | [S1] [S14] |
| 8 | Training History Quiz (01:18–01:46, 7 screens) | Coach video (6 player states: speed 0.5–2x, subtitles, styles) plus cards for lifting history and training preferences | Video, cards | Experience → starting volume and complexity | Expert video justifies the ask; controls hidden in a menu (01:20) | [O] screens; [R] UX note | [S1] [S2] |
| 9 | Recovery Factors Quiz (01:47–01:55) | Video plus sliders for job activity and life stress | Sliders | Non-training stress → recovery capacity and volume landmarks | Rare whole-person recovery model | [O] screen; [I] drives, based on "Individualized Volume Landmarks" | [S1] [S3] |
| 10 | Program Information (01:56–02:00) | Gym photo, value proposition, three feature blocks | Button | — | Value interstitial mid-quiz | [O] | [S1] |
| 11 | Program Selection (02:01–02:16, 2 screens) | PowerCombo and Powerbuilding cards ("step 5 of 15"); a detail page with metrics, features, "Select", Similar Programs | Card select | Program → phase mix and lift emphasis | Catalog also has JuggerCube, Bench Only, Strongman, Powerlifting | [O] | [S1] [S8] |
| 12 | Nutrition Quiz (02:17–02:24) | Video plus nutrition and diet-goal cards | Cards | Caloric state → recovery expectation | Short, video-led | [O] screen; [I] drives | [S1] |
| 13 | Program Focus Quiz (02:25–02:41) | Powerlifting ↔ bodybuilding slider plus a target-muscle grid | Slider, multi-select | Focus ratio and muscles → accessory volume allocation | ScreensDesign praises the slider (02:26) | [O] screen; [R] praise | [S1] [S2] |
| 14 | Workout Schedule Quiz (02:42–02:50, 3 screens) | Weekday chips (e.g. Tue, Wed, Thu, Sat) plus a start date with a picker | Chips, date | Days per week (2–6) → frequency per lift | Fixed weekdays; users later ask to rearrange days | [O] screens; [R] complaint | [S1] [S5] |
| 15 | Meet/Test Date Quiz (02:51–03:10, 3 screens) | "Set a custom test date?" Yes plus date; picker; confirmation modal | Radio, date, confirm | Date → backward-planned hypertrophy, strength, peaking blocks (from 4 weeks) | Confirmation modal guards a high-stakes input | [O] | [S1] [S8] |
| 16 | Accessory Selection (03:10–03:15) | "Have the AI select accessories?" with Yes marked recommended | Radio | AI vs manual accessories | Smart default reduces decisions | [O] | [S1] |
| 17 | Periodization Styles (03:16–03:21) | "Step 11 of 16", educational video, Yes/No radio | Radio | Periodization preference → block style | Jargon-heavy; the video explains it | [O] | [S1] |
| 18 | Bridge Block (03:22–03:29, 2 screens) | "Start with a bridge block?" Yes plus a duration dropdown (6 weeks; list of 2–8 weeks) | Radio, dropdown | Lead-in block before the main program | Shows awareness of ramp-in | [O] screen; [I] purpose | [S1] |
| 19 | Strength Maxes (03:30–03:51, 2 screens) | 1RMs for squat, bench, deadlift; Rep Max Calculator modal (weight, reps, RPE) | Numeric steppers | 1RM / e1RM → every prescribed load | Hardest step (21 s); calculator rescues users without a known max | [O] | [S1] |
| 20 | User Testimonial (03:51–03:54) | Testimonial plus a photo of an athlete deadlifting | Button | — | Motivational re-boost right after the most effortful step | [O] screen; [I] placement rationale | [S1] |
| 21 | Lifting Styles (03:55–04:01) | Squat bar position, bench grip, deadlift stance (e.g. High Bar, Standard, Sumo) as icons | Icon select | Competition style → exercise variants | Icons make the jargon accessible | [O] screen; [R] praise | [S1] [S2] |
| 22 | Lifting Weaknesses (04:02–04:09) | "Where do you struggle most" cards per lift | Card select | Sticking point → weak-point accessory selection | Makes the "AI" feel credible | [O] screen; [R] praise | [S1] [S2] [S3] |
| 23 | Building Your Program (04:10–04:18, 3 screens) | Staged loaders: "analyzing athlete information", generating program, generating plan | Passive | — | Labor illusion that builds perceived value | [O] screens; [R] praise | [S1] [S2] |
| 24 | Program Ready (04:18–04:21) | Gym photo, congratulations using the user's first name, DONE | Button | — | Endowment before the price | [O] | [S1] |
| 25 | Subscription Paywall (04:21–04:28) | Training-phase chart, benefit list, subscribe at $34.99/month | Purchase | Subscription → access | Single plan, no trial in-app | [O] | [S1] [S2] |

### 2.3 Onboarding flow diagram

```mermaid
flowchart TD
  I1["Install app"] --> A1["Splash: 'The Coach In Your Pocket'"]
  A1 --> A2["Sign up: Apple, Google or email"]
  A2 --> A3["Account form plus terms checkbox"]
  A3 --> A4["Welcome: build your first program"]
  A4 --> P1{"Apple Health primer: connect?"}
  P1 -->|"Next"| P2["iOS sheet: sleep, weight, workouts"]
  P1 -->|"Skip for Now"| Q1
  P2 --> Q1["Profile: units, sex, birth date, size"]
  Q1 --> Q2["Training history plus coach video"]
  Q2 --> Q3["Recovery: job activity, life stress"]
  Q3 --> Q4["Program selection: PowerCombo, Powerbuilding, others"]
  Q4 --> Q5["Nutrition, focus slider, muscles"]
  Q5 --> Q6["Schedule: days plus start date"]
  Q6 --> D1{"Custom meet or test date?"}
  D1 -->|"yes"| Q7["Pick and confirm date"]
  D1 -->|"no"| Q8
  Q7 --> Q8["Accessories, periodization, bridge block"]
  Q8 --> Q9["1RMs or weight x reps x RPE calculator"]
  Q9 --> T1["Testimonial"]
  T1 --> Q10["Lift styles plus sticking points"]
  Q10 --> L1["Staged 'building your program' loader"]
  L1 --> R1["Program Ready: DONE"]
  R1 --> PW{"Hard paywall: $34.99 per month"}
  PW -->|"subscribe"| S1["First session: readiness check-in"]
  PW -->|"decline"| X1["No access; web trial exists off-app"]
```

### 2.4 Onboarding patterns worth noting
- **Intake depth is the credibility engine.** Coach videos and icons make a 16-step quiz feel like a consultation ([R] [S2]); recovery, stress and sticking-point questions make the plan feel bespoke before payment ([O] [S1]).
- **The drop-off risk is only partly mitigated.** The account wall (00:06) and Health ask (00:41) both come before any value, and there is no save-and-resume or "lite" path ([R] [S2]). Mitigations: progress bar, smart defaults ("AI select accessories: recommended"), the rep-max calculator, a testimonial after the hardest step, and a staged loader ([O] [S1]).
- **Hard paywall after full sunk cost, with the trial off-app.** The FAQ says trials exist "only when you sign up... through juggernautai.app" ([O] [S8]). One user paid $35 after learning the trial wasn't possible via the App Store ([R] [S27]), a likely trust leak ([I]).
- **No safety gate.** No PAR-Q, injury history, pain question or disclaimer screen ([O] absence [S1]). Defensible for performance; a line Painless must not copy.
- **Max-strength inputs exclude Painless's users.** 1RMs and test dates assume people who can and should max ([O] [S1]); therapeutic intake needs submaximal, symptom-anchored baselines ([I]).

## 3. Core workflows
### 3.1 Daily session loop
The dashboard (v3.0) shows a 0–100 readiness score with "mapped zones", a year-long habit tracker, sleep and bodyweight trends, and current SBD and total ([O] [S12]). A pre-training questionnaire follows. Per GGR it rates motivation, sleep, whether you ate enough, and soreness/fatigue on a **1–5 scale**, plus soreness per muscle group ([R] [S20]). Official wording varies: "sleep, mood, energy, soreness" ([O] [S14]); "sleep, nutrition, strength, and recovery" ([O] [S6]). It also asks bodyweight ([R] [S4]) and whether you are rehabbing an injury ([O] [S17]). v3.0's rebuilt check-in claims "the same accurate outputs in half the time"; the current question set is unknown ([O] [S12]). The session then runs generated warm-ups, a top set plus back-down sets, accessories (300+ demo videos) and split rest timers on the Lock Screen ([O] [S12] [S9] [S14]). The user logs RPE per set (RIR for accessories) and an end-of-session score ([O] [S14] [S16]; [R] [S20]).

```mermaid
flowchart TD
  S0["Open app: readiness 0-100, habit tracker"] --> S1["Pre-training questionnaire: 1-5 ratings plus muscle soreness"]
  S1 --> D1{"Rehabbing an injury?"}
  D1 -->|"yes"| R1["Swap main lift to rehab protocol week"]
  D1 -->|"no"| S2["Day adjusted: load cap, volume"]
  R1 --> S2
  S2 --> S3["Auto warm-up ramp"]
  S3 --> S4["Top set: log weight, reps, RPE"]
  S4 --> S5["Back-down sets re-targeted"]
  S5 --> S6["Accessories: log RPE or RIR"]
  S6 --> S7["End-of-session score"]
  S7 --> S8["Readiness rating updated"]
  S8 --> S0
```

### 3.2 Autoregulation loop
The claim is adjustment "pre-session, intra-session, session to session, week to week, block to block, and program to program" via a "Readiness Rating System" ([O] [S3] [S5]). Per-level rules are in §4.5; the behaviour that matters most:

- **Pre-session caps.** Answers "adjust the day's training, modifying volume or weight" ([O] [S14]). Sore muscles lower load "for that workout only (not the entire strength block)" ([R] [S20]). Readiness can cap the top weight, but one user says warm-ups then ignored the cap ([R] [S4]).
- **Set-level re-targeting.** "Entering top-set and back-down-set RPEs... lets the program adjust the remaining sets in real time" ([O] [S14]). Big-lift RPEs also "influence your targets for future weeks" ([O] [S15]). Sets get added ("move your readiness up to a 5 and watch the app add another set") or removed (RPE 10 on set 2 of 3×10 deleted set 3) ([R] [S4] [S20]).
- **A running score.** End-of-session data feeds a weighted-average readiness score ([O] [S14]). It ran roughly 0–30 before v3 and 0–100 with zones since ([O] [S16] [S12]). The help center warns that a high score alongside fatigue signals dishonest inputs ([O] [S16]).
- **Week and block.** Weekly "performance and check-in data" re-tune next week ([O] [S14]); an "End of Block Check-In" makes "more significant adjustments" to the next phase ([O] [S19]). Program-level output: "Individualized Volume Landmarks" ([O] [S3]). One user: it kept him "between my MEV and MRV" ([R] [S4]).
- **Deloads are scheduled, not triggered.** The help center pre-empts "too easy" complaints ([O] [S19]); a user objects to being "on deload 25% of the time" ([R] [S23]). Readiness-triggered deloads are **unknown**. A third-party claim that accessory sets auto-drop weekly at low readiness is unverified ([R] [S26]).
- **No rep-outs found.** The original Juggernaut Method used AMRAP "realization" sets; I found **no evidence the app does**. Progression appears to run on RPE-targeted top sets and e1RM (the onboarding calculator converts weight × reps × RPE) ([O] [S1]; [I]). Max updates lag: when bench felt "hardly even warm up weight", the developer told the user to manually "estimate a new max" ([O] [S4]); "programming too light?" threads recur ([R] [S24]).
- **RPE literacy is required.** "You do need to be experienced in judging your RPE and RIR"; "beginners are often confused and inaccurate" ([R] [S4]).

```mermaid
flowchart LR
  C1["Daily check-in 1-5"] --> E1["Readiness rating 0-100"]
  L1["Per-set RPE or RIR"] --> E2["Set-to-set load and set count"]
  E1 --> E2
  E2 --> E3["Session end score"]
  E3 --> E1
  E1 --> W1["End of week: next-week targets"]
  E2 --> W1
  W1 --> B1["End of block check-in: next phase"]
  B1 --> P1["Program to program: volume landmarks, e1RM"]
  P1 --> L1
```

### 3.3 Pain flare / regression handling
JuggernautAI is not therapeutic, but it has a narrow injury path. **Built-in rehab protocols** are switched on in the pre-training questionnaire: the user picks the painful lift (squat, bench or deadlift only) and "Week 1" or "Week 2+" ([O] [S17]). The logic is graded exposure via range-of-motion regressions: descending-height box squats, board and pin presses, descending block pulls, and reverse bands for all three. It lasts up to six weeks, with exit "when you feel ready" ([O] via search [S17]). The help center frames this as training "around pain instead of fully resting" and has a "Rehab and Injury Workarounds" collection (shoulder pain from squatting; hip, knee and back) ([O] via search [S18]). Users also lean on per-muscle soreness ratings and exercise swaps ([R] [S20] [S4] [S22]).

**Gaps (findings for Painless):**
- No pain scale or pain-location capture beyond soreness. Rehab is self-declared and limited to the three competition lifts.
- No automatic flare detection, no red flags, no clinician escalation, and nothing on symptom response during or after a session ([I] absence across all sources).
- Exit criteria are subjective ("when you feel ready").
- Missed-session handling is undocumented, and users can't rearrange training days ([R] [S5]).

```mermaid
flowchart TD
  F1["Pre-training questionnaire"] --> D1{"Rehabbing an injury?"}
  D1 -->|"no"| N1["Normal autoregulated session"]
  D1 -->|"yes"| D2{"Which lift hurts?"}
  D2 -->|"squat"| R1["Box squat at descending height plus reverse band"]
  D2 -->|"bench"| R2["Board or pin press plus reverse band"]
  D2 -->|"deadlift"| R3["Block pull at descending height plus reverse band"]
  R1 --> W1{"Week 1 to 6: user feels ready?"}
  R2 --> W1
  R3 --> W1
  W1 -->|"yes"| N1
  W1 -->|"no"| NX["Next rehab week: lower box or block, user-judged"]
  NX --> W1
```

### 3.4 Program completion & progression
A program is a sequence of blocks (bridge, hypertrophy, strength, peaking, deload) planned backward from a test or meet date; blocks start at 4 weeks ([O] [S1] [S8] [S19]). At the end of a block, the check-in re-plans the next phase ([O] [S19]). Before a meet, the Meet Day Advisor recommends opener, second and third attempts from logged sets ([O] [S6] [S8]). v3 added a full block view, a calendar, overhauled graphs, and lifetime-max and program-total comparison ([O] [S12] [S6]). Moving from one program to the next carries learned volume tolerance forward, per the "program to program" claim ([O] [S3]); the exact mechanism is unknown.

```mermaid
flowchart LR
  B0["Bridge block 2-8 wk"] --> B1["Hypertrophy block"]
  B1 --> C1["End of block check-in"]
  C1 --> B2["Strength block"]
  B2 --> C2["End of block check-in"]
  C2 --> B3["Peaking block"]
  B3 --> M1["Meet Day Advisor: attempts"]
  M1 --> N1["Next program with updated maxes"]
```

### 3.5 Re-engagement & retention mechanics
- **Habit and progress loops:** a full-year habit tracker, SBD and total on the dashboard, graphs, and share cards for workout summaries ([O] [S12] [S3]).
- **Social:** a public leaderboard by age and weight class, refreshed every 24 h ([O] [S11]); a "private community of lifters and coaches" (historically a private Facebook group) ([O] [S7]; [R] [S29]).
- **In-session hooks:** a Lock Screen rest timer with voice cues ([O] [S12]).
- **Content:** training articles in the feed ([O] [S12]).
- **Annual-plan lock-in:** a 30-min consult with Chad Wesley Smith, six seminars and SBD e-books, unlocked only after the trial ends ([O] [S8]).
- **Win-back and referral:** a BFCM "$1 month" for members whose access lapsed at least 1 month ago ([O] [S7]); a $31.99 referral price with Cello referral attribution ([O] [S7] [S6]).
- **Upsell to humans:** GuidedAI coach check-ins ($127 on the JTS shop) and a "1 on 1 coaching" link in the More menu ([R] [S25]; [O] [S8]).
- **Notifications:** push reminders are unknown; the only notification observed is the rest timer ([O] [S3]).

## 4. Work-backwards PRD
### 4.1 Users & jobs to be done
- **Competitive powerlifter:** "Peak me for a meet date and pick my attempts" (meet date, Meet Day Advisor) ([O] [S8] [S6]).
- **Self-coached intermediate:** "Stop me programming myself and tell me exactly what to do, including warm-ups" ([R] [S4]).
- **Busy or high-stress adult:** "Train hard without overreaching when sleep, work or other sports vary" (readiness check-in; it "account[s] for training you do outside" the app) ([O] [S8]; [R] firefighter and BJJ review [S4]).
- **Physique-plus-strength lifter:** "Balance size and strength" (Powerbuilding, focus slider) ([O] [S1] [S3]).
- **Lifter with a tweak:** "Keep training the lift that hurts" (rehab protocols) ([O] [S17]).

### 4.2 Feature inventory (by tier)

| Area | Feature | Free / Paid / Clinical tier | Evidence | Source |
|---|---|---|---|---|
| Access | Download, account, full onboarding and plan preview | Free (no training without subscribing) | [O] | [S1] [S3] |
| Programming | Individualized programs: Powerlifting, Powerbuilding, PowerCombo, JuggerCube, Bench Only, Strongman | Paid (monthly or yearly) | [O] | [S8] [S3] |
| Programming | Meet/test-date periodization and bridge block | Paid | [O] | [S1] [S8] |
| Autoregulation | Daily readiness check-in and 0–100 score | Paid | [O] | [S12] [S6] |
| Autoregulation | Per-set RPE/RIR adjustment and set add/remove | Paid | [O] claim; [R] examples | [S14] [S20] |
| Injury | Rehab protocols for SBD and injury-workaround articles | Paid | [O] via search | [S17] [S18] |
| Exercise | 300+ technique videos, swaps per day or block, custom exercises | Paid | [O] | [S7] [S8] [S9] |
| Tools | Warm-up planner, plate math, RPE chart, rep-max calculator, timers | Paid | [O] | [S7] [S12] |
| Analytics | Graphs, calendar, full block view, habit tracker, lifetime maxes | Paid | [O] | [S12] |
| Meet | Meet Day Advisor attempt planning | Paid | [O] | [S6] [S7] |
| Community | Private community of lifters and coaches | Paid | [O] | [S7] |
| Bonuses | 30-min consult with Chad Wesley Smith, 6 seminars, SBD manuals | Paid yearly only | [O] | [S7] [S8] |
| Human coaching | GuidedAI coach check-ins; 1-on-1 coaching link | Add-on (GuidedAI listed at $127) | [R] price; [O] link | [S25] [S8] |
| Velocity | SmartBarbell camera VBT (velocity, bar drift, objective RPE) | Separate app; free for JuggernautAI users, $4.99/mo otherwise | [O] | [S21] |
| Clinical | Clinician oversight, PT, claims | None (no clinical tier) | [O] absence; Terms disclaim medical advice | [S10] |

### 4.3 Information architecture
- **Dashboard** (v3): readiness 0–100 with zones, habit tracker, recovery metrics (sleep, bodyweight), SBD and total, training articles ([O] [S12])
- **Workouts**: daily check-in → warm-ups → Performance screen (set logging, "Last Set", reset/delete) → rest timer; full block view ([O] [S12] [S3])
- **Exercises**: library with demo videos and cues ([R] [S20]; [O] [S9])
- **Analytics**: graphs, calendar, meet day tracking ([O] [S12])
- **Utilities**: calculators and tools suite ([O] [S12])
- **Profile / Settings**: bodyweight, training days, separate profile and exercise units, timer settings ([O] [S3]; [R] [S20])
- **More menu**: report a bug, 1-on-1 coaching ([O] [S4] [S8])
- Pre-v3 there were three tabs: Dashboard, Workouts, Exercises ([R] [S20]). The current tab labels are unknown.

### 4.4 Inferred data model

```mermaid
erDiagram
  USER ||--|| ATHLETE_PROFILE : "has"
  USER ||--o{ SUBSCRIPTION : "holds"
  USER ||--o{ PROGRAM : "runs"
  PROGRAM ||--o{ BLOCK : "contains"
  BLOCK ||--o{ SESSION : "schedules"
  SESSION ||--|| READINESS_CHECKIN : "starts with"
  READINESS_CHECKIN ||--o{ MUSCLE_SORENESS : "lists"
  SESSION ||--o{ PRESCRIBED_SET : "plans"
  PRESCRIBED_SET ||--o| LOGGED_SET : "results in"
  EXERCISE ||--o{ PRESCRIBED_SET : "used in"
  USER ||--o{ LIFT_MAX : "tracks"
  USER ||--o{ REHAB_EPISODE : "flags"
  USER ||--o{ HEALTH_SAMPLE : "imports"
  USER {
    string user_id PK
    string email
    string auth_provider
  }
  ATHLETE_PROFILE {
    string user_id PK
    string sex
    date birth_date
    float bodyweight
    int days_per_week
    string squat_style
    string weak_point
    int job_activity
    int life_stress
  }
  PROGRAM {
    string program_id PK
    string user_id FK
    string program_type
    float focus_ratio
    date test_date
  }
  BLOCK {
    string block_id PK
    string program_id FK
    string phase
    int weeks
  }
  SESSION {
    string session_id PK
    string block_id FK
    date scheduled_date
    int end_score
  }
  READINESS_CHECKIN {
    string checkin_id PK
    string session_id FK
    int sleep
    int motivation
    int nutrition
    int soreness
    int readiness_score
  }
  MUSCLE_SORENESS {
    string checkin_id FK
    string muscle_group
    int rating
  }
  PRESCRIBED_SET {
    string set_id PK
    string session_id FK
    string exercise_id FK
    float target_load
    int target_reps
    float target_rpe
  }
  LOGGED_SET {
    string set_id FK
    float load
    int reps
    float rpe
    int rir
  }
  EXERCISE {
    string exercise_id PK
    string name
    string video_url
  }
  LIFT_MAX {
    string user_id FK
    string lift
    float e1rm
    date recorded_at
  }
  REHAB_EPISODE {
    string user_id FK
    string lift
    int protocol_week
  }
  HEALTH_SAMPLE {
    string user_id FK
    string kind
    float value
  }
  SUBSCRIPTION {
    string user_id FK
    string store
    string plan
  }
```

- **READINESS_CHECKIN** holds 1–5 items plus a derived 0–100 score. This rests on the GGR description and the v3 normalization; the stored representation is [I] ([S20] [S12]).
- **PRESCRIBED_SET vs LOGGED_SET** must be separate so the app can re-target remaining sets and weeks. This rests on the intra-session and "future weeks" claims ([I] [S14] [S15]).
- **LIFT_MAX** keeps an e1RM history; v3 mentions "max history" and "lifetime maxes", and the developer's advice to manually re-estimate implies an editable max ([O] [S3] [S12] [S4]).
- **REHAB_EPISODE** holds lift plus protocol week, since the questionnaire picks a lift and a week ([I] [S17]).
- **ATHLETE_PROFILE** stores the onboarding quiz outputs (styles, weak point, stress) that drive exercise selection ([I] [S1]).
- **SUBSCRIPTION** spans App Store, Play and Stripe: the FAQ says web and store subscriptions differ ([O] [S8]).

### 4.5 Autoregulation / personalization logic

| Level | Inputs | Rule (known vs inferred) | Output | Evidence | Source |
|---|---|---|---|---|---|
| Program design | Sex, age, size, experience, recovery sliders, nutrition, days, test date, styles, sticking points, 1RMs, volume preference | Known: "hundreds of data points" tailor "volume, frequency, and exercise selection"; weak points drive exercises. Algorithm not public. | Phase mix, frequency per lift, volume landmarks, accessories | [O] | [S6] [S3] [S8] |
| Pre-session | 1–5 ratings (motivation, sleep, ate enough, soreness/fatigue), muscle soreness, bodyweight, outside training | Known: "adjust the day's training, modifying volume or weight". Reported: lower load "for that workout only"; can cap the top weight. | Day load and volume | [O] help; [R] examples | [S14] [S20] [S4] |
| Injury flag | Lift in pain, rehab week | Known: graded exposure, up to 6 weeks of ROM-limited variants; user exits when ready | Main lift swapped for a regression | [O] via search | [S17] |
| Intra-session | Top-set and back-down-set RPE; accessory RIR | Known: "adjust the remaining sets in real time". Reported: overshoot → lighter or fewer sets; easy → heavier or extra set. Thresholds unknown. | Next-set load and set count | [O] help; [R] | [S14] [S15] [S20] [S4] |
| Session to session | End-of-session score, set data | Known: post-session data feeds the readiness score (weighted average); honesty warning | Readiness score | [O] via search | [S14] [S16] |
| Week to week | Weekly performance plus check-ins | Known: "further adapts your training... fine-tuning the plan for the next week"; RPE "influence[s] your targets for future weeks" | Next-week targets | [O] via search | [S14] [S15] |
| Block to block | End-of-block check-in | Known: "more significant adjustments" to the next phase | Next block parameters | [O] via search | [S19] |
| Program to program | Accumulated history | Claimed only; mechanism unknown. Inferred: updated e1RM and volume tolerance | New program baseline | [O] claim; [I] mechanism | [S3] |
| Deload | Block position | Known: scheduled deload weeks. Unknown: readiness-triggered deloads. Unverified: weekly accessory auto-drop at low readiness | Reduced load and volume week | [O] via search; [R] | [S19] [S23] [S26] |
| Max estimation | Weight × reps × RPE | Known: an onboarding calculator converts a submax set to e1RM. Inferred: logged sets update maxes, but users sometimes must re-estimate manually | e1RM driving loads | [O] calculator, developer reply; [I] | [S1] [S4] |

Quote to note: "We use every set you log to fine-tune your training, from your next set to your next session to your next program" ([O] [S6]).

### 4.6 Monetization & paywall
- **Model:** subscription only. App Store has one IAP ($34.99/mo) ([O] [S3]); Play lists $29.99–$34.99 ([O] [S5]); the web sells Monthly $34.99, Yearly $349.99 (about 17% off) and referral monthly $31.99 ([O] [S7]).
- **Trials:** 2 weeks, web only, for eligible new users; none with a referral and none on BFCM plans ([O] [S8] [S7]). The in-app paywall at onboarding's end shows no trial ([O] [S1] [S2]).
- **Promos:** BFCM 2026 offered $1 for the first month (new or lapsed at least 1 month) or $249.99/yr, until Nov 30 ([O] [S7]). Affiliate codes (GGR 10%) ([R] [S20]).
- **Upsells:** yearly bonuses (consult, seminars, manuals) ([O] [S8]); GuidedAI human coaching ([R] [S25]).
- **Policy:** no refunds except as the Terms describe; a 14-day cooling-off period outside the US if unused ([O] [S8] [S10]).
- **Price:** users praise stability ("Juggernaut has maintained their prices"), though it rose from about $30 (2021) to $34.99 ([R] [S4]; [O] [S3]).

### 4.7 Integrations
- **Apple Health:** reads sleep, weight and workouts (onboarding sheet) and imports profile data ([O] [S1]). Sleep and bodyweight trends appear on the dashboard ([O] [S12]). Whether it writes workouts back is unknown.
- **Google Health Connect:** unknown.
- **SmartBarbell:** camera bar velocity and objective RPE that "enhance your training in the JuggernautAI App" ([O] [S21]).
- **Wearable readiness** (Whoop, Oura, Garmin): none found. Their own article says wearable recovery scores "should not decide how your session will go" ([O] [S13]).
- **Billing:** Stripe on the web, plus store billing ([O] [S7]).
- **Referral:** Cello ([O] [S6]).

### 4.8 Safety, clinical & compliance
- **Disclaimers:** not medical advice; "SHOULD YOU HAVE AN EMERGENCY, CALL YOUR PHYSICIAN OR 911"; assumption of risk; liability capped at the greater of $50 or 12 months' fees ([O] [S10]). The GLP-1 FAQ says to "consult your doctor... You train at your own risk" ([O] [S8]).
- **Screening:** none in onboarding ([O] absence [S1]); injury handling is opt-in, in the daily questionnaire ([O] [S17]).
- **Clinicians:** none. Its coaches (the head coach is a 2017 IPF world champion) are strength coaches ([O] [S9]).
- **Privacy:** purchases, identifiers, usage and diagnostics "may be used to track you"; Health & Fitness data is "not linked to you"; no HIPAA claims ([O] [S3] [S10]).
- **Regulatory and outcomes:** no FDA status; outcomes are testimonial-only (PRs, meet wins) ([O] [S6]; [R] [S4]).

### 4.9 Metrics they likely optimize
- **North star** ([I]): weekly autoregulated sessions completed per paying subscriber (check-in plus logged sets). Every adaptation depends on logging: the more diligently you log, "the smarter... your program" ([R] [S20]).
- **Inputs** ([I]):
  - onboarding completion → paywall view → subscribe (the hard paywall after 25 chapters) ([O] [S1])
  - web trial → paid conversion and yearly mix (bonuses unlock after the trial) ([O] [S8])
  - check-in and RPE entry rates, plus honest-input detection ([O] [S16])
  - block and program completion and renewal
  - win-back and referral rates ([O] [S7])

## 5. Strengths, weaknesses, openings for Painless

**Strengths**
- The deepest multi-level autoregulation in consumer strength: check-in, set, session, week, block, program ([O] [S3] [S14]).
- An onboarding that feels like a coach consultation (videos, sliders, sticking points, staged loader) ([R] [S2]).
- Concrete adaptation users can feel: sets deleted after an RPE 10, loads cut for sore muscles ([R] [S20]).
- Strong brand authority (JTS since 2009) and high ratings (4.8★ from 5.7K) ([O] [S9] [S3]).
- A graded-exposure rehab path at all, which most performance apps lack ([O] [S17]).

**Weaknesses (user-reported)**
- Users need RPE literacy; beginners mis-rate effort ([R] [S4]).
- Prescriptions feel "too light": "hardly even warm up weight", "never brings me to failure". The fix offered is to re-enter maxes manually ([R] [S4] [S24]).
- Bugs and stalled releases: the readiness cap is ignored in warm-ups, timers are unreliable, the exercise library has gaps, and the app is "unbelievably glitchy... won't even start" ([R] [S4] [S5]).
- The schedule is rigid: users can't rearrange days or add a set to accessories, and weighted dips and pull-ups are awkward to program ([R] [S5]).
- The trial confusion breeds distrust: the web has a trial, the app doesn't ([R] [S27]; [O] [S8]).
- Deloads feel excessive: "on deload 25% of the time" ([R] [S23]).

**Openings for Painless**
1. **Make pain a first-class signal.** Capture 0–10 pain plus location before, during (per set), after and 24 h later, and auto-trigger regressions instead of a user-opted, lift-limited rehab flag.
2. **Use symptom-based exit criteria.** Replace "when you feel ready" with explicit rules (e.g. pain within the agreed ceiling and settled within 24 h for two sessions, then step up ROM or load).
3. **Run a short safety screen up front.** Red flags, contraindications and clinician clearance prompts; JuggernautAI has none.
4. **Start without max testing.** Seed loads from submaximal sets and a simple effort scale, then calibrate RPE over sessions.
5. **Explain every adjustment.** Show why a set changed and offer a one-tap "too easy / too hard" that updates the estimate, avoiding JuggernautAI's "too light, re-enter your max" loop.
6. **Keep intake depth but stage it.** Ask only what session 1 needs (about 2 minutes), profile progressively over week 1, and allow save and resume.
7. **Show value before the paywall.** Offer a free guided session or an in-app trial; avoid web-only trial confusion.
8. **Make scheduling flexible.** Let users move or skip days and handle missed sessions explicitly with a re-entry dose.
9. **Use one source of truth for caps.** Readiness and pain caps must bind warm-ups and every set (JuggernautAI's documented bug).

## 6. Gaps & unknowns
- **help.jtsstrength.com is blocked** (proxy 403). Its articles [S14]–[S19] were read only through WebSearch excerpts, so exact wording and full lists are unverified.
- **appadvice.com was unreachable** (HTTP 502, retried once). jtsstrength.com now 301-redirects to juggernautai.app, so the legacy JTS pages couldn't be read. Reddit can't be fetched; one thread is cited via a search-indexed mirror.
- **No post-paywall capture.** The first-session UI, v3 check-in questions and scales, Performance-screen fields, notification prompts and tab labels are unverified.
- **Unknown logic:** set-level thresholds (how much load changes per RPE point), whether readiness can trigger an unscheduled deload, whether rep-out/AMRAP sets exist, how maxes auto-update, missed-session handling, and Health write-back.
- **Scale:** there are no audited revenue or subscriber numbers, and the ScreensDesign estimates conflict ($16k vs $45k/mo). "250,000+ athletes" is unaudited and may include non-app coaching.
- **HQ** is not officially stated.
- The $43.99/mo figure from the earlier scan could not be found anywhere.
- The GuidedAI price and availability come from a search excerpt only.

## Sources
- [S1] ScreensDesign: JuggernautAI onboarding, paywall and UX flow (46 screens, timed chapters, video uploaded 2026-09-07): https://screensdesign.com/apps/juggernautai/ (accessed 2026-12-01; third-party capture of official screens)
- [S2] ScreensDesign Showcase: JuggernautAI UI breakdown: https://screensdesign.com/showcase/juggernautai (accessed 2026-12-01; third-party)
- [S3] App Store: JuggernautAI (description, IAP, version history 3.0.0 to 3.1.0, privacy labels): https://apps.apple.com/us/app/juggernautai/id1515756471 (accessed 2026-12-01; official)
- [S4] App Store: JuggernautAI Ratings & Reviews (written reviews and developer responses, 2021–2025): https://apps.apple.com/us/app/juggernautai/id1515756471?see-all=reviews (accessed 2026-12-01; user-review)
- [S5] Google Play: JuggernautAI (rating, installs, IAP range, 2026 reviews): https://play.google.com/store/apps/details?id=com.jtsstrength.juggernautai (accessed 2026-12-01; official + user-review)
- [S6] JuggernautAI homepage: https://www.juggernautai.app/ (accessed 2026-12-01; official)
- [S7] JuggernautAI Pricing page and its plan configuration in the site's JavaScript bundle: https://www.juggernautai.app/pricing (accessed 2026-12-01; official)
- [S8] JuggernautAI FAQ: https://www.juggernautai.app/faq (accessed 2026-12-01; official)
- [S9] About JuggernautAI: https://www.juggernautai.app/about (accessed 2026-12-01; official)
- [S10] JuggernautAI Terms of Use (updated 2026-10-26): https://www.juggernautai.app/terms (accessed 2026-12-01; official)
- [S11] JuggernautAI Leaderboard: https://www.juggernautai.app/leaderboard (accessed 2026-12-01; official)
- [S12] JuggernautAI v3.0 is here: https://www.juggernautai.app/blog/juggernautai-v3-0-is-here (accessed 2026-12-01; official)
- [S13] What to Do When Your Warm-Ups Feel Awful: https://www.juggernautai.app/blog/what-to-do-when-your-warm-ups-feel-awful (accessed 2026-12-01; official)
- [S14] JTS Help Center: How JuggernautAI is individualized to you: https://help.jtsstrength.com/en/articles/3-how-juggernautai-is-individualized-to-you (accessed 2026-12-01; official, read via WebSearch excerpts only, host blocked)
- [S15] JTS Help Center: All about RPE and RIR: https://help.jtsstrength.com/en/articles/2-all-about-rpe-and-rir (accessed 2026-12-01; official, via WebSearch excerpts, host blocked)
- [S16] JTS Help Center: Readiness rating: https://help.jtsstrength.com/en/articles/15-readines-rating (accessed 2026-12-01; official, via WebSearch excerpts, host blocked)
- [S17] JTS Help Center: Using rehab protocols in JuggernautAI: https://help.jtsstrength.com/en/articles/51-using-rehab-protocols-in-juggernautai (accessed 2026-12-01; official, via WebSearch excerpts, host blocked)
- [S18] JTS Help Center: Rehab and injury workarounds collection: https://help.jtsstrength.com/en/collections/9-rehab-and-injury-workarounds (accessed 2026-12-01; official, via WebSearch excerpts, host blocked)
- [S19] JTS Help Center: Training phases: https://help.jtsstrength.com/en/articles/17-training-phases (accessed 2026-12-01; official, via WebSearch excerpts, host blocked)
- [S20] Garage Gym Reviews: JuggernautAI Review (2026), One-Year Update: https://www.garagegymreviews.com/juggernautai-review (accessed 2026-12-01; third-party)
- [S21] App Store: SmartBarbell by JuggernautAI: https://apps.apple.com/us/app/smartbarbell-by-juggernautai/id6479318757 (accessed 2026-12-01; official)
- [S22] Exodus Strength forum: Juggernaut Artificial Intelligence Powerlifting Coaching: https://www.exodus-strength.com/forum/viewtopic.php?p=289234 (accessed 2026-12-01; user-review, via WebSearch)
- [S23] Exodus Strength forum: deload-frequency discussion: https://www.exodus-strength.com/forum/viewtopic.php?p=131379 (accessed 2026-12-01; user-review, via WebSearch)
- [S24] r/JuggernautAI ("Programming too light?", Dec 2024) via a search-indexed mirror: https://redlib.hbubli.cc/r/JuggernautAI (accessed 2026-12-01; user-review, via WebSearch)
- [S25] JTS Shop: GuidedAI: https://shop.jtsstrength.com/products/guidedai (accessed 2026-12-01; official, via WebSearch excerpt)
- [S26] SensAI: Juggernaut AI vs RP Hypertrophy vs Alpha Progression (2026): https://www.sensai.fit/blog/juggernaut-ai-vs-rp-hypertrophy-vs-alpha-progression-2026 (accessed 2026-12-01; third-party, competitor-authored, via WebSearch)
- [S27] JustUseApp: JuggernautAI reviews: https://justuseapp.com/en/app/1515756471/juggernautai/reviews (accessed 2026-12-01; user-review, via WebSearch)
- [S28] MapQuest: Juggernaut Training Systems, Laguna Hills, CA: https://phoenix.aws.mapquest.com/us/california/juggernaut-training-systems-443744104 (accessed 2026-12-01; third-party, via WebSearch)
- [S29] JTS: The Smartest Program For You (legacy product page, now redirects): https://www.jtsstrength.com/juggernautai (accessed 2026-12-01; official legacy, via WebSearch excerpt)
