# [P]rehab: Physical Therapy, Pain: competitor teardown
> As of 2026-12 · Researched by Claude for PainLess · Overall confidence: Medium (onboarding is verified screen by screen from a timestamped Nov-2024 recording and current official pages, but the 2026 BodyScan wording and how Prehab Coach works could not be observed directly)

## 1. Snapshot

| Field | Detail | Evidence | Source |
|---|---|---|---|
| Company / HQ / Founded | The Prehab Guys LLC (App Store seller), which the site calls The Prehab Guys, Inc. Based in Culver City, CA. Founders met in PT school in 2015 (Built In says founded 2016). "Bootstrapped for 10 years", zero VC, 20+ full-time staff | [O] / [R] | [S3] [S22] [S25] [S30] |
| Platforms | iOS/iPadOS (iOS 15+) and Android ("Prehab: Physical Therapy, Rehab"). The website handles marketing and checkout only. The current app launched in 2022 (Android May 31, iOS Jun 8) | [O] / [R] | [S3] [S5] [S1] |
| Sales channel | Mainly direct-to-consumer subscriptions, sold through in-app purchase and web checkout. Also B2B2C: clinicians on Prehab Professional assign programs to patients through the app's "Patient Portal". New in 2026: enterprise sales priced per covered population | [O] | [S7] [S20] [S21] [S17] |
| Target user | Adults with back, knee, hip or shoulder pain wanting a do-it-yourself PT plan, plus athletes doing prevention and performance work. The Terms say "No users under 18", but the App Store rating is 13+ | [O] | [S3] [S10] [S19] |
| Pricing & trial | $49.99/mo, or $199.99/yr shown as "$16.67/mo, Save 66%". 7-day free trial on the annual plan only. BFCM 2026: $149.99 for year one, no trial, 30-day money-back guarantee. Other in-app SKUs include $34.99 "Legacy Monthly", $9.99/mo and $79.99/yr. **Conflict:** the Terms say $199/yr and $49/mo, with a "strict no-refund policy" on promotions. I trust the App Store purchase list and the live site | [O] / [R] | [S3] [S7] [S19] [S4] |
| Ratings & review count | iOS 4.8★ from 1,715 ratings (93% five-star, 3% one-star). Play 4.5★ from 665 reviews. Trustpilot about 2.5/5, mostly 2020–21 | [O] / [R] | [S3] [S5] [S31] |
| Scale signals | "12,000+ active subscribers", 3M+ social followers, 6,000+ clinicians and 56,000 monthly patient-portal users (Feb 2026). The enterprise page instead says "tens of thousands of subscribers". Play: 50K+ installs. **Revenue estimates conflict:** $21.5k/mo and $45k/mo (two ScreensDesign pages) vs under $10k/mo (AppGoblin); see §4.6 | [R] / [O] | [S25] [S17] [S5] [S1] [S2] [S28] |
| Regulatory status | Not a medical device. The app says it is "for general information purposes only" and creates no provider-patient relationship. It acts as a HIPAA business associate only inside the Patient Portal; the rest is an "Independent Wellness Platform". No FDA clearance claimed | [O] / [I] | [S3] [S19] [S20] |
| Positioning one-liner | "Stop guessing what to do about your pain": a plan by Doctors of Physical Therapy, "just 20 minutes a day", "a fraction of the cost" of in-person PT | [O] | [S7] |

## 2. Onboarding teardown
### 2.1 Summary metrics

| Metric | Value | Evidence | Source |
|---|---|---|---|
| Total steps/screens | **21 screens** from launch to the session player (ScreensDesign's timestamped screens 1–21). The quiz is just **4 question screens**. ScreensDesign's showcase says "7 onboarding steps", but that counts only its highlighted screens; I trust the full capture | [O] / [R] | [S1] [S2] |
| Time to complete | About 2:44 to the first session screen in the recording: account creation took 19 s, the paywall 37 s. The tester's form was pre-filled, so real users are likely slower | [O] / [I] | [S1] |
| Account creation position | Screen 4, after a 3-card carousel: email form, terms checkbox, social login | [O] | [S1] |
| Paywall position + type | Screen 6, right after sign-up and **before any personalization question**. Annual vs monthly, trial timeline, testimonials, "Start FREE TRIAL". ScreensDesign calls it a "Free Trial – Soft Paywall" (dismissal not shown). The monthly plan is labelled "Does Not Include FREE Trial" | [O] / [R] | [S1] [S2] [S4] |
| Permission prompts | Notifications only: an in-app pre-prompt (02:28), then the iOS system prompt (02:29), after the program starts and before the first session. No Health app or camera prompts. The showcase says "after the first session", but the timestamps contradict it | [O] / [R] | [S1] [S2] |
| Safety/medical screening | **None in the flow**: no red flags, no contraindications, only the terms checkbox. Disclaimers live in the store listing and Terms ("call 9-1-1") | [O] | [S1] [S3] [S19] |
| Time to first value | First exercise video plays at 02:51 | [O] | [S1] |
| Personalization inputs | In 2024: goal (5 options), a focus area per goal, and equipment (4 options). In 2026 the official line is "your pain, goals, and movement needs"; a reviewer adds equipment, sessions per week and minutes. A 0–4 vs 5+/10 pain band is implied by program eligibility rules | [O] / [R] / [I] | [S1] [S7] [S4] [S11] [S14] |

### 2.2 Screen-by-screen
The ScreensDesign recording runs 9:58, was uploaded 2024-11-04 and captures 74 screens. Its chapters:

| Time | Chapter |
|---|---|
| 00:01–00:12 | Feature Carousel |
| 00:12–00:31 | Account Creation |
| 00:39–01:16 | Subscription Paywall |
| 01:17–01:37 | Personalization Quiz |
| 01:37–01:38 | Building Your Plan |
| 01:38–01:47 | Program Recommendations |
| 02:15–02:35 | Setting Notifications |
| 02:41–04:52 | Completing Workout Sessions |
| 05:04–07:20 | Browsing Content |
| 07:56–08:16 | Filtering Workouts |
| 08:35–09:35 | Creating a Custom Workout |

[O] [S1]

| # | Screen | Asks / shows | Input type | Data captured → what it drives | Friction / UX note | Evidence | Source |
|---|---|---|---|---|---|---|---|
| 1 | 00:03 Welcome carousel 1 | Logo, headline, "Join Prehab" / "Log in" | Swipe/tap | None → brand intro | Value proposition before any ask | [O] | [S1] |
| 2 | 00:07 Carousel 2 | Program benefits | Swipe | None | — | [O] | [S1] |
| 3 | 00:10 Carousel 3 | Membership benefits list | Tap Join | None → signals a paid product early | Primes the paywall | [O] | [S1] |
| 4 | 00:12–00:31 Account creation | Name/email/password fields, terms checkbox, social login | Text, checkbox, SSO | Name, email → account | Account required before personalization | [O] | [S1] [S3] |
| 5 | 00:36 Splash | Logo | — | — | Load beat | [O] | [S1] |
| 6 | 00:39–01:16 Paywall | Annual vs monthly, trial timeline, "Save 66%", monthly-equivalent price, testimonial videos | Plan select + store sheet | Plan, trial → entitlement | Asks for payment before asking about pain | [O] / [R] | [S1] [S2] |
| 7 | 01:22 BodyScan: "What is your goal?" | 5 options, Next | Select (likely multi, since 2 area screens follow) | Goal → follow-up questions → program category | Option wording not legible | [O] / [I] | [S1] |
| 8 | 01:26 Mobility area | "Full Body" selected | Single select | Area → Full Body Mobility recommended later | — | [O] | [S1] |
| 9 | 01:30 Performance area | "Jump Performance" selected | Single select | Area → performance program | Pain path (region, severity) not shown in this run | [O] / [I] | [S1] |
| 10 | 01:34 Equipment | 4 options | Single select | Equipment → filters recommendations | — | [O] | [S1] |
| 11 | 01:37 "Building Your Plan" | Loader | — | — | One-second "labor illusion" (loading shown to suggest work is being done) | [O] | [S1] |
| 12 | 01:42 Recommendations | "Recommended" and "additional" program cards with durations | Tap card | Chosen program → enrollment | User makes the final pick | [O] | [S1] |
| 13 | 01:52 Program overview | Duration, frequency, equipment, DPT creator, Start Program | Tap | Program start | Clear information hierarchy | [O] / [R] | [S1] [S2] |
| 14 | 02:07 Program dashboard | Week 1 tab, session tracker, Start Session | Tap | — | — | [O] | [S1] |
| 15 | 02:17 Reminders (empty) | Instruction text, + button | Tap | — | Reminder setup before the first session | [O] | [S1] |
| 16 | 02:26 Reminder config | Day-of-week chips, time, "Set Notification" | Chips + time picker | Days and time → push schedule | Commitment device | [O] | [S1] |
| 17 | 02:28 Pre-permission | "Send workout reminders?" Deny/Allow | Tap | — | Protects the one-time iOS prompt | [O] | [S1] |
| 18 | 02:29 iOS prompt | Don't Allow / Allow | Tap | Notification permission | — | [O] | [S1] |
| 19 | 02:32–02:35 Confirmation | Toast; reminder list with toggle | — | — | — | [O] | [S1] |
| 20 | 02:40 Program action sheet | Overview, Video playback, Cancel | Tap | Playback preferences | — | [O] | [S1] |
| 21 | 02:44 Session player | Timer, exercise list, play controls | Tap play | Session start | First video at 02:51 | [O] | [S1] |

**2026 changes seen outside the recording**

| Change | What is known | Evidence | Source |
|---|---|---|---|
| "Mini-session" intake | Enterprise demo: "A few questions, a quick assessment, two exercises, a reassess. Then it stops, on purpose." Welcome copy: "Start with a quick body scan and a personalized mini session". Whether the consumer flow matches is unknown | [O] / [I] | [S17] |
| Enterprise activation | "a link, one download and sign-in, and two questions" | [O] | [S17] |
| BodyScan retake | Available "under the profile settings". The goal screen reappears in-app at 05:38 | [R] / [O] | [S27] [S1] |
| Generated plan | "design a program for me based on a pain… customize based on equipment you have, how may times a week and how much time you have" (Mar 2026 review) | [R] | [S4] |
| Prehab Coach | AI daily recommendations on Home, launched Mar 18, 2026 | [R] | [S24] |
| Web checkout | Coupons on web checkout; the Terms metadata notes a "no-trial web checkout experiment" (Aug 2026) | [O] | [S7] [S19] |

### 2.3 Onboarding flow diagram
```mermaid
flowchart TD
  A1["Install and open app"] --> A2["Welcome carousel x3"]
  A2 --> D0{"Has account?"}
  D0 -->|"yes"| L1["Log in"]
  D0 -->|"no"| A3["Create account: email or social, accept terms"]
  A3 --> A4["Paywall: annual with 7-day trial vs monthly with no trial"]
  A4 --> D1{"Starts a plan?"}
  D1 -->|"no"| X1["Exit or limited access (unverified)"]
  D1 -->|"yes"| B1["BodyScan: What is your goal?"]
  B1 --> D2{"Goal path"}
  D2 -->|"mobility"| B2["Pick mobility area"]
  D2 -->|"performance"| B3["Pick performance area"]
  D2 -->|"pain (inferred)"| B4["Pick region and pain band (inferred)"]
  B2 --> B5["Equipment"]
  B3 --> B5
  B4 --> B5
  B5 --> B6["Building your plan"]
  B6 --> C1["Recommended plus additional programs"]
  C1 --> C2["Program overview, Start Program"]
  C2 --> C3["Program dashboard, Week 1"]
  C3 --> N1["Set reminder days and time"]
  N1 --> N2["Pre-permission, then iOS prompt"]
  N2 --> S9["First session player"]
  L1 --> H1["Home"]
```

### 2.4 Onboarding patterns worth noting
- **It asks for payment before it asks about pain.** The paywall (00:39) comes before the only questions (01:22). Prehab's own 2026 mini-session, with two exercises and a reassessment, suggests they are moving toward showing value first [O] [S1] [S17].
- **The BodyScan is a router, not a clinical intake.** It is 4 taps, with no red flags, no baseline pain or function score and no history. That keeps it fast, but leaves no starting point to measure progress against [O] [S1] [I].
- **The pain thresholds are public.** Every program page states its "Best for" band, 5+/10 for Rehab and 0–4/10 for Prehab, so users can check fit themselves [O] [S11] [S14].
- **The user makes the final pick.** The app shows recommended plus additional programs, which preserves autonomy but shifts risk to the user [O] [S1].
- **Reminders are set at the moment of commitment**, with a soft pre-permission [O] [S1]. The trial rules differ by plan, which feeds billing complaints (§5) [R] [S4].

## 3. Core workflows
### 3.1 Daily session loop
Home shows a "daily exercise" card (one short prehab move) above "continue program" [O] [S1]. The program dashboard has week tabs, a "3 of 4 sessions" tracker, equipment and Start Session [O] [S1]. The player has a timer, an exercise list, a video per exercise with **Modify** and **How to** buttons, cues and a rest timer. Settings cover Hands Free Mode, Rest Screen, rest intervals and a data saver [O] [S1]. **Mark Complete** leads to a high-five screen (Share/Continue), then an education-video prompt [O] [S1]. A 2026 reviewer describes **Class Mode**, a follow-along class with explanation, and **Exercise Mode**, which "automatically starts timers & progresses"; the developer confirmed both [R] [S4]. Sessions run about 20–30 min [O] [S11] [S14] [S16] and use timed circuits rather than sets and reps [R] [S4]. Play reviewers say watching a video auto-marks it complete with no undo and no multiple bouts per day, and they ask for a rep/set counter and calendar [R] [S6].

```mermaid
flowchart TD
  H1["Home"] --> D1{"What to do today"}
  D1 -->|"daily exercise"| X1["Play one daily prehab exercise"]
  D1 -->|"continue program"| P1["Program dashboard: week tabs, tracker"]
  X1 --> X2["Day progress card plus recommendations"]
  P1 --> P2["Start Session"]
  P2 --> M1{"Class Mode or Exercise Mode"}
  M1 --> P3["Player: video, timer, rest screen"]
  P3 --> D2{"Exercise too hard?"}
  D2 -->|"yes"| P4["Modify: swap to alternate"]
  P4 --> P3
  D2 -->|"no"| P5["Mark Complete"]
  P5 --> P6["High-five: Share or Continue"]
  P6 --> P7["Education video prompt"]
  P7 --> P8["Weekly tracker updated"]
```

### 3.2 Autoregulation loop
**Finding: the session loop has no autoregulation.** None of the 74 screens shows an effort rating (RPE), a pain score, a readiness check-in or load/rep logging [O] [S1]. The only rating after a session (04:54–04:57) is a 5-star modal that ScreensDesign identifies as an App Store rating request [O] [S1] [R] [S2]. Since March 2026, **Prehab Coach** "synthesizes each member's profile, activity history, and goals to deliver tailored daily recommendations" and reportedly "adapts… as the person logs workouts or updates their condition" [R] [S24] [S26]. That changes what is recommended, not how much to do, and it is unverified. The enterprise claim "progress it as they do" discloses no mechanism [O] [S17].

```mermaid
flowchart LR
  I1["Inputs: BodyScan answers, completions, profile edits"] --> R1["Router: program by region, pain band, goal"]
  I1 --> R2["Prehab Coach: daily recommendation, since Mar 2026"]
  R1 --> O1["Fixed week-by-week program"]
  R2 --> O2["Suggested program, workout or education"]
  O1 --> U1["User completes sessions"]
  U1 -->|"completion only"| I1
  G1["Not observed: RPE, pain score, readiness, load log"] -.-> R1
```

### 3.3 Pain flare / regression handling
**Verdict: plans are fixed and linear, with manual escape hatches. Nothing regresses automatically from pain or difficulty.**
- **Pain bands work at the program level.** Rehab programs are "Best for… moderate to severe pain (5+/10)": 8 weeks, 3–6 sessions a week, 20 min. Prehab programs are for "mild to no pain (0–4/10)": 12 weeks, 2–4 a week, 25 min [O] [S11] [S12] [S13] [S14] [S15].
- **Regression means switching programs yourself.** Prehab pages: "Step back or level up anytime… Need a gentler start? → Low Back Rehab". Rehab pages: "When this program starts to feel easy, move on" [O] [S14] [S11].
- **Within a session, the only option is a manual swap.** "every exercise can be swapped to an alternative exercise if its too challenging", via the **Modify** button [O] [S3] [S1]. Users can also retake the BodyScan [R] [S27], or change course themselves: "if that doesn't help, I can move to another possible culprit" [R] [S4].
- **Not found:** a flare check-in, automatic deload, re-check rule or clinician escalation [O] [S1] [I]. Education such as "Muscle Soreness Vs Bad Pain" exists but drives no rule [O] [S17] [I]. The mini-session's "reassess" step shows Prehab knows test-retest (measure, exercise, measure again), but there is no evidence it runs every session [O] [S17] [I].

```mermaid
flowchart TD
  P1["Exercise hurts or feels too hard"] --> D1{"What does the user do?"}
  D1 -->|"swap"| A1["Tap Modify: alternate exercise"]
  D1 -->|"program too much"| A2["Switch to the gentler Rehab program"]
  D1 -->|"unsure"| A3["Retake BodyScan in profile"]
  D1 -->|"nothing"| A4["Same fixed session next time"]
  A1 --> N1["Schedule unchanged"]
  A2 --> N2["Starts the new program, likely at Week 1 (inferred)"]
  A3 --> N3["New program recommendation"]
  Z1["Not found: flare check-in, auto deload, clinician escalation"]
```

### 3.4 Program completion & progression
Every program publishes a one-line focus for each week. Knee Rehab, Week 5: "Earn back a full functional squat". Shoulder Rehab, Week 1: "Calm shoulder pain… isometric exercises" [O] [S12] [S13]. In the recording, finishing Week 1's four sessions showed Week 2 (05:03). Whether weeks unlock by completion or by calendar is unknown [O] [S1] [I]. Programs chain Rehab → Prehab → Full Body Prehab → Performance/Fitness [O] [S11] [S14]. Completion screens push recommended workouts and programs, and an App Store rating prompt follows sessions [O] [S1] [R] [S2].

```mermaid
flowchart LR
  R1["Rehab: 8 wk, pain 5+/10"] -->|"feels easy"| P1["Prehab: 12 wk, pain 0-4/10"]
  P1 -->|"ready for more"| F1["Full Body Prehab"]
  F1 --> Q1["Performance or Fitness programs"]
  P1 -->|"step back"| R1
  W1["Week N sessions complete"] --> W2["Week N+1 shown"]
```

### 3.5 Re-engagement & retention mechanics
Retention tools observed:
- Reminders on chosen days, plus a separate "daily prehab" notification [O] [S1].
- The daily-exercise card and the weekly tracker [O] [S1].
- Share buttons on celebration screens [O] [S1].
- Prehab Coach daily recommendations [R] [S24].
- A "Guest Pass" referral that pays the referrer a **$25 credit** [O] [S19].
- Opt-in SMS and email/text marketing [O] [S19].
- Win-back offers in developer replies to reviews [O] [S4].
- 25 releases between Aug 5 and Nov 22, 2026 [O] [S3].

I saw no streaks, badges or community features [I] [S1]. Offering the trial only on the annual plan is the biggest structural retention lever [I].

```mermaid
flowchart LR
  N1["Reminder or daily prehab push"] --> H1["Open app"]
  H1 --> S1["Daily exercise or program session"]
  S1 --> C1["Completion: share, rating prompt, recommendations"]
  C1 --> K1["Prehab Coach suggests next step"]
  K1 --> N1
  C1 --> G1["Guest Pass referral, 25 USD credit"]
```

## 4. Work-backwards PRD
### 4.1 Users & jobs to be done

| Segment | Job to be done | Evidence | Source |
|---|---|---|---|
| Person in pain, waiting for PT or avoiding it | "When something does hurt, a plan that day — not a waitlist". One reviewer used it while waiting for the GP → specialist → PT route | [O] / [R] | [S17] [S4] |
| Patient let down by PT | Shorter timed sessions and freedom to try "another possible culprit" | [R] | [S4] |
| Between care episodes or around surgery | A teen between surgeries; Total Hip Replacement Rehab and ACL Surgery Prehab programs | [R] / [O] | [S4] [S10] |
| Athlete doing prevention or performance | Jump, Golf, Soccer, CrossFit, Running programs | [O] | [S10] |
| Clinician's patient (home exercise program) | Follow the PT-assigned program in the Patient Portal | [R] / [O] | [S6] [S20] |
| Employer | "a plan built by Doctors of Physical Therapy in every pocket" | [O] | [S17] |

### 4.2 Feature inventory (by tier)

| Area | Feature | Free / Paid / Clinical tier | Evidence | Source |
|---|---|---|---|---|
| Intake | BodyScan → program recommendation | Paid (behind the paywall in 2024) | [O] | [S1] [S3] |
| Intake | Mini-session: questions, assessment, 2 exercises, reassessment | Unknown | [O] | [S17] |
| Programs | 56 programs: 17 Rehab, 20 Prehab, 6 Mobility, 10 Performance, 3 Fitness | Paid | [O] | [S10] |
| Workouts | 100+ classes; "130+" to "170+" stand-alone workouts | Paid | [O] | [S3] [S7] |
| Library | 4,000+ tutorial videos. The full web Exercise Library is a separate clinician product | Paid / Clinical | [O] / [R] | [S3] [S21] [S4] |
| Regression | Alternate for every exercise | Paid | [O] | [S3] |
| Builder | Custom workout builder (reps or time) | Paid | [O] | [S1] |
| Discovery | Filters for region, time, difficulty, type, equipment | Paid | [O] | [S1] |
| Player | Class/Exercise modes, hands-free, rest timers, data saver | Paid | [O] / [R] | [S1] [S4] |
| Progress | Weekly session tracker. No pain or strength trends | Paid | [O] | [S1] |
| AI | Prehab Coach | Paid | [R] | [S24] |
| Clinical | Patient Portal and compliance tracking; clinicians pay $189 or $289/yr | Clinical | [O] | [S20] [S21] |
| Access | The Terms mention a "free tier (including trial)", but no free content was seen | Free (unclear) | [O] / [I] | [S19] |
| Growth | Referral credits; HSA/FSA via a Truemed letter of medical necessity | All / Paid | [O] | [S19] [S4] |

### 4.3 Information architecture
- **Home**: daily exercise · continue program · recommended rails · Prehab Coach (2026) [O] [S1] [R] [S24]
- **Programs**: search · body-region grid · category rails · detail → week tabs → sessions → player · DPT bios [O] [S1]
- **Workouts**: tabs (Strength, Warm-up, Custom) · search · filters · detail → player [O] [S1]
- **Favorites** [O] [S1]
- **Profile/Settings**: membership · reminders · video playback · retake BodyScan [O] [S1] [R] [S27]
- Bottom-tab labels are not legible in the source [I].

### 4.4 Inferred data model
```mermaid
erDiagram
  USER ||--o{ SUBSCRIPTION : "pays"
  USER ||--o{ BODYSCAN : "takes"
  BODYSCAN }o--o{ PROGRAM : "recommends"
  USER ||--o{ ENROLLMENT : "enrolls"
  PROGRAM ||--o{ ENROLLMENT : "has"
  PROGRAM ||--|{ PROGRAM_WEEK : "contains"
  PROGRAM_WEEK ||--|{ SESSION_TEMPLATE : "contains"
  SESSION_TEMPLATE ||--|{ SESSION_ITEM : "lists"
  EXERCISE ||--o{ SESSION_ITEM : "used_in"
  EXERCISE ||--o{ EXERCISE_ALTERNATE : "swaps_to"
  ENROLLMENT ||--o{ COMPLETION : "logs"
  SESSION_TEMPLATE ||--o{ COMPLETION : "completed_as"
  USER ||--o{ CUSTOM_WORKOUT : "builds"
  USER ||--o{ REMINDER : "sets"
  USER ||--o{ COACH_RECOMMENDATION : "receives"
  USER ||--o{ PROVIDER_ASSIGNMENT : "assigned"
  USER {
    string user_id PK
    string email
    string membership_status
    date trial_end
  }
  SUBSCRIPTION {
    string subscription_id PK
    string user_id FK
    string plan
    string store
    decimal price
  }
  BODYSCAN {
    string bodyscan_id PK
    string user_id FK
    string goal
    string body_region
    int pain_band
    string equipment
    int sessions_per_week
  }
  PROGRAM {
    string program_id PK
    string category
    int pain_min
    int pain_max
    int weeks
    string next_program_id FK
  }
  PROGRAM_WEEK {
    string week_id PK
    string program_id FK
    int week_number
    string focus
  }
  SESSION_TEMPLATE {
    string session_id PK
    string week_id FK
    int order_index
  }
  SESSION_ITEM {
    string item_id PK
    string session_id FK
    string exercise_id FK
    int work_seconds
    int rest_seconds
  }
  EXERCISE {
    string exercise_id PK
    string name
    string difficulty
  }
  EXERCISE_ALTERNATE {
    string exercise_id FK
    string alternate_id FK
  }
  ENROLLMENT {
    string enrollment_id PK
    string user_id FK
    string program_id FK
    int current_week
  }
  COMPLETION {
    string completion_id PK
    string enrollment_id FK
    string session_id FK
    datetime completed_at
    string mode
  }
  CUSTOM_WORKOUT {
    string custom_id PK
    string user_id FK
  }
  REMINDER {
    string reminder_id PK
    string user_id FK
    string days
  }
  COACH_RECOMMENDATION {
    string rec_id PK
    string user_id FK
    date for_date
  }
  PROVIDER_ASSIGNMENT {
    string assignment_id PK
    string user_id FK
    string clinician_id
  }
```
- **PROGRAM has pain_min/pain_max and next_program_id.** This rests on the public pain bands and the "You are here → Ready for more" path [I] [S11] [S14].
- **COMPLETION is a timestamp plus a mode, with no effort, pain or load fields.** This rests on Mark Complete, auto-complete on watch and the absence of any rating input [I] [S1] [S6].
- **SESSION_ITEM stores work/rest seconds, not sets/reps/load.** This rests on rest-interval settings, timed circuits and requests for a rep counter [I] [S1] [S4] [S6].
- **PROVIDER_ASSIGNMENT is kept separate** because the Patient Portal sits under HIPAA business-associate agreements [I] [S20].

### 4.5 Autoregulation / personalization logic
Prehab's own claims:
- "BodyScan… built to pinpoint exact solution for your needs" [O] [S3]
- "a short assessment to understand your pain, goals, and movement needs, then points you toward the right program" [O] [S7]
- "matches each person to a plan for their body, their pain, and their goal, then progresses as they do" [O] [S17]
- Programs are "built on principles of load management, specificity, progressive overload" [O] [S3]

| Input | Rule | Output | Known vs inferred | Evidence | Source |
|---|---|---|---|---|---|
| Goal (5 options) | Picks the follow-up area questions and program category | Category shortlist | Screens known; mapping inferred | [O] / [I] | [S1] |
| Focus area | Maps to the program of the same name (Full Body → Full Body Mobility) | Recommended card | Outcome seen | [O] | [S1] |
| Pain severity per region | 5+/10 → Rehab; 0–4/10 → Prehab | Program tier | Thresholds official; that the BodyScan asks a 0–10 rating is inferred | [O] / [I] | [S11] [S14] |
| Equipment | Filters programs and workouts | Narrower recommendations | Asked; effect inferred | [O] / [I] | [S1] |
| Sessions/week, minutes (2026) | Shape the generated schedule | e.g. "3 x 30'" plan | One user report | [R] | [S4] |
| Profile, activity history, goals | Prehab Coach recommender | Daily suggestion | Company claim | [R] | [S24] [S26] |
| "Too challenging" (user judgment) | User taps Modify | Alternate exercise, same schedule | Known | [O] | [S3] |
| "Feels easy" / "gentler start" | User moves along the path | New program | Known | [O] | [S11] [S14] |
| Pain, effort, readiness during sessions | No rule found | No change | Not seen in 74 screens | [O] | [S1] |

**Assessment:** Prehab is a well-organized content library with an intake router and, since 2026, a recommender. Its adaptivity works at the level of choosing a program. Session-level dose changes from effort or pain feedback, which is PainLess's core, are not shown or specifically claimed [I].

### 4.6 Monetization & paywall

| Plan | Price | Trial / refund | Evidence | Source |
|---|---|---|---|---|
| Annual | $199.99/yr = $16.67/mo ("Save 66%" against $49.99 × 12) | 7-day free trial, annual only | [O] / [R] | [S3] [S2] [S4] |
| Monthly | $49.99/mo | "Does Not Include FREE Trial" | [O] / [R] | [S3] [S7] [S4] |
| BFCM 2026 | $149.99 for year one, then $199.99 | No trial; 30-day money-back guarantee | [O] | [S7] |
| Other SKUs | $34.99 Legacy Monthly; $9.99/mo; $79.99/yr | Usage unknown | [O] | [S3] |
| Terms | $199/yr, $49/mo | No partial refunds; "strict no-refund policy during promotional offers"; store credit within 30 days | [O] | [S19] |
| Clinician / enterprise | $189 or $289/yr per clinician; enterprise priced per covered population | — | [O] | [S21] [S17] |

- **Paywall placement:** a near-hard gate after account creation and before personalization. The annual plan is framed with a trial timeline, a monthly-equivalent price and testimonials, while the $49.99 monthly price mostly acts as an anchor [O] [S1] [R] [S2] [I].
- **Billing complaints:** a 2026 one-star review headlined "Pattern of Deceptive Free Trial Presentation" describes a $49 charge after acting on a "Start Your 7-Day Free Trial" banner [R] [S4].
- **Other levers:** web checkout coupons [O] [S7], HSA/FSA through Truemed [O] [S4] and $25 referral credits [O] [S19]. Before 2022 the old app sold "$149 per Program"; the 2022 relaunch moved to subscriptions and added the BodyScan [O] [S18].
- **Revenue conflict:** ScreensDesign gives $21.5k/mo and $45k/mo on two pages; AppGoblin gives under $10k/mo [R] [S1] [S2] [S28]. 12,000+ subscribers at $150–200/yr implies roughly $1.8–2.4M gross a year [R] [S25] [I]. I trust the subscriber claim more: trackers see only store purchases, and Prehab sells heavily through web checkout (a Stripe SDK was detected) [I] [S28].

### 4.7 Integrations
- **Health data:** no Apple Health or Google Fit integration is advertised [I]. The privacy label lists "Health & Fitness: Fitness" data collected [O] [S3]. The Play data-safety section says "Data isn't encrypted" [O] [S5].
- **Stack:** Flutter, Mixpanel, RevenueCat + RevenueCatUI and Stripe, per an SDK scan [R] [S28]. The website config exposes Google Analytics, Meta Pixel, HubSpot and Tolt (affiliate tracking) [O] [S17].
- **Partners and channels:** Truemed [O] [S4]; Prehab Professional ↔ Patient Portal, with SMS for provider-assigned programs [O] [S20] [S19]. No wearables found [I].

### 4.8 Safety, clinical & compliance
- **Disclaimers:** "for informational purposes only and does not constitute professional medical advice, diagnosis, treatment"; "not for medical emergencies… call 9-1-1" [O] [S3] [S19].
- **Screening:** there is no red-flag screening, yet Rehab programs explicitly target people with 5+/10 pain and no triage is visible [O] [S1] [S11] [I].
- **Clinicians:** all content is authored and filmed by DPTs. CEO Michael Lau (PT, DPT, CSCS) leads Low Back and Knee Rehab; Arash Maghsoodi leads Shoulder Rehab [O] [S11] [S12] [S13] [S22]. The consumer app offers no live clinician access [I]. A separate cash-pay clinic operates in Culver City [O] [S23].
- **HIPAA:** Prehab is a business associate only for provider-assigned programs; de-identified data may be used "without restriction" [O] [S20]. No FDA claim [I].
- **Outcome claims:** "survey of current app members conducted in March 2024, with 506 responses": 93% "got out of pain", 91% improved mobility, 83% returned to limited activities [O] [S8] [S7]. Other claims: "99.3% Success Rate" with no method [O] [S9] and "Save an average of $2,800" [O] [S3]. The survey covered only current members, used self-report and had no baseline or control, so survivorship bias is likely [I].

### 4.9 Metrics they likely optimize
- **North star:** active paid subscribers, the company's own headline figure ("12,000+") [R] [S25] [I].
- **Funnel inputs:** trial starts on the annual plan → BodyScan completion → program starts → trial-to-paid conversion [I] [S1].
- **Engagement inputs:** weekly sessions against target ("3 of 4"), reminder opt-in, Coach opens [I] [S1] [S24].
- **Reputation:** rating prompts after sessions feed the 4.8★ average [I] [S1].
- **Channel and B2B:** web-checkout share and referrals [I] [S7] [S19]; clinicians and patient-portal monthly users [R] [S25].

## 5. Strengths, weaknesses, openings for PainLess
**Strengths**
- DPT credibility at scale: 4,000+ videos, 56 programs, 4.8★ from 1,715 ratings, and a 3M+ social audience as a low-cost acquisition channel [O] [S3] [S10] [R] [S25].
- Public pain-band routing and a named Rehab → Prehab → Performance path with weekly goals [O] [S11] [S14].
- A polished player: Class/Exercise modes, hands-free mode, an alternate for every exercise, a custom builder [O] [S1] [S3] [R] [S4].
- A B2B2C flywheel, with clinicians pushing patients into the same app, plus HSA/FSA and enterprise channels [R] [S25] [O] [S4] [S17].

**Weaknesses**
- Billing trust: "The app is systematically misleading users about when the free trial applies" (Apr 2026) [R] [S4]. Trustpilot is about 2.5/5 [R] [S31].
- Logging gaps: "watching the exercise video marks it complete automatically… doesn't seem to support exercises multiple times per day". Users request "a rep & set counter… a calendar" (Oct–Nov 2026) [R] [S6].
- Android reliability: "frequently won't open at all" (Sep 2026) [R] [S6].
- No dose adaptation: regression is a manual swap or program switch [O] [S1] [S14].
- A paywall before personalization, and celebration screens that take several taps to get past (03:23–03:35) [O] [S1] [R] [S2].
- $49.99/mo is far above $8.99–12.99/mo rivals [O] [S32] [S29].

**Openings for PainLess**
1. **Close the loop inside a session.** Ask about pain and effort/RIR (reps in reserve) after sets, and adjust the next dose (sets, load, range, tempo) within the same program, showing why it changed [I] [S1].
2. **Replace a one-time pain band with ongoing pain monitoring.** For example: progress when session pain stays at or below the user's acceptable level and settles within 24 h; otherwise hold or deload [I] [S11].
3. **Add a one-tap "flare" mode** that deloads and re-checks in 24–48 h without restarting at Week 1 [I].
4. **Log real strength work** (sets/reps/load/RIR) with undoable completion, multiple bouts a day and a calendar, which Prehab reviewers ask for [R] [S6].
5. **Show value before the paywall**, with intake plus a test-retest first, and apply one trial rule to every plan [R] [S4] [O] [S17].
6. **Screen for red flags before high-pain users start**, instead of routing 5+/10 pain straight into Rehab programs [O] [S11].
7. **Measure outcomes continuously** with baseline and weekly pain/function scores, rather than surveying current members once [O] [S8] [I].

## 6. Gaps & unknowns
- **The recording is old.** The only screen-level source is from Nov 2024, while the live app is v4.67.1 (Nov 22, 2026). The 2026 onboarding (mini-session, Coach, generated plans) was not observed screen by screen [O] [S1] [S3].
- **BodyScan wording is unknown.** The goal options and the existence or scale of a pain question are not legible; the pain band is inferred from program pages [I].
- **Prehab Coach mechanics are unknown**: whether it is chat-based or changes doses. Only the press release and trend coverage were available [R] [S24] [S26].
- **Other product unknowns:** whether the paywall can be dismissed, whether a free tier exists, how weeks unlock, and whether there is any HealthKit integration.
- **Hosts I could not reach (not worked around):**
  - appadvice.com: proxy 502 "connect_unreachable".
  - support.theprehabguys.com: unreachable; I used search snippets [S27].
  - insider.fitt.co: not allowlisted; I used search summaries [S24] [S25].
  - theprehabguys.com: the pitch-deck and PR PDFs and the mini-session demo's JS bundles return 404.
- **No legacy Prehab app found.** id1477712207 is Curovate, not Prehab [O] [S29]. The pre-2022 Prehab app (30 programs, $149 per program) is no longer listed [O] [S18].
- **Unresolved conflicts:**
  - Revenue: $21.5k, $45k or under $10k/mo.
  - Subscribers: 12,000+ vs "tens of thousands".
  - Founding year: 2015 vs 2016.
  - Library counts: 130+ vs 170+ workouts; 4,000+ vs 3,000+ exercises (the older numbers appear on the stale Play listing).
  - Refunds: the 30-day guarantee vs the Terms' no-refund rule.

## Sources
- [S1] ScreensDesign: Prehab onboarding, paywall & UX flow (74 timestamped screens, video uploaded 2024-11-04): https://screensdesign.com/apps/prehab-physical-therapy-pain/ (accessed 2026-12-01; third-party)
- [S2] ScreensDesign Showcase: Prehab UI breakdown: https://screensdesign.com/showcase/prehab-physical-therapy-pain (accessed 2026-12-01; third-party)
- [S3] App Store: Prehab: Physical Therapy, Pain (description, in-app purchases, version history, privacy label): https://apps.apple.com/us/app/id1626839977 (accessed 2026-12-01; official)
- [S4] App Store: Ratings & Reviews and developer responses for id1626839977: https://apps.apple.com/us/app/id1626839977 (accessed 2026-12-01; user-review)
- [S5] Google Play: Prehab: Physical Therapy, Rehab: https://play.google.com/store/apps/details?id=com.prehabguys.prehabapp (accessed 2026-12-01; official)
- [S6] Google Play: user reviews for com.prehabguys.prehabapp: https://play.google.com/store/apps/details?id=com.prehabguys.prehabapp (accessed 2026-12-01; user-review)
- [S7] The Prehab App homepage (served as the BFCM 2026 sale page, with FAQ): https://theprehabguys.com/ (accessed 2026-12-01; official)
- [S8] Prehab access page (March 2024 survey, 506 responses): https://theprehabguys.com/access (accessed 2026-12-01; official)
- [S9] Prehab new membership page: https://theprehabguys.com/new-membership/ (accessed 2026-12-01; official)
- [S10] All programs (56): https://theprehabguys.com/programs/ (accessed 2026-12-01; official)
- [S11] Low Back Rehab program: https://theprehabguys.com/program-low-back-rehab/ (accessed 2026-12-01; official)
- [S12] Knee Rehab program: https://theprehabguys.com/program-knee-rehab/ (accessed 2026-12-01; official)
- [S13] Shoulder Rehab program: https://theprehabguys.com/program-shoulder-rehab/ (accessed 2026-12-01; official)
- [S14] Low Back Prehab program: https://theprehabguys.com/program-low-back-prehab/ (accessed 2026-12-01; official)
- [S15] Knee Prehab program: https://theprehabguys.com/knee-prehab-program/ (accessed 2026-12-01; official)
- [S16] Full Body Mobility program: https://theprehabguys.com/program-full-body-mobility/ (accessed 2026-12-01; official)
- [S17] Prehab Enterprise: the Prehab App for populations (mini-session demo, page config): https://theprehabguys.com/enterprise/app (accessed 2026-12-01; official)
- [S18] Prehab VIP page (2022 relaunch, old vs new app): https://theprehabguys.com/vip/ (accessed 2026-12-01; official)
- [S19] Terms of Use: https://theprehabguys.com/terms-conditions/ (accessed 2026-12-01; official)
- [S20] Privacy Policy (last modified July 2026): https://theprehabguys.com/privacy-policy/ (accessed 2026-12-01; official)
- [S21] Prehab Professional (HEP platform pricing): https://theprehabguys.com/professional (accessed 2026-12-01; official)
- [S22] About Prehab (mission, team): https://theprehabguys.com/about/ (accessed 2026-12-01; official)
- [S23] Prehab Physical Therapy clinic FAQ: https://theprehabguys.com/clinic (accessed 2026-12-01; official)
- [S24] Press release: "Prehab Launches Prehab Coach, an AI-Powered Personalized Health Guide…" (Mar 18, 2026; read via WebSearch, host not reachable): https://insider.fitt.co/press-release/prehab-launches-prehab-coach-an-ai-powered-personalized-health-guide-built-on-eight-years-of-clinical-content/ (accessed 2026-12-01; third-party)
- [S25] Press release: "Prehab Launches Rebuilt Clinical Platform…" (Feb 25, 2026; read via WebSearch): https://insider.fitt.co/press-release/prehab-launches-rebuilt-clinical-platform-bridging-consumer-health-and-professional-physical-therapy/ (accessed 2026-12-01; third-party)
- [S26] TrendHunter: Prehab Coach: https://www.trendhunter.com/trends/prehab-coach (accessed 2026-12-01; third-party)
- [S27] Prehab support: "How do I find the right program for me" (search snippet only): https://support.theprehabguys.com/how-do-i-find-the-right-program-for-me (accessed 2026-12-01; official)
- [S28] AppGoblin: Prehab app and SDK scan (via WebSearch): https://appgoblin.info/apps/1626839977/sdks (accessed 2026-12-01; third-party)
- [S29] App Store: Physical Therapy: ACL & Knee (Curovate), id1477712207: https://apps.apple.com/us/app/id1477712207 (accessed 2026-12-01; third-party)
- [S30] Built In: Prehab company profile (via WebSearch): https://builtin.com/company/prehab (accessed 2026-12-01; third-party)
- [S31] Trustpilot: The Prehab Guys (via WebSearch): https://uk.trustpilot.com/review/theprehabguys.com (accessed 2026-12-01; user-review)
- [S32] App Store: Adapted: Prehab & Mobility (Get Convey Inc.), id6756030925: https://apps.apple.com/us/app/id6756030925 (accessed 2026-12-01; third-party)
