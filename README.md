# Modern Schedule & Shabbat Timer Card

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/sharonoren1/modern-schedule-card.svg)](https://github.com/sharonoren1/modern-schedule-card/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/orensharon)

A modern, zero-dependency Lovelace **schedule & Shabbat timer card** for **Home Assistant**, featuring mobile-friendly time pickers, Jewish Calendar integration, relative candle-lighting and havdalah offsets, multi-window schedules, compact mode, RTL support, Sections View sizing, and a built-in Visual Editor.

If you find this card useful and want to support its ongoing development, feel free to buy me a coffee!

<a href="https://www.buymeacoffee.com/orensharon" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

## Features

- **Mobile-Friendly Time Pickers** — Adjust `input_datetime.*` and `time.*` entities using configurable minute steps (`+` / `−`), quick `-1h` / `+1h` hour nudges, or the native time picker input.
- **Jewish Calendar & Issur Melacha Integration** — Displays live **Issur Melacha** vs. weekday status, optional candle-lighting and havdalah times bar, and optional control locking (`lock_on_issur_melacha`) while Issur Melacha is active.
- **Fixed Clock Time & Relative Shabbat Offsets** — Configure each window's **ON** and **OFF** endpoints either as a fixed clock time (`input_datetime.*` / `time.*`) or as a minute offset (`number.*` / `input_number.*`) relative to candle lighting or havdalah (`before_in`, `after_in`, `before_out`, `after_out`) with live calculated clock previews.
- **Multi-Window Schedules & Per-Window Toggles** — Add multiple schedule windows, toggle each window via an `input_boolean`, `switch`, or `automation` entity, and drag-and-drop to reorder windows in the Visual Editor.
- **Target Entity Control** — Optional header power toggle and quick `more-info` access for a target entity (such as a water heater/boiler, switch, light, climate, fan, or `input_boolean`).
- **Compact Mode** — Switch to a clean summary view (`compact: true`) displaying each window's schedule at a glance.
- **Multi-Language & Full RTL Support** — Auto-detects Home Assistant's language (or set manually) with built-in translations for **English, Hebrew (עברית), Russian (Русский), French (Français), German (Deutsch), Spanish (Español), Italian (Italiano), and Dutch (Nederlands)** — for both the card and the Visual Editor.
- **Home Assistant Sections View** — Implements `getGridOptions()` and `getCardSize()` for responsive dashboard layouts.
- **Built-in Visual Editor** — Configure target entities, Jewish Calendar sensors, minute step, Shabbat lock, compact mode, language, and multi-window schedules directly from the UI.
- **Pure CSS & SVG, Zero Dependencies** — Adapts to Home Assistant light/dark themes and CSS variables with optional haptic feedback.

---

## Schedule Modes

| Mode | Supported Entities | Behavior |
| --- | --- | --- |
| `fixed` *(default)* | `input_datetime.*`, `time.*` | Sets an exact clock time via `+` / `−` minute steps, `-1h` / `+1h` nudges, or the native time picker. |
| `offset` | `number.*`, `input_number.*` | Sets a minute offset relative to `before_in`, `after_in`, `before_out`, or `after_out`, and previews the resulting clock time when candle-lighting / havdalah sensors are provided. |

---

## Installation

### Via HACS

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=sharonoren1&repository=modern-schedule-card&category=plugin)

1. Open **HACS** in Home Assistant.
2. Search for **Modern Schedule Card**.
3. Click **Download**.
4. Reload your browser / Home Assistant app.

### Manual Installation

1. Download `modern-schedule-card.js` from the latest release.
2. Copy it to `/config/www/modern-schedule-card/modern-schedule-card.js`.
3. Go to **Settings → Dashboards → Resources → Add Resource**:
   - URL: `/local/modern-schedule-card/modern-schedule-card.js`
   - Resource type: **JavaScript Module**

---

## Configuration

You can configure the card completely via the **Visual Editor**, or using YAML:

### Basic Fixed-Time Schedule Example

```yaml
type: custom:modern-schedule-card
name: Boiler Schedule
entity: switch.boiler_relay
step_minutes: 5
language: auto
slots:
  - name: Morning
    enable_entity: input_boolean.boiler_morning_enabled
    start_mode: fixed
    start_entity: input_datetime.boiler_morning_on
    end_mode: fixed
    end_entity: input_datetime.boiler_morning_off
```

### Shabbat Timer & Relative Offset Example

```yaml
type: custom:modern-schedule-card
name: Shabbat Lighting
entity: switch.shabbat_lamp
issur_melacha_entity: binary_sensor.jewish_calendar_issur_melacha
shabbat_start_entity: sensor.jewish_calendar_upcoming_candle_lighting
shabbat_end_entity: sensor.jewish_calendar_upcoming_havdalah
show_shabbat_times: true
lock_on_issur_melacha: true
step_minutes: 5
slots:
  - name: Friday Night
    enable_entity: input_boolean.shabbat_friday_slot
    start_mode: offset
    start_offset_entity: input_number.shabbat_on_before_in
    start_offset_ref: before_in
    end_mode: offset
    end_offset_entity: input_number.shabbat_off_after_in
    end_offset_ref: after_in
  - name: Motzei Shabbat
    enable_entity: input_boolean.shabbat_motzei_slot
    start_mode: fixed
    start_entity: input_datetime.motzei_shabbat_on
    end_mode: offset
    end_offset_entity: input_number.shabbat_off_after_out
    end_offset_ref: after_out
```

---

## Options Reference

### Card Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `slots` | `list` | `[]` | List of schedule window objects (editable and reorderable from the Visual Editor). |
| `name` | `string` | `""` | Optional card header title (falls back to target entity friendly name or default title). |
| `entity` | `string` | `""` | Optional target entity (`switch`, `water_heater`, `light`, `input_boolean`, `climate`, `fan`) for header toggle and more-info. |
| `issur_melacha_entity` | `string` | `""` | Optional Jewish Calendar `binary_sensor` or `sensor` indicating active Issur Melacha (`on` / `true` / `active`). |
| `shabbat_start_entity` | `string` | `""` | Optional `sensor` providing candle lighting / Shabbat start time. |
| `shabbat_end_entity` | `string` | `""` | Optional `sensor` providing havdalah / Shabbat end time. |
| `show_shabbat_times` | `boolean` | `true` | Show candle lighting and havdalah times bar when available. |
| `lock_on_issur_melacha` | `boolean` | `false` | Lock manual time/offset changes and guarded toggles while Issur Melacha is active. |
| `step_minutes` | `number` | `5` | Minute increment/decrement step (`1`–`30`) for `+` / `−` buttons. |
| `compact` | `boolean` | `false` | Display a compact summary line per window instead of full picker controls. |
| `haptic` | `boolean` | `true` | Trigger subtle haptic feedback on interactions. |
| `language` | `string` | `auto` | UI language: `auto`, `en`, `he`, `ru`, `fr`, `de`, `es`, `it`, `nl`. |
| `rtl` | `auto \| boolean` | `auto` | Force RTL (`true` / `false`) or auto-detect from language / Home Assistant direction. |

### Per-Slot (`slots`) Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `Window <n>` | Display name for the schedule window. |
| `enable_entity` | `string` | `""` | Optional `input_boolean`, `switch`, or `automation` entity toggling this window. |
| `start_mode` | `string` | `fixed` | Turn-ON mode: `fixed` or `offset`. |
| `start_entity` | `string` | `""` | Time entity (`input_datetime.*` / `time.*`) when `start_mode` is `fixed`. |
| `start_offset_entity` | `string` | `""` | Minutes entity (`number.*` / `input_number.*`) when `start_mode` is `offset`. |
| `start_offset_ref` | `string` | `before_in` | Reference point for turn-ON offset: `before_in`, `after_in`, `before_out`, `after_out`. |
| `end_mode` | `string` | `fixed` | Turn-OFF mode: `fixed` or `offset`. |
| `end_entity` | `string` | `""` | Time entity (`input_datetime.*` / `time.*`) when `end_mode` is `fixed`. |
| `end_offset_entity` | `string` | `""` | Minutes entity (`number.*` / `input_number.*`) when `end_mode` is `offset`. |
| `end_offset_ref` | `string` | `after_in` | Reference point for turn-OFF offset: `before_in`, `after_in`, `before_out`, `after_out`. |

---

## Support

If you find this card useful and want to support its ongoing development, feel free to buy me a coffee!

<a href="https://www.buymeacoffee.com/orensharon" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

## License

MIT License © 2026 [Oren Sharon](https://github.com/sharonoren1)