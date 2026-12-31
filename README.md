# My Rail Commute Card

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/adamf83/lovelace-my-rail-commute-card.svg?style=flat-square)](https://github.com/adamf83/lovelace-my-rail-commute-card/releases)
[![License](https://img.shields.io/github/license/adamf83/lovelace-my-rail-commute-card.svg?style=flat-square)](LICENSE)

A beautiful, feature-rich custom Lovelace card for Home Assistant that displays UK rail departure information in a station-board-inspired interface. Designed to work seamlessly with the My Rail Commute integration.

![My Rail Commute Card](screenshots/full-view.png)

## Features

🚆 **Answers "do I need to leave now?"** (new in v2)
- **Hero view** (the default): a countdown ring to your departure (or to *Leave by* when enabled), the departure time, platform, operator, status and arrival time on a panel that is green, amber or red by status. The following train sits underneath, with a warning when the gap is long, plus today / 7-day / 30-day on-time chips
- **Line view**: calling points as a vertical route map with the origin, destination, connection stations and any stops you choose highlighted. The moving train marker is interpolated from the timetable and always labelled as an estimate
- **Departure board**: amber dot-matrix board with scrolling "Calling at" and a live clock. The dot-matrix font is embedded in the card, so nothing is downloaded at runtime
- **Compact**, **next-only** and **full** (hero for the first train plus all the rest as rows) views, restyled to match
- **Reliability history**: month heat grid with the headline 30-day on-time %, best and worst day, and configurable bands (99%+, 95-99%, under 95% by default) with a clear no-data state
- Platform changes are highlighted, the Delay Repay banner appears only when something is claimable, and no platform, no trains, unavailable sensors and trains after midnight are all handled

🎨 **Design**
- Mobile-first (about 390px), works in sections view and on tablets
- Follows your Home Assistant theme in light and dark, with optional per-status colours
- Status is never conveyed by colour alone (icon and words), 44px touch targets, honours reduced motion
- Re-renders only when the entities it shows change

⚙️ **Highly Customizable**
- Show/hide any information (platform, operator, calling points, delay reasons)
- Filter trains by delay time or disruption status
- Adjustable font sizes and compact height
- Tap, hold and double-tap actions

📱 **Interactive**
- Tap a train for details (tap any value to copy it), hold to refresh
- **Toggle between outbound and return journeys** with one tap (auto-detected)
- Leave By, Delay Repay claims and reliability history built in

🔁 **Multi-Leg Connection Journeys**
- Automatically switches to a leg-by-leg layout for routes with a change of train
- Colour- and icon-coded connection status between legs (OK, tight, delayed, missed)
- Highlights trains that won't make the next connection
- Journey-wide feasibility banner when a connection can't be made

🖱️ **Easy Configuration**
- Visual card editor in Lovelace UI
- No manual YAML editing required (but supported!)
- Comprehensive examples included

## Installation

### HACS (Recommended)

1. Open HACS in Home Assistant
2. Go to "Frontend"
3. Click the "+" button
4. Search for "My Rail Commute Card"
5. Click "Install"
6. Refresh your browser

### Manual Installation

1. Download `my-rail-commute-card.js` from the [latest release](https://github.com/adamf83/lovelace-my-rail-commute-card/releases)
2. Copy it to `/config/www/my-rail-commute-card.js`
3. Add the resource to your Lovelace configuration:

   ```yaml
   resources:
     - url: /local/my-rail-commute-card.js
       type: module
   ```

4. Refresh your browser

## Quick Start

### Basic Configuration

Add this to your Lovelace dashboard:

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
```

That's it! The card will display with sensible defaults.

### Using the Visual Editor

1. In edit mode, click "Add Card"
2. Search for "My Rail Commute Card"
3. Select your summary entity
4. Configure options using the visual interface
5. Save!

## Configuration

### Full Configuration Options

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary

# Display Options
title: Morning Commute
view: hero                    # Options: hero | line | board | compact | next-only | full
theme: auto                   # Options: auto | light | dark
show_header: true
show_route: true
show_last_updated: false

# Train Details
show_platform: true
show_operator: true
show_calling_points: false
show_delay_reason: true
show_journey_time: false
max_calling_points: 3

# Filtering
hide_on_time_trains: false
only_show_disrupted: false
min_delay_to_show: 0          # Only show trains delayed by X+ minutes

# Styling
font_size: medium             # Options: small | medium | large
compact_height: false         # Reduce vertical spacing
show_animations: true         # Enable transition animations
status_icons: true            # Show ✓ ⚠️ ❌ icons

# Interaction
tap_action:
  action: more-info           # Options: more-info | train-details | url | navigate | none
hold_action:
  action: refresh
double_tap_action:
  action: none

# Statistics / History Panel
show_history_panel: false     # Enable reliability stats toggle in footer
history_days: 30              # Days in the heat grid (max 30)
history_bands:                # On-time % thresholds for the heat grid
  good: 99
  ok: 95

# Hero / Line (new in v2)
leave_by_countdown: true      # Count down to Leave By instead of departure (needs show_leave_by)
platform_change_highlight: true
show_reliability_chips: true
long_gap_minutes: 30          # Warn when the next train is this much later
line_highlight_stops:         # Extra stops to emphasise on the line view
  - East Croydon

# Advanced
disruption_entity: binary_sensor.morning_commute_severe_disruption
status_entity: sensor.morning_commute_status   # Auto-discovered if omitted
refresh_interval: 60

# Custom Colors (optional)
colors:
  on_time: '#4caf50'
  minor_delay: '#ff9800'
  major_delay: '#f44336'
  cancelled: '#d32f2f'
```

### Configuration Options Reference

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `entity` | string | **Required** | Your rail commute summary sensor entity |
| `title` | string | 'Rail Commute' | Card title |
| `view` | string | 'full' | View mode: `full`, `compact`, `next-only`, or `board` |
| `theme` | string | 'auto' | Theme: `auto`, `light`, or `dark` |
| `show_header` | boolean | true | Show card header |
| `show_route` | boolean | true | Show origin → destination |
| `show_last_updated` | boolean | false | Show last update time |
| `show_platform` | boolean | true | Show platform numbers |
| `show_operator` | boolean | true | Show train operator |
| `show_calling_points` | boolean | false | Show calling points list |
| `show_delay_reason` | boolean | true | Show delay reasons |
| `show_journey_time` | boolean | false | Show journey duration (* shown if delayed) |
| `max_calling_points` | number | 3 | Max calling points to display |
| `hide_on_time_trains` | boolean | false | Only show delayed/cancelled trains |
| `only_show_disrupted` | boolean | false | Only show when disruption sensor is on |
| `min_delay_to_show` | number | 0 | Minimum delay in minutes to show train |
| `font_size` | string | 'medium' | Font size: `small`, `medium`, or `large` |
| `compact_height` | boolean | false | Reduce vertical spacing |
| `show_animations` | boolean | true | Enable animations |
| `status_icons` | boolean | true | Show status icons (✓ ⚠️ ❌) |
| `show_history_panel` | boolean | false | Show reliability statistics toggle in the card footer |
| `history_days` | number | 7 | Days of history to display in the statistics panel (max 30) |
| `show_delay_repay` | boolean | false | Show the Delay Repay claim assistant: footer button with badge, claims panel and a "Claim" chip on late/cancelled trains (requires the integration's Delay Repay tracking) |
| `show_leave_by` | boolean | false | Show Leave By times: a banner with a countdown to when you must leave for the next catchable train, and a "Leave by" chip on each train (requires the integration's Leave by sensors) |
| `disruption_entity` | string | - | Binary sensor for disruption detection |
| `status_entity` | string | - | Status sensor entity (auto-discovered by naming convention) |
| `refresh_interval` | number | 60 | Seconds between updates |
| `tap_action` | object | `{action: 'more-info'}` | Action on tap: `more-info` (Home Assistant's native history dialog), `train-details` (this card's own dialog — see [Train Details Dialog](#train-details-dialog)), `url`, `navigate`, or `none` |
| `hold_action` | object | `{action: 'refresh'}` | Action on hold |
| `colors` | object | - | Custom status colors |
| `show_connection_details` | boolean | true | Multi-leg journeys only: show interchange times/buffer/summary text on the connection row |
| `show_non_catchable_indicator` | boolean | true | Multi-leg journeys only: show a ✂ badge on trains that won't make the next connection |

## View Modes

`view` defaults to **hero** when unset. Existing configurations that set `view: full | compact | next-only | board` keep working; `full` now means a hero for the first train followed by every remaining train as a row.

### Hero View (default)

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
```

Countdown ring, big departure time, platform, operator, status and arrival on a status-coloured panel, then the following train, a long-gap warning and on-time chips. With `show_leave_by: true` the ring counts down to when you need to leave.

### Line View

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: line
line_highlight_stops:
  - East Croydon
```

A vertical route map for the selected train (tabs choose the train). Origin, destination, multi-leg connection stations and `line_highlight_stops` are emphasised. There is no built-in list of interchanges: you choose them. The integration publishes calling point names but no live position or per-stop times, so the train marker is a **timetable estimate** and is labelled as one.

### Departure Board

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: board
```

Amber dot-matrix on black, with a scrolling "Calling at" line (static text with reduced motion or `show_animations: false`) and a live clock. The train details dialog uses the same style in this view.

### Compact View

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: compact
compact_height: true
```

Dense rows for small spaces.

### Next-Only View

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: next-only
font_size: large
```

Just the hero panel for the next train (one per leg on multi-leg routes). Good for wall-mounted tablets.

### Full View

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: full
```

The hero for the first train plus all remaining trains as rows.

## Route Toggling & Statistics

### Switching Between Outbound and Return Journeys

If your My Rail Commute integration has both an outbound and a return route configured, the card automatically detects the return sensor and displays a **swap button** (⇄) in the card header. Tapping it flips the display between your two directions — trains, route label, and disruption banner all update instantly.

No configuration is needed; the card discovers the return entity by naming convention (e.g. `sensor.evening_commute_summary` is detected automatically when viewing `sensor.morning_commute_summary`). The toggle only appears when a matching return entity is found.

### Reliability Statistics Panel

Enable the statistics panel to see how punctual your route has been over time. A **chart button** appears in the card footer; tap it to expand or collapse the panel.

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
show_history_panel: true
history_days: 14          # How many days to display (default 7, max 30)
```

The panel shows:

| Metric | Description |
|--------|-------------|
| **Today** | On-time percentage for today so far |
| **7-day** | Rolling 7-day on-time percentage |
| **30-day** | Rolling 30-day on-time percentage |
| **Avg delay** | Average delay in minutes over 7 days |

Below the KPIs, a colour-coded grid shows each day at a glance:

- 🟩 **Green** — 90 %+ on time
- 🟨 **Amber** — 70–89 % on time
- 🟥 **Red** — below 70 % on time

The best and worst performing days in the window are highlighted at the bottom of the panel.

> **Requires** the `*_historical_reliability` and `*_historical_delays` sensors from the My Rail Commute integration. If those sensors haven't populated yet, the panel shows a "No reliability data available yet" message.

### Leave By

Requires **Leave by** to be turned on in the My Rail Commute integration options (**Configure** → **Leave by**). It is off in the card by default; with `show_leave_by: false` nothing changes.

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
show_leave_by: true
```

- **Banner**: under the header, "Leave by 07:42 in 12 min for the 08:15", read from `sensor.{commute_name}_next_leave_by`. The countdown updates every 30 seconds. It turns amber within 5 minutes and red once it is time to go. It is hidden when there is no train you can still catch.
- **Chip**: each train gets a "Leave by HH:MM" chip, read from `sensor.{commute_name}_train_{n}_leave_by`, in the full, compact, board and next-only views. A car icon means a live travel-time sensor is in use and a walking icon means the fixed time. A `~` and dashed border mean the board gave no new time (for example "Delayed"), so the scheduled time was used. A struck-through chip means the time has passed. Cancelled and departed trains have no chip.
- **Multi-leg journeys**: Leave By applies to the first leg only, so only leg 1 shows chips.
- **Favourites card**: set `show_leave_by: true` on `my-rail-commute-favourites-card` to show a chip on each favourite that is still to come, read from `sensor.{commute_name}_favourite_{hh}_{mm}_leave_by`. The banner is not shown there.
- If the sensors are not found the card shows nothing extra and logs one console warning.

### Delay Repay Claim Assistant

Requires **Track Delay Repay claims** to be enabled in the My Rail Commute integration options. It is off in the card by default; with `show_delay_repay: false` nothing changes.

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
show_delay_repay: true
```

- **Footer button and badge**: a cash-refund button appears in the footer, with a badge showing the number of unclaimed journeys (`sensor.{commute_name}_delay_repay_claims`). Tap it to open or close the panel. It is available in every view; the compact and next-only views get only the footer button, not extra row content.
- **Claim chip**: in the full view, a small "Claim" chip appears on a train that the integration has recorded as claimable today (matched by `service_id` against the claims sensor and `binary_sensor.{commute_name}_delay_repay_eligible`), or that is cancelled. Tap it to open the panel.
- **Panel**: lists unclaimed journeys, newest first, with date and scheduled time, route, delay (coloured) or "Cancelled", and operator. The header shows the count and the "claim by" date of the oldest unclaimed journey, plus a hint when the list is truncated to the latest 30. If a journey has a claim link it is shown as "Claim online" (http/https only, opens in a new tab). When nothing is outstanding it shows "Nothing to claim - you're all caught up".
- **Estimated entries**: rows marked `estimated` were recorded from live data and may differ from the official record, so verify them before claiming.
- **Actions**: each row has **Mark claimed** and **Dismiss** buttons, which call the integration services `my_rail_commute.mark_delay_repay_claimed` and `my_rail_commute.dismiss_delay_repay` with `entry_id` (from the claims sensor) and the row's `journeys: [key]`. Buttons are disabled while the call is running, and an error is shown if it fails.
- **Claim all / Dismiss all per service**: journeys and in-progress delays are grouped by the recurring scheduled train (origin, destination and departure time), not by day, since the same habitual service can rack up several outstanding claims and delays across different dates. A header above the group shows the route, departure time and outstanding count, with **Claim all (N)** and **Dismiss all (N)** buttons that call the same services with every matching claim key at once. **Claim all** only covers that service's frozen claims (a live delay isn't claimable until it finishes), while **Dismiss all** covers both the frozen claims and the still-in-progress delays, so it clears every outstanding delay against the service in one go. Each button appears once its own count passes 1.
- **Claim all / Dismiss all for the whole commute**: next to the outstanding count, the same two buttons appear scoped to everything the commute has recorded, for routes (for example a frequent all-day service) where claims build up across many different departure times rather than one repeating service and would never form a useful per-service group. Unlike the panel's row list, which only ever shows the latest 30 journeys, these fetch the full outstanding list from the integration first (via `get_delay_repay_claims`) so they act on every outstanding claim - and, for Dismiss all, every in-progress delay - regardless of how many that turns out to be.

## Favourites Card

A separate card, `my-rail-commute-favourites-card`, shows your favourite daily trains (for example every weekday's 08:15) with their live state, including trains that have already left. It is bundled in the same file, so there is nothing extra to install, and it does not change the main card.

It needs a My Rail Commute integration version with favourite trains. Enter the departure times under **Settings → Devices & Services → My Rail Commute → Configure → Favourite trains**, for example `07:42, 08:15`. The card reads the `favourite_trains` attribute from the commute's summary sensor. If the attribute is missing (an older integration, or no favourites set), the card says so instead of showing an error. Favourites apply to the first leg of multi-leg commutes.

```yaml
type: custom:my-rail-commute-favourites-card
entity: sensor.morning_commute_summary
title: My usual trains   # optional
view: list               # optional: list (default) | hero
show_platform: true      # optional, default true
show_operator: true      # optional, default true
show_header: true        # optional, default true
show_route: true         # optional, default true
show_delay_reason: true  # optional, default true
show_calling_points: false  # optional, default false
max_calling_points: 3    # optional, default 3
show_journey_time: false # optional, default false
show_leave_by: false     # optional, default false (needs the integration's Leave by sensors)
status_icons: true       # optional, default true
tap_action:              # optional, default train-details (also more-info, url, navigate, none)
  action: train-details
hold_action:             # optional, default refresh (also more-info, none)
  action: refresh
```

**Hero layout:** with `view: hero` the next favourite you can still catch gets the full hero panel (countdown ring, status, platform, Leave By), and the rest stay underneath as rows. With `show_leave_by: true` the pick is the first favourite whose Leave By time hasn't passed; otherwise it's the first that hasn't departed. When none are left today the card says so. Favourites carry no arrival time, so the hero omits it.

Tapping a row opens the same [train details dialog](#train-details-dialog) as the main card. Calling points, arrival times, journey time and delay reasons need a My Rail Commute integration version that includes them in `favourite_trains` (newer than the first favourites release); older versions simply omit those fields.

Each row shows one of: **On time** or **Delayed N min** (upcoming), **Departed** (with how late it was), **Cancelled**, **Later today** (outside the integration's time window) or **Not running** (not on today's board).

## Train Details Dialog

Set `tap_action: { action: train-details }` to have tapping a train open a dialog built from that train's own data — scheduled/expected departure, scheduled/estimated arrival, platform, operator, status, delay reason, journey time, and calling points, plus any other attributes your integration exposes that aren't already shown, listed under "Additional information".

```yaml
tap_action:
  action: train-details
```

This is a card-drawn dialog, not Home Assistant's native more-info popup (that's still what the default `tap_action: more-info` opens). The train rows in this card are backed by "slot" sensors (e.g. `sensor.morning_commute_train_0` for "next train"), which get repointed to a different physical service as trains depart — the native dialog's history graph for a slot sensor mixes together unrelated trains and isn't useful here. The `train-details` dialog always reflects the train's current data instead, live-updating while it's open, and closes automatically if that train drops off the board (e.g. once it's departed and the list moves on).

With [`show_leave_by`](#leave-by) on, a **Leave by** section shows the leave-by time with a countdown, the travel time (live or fixed), the buffer, and the departure it is based on. It appears for trains that have a Leave By sensor, and on the favourites card for favourites still to come.

When the train is backed by a real sensor entity, a **View sensor history** link at the bottom of the dialog still opens Home Assistant's native history view for that entity, for anyone who wants it.

## Multi-Leg Connection Journeys

If your My Rail Commute integration is configured with a change of train partway through (e.g. Home → Interchange, then a different service Interchange → Work), the card automatically switches to a leg-by-leg layout — no card configuration is required to turn this on. It activates as soon as the configured summary entity's `is_multi_leg` attribute is `true`.

Each leg is shown as its own grouped section (numbered "1.", "2." …, with the leg's origin → destination and a status dot), with a **connection row** between each pair of legs showing:

- The interchange station ("Change at Reading")
- The incoming arrival time and the matched outgoing departure time
- The buffer in minutes between them
- A human-readable summary of the connecting service

The connection row is colour-coded and icon-coded by status, mirroring the integration's own connection sensor:

| Status | Icon | Meaning |
|--------|------|---------|
| Connection OK | 🔄 | Comfortably achievable |
| Tight Connection | ⏰ | Achievable, but with little spare time |
| Delayed Connection | ⏰ (red) | You'll miss the planned train, but a later one still works |
| Missed Connection | 🛑 | No tracked service leaves in time |
| Unknown | ❔ | Not enough data to judge |

If any connection is missed, a red banner appears reading "This journey is not currently achievable" (driven by the sensor's `journey_feasible` attribute), in addition to the normal disruption banner.

Trains that won't make the next leg's connection (`catchable: false`) show a small ✂ badge next to their status — this can be hidden with `show_non_catchable_indicator: false`. The connection row's detail text (times/buffer/summary) can be hidden with `show_connection_details: false` if you just want the coloured status indicator.

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: full
show_connection_details: true
show_non_catchable_indicator: true
```

The **Departure Board** view renders each leg as its own mini station-board table, with a dashed connection divider row between them. The **Next Train Only** view shows just the next train for each leg. The top-level `Summary`/`Status` sensors (and the disruption banner) already reflect the worst case across all legs and connections, so no separate configuration is needed there.

> **Note**: Historical Reliability/Delays statistics report on the combined whole journey, not broken down per leg.

## Examples

### Morning Commute Dashboard

```yaml
type: vertical-stack
cards:
  - type: custom:my-rail-commute-card
    entity: sensor.morning_commute_summary
    title: Morning Trains
    view: full
    show_delay_reason: true

  - type: conditional
    conditions:
      - entity: binary_sensor.morning_commute_severe_disruption
        state: "on"
    card:
      type: markdown
      content: |
        ## ⚠️ Service Disruption Alert
        There is currently severe disruption on your route.
        Check National Rail for updates.
```

### Mobile-Optimized Compact Card

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: compact
compact_height: true
show_header: false
font_size: small
show_animations: false
```

### Delayed Trains Only

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
title: Delayed Services
hide_on_time_trains: true
min_delay_to_show: 5
show_delay_reason: true
colors:
  minor_delay: '#ff9800'
  major_delay: '#f44336'
```

### Classic Departure Board

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: board
show_header: false
theme: dark
```

### Next Train with Navigation

```yaml
type: custom:my-rail-commute-card
entity: sensor.morning_commute_summary
view: next-only
title: Next Departure
show_calling_points: true
tap_action:
  action: url
  url_path: https://www.nationalrail.co.uk/
```

## Automations

See [examples/automations.yaml](examples/automations.yaml) for complete automation examples including:

- Notify on severe disruption
- Alert when train is delayed
- Morning commute reminder
- TTS announcements via smart speakers
- Flash lights on cancellation
- Conditional dashboard visibility

## Troubleshooting

### Card Not Showing

**Problem:** Card appears as "Custom element doesn't exist: my-rail-commute-card"

**Solution:**
1. Verify the card is installed in `/config/www/` or via HACS
2. Check that you've added the resource to your Lovelace configuration
3. Hard refresh your browser (Ctrl+Shift+R or Cmd+Shift+R)
4. Clear browser cache
5. Check browser console for errors

### No Trains Displayed

**Problem:** Card shows "No trains found"

**Solution:**
1. Verify your My Rail Commute integration is working
2. Check that the entity specified in the card config exists
3. Check the entity state in Developer Tools → States
4. Verify the entity has `all_trains` attribute with data
5. Check your time window configuration in the integration

### Entity Not Found

**Problem:** "Entity not found: sensor.xxx"

**Solution:**
1. Verify the entity ID is correct
2. Check if the My Rail Commute integration is properly configured
3. Restart Home Assistant if you just added the integration
4. Check Developer Tools → States to find the correct entity ID

### Styles Not Applied

**Problem:** Card looks unstyled or broken

**Solution:**
1. Hard refresh your browser
2. Check browser console for CSS loading errors
3. Verify you're using a compatible browser (Chrome, Firefox, Safari, Edge)
4. Try switching to a different theme in the card config

### Icons Not Showing

**Problem:** Icons appear as boxes or are missing

**Solution:**
1. Ensure Home Assistant has internet connectivity (for loading MDI icons)
2. Hard refresh your browser
3. Check if other cards with icons work properly
4. Try disabling status_icons: `status_icons: false`

### Editor Not Working

**Problem:** Visual editor doesn't appear or is broken

**Solution:**
1. Verify you're in edit mode (click three dots → Edit Dashboard)
2. Check browser console for JavaScript errors
3. Try manual YAML configuration instead
4. Ensure your Home Assistant is up to date

## Development

### Building from Source

```bash
# Clone the repository
git clone https://github.com/adamf83/lovelace-my-rail-commute-card.git
cd lovelace-my-rail-commute-card

# Install dependencies
npm install

# Build
npm run build

# Watch mode (auto-rebuild on changes)
npm run watch
```

The built file will be in `dist/my-rail-commute-card.js`.

### Testing Locally

1. Build the project: `npm run build`
2. Copy `dist/my-rail-commute-card.js` to `/config/www/`
3. Add as a resource with `?v=X` parameter to bust cache:
   ```yaml
   resources:
     - url: /local/my-rail-commute-card.js?v=1
       type: module
   ```
4. Increment `v` parameter each time you update

### Tests and demo page

```bash
npm test            # unit tests for time, countdown, status, history and config logic (node:test, no extra deps)
npm run demo:build  # bundle the demo page
npm run demo        # serve demo/ on http://localhost:8123
```

The demo page renders the real card with mock data for every state (on time, delayed, cancelled, platform change, no platform, no trains, unavailable, after midnight, long gap, Leave By, Delay Repay, multi-leg, multi-destination, no history, return journey, favourites). Useful URL parameters: `scenario=<name>`, `view=<view>`, `theme=light|dark`, `width=<px>`, `all=1` (every scenario), `single=1`.

### Project Structure

```
lovelace-my-rail-commute-card/
├── src/
│   ├── my-rail-commute-card.js    # Main card (entry point)
│   ├── favourites-card.js         # Favourites card
│   ├── editor.js, favourites-editor.js
│   ├── store.js                   # entities -> view model, re-render gating
│   ├── gestures.js                # tap / hold / double-tap
│   ├── core/                      # Pure logic (time, status, countdown, history, config, trains...)
│   ├── components/                # Small Lit components (hero, ring, line, board, dialog...)
│   ├── styles/                    # Design tokens, base and board styles
│   └── assets/                    # Embedded dot-matrix font (SIL OFL) and licence
├── tests/                         # Unit tests
├── demo/                          # Local demo page with mock data
├── dist/                          # Built files
├── examples/                      # Example configurations
└── rollup.config.js               # Build config
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Guidelines

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Test thoroughly
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## Support

- 📖 [Documentation](https://github.com/adamf83/lovelace-my-rail-commute-card)
- 🐛 [Issue Tracker](https://github.com/adamf83/lovelace-my-rail-commute-card/issues)
- 💬 [Community Forum](https://community.home-assistant.io/)

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Credits

- Built with [Lit](https://lit.dev/)
- Icons from [Material Design Icons](https://materialdesignicons.com/)
- Inspired by UK railway station departure boards

## Related Projects

- [My Rail Commute Integration](https://github.com/adamf83/uk-rail-commute) - The integration this card is designed for
- [UK Transport Sensor](https://github.com/other/uk-transport) - Alternative transport integration

---

Made with ❤️ for the Home Assistant community
