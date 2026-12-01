# Hinge Health: competitor teardown
> As of 2026-12 · Researched by Claude for Painless · Overall confidence: Medium (business model, safety and app mechanics come from filings, Hinge's own user manual and support pages. The US enrollment questionnaire sits behind the employer gate on my.hingehealth.com, which we could not reach, so its screen order is reconstructed)

## 1. Snapshot

| Field | Detail | Evidence | Source |
|---|---|---|---|
| Company / HQ / Founded | Hinge Health, Inc. (NYSE: HNGE), 455 Market St, San Francisco. Co-founders Daniel Perez (CEO) and Gabriel Mecklenburg. Formed in 2012, first US client in 2016. Marketing materials say "since 2014". | [O] filing, [R] Sacra. Conflict: the 10-Q says "formed in 2012", while the site and analysts say 2014. We trust the filing for the entity date. | [S34][S39][S36] |
| Platforms | iOS/iPadOS 16.4+ (raised from 15.1 on 2026-08-01), Android 10+. 219 MB app, v1.222.0 (2026-11-21). English, Dutch, French, German, Spanish. Web is used only for eligibility and enrollment. | [O] | [S36][S10] |
| Sales channel | B2B2C only. Buyers are self-insured employers (the core segment), health plans (fully insured and Medicare Advantage) and federal plans, most contracted through 60+ partners (the 5 largest health plans and the top 3 PBMs). There is no direct-to-consumer purchase. | [O] | [S33][S34] |
| Target user | Adults 18+ (employees, spouses and adult dependents) with joint or muscle pain, pelvic floor symptoms, migraine (new in 2026), or fall risk (65+). Members can treat 16 body areas, up to 3 at once. | [O] | [S2][S33][S8][S32] |
| Pricing & trial | Members pay $0: "Your employer or health plan covers 100%." In-person HingeSelect care may carry cost-sharing on high-deductible plans. There is no trial and no individual purchase path. | [O]. Conflict: a few Trustpilot reviewers report surprise insurance charges [R]. | [S2][S36][S41] |
| Ratings & review count | App Store 4.9 from 180K ratings (#33 in Medical). Google Play 4.9 from 34.8K reviews, 500K+ downloads. Trustpilot 3.2–3.5 from 60–74 reviews. | [O] stores, [R] Trustpilot. Conflict: the site footnote says "188K+ combined" and the S-1 said "~80,000 combined" (Dec 2024). We trust the live store counts. | [S36][S37][S2][S35][S41] |
| Scale signals | FY2025 revenue $587.9M. Q3-2026 revenue $235.0M (+52% YoY). FY2026 guidance $856–860M (Aug 2026). 3,270 clients (Sep 2026). 782,890 members (Dec 2025, active in the last 12 months). ~25M contracted lives. Over 1.5M lifetime members by Dec 2025; the site claims "2M+ treated". Non-GAAP operating margin about 29%. Market cap was about $4.3B in May 2026 [R Sacra] and about $7.5–9.75B in Nov 2026 [R quote sites]. | [O] filings, [R] market cap | [S33][S34][S31][S1][S39][S43] |
| Regulatory status | Enso is an FDA 510(k)-cleared electrical nerve stimulator. Outside the US, the "Hinge Health Programme" app is a CE-marked medical device (UDI 00850045950132). We found no FDA clearance claimed for the US exercise app. HIPAA notice published. | [O]. "No FDA status for the app" is [I], based on the 10-K naming only Enso as a regulated device. | [S33][S8][S28][S1] |
| Positioning one-liner | "Personalized care for a life in motion": virtual and in-person PT, orthopedic care, Enso and a care team in one app, "covered by employers and health plans". Rivals named in the 10-K: Sword Health (acquired Kaia Health in Jan 2026; a ~$285M price is reported but unverified), Omada, Vori. | [O] positioning and rivals; [R] deal price | [S1][S33][S38] |

## 2. Onboarding teardown

### 2.1 Summary metrics

| Metric | Value | Evidence | Source |
|---|---|---|---|
| Total steps and how counted | About 25 steps on three surfaces: a web eligibility gate (4 steps), the web enrollment questionnaire (about 8), app first use (about 9) and prompts after the first session (about 4). We counted each distinct decision or input screen named in Hinge's materials. The exact US questionnaire page count is unknown. | [I], built from [O] fragments | [S6][S8][S9] |
| Time to complete | Questionnaire "about 10 minutes", plus app first use "5–10 minutes" (US) or "about 10 minutes" (manual), plus the first session "about 15 minutes". That totals roughly 25–35 minutes. | [O] parts, [I] total | [S7][S9][S8][S14] |
| Account creation position | Step 5, the first page of the questionnaire, right after the employer/plan match. Members sign up with email and password (at least 8 characters) or Google/Apple. Phone number is collected later and becomes the default app login. | [O] manual (global build). US position is [I]. | [S8][S6] |
| Paywall position + type | No member paywall. The gate is a hard coverage check (employer or plan search plus identity match). A non-covered user can only submit a "Can we share your name when we reach out to your employer?" form. | [O] | [S6][S7] |
| Permission prompts | **Camera:** when Motion Insights is first used, after a privacy tutorial. It is optional and can be toggled per session. **Notifications/SMS:** in the Action Plan after session 2 ("Remind me", push or SMS). **Calendar:** recurring reminders (v1.219, Oct 2026). **Bluetooth, plus location on Android:** when pairing Enso. **Apple Health / Google Fit:** we found no evidence of an integration. | [O]. OS prompt timing is [I]. The location prompt is [R] from a review that Hinge answered. | [S8][S15][S36][S37] |
| Safety / medical screening | The questionnaire checks "clinically appropriate" pain and coverage. Hinge "may determine you're not able to join if… you are restricted from or need physical support to exercise". Contraindications listed: fracture, joint instability, infection, cancer, cauda equina, surgery or trauma in the area within the last 3 months, under 18. Telehealth consent is required before PT video visits. In-session warnings say "stop immediately" if pain or loss of function occurs. | [O] | [S7][S8][S17][S37] |
| Time to first value | 64% of members were onboarded the same day as intake and 75% within a week (2024). The first session can start right after first use. The first "daily playlist" arrives the next day. | [O] | [S35][S8] |
| Personalization inputs collected | Name, DOB, phone, up to 3 pain areas, pain duration, severity, impact on daily activities and work, mood/wellbeing, focus activities (e.g. hiking, stairs), Easy/Moderate/Hard ratings on 3 test stretches, weekly goal (1–7). Server side: demographics, comorbidities and claims/EHR data. | [O] | [S8][S33][S35] |

### 2.2 Screen-by-screen

| # | Screen | Asks / shows | Input type | Data captured → what it drives | Friction / UX note | Evidence | Source |
|---|---|---|---|---|---|---|---|
| 1 | Outreach / landing | Employer email, mailer or HR campaign, or targeting triggered by claims/EHR (HingeConnect), leading to a "Check eligibility" CTA | Link tap | Attribution, which drives enrollment marketing | Acquisition is pushed by the payer. The user never shops for the product. | [O] | [S33][S1] |
| 2 | Employer / plan search | "Try searching for your employer or insurance plan." Placeholder: "Search for your employer/health plan" | Typeahead search | Client ID, which sets the covered benefit package | Fallback tip: "try… your parent organization or your spouse's employer" | [O] | [S6] |
| 2a | No match | "We couldn't find an exact match for…" leads to a form: full name (optional), email, company, "Can we share your name when we reach out to your employer?" (Yes/No) | Text + radio | Lead for B2B sales | A dead end for the member, recycled into employer demand | [O] | [S7][S6] |
| 3 | Identity match | "Match the details on your insurance card": legal first and last name, email, date of birth (MM/DD/YYYY), ZIP ("Please enter your ZIP code to help us find the correct match") | Form | Matched against the eligibility file | 5 fields before any value is shown | [O] | [S6] |
| 4 | Coverage confirmed | "Congratulations. Thanks to {clientName}, your Hinge Health program is completely covered." "Taking you to sign up" | Auto-advance | Session moves to enrollment | Strong reassurance that the program costs nothing, credited to the employer | [O] | [S6] |
| 5 | Create account | Email and password (min. 8 characters, 12–16 recommended), or Google/Apple | Form / SSO | Account | Hinge recommends a personal rather than work email | [O] global manual, [I] US | [S8] |
| 6 | Tell us about yourself | First and last name, DOB, mobile number (later used for SMS login and program messages) | Form | Identity, SMS channel | Repeats fields from screen 3 | [O] manual | [S8] |
| 7 | Focus areas | "What would you like to focus on? Select up to 3 areas" (Shoulder, Neck/Upper back, Lower back, Knee, Wrist, …) | Multi-select | Pathway(s), program type, primary area | Can be changed later in Settings | [O] S-1 artwork + manual | [S35][S8] |
| 8 | Pain profile | Where it hurts, how long, "how bad it feels", impact on daily activities and work, mood and wellbeing | Mixed (scales and choices; exact scales unknown) | Chronic (≥3 months) vs acute routing, risk profile, baseline for outcome reporting | The "10-minute questionnaire" mostly lives here | [O] content; screen split [I] | [S8][S7][S33] |
| 9 | Focus activities | Pick activities to improve (e.g. hiking, climbing stairs) | Choice | Mobility and strength goals in the plan; later 0–10 ability check-ins | Ties exercise to function, not just pain | [O] manual | [S8] |
| 10 | Clinical eligibility / safety | Confirms the pain is "clinically appropriate". May exclude users who "need physical support to exercise". Contraindications (fracture, instability, infection, cancer, cauda equina, recent surgery or trauma) | Yes/No or checklist (format unknown) | Enroll, route elsewhere, or decline | We could not see the exact red-flag wording for the US build | [O] criteria; UI [I] | [S7][S8][S18] |
| 11 | Consents | Age 18+, intended use, Terms, Privacy, consent to process health data | Checkboxes | Legal basis | Telehealth informed consent is collected separately before a PT video visit | [O] | [S8][S17] |
| 12 | Confirm eligibility / approval | May ask for an address if identity is not confirmed. "Once your account is approved, you can log into the app." Applications auto-save and are deleted after 2 weeks | Form / wait | Program assignment (chronic, acute, pelvic, prevention, fall) | Approval can introduce a wait, but 64% finish the same day | [O] | [S8][S7][S35] |
| 13 | Get the app | hinge.health/app link to the App Store or Play | Install | — | Device floor: iOS 16.4 and Android 10 lock out older phones | [O] | [S9][S10] |
| 14 | Intro + cookies | Intro video and "Get started". Cookie consent (global build) | Tap | Analytics consent | US cookie screen not confirmed | [O] manual | [S8] |
| 15 | Sign in | "Sign in with your mobile number" and a 6-digit SMS code. Alternatives: email/password, Google, Apple | Phone + OTP | Session (times out every 30 days) | Reviews describe "account hasn't been set up" loops | [O]; issue [R] | [S8][S37] |
| 16 | "Let's get started" | Explains what to expect and links the User Manual | Tap | — | — | [O] | [S8] |
| 17 | 3 guided stretches | Video, then reps, then rate each one "Easy", "Moderate" or "Hard". "If any of these exercises cause or worsen pain… stop" | Video + 3-button rating | Starting difficulty or level | This is the movement-based baseline, essentially a mini calibration. US pages call it "complete a few exercises so we can personalize" and an "app-guided assessment" | [O] | [S8][S9][S10][S5][S24] |
| 18 | Program tailored | Confirmation that the program is personalized | Tap | — | Payoff moment | [O] | [S8] |
| 19 | Weekly goal | A "recommended" number of sessions per week (choose 1–7), then "Let's do this" | Picker | Weekly goal, streak logic, reminder defaults | Hinge recommends at least 3 sessions/week of about 15 min | [O] | [S8][S2] |
| 20 | Home + first session | "Start" card. Motion Insights tutorial ("no human will watch you"), volume test, space setup, phone placement, camera | Tap, camera | ROM and rep data | Camera is optional and on by default only for the first few exercises | [O] | [S8][S9] |
| 21 | Session end | Progress toward the weekly goal, total sessions, streak, badge, summary, then "Need to adjust your next session?" with per-exercise "Too easy" or "Too hard" | Tap | Adjusts the next sessions; feedback "cannot be taken back" | Feedback is irreversible, a risky design for anxious users | [O] | [S8][S9] |
| 22 | Action Plan (after session 2) | "Days I will exercise", "When I will exercise" (anchor habit), "Remind me" via push or SMS, and time | Day chips, list, toggle | Reminder schedule; coach reviews it at 2 weeks, then every 4 weeks | Uses habit stacking. The source article dates from 2022. | [O] | [S15][S11] |
| 23 | Kit request | Members in the chronic program can request a free exercise kit after the first session (bands, phone stand, yoga mat) | In-app order | Shipping address | Physical reciprocity | [O] | [S2][S14] |
| 24 | Care team intro | Dedicated PT. Health coach for chronic members (a "real person, not a bot!"), who checks in at the end of week 1 | Messages, booking | Care team assignment | Some sources describe the coach program as an "opt-in" 6-week journey | [O] | [S2][S11][S19] |

### 2.3 Onboarding flow diagram

```mermaid
flowchart TD
  A1["Employer or plan outreach: email, mailer, HR, claims-triggered"] --> A2["hingehealth.com: Check eligibility"]
  A2 --> D1{"Employer or plan found?"}
  D1 -->|"no"| X1["Tell-your-employer form: email, company, share name?"]
  D1 -->|"yes"| A3["Identity match: legal name, email, DOB, ZIP"]
  A3 --> D2{"Coverage confirmed?"}
  D2 -->|"no"| X2["Search again or contact support"]
  D2 -->|"yes"| A4["Congratulations, covered by clientName: Taking you to sign up"]
  A4 --> B1["Create account: email and password, or Google or Apple"]
  B1 --> B2["About you: name, DOB, mobile"]
  B2 --> B3["Pain profile: up to 3 areas, duration, severity, function, mood"]
  B3 --> B4["Focus activities, e.g. hiking, stairs"]
  B4 --> D3{"Clinically appropriate and able to exercise unaided?"}
  D3 -->|"no"| X3["Not enrolled or advised to seek other care"]
  D3 -->|"yes"| B5["Consents, approval, program assigned"]
  B5 --> C1["Install app, sign in via SMS code"]
  C1 --> C2["Intro video, Let's get started"]
  C2 --> C3["3 guided stretches rated Easy, Moderate or Hard"]
  C3 --> C4["Program tailored, pick weekly goal 1-7"]
  C4 --> C5["Optional first session with Motion Insights tutorial and camera"]
  C5 --> C6["Session summary: Too easy or Too hard per exercise"]
  C6 --> C7["Day 2 onward: daily playlist, Action Plan after session 2, kit, coach and PT intro"]
```

### 2.4 Onboarding patterns worth noting
- **The payer pays, so the gate is coverage, not price.** Hinge spends 4 screens proving eligibility before showing any product, then rewards the user with "Thanks to {clientName}… completely covered" [O][S6]. Painless sells direct to consumers and cannot copy this. A free first session would play the same "no-risk" role.
- **Movement-based calibration.** Three stretches rated Easy/Moderate/Hard seed the program before session 1 [O][S8]. This is close to an autoregulation baseline, but coarse: three buttons with no load and no pain rating per movement.
- **Clinical gate up front.** Exclusion criteria (red flags, recent surgery, "need physical support to exercise") are applied before the app is installed [O][S7][S8]. For a therapeutic app this lowers legal and clinical risk, but it also turns away some users [I].
- **Two surfaces add friction.** Web questionnaire, then install, then SMS login, then about 10 more minutes in the app. Hinge reduces the drop-off with auto-save, a 2-week expiry and same-day completion (64%) [O][S8][S35].
- **Habit scaffolding comes after the first win.** The weekly goal is set right after calibration, and the Action Plan with reminders appears only after session 2 [O][S8][S15]. They ask for commitment once the user has had a first success.
- **Weak point: feedback that "cannot be taken back"** and thin per-exercise pain capture during onboarding [O][S8]. Painless can do better with undoable, pain-anchored ratings.

## 3. Core workflows

### 3.1 Daily session loop
A new "daily playlist" appears each midnight. It contains an exercise-therapy session (6–10 min of exercises, about 10–15 min in total) followed by a 2–4 minute education article (rated 1–5 stars) [O][S8][S11]. The playlist sometimes adds an **activity check-in** (ability rated 0–10 per focus activity), a **pain log** ("over the last 24 hours" per body area, on a scale from "None" to "Worst imaginable"), and **health questionnaires** (mood and work questions are optional) [O][S8]. At the end of a session the app shows progress toward the weekly goal, the weekly streak and any badges, then a summary that asks "Too easy / Too hard" per exercise. After that, an optional "Bonus Session" uses the feedback just given [O][S8]. Members can pause, skip, restart, view modifications (easier or harder) and, since v1.222, "reload or swap exercises right from your session" [O][S8][S36]. Members can also write an optional note to the coach "about how you're feeling" [O][S12].

```mermaid
flowchart LR
  P0["Midnight: new daily playlist"] --> P1["Exercise session 6-10 min, Motion Insights optional"]
  P1 --> P2["Rewards: weekly goal, streak, badges"]
  P2 --> P3["Summary: Too easy or Too hard per exercise"]
  P3 --> D1{"Check-in due?"}
  D1 -->|"yes"| P4["Activity 0-10, pain log None to Worst imaginable, mood and work surveys"]
  D1 -->|"no"| P5["Education article 2-4 min, rate 1-5"]
  P4 --> P5
  P5 --> P6["Bonus session card"]
  P6 --> P0
```

### 3.2 Autoregulation loop
Hinge autoregulates **exercise selection and difficulty**. It does not autoregulate **load**: the app prescribes reps and variants, not weights, RPE or RIR [I, based on S8 and S16]. Signals:
- Explicit "Too easy" or "Too hard" per exercise after each playlist session, which is "used to adjust the exercises in your next sessions" [O][S8].
- TrueMotion computer vision: 100+ landmarks, a rep counter (e.g. "0/5") and a range-of-motion ring that turns green at a target marker, plus real-time audio cues on "pace, alignment, and depth" [O][S8][S33].
- Pain scores logged periodically, and other member input [O][S33].
- PT review: care-team data lets PTs adjust "exercises that the member may not have been successful in completing or increasing difficulty for exercises that were too easy" [O][S35].

Hinge describes the engine as "proprietary AI… continuously learning" from 106M activity sessions and 39M outcome logs [O][S33]. Older support articles describe fixed progressions in "levels" (40 or 55 levels per pathway) and "streams" [O][S16]. Reviews disagree on how well this works. Some members say "they ask you how the workout was so they can adjust it" [R][S37]. Others report adjustments that don't stick, jumps to "level 16", and reps "hilariously too fast" after an update [R][S37][S45].

```mermaid
flowchart TD
  I1["Intake: areas, duration, severity, function, comorbidities"] --> E1["Engine assigns program, pathway, starting level"]
  I2["First use: 3 stretches rated Easy, Moderate, Hard"] --> E1
  E1 --> S1["Daily playlist session"]
  S1 --> M1["TrueMotion: reps, ROM vs target, form cues"]
  S1 --> F1["Too easy or Too hard per exercise, irrevocable"]
  S1 --> F2["In-session modify, skip, swap"]
  L1["Periodic pain log and activity 0-10"] --> E2["Engine plus PT oversight"]
  M1 --> E2
  F1 --> E2
  F2 --> E2
  E2 --> D1{"Dominant signal?"}
  D1 -->|"too easy or ROM met"| O1["Harder variant, more reps, next level"]
  D1 -->|"too hard or not completed"| O2["Easier variant or substitution"]
  D1 -->|"pain up or flare"| O3["Care-team escalation, see 3.3"]
  O1 --> S1
  O2 --> S1
```

### 3.3 Pain flare / regression handling
This is Hinge's strongest differentiator: a human-backed escalation path. Inside a session, the app tells the user to "stop immediately" if pain worsens or function is lost, to skip the exercise, and to mark it "Too hard" [O][S8]. Between sessions, members can "note [concerns] in the app and get support from your personal health coach" [O][S20], or message their PT or coach [O][S14]. Since Oct 2025, **Robin**, an AI care assistant, has "recognizing pain flare-ups" as its first task: it "instantly gathers more details, shares resources, and summarizes the situation for the member's physical therapist" [O][S25]. The PT then edits the care plan. Higher-risk members can be escalated to a video visit, get Enso added for drug-free relief, see an orthopedic specialist by video, or go to in-person HingeSelect care "in as little as 48 hours" [O][S3][S35]. Red flags (cauda equina signs, suspected fracture, infection, calf swelling, recent trauma) go to emergency or in-person care, because "Hinge Health does not provide emergency care" [O][S18]. Hinge's flare education teaches gentle movement, finding a "movement sweet spot", heat or ice, and Enso [O][S30]. One gap: we found no evidence that a high pain log **automatically** deloads the next session. The regression path relies on difficulty feedback and humans [I].

```mermaid
flowchart TD
  T1["Pain spikes during or between sessions"] --> D0{"Red flag? cauda equina, fracture, infection, calf swelling"}
  D0 -->|"yes"| R1["Emergency or in-person care, Hinge is not emergency care"]
  D0 -->|"no"| T2{"Where reported?"}
  T2 -->|"in session"| T3["Stop, skip, mark Too hard"]
  T2 -->|"AI chat"| T4["Robin: detects flare, follow-up questions, resources"]
  T2 -->|"message"| T5["Message coach or PT"]
  T3 --> T6["Next session adjusted"]
  T4 --> T7["Summary routed to member's PT"]
  T5 --> T7
  T7 --> D2{"PT judgment"}
  D2 -->|"modify"| T8["Regress or swap exercises in care plan"]
  D2 -->|"escalate"| T9["PT video visit, add Enso, ortho video consult"]
  T9 --> T10["HingeSelect in-person PT, imaging, injections, surgery support"]
```

### 3.4 Program completion & progression
Outcomes are framed at 12 weeks (e.g. "68% average pain reduction in 12 weeks") [O][S36], but a member's paid subscription runs 12 months [O][S33]. The acute program moves to chronic "if pain persists beyond 12 weeks", and members without suitable pain, or who have finished a program, go to a free Prevention program [O][S33]. At the final level, Hinge's own advice is to "start over at Level 1" and add "two to five repetitions" [O][S16]; a separate Hinge tips article suggests resistance with "small dumbbells, water bottles, or cans of soup" [O][S46]. Other options: do more than one playlist a day, pick levels at random, or "switch to another pathway" [O][S16]. This exposes a **low strength ceiling**. Hinge does not track or prescribe progressive load [I].

```mermaid
flowchart LR
  L1["Acute program"] -->|"pain beyond 12 weeks"| L2["Chronic program, levels 1 to 40 or 55"]
  L2 --> L3["Final level reached"]
  L3 --> L4["Restart at level 1 with plus 2-5 reps or bands, weights"]
  L3 --> L5["Switch pathway to new or adjacent area"]
  L3 --> L6["Prevention program, free to client"]
  L2 -->|"12-month subscription ends"| L7["Re-enroll when pain recurs"]
```

### 3.5 Re-engagement & retention mechanics
- **Goals and streaks:** a weekly goal (1–7 sessions, Monday to Sunday), a weekly-goal streak with a lightning-bolt icon, a "First Week Streak" (3 playlists in 7 days), and badges, including holiday and "secret" badges [O][S8][S12].
- **Reminders:** the Action Plan sends push or SMS reminders, which the coach reviews at 2 weeks and then every 4 weeks [O][S15]. "Smarter program reminders that pre-select days based on your weekly goals" (v1.202) and device-calendar reminders (v1.219) [O][S36].
- **Humans:** a coach checks in at the end of week 1, and "Discovery Week" asks the member to "book a call with your coach today". There is a 6-week coaching journey, and video visits with a PT or coach [O][S11][S13][S19].
- **Physical rewards:** a kit after qualifying sessions ("they send you free gifts", per reviews), promotions such as a Stanley cup, and referral rewards capped at $100 per member per year [O][S23][R][S37][S42].
- **Content and UX:** favorites on the home screen (v1.201), personalized progress insights (v1.210), and an activity calendar (v1.206) [O][S36]. "Groups" community guidelines exist (2020), but whether Groups is still live is unknown [O][S22].
- **Payer-side re-enrollment:** campaigns timed to New Year and open enrollment. Claims and EHR triggers (HingeConnect) reach members "when they are most likely to benefit". Members "cycle in and out of pain" over years [O][S33].

## 4. Work-backwards PRD

### 4.1 Users & jobs to be done
- **Member with chronic back, knee or neck pain:** "Reduce my pain without copays, commutes or surgery, in about 15 minutes, 3 times a week, and tell me I'm doing it right" [O][S2][I].
- **Member in a flare or facing surgery:** "Get a clinician fast and avoid unnecessary imaging or surgery" [O][S3][S29].
- **Benefits leader (the buyer):** "Lower MSK claims with proven ROI, give employees an equitable benefit, and avoid implementation pain" [O][S35]. Guaranteed outcomes and ROI are written into most contracts [O][S33].
- **Health plan or PBM partner:** "Offer a vetted MSK solution and improve Medicare Advantage star ratings" [O][S35].

### 4.2 Feature inventory (by tier)
In the tier column, Hinge has no free or paid tiers for members. Tiers mean coverage: **Core** (every covered member), **Chronic** (chronic-program members), **Add-on** (only where the client buys it) or **Global** (non-US, no care team).

| Area | Feature | Free / Paid / Clinical tier | Evidence | Source |
|---|---|---|---|---|
| Exercise | Daily playlist, library and "Browse more", favorites, bonus session | Core | [O] | [S8][S36] |
| Exercise | TrueMotion "Motion Insights" real-time form feedback, Motion Lab | Core (and Global) | [O] | [S9][S33] |
| Exercise | Movement Analysis and HingeScore (ROM, alignment, endurance plus pain/stiffness answered through AR overlays; bands: limited, moderate, strong, exceptional) | Core | [O] | [S26][S25] |
| Personalization | Too easy / Too hard, exercise modifications, swap or reload | Core | [O] | [S8][S36] |
| Education | Pain-science and lifestyle articles in every playlist | Core | [O] | [S8][S35] |
| Care team | Dedicated PT: messaging, video visits | Core (US) | [O] | [S2][S3] |
| Care team | Health coach, 1:1 | Chronic | [O] | [S2] |
| Care team | Robin AI assistant (24/7, flare triage) | Core (US) | [O] | [S3][S25] |
| Clinical | Orthopedic specialist video visits | Add-on | [O] | [S18][S3] |
| Clinical | HingeSelect in-person network (PT, imaging, injections; surgery in 2026) | Add-on | [O] | [S3][S33] |
| Device | Enso wearable stimulator, app-controlled; the device stays Hinge's property | Clinical (high-risk members, Hinge's criteria) | [O] | [S33][S34] |
| Device | Exercise kit (bands, stand, mat); Perifit pelvic trainer distributed | Chronic / pelvic | [O] | [S2][S33] |
| Programs | Chronic, acute, pelvic health and menopause, pre/post-surgery, fall prevention (Medicare Advantage), prevention, migraine (2026), GI (2027, from the Cylinder acquisition) | Varies by client | [O] | [S33][S34] |
| Engagement | Weekly goal, streaks, badges, Action Plan, reminders | Core | [O] | [S8][S15] |

### 4.3 Information architecture
The bottom tabs are Home, Progress and Explore (renamed from "Library" in v1.201, Apr 2026), with Settings behind a gear icon [O][S8][S36]. US-only care tabs are called "My Care" [O][S14] and "Connect" [O][S18]. Whether these are one tab or two today is [I].

```mermaid
flowchart LR
  APP["Hinge Health app"] --> H["Home"]
  H --> H1["Today: daily playlist card"]
  H --> H2["Weekly goal x of N and streak"]
  H --> H3["Browse more exercises and favorites"]
  APP --> PR["Progress"]
  PR --> PR1["Activity calendar"]
  PR --> PR2["Achievements and badges"]
  PR --> PR3["Insights, movement assessments, HingeScore"]
  APP --> EX["Explore, formerly Library"]
  EX --> EX1["Your past sessions"]
  EX --> EX2["Exercise sessions by body area"]
  EX --> EX3["Motion Insights library"]
  EX --> EX4["Education articles"]
  APP --> CO["Care: My Care or Connect"]
  CO --> CO1["Messages with PT and coach"]
  CO --> CO2["Book PT, coach, ortho video visits"]
  CO --> CO3["Robin AI assistant"]
  CO --> CO4["Enso controls"]
  APP --> ST["Settings gear"]
  ST --> ST1["Focus areas and activities"]
  ST --> ST2["Weekly goal, Action Plan, reminders"]
  ST --> ST3["Legal, privacy, regulatory, support"]
```

### 4.4 Inferred data model

```mermaid
erDiagram
  CLIENT ||--o{ ELIGIBLE_LIFE : "covers"
  ELIGIBLE_LIFE ||--o| MEMBER : "enrolls as"
  MEMBER ||--|| INTAKE_RESPONSE : "submits"
  MEMBER ||--o{ PROGRAM_ENROLLMENT : "has"
  PROGRAM_ENROLLMENT ||--o{ FOCUS_AREA : "targets"
  PROGRAM_ENROLLMENT ||--o{ DAILY_PLAYLIST : "generates"
  DAILY_PLAYLIST ||--o{ EXERCISE_RESULT : "contains"
  EXERCISE ||--o{ EXERCISE_RESULT : "instantiated as"
  EXERCISE_RESULT ||--o| EXERCISE_FEEDBACK : "rated by"
  MEMBER ||--o{ PAIN_LOG : "logs"
  MEMBER ||--o{ CARE_TEAM_ASSIGNMENT : "assigned"
  CLINICIAN ||--o{ CARE_TEAM_ASSIGNMENT : "staffs"
  MEMBER ||--o{ ESCALATION : "triggers"
  MEMBER ||--o{ BILLABLE_EVENT : "generates"
  CLIENT {
    string client_id PK
    string pricing_model
    string partner_id
  }
  ELIGIBLE_LIFE {
    string life_id PK
    string client_id FK
    string legal_name
    date dob
    string zip
  }
  MEMBER {
    string member_id PK
    string life_id FK
    string phone
    int weekly_goal
    int streak_weeks
  }
  INTAKE_RESPONSE {
    string intake_id PK
    string member_id FK
    int pain_duration_months
    int pain_severity
    string function_impact
    string mood_answers
    bool red_flag_screen_passed
  }
  PROGRAM_ENROLLMENT {
    string enrollment_id PK
    string member_id FK
    string program_type
    string pathway
    int level
    date subscription_start
  }
  FOCUS_AREA {
    string focus_id PK
    string enrollment_id FK
    string body_area
    bool is_primary
    string focus_activity
    int activity_ability_0_10
  }
  DAILY_PLAYLIST {
    string playlist_id PK
    string enrollment_id FK
    date playlist_date
    bool completed
    bool is_bonus
  }
  EXERCISE {
    string exercise_id PK
    string body_area
    string difficulty_variant
    string equipment
    bool motion_insights_capable
  }
  EXERCISE_RESULT {
    string result_id PK
    string playlist_id FK
    string exercise_id FK
    int reps_target
    int reps_done
    float rom_degrees
    bool skipped
  }
  EXERCISE_FEEDBACK {
    string feedback_id PK
    string result_id FK
    string rating
  }
  PAIN_LOG {
    string log_id PK
    string member_id FK
    string body_area
    int pain_24h
    datetime logged_at
  }
  CLINICIAN {
    string clinician_id PK
    string role
    string license_state
  }
  CARE_TEAM_ASSIGNMENT {
    string assignment_id PK
    string member_id FK
    string clinician_id FK
  }
  ESCALATION {
    string escalation_id PK
    string member_id FK
    string source
    string summary
    string outcome
  }
  BILLABLE_EVENT {
    string event_id PK
    string member_id FK
    string event_type
    datetime occurred_at
  }
```

- **CLIENT / ELIGIBLE_LIFE / MEMBER** are three separate entities because the eligibility file (legal name, DOB, ZIP) is matched before an account exists, and a "member" is defined as an eligible life with billable engagement [I, based on S6 and S33].
- **PROGRAM_ENROLLMENT** holds the program type, pathway and level, because members can switch pathways, restart levels or move from acute to chronic [I, based on S16 and S33].
- **EXERCISE_RESULT** stores reps and ROM from TrueMotion, and EXERCISE_FEEDBACK holds the irreversible Too easy/Too hard rating [I, based on S8].
- **PAIN_LOG** is periodic, per body area and covers the last 24 hours. It is not tied to each session, which is a key difference from Painless [I, based on S8].
- **ESCALATION** stands for flare cases summarized by Robin and routed to a PT [I, based on S25].
- **BILLABLE_EVENT** exists because engagement pricing bills each "completed billable session" [I, based on S34].

### 4.5 Autoregulation / personalization logic

| Input | Rule (known vs inferred) | Output | Evidence | Source |
|---|---|---|---|---|
| Intake: demographics, comorbidities, pain scores, areas, duration | "Proprietary algorithm… identify risk levels and specialized needs, and then place members into a program" | Program (chronic, acute, pelvic…), risk tier, starting plan | [O] | [S33] |
| Claims, EHR, prior-auth feeds (HingeConnect) | Machine-learning flagging of "likely high-cost individuals" | Outreach to enroll; members get "surgery decision support, adding our Enso device… additional care team support" | [O] | [S33][S35] |
| 3 baseline stretches rated Easy/Moderate/Hard | Seeds difficulty ("help you set a goal… to personalize your program to your needs and ability") | Starting variants or level; a recommended weekly goal | [O]; mapping [I] | [S8][S9] |
| Per-exercise Too easy / Too hard | "Will adjust your following sessions" | Next-session variant or reps (exact rule unknown) | [O]; rule [I] | [S9][S8] |
| TrueMotion ROM and rep completion | Rep counts only when the ROM marker is reached. Data "fed back" so the care team can adjust "exercises… not successful" or "too easy" | Form cues now; plan changes later | [O] | [S8][S35] |
| Pain logs, activity 0–10 | "Treatment plans evolve using near real-time feedback… self-reported pain scores" | Plan evolution; flare triage | [O]; trigger thresholds unknown | [S33] |
| Focus activities | Each activity is mapped to mobility and strength components | Exercise mix | [O] | [S8] |
| Completed levels | Fixed level ladder (40 or 55). "Streams" change the challenge | Next level; restart with more reps or resistance | [O] (2022 articles; may be outdated) | [S16] |
| Flare report (Robin, messages) | AI gathers details and summarizes for the PT | PT modifies the plan, books a visit, adds Enso | [O] | [S25][S3] |

**Known vs inferred:** Hinge publishes its inputs and outcomes, never thresholds. There is no public evidence of load progression, RPE, readiness or session-level pain gating [I].

### 4.6 Monetization & paywall
- **Member price:** $0 for virtual care. In-person care can carry cost-sharing [O][S36].
- **Client pricing:** "clients only pay for members that engage". The model was a fixed annual fee per member (billed after the first billable activity) or milestone payments per member per year [O][S33]. By Q3-2026, "most of our clients are billed through an engagement-based pricing model based on an annual upfront platform fee per member plus a fee per each completed billable session" [O][S34]. *Conflict:* the FY2025 10-K described engagement pricing as an alternative "in the near term" [S33]. The newer 10-Q wins.
- **Implied price:** about $995 per chronic member per year, derived from the 2.4x ROI on $2,387 savings [I, based on S35]. That matches PHTI's "Middle Solution Price: $995" tier for virtual MSK [R][S44].
- **Contracts:** most contracts carry performance guarantees (engagement thresholds, member-reported outcomes, ROI), with fees at risk; payouts so far have been immaterial. The average term is 3 years, client retention is 97%, the sales cycle is about 5 months, and implementation takes 40–100 days. Partners earn administrative or marketing fees [O][S33].
- **Penetration:** 782,890 members out of about 20.1M average eligible lives is roughly 3.9% (3.4% in 2024) [I][S33][S38].
- **Other revenue:** HingeSelect earns in-network savings ("up to 50% below commercial rates"). Prevention is free to clients. The Global program skips the care team [O][S33].

### 4.7 Integrations
Integrations: HingeConnect (EHR data, daily and weekly claims feeds, prior authorizations, health information exchanges with member approval) [O][S33]. Enso is controlled in the app over Bluetooth [O][S4]; Android asks for location [R][S37]. Login supports SMS, Google and Apple; reminders go by push, SMS and device calendar [O][S8][S36]. Partners handle billing through claims [O][S33]. The marketing and eligibility web stack uses Mixpanel, Segment, Datadog RUM, Google Tag Manager and Iterable forms [O][S6][S7]. The app's privacy label lists Health & Fitness, user content and identifiers linked to the user [O][S36]. We found **no evidence** of Apple Health, Google Fit, wearable or EHR export to members [I].

### 4.8 Safety, clinical & compliance
- **Screening and contraindications:** fracture, joint instability, infection, cancer, cauda equina, surgery or trauma in the area within the last 3 months, under 18, and needing to be "cleared… by your doctor" when exercise is restricted [O][S8][S37]. The ortho intake adds ER red flags such as calf swelling and loss of bowel or bladder control [O][S18].
- **Disclaimers:** the program "cannot diagnose… cannot safely exclude potentially dangerous causes". Motion Insights feedback is "for guidance purposes only". Known side effect: "temporary soreness" [O][S8].
- **Clinicians:** all PTs are licensed DPTs averaging more than 8 years of experience. Physicians are board-certified MSK specialists. Coaches are mostly NBC-HWC. Clinical care is delivered through Hinge Health Digital P.C. under a management services agreement (MSO) [O][S33]. The care team is trained on "recognition and management of escalation events" [O][S33]. Members sign a telehealth consent, and in California PT without a referral is capped at 45 days or 12 visits [O][S17].
- **Privacy and security:** HIPAA notice. HITRUST CSF r2, SOC 2 Type 2, ISO/IEC 27001:2022, plus penetration testing [O][S28]. AI principles say "members receive clear communication when they interact with AI" [O][S27]. Motion Insights promises "no human will watch you" [O][S8].
- **FDA and CE:** Enso is 510(k)-cleared "for symptomatic relief and management of chronic intractable pain…". Hinge is subject to adverse-event reporting (MDR) [O][S33]. The global app is a CE-marked medical device for "non-specific MSK conditions" [O][S8].
- **Outcomes:** the headline "68% average pain reduction in 12 weeks" comes from Bailey 2020. That was an observational, single-arm study of n=10,264 using sensor-guided exercise, with VAS as the primary outcome. It reported 57.9% and 58.3% drops in depression and anxiety scores and a 61.5% gain in work productivity, with Hinge-affiliated co-authors [O][S40]. Knee and low-back RCTs reported fewer surgeries [O][S29]. The Enso RCT (n=325) found members 2.8x "more likely to reduce pain than exercise therapy alone" [O][S4][S29]. PHTI's independent review found "clinically-meaningful improvements in pain and function" for virtual MSK as a category [R][S44]. HingeScore is not yet validated ("potential to one day be the most… validated") [O][S26]. The in-app questionnaire instruments are not named publicly [I].

### 4.9 Metrics they likely optimize
- **North star:** billable engaged members, or completed billable sessions, because revenue now accrues per session [I, based on S34].
- **Inputs:** conversion of eligible lives (about 3.9%) [I][S33]; same-day onboarding (64%) [O][S35]; sessions per member per week against a target of 3 [O][S2]; weekly-goal streaks; 12-week pain change and other outcome measures that feed guarantees [O][S33]; care-team hours per member (~97% fewer than traditional PT) [O][S33]; client retention (97%) and billings growth (LTM $960M, +54%) [O][S34].

## 5. Strengths, weaknesses, openings for Painless

**Strengths**
- A clinical safety net: a dedicated PT, coaches, Robin flare triage, ortho visits and in-person care [O][S3][S25].
- Polished camera form feedback that needs no hardware, with ROM-gated rep counting [O][S8][S26].
- Very low-friction economics for members ($0), payer-driven acquisition, and huge outcome datasets (106M sessions) [O][S33].
- Habit design: weekly goals, streaks, Action Plan, reminders and physical rewards [O][S8][S15].

**Weaknesses (user reviews lead)**
- Reliability: "can't get any of the exercise sessions to load"; "kicked off my session at least 3 or 4 times"; login loops ("account hasn't been set up") [R][S37].
- Progression quality: reps "hilariously too fast", inconsistent rep counts (8 vs 2), no custom routine builder [R][S37]. Difficulty either too easy ("never really got too much harder") or too hard ("moved me to level 16"), and adjustments that "revert" [R][S45]. Some members report exercises that "caused worse back pain" [R][S41].
- A low strength ceiling: after the final level, the advice is to restart at Level 1 with more reps [O][S16], and Hinge's tips for added resistance name "cans of soup" [O][S46].
- Access gated by employer; device floor of iOS 16.4 / Android 10; billing surprises; and Enso's location prompt reads as "spyware" to some users [O][S10][R][S41][S37]. Hinge's own support FAQ admits that members "disconnected from WiFi and signed out will have lost their progress", including streaks [O][S21].

**Openings for Painless**
1. **Session-level pain gating:** pain before, during and after each set, with automatic deload rules, instead of Hinge's occasional 24-hour pain log.
2. **True load autoregulation:** prescribe weight, RIR or RPE and progress past bodyweight, aimed at members who have outgrown Hinge's "level 55".
3. **Undoable, granular feedback:** Hinge's is irreversible and binary. Painless can offer a scale per exercise with "why" chips (pain, too heavy, form).
4. **A direct consumer path** for the roughly 96% of eligible lives who never enroll in Hinge [I][S33] and the many uncovered users. Charge for transparent value, without an employer gate.
5. **Explainable progression:** show why today's session changed, which builds trust where Hinge's changes feel random.
6. **Rule-based flare protocol** with clear red-flag stops, without needing a human team at launch (a self-guided version of Hinge's Robin and PT path).

## 6. Gaps & unknowns
- **my.hingehealth.com** (US enrollment questionnaire and member login) is not on the allowed host list. We did not see the exact US screens, question wording, pain scales or red-flag items. Steps 5–12 are reconstructed from the global User Manual (v1.0, March 2025) and US FAQs.
- **help.hingehealth.com** (the current help center) is not on the allowed list. A few facts come only from search-result snippets [S42].
- **ir.hingehealth.com** returned a Cloudflare 403. We used SEC EDGAR and Hinge press releases instead.
- **is1-ssl.mzstatic.com** (App Store screenshot images) is blocked. 7 iPhone and 7 iPad screenshots exist, but their captions could not be read.
- **pmc.ncbi.nlm.nih.gov** is blocked. We used the PubMed abstract only.
- The Apple page shows only curated 4–5★ reviews and Google Play exposes about 20. Negative sentiment is under-sampled, and we found no Reddit threads.
- Many support articles date from 2020–2022 (levels, "My Care" tab, action plan, tablet/sensor kits that were retired in 2024) and may be stale.
- Unknown: exact progression thresholds, Enso eligibility criteria, whether a pain log triggers automatic regression, Robin's current scope, and the current status of the Groups community.
- Hardware conflict: Sacra still says members "receive a kit with wearable sensors" [S39], but the prospectus says tablets and sensors stopped for new members in Jan 2024 and stopped working in Nov 2024 [S35]. We trust the filing.
- Market cap sources conflict: about $4.3B in May 2026 (Sacra) vs about $7.5–9.75B in Nov 2026 (quote aggregators, undated snapshots).

## Sources
- [S1] Hinge Health homepage: https://www.hingehealth.com/ (accessed 2026-12-01; official)
- [S2] Exercise therapy page and FAQ: https://www.hingehealth.com/how-it-works/exercise-therapy/ (accessed 2026-12-01; official)
- [S3] Care team page: https://www.hingehealth.com/how-it-works/care/ (accessed 2026-12-01; official)
- [S4] Enso page: https://www.hingehealth.com/how-it-works/enso/ (accessed 2026-12-01; official)
- [S5] How it works / experience: https://www.hingehealth.com/how-it-works/experience/ (accessed 2026-12-01; official)
- [S6] Check eligibility page (form and messages config): https://www.hingehealth.com/check-eligibility/ (accessed 2026-12-01; official)
- [S7] For individuals page and employer-not-found form: https://www.hingehealth.com/for-individuals/ and https://www.hingehealth.com/for-individuals/eligibility-form/ (accessed 2026-12-01; official)
- [S8] Hinge Health Programme User Manual v1.0 (24 Mar 2025, CE-marked global build): https://www.hingehealth.com/user-manual/ (accessed 2026-12-01; official)
- [S9] Getting started with your program: https://www.hingehealth.com/resources/support/getting-started/ (accessed 2026-12-01; official)
- [S10] How to get the Hinge Health app: https://www.hingehealth.com/resources/support/mobile-app-support/ (accessed 2026-12-01; official)
- [S11] Your first week: https://www.hingehealth.com/resources/support/firstweek/ (accessed 2026-12-01; official)
- [S12] Your First Week Streak: https://www.hingehealth.com/resources/support/first-streak/ (accessed 2026-12-01; official)
- [S13] Discovery Week: https://www.hingehealth.com/resources/support/discovery-week/ (accessed 2026-12-01; official)
- [S14] Your Hinge Health roadmap: https://www.hingehealth.com/resources/support/your-hh-roadmap/ (accessed 2026-12-01; official)
- [S15] Creating your action plan: https://www.hingehealth.com/resources/support/creating-hh-action-plan/ (accessed 2026-12-01; official)
- [S16] What now? Beyond Level 40 / 55: https://www.hingehealth.com/resources/support/what-now-beyond-level-40-2/ and https://www.hingehealth.com/resources/support/what-now-beyond-level-40/ (accessed 2026-12-01; official)
- [S17] Informed consent (telehealth): https://www.hingehealth.com/resources/support/informed-consent/ (accessed 2026-12-01; official)
- [S18] Specialty care FAQs: https://www.hingehealth.com/resources/support/specialty-care-faqs/ (accessed 2026-12-01; official)
- [S19] Intro to coaching: https://www.hingehealth.com/resources/support/intro-to-coaching/ (accessed 2026-12-01; official)
- [S20] App tour: https://www.hingehealth.com/hh-apptour/ (accessed 2026-12-01; official)
- [S21] Technical support FAQ: https://www.hingehealth.com/resources/support/technical-support-faq/ (accessed 2026-12-01; official)
- [S22] Community guidelines (Groups): https://www.hingehealth.com/resources/support/community-guidelines/ (accessed 2026-12-01; official)
- [S23] Referral program terms: https://www.hingehealth.com/resources/support/referral-program-terms-and-conditions/ (accessed 2026-12-01; official)
- [S24] Hybrid care (house calls) FAQ: https://www.hingehealth.com/resources/support/hybrid-care-faq/ (accessed 2026-12-01; official)
- [S25] Press release, "Hinge Health unveils new AI-powered care tools" (2025-10-21): https://www.hingehealth.com/resources/press-releases/hinge-health-unveils-new-ai-powered-care-tools/ (accessed 2026-12-01; official)
- [S26] TrueMotion: turning a phone camera into a 3D motion lab (2025-11-10): https://www.hingehealth.com/resources/articles/truemotion-turning-a-phone-camera-into-a-3d-motion-lab/ (accessed 2026-12-01; official)
- [S27] Hinge Health's approach to AI: https://www.hingehealth.com/about/our-approach-to-ai/ (accessed 2026-12-01; official)
- [S28] Security page: https://www.hingehealth.com/security/ (accessed 2026-12-01; official)
- [S29] Clinical studies: https://www.hingehealth.com/resources/clinical-studies/ (accessed 2026-12-01; official)
- [S30] Chronic pain flare-ups article: https://www.hingehealth.com/resources/articles/pain-flare-up/ (accessed 2026-12-01; official)
- [S31] Q2-2026 results press release (2026-08-04): https://www.hingehealth.com/resources/press-releases/hinge-health-reports-record-second-quarter-2026-financial-results-signs-definitive-agreement-to-acquire-cylinder-health/ (accessed 2026-12-01; official)
- [S32] Q1-2026 results press release (2026-05-05): https://www.hingehealth.com/resources/press-releases/hinge-health-reports-record-first-quarter-2026-financial-results/ (accessed 2026-12-01; official)
- [S33] Form 10-K FY2025 (filed 2026-03-03): https://www.sec.gov/Archives/edgar/data/1673743/000162828026013808/hnge-20251231.htm (accessed 2026-12-01; filing)
- [S34] Form 10-Q Q3-2026 (filed 2026-11-09): https://www.sec.gov/Archives/edgar/data/1673743/000162828026072251/hnge-20260930.htm (accessed 2026-12-01; filing)
- [S35] IPO prospectus 424B4 (2025-05-21): https://www.sec.gov/Archives/edgar/data/1673743/000119312525125262/d829170d424b4.htm (accessed 2026-12-01; filing)
- [S36] App Store listing, version history and reviews: https://apps.apple.com/us/app/hinge-health/id1429270372 (accessed 2026-12-01; official / user-review)
- [S37] Google Play listing and reviews: https://play.google.com/store/apps/details?id=com.hingehealth.phoenix (accessed 2026-12-01; official / user-review)
- [S38] Physitrack, "Hinge Health vs Sword Health" (2026-08-23): https://www.physitrack.com/insights/hinge-health-vs-sword-health (accessed 2026-12-01; third-party)
- [S39] Sacra, Hinge Health profile: https://sacra.com/research/hinge-health (accessed 2026-12-01; third-party)
- [S40] Bailey JF et al., Digital Care for Chronic Musculoskeletal Pain: 10,000 Participant Longitudinal Cohort Study, JMIR 2020 (PubMed 32208358): https://doi.org/10.2196/18250 (accessed 2026-12-01; third-party, peer-reviewed)
- [S41] Trustpilot Hinge Health reviews (via WebSearch): https://uk.trustpilot.com/review/hingehealth.com?page=2 and https://nl-be.trustpilot.com/review/hingehealth.com (accessed 2026-12-01; user-review)
- [S42] Hinge help center articles seen only as WebSearch snippets ("What's included with my program?", "How do I sign up and get started?"): https://help.hingehealth.com/en/support/solutions/articles/155000005015 and https://help.hingehealth.com/en/support/solutions/articles/155000002563 (accessed 2026-12-01; official, not fetched)
- [S43] Market-cap quotes (via WebSearch): https://www.foxbusiness.com/quote?stockTicker=HNGE and https://ycharts.com/companies/HNGE/market_cap (accessed 2026-12-01; third-party)
- [S44] PHTI Virtual MSK Solutions Assessment Report v1.0 (June 2024, via WebSearch): https://phti.org/wp-content/uploads/sites/3/2024/06/PHTI-Virtual-MSK-Solutions-Assessment-Report-v1.0.pdf (accessed 2026-12-01; third-party)
- [S45] Aggregated App Store and Trustpilot review summaries (via WebSearch): https://appshunter.io/ios/app/1429270372/reviews (accessed 2026-12-01; user-review)
- [S46] Get More From Hinge Health: Tips for Boosting Fitness and Pain Relief: https://www.hingehealth.com/resources/articles/tips-to-get-more-from-hinge-health (accessed 2026-12-01; official; added during orchestrator spot-check)
