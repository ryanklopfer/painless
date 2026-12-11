# Repsense: competitor teardown
> As of 2026-12 · Researched by Claude for PainLess · Overall confidence: Low-Medium (the effort-to-RPE mapping, the "Pain = stop" rule, the deload inputs and the calibration rule are stated in the developer's own copy and visible in screenshots; but there are no onboarding screenshots, no numeric thresholds, no user reviews, no third-party coverage, and no hands-on use)

## 1. Snapshot

| Field | Detail | Evidence | Source |
|---|---|---|---|
| Company / HQ / Founded | Seller: The IT Dept Pty Ltd (Sydney, NSW, Australia). App Store copyright line: "© 2026 CURIOLA PTY LTD" (Melbourne). Both companies publish under the **BoringApps.net** label, "a small label run by two Australian developers... Nothing here is venture-backed". Repsense 1.0.0 shipped 2026-05-27. The label's other apps are puzzles and utilities (Huedoku, CueUp, Sextant, ScreenHole and more). The seller's App Store page also lists Dosey, a GLP-1 tracker that isn't on the label site, so Repsense is the seller's only training app but not its only health app. | [O] | [S1] [S3] [S9] [S10] [S12] |
| Platforms | iPhone, iPad, iPod touch; Mac (Apple silicon, "Designed for iPad. Not verified for macOS") and Apple Vision via compatibility. No Apple Watch app. English only. 23.4 MB. **Minimum OS conflict:** App Store "Requires iOS 13.0 or later"; developer site "iOS 16+, Android 12+". **Android:** the site tags Repsense "ios / android", but its app data has no Play link for Repsense (three sister apps have one) and Play search finds no listing. I trust the App Store for the iOS minimum, and treat Android as not live. | [O] listings, site data; [I] Android not live | [S1] [S6] [S16] [S14] |
| Sales channel | Direct to consumer through the App Store only. No employer, health-plan or clinic channel. Support invites "licensing questions, bulk-licence enquiries" by email. | [O] | [S1] [S8] |
| Target user | Listing "FOR WHO": "Lifters running StrongLifts / 5/3/1 / Starting Strength who've outgrown linear progression"; "Coaches who want a clean digital backup of what they're already doing in their head"; "Returning lifters who want to ramp back up without re-injuring themselves". "NOT FOR": "bodybuilding hypertrophy splits, machine-heavy circuits, or social leaderboards". Privacy page: "adult and adolescent lifters". | [O] | [S1] [S7] |
| Pricing & trial | **Paid up front, once:** US $5.99; AU $9.99 (site: "AU$9.99 once-off"); France €6.99. No in-app purchases (`hasInAppPurchases: false`), no subscription, no trial, no free tier. Family Sharing for up to six people. These are regional price points, not a conflict. | [O] stores, site; [R] French price via a mirror | [S1] [S5] [S6] [S13] |
| Ratings & review count | **None displayed.** "This app hasn't received enough ratings or reviews to display an overview" on the US, AU and UK storefronts; page data shows `totalNumberOfRatings: 0`. No written reviews, press, Reddit threads or blog coverage found. | [O] stores; [O] absence in search | [S4] [S15] |
| Scale signals | Unknown. Zero displayed ratings about six months after launch, and no coverage, point to a very small install base. The app sends no telemetry, so even the developer sees only store-level sales data. | [I] from ratings and no coverage; [O] telemetry stance | [S4] [S12] |
| Regulatory status | Not a medical device; it makes no medical claims and shows no medical disclaimer on the listing, support, privacy or terms pages. Age rating 4+. Terms are governed by NSW law and cap liability "at what you paid for it". | [O] | [S1] [S8] [S7] [S11] |
| Positioning one-liner | "Smart strength, less guessing": "a strength training app that thinks like a good coach: it watches how hard each set felt, tracks fatigue across the week, and prescribes the next workout for you." The site calls it "a constraint-based strength training app". | [O] | [S1] [S9] |

## 2. Onboarding teardown
### 2.1 Summary metrics

| Metric | Value | Evidence | Source |
|---|---|---|---|
| Total steps and how counted | **Unknown.** None of the 12 listing screenshots (7 iPhone, 5 iPad) shows onboarding. Support names three inputs: "Onboarding asks for your available equipment, units, and any injuries." Settings also hold body metrics and plate configuration, which may or may not be asked up front. So the floor is about 3 input steps. | [O] support text, screenshots; [I] floor count | [S8] [S2] |
| Time to complete | Unknown. Probably short, since there is no account, no paywall, no max test and no Health sheet. | [I] from what is absent | [S7] [S8] |
| Account creation position | **None.** "No accounts, no cloud sync"; "there is no account to recover and no server to be down." | [O] | [S1] [S8] |
| Paywall position + type | **None in the app.** The $5.99 is paid in the App Store before install; no IAP, so no in-app paywall, trial or upsell. | [O] | [S1] |
| Permission prompts | None documented. No Apple Health ("no fitness-platform integrations"); no camera. The 1.1.3 rest timer "alerts reliably" with the phone locked, which suggests a notification permission is asked somewhere (where is unknown). | [O] no Health; [I] notifications | [S7] [S3] |
| Safety / medical screening | Only an **injuries** question ("any injuries"), which drives exercise filtering. No red-flag questions, contraindication screen, clearance prompt or disclaimer found. | [O] injuries; [O] disclaimer absence across all pages | [S8] [S6] [S11] |
| Time to first workout / value | Probably the same session: the engine "picks exercises that fit your kit, suggests starting weights", and new lifts start light (calibration), so no max testing is needed before the first workout. | [O] rules; [I] same session | [S8] [S1] |
| Personalization inputs | Stated: equipment, units (kg/lb), injuries. Seen in Settings: bodyweight, height, birth sex (BMI is computed), bar weight, barbell increment, dumbbell increment, plus a machine/cable increment. Program shape: 2-, 3- or 4-day A/B/C rotation. Where days per week is set is unknown. | [O] text, Settings screenshot; [I] where days are set | [S8] [S2] [S6] |

### 2.2 Screen-by-screen
Rows T1–T3 come from support text only (no screenshot exists), and their order is inferred [I]. Rows 1–7 are the iPhone screenshots in listing order, all of them post-onboarding. The screenshots show "Mon, May 25", two days before 1.0.0 shipped, so they show **v1.0 behaviour**, from before the 1.1.3 block programme ([O] date [S2] [S3]; [I] version).

| # | Screen | Asks / shows | Input type | Data captured → what it drives | Friction / UX note | Evidence | Source |
|---|---|---|---|---|---|---|---|
| T1 | Equipment (not in screenshots) | "available equipment" | Unknown | Equipment list → exercise selection ("picks exercises that fit your kit") | Order inferred; wording unknown | [O] existence; [I] order | [S8] [S7] |
| T2 | Units (not in screenshots) | kg or lb | Unknown | Units → display and plate maths | Order inferred | [O] existence; [I] order | [S8] [S7] |
| T3 | Injuries (not in screenshots) | "any injuries" | Unknown (scale, body map or list not seen) | Stored as "injuries" in the profile → "equipment / injury filtering" of exercises | The only health question; its granularity is unknown | [O] existence; [I] order, input type | [S8] [S7] [S6] |
| 1 | Today ("Today's workout, ready to go.") | "Day B - Hinge Primary", "4 exercises", Mon May 25. Rows: **Primary** Conventional Deadlift 4×5 "Hard (RPE 8)" Target 20 kg; **Secondary** Goblet Squat 3×6 "Easy (RPE 6)" Target 10 kg; **Accessory** Dips 3×8 "Controlled (RPE 7)" (no target, bodyweight). The iPad version adds an **Accessory · Optional** Lat Pulldown 3×8 Controlled (RPE 7) Target 15 kg, and a "Start Workout" button. Header: history and settings icons. | Tap | Session template and role → prescription (sets × reps, target effort word plus RPE, target load) | Effort targets use the same words as the logging buttons, so the user learns one vocabulary | [O] | [S2] |
| 2 | Set logging ("Easy. Controlled. Hard. Pain.") | "Set 1 of 4", progress bar, Primary "1 of 4", Conventional Deadlift "Primary · Hinge", "5 reps", weight stepper at 30 kg, "20kg bar + 5 per side", "+/- 2.5kg (1.25kg plates)", "Suggested: 20.0kg / Starting weight (adjust as needed)". **"How did that feel? Rate how many reps you had left in the tank"**: **Easy "4+ reps left"** (green), **Controlled "3 reps left"** (blue), **Hard "2 reps left"** (amber), **Pain** (red, warning triangle, no reps caption). Top bar: pause, swap (⇄), Skip. | 4 tap buttons; stepper | Per-set effort rating (or Pain), load → next prescription (§3.2) | Pain sits **in place of** an effort rating, so a set can't be both "Controlled" and painful. The scale stops at 2 reps left (RPE 8). The stepper reads 30 kg against a 20 kg suggestion, so the user apparently adjusted it. | [O] screen; [I] adjusted | [S2] |
| 3 | Deload banner ("Knows when to back off.") | Card: "Deload Recommended. It's been 5 weeks since your last deload. A recovery week with lighter loads can help you continue progressing." Buttons "Start Deload Week" and "Not Now", plus a close (×). Below: "Day C - Press Primary", Barbell Bench Press 4×5 Hard (RPE 8) Target 20 kg. | 2 buttons | Accept or decline → deload week | Opt-in; the copy cites **time since the last deload**, not the data triggers the listing claims (see §3.2 conflict) | [O] | [S2] |
| 4 | Weight suggestion ("It tells you what to lift next.") | The same set screen in an edit state: active −/+ buttons, "tap to edit", plate breakdown, "Suggested: 20.0kg Starting weight (adjust as needed)", then **"Reps completed" − 5 +** | Stepper, numeric | Reps done and load → missed-rep detection (1.1.3 rule) | Logging order seems to be weight, then reps, then feel ([I] from the two states) | [O] screen; [I] order | [S2] |
| 5 | Progress ("Every rep, tracked.") | Bodyweight 158.0 kg; "Lift Progress" list: Front Squat 95 kg; Leg Extension 118 kg +30.0 kg with sparkline; Hack Squat 105 kg +6.0 kg; Bulgarian Split Squat 107 kg; Deadlift 30 kg. The iPad version shows red **negative** deltas (Leg Extension −11.0 kg, Leg Press −14.0 kg) | Scroll | Read-only per-exercise load history | Loads visibly go down as well as up; no pain or effort history is shown | [O] | [S2] |
| 6 | Workout Complete ("Recap your session in seconds.") | "Great Session!" **"Good volume - stayed within limits"**; 4 exercises, 5863 kg volume, 64 m. Per exercise: Leg Extension 4 sets 2335 kg "+30kg vs last session" (Primary); Chest Press Machine 3 sets 1564 kg "−1kg vs last session" (Secondary); Weighted Pull-up 3 sets 1408 kg +12 kg (Accessory). Each row has a green or orange dot. The iPad version says "Session complete" instead of the volume line. | Read-only | Volume against ceilings → the deload engine | The dot colours aren't explained (perhaps on or over target) | [O] screen; [I] dots | [S2] |
| 7 | Settings ("Built around your kit.") | **Body Metrics:** Bodyweight 158.0 kg, Height 196 cm, Birth Sex Male, BMI 41.1. **Weight Configuration:** Bar Weight 20 kg, Barbell Increment 2.5 kg, Dumbbell Increment 2.5 kg (more rows cut off). The site's alt text: "equipment, increments, constraints". | Rows to edit | Plate maths, load snapping | BMI shown without context; the injuries and equipment rows are not visible | [O] | [S2] [S6] |

**Missing from the screenshots:** welcome screens, the equipment, units and injuries inputs, choosing days per week, any notification prompt, the rest timer, the swap flow, what happens after tapping **Pain**, the 1.1.3 block and re-test screens, the return-ramp UI, and Settings → About.

### 2.3 Onboarding flow diagram

```mermaid
flowchart TD
  P0["App Store: pay 5.99 USD once, no trial"] --> I1["Install and first launch"]
  I1 --> N1["No account, no sign-up, no paywall"]
  N1 --> O1["Equipment available"]
  O1 --> O2["Units: kg or lb"]
  O2 --> O3["Any injuries"]
  O3 --> U1["Unknown: body metrics, days per week, plate setup"]
  U1 --> E1["Engine filters exercises by kit and injuries"]
  E1 --> E2["Builds A/B/C rotation: 2, 3 or 4 days"]
  E2 --> T1["Today: Day card, Primary, Secondary, Accessories"]
  T1 --> W1["Start Workout"]
  W1 --> C1["New lifts in calibration: start light"]
  C1 --> S1["Log first set: Easy, Controlled, Hard or Pain"]
```
The order of O1 to O3 and the U1 step are inferred [I]; the inputs themselves are stated [O] ([S8] [S7]).

### 2.4 Onboarding patterns worth noting
- **Zero-account, zero-paywall start.** Paying before install removes both walls; the first in-app moment can be the workout itself ([O] [S1] [S8]). For PainLess, this sets the bar for how little must come before the first session.
- **Calibration replaces max testing.** New lifts start at a light suggested weight (the deadlift suggests the empty 20 kg bar) and earn their way up ([O] [S2] [S1]). This is the right instinct for returning or injured lifters, and it keeps 1RM questions out of onboarding ([I]).
- **Injury intake is thin and opaque.** One "any injuries" question filters exercises, but there's no severity, irritability, pain-scale or red-flag screen, and no disclaimer anywhere ([O] [S8]; [O] absence [S11]). A therapeutic app can't stop there ([I]).
- **Effort language is taught by the UI, not by a tutorial.** Prescriptions read "Hard (RPE 8)" and the buttons read "2 reps left", so the user learns RIR anchors from use ([O] [S2]). Whether any RPE tutorial exists is unknown.
- **No safety net if the phone is lost.** With no account or export, onboarding can't restore history except through an OS device backup ([O] [S8]).

## 3. Core workflows
### 3.1 Daily session loop
The app opens on **Today**: an optional deload banner, the day card (e.g. "Day B - Hinge Primary") and an ordered list of 3–4 exercises, each tagged Primary, Secondary or Accessory (some Optional), with sets × reps, a target effort ("Hard (RPE 8)") and a target load ([O] [S2]). Days rotate A/B/C across 2-, 3- or 4-day splits, and each day is named after its primary movement pattern ("Hinge Primary", "Press Primary") ([O] [S6] [S2]). In a set, the user sees the suggested load with the plate breakdown, can edit the weight, enters reps completed, and rates "How did that feel?" with one of four buttons; they can also pause, swap or skip ([O] [S2]). A rest timer runs between sets, keeps counting when the phone is locked, and "rest follows the block" (1.1.3) ([O] [S3]). The session ends on a recap of exercises, total volume, duration and per-exercise change "vs last session", with a volume verdict ("Good volume - stayed within limits") ([O] [S2]). Workouts can be resumed; 1.1.3 fixed "resuming workouts and lost sessions" ([O] [S3]).

```mermaid
flowchart TD
  A1["Open Today"] --> D1{"Deload banner shown?"}
  D1 -->|"Start Deload Week"| A2["Deload week, lighter loads"]
  D1 -->|"Not Now or none"| A3["Day card: Primary, Secondary, Accessories"]
  A2 --> A3
  A3 --> A4["Start Workout"]
  A4 --> A5["Set screen: suggested load, plate breakdown"]
  A5 --> A6["Edit weight, enter reps completed"]
  A6 --> A7{"How did that feel?"}
  A7 -->|"Easy, Controlled, Hard"| A8["Rest timer, next set"]
  A7 -->|"Pain"| A9["Stop: scope unknown"]
  A8 --> A5
  A9 --> A10["Next exercise or swap"]
  A8 --> A11["Workout Complete: volume vs limits"]
  A10 --> A11
  A11 --> A12["Next session prescription updated"]
```

### 3.2 Autoregulation loop
This is the closest thing to PainLess's core loop found in this research: **every set** is rated, and the rating changes the next load.

**The rating map (stated, not inferred).** The site says "Easy / Controlled / Hard / Pain maps to RPE 6 / 7 / 8 / stop" ([O] [S6]), and the set screen labels the buttons by reps in reserve ([O] [S2]):

| Button | On-screen caption | RPE | Reps in reserve | Stated effect on next load | Evidence | Source |
|---|---|---|---|---|---|---|
| Easy | "4+ reps left" | 6 | 4 or more | "load goes up when the bar moves well" | [O] | [S2] [S6] [S1] |
| Controlled | "3 reps left" | 7 | 3 | as above; which ratings count as "moves well" is not stated | [O] map; [I] threshold | [S2] [S6] [S1] |
| Hard | "2 reps left" | 8 | 2 | "holds when it doesn't" (move well); whether Hard at a Hard target holds or progresses is not stated | [O] map; [I] threshold | [S2] [S6] [S1] |
| Pain | warning icon, no caption | none: "stop" | — | "backs off the moment something hurts" | [O] | [S2] [S6] [S1] |
| Missed reps (reps completed below target) | "Reps completed" stepper | — | — | 1.1.3: "steps the load back down instead of stalling" | [O] | [S3] [S2] |
| User takes "a plate off" | weight stepper | — | — | 1.1.3: same step-down | [O] | [S3] |

**How the next load is set (mostly inferred).**
- **Target-relative logic** ([I]). Prescriptions carry a target effort per role (Primary "Hard (RPE 8)", Secondary "Easy (RPE 6)", Accessory "Controlled (RPE 7)") ([O] [S2]). The most likely rule is: rating at or under the target → up one increment; over the target → hold; Pain, missed reps or a removed plate → down. This rests on the listing's up/hold/back-off wording plus the 1.1.3 note; the developer doesn't publish the rule.
- **The scale has no RPE 9–10.** The top non-pain rating is RPE 8 (2 reps left) ([O] [S2]). For a primary already targeted at RPE 8, the only ways to signal "too heavy" are missed reps, removing a plate, or Pain ([I]). This makes the system conservative by design. That suits rehab, but it may also lead people to use "Pain" as "too hard".
- **Increment size.** Loads "snap to whatever you actually have on the rack", using the configured barbell, dumbbell and machine/cable increments (default 2.5 kg; the set screen shows "+/- 2.5kg (1.25kg plates)") ([O] [S1] [S8] [S2]). That one increment is the smallest possible step is observed; that each up or down step is exactly one increment is [I].
- **Estimation.** The engine keeps "e1RM rolling averages" and "per-role guide weights" ([O] [S6] [S7]). The 1.1.4 fix brought accessory loads that "had crept too high" back "in line with what your recent sets show you can lift" ([O] [S3]). So loads are recomputed from recent set history, not only nudged step by step ([I]).
- **Per-role tracks.** "Bench as a primary lift progresses on its own track. Bench as a secondary follows another" ([O] [S1]). Each exercise × role has its own guide weight ([O] [S7]).

**Systemic layer: deloads and blocks.**
- **Data-triggered deload.** Listing: "triggers a deload only when your data says you need one: accumulated fatigue, RPE drift, and weekly volume against per-pattern ceilings" ([O] [S1]). Support: it triggers "when accumulated fatigue, RPE drift, and weekly volume against per-pattern ceilings **all line up**" (a combined condition) ([O] [S8]). Site: "weekly hard-rep ceilings and RPE drift" ([O] [S6]). It's the user's choice: "tap 'Not Now' if you want to push through" ([O] [S8]). The ceilings, the drift threshold and the deload's size are unpublished.
- **Conflict: timer versus data.** The listing says "Most apps deload on a fixed timer"; yet the v1.0 banner reads "It's been 5 weeks since your last deload", and 1.1.3 added "5-week blocks cycling 8/10/12 reps, with a planned deload" ([O] [S1] [S2] [S3]). I read the current app (1.1.4) as having a **planned deload every 5-week block, plus** data-triggered recommendations. The listing's "only when your data says" line predates 1.1.3 ([I] from the version dates).
- **Blocks (1.1.3).** "5-week blocks cycling 8/10/12 reps"; "Deload week opens with an optional max re-test so loads track your real strength"; "rest follows the block" ([O] [S3]). It's unclear whether 8/10/12 changes block by block or week by week, and whether it applies to primaries or only accessories ([I] ambiguity).

```mermaid
flowchart LR
  R1["Set rating: Easy 6, Controlled 7, Hard 8, Pain stop"] --> T1{"Compare to role target"}
  M1["Reps completed below target"] --> DN["Step load down"]
  P1["User removed a plate"] --> DN
  T1 -->|"at or under target"| UP["Load up one increment"]
  T1 -->|"over target"| HD["Hold load"]
  R1 -->|"Pain"| DN
  UP --> G1["Per-role guide weight and e1RM rolling average"]
  HD --> G1
  DN --> G1
  G1 --> N1["Next session prescription"]
  R1 --> F1["Weekly hard reps vs per-pattern ceiling, RPE drift"]
  F1 --> DL{"Deload signals line up, or block week 5?"}
  DL -->|"yes"| B1["Banner: Start Deload Week or Not Now"]
  B1 --> RT["Deload week opens with optional max re-test"]
  RT --> N1
```
The decision rules (T1, UP/HD/DN as single increments) are [I]; the inputs, the rating map, the step-down triggers and the deload inputs are [O] ([S1] [S3] [S6] [S8]).

### 3.3 Pain flare / regression handling
**What is stated.** Pain is a per-set rating ("Log each set as Easy, Controlled, Hard or Pain") ([O] [S1]). It maps to "stop", not to an RPE ([O] [S6]), and the listing promises load "backs off the moment something hurts" ([O] [S1]). Injuries entered at onboarding are stored in the profile and filter which exercises are picked ("equipment / injury filtering") ([O] [S7] [S6] [S8]). Users can make a "pattern-preserving substitution" ("Bar in use? Pulled a hamstring? Swap an exercise without breaking the week's volume balance"), and the set screen has a swap control ([O] [S1] [S2]). New **or reintroduced** lifts re-enter calibration and start light ([O] [S1] [S8]).

**What "backs off" means, piece by piece:**

| Question | Answer | Evidence | Source |
|---|---|---|---|
| How much? | Unknown. The smallest step is one configured increment (2.5 kg by default). The 1.1.3 step-down for missed reps suggests a one-step reduction. A larger cut, or a re-calibration back to a light start, is also possible. | [O] increment; [I] size | [S8] [S3] |
| For which lift? | Probably only the exercise × role track that was rated Pain, because guide weights are stored per role. Nothing says pain on "Bench (primary)" carries over to "Bench (secondary)", other bench variants, or the whole horizontal-press pattern. | [O] per-role storage; [I] scope | [S1] [S7] |
| For how long? | Unknown. There is no stated hold period, symptom check-in or pain-free count before load climbs again. | [O] absence | [S1] [S6] [S8] |
| Does "stop" end the set, the exercise or the session? | Unknown. The screenshots stop before any Pain tap. | [O] absence | [S2] |
| Does Pain change exercise selection? | Not automatically, as far as the sources say. Selection changes through (a) declared injuries filtering the pool and (b) a user-started swap. There's no evidence that a Pain tap prompts a swap or writes an injury entry. | [O] mechanisms; [I] no auto-link | [S8] [S1] [S2] |
| Does Pain change range of motion, tempo or variant? | No ROM or tempo regressions are mentioned anywhere. Swaps keep the same pattern. | [O] absence | [S1] [S6] |
| Does Pain feed the deload? | Pain isn't among the stated inputs (fatigue, RPE drift, hard-rep or volume ceilings). Because Pain maps to "stop" rather than an RPE, it probably doesn't add to RPE drift either. Pain handling looks **local to the lift**, not systemic. | [O] inputs; [I] interaction | [S1] [S6] [S8] |
| Return after a break? | 1.1.3: "Gentle return ramp after a break". The break length that triggers it, the size of the reduction and the slope are all unpublished. | [O] existence; unknown parameters | [S3] |
| Reintroducing a lift dropped for pain? | "New or reintroduced lifts start light, hold for two clean exposures, then promote into the main programme"; support adds "two clean exposures at moderate effort". Read together, a lift swapped out and later brought back restarts light ([I]). "Clean" is undefined; most likely all reps done, rated Easy or Controlled, and no Pain ([I]). | [O] rule; [I] definition | [S1] [S8] |

**Findings for PainLess.** Repsense treats pain as **binary, per set, and local to the lift**. There's no intensity (0–10), location, character, during-versus-after timing, or 24-hour response. There's no clinician escalation or "see someone if" copy. The rating is also exclusive: a set can't be both "Controlled" and "a bit painful" ([O] [S2]; [I]). Its pain response acts on load (and on the user's choice to swap), never on range, tempo or variant ([O] absence [S1]).

```mermaid
flowchart TD
  S1["Set logged"] --> D1{"Rating"}
  D1 -->|"Easy, Controlled, Hard"| N1["Normal progression rules"]
  D1 -->|"Pain"| P1["Stop, per site: set, exercise or session unknown"]
  P1 --> P2["Next load for this exercise and role backs off: size unknown"]
  P2 --> D2{"User swaps exercise?"}
  D2 -->|"yes"| W1["Same-pattern substitute, weekly volume kept"]
  D2 -->|"no"| P3["Same lift next time at lower load"]
  W1 --> D3{"Original lift reintroduced later?"}
  D3 -->|"yes"| C1["Calibration: start light, hold two clean exposures"]
  C1 --> C2["Promote to main programme"]
  P3 --> X1["Unknown: hold period, re-progression gate"]
  Q1["Declared injuries in profile"] --> F1["Exercise pool filtered"]
  F1 --> W1
```
Edges from P1 onward combine stated rules [O] with inferred sequencing [I] ([S1] [S6] [S7] [S8]).

### 3.4 Program completion & progression
There's no finish line. The programme is a continuous A/B/C rotation organised by movement pattern (squat, hinge, horizontal press, vertical press, pull), and "Volume is balanced across patterns automatically" ([O] [S1] [S6]). Since 1.1.3 it runs in **5-week blocks** with a planned deload; the deload week "opens with an optional max re-test so loads track your real strength" ([O] [S3]). Lifts move through a **calibration state machine**: lifts "start light, hold for two clean exposures, then promote into the main programme" (listing); support adds that the app "promotes them into the main programme with realistic loads" ([O] [S1] [S6] [S8]). After that they progress through the effort loop in §3.2. Progress is shown as current load, delta and sparkline per exercise ([O] [S2]). No programme catalogue, goals, test dates or completion screens were found ([O] absence [S1] [S6]).

```mermaid
flowchart LR
  N1["New or reintroduced lift"] --> C1["Calibrating: light start load"]
  C1 --> D1{"Clean exposure at moderate effort?"}
  D1 -->|"no"| C1
  D1 -->|"yes, count 1"| C2["Hold load"]
  C2 --> D2{"Second clean exposure?"}
  D2 -->|"no"| C2
  D2 -->|"yes"| PR["Promoted: realistic working load"]
  PR --> B1["Block weeks: 8, 10, 12 rep cycling"]
  B1 --> DL["Planned deload week"]
  DL --> MT{"Optional max re-test?"}
  MT -->|"yes"| E1["e1RM updated"]
  MT -->|"no"| B2["Next block"]
  E1 --> B2
  B2 --> B1
```
What resets a "clean exposure" count, and the step from "light" to "realistic", are [I] ([S1] [S8]).

### 3.5 Re-engagement & retention mechanics
These are nearly absent, and that's a finding in itself. With no account, email or server, Repsense can't send reminders, win-back emails or remote notifications ([O] [S7]). No streaks, badges, social features or leaderboards (if you want "social leaderboards, Repsense isn't built for you") ([O] [S1] [S7]). The only in-product answer to lapsing is the **"Gentle return ramp after a break"** ([O] [S3]). The other pulls are the session recap and the progress sparklines ([O] [S2]). Local reminders aren't mentioned ([O] absence [S1] [S3]).

## 4. Work-backwards PRD
### 4.1 Users & jobs to be done
- **Intermediate barbell lifter past linear progression:** "Tell me what to lift next without a spreadsheet, and adjust when the bar moves badly" ([O] [S1]).
- **Coach:** "Give me a digital backup of the decisions I already make in my head" ([O] [S1]); possibly bulk licences ([O] [S8]).
- **Returning lifter:** "Ramp me back up without re-injuring myself" ([O] [S1]). This is the overlap with PainLess.
- **Privacy-first lifter:** "Keep my training history on my device; no account" ([O] [S1] [S7]).
- **Explicitly not served:** bodybuilders, machine circuit users, people looking for a social or competitive app ([O] [S1]). Despite this, the screenshots are full of machine lifts (Leg Extension as a Primary, Chest Press Machine, Shoulder Press Machine, Leg Press, Hack Squat) and Settings has a machine/cable increment ([O] [S2] [S8]).

### 4.2 Feature inventory (by tier)

| Area | Feature | Free / Paid / Clinical tier | Evidence | Source |
|---|---|---|---|---|
| Access | Whole app, one-off purchase ($5.99 US, AU$9.99, €6.99); Family Sharing | Paid (one-time) | [O] | [S1] [S5] [S13] |
| Programming | A/B/C session rotation across 2-, 3-, 4-day splits; days named by primary pattern | Paid (one-time) | [O] | [S6] [S2] |
| Programming | Movement-pattern model (squat, hinge, horizontal press, vertical press, pull) with automatic volume balancing | Paid (one-time) | [O] | [S1] |
| Programming | Roles per slot: Primary, Secondary, Accessory, Optional | Paid (one-time) | [O] | [S2] |
| Programming | 5-week blocks cycling 8/10/12 reps; planned deload; optional max re-test (1.1.3) | Paid (one-time) | [O] | [S3] |
| Autoregulation | Per-set Easy/Controlled/Hard/Pain → RPE 6/7/8/stop; up, hold or back-off load; step-down on missed reps or a removed plate (1.1.3) | Paid (one-time) | [O] | [S1] [S6] [S2] [S3] |
| Autoregulation | Per-role weight tracks; e1RM rolling averages; calibration of new or reintroduced lifts (two clean exposures) | Paid (one-time) | [O] | [S1] [S6] [S8] |
| Autoregulation | Deload detection (fatigue, RPE drift, per-pattern volume or hard-rep ceilings) with an opt-in banner; gentle return ramp after a break (1.1.3) | Paid (one-time) | [O] | [S1] [S6] [S8] [S2] [S3] |
| Safety-adjacent | Injury profile filtering exercise selection; pattern-preserving substitution ("Pulled a hamstring?") | Paid (one-time) | [O] | [S6] [S7] [S8] [S1] [S2] |
| Logging | Weight stepper, "tap to edit", reps-completed stepper, skip, pause, resume; rest timer that keeps counting when locked, with block-dependent rest (1.1.3) | Paid (one-time) | [O] | [S2] [S3] |
| Equipment | Plate maths: bar weight, per-equipment increments, kg/lb, micro-plates | Paid (one-time) | [O] | [S1] [S2] [S8] |
| Insight | Session recap (volume, duration, per-exercise delta, volume verdict); Progress (bodyweight, per-lift load, delta, sparkline) | Paid (one-time) | [O] | [S2] |
| Profile | Bodyweight, height, birth sex, computed BMI | Paid (one-time) | [O] | [S2] [S7] |
| Data | On-device SQLite only; no export; OS device backup | Paid (one-time) | [O] | [S7] [S8] |
| Clinical | None: no clinician, no PT content, no outcome measures | — | [O] absence | [S1] [S6] [S10] |

### 4.3 Information architecture

```mermaid
flowchart LR
  H1["Today: home"] --> H2["Deload banner: Start Deload Week, Not Now"]
  H1 --> H3["Day card and exercise list"]
  H3 --> W1["Start Workout"]
  W1 --> W2["Set screen: pause, swap, skip"]
  W2 --> W3["Weight stepper, plate breakdown, suggested load"]
  W2 --> W4["Reps completed, How did that feel"]
  W4 --> W5["Rest timer"]
  W5 --> W2
  W4 --> W6["Workout Complete recap"]
  H1 --> P1["History icon: Progress"]
  P1 --> P2["Bodyweight"]
  P1 --> P3["Lift Progress list with sparklines"]
  H1 --> S1["Gear icon: Settings"]
  S1 --> S2["Body Metrics: bodyweight, height, birth sex, BMI"]
  S1 --> S3["Weight Configuration: bar, barbell, dumbbell, machine or cable"]
  S1 --> S4["Equipment and injuries: location inferred"]
  S1 --> S5["About: app version"]
```
There's no tab bar: Today is the root, with two header icons ([O] [S2]). "Settings → About" and "Settings → Weight Configuration" are named in support ([O] [S8]). Where equipment and injuries are edited is [I].

### 4.4 Inferred data model

```mermaid
erDiagram
  DEVICE_PROFILE ||--o{ EQUIPMENT_ITEM : "owns"
  DEVICE_PROFILE ||--o{ INJURY : "declares"
  DEVICE_PROFILE ||--o{ BODYWEIGHT_ENTRY : "records"
  INJURY }o--o{ EXERCISE : "filters"
  SESSION_TEMPLATE ||--o{ TEMPLATE_SLOT : "lists"
  EXERCISE ||--o{ TEMPLATE_SLOT : "fills"
  BLOCK ||--o{ WORKOUT_SESSION : "contains"
  SESSION_TEMPLATE ||--o{ WORKOUT_SESSION : "instantiates"
  WORKOUT_SESSION ||--o{ SET_LOG : "records"
  EXERCISE ||--o{ ROLE_TRACK : "tracked as"
  ROLE_TRACK ||--o{ SET_LOG : "updated by"
  BLOCK ||--o| DELOAD_EVENT : "may trigger"
  DEVICE_PROFILE {
    string profile_id PK
    string units
    float bar_weight
    float barbell_increment
    float dumbbell_increment
    float machine_increment
    int days_per_week
    float height_cm
    string birth_sex
  }
  EQUIPMENT_ITEM {
    string equipment_id PK
    string profile_id FK
    string equipment_type
    bool available
  }
  INJURY {
    string injury_id PK
    string profile_id FK
    string body_area
    string status
  }
  BODYWEIGHT_ENTRY {
    string entry_id PK
    string profile_id FK
    date logged_on
    float weight_kg
  }
  EXERCISE {
    string exercise_id PK
    string name
    string pattern
    string equipment_type
  }
  SESSION_TEMPLATE {
    string template_id PK
    string day_label
    string primary_pattern
  }
  TEMPLATE_SLOT {
    string slot_id PK
    string template_id FK
    string exercise_id FK
    string role
    int sets
    int reps
    string target_effort
    bool optional
  }
  BLOCK {
    string block_id PK
    int rep_target
    int week_index
    bool is_deload
  }
  WORKOUT_SESSION {
    string session_id PK
    string template_id FK
    string block_id FK
    datetime started_at
    int duration_min
    float volume_kg
    string status
  }
  SET_LOG {
    string set_id PK
    string session_id FK
    string exercise_id FK
    string role
    float load_kg
    int reps_target
    int reps_done
    string effort_rating
    float rpe
    bool skipped
  }
  ROLE_TRACK {
    string track_id PK
    string exercise_id FK
    string role
    float guide_weight
    float e1rm_avg
    string calibration_state
    int clean_exposures
  }
  DELOAD_EVENT {
    string deload_id PK
    string block_id FK
    date recommended_on
    string trigger
    string user_choice
  }
```
- **One local profile, no user table.** Everything sits in "a single SQLite file (`repsense.db`)" holding "Workout sessions, set logs, effort ratings, and progression history", "Bodyweight entries", "Profile settings: available equipment, plate increments, units (kg / lb), injuries", and "Exercise calibration state and per-role guide weights" ([O] [S7]). There is no user or account entity, because there are no accounts ([O] [S7]).
- **ROLE_TRACK is the heart of it.** The policy names "per-role guide weights" and "calibration state" ([O] [S7]); e1RM rolling averages are on the feature list ([O] [S6]). Putting them on one exercise × role entity is [I].
- **SET_LOG.effort_rating holds Pain as a value, not a separate field** ([I]): the UI offers four exclusive buttons ([O] [S2]), and Pain maps to "stop" with no RPE ([O] [S6]). So no pain intensity or location is stored.
- **INJURY is a profile list, not an episode.** It's stored under profile settings ([O] [S7]) and used for filtering ([O] [S6]). Fields such as body area or status are [I]; nothing suggests dates, severity or links to Pain sets.
- **BLOCK and DELOAD_EVENT** follow from 1.1.3's blocks and the opt-in deload banner ([O] [S3] [S2]). Their fields are [I].
- **No server, so no subscription.** With "no licence checks" a one-off price is the natural model; the same design rules out cross-device sync, clinician sharing and product analytics ([O] [S7]; [I]).

### 4.5 Autoregulation / personalization logic

| Level | Inputs | Rule (known vs inferred) | Output | Evidence | Source |
|---|---|---|---|---|---|
| Programme build | Equipment, units, injuries; days (2/3/4) | Known: engine "picks exercises that fit your kit"; "equipment / injury filtering"; A/B/C rotation; "Volume is balanced across patterns automatically". Inferred: injuries remove or deprioritise exercises loading the affected area. | Exercise per pattern slot, role, sets × reps, target effort | [O] rules; [I] injury logic | [S8] [S6] [S1] |
| New or reintroduced lift | First exposures | Known: "start light, hold for two clean exposures, then promote"; "two clean exposures at moderate effort"; start = "Suggested: 20.0kg Starting weight (adjust as needed)" for a primary deadlift. Inferred: "clean" = all reps done and rated Easy or Controlled with no Pain; a non-clean exposure resets or extends calibration. | Light, held load, then a realistic working load | [O] rule, screen; [I] definition | [S1] [S8] [S2] |
| Per set | Rating: Easy (4+ RIR), Controlled (3), Hard (2), Pain | Known: "maps to RPE 6 / 7 / 8 / stop". Known: load "goes up when the bar moves well, holds when it doesn't, and backs off the moment something hurts". Inferred: compared against the role's target effort. | Next-session load per exercise × role | [O] map, claim; [I] comparison | [S6] [S1] [S2] |
| Per set | Reps completed vs prescribed; user lowering the weight | Known (1.1.3): "Missed reps or taking a plate off now steps the load back down instead of stalling". Inferred: one increment. | Lower next load | [O]; [I] size | [S3] |
| Load sizing | Configured increments, bar weight, plates | Known: increments "snap to whatever you actually have on the rack"; per-equipment increments; e1RM rolling averages; 1.1.4 realigned crept-up accessory loads to "what your recent sets show you can lift". | Plate-valid load, recomputed from recent sets | [O] | [S1] [S8] [S6] [S3] |
| Role separation | Exercise × role | Known: primary and secondary uses of one lift "progress independently". | Separate guide weights | [O] | [S1] [S6] |
| Weekly / systemic | Accumulated fatigue, RPE drift, weekly hard reps or volume vs per-pattern ceilings | Known: deload recommended when these "all line up"; the user may decline. Unknown: ceilings, drift threshold, deload size. Not stated as an input: Pain. | Deload banner, deload week | [O] | [S1] [S6] [S8] [S2] |
| Block | Block position (5-week blocks, 8/10/12 reps) | Known (1.1.3): planned deload; deload opens with an optional max re-test; rest follows the block. The v1.0 banner copy cites "5 weeks since your last deload". | Planned deload; re-anchored loads | [O] | [S3] [S2] |
| After a break | Time since the last session | Known (1.1.3): "Gentle return ramp after a break". Unknown: break threshold, ramp size, duration. | Reduced loads ramping back | [O] existence | [S3] |
| Substitution | User swap; reason (e.g. "Pulled a hamstring") | Known: swap keeps "the week's volume balance" within the pattern. Inferred: user-initiated only. | Same-pattern exercise | [O]; [I] trigger | [S1] [S2] |

Quote to note: "it watches how hard each set felt, tracks fatigue across the week, and prescribes the next workout for you" ([O] [S1]).

### 4.6 Monetization & paywall
- **Model:** one-off paid app. US $5.99 ([O] [S1]), AU $9.99 ([O] [S5] [S6]), France €6.99 ([R] [S13]). No IAP, subscription or trial ([O] [S1]). Family Sharing covers up to six people ([O] [S1]).
- **Label philosophy:** "One-off, not monthly. We'd rather charge once than send you a renewal email every year" ([O] [S10]); "No subscriptions, no dashboards, no nags" ([O] [S9]).
- **Other channels:** the label's privacy page describes direct licence sales for some apps ("email address, license key, timestamp") ([O] [S12]); Repsense support mentions "bulk-licence enquiries" ([O] [S8]). No Repsense direct-sale price was found.
- **Refunds:** through the store; Australian Consumer Law guarantees apply ([O] [S11]).
- **Implication:** revenue is tiny per user and not recurring, so there's no budget for clinicians, content or marketing. Expect a slow, utility-style product cadence (three public versions in about six months) ([I] from [S3] [S10]).

### 4.7 Integrations
None. "Repsense does not integrate with any third-party services. There are no fitness-platform integrations, no social sharing, no leaderboards, no remote sync" ([O] [S7]). So there's no Apple Health read or write, no Watch app ([O] [S1]), no export ("There is no in-app export today") ([O] [S8]), and no network requests at runtime ([O] [S7]). The only path off the device is the OS's iCloud or Google device backup ([O] [S7] [S8]).

### 4.8 Safety, clinical & compliance
- **Disclaimers:** none found on the listing, support, app privacy, site privacy or terms pages. The terms cap liability at the price paid and exclude consequential loss ([O] absence; [O] [S1] [S8] [S7] [S12] [S11]).
- **Red-flag screening:** none documented; onboarding asks only for "any injuries" ([O] [S8]).
- **Clinician involvement:** none. The publisher is "two Australian developers" with no clinical adviser named ([O] [S10]).
- **Safety-relevant rules that exist:** Pain → "stop" and back-off ([O] [S6] [S1]); conservative effort ceiling (no rating above RPE 8) ([O] [S2]); calibration for new or reintroduced lifts ([O] [S1]); return ramp ([O] [S3]); injury filtering ([O] [S6]).
- **Injury-adjacent marketing without medical framing:** "ramp back up without re-injuring themselves", "Pulled a hamstring? Swap an exercise" ([O] [S1]). These claims sit close to rehab with no outcome evidence and no caveat ([I]).
- **Privacy and compliance:** App Store label "Data Not Collected" ([O] [S1]); no PII, analytics or crash SDKs ([O] [S7]); the label's Privacy Act 1988 and GDPR rights statement covers only what it holds: emails and direct-licence records ([O] [S12]). HIPAA and FDA don't apply ([I]: no data collected, no medical claims). Age 4+ on the store vs "adult and adolescent lifters" in the policy ([O] [S1] [S7]).
- **Outcomes evidence:** none published ([O] absence [S1] [S6]).

### 4.9 Metrics they likely optimize
All [I]: they have no in-app analytics, so they can see only store-level data ("aggregate sales data and anonymous crash records") ([O] [S12]).
- **North star:** paid downloads (units × price), because one-off revenue is the only revenue.
- **Inputs:** App Store product page conversion (screenshots and copy carry the whole pitch); ratings count (currently zero, which suppresses conversion); refund rate; crash rate from platform reports; support email volume ("We read every message") ([O] [S8]).
- **Quality proxy they act on:** whether suggested loads "feel right". The 1.1.4 fix for creeping accessory loads suggests feedback arrived by email ([O] [S3]; [I]).

## 5. Strengths, weaknesses, openings for PainLess

**Strengths**
- **Pain is in the core logging UI**, on every set, with a clear rule ("stop") and a promised load back-off. No other app found in this research does this ([O] [S2] [S6] [S1]).
- **RIR-anchored buttons** ("4+ / 3 / 2 reps left") make RPE usable for non-experts, and the scale tops out at RPE 8, which is conservative by design ([O] [S2]).
- **Calibration for new or reintroduced lifts** (start light, two clean exposures, then promote) avoids max testing ([O] [S1] [S8]).
- **Systemic fatigue management** by movement pattern (volume and hard-rep ceilings, RPE drift), plus a planned deload per block and a return ramp after breaks ([O] [S1] [S6] [S3]).
- **Practical kit handling:** plate maths, per-equipment increments, micro-plates ([O] [S1] [S8]).
- **Trust story:** no account, no data collected, one-off $5.99 price ([O] [S1] [S7]).

**Weaknesses** (no user reviews exist, so these rest on observed limits and the developer's own release notes)
- **Pain is binary and exclusive:** no intensity, location, timing or 24-hour response; it replaces the effort rating ([O] [S2]; [I]).
- **Pain response is load-only and local:** no automatic regression of range, tempo or variant, no automatic swap, and no link to deloads ([O] absence [S1] [S6] [S8]).
- **The rules are opaque:** no published step sizes, ceilings, hold periods or ramp parameters, and the deload copy contradicts itself (data-only claim vs "5 weeks since your last deload" vs a planned block deload) ([O] [S1] [S2] [S3]).
- **Progression bugs:** loads "crept too high" on accessories until 1.1.4; missed reps "stalled" instead of stepping down until 1.1.3; "lost sessions" were fixed in 1.1.3 ([O] [S3]).
- **No export, sync or sharing:** a clinician or coach can't see the data, and a lost phone without a backup loses the history ([O] [S8] [S7]).
- **No safety layer:** no screening, disclaimers or escalation, despite marketing to people returning from injury ([O] absence [S11] [S1]).
- **Tiny footprint:** zero displayed ratings, no press, iOS only (Android advertised but not found), English only ([O] [S4] [S14] [S1]).

**Openings for PainLess**
1. **Separate pain from effort.** Log effort (RIR buttons, copying Repsense's captions) **and** pain (0–10 plus location) on the same set, so "Controlled, 3/10 knee" means something different from "stop".
2. **Grade the response to pain instead of "stop".** Use explicit thresholds (e.g. acceptable, caution, stop) with a 24-hour follow-up, and show the user the rule that fired and the next dose.
3. **Regress more than load.** On pain, offer or apply ROM, tempo, isometric or variant regressions before cutting load, and keep the pattern (Repsense's swap is the right base, but it is manual).
4. **Make pain cross-cutting.** Carry pain signals across roles and variants of the same pattern, and let repeated pain open a flare or deload week; Repsense keeps pain local to one exercise × role track.
5. **Reuse calibration as a reintroduction protocol.** "Start light, hold for two clean exposures, promote" is a ready-made graded-exposure gate. Define "clean" by pain response (e.g. no rise at 24 h), not only by effort.
6. **Publish the ramps.** Make the return-after-break and post-flare ramps visible (how much lighter, for how many sessions), where Repsense says only "gentle".
7. **Add the safety layer Repsense lacks:** red-flag screening, clear non-medical framing, and "see a clinician if" prompts after repeated Pain ratings.
8. **Earn trust for health data.** Repsense sells "no account, data stays on device". PainLess stores pain data, so it should let people start before creating an account where possible, state its data use plainly, and offer the export Repsense lacks (e.g. a clinician-ready pain-and-load report).
9. **Avoid self-contradiction in rule copy.** Keep listing, help and in-app explanations consistent and versioned. Repsense's deload claim drifted after 1.1.3.

## 6. Gaps & unknowns
- **No onboarding screenshots.** All 12 listing images (7 iPhone, 5 iPad) show post-onboarding screens, dated "Mon, May 25" (v1.0). Onboarding order, wording, input types, step count, time to complete, notification-prompt placement and where days per week is set are all **Unknown**.
- **Unknown rule parameters:** every "Unknown" in the §3.3 table (Pain step size, scope of "stop", hold period, cross-role carry-over, links to swaps and deloads), plus the up/hold thresholds against the target effort, the deload ceilings, drift threshold and size, the definition of a "clean exposure" and the jump from "light" to "realistic", and whether 8/10/12 cycles by block or by week (and whether it applies to primaries).
- **No screenshots after 1.1.3.** The listing images predate the block programme, max re-test and return ramp, so none of those UIs is seen.
- **Reviews:** zero ratings on the US, AU and UK storefronts; no written reviews, Reddit threads, press or blog posts found by WebSearch. Section 5's weaknesses therefore rest on observation and release notes, not [R] user voice.
- **Version history gap:** only 1.0.0 (2026-05-27), 1.1.3 (2026-10-14) and 1.1.4 (2026-10-22) are listed, and 1.0.0 has no notes. Whatever changed between 1.0.0 and 1.1.3 is undocumented.
- **Android:** the developer site advertises Android 12+, but no Google Play listing was found (Play search and three package-ID guesses returned nothing). Treated as not live.
- **Hosts:** none were blocked. `iphoneaddict.fr` (KultureGeek) is not on the allowed list, so it was read only through WebSearch summaries (price €6.99); its version and date fields weren't verified.
- **Name collision:** "Repsense" is also a Vilnius-based sales and influencer-analytics vendor (repsense.io on G2, Capterra and GetApp). This clutters search results and may explain why no coverage was found.
- **Scale:** no install or revenue data exists; the developer itself has only store aggregates.
- **No hands-on use:** per the brief, nothing was bought or installed.

## Sources
- [S1] App Store (US): Repsense, listing description, price, compatibility, privacy label, seller, copyright, Family Sharing: https://apps.apple.com/us/app/id6771250351 (accessed 2026-12-11; official)
- [S2] App Store (US): Repsense screenshots, 7 iPhone (01-today, 02-set-logging, 03-deload, 04-suggestion, 05-history, 06-summary, 07-settings) and 5 iPad (01-today, 02-set-logging, 03-deload, 04-history, 05-summary), served from is1-ssl.mzstatic.com and linked from the listing; also mirrored as alt-texted images on the developer page: https://apps.apple.com/us/app/id6771250351 (accessed 2026-12-11; official)
- [S3] App Store (US): Repsense Version History (1.0.0 2026-05-27; 1.1.3 2026-10-14; 1.1.4 2026-10-22): https://apps.apple.com/us/app/id6771250351 (accessed 2026-12-11; official)
- [S4] App Store: Repsense Ratings & Reviews pages (US, AU, UK), all "hasn't received enough ratings or reviews": https://apps.apple.com/us/app/id6771250351?see-all=reviews , https://apps.apple.com/au/app/id6771250351?see-all=reviews , https://apps.apple.com/gb/app/id6771250351?see-all=reviews (accessed 2026-12-11; official)
- [S5] App Store (Australia): Repsense listing, $9.99: https://apps.apple.com/au/app/id6771250351 (accessed 2026-12-11; official)
- [S6] BoringApps.net: Repsense product page (features, RPE map, pricing, system requirements, release date): https://boringapps.net/apps/repsense (accessed 2026-12-11; official)
- [S7] BoringApps.net: Repsense Privacy Policy (last updated 2026-05-25): https://boringapps.net/apps/repsense/privacy (accessed 2026-12-11; official)
- [S8] BoringApps.net: Repsense Support (common questions on onboarding, deloads, calibration, backups, increments): https://boringapps.net/apps/repsense/support (accessed 2026-12-11; official)
- [S9] BoringApps.net: home and app portfolio: https://boringapps.net/ (accessed 2026-12-11; official)
- [S10] BoringApps.net: About (two Australian developers, companies, "One-off, not monthly"): https://boringapps.net/about (accessed 2026-12-11; official)
- [S11] BoringApps.net: Terms of Service (last updated 2026-05-24): https://boringapps.net/terms (accessed 2026-12-11; official)
- [S12] BoringApps.net: site Privacy Policy (last updated 2026-05-24): https://boringapps.net/privacy (accessed 2026-12-11; official)
- [S13] KultureGeek / iPhoneAddict French App Store mirror: Repsense (€6.99), read via WebSearch: https://iphoneaddict.fr/apps/forme-sante/repsense-550.html (accessed 2026-12-11; third-party, via WebSearch)
- [S14] Google Play: search for "repsense" (no matching app) and package guesses such as net.boringapps.repsense (404): https://play.google.com/store/search?q=repsense&c=apps (accessed 2026-12-11; official store, absence)
- [S15] WebSearch results for Repsense reviews, Reddit, press and developer mentions (no independent coverage found; surfaced the unrelated repsense.io vendor): https://www.g2.com/sellers/repsense (accessed 2026-12-11; third-party, via WebSearch)
- [S16] BoringApps.net: site app-data bundle (Repsense record has an appStoreUrl but no playStoreUrl; CueUp, Huedoku and Pastel Pathways have Play links): https://boringapps.net/assets/apps-hgosaNK0.js (accessed 2026-12-11; official)
