# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

## [2.0.0] - 2026-12-30

A from-scratch redesign. Existing YAML keeps working: same card types, options and defaults. Every feature from 1.x is kept.

### Added
- **Hero view** (new default): countdown ring, big departure time, platform, operator, status and arrival on a status-coloured panel; the following train, a warning for long gaps (`long_gap_minutes`) and on-time chips for today / 7 days / 30 days (`show_reliability_chips`)
- **Line view**: calling points as a vertical route map highlighting the origin, destination, multi-leg connection stations and `line_highlight_stops`. The moving train marker is a timetable estimate and is labelled as such
- **Departure board**: amber dot-matrix style, scrolling "Calling at", live clock. The VT323 font (SIL OFL 1.1) is embedded, nothing is downloaded at runtime
- **History panel**: month heat grid with headline on-time %, best and worst day, `history_bands` (default 99 / 95), and a no-data state
- Platform change highlighting (`platform_change_highlight`). The summary sensor's `all_trains` does not yet carry `platform_changed`, so the card also detects changes itself between updates (refs adamf83/my-rail-commute issue 229)
- `leave_by_countdown`: the hero counts down to Leave By when Leave By is enabled
- Train details dialog redesigned for every view and both cards; tap any value to copy it with a visible "Copied" confirmation; the dialog uses the amber board style in the board view
- Sections view support (`getGridOptions`), 44px touch targets, reduced-motion support
- Unit tests (`npm test`) and a local demo page with mock data for every state (`npm run demo`)
- Visual editor: new view choices, double-tap action, history bands, long-gap and highlighted stops

### Changed
- `view` defaults to `hero` when unset. `view: full` is now the hero for the first train plus every remaining train as rows
- Favourites card restyled to match, with an optional hero layout (`view: hero`): the next favourite you can still catch (by Leave By when enabled, otherwise by the clock) gets the hero panel, the rest stay as rows
- The card re-renders only when entities it displays change, and uses one minute-aligned timer instead of per-element timers
- **Breaking for card-mod users:** the internal DOM and CSS class names changed, so card-mod styles targeting v1 internals need updating. The `--custom-*-color` variables and the `colors` option still work
- Heat grid bands now default to 99% / 95% (previously fixed colour thresholds)

### Fixed
- Leave By lookup for leg trains in multi-leg journeys used the wrong entity id (`leg_0_`, now `leg_1_`)
- `double_tap_action` was documented but never ran; it now works. Press-and-hold now also works with a mouse, not only touch

### Notes
- `refresh_interval`, `auto_refresh`, `card_style` and `show_service_type` were never used in 1.x. They are still accepted and ignored

## [1.0.13] - 2026-12-20

### Added
- Leave By support (opt-in via `show_leave_by`): a banner under the header counts down to the latest moment you can leave and still catch the next train you can catch, and each train gets a "Leave by HH:MM" chip (full, compact, board and next-only views, and leg 1 of multi-leg journeys). A car icon means a live travel-time sensor is in use, a walking icon the fixed time, a `~` and dashed border mean the board gave no new time, and a struck-through chip means the time has passed. The favourites card gets the same chip via its own `show_leave_by` option. Needs Leave by turned on in the integration options
- Train details dialog: a **Leave by** section (leave-by time with countdown, travel time and whether it is live or fixed, buffer, and the departure it is based on) for trains with a Leave By sensor, on both the main and favourites cards. Needs `show_leave_by: true`
- Visual editor toggles for `show_leave_by` in both cards
- Delay Repay panel: a whole-commute **Claim all** / **Dismiss all** action next to the outstanding count, for when claims build up across many different departure times rather than one repeating service (for example a frequent all-day route). It fetches the full outstanding list from the integration rather than just the latest 30 shown in the panel, so it clears every outstanding claim (and, for Dismiss all, every in-progress delay) for the commute in one click - not only the ones currently visible (refs adamf83/my-rail-commute issue 221)

### Changed
- Delay Repay panel: **Dismiss all** on a service group now also clears that service's in-progress ("in progress - claimable once the journey has finished") delays, not just its frozen claims, so it dismisses every outstanding delay against the service in one action. **Claim all** stays limited to frozen claims, since a live delay isn't claimable until it finishes. A service with only in-progress delays (no frozen claims yet) now gets a group header too, once it has more than one (refs adamf83/my-rail-commute issue 221)

### Fixed
- Visual editor: toggle labels showed as blank on recent Home Assistant versions (`ha-formfield` no longer renders its `label`). Toggles now use their own label markup in both card editors

## [1.0.12] - 2026-11-29

### Added
- Delay Repay panel: outstanding claims are grouped by the recurring scheduled train (origin, destination, departure time) instead of by day, and a group with more than one outstanding claim gets **Claim all (N)** / **Dismiss all (N)** buttons that act on every claim in the group at once (refs adamf83/my-rail-commute issue 221)

## [1.0.11] - 2026-10-18

### Added
- Favourites card (`my-rail-commute-favourites-card`): a separate card type that lists your favourite daily trains with their live state (upcoming, departed, cancelled, later today, not running), including trains that have already left. Reads the `favourite_trains` attribute of the summary sensor, so it needs a My Rail Commute version with favourite trains and times entered under **Configure**. The existing card is unchanged
- Favourites card now uses the same row layout as the main card (larger times, platform column, status icons, operator line); the operator is shown by default
- Favourites card: tapping a row opens the same train details dialog as the main card, and it gains the main card's display options (`show_route`, `show_delay_reason`, `show_calling_points`, `max_calling_points`, `show_journey_time`, `status_icons`, `tap_action`, `hold_action`). The dialog is now shared between both cards
- Train details popup: tap any value (service ID, platform, times, calling points) to copy it to the clipboard

### Changed
- Favourites card editor: the entity picker now only lists My Rail Commute summary sensors (previously any sensor)

## [1.0.10] - 2026-10-10

### Added
- Delay Repay claim assistant (opt-in via `show_delay_repay`): footer button with an unclaimed-journeys badge, a claims panel with "Mark claimed" and "Dismiss" actions, and a "Claim" chip on late or cancelled trains. Needs Delay Repay tracking enabled in the integration
- Visual editor toggle for `show_delay_repay`
- Delay Repay: tap a claim to see its service details (platform, scheduled vs expected or actual times, delay reason and calling points). Needs the matching integration version, which keeps a snapshot of the service while the train is live and returns it from `get_delay_repay_claims`; older versions show the claim's basic fields with a note that stop details were not recorded

### Fixed
- Delay Repay: "Mark claimed" and "Dismiss" did nothing because the claims sensor did not expose its config entry ID. The card now falls back to the entity registry and shows an error if the entry cannot be found (the integration also now exposes `entry_id`)
- Delay Repay: tapping "Claim" on a live late or cancelled train opened an empty panel because only finished journeys were listed. In-progress journeys are now shown (with the integration's `pending_claims` attribute), and the chip only appears on trains the integration has recorded

## [1.0.9] - 2026-09-28

### Added
- Per-train destination shown in Full/Compact/Next-Only views for all-departures mode, matching the Departure Board view

### Fixed
- Show the cancellation reason on cancelled trains, including when sourced from the `all_trains` attribute under a different key name

## [1.0.8] - 2026-09-23

### Added
- Full train details dialog on tap, showing scheduled/expected departure, scheduled/estimated arrival, platform, operator, status, delay reason, journey time, and calling points
- New `train-details` tap action, separate from `more-info`, to open the card's own dialog

### Changed
- `tap_action: more-info` now opens Home Assistant's native more-info popup again instead of the card's custom dialog

### Fixed
- Show origin station in the train details dialog title
- Don't prefix "Platform"/"Plat" label for rail replacement bus services (platform text already mentions "via Bus")

## [1.0.7] - 2026-07-25

### Changed
- Version bump to 1.0.7

## [1.0.5] - 2026-04-11

### Added
- Release workflow to attach built JS as a release asset
- Show "Entity not found" in card UI when entity is missing

### Fixed
- Fixed show_journey_time toggle by calculating duration from arrival/departure times
- Guard estimated_arrival status text before calculating journey duration
- Compute journey_duration in all_trains data path
- Consistent error handling in formatTime and getRelativeTime utils
- Only trigger release workflow on stable releases, not pre-releases
- Fixed visual editor dropdowns for HA 2026.4 compatibility

## [1.0.4] - 2026-03-17

### Fixed
- Resolved high, medium, and low-severity bugs in card component
- Delay banner no longer bleeds through when reversing a route

## [1.0.3] - 2026-03-14

### Added
- Conditionally show return journey toggle only when a reverse route entity exists

### Fixed
- Show correct train status when `expected_departure` is "Delayed" with no time provided

## [1.0.2] - 2026-02-22

### Changed
- Version bump to 1.0.2

## [1.0.1] - 2026-01-12

### Changed
- Rebranded from "National Rail Commute Card" to "My Rail Commute Card" to match the integration name
- Updated all references, documentation, and file names

## [1.0.0] - 2026-01-11

### Added
- Initial release
- Full view mode with complete train information
- Compact view mode for space-constrained layouts
- Next-only view mode focusing on the immediate next train
- Departure board view mimicking UK railway station boards
- Support for light, dark, and auto themes
- Customizable display options (platform, operator, calling points, delay reasons)
- Interactive tap, hold, and double-tap actions
- Visual card editor for easy configuration
- Status color coding (on-time, minor delay, major delay, cancelled)
- Responsive design for mobile and desktop
- HACS integration
- Example configurations and automations
