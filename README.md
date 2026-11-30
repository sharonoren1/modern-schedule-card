# Modern Schedule & Shabbat Timer Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://github.com/hacs/integration)
[![GitHub Release](https://img.shields.io/github/release/sharonoren1/modern-schedule-card.svg)](https://github.com/sharonoren1/modern-schedule-card/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-FFDD00?style=flat&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/orensharon)

A modern, zero-dependency Lovelace **schedule & Shabbat timer card** for **Home Assistant**, combining mobile-friendly time pickers, **Jewish Calendar** & **Issur Melacha** awareness, relative candle-lighting / havdalah offsets, **Full & Compact Tile modes**, multi-language & RTL support, Sections View sizing, and a built-in Visual Editor.

![Modern Schedule Card Demo](images/modern-schedule-card.gif)

![Modern Schedule Card Configurations](images/modern-schedule-card-configurations.gif)

---

## Features

- **Mobile-Friendly Time Pickers** — Quickly adjust `input_datetime.*` and `time.*` entities using `+` / `−` buttons with configurable minute steps, `±1h` nudges, or direct native time picker input.
- **Jewish Calendar & Issur Melacha Integration** — Displays real-time **Issur Melacha** status (`Issur Melacha` / `Weekday`) and **Candle Lighting / Havdalah** times in the card header.
- **Shabbat Lock (`lock_on_issur_melacha`)** — Optionally locks manual schedule adjustments and toggles while **Issur Melacha** is active.
- **Fixed Clock Time or Relative Shabbat Offsets** — Each ON/OFF endpoint can use a fixed time (`input_datetime.*` / `time.*`) or a minute offset (`number.*` / `input_number.*`) before or after candle lighting / havdalah, with live calculated clock previews when Shabbat time sensors are linked.
- **Multi-Window Schedules** — Add multiple schedule windows (such as Friday Evening, Shabbat Morning, or Afternoon), toggle each window independently (`input_boolean.*`, `switch.*`, or `automation.*`), and reorder them via drag-and-drop in the Visual Editor.
- **Full & Compact Tile Modes (`compact`)** — Switch between detailed time-picker controls and a sleek compact summary per window.
- **Optional Target Entity Toggle (`entity`)** — Link a `switch.*`, `water_heater.*`, `light.*`, `input_boolean.*`, `climate.*`, or `fan.*` entity for quick header power control.
- **Multi-Language & Full RTL Support** — Auto-detects Home Assistant's language (or set manually) with built-in translations for **English, Hebrew (עברית), Russian (Русский), French (Français), German (Deutsch), Spanish (Español), Italian (Italiano), and Dutch (Nederlands)** — for both the card and the Visual Editor.
- **Home Assistant Sections View & Accessibility** — Implements `getGridOptions()` for native drag-to-resize layouts, adapts to Light & Dark Mode via official Home Assistant CSS variables, and supports haptic feedback.

---

## Installation

### Via HACS (Custom Repository)

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=sharonoren1&repository=modern-schedule-card&category=plugin)

1. Open **HACS** in Home Assistant.
2. Click the three dots (`⋮`) in the top-right corner and select **Custom repositories**.
3. Add `https://github.com/sharonoren1/modern-schedule-card` with category **Dashboard** (Lovelace).
4. Search for **Modern Schedule & Shabbat Timer Card** and click **Download**.
5. Reload your browser / Home Assistant app.

### Manual Installation

1. Download `modern-schedule-card.js` from the latest release.
2. Copy it to `/config/www/modern-schedule-card/modern-schedule-card.js`.
3. Go to **Settings → Dashboards → Resources → Add Resource**:
   - URL: `/local/modern-schedule-card/modern-schedule-card.js`
   - Resource type: **JavaScript Module**

---

## Configuration

You can configure the card completely via the **Visual Editor**, or using YAML:

### Full Shabbat Schedule Example (Fixed Time + Relative Offsets)

```yaml
type: custom:modern-schedule-card
name: Shabbat Boiler Schedule
entity: switch.boiler
issur_melacha_entity: binary_sensor.jewish_calendar_issur_melacha_in_effect
shabbat_start_entity: sensor.jewish_calendar_upcoming_shabbat_candle_lighting
shabbat_end_entity: sensor.jewish_calendar_upcoming_shabbat_havdalah
step_minutes: 5
lock_on_issur_melacha: true
show_shabbat_times: true
compact: false
haptic: true
language: auto
slots:
  - name: Friday Evening
    enable_entity: input_boolean.shabbat_slot_1_enabled
    start_mode: offset
    start_offset_entity: input_number.shabbat_slot_1_before_in
    start_offset_ref: before_in
    end_mode: fixed
    end_entity: input_datetime.shabbat_slot_1_off
  - name: Shabbat Morning
    enable_entity: input_boolean.shabbat_slot_2_enabled
    start_mode: fixed
    start_entity: input_datetime.shabbat_slot_2_on
    end_mode: offset
    end_offset_entity: input_number.shabbat_slot_2_after_out
    end_offset_ref: after_out
