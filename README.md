# Modern Schedule & Shabbat Timer Card

[![hacs_badge](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/sharonoren1/modern-schedule-card.svg)](https://github.com/sharonoren1/modern-schedule-card/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/orensharon)

A modern, zero-dependency Lovelace **schedule & Shabbat/Chag timer card** for **Home Assistant**, combining **Regular Days** entity groups with **Shabbat & Chag (Issur Melacha)** scheduling, automatic earliest-boundary detection, global before-in and after-out offsets, bulk and per-group toggles, inline entity management, RTL support, Sections View sizing, and a built-in Visual Editor.

If you find this card useful and want to support its ongoing development, feel free to buy me a coffee!

<a href="https://www.buymeacoffee.com/orensharon" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

## Features

- **Dual-Tab Schedule (`Regular Days` & `Shabbat & Chag`)** — Separate daily/weekly group schedules from Shabbat & Chag rules in a clean segmented layout.
- **Earliest Upcoming Shabbat or Chag Boundary** — Automatically detects your Home Assistant **Jewish Calendar** sensors (`issur_melacha`, candle lighting, havdalah, and optional Chag/Yom Tov sensors) and picks whichever upcoming event occurs first for both entry (`In`) and exit (`Out`).
- **Global Before-In & After-Out Offsets** — Configure default minutes before entry (`before_in_minutes`) and after exit (`after_out_minutes`), or link `number.*` / `input_number.*` entities, with automatic weekday and midnight rollover.
- **Entity Groups with Shared ON/OFF Day & Time** — Create multiple groups per tab, assign controllable entities (`light`, `switch`, `input_boolean`, `fan`) directly from the card or Visual Editor, and adjust ON/OFF days and times with hold-to-step minute and hour controls.
- **Bulk & Per-Group Toggles + Inline Renaming** — Toggle all groups in a tab at once (`All Groups`) or toggle and rename individual groups directly on the card.
- **Live Schedule Execution & Persistent State** — Evaluates active groups and triggers `turn_on` / `turn_off` at the scheduled day and time, with local state persistence across view switches and browser reloads.
- **Optional Issur Melacha Lock** — Lock manual schedule changes while Issur Melacha is active (`lock_on_issur_melacha: true`).
- **Multi-Language & Full RTL Support** — Auto-detects Home Assistant's language (or set manually) with built-in translations for **English**, **Hebrew (עברית)**, and **Russian (Русский)** — for both the card and the Visual Editor.
- **Home Assistant Sections View** — Implements `getGridOptions()` and `getCardSize()` for native dashboard layouts.

---

## Installation

### Via HACS

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=sharonoren1&repository=modern-schedule-card&category=plugin)

1. Open **HACS** in Home Assistant.
2. Search for **Modern Schedule Card** (or add `https://github.com/sharonoren1/modern-schedule-card` as a custom Lovelace repository).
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

You can configure the card completely via the **Visual Editor** (and manage groups/entities inline on the card), or using YAML:

```yaml
type: custom:modern-schedule-card
name: Shabbat & Lighting Schedule
language: auto
default_tab: shabbat
issur_melacha_entity: binary_sensor.jewish_calendar_issur_melacha
shabbat_in_entity: sensor.jewish_calendar_upcoming_candle_lighting
shabbat_out_entity: sensor.jewish_calendar_upcoming_havdalah
before_in_minutes: 20
after_out_minutes: 20
step_minutes: 5
hour_step: 1
show_times: true
lock_on_issur_melacha: false
haptic: true
weekday_groups:
  - name: Morning Lights
    enabled: true
    entities:
      - light.living_room
      - switch.hallway_lamp
    on_day: 0
    on_time: "07:00"
    off_day: 0
    off_time: "08:00"
shabbat_groups:
  - name: Shabbat & Chag Lights
    enabled: true
    entities:
      - light.living_room
      - light.dining_area
    on_day: 5
    on_time: "16:30"
    off_day: 6
    off_time: "18:00"
    use_before_in_offset: true
    use_after_out_offset: true
```

---

## Options Reference

### Card Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `""` | Optional card header title. |
| `language` | `string` | `auto` | UI language: `auto`, `en`, `he`, `ru`. |
| `default_tab` | `string` | `weekday` | Initial tab on load: `weekday` (Regular Days) or `shabbat` (Shabbat & Chag). |
| `issur_melacha_entity` | `string` | Auto-detected | Jewish Calendar `binary_sensor` or `sensor` for active Issur Melacha. |
| `shabbat_in_entity` | `string` | Auto-detected | `sensor` providing Shabbat candle-lighting time. |
| `shabbat_out_entity` | `string` | Auto-detected | `sensor` providing Shabbat havdalah time. |
| `chag_in_entity` | `string` | Auto-detected | Optional `sensor` providing Chag / Yom Tov start time. |
| `chag_out_entity` | `string` | Auto-detected | Optional `sensor` providing Chag / Yom Tov end time. |
| `before_in_minutes` | `number` | `20` | Minutes before earliest upcoming Shabbat/Chag entry (`In`). |
| `after_out_minutes` | `number` | `20` | Minutes after earliest upcoming Shabbat/Chag exit (`Out`). |
| `before_in_offset_entity` | `string` | `""` | Optional `number.*` / `input_number.*` entity overriding `before_in_minutes`. |
| `after_out_offset_entity` | `string` | `""` | Optional `number.*` / `input_number.*` entity overriding `after_out_minutes`. |
| `step_minutes` | `number` | `5` | Minute increment/decrement step (`1`–`30`) for `+` / `−` buttons. |
| `hour_step` | `number` | `1` | Hour step (`1`–`12`) for quick hour adjustment buttons. |
| `show_times` | `boolean` | `true` | Show the `In` / `Out` times bar when viewing the Shabbat & Chag tab. |
| `lock_on_issur_melacha` | `boolean` | `false` | Lock schedule modifications while Issur Melacha is active. |
| `haptic` | `boolean` | `true` | Trigger subtle haptic feedback on interactions. |
| `rtl` | `auto \| boolean` | `auto` | Force RTL (`true` / `false`) or auto-detect from language / Home Assistant direction. |
| `weekday_groups` | `list` | `[]` | List of schedule groups for Regular Days. |
| `shabbat_groups` | `list` | `[]` | List of schedule groups for Shabbat & Chag. |

### Group Options (`weekday_groups` & `shabbat_groups`)

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `Group <n>` | Display name for the group (editable inline on the card or in the editor). |
| `enabled` | `boolean` | `true` | Whether the group schedule is active. |
| `enable_entity` | `string` | `""` | Optional `input_boolean`, `switch`, or `automation` controlling group state. |
| `entities` | `list` | `[]` | Controllable entities (`light`, `switch`, `input_boolean`, `fan`) turned ON and OFF together. |
| `on_day` | `number` | `0` (`5` for Shabbat) | Day of week (`0` = Sun … `6` = Sat) for turn-ON. |
| `on_time` | `string` | `"07:00"` | `HH:MM` clock time for turn-ON (when not anchored to Shabbat/Chag offset). |
| `off_day` | `number` | `0` (`6` for Shabbat) | Day of week (`0` = Sun … `6` = Sat) for turn-OFF. |
| `off_time` | `string` | `"08:00"` | `HH:MM` clock time for turn-OFF (when not anchored to Shabbat/Chag offset). |
| `use_before_in_offset` | `boolean` | `true` (Shabbat tab) | Anchor ON day & time to `earliest In − before_in_minutes`. |
| `use_after_out_offset` | `boolean` | `true` (Shabbat tab) | Anchor OFF day & time to `earliest Out + after_out_minutes`. |

---

## Support

If you find this card useful and want to support its ongoing development, feel free to buy me a coffee!

<a href="https://www.buymeacoffee.com/orensharon" target="_blank">
  <img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="45" />
</a>

---

## License

MIT License © 2026 [Oren Sharon](https://github.com/sharonoren1)
