# PainLess prototype walkthrough (reference)

Source: `painless-walkthrough.mp4`, uploaded by the user on 2026-12-01. It is 19 s long, 390×844 (phone portrait) and silent, and shows six static screens for about 3 s each. The frames below are the whole video, so the video itself isn't kept in the repo.

The user's brief: **build this app, far more polished than the walkthrough.** Use this as the feature reference, not the design reference. For the look, use the PainLess design system and theme canvas (see [Decisions so far](#decisions-so-far)).

| # | Frame | Screen |
|---|-------|--------|
| 1 | [01-splash.png](01-splash.png) | Splash |
| 2 | [02-dashboard.png](02-dashboard.png) | Dashboard (Today) |
| 3 | [03-activity.png](03-activity.png) | Activity: Program |
| 4 | [04-progress.png](04-progress.png) | Progress |
| 5 | [05-history.png](05-history.png) | Activity: History |
| 6 | [06-learn.png](06-learn.png) | Learn |

The bottom tab bar has five tabs: Dashboard, Progress, Activity, Learn and Profile. Profile is never shown.

## Screen inventory

**1. Splash.** The mascot (a sage-green bean with a face, waving) above a teal "PainLess" wordmark, on an off-white background.

**2. Dashboard.**
- Header: "Today, Mon / Monday, March 30", the program tag "Strength · 3×/wk", and a round orange "Check In" button.
- Banner: "Log today's readiness before your workout →".
- "Ready to Progress" card: the mascot, a readiness score of 76/100 with a progress bar, and the line "Log today's check-in so I can help calibrate your workout!"
- "Week 8, Building Frequency · 3 days" card: 0% progress, 0/3 days complete, and three stats (week 8, 3 days/wk, Building phase).
- "This week's workouts" list: "Week 8 · Day 1, 5 exercises ›" and more below.

**3. Activity: Program.**
- A "+ Log Workout" button and a Program | History toggle.
- Week 1 (marked Current, 0/3) is open, with Day 1, Day 2 and Day 3 rows: "5 exercises · Tap to start ›".
- Weeks 2 to 8 are collapsed, each 0/3.

**4. Progress.**
- Demo controls: "Clear Demo" and "Re-seed".
- Four tiles: 24 total sessions, 0/3 this week, autoreg score 76, 6 pain-free sessions.
- "Pain per session" bar chart, colour-coded None (green), Mild (yellow), Moderate (orange) and Severe (red), labelled "most common: None".
- "AutoReg score trend" line chart: 28, 28, 45, 45, 65, 65, 80, "avg 54 over period".

**5. Activity: History.**
- "8 weeks logged", then one card per week (Mar 23–29 back to Feb 23–Mar 1).
- Each card shows avg RPE, sessions, readiness, load and adjustment (+0% or −10%), plus a "Reviewed" badge.
- The oldest week has an orange "Deload Week Recommended" chip.

**6. Learn.**
- "Evidence-based education for pain management", a search field and the mascot.
- An "Understanding Pain" category with four articles: "Pain is an Alarm, Not a Damage Meter" (3 min), "Why Sensitivity Is the Real Story" (4 min), "The Overflowing Cup: What Fills Your Pain" (4 min) and "You Are Strong and Adaptable" (3 min).

## What holds the walkthrough back

These are the things to fix, not copy.

- **Generic look.** It's a stack of white cards with thin borders, tiny grey all-caps labels and stock line icons. Nothing comes from the PainLess brand except the mascot and the teal.
- **Colours break the brand rules.** The pain chart uses red for "Severe", but the design system bans red. Orange is used for Check In, the Learn category chip and the deload chip, with no shared meaning.
- **Layout bugs.** "ADJUSTMENT" is cut off at the right edge of every History card.
- **Debug controls in the UI.** "Clear Demo" and "Re-seed" sit on the Progress screen.
- **Contradictory data.**
  - Dashboard says week 8, and History says 8 weeks logged, but Activity marks week 1 as current with every week at 0/3.
  - Progress shows 24 sessions, which doesn't fit the 0/3 counts.
  - "Avg RPE" values of 0.7 and −0.3 aren't valid on an RPE scale.
  - Readiness is out of 100 on the dashboard but 120 in History.
  - Load jumps from 134 to 630.
- **Weak hierarchy.** The most important question, "how should I train today?", gets the same visual weight as every stat tile.
- **The mascot is underused.** It's a sticker in two places, not a character that speaks during check-ins and plan changes.

## Decisions so far

- **Brand.** It's written "PainLess", with the tagline "Therapeutic exercise that adapts to you." The design system uses a sage/teal palette taken from the mascot, the Nunito font and no red in the UI. It's a private claude.ai artifact: https://claude.ai/artifact/UfP53tWM2X9Fr2wFKrbezp
- **Theme directions.** Three options are on the "PainLess themes" canvas, waiting for the user to pick: https://claude.ai/artifact/5i62a5wfq1xsw5HkiXzuUd
  - Pebble: light, Nunito, pain shown as pebbles.
  - Instrument: light, hairline panels, pain shown as a ruler with a 0–3/10 zone.
  - Lamplight: dark, huge numerals.

  All three keep the no-red rule and use a 3/10 pain-monitoring limit as sample logic.
- **Competitor research.** It's in [docs/research/](../../research/README.md).
- **Stack.** Expo SDK 58 with Expo Router, tested in Expo Go on SDK 58. The Expo plugin is enabled in `.claude/settings.json`. The StickerSmash tutorial app lives on `sandbox/stickersmash` and is not product code.

## Open questions for the spec

1. ~~Which theme: Pebble, Instrument, Lamplight, or a mix?~~ **Answered 2026-12-01:** Pebble, which is now the PainLess design system. Its tab bar is Today, Plan, Progress and You, replacing the walkthrough's five tabs. See [ADR 0004](../../decisions/0004-pebble-design-system.md).
2. What's in v1? The six screens above, plus Profile, the check-in flow and workout logging?
3. ~~Where does data live: only on the phone, or a backend with accounts?~~ **Answered 2026-12-01 (proposed, pending the founder's approval):** in Supabase. Accounts start anonymously and a sign-in is linked later. The phone keeps a local copy, so logging works offline. Only the owner can read their data. See [ADR 0005](../../decisions/0005-supabase-database.md).
4. Should autoregulation follow real rules (which ones?) or run on demo data?
5. ~~Where does the app's code live in this repo: at the root, or in a folder such as `app/`?~~ **Answered 2026-12-01:** at the repo root, with routes in `src/app/`. See [ADR 0001](../../decisions/0001-single-app-at-root.md).
6. Where does the Learn content come from, and who reviews it clinically?
