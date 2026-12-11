# PRISM: The Knee Pain App: competitor teardown
> As of 2026-12 · Researched by Claude for PainLess · Overall confidence: Low-Medium (the adaptation claims, prices, policies, release notes and six in-app screenshots are first-party and current, but no onboarding screen, rating prompt or threshold is visible anywhere, and the FAQ answers, preview video and Play screenshots sit on hosts this session could not reach)

**Name clash.** Hinge Health sells an unrelated employer benefit also called "PRISM" [O] [S22]. Everything below is about the consumer iOS/Android app sold by PRISM Health and Wellness, LLC. Sources about Hinge's PRISM, PRISM Physical Therapy clinics and other "Prism" apps were excluded (§6).

## 1. Snapshot

| Field | Detail | Evidence | Source |
|---|---|---|---|
| Company / HQ / Founded | PRISM Health and Wellness, LLC, the seller on both stores, based in Redondo Beach, CA (developer address; California arbitration; US-only). PRISM names its founder and CEO as Dr. Jesse Phillips, a DPT and Board-Certified Sports Clinical Specialist with "10+ Years NBA Experience". Founding date unknown; the legal documents are dated Sep 26, 2025 | [O] / [I] | [S17] [S10] [S6] [S13] |
| Platforms | iPhone (iOS 15.1+, 111 MB, English) and Android 7.0+. Play listing first published **Feb 6, 2026**; iOS **1.0 on Mar 5, 2026**. Current: iOS 2.0.5 (Oct 11), Android 2.0.0 (Oct 9). No web app | [O] | [S1] [S2] [S17] |
| Sales channel | Direct-to-consumer subscriptions "billed through Apple and Google", though the privacy policy also lists Stripe. An "Employers" page exists, but it renders only in the browser and could not be read | [O] / [I] | [S10] [S11] [S16] |
| Target user | "active adults with knee pain, arthritis, mobility issues, joint stiffness, weakness or balance deficits who want to stay independent". The Disclaimer limits use to adults 18+ with "chronic, activity-related, or age-related knee pain", who are "not recovering from surgery or managing acute trauma". Reviewers include someone "in my 70s" and a grandchild buying for grandparents | [O] / [R] | [S5] [S9] [S4] |
| Pricing & trial | **Stores:** PRISM Monthly $9.99, PRISM Yearly $79.99 (Play: "$9.99 - $79.99 per item"). **Website conflicts:** $11.99/mo, $99/yr. Free: "Try four exercises free—no account needed". A free trial is advertised, length unpublished. "No refunds are offered". I trust the store prices, since they are what is charged in-app | [O] | [S1] [S17] [S7] [S2] [S3] [S10] |
| Ratings & review count | iOS **5.0★ from 27 ratings**, with 10 written reviews, all 5★, dated Mar 11 to May 15, 2026 (7 of them between Mar 11 and Mar 19). Play shows no average; 4 reviews (three 5★, one 1★). Both the rating count and prices match a copy saved on Dec 1 | [O] / [R] | [S1] [S4] [S19] |
| Scale signals | Play: **500+ downloads** (the page data holds 688). A tracker places it outside the US top 30. No revenue, user or funding figures. A very small app | [O] / [R] / [I] | [S17] [S21] |
| Regulatory status | "strictly a wellness support tool"; "not HIPAA-compliant". No FDA claim. App Store: "Infrequent Medical Treatment information" | [O] | [S9] [S1] |
| Positioning one-liner | "The Adaptive Knee Pain App. Created by an NBA Physical Therapist"; "the in-home knee health app that adapts to your pain and difficulty after every movement"; "No equipment. No guesswork." | [O] | [S3] [S5] [S1] |

## 2. Onboarding teardown
### 2.1 Summary metrics

| Metric | Value | Evidence | Source |
|---|---|---|---|
| Total steps/screens | **Unknown.** None of the six screenshots shows onboarding. The flow was reworked five times in 2026: 1.0.10 (May 7), 1.1.1 (May 20), 1.1.2 (Jun 2, free exercises), 1.1.4 (Jun 12, "account and subscription setup") and 2.0.0 (Aug 13, "A simpler setup for new users") | [O] | [S2] [S3] |
| Time to complete | Unknown; no recording or walkthrough is reachable | [O] | [S3] |
| Account creation position | Since 2.0, **after** the free sample ("no account needed"). The account holds name, email, age, gender and zip | [O] / [I] | [S2] [S11] |
| Paywall position + type | Subscription with free trial ("START YOUR FREE TRIAL"; "Start Your Free Trial Today"). Most likely shown after the fourth free exercise, together with account setup. A hard gate on the program after a 4-exercise sample [I]. Trial length unknown | [O] / [I] | [S3] [S5] [S2] |
| Permission prompts | Notifications (push since Apr–May 2026; placement unknown). Photos: both privacy labels list photos, probably for the Home avatar [I]. No Apple Health, Google Fit or camera evidence | [O] / [I] | [S2] [S1] [S18] [S3] |
| Safety/medical screening | "automated red flag symptom prompts that notify users when to seek in-person care". The Terms exclude under-18s, "post-operative patients, individuals with acute trauma, or those with complex neurological disorders". Whether onboarding asks about these is unknown | [O] / [I] | [S9] [S10] |
| Time to first workout/value | Probably a free exercise within minutes, before any account. Unverified | [I] | [S2] |
| Personalization inputs collected | "Self-reported condition type", age, gender, zip; then "Pain scores and exertion scores" and "difficulty ratings" during use. Condition options probably mirror the site's list (pain, arthritis, stiffness, mobility, weakness, balance) [I]. No goal, equipment, schedule or baseline-function question evidenced | [O] / [I] | [S11] [S5] |

### 2.2 Screen-by-screen
The only screen-level evidence is the App Store's six iPhone screenshots and the poster frame of its preview video. The video itself sits on a blocked host (§6). They are marketing captures of in-app screens, numbered here in listing order; **none is an onboarding screen**, so the order of use is inferred [I]. The Progress Tracker's "Jul 20 – Jul 26" runs Monday to Sunday, which fits July 2026, so the set was probably refreshed for the 2.0 rebuild [I].

| # | Screen | Asks / shows | Input type | Data captured → what it drives | Friction / UX note | Evidence | Source |
|---|---|---|---|---|---|---|---|
| P | Preview video poster | PRISM logo, "The Adaptive Knee Pain App" on teal | — | — | Video content not viewable | [O] | [S3] |
| 1 | Exercise: "Standing Body-on-Knee Flexion" | Caption "THE ADAPTIVE KNEE PAIN APP / Created by an NBA Physical Therapist". Header "PRISM Knee", back, heart. "Phase Progress · 47% Complete" bar. Video of a clinician coaching a model at a chair. **"Sets & Reps" steppers: Sets 1, Reps 10**, minus buttons greyed, plus active. "About This Exercise: Set-up: Stand with your foot on a chair or step and support nearby. Action: Move your body forward and drive…". "Next" button | Steppers, tap Next | Sets/reps (logged or adjusted, unclear) → volume; Next → rating step (inferred) | A chair serves as step and support, the only "equipment" | [O] / [I] | [S3] |
| 2 | Exercise: "Standing Soleus Stretch, Forward Step" | Caption "FOLLOW ALONG STEP BY STEP". Phase Progress 77%. Heart filled (favourited). **Sets 2, Reps 5**, here minus active and plus greyed. Set-up "Stride stance, bend rear knee slightly." Action "Step your front foot forward and backward." | Steppers, heart, Next | Favourite → Favorites tab | The greyed buttons imply per-exercise min/max bounds on sets and reps [I] | [O] / [I] | [S3] |
| 3 | Exercise + **"Program Adapted" overlay** | Caption "PRISM ADAPTS TO YOU". "Dynamic Balance: Single Leg, Overhead Reaches", Phase Progress 33%. Modal with brain icon: **"Program Adapted / Based on your pain and difficulty feedback / Continue"**. Set-Up: "Stand on your affected leg." Action: "While maintaining your balance, reach forward as far as you can and then overhead as far as you can." | Tap Continue | Shows the output of a rating that already happened | The notice does not say what changed or by how much | [O] | [S3] |
| 4 | Exercise: "Seated Quad Set" | Caption "NO EQUIPMENT REQUIRED". Phase Progress 21%. **Sets 2, Reps 10** (minus greyed). Set-up "Sit comfortably with leg straight and heel resting." Action "Tighten the front of your thigh to straighten your knee." | Steppers, Next | Sets/reps | An isometric hold is dosed in reps; no hold-time field shown | [O] | [S3] |
| 5 | PRISM AI chat | Caption "GET GUIDANCE ANYTIME". Header "PRISM AI", trash icon. User: "Can you help me with my quad set exercise?" Reply: "Absolutely! For the quad set, sit comfortably with your knee extended… hold that contraction for a few seconds… **If you feel any pain, remember to rate it in the app so PRISM can**…" (cut off). Field "Ask PRISM AI anything…" | Free text, keyboard | Chat text → OpenAI API; may be logged | The AI points back to the rating loop rather than changing the plan itself | [O] | [S3] [S11] |
| 6 | Home | Caption "START YOUR FREE TRIAL". "Good evening, [first name]", avatar, search. Card **"PRISM PROGRESS · 3 Active Weeks · 2 more sessions this week"** with a "3 Weeks" ring. Program card **"PRISM Knee · Start Program → · 3 phases · 2x / week"**. **"Progress Tracker"**, week "Jul 20 – Jul 26" with arrows, toggles **Pain, RPE, Exercise Volume**, 0–10 y-axis, Mon–Sun line chart, share icon. Bottom bar: Home, centre PRISM logo button, Favorites | Tap card, toggles, week arrows, share | Weekly pain/RPE/volume → feedback to the user; active weeks → streak | Demo data shows pain 10/10 on Monday falling to 4 by Sunday, with daily points despite a 2x/week plan | [O] / [I] | [S3] |

**Steps known only from text (no screen seen)**

| Step | What is known | Evidence | Source |
|---|---|---|---|
| Setup | "A simpler setup for new users" (2.0); content unknown | [O] | [S2] |
| Intake | Condition type, age, gender, zip collected; screens and wording unseen | [O] / [I] | [S11] |
| Free sample | Four exercises, no account, "see how PRISM adapts based on your feedback" (1.1.2) | [O] | [S2] |
| Rating prompt | Pain and difficulty "after every movement"; control type, wording and scale labels unseen | [O] | [S5] |
| Account + subscription | Bundled "account and subscription setup"; Firebase handles authentication | [O] | [S2] [S11] |
| Red-flag prompt | Exists per the disclaimer; trigger and wording unseen | [O] | [S9] |

### 2.3 Onboarding flow diagram
Mostly inferred from release notes and policies; nodes marked "inferred" have no screen evidence.

```mermaid
flowchart TD
  A1["Install and open"] --> A2["Simpler setup for new users, content unknown"]
  A2 --> A3["Intake: condition type, age, gender, zip (inferred position)"]
  A3 --> F1["Free exercise, no account (4 in total)"]
  F1 --> R1["Rate pain and difficulty (wording unseen)"]
  R1 --> D1{"Red-flag answer? (inferred trigger)"}
  D1 -->|"yes"| X1["Prompt to seek in-person care"]
  D1 -->|"no"| D2{"Too hard or uncomfortable?"}
  D2 -->|"yes"| G1["Program Adapted: gentler option"]
  D2 -->|"no"| N1["Next exercise"]
  G1 --> N1
  N1 --> D3{"Four free exercises done?"}
  D3 -->|"no"| F1
  D3 -->|"yes"| P1["Account and subscription setup (inferred position)"]
  P1 --> P2["Free trial, then 9.99 USD per month or 79.99 USD per year"]
  P2 --> H1["Home: PRISM Knee, 3 phases, 2x per week"]
  H1 --> S1["Start Program: first paid session"]
```

### 2.4 Onboarding patterns worth noting
- **The sample is the mechanic.** Four exercises, with the rate-and-adapt loop, come before any account or payment [O] [S2]. That is the opposite of [P]rehab's pay-first flow, and it demos exactly what PainLess sells [I].
- **Onboarding is still being reworked.** Five onboarding or setup changes in four months suggest sign-up or conversion trouble [O] [S2] [I].
- **The intake is thin:** no evidence of a baseline function measure, goals, a schedule or contraindication questions. The weekly pain line is the only outcome view [O] [S11] [S3] [I].
- **Eligibility lives in legal text.** The Terms say the app is "not designed for post-operative patients", while the FAQ asks "Can I use PRISM after knee surgery or a knee replacement??" (answer unreadable). Unless onboarding asks, users self-screen [O] [S10] [S8] [I].
- **Older users need large type.** A 1★ Play review (Apr 2026): "Font too faint for me to read. they should know people with knee trouble likely also have vision trouble." The developer replied that it "increased the font size", and 1.0.10 added "Larger text for readability" [R] [S19] [O] [S2].
- **A data-stance contradiction.** The app collects condition type and pain scores, yet "Users agree not to enter confidential personal or medical data into the app" [O] [S9] [S11].

## 3. Core workflows
### 3.1 Daily session loop
Home shows the "PRISM Knee" card ("Start Program", "3 phases", "2x / week") and a weekly target ("2 more sessions this week") [O] [S3]. Each exercise screen has a phase-progress bar, a clinician-led video, bounded Sets and Reps steppers, set-up/action text and "Next" [O] [S3]. The user rates pain and difficulty "after every movement" [O] [S5] [R] [S20]. If that triggers a change, a "Program Adapted" overlay appears [O] [S3]. PRISM AI is one tap away for form questions [O] [S1] [S3]. The end of a session is not shown; Home counts "Active Weeks" [O] [S3] [I]. Session length is unpublished (the FAQ answer could not be read) [O] [S8].

```mermaid
flowchart TD
  H1["Home: PRISM Knee card, 2 more sessions this week"] --> S1["Start Program"]
  S1 --> E1["Exercise screen: video, sets and reps, set-up and action"]
  E1 --> Q1{"Question about form?"}
  Q1 -->|"yes"| AI["PRISM AI chat"]
  AI --> E1
  Q1 -->|"no"| N1["Tap Next"]
  N1 --> R1["Rate pain and difficulty (control unseen)"]
  R1 --> D1{"Engine changes the plan?"}
  D1 -->|"yes"| M1["Program Adapted overlay, Continue"]
  D1 -->|"no"| E2["Next exercise"]
  M1 --> E2
  E2 --> E1
  E2 --> W1["Session done: Active Week counted (inferred)"]
  W1 --> T1["Progress Tracker: pain, RPE, volume"]
```

### 3.2 Autoregulation loop
**Finding: PRISM claims a per-exercise pain and effort loop, the closest consumer analogue to PainLess, but it adapts the exercise, not a load.** The stated rules are quoted in §4.5: pain and difficulty feedback after every exercise, a "gentler option" when something is "too difficult or uncomfortable", and changes "in real-time" [O] [S1] [S5].

**Inputs.** The privacy policy lists "Pain scores and exertion scores", and separately "difficulty ratings" [O] [S11]. The Progress Tracker plots **Pain** and **RPE** on a **0–10** axis, so both are probably 0–10 ratings [O] [S3] [I]. Whether difficulty, exertion and RPE are one input or two, and the question wording, are unknown [I]. Fractional daily points in the demo chart (pain about 7.5) suggest averages of per-exercise ratings [I] [S3].

**Outputs.**
1. A "gentler option", meaning an easier exercise variant [O] [S1].
2. "Personalize exercise progressions", meaning harder variants or later phases [O] [S11].
3. A "Program Adapted" overlay [O] [S3].
4. Possibly sets and reps. The steppers stop at different limits per exercise (minus greyed at 1 set in one, plus greyed at 2 sets in another), so the dose seems to move within set bounds [O] [S3] [I].

**Not found:** changes to load, tempo, range of motion or hold time; any equipment; any published threshold [O] [S1] [S5] [I].

```mermaid
flowchart LR
  I1["Pain score, probably 0-10"] --> E1["Adaptive Intelligence Engine"]
  I2["Difficulty or exertion, plotted as RPE 0-10"] --> E1
  I3["What you complete"] --> E1
  E1 --> O1["Gentler variant if too hard or uncomfortable"]
  E1 --> O2["Progression: harder variant or phase advance (rule unknown)"]
  E1 --> O3["Sets and reps within per-exercise bounds (inferred)"]
  E1 --> O4["Program Adapted overlay"]
  E1 --> O5["Red-flag prompt to seek care"]
  G1["Not found: load, equipment, thresholds"] -.-> E1
```

### 3.3 Pain flare / regression handling
**Verdict: automatic regression on in-session pain is a stated rule; flare handling between sessions is unknown.**
- **In session:** "too difficult or uncomfortable" leads to an automatic adjustment and a "gentler option" [O] [S1]. Earlier store copy, seen only through a search index, said PRISM "gives you a safer, easier option" when an exercise "feels too painful or too difficult" [R] [S20]. A reviewer in their 70s: "I like that the exercises adjust based on my pain level" [R] [S4].
- **Escalation:** "automated red flag symptom prompts that notify users when to seek in-person care" [O] [S9] and "non-urgent automated alerts based on user responses" [O] [S11]. A Yelp "provider directory integration" is listed among processors, which suggests a find-a-clinician step after an alert [O] [S11] [I]. Emergency copy: "If you experience symptoms such as chest pain… stop immediately and seek emergency medical care" [O] [S9].
- **Unknown:** what pain level triggers a red flag versus a gentler option; whether a flare resets the phase or holds it; any next-day soreness check, rest-day rule or deload week. The FAQ question "What happens if my knee pain gets worse during an exercise?" exists, but its answer loads from a blocked host [O] [S8] [I].
- **Within-program regression only.** All evidence points to swapping variants inside "PRISM Knee"; there is no evidence of switching to a different, gentler program [I] [S3] [S7].

```mermaid
flowchart TD
  P1["Exercise hurts or feels too hard"] --> R1["User rates pain and difficulty"]
  R1 --> D1{"Red-flag pattern? (trigger unknown)"}
  D1 -->|"yes"| A1["Prompt: seek in-person care"]
  A1 --> A2["Provider directory via Yelp (inferred)"]
  D1 -->|"no"| D2{"Too hard or uncomfortable?"}
  D2 -->|"yes"| A3["Automatic gentler option, Program Adapted"]
  D2 -->|"no"| A4["Continue or progress"]
  Z1["Unknown: next-day check, deload, phase reset"]
```

### 3.4 Program completion & progression
The core program is **"PRISM Knee": 3 phases at 2 sessions a week** [O] [S3]. The site calls it the "PRISM 3-Phase Path", followed by "Functional Programs", and the pricing page lists "3-Phase PRISM Program" and "Functional Programs" as separate features [O] [S5] [S7]. Since 2.0 there are "New progress visuals for every Functional Program" [O] [S2]. Each exercise screen shows "Phase Progress" as a percentage (21%, 33%, 47%, 77% across screenshots) [O] [S3]. Completion counts toward progression ("what you complete") [O] [S6]. Phase names and lengths, the rule for advancing a phase, and what the Functional Programs are all remain unknown. Site image layers named "Lunge" and "Triangle squat" and a testimonial about getting "back to doing" squats and lunges hint at task-based programs [O] [S5] [S12] [I]. Nothing suggests programs beyond the knee or any load-bearing progression [I].

```mermaid
flowchart LR
  P1["PRISM Knee: Phase 1"] -->|"phase progress 100 percent (rule unknown)"| P2["Phase 2"]
  P2 --> P3["Phase 3"]
  P3 --> F1["Functional Programs, each with progress visuals"]
  R1["Pain and difficulty ratings"] -.-> P1
  R1 -.-> P2
  R1 -.-> P3
```

### 3.5 Re-engagement & retention mechanics
Mechanics found:
- Push notifications (1.0.7 Apr 7 "Enhanced push notifications"; 1.0.10 May 7 "Push notifications") [O] [S2].
- "Active Week streak tracking" (1.0.10), shown as "3 Active Weeks" with "2 more sessions this week" [O] [S2] [S3].
- The Progress Tracker with a share button [O] [S3].
- Favorites [O] [S3].
- A newsletter sign-up page ("Join our group for updates!") [O] [S14].
- Developer replies to every Play review [O] [S19].

The weekly streak counts weeks, not days, which suits a 2x/week therapeutic plan [I]. Neither store copy shows community features, badges or referrals [I] [S1] [S17]. There has been no release since Oct 11 after 24 iOS releases in seven months, which could mean slower development [O] [S2] [I].

```mermaid
flowchart LR
  N1["Push notification"] --> H1["Home: Active Weeks, sessions left this week"]
  H1 --> S1["Session with ratings"]
  S1 --> T1["Progress Tracker: pain trending down"]
  T1 --> X1["Share"]
  S1 --> W1["Active Week kept"]
  W1 --> N1
```

## 4. Work-backwards PRD
### 4.1 Users & jobs to be done

| Segment | Job to be done | Evidence | Source |
|---|---|---|---|
| Older adult with chronic or arthritic knee pain | "help with their daily pain management"; "easier to walk and do my daily activities"; "stay independent" | [R] / [O] | [S4] [S5] |
| Family caregiver | "I've found personalized, at home care for them [grandparents]" | [R] | [S4] |
| Former athlete or weekend warrior with an old injury | Manage "chronic knee pain without the constant back and forth to a clinic"; get "back at 100%" | [R] | [S4] |
| PT-referred patient | "This app was recommended by a PT to me" | [R] | [S4] |
| Person priced out of PT | "a personally curated product for a fraction of the cost" | [R] | [S4] |
| Employer (planned) | An "Employers" page exists; offer unknown | [O] / [I] | [S16] |

### 4.2 Feature inventory (by tier)

| Area | Feature | Free / Paid / Clinical tier | Evidence | Source |
|---|---|---|---|---|
| Sample | Four exercises with adaptive feedback, no account | Free | [O] | [S2] |
| Program | "3-Phase PRISM Program" (PRISM Knee, 2x/week) | Paid | [O] | [S7] [S3] |
| Program | "Functional Programs" with progress visuals | Paid | [O] | [S7] [S2] |
| Adaptation | "Adaptive Intellignce" [sic]: pain/difficulty ratings → gentler option or progression | Free sample + Paid | [O] | [S7] [S1] [S2] |
| Player | Clinician video, sets/reps steppers, set-up/action text, favourites | Paid (sample free) | [O] | [S3] |
| AI | PRISM AI chat (OpenAI API); "improved" in 2.0 | Paid (free access unknown) | [O] | [S7] [S11] [S2] |
| Progress | Progress Tracker (Pain, RPE, Exercise Volume), Active Week streak, share | Paid | [O] | [S7] [S3] [S2] |
| Safety | Red-flag prompts, non-urgent alerts, provider directory (Yelp) | Unknown | [O] / [I] | [S9] [S11] |
| Clinical | No clinician access, no HIPAA, no clinician portal | — | [O] | [S9] [S11] |
| B2B | Employers page (content unreadable) | Unknown | [O] | [S16] |

### 4.3 Information architecture
- **Bottom bar:** Home · centre PRISM logo button (its action is unknown; probably start session or PRISM AI) · Favorites [O] [S3] [I]
- **Home:** greeting + avatar · search · PRISM Progress (Active Weeks, sessions left) · program card (Start Program, phases, frequency) · Progress Tracker (week picker, Pain/RPE/Exercise Volume toggles, share) [O] [S3]
- **Exercise screen:** back · "PRISM Knee" · heart · Phase Progress · video · Sets & Reps · About This Exercise · Next → rating (inferred) → "Program Adapted" overlay [O] [S3] [I]
- **PRISM AI:** back · clear-chat (trash) · message list · "Ask PRISM AI anything…" [O] [S3]
- **Profile, settings, subscription management, Functional Programs list:** not seen [I]

### 4.4 Inferred data model
```mermaid
erDiagram
  USER ||--o| INTAKE : "completes"
  USER ||--o{ SUBSCRIPTION : "pays"
  USER ||--o{ ENROLLMENT : "enrolls"
  PROGRAM ||--o{ ENROLLMENT : "has"
  PROGRAM ||--|{ PHASE : "contains"
  PHASE ||--|{ PHASE_EXERCISE : "lists"
  EXERCISE ||--o{ PHASE_EXERCISE : "used_in"
  EXERCISE ||--o{ EXERCISE_VARIANT : "regresses_or_progresses_to"
  ENROLLMENT ||--o{ SESSION : "logs"
  SESSION ||--|{ EXERCISE_LOG : "contains"
  EXERCISE_LOG ||--o| ADAPTATION_EVENT : "triggers"
  EXERCISE_LOG ||--o| RED_FLAG_ALERT : "may_raise"
  USER ||--o{ AI_MESSAGE : "sends"
  USER ||--o{ FAVORITE : "saves"
  USER ||--o{ ACTIVE_WEEK : "earns"
  USER {
    string user_id PK
    string email
    string name
    int age
    string gender
    string zip
  }
  INTAKE {
    string intake_id PK
    string user_id FK
    string condition_type
  }
  SUBSCRIPTION {
    string subscription_id PK
    string user_id FK
    string plan
    string store
    date trial_end
  }
  PROGRAM {
    string program_id PK
    string kind
    int sessions_per_week
  }
  PHASE {
    string phase_id PK
    string program_id FK
    int phase_number
  }
  ENROLLMENT {
    string enrollment_id PK
    string user_id FK
    string program_id FK
    string current_phase_id FK
    float phase_progress
  }
  EXERCISE {
    string exercise_id PK
    string name
    string video_url
    string setup_text
    string action_text
  }
  EXERCISE_VARIANT {
    string variant_id PK
    string exercise_id FK
    string target_exercise_id FK
    string direction
  }
  PHASE_EXERCISE {
    string phase_exercise_id PK
    string phase_id FK
    string exercise_id FK
    int sets_min
    int sets_max
    int reps_min
    int reps_max
  }
  SESSION {
    string session_id PK
    string enrollment_id FK
    datetime completed_at
  }
  EXERCISE_LOG {
    string log_id PK
    string session_id FK
    string exercise_id FK
    int sets_done
    int reps_done
    int pain_score
    int exertion_score
    int difficulty_rating
  }
  ADAPTATION_EVENT {
    string event_id PK
    string log_id FK
    string from_exercise_id FK
    string to_exercise_id FK
    string reason
  }
  RED_FLAG_ALERT {
    string alert_id PK
    string log_id FK
    string severity
  }
  AI_MESSAGE {
    string message_id PK
    string user_id FK
    string role
    string text
  }
  FAVORITE {
    string favorite_id PK
    string user_id FK
    string exercise_id FK
  }
  ACTIVE_WEEK {
    string week_id PK
    string user_id FK
    date week_start
    int sessions_done
  }
```
- **USER holds age, gender and zip; INTAKE holds "self-reported condition type".** Both rest on the privacy policy's list [I] [S11].
- **EXERCISE_LOG holds pain, exertion and difficulty as separate fields** because the policy lists "Pain scores and exertion scores" and "difficulty ratings" separately, and the chart plots "RPE". They may be one field [I] [S11] [S3].
- **EXERCISE_VARIANT links exercises in easier/harder chains.** This rests on "gentler option" and "exercise progressions" [I] [S1] [S11].
- **PHASE_EXERCISE carries sets/reps bounds.** This rests on steppers greyed at different values per exercise [I] [S3].
- **Activity logs are effectively permanent:** "Core activity data and subjective user inputs… may not be eligible for deletion" [O] [S11].

### 4.5 Autoregulation / personalization logic
PRISM's own claims:
- "Every exercise adjusts automatically based on your pain and difficulty feedback. If something feels too hard, PRISM offers a gentler option" [O] [S1]
- "If an exercise feels too difficult or uncomfortable, PRISM automatically adjusts your plan so you can keep progressing safely" [O] [S1]
- "PRISM personalizes your program in real-time—based on your pain and difficulty ratings" [O] [S5]
- "proprietary Adaptive Intelligence Engine… based on your pain, difficulty, and what you complete" [O] [S6]
- Earlier store copy, via a search index: "After each exercise, you rate your pain and difficulty… PRISM uses that feedback to adjust what comes next so your program always matches how your knee feels that day" [R] [S20]

| Input | Rule | Output | Known vs inferred | Evidence | Source |
|---|---|---|---|---|---|
| Pain rating after each exercise (likely 0–10) | Too "uncomfortable" → adjust | Gentler variant; "Program Adapted" overlay | Rule stated; scale inferred from the chart axis; threshold unknown | [O] / [I] | [S1] [S3] |
| Difficulty / exertion rating (plotted as RPE 0–10) | "Too hard" → gentler option | Easier variant | Rule stated; threshold unknown | [O] / [I] | [S1] [S3] [S11] |
| Low pain + manageable difficulty (presumed) | Progress | Harder variant or phase advance | "Personalize exercise progressions" stated; trigger unknown | [O] / [I] | [S11] |
| What you complete | Counts toward progression | Phase Progress % | Stated; formula unknown | [O] | [S6] [S3] |
| Per-exercise dose | Steppers limited to a range | Sets/reps within bounds | Steppers seen; who sets bounds unknown | [O] / [I] | [S3] |
| Responses matching red flags | Automated prompt | "seek in-person care"; non-urgent alert | Stated; trigger unknown | [O] | [S9] [S11] |
| Condition type, age, gender | Personalization | Starting program or phase? | Collected; use unknown | [O] / [I] | [S11] |
| PRISM AI chat | No plan changes shown | Form tips; tells user to "rate it in the app" | Seen | [O] | [S3] |
| Load, equipment, readiness | Not used | — | "No equipment" is a stated principle | [O] | [S1] [S5] |

**Rule-bearing release notes** [O] [S2]:

| Version · date | Line |
|---|---|
| 1.1.2 · Jun 2, 2026 | "Try 4 free exercises and see how PRISM adapts based on your feedback" |
| 1.1.2 · Jun 2, 2026 | "Improved exercise controls and progress tracking" |
| 1.0.10 · May 7, 2026 | "Active Week streak tracking" |
| 2.0.0 · Aug 13, 2026 | "Improved animations as your program adapts to your pain and difficulty feedback" |
| 2.0.0 · Aug 13, 2026 | "New progress visuals for every Functional Program"; "Try four exercises free—no account needed" |

**Assessment:** PRISM is the closest therapeutic analogue to PainLess's pain loop: pain and effort ratings after every exercise drive automatic regression to an easier variant, and the trends are shown back to the user [O] [S1] [S3]. Its dose lever is the **exercise variant** (plus perhaps bounded sets/reps), never load, and it is knee-only and bodyweight-only [O] [S1] [S5] [I]. No thresholds, no explanation of what changed, and no between-session flare logic are visible [I].

### 4.6 Monetization & paywall

| Plan | Price | Trial / refund | Evidence | Source |
|---|---|---|---|---|
| PRISM Monthly (App Store) | $9.99 | Free trial advertised, length unknown; no refunds | [O] | [S1] [S3] [S10] |
| PRISM Yearly (App Store) | $79.99 (= $6.67/mo, 33% off monthly) | As above | [O] / [I] | [S1] |
| Play | "$9.99 - $79.99 per item" | — | [O] | [S17] |
| Website | $11.99/mo; $99/yr; "Save over 30%" | "Start Your Free Trial Today" | [O] | [S7] [S5] |
| Free | Four exercises, no account | — | [O] | [S2] |

- **Conflict:** the site is about $2/mo and $19/yr higher than the stores. The store figures are what users pay in-app, so I trust them. The site may be stale or describe web checkout through Stripe [O] [S7] [S1] [S11] [I].
- **Paywall:** a sample-then-gate model. Value comes first (four adaptive exercises), then account, subscription and trial [O] [S2] [I]. All features sit in one paid tier; nothing suggests a freemium tier after the sample [O] [S7] [I].
- **Revenue:** unknown. At 500+ Play installs and 27 iOS ratings, it is likely small [O] [S17] [S1] [I].

### 4.7 Integrations
- **Processors:** Firebase ("authentication and analytics"), Stripe ("payment processing"), Yelp ("provider directory integration") and OpenAI ("AI response generation"; "Only the text you enter in the chat interface is transmitted") [O] [S11].
- **Health data:** no Apple Health, Google Fit or wearable integration is mentioned anywhere [I] [S1] [S11] [S17].
- **Distribution:** an app-download smart link (onelink.to) on every site CTA [O] [S5]. Social channels on Facebook, X, Instagram and YouTube are linked [O] [S5].

### 4.8 Safety, clinical & compliance
- **Positioning:** "not designed to diagnose, treat, cure, or prevent any disease or injury"; "Users must consult a qualified healthcare provider before starting any new exercise" [O] [S9].
- **Screening:** red-flag prompts are "informational only". The eligibility exclusions live in the Terms and Disclaimer, with no evidence the app enforces them [O] [S9] [S10] [I].
- **Clinicians:** the founder authored the content and appears in the videos [O] [S6] [S3]. There is no provider-patient relationship and no live clinician access [O] [S9].
- **HIPAA:** "not a covered entity"; "Do not submit protected health information" [O] [S11].
- **AI:** responses "may be inaccurate, irrelevant, incomplete, offensive, vulgar, or threatening"; inputs and outputs "may be logged" [O] [S9] [S10].
- **FDA and outcomes:** no FDA status, outcome data or study; only "uses proven techniques to reduce knee pain" [O] [S1] [I].
- **Policy contradictions:**
  - Deletion: the privacy policy refuses deletion of "core activity logs", while Play says "You can request that data be deleted" [O] [S11] [S18].
  - Tracking: the App Store privacy label lists "Contact Info" as "Data Used to Track You", while the policy says it does not do "targeted advertising based on health or wellness inputs" [O] [S1] [S11].
  - Age: App Store 13+, Play "Everyone", Terms and policy 18+ [O] [S1] [S17] [S10].

### 4.9 Metrics they likely optimize
- **North star:** paid subscribers in an active week. The product's own headline metric is "Active Weeks" [I] [S3].
- **Funnel inputs:** completion of the four-exercise sample → account → trial start → trial-to-paid [I] [S2].
- **Engagement:** sessions per week against the 2x target ("2 more sessions this week"); phase progress [I] [S3].
- **Outcome proxy:** pain trending down on the Progress Tracker, which is also the screenshot's sales story (10 → 4 in a week) [I] [S3].

## 5. Strengths, weaknesses, openings for PainLess
**Strengths**
- The clearest consumer pitch for pain-aware adaptation: "adapts to your pain and difficulty after every movement", shown with a "Program Adapted" moment [O] [S5] [S3].
- It shows pain **and** RPE trends back to the user each week, closing the loop visibly [O] [S3].
- A value-first funnel: four adaptive exercises before an account [O] [S2].
- Founder-clinician credibility, with the founder on camera in every video [O] [S6] [S3]. Reviewers single out the adaptation: "respond and adjust therapy based on my responses of pain and ease with each exercise" [R] [S4].
- Cheap ($79.99/yr) and equipment-free, suited to older adults [O] [S1].

**Weaknesses**
- **Thin, launch-clustered social proof:** 27 ratings, 10 written reviews, all 5★, 7 of them from Mar 11–19. One reviewer, apparently a PT, praises "the highest-quality professional that I know" [R] [S4] [I].
- **Readability:** "Font too faint for me to read" (1★, Play) [R] [S19].
- **Knee-only and bodyweight-only:** no load, no equipment, no path to real strength work. Single-leg balance is the hardest task seen [O] [S1] [S3] [I].
- **An opaque engine:** no thresholds, and the "Program Adapted" overlay does not say what changed [O] [S3] [I].
- **Contradictory policies** on deletion, tracking, age and post-surgery use; prices differ between site and stores [O] [S11] [S18] [S1] [S7].
- **Small scale:** 500+ Play installs [O] [S17]. No release for two months [O] [S2].

**Openings for PainLess**
1. **Adapt the load, not just the exercise.** Use the same post-exercise pain and effort pair, but let it move load, sets, reps, tempo and range, so users can graduate to real strength training [I] [S1].
2. **Explain each change.** Instead of a generic "Program Adapted", say "Pain 6/10 → next set 10% lighter" and publish the rules, such as an acceptable-pain ceiling [I] [S3].
3. **Handle flares across sessions.** Add next-day pain/soreness check-ins and a hold/deload/re-test policy, which PRISM does not show [I] [S8].
4. **Cover more than the knee** (back, hip, shoulder) with one engine; PRISM has one program [O] [S3] [I].
5. **Screen in the product, not in legal text.** Ask the red-flag and eligibility questions (surgery, acute trauma) in onboarding with clear routing, plus a readable large-type mode for older users [O] [S10] [R] [S19].
6. **Copy the sample-first funnel**, adding a baseline function test so the free exercises also produce a measurable before/after [O] [S2] [I].

## 6. Gaps & unknowns
- **No onboarding screens exist** in any reachable source. All onboarding order and content is inferred from release notes and policies [O] [S3] [S2].
- **The rating UI is unseen:** whether pain and difficulty use sliders, buttons or emoji, the scale labels and the exact question wording. The 0–10 scale is inferred from the chart axis [I] [S3].
- **Thresholds and dose rules are unknown:** what pain or difficulty triggers a gentler option versus progression versus a red flag; whether sets/reps are changed by the engine or only by the user [I].
- **Functional Programs:** names, number, structure and unlock rules are unknown [O] [S7].
- **Trial length, the paywall screen and whether PRISM AI is free** are unknown [I].
- **Blocked or unreadable sources (not worked around):**
  - FAQ answers: the questions are in the HTML [S8], but the answers load from `framerusercontent.com`, which the proxy refused (403). WebFetch could not resolve `prismwellness.app`.
  - The Employers page renders entirely client-side, with no readable text [S16].
  - The App Store preview video at `apptrailers.itunes.apple.com` was refused (403); only its poster frame was seen [S3].
  - Google Play screenshots at `play-lh.googleusercontent.com` were refused (403).
  - The only real blog post ("The Best Exercises for Knee Arthritis", May 30, 2026) returned 404 at the guessed URLs. The other blog entries are Framer template placeholders [O] [S15].
  - `mwm.ai` was used only through WebSearch summaries, as instructed [S21].
- **The earlier store description** ("After each exercise, you rate your pain and difficulty…") and the earlier app name "PRISM Wellness" were seen only in search-index summaries, not on the live pages [R] [S20].
- **Excluded as name clashes:** Hinge Health's PRISM [S22], PRISM Physical Therapy clinics (Las Vegas, Dallas–Fort Worth), Prism Pain Management, and the PRISM Resilience and PRISM Recovery apps, all of which surfaced in searches.
- **Founding date, funding, revenue and team size** are unknown.
- **Source conflicts:**
  - Price: stores $9.99/$79.99 vs site $11.99/$99.
  - Free sample: added in 1.1.2 (Jun 2), not 2.0. 2.0 made it account-free, and the "rebuilt" notes appear on 2.0.0 as well as 2.0.1–2.0.2 [S2].
  - Launch: Android (Feb 6) came before iOS (Mar 5) [S17] [S2].
  - Age rating: 13+ / Everyone / 18+.
  - Data deletion and tracking statements (§4.8).
  - Post-surgery: the FAQ question vs the Terms exclusion.
  - Payments: "billed through Apple and Google" vs Stripe.

## Sources
- [S1] PRISM: The Knee Pain App, App Store listing (description, ratings, in-app purchases, privacy label, age rating, compatibility): https://apps.apple.com/us/app/id6738505282 (accessed 2026-12-11; official)
- [S2] PRISM: The Knee Pain App, App Store version history, 24 releases from 1.0 (2026-03-05) to 2.0.5 (2026-10-11): https://apps.apple.com/us/app/id6738505282 (accessed 2026-12-11; official)
- [S3] PRISM: The Knee Pain App, App Store screenshots 1–6 and preview poster frame (images served from is1-ssl.mzstatic.com; described in words only): https://apps.apple.com/us/app/id6738505282 (accessed 2026-12-11; official)
- [S4] PRISM: The Knee Pain App, App Store written reviews (10 reviews, Mar 11–May 15, 2026): https://apps.apple.com/us/app/id6738505282?see-all=reviews (accessed 2026-12-11; user-review)
- [S5] PRISM home page: https://prismwellness.app/ (accessed 2026-12-11; official)
- [S6] Meet the Founder: https://prismwellness.app/meet-the-founder (accessed 2026-12-11; official)
- [S7] PRISM Pricing: https://prismwellness.app/pricing (accessed 2026-12-11; official)
- [S8] PRISM FAQ (questions only; answers not readable): https://prismwellness.app/faq (accessed 2026-12-11; official)
- [S9] Medical Disclaimer (last updated Sep 26, 2025): https://prismwellness.app/medical-disclaimer (accessed 2026-12-11; official)
- [S10] Terms & Conditions (last updated Sep 26, 2025): https://prismwellness.app/terms-and-conditions (accessed 2026-12-11; official)
- [S11] Privacy Policy (last updated Feb 18, 2026): https://prismwellness.app/privacy-policy (accessed 2026-12-11; official)
- [S12] PRISM Reviews (testimonials page): https://prismwellness.app/testimonials (accessed 2026-12-11; official)
- [S13] Legal Documents index: https://prismwellness.app/legal (accessed 2026-12-11; official)
- [S14] Newsletter sign-up and sitemap: https://prismwellness.app/sign-up-for-newsletter and https://prismwellness.app/sitemap.xml (accessed 2026-12-11; official)
- [S15] PRISM blog index: https://prismwellness.app/blog (accessed 2026-12-11; official)
- [S16] Employers page (client-rendered, no readable text): https://prismwellness.app/employers (accessed 2026-12-11; official)
- [S17] PRISM: The Knee Pain App, Google Play listing (downloads, in-app price range, release and update dates, developer address): https://play.google.com/store/apps/details?id=com.prismhealthandwellness.app (accessed 2026-12-11; official)
- [S18] Google Play data safety section: https://play.google.com/store/apps/datasafety?id=com.prismhealthandwellness.app (accessed 2026-12-11; official)
- [S19] Google Play reviews and developer replies (4 reviews, Mar–May 2026, embedded in the listing): https://play.google.com/store/apps/details?id=com.prismhealthandwellness.app (accessed 2026-12-11; user-review)
- [S20] Search-index summaries of an earlier "PRISM Wellness" store description (via WebSearch): https://play.google.com/store/apps/details?id=com.prismhealthandwellness.app&hl=en_US and https://apps.apple.com/us/app/prism-wellness/id6738505282 (accessed 2026-12-11; third-party index of official text)
- [S21] mwm.ai app page, seen only through WebSearch summaries (first release Mar 5, 2026; version 1.1.5; outside top 30): https://mwm.ai/apps/prism-wellness/6738505282 (accessed 2026-12-11; third-party)
- [S22] Hinge Health PRISM (unrelated employer benefit, excluded): https://www.hingehealth.com/prism (accessed 2026-12-11; third-party)
