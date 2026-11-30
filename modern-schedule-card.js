/**
 * Modern Schedule & Shabbat Timer Card for Home Assistant
 * Repository: https://github.com/sharonoren1/modern-schedule-card
 * Author: Oren Sharon (sharonoren1)
 * License: MIT
 */

const CARD_VERSION = '1.1.0';

const RTL_LANGS = new Set(['he']);

const TRANSLATIONS = {
  en: {
    issurActive: 'Issur Melacha',
    chol: 'Weekday',
    shabbatIn: 'In',
    shabbatOut: 'Out',
    onLabel: 'ON',
    offLabel: 'OFF',
    minShort: 'm',
    hourShort: 'h',
    inPrefix: 'in',
    pastLabel: 'passed',
    todayBtn: 'Today',
    tomorrowBtn: 'Tomorrow',
    shabbatInBtn: 'Shabbat In',
    shabbatOutBtn: 'Shabbat Out',
    beforeIn: 'before candle lighting',
    afterOut: 'after havdalah',
    beforeOut: 'before havdalah',
    afterIn: 'after candle lighting',
    lockedNotice: 'Locked during Issur Melacha',
    noSlots: 'Select an entity or add time windows in the visual editor',
    turnOn: 'Turn On',
    turnOff: 'Turn Off',
    saving: 'Saving...',
    edGeneral: 'General & Shabbat Integration',
    edName: 'Card Title',
    edOptionalName: 'Schedule & Shabbat Timer',
    edLanguage: 'Language',
    edAuto: 'Auto (Home Assistant)',
    edPrimaryEntity: 'Primary DateTime / Time Entity (optional)',
    edTargetEntity: 'Target Controlled Entity (optional)',
    edIssurEntity: 'Issur Melacha Sensor (Jewish Calendar)',
    edStartEntity: 'Candle Lighting / Shabbat Start Sensor',
    edEndEntity: 'Havdalah / Shabbat End Sensor',
    edNone: '-- None --',
    edStepMinutes: 'Minute Step (+/-)',
    edHourStep: 'Hour Step (+/-)',
    edCommitDelay: 'Save Delay (ms, 0 = instant)',
    edShowRelative: 'Show relative time remaining',
    edQuickButtons: 'Show quick jump buttons (Today / Tomorrow / Shabbat)',
    edLockIssur: 'Lock controls during Issur Melacha',
    edShowShabbatTimes: 'Show Shabbat In/Out times',
    edCompact: 'Compact Mode',
    edHaptic: 'Haptic Feedback',
    edSlots: 'Schedule Time Slots',
    edAddSlot: '+ Add Time Window',
    edSlotName: 'Window Name (e.g. Friday Night)',
    edSlotEnableEntity: 'Enable Toggle (input_boolean / automation)',
    edStartSection: 'Turn ON Time',
    edEndSection: 'Turn OFF Time',
    edModeFixed: 'Fixed Clock Time (input_datetime / time)',
    edModeOffset: 'Relative to Shabbat (number minutes)',
    edTimeEntity: 'Time Entity (input_datetime.* / time.*)',
    edOffsetEntity: 'Minutes Entity (number.* / input_number.*)',
    edOffsetRef: 'Reference Point',
    edRefBeforeIn: 'Minutes BEFORE Shabbat In',
    edRefAfterIn: 'Minutes AFTER Shabbat In',
    edRefBeforeOut: 'Minutes BEFORE Shabbat Out',
    edRefAfterOut: 'Minutes AFTER Shabbat Out',
    edRemove: 'Remove',
    edDragReorder: 'Drag to reorder',
  },
  he: {
    issurActive: 'איסור מלאכה',
    chol: 'חול',
    shabbatIn: 'כניסה',
    shabbatOut: 'יציאה',
    onLabel: 'הדלקה',
    offLabel: 'כיבוי',
    minShort: 'דק׳',
    hourShort: 'שע׳',
    inPrefix: 'בעוד',
    pastLabel: 'עבר',
    todayBtn: 'היום',
    tomorrowBtn: 'מחר',
    shabbatInBtn: 'כניסת שבת',
    shabbatOutBtn: 'מוצאי שבת',
    beforeIn: 'לפני כניסת שבת',
    afterOut: 'אחרי צאת שבת',
    beforeOut: 'לפני צאת שבת',
    afterIn: 'אחרי כניסת שבת',
    lockedNotice: 'נעול בזמן איסור מלאכה',
    noSlots: 'בחר ישות זמן או הוסף חלונות זמן בעורך הוויזואלי',
    turnOn: 'הדלק',
    turnOff: 'כבה',
    saving: 'שומר...',
    edGeneral: 'הגדרות כלליות ואינטגרציית שבת',
    edName: 'כותרת הכרטיס',
    edOptionalName: 'שעון שבת ומתזמן',
    edLanguage: 'שפה',
    edAuto: 'אוטומטי (Home Assistant)',
    edPrimaryEntity: 'ישות תאריך/שעה ראשית (אופציונלי)',
    edTargetEntity: 'ישות נשלטת (אופציונלי)',
    edIssurEntity: 'חיישן איסור מלאכה (Jewish Calendar)',
    edStartEntity: 'חיישן כניסת שבת (Candle Lighting)',
    edEndEntity: 'חיישן צאת שבת (Havdalah)',
    edNone: '-- ללא --',
    edStepMinutes: 'קפיצת דקות (+/-)',
    edHourStep: 'קפיצת שעות (+/-)',
    edCommitDelay: 'השהיית שמירה (מילישניות, 0 = מיידי)',
    edShowRelative: 'הצג זמן יחסי נותר',
    edQuickButtons: 'הצג כפתורי קיצור מהיר (היום / מחר / שבת)',
    edLockIssur: 'נעל שינויים ידניים בזמן איסור מלאכה',
    edShowShabbatTimes: 'הצג שעות כניסת ויציאת שבת',
    edCompact: 'מצב קומפקטי',
    edHaptic: 'רטט במגע (Haptic)',
    edSlots: 'חלונות זמן (הדלקה וכיבוי)',
    edAddSlot: '+ הוסף חלון זמן',
    edSlotName: 'שם החלון (לדוגמה: ערב שבת)',
    edSlotEnableEntity: 'מתג הפעלת חלון (input_boolean / automation)',
    edStartSection: 'זמן הדלקה (ON)',
    edEndSection: 'זמן כיבוי (OFF)',
    edModeFixed: 'שעה קבועה (input_datetime / time)',
    edModeOffset: 'זמן יחסי לשבת (number בדקות)',
    edTimeEntity: 'ישות שעה (input_datetime.* / time.*)',
    edOffsetEntity: 'ישות דקות (number.* / input_number.*)',
    edOffsetRef: 'נקודת ייחוס לשבת',
    edRefBeforeIn: 'דקות לפני כניסת שבת',
    edRefAfterIn: 'דקות אחרי כניסת שבת',
    edRefBeforeOut: 'דקות לפני צאת שבת',
    edRefAfterOut: 'דקות אחרי צאת שבת',
    edRemove: 'הסר',
    edDragReorder: 'גרור לשינוי סדר',
  },
  ru: {
    issurActive: 'Шаббат активен',
    chol: 'Будни',
    shabbatIn: 'Вход',
    shabbatOut: 'Выход',
    onLabel: 'ВКЛ',
    offLabel: 'ВЫКЛ',
    minShort: 'м',
    hourShort: 'ч',
    inPrefix: 'через',
    pastLabel: 'прошло',
    todayBtn: 'Сегодня',
    tomorrowBtn: 'Завтра',
    shabbatInBtn: 'Вход Шаббата',
    shabbatOutBtn: 'Исход Шаббата',
    beforeIn: 'до зажигания',
    afterOut: 'после авдалы',
    beforeOut: 'до авдалы',
    afterIn: 'после зажигания',
    lockedNotice: 'Заблокировано в Шаббат',
    noSlots: 'Выберите объект или добавьте интервалы в редакторе',
    turnOn: 'Включить',
    turnOff: 'Выключить',
    saving: 'Сохранение...',
    edGeneral: 'Общие настройки и Шаббат',
    edName: 'Заголовок карточки',
    edOptionalName: 'Таймер и расписание',
    edLanguage: 'Язык',
    edAuto: 'Авто (Home Assistant)',
    edPrimaryEntity: 'Основной объект даты/времени (опц.)',
    edTargetEntity: 'Целевой объект (опц.)',
    edIssurEntity: 'Датчик Исур Мелаха (Jewish Calendar)',
    edStartEntity: 'Датчик зажигания свечей',
    edEndEntity: 'Датчик Авдалы',
    edNone: '-- Нет --',
    edStepMinutes: 'Шаг минут (+/-)',
    edHourStep: 'Шаг часов (+/-)',
    edCommitDelay: 'Задержка сохранения (мс, 0 = сразу)',
    edShowRelative: 'Показывать оставшееся время',
    edQuickButtons: 'Кнопки быстрого перехода (Сегодня / Завтра / Шаббат)',
    edLockIssur: 'Блокировать управление в Шаббат',
    edShowShabbatTimes: 'Показать время входа и выхода',
    edCompact: 'Компактный режим',
    edHaptic: 'Виброотклик',
    edSlots: 'Интервалы расписания',
    edAddSlot: '+ Добавить интервал',
    edSlotName: 'Название (напр. Вечер пятницы)',
    edSlotEnableEntity: 'Переключатель интервала',
    edStartSection: 'Время включения (ON)',
    edEndSection: 'Время выключения (OFF)',
    edModeFixed: 'Фиксированное время (input_datetime / time)',
    edModeOffset: 'Относительно Шаббата (минуты)',
    edTimeEntity: 'Объект времени',
    edOffsetEntity: 'Объект минут (number.*)',
    edOffsetRef: 'Точка отсчёта',
    edRefBeforeIn: 'Минут ДО входа Шаббата',
    edRefAfterIn: 'Минут ПОСЛЕ входа Шаббата',
    edRefBeforeOut: 'Минут ДО выхода Шаббата',
    edRefAfterOut: 'Минут ПОСЛЕ выхода Шаббата',
    edRemove: 'Удалить',
    edDragReorder: 'Перетащите для сортировки',
  },
};

const LANGUAGE_OPTIONS = [
  { code: 'auto', label: null },
  { code: 'en', label: 'English' },
  { code: 'he', label: 'עברית (Hebrew)' },
  { code: 'ru', label: 'Русский (Russian)' },
];

const OFFSET_REF_OPTIONS = [
  { key: 'before_in', labelKey: 'edRefBeforeIn', shortKey: 'beforeIn', base: 'in', sign: -1 },
  { key: 'after_in', labelKey: 'edRefAfterIn', shortKey: 'afterIn', base: 'in', sign: 1 },
  { key: 'before_out', labelKey: 'edRefBeforeOut', shortKey: 'beforeOut', base: 'out', sign: -1 },
  { key: 'after_out', labelKey: 'edRefAfterOut', shortKey: 'afterOut', base: 'out', sign: 1 },
];

const ICONS = {
  candle: '<svg viewBox="0 0 24 24"><path d="M9 2h6v2H9V2zm3 3c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72V10H9v12h6V10h-2V8.72c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2zm-1 7h2v8h-2v-8z"/></svg>',
  power: '<svg viewBox="0 0 24 24"><path d="M13 3h-2v10h2V3zm4.83 2.17-1.42 1.42A6.92 6.92 0 0 1 19 12c0 3.87-3.13 7-7 7s-7-3.13-7-7c0-2.27 1.08-4.28 2.75-5.56L6.33 5.02A8.95 8.95 0 0 0 3 12a9 9 0 1 0 18 0c0-2.74-1.23-5.18-3.17-6.83z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>',
  grip: '<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
};

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveLang(configLang, hass) {
  if (configLang && configLang !== 'auto') {
    const base = String(configLang).toLowerCase().split(/[-_]/)[0];
    if (TRANSLATIONS[base]) return base;
  }
  const haLang = (hass?.language || hass?.locale?.language || document.documentElement.lang || 'en')
    .toLowerCase()
    .split(/[-_]/)[0];
  return TRANSLATIONS[haLang] ? haLang : 'en';
}

function t(lang, key) {
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function fireEvent(node, type, detail = {}, options = {}) {
  const event = new CustomEvent(type, {
    bubbles: options.bubbles !== undefined ? options.bubbles : true,
    cancelable: Boolean(options.cancelable),
    composed: options.composed !== undefined ? options.composed : true,
    detail,
  });
  node.dispatchEvent(event);
  return event;
}

function triggerHaptic(node, enabled, type = 'selection') {
  if (!enabled) return;
  try {
    fireEvent(node, 'haptic', type);
    if (navigator && typeof navigator.vibrate === 'function') {
      navigator.vibrate(type === 'failure' ? [25, 30, 25] : 8);
    }
  } catch (_) {
    // Ignore haptic errors
  }
}

function pad2(n) {
  return String(Math.floor(Math.abs(n))).padStart(2, '0');
}

function parseDateTimeState(stateObj) {
  if (!stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown') {
    return null;
  }
  const raw = String(stateObj.state || '').trim();
  const hasDateAttr = stateObj.attributes?.has_date;
  const hasTimeAttr = stateObj.attributes?.has_time;

  if (Number.isFinite(Number(stateObj.attributes?.hour)) && Number.isFinite(Number(stateObj.attributes?.minute)) && !hasDateAttr) {
    const now = new Date();
    return {
      date: now,
      hour: clamp(Number(stateObj.attributes.hour), 0, 23),
      minute: clamp(Number(stateObj.attributes.minute), 0, 59),
      hasDate: false,
      hasTime: true,
    };
  }

  const isoMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})[T\s](\d{2}):(\d{2})/);
  if (isoMatch) {
    const dt = new Date(
      Number(isoMatch[1]),
      Number(isoMatch[2]) - 1,
      Number(isoMatch[3]),
      Number(isoMatch[4]),
      Number(isoMatch[5]),
      0
    );
    return {
      date: dt,
      hour: dt.getHours(),
      minute: dt.getMinutes(),
      hasDate: true,
      hasTime: true,
    };
  }

  const dateOnlyMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (dateOnlyMatch) {
    const dt = new Date(Number(dateOnlyMatch[1]), Number(dateOnlyMatch[2]) - 1, Number(dateOnlyMatch[3]), 12, 0, 0);
    return {
      date: dt,
      hour: 12,
      minute: 0,
      hasDate: true,
      hasTime: hasTimeAttr === true,
    };
  }

  const timeMatch = raw.match(/(\d{1,2}):(\d{2})/);
  if (timeMatch) {
    const dt = new Date(raw);
    if (!Number.isNaN(dt.getTime()) && raw.includes('T')) {
      return {
        date: dt,
        hour: dt.getHours(),
        minute: dt.getMinutes(),
        hasDate: true,
        hasTime: true,
      };
    }
    const now = new Date();
    return {
      date: now,
      hour: clamp(Number(timeMatch[1]), 0, 23),
      minute: clamp(Number(timeMatch[2]), 0, 59),
      hasDate: false,
      hasTime: true,
    };
  }

  return null;
}

function formatTimeHM(hour, minute) {
  return `${pad2(hour)}:${pad2(minute)}`;
}

function formatDateShort(dateObj, lang) {
  if (!dateObj) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : lang, {
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
    }).format(dateObj);
  } catch (_) {
    return `${pad2(dateObj.getDate())}/${pad2(dateObj.getMonth() + 1)}`;
  }
}

function shiftMinutes(baseTime, deltaMinutes) {
  if (!baseTime) return null;
  const total = (((baseTime.hour * 60 + baseTime.minute + deltaMinutes) % 1440) + 1440) % 1440;
  return {
    hour: Math.floor(total / 60),
    minute: total % 60,
  };
}

function normalizeSlot(slot = {}, idx = 0) {
  return {
    name: slot.name || `Window ${idx + 1}`,
    enable_entity: slot.enable_entity || '',
    start_mode: slot.start_mode === 'offset' ? 'offset' : 'fixed',
    start_entity: slot.start_entity || '',
    start_offset_entity: slot.start_offset_entity || '',
    start_offset_ref: slot.start_offset_ref || 'before_in',
    end_mode: slot.end_mode === 'offset' ? 'offset' : 'fixed',
    end_entity: slot.end_entity || '',
    end_offset_entity: slot.end_offset_entity || '',
    end_offset_ref: slot.end_offset_ref || 'after_in',
  };
}

class ModernScheduleCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._rendered = false;
    this._lastSignature = null;
    this._pendingTimers = new Map();
    this._pendingValues = new Map();
    this._repeatTimer = null;
    this._repeatInterval = null;
    this._repeatCount = 0;
  }

  disconnectedCallback() {
    this._stopHoldRepeat();
    for (const timer of this._pendingTimers.values()) {
      clearTimeout(timer);
    }
    this._pendingTimers.clear();
  }

  static getConfigElement() {
    return document.createElement('modern-schedule-card-editor');
  }

  static getStubConfig(hass) {
    let issurEntity = '';
    let startEntity = '';
    let endEntity = '';
    let targetEntity = '';
    let firstTimeEntity = '';

    if (hass && hass.states) {
      const ids = Object.keys(hass.states);
      issurEntity = ids.find((id) => /issur_melacha/i.test(id)) || '';
      startEntity = ids.find((id) => /candle_lighting/i.test(id)) || '';
      endEntity = ids.find((id) => /havdalah/i.test(id)) || '';
      targetEntity =
        ids.find((id) => (id.startsWith('switch.') || id.startsWith('water_heater.')) && /boiler|shabbat|light|דוד|שבת/i.test(id)) ||
        ids.find((id) => id.startsWith('switch.')) ||
        '';
      firstTimeEntity =
        ids.find((id) => id.startsWith('input_datetime.') || id.startsWith('time.')) || '';
    }

    return {
      name: '',
      language: 'auto',
      primary_entity: '',
      entity: targetEntity,
      issur_melacha_entity: issurEntity,
      shabbat_start_entity: startEntity,
      shabbat_end_entity: endEntity,
      step_minutes: 5,
      hour_step: 1,
      commit_delay: 600,
      show_relative: true,
      quick_buttons: true,
      lock_on_issur_melacha: false,
      show_shabbat_times: true,
      compact: false,
      haptic: true,
      rtl: 'auto',
      slots: firstTimeEntity
        ? [
            normalizeSlot(
              {
                name: 'Schedule 1',
                start_mode: 'fixed',
                start_entity: firstTimeEntity,
              },
              0
            ),
          ]
        : [],
    };
  }

  setConfig(config) {
    this._config = {
      name: config?.name || config?.title || '',
      language: config?.language || 'auto',
      primary_entity: config?.primary_entity || '',
      entity: config?.entity || '',
      issur_melacha_entity: config?.issur_melacha_entity || '',
      shabbat_start_entity: config?.shabbat_start_entity || '',
      shabbat_end_entity: config?.shabbat_end_entity || '',
      step_minutes: clamp(Number(config?.step_minutes) || 5, 1, 30),
      hour_step: clamp(Number(config?.hour_step) || 1, 1, 12),
      commit_delay: clamp(Number(config?.commit_delay ?? 600), 0, 5000),
      show_relative: config?.show_relative !== false,
      quick_buttons: config?.quick_buttons !== false,
      lock_on_issur_melacha: Boolean(config?.lock_on_issur_melacha),
      show_shabbat_times: config?.show_shabbat_times !== false,
      compact: Boolean(config?.compact),
      haptic: config?.haptic !== false,
      rtl: config?.rtl !== undefined ? config.rtl : 'auto',
      slots: Array.isArray(config?.slots)
        ? config.slots.map((s, idx) => normalizeSlot(s, idx))
        : [],
    };

    this._rendered = false;
    this._lastSignature = null;
    this._renderStructure();
    if (this._hass) {
      this._updateState();
    }
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._config) return;
    const sig = `${this._getLang()}|${this._isRtl()}|${this._config.compact}|${this._config.slots.length}|${this._config.primary_entity}|${this._config.quick_buttons}`;
    if (!this._rendered || sig !== this._lastSignature) {
      this._renderStructure();
    }
    this._updateState();
  }

  getCardSize() {
    const primaryExtra = this._config?.primary_entity ? 2 : 0;
    if (this._config?.compact) return 2 + primaryExtra;
    const slotsCount = Math.max(1, (this._config?.slots || []).length);
    return 2 + primaryExtra + slotsCount * 2;
  }

  getGridOptions() {
    const primaryExtra = this._config?.primary_entity ? 2 : 0;
    if (this._config?.compact) {
      return { columns: 6, min_columns: 4, rows: 2 + primaryExtra, min_rows: 2 };
    }
    const rows = Math.min(12, Math.max(4, 2 + primaryExtra + (this._config?.slots?.length || 1) * 2));
    return { columns: 6, min_columns: 6, rows, min_rows: 3 };
  }

  _getLang() {
    return resolveLang(this._config?.language, this._hass);
  }

  _isRtl() {
    if (this._config?.rtl === true) return true;
    if (this._config?.rtl === false) return false;
    const lang = this._getLang();
    if (RTL_LANGS.has(lang)) return true;
    if (this._config?.language && this._config.language !== 'auto') return false;
    const docDir = document.documentElement.dir || document.body.dir || '';
    return docDir === 'rtl';
  }

  _isIssurMelachaActive() {
    const id = this._config.issur_melacha_entity;
    if (!id) return false;
    const st = String(this._hass?.states?.[id]?.state || '').toLowerCase();
    return st === 'on' || st === 'true' || st === 'active';
  }

  _isLocked() {
    return Boolean(this._config.lock_on_issur_melacha && this._isIssurMelachaActive());
  }

  _getShabbatTimes() {
    const startObj = this._config.shabbat_start_entity
      ? this._hass?.states?.[this._config.shabbat_start_entity]
      : null;
    const endObj = this._config.shabbat_end_entity
      ? this._hass?.states?.[this._config.shabbat_end_entity]
      : null;
    const parsedStart = parseDateTimeState(startObj);
    const parsedEnd = parseDateTimeState(endObj);
    return {
      inTime: parsedStart ? { hour: parsedStart.hour, minute: parsedStart.minute } : null,
      outTime: parsedEnd ? { hour: parsedEnd.hour, minute: parsedEnd.minute } : null,
    };
  }

  _scheduleServiceCommit(key, commitFn) {
    const delay = this._config.commit_delay ?? 600;
    if (delay <= 0) {
      commitFn();
      return;
    }
    if (this._pendingTimers.has(key)) {
      clearTimeout(this._pendingTimers.get(key));
    }
    this._updateSavingIndicator(true);
    const timer = setTimeout(() => {
      this._pendingTimers.delete(key);
      this._pendingValues.delete(key);
      this._updateSavingIndicator(this._pendingTimers.size > 0);
      commitFn();
    }, delay);
    this._pendingTimers.set(key, timer);
  }

  _updateSavingIndicator(isSaving) {
    const el = this.shadowRoot?.getElementById('saving-badge');
    if (el) {
      el.style.display = isSaving ? 'inline-flex' : 'none';
    }
  }

  _getCurrentFixedTime(entityId) {
    if (this._pendingValues.has(entityId)) {
      return this._pendingValues.get(entityId);
    }
    const parsed = parseDateTimeState(this._hass?.states?.[entityId]);
    if (parsed) {
      return { hour: parsed.hour, minute: parsed.minute, date: parsed.date, hasDate: parsed.hasDate };
    }
    return { hour: 18, minute: 0, date: new Date(), hasDate: false };
  }

  _commitFixedTime(entityId, nextObj) {
    if (!entityId || !this._hass) return;
    const domain = entityId.split('.')[0];
    const timeStr = `${pad2(nextObj.hour)}:${pad2(nextObj.minute)}:00`;
    if (domain === 'input_datetime') {
      const payload = { entity_id: entityId, time: timeStr };
      if (nextObj.hasDate && nextObj.date) {
        payload.date = `${nextObj.date.getFullYear()}-${pad2(nextObj.date.getMonth() + 1)}-${pad2(nextObj.date.getDate())}`;
      }
      this._hass.callService('input_datetime', 'set_datetime', payload);
    } else if (domain === 'time') {
      this._hass.callService('time', 'set_value', { entity_id: entityId, time: timeStr });
    } else if (domain === 'datetime') {
      const dt = nextObj.date ? new Date(nextObj.date) : new Date();
      dt.setHours(nextObj.hour, nextObj.minute, 0, 0);
      this._hass.callService('datetime', 'set_value', {
        entity_id: entityId,
        datetime: dt.toISOString(),
      });
    }
  }

  _adjustFixedTime(entityId, deltaMinutes) {
    if (!entityId || this._isLocked()) return;
    const current = this._getCurrentFixedTime(entityId);
    const totalRaw = current.hour * 60 + current.minute + deltaMinutes;
    const dayShift = Math.floor(totalRaw / 1440);
    const wrappedMinutes = ((totalRaw % 1440) + 1440) % 1440;
    const nextDate = current.date ? new Date(current.date) : new Date();
    if (current.hasDate && dayShift !== 0) {
      nextDate.setDate(nextDate.getDate() + dayShift);
    }
    const next = {
      hour: Math.floor(wrappedMinutes / 60),
      minute: wrappedMinutes % 60,
      date: nextDate,
      hasDate: current.hasDate,
    };
    this._pendingValues.set(entityId, next);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._updateState();
    this._scheduleServiceCommit(entityId, () => {
      const finalVal = this._pendingValues.get(entityId) || next;
      this._commitFixedTime(entityId, finalVal);
    });
  }

  _setExactFixedTime(entityId, rawValue) {
    if (!entityId || !rawValue || this._isLocked()) return;
    const parts = String(rawValue).split(':').map(Number);
    if (parts.length < 2 || Number.isNaN(parts[0]) || Number.isNaN(parts[1])) return;
    const current = this._getCurrentFixedTime(entityId);
    const next = {
      hour: clamp(parts[0], 0, 23),
      minute: clamp(parts[1], 0, 59),
      date: current.date,
      hasDate: current.hasDate,
    };
    this._pendingValues.set(entityId, next);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._updateState();
    this._scheduleServiceCommit(entityId, () => {
      this._commitFixedTime(entityId, next);
    });
  }

  _setQuickPreset(entityId, targetKind) {
    if (!entityId || this._isLocked()) return;
    const current = this._getCurrentFixedTime(entityId);
    const now = new Date();
    let nextDate = new Date(now);
    let hour = current.hour;
    let minute = current.minute;

    if (targetKind === 'tomorrow') {
      nextDate.setDate(now.getDate() + 1);
    } else if (targetKind === 'shabbat_in') {
      const sh = this._getShabbatTimes().inTime;
      if (sh) {
        hour = sh.hour;
        minute = sh.minute;
      }
    } else if (targetKind === 'shabbat_out') {
      const sh = this._getShabbatTimes().outTime;
      if (sh) {
        hour = sh.hour;
        minute = sh.minute;
      }
    }

    const next = { hour, minute, date: nextDate, hasDate: current.hasDate };
    this._pendingValues.set(entityId, next);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._updateState();
    this._scheduleServiceCommit(entityId, () => {
      this._commitFixedTime(entityId, next);
    });
  }

  _adjustOffsetMinutes(entityId, deltaMinutes) {
    if (!entityId || this._isLocked()) return;
    const stateObj = this._hass?.states?.[entityId];
    if (!stateObj) return;
    const domain = entityId.split('.')[0];
    const min = Number.isFinite(Number(stateObj.attributes?.min)) ? Number(stateObj.attributes.min) : 0;
    const max = Number.isFinite(Number(stateObj.attributes?.max)) ? Number(stateObj.attributes.max) : 240;
    const baseCurrent = this._pendingValues.has(entityId)
      ? this._pendingValues.get(entityId)
      : Number(stateObj.state);
    const base = Number.isNaN(Number(baseCurrent)) ? 0 : Number(baseCurrent);
    const next = clamp(Math.round(base + deltaMinutes), min, max);
    this._pendingValues.set(entityId, next);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._updateState();
    this._scheduleServiceCommit(entityId, () => {
      const valToSend = this._pendingValues.has(entityId) ? this._pendingValues.get(entityId) : next;
      this._hass.callService(domain, 'set_value', {
        entity_id: entityId,
        value: valToSend,
      });
    });
  }

  _toggleEntity(entityId, checkLock = true) {
    if (!entityId) return;
    if (checkLock && this._isLocked()) {
      triggerHaptic(this, this._config.haptic, 'failure');
      return;
    }
    const stateObj = this._hass?.states?.[entityId];
    if (!stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown') return;
    const domain = entityId.split('.')[0];
    const isOn = stateObj.state === 'on';
    triggerHaptic(this, this._config.haptic, 'light');
    this._hass.callService(domain, isOn ? 'turn_off' : 'turn_on', {
      entity_id: entityId,
    });
  }

  _openMoreInfo(entityId) {
    if (!entityId) return;
    fireEvent(this, 'hass-more-info', { entityId });
  }

  _formatRelativeToNow(targetDate, hour, minute, lang) {
    if (!this._config.show_relative) return '';
    const now = new Date();
    const target = targetDate ? new Date(targetDate) : new Date(now);
    target.setHours(hour, minute, 0, 0);
    if (!targetDate && target.getTime() < now.getTime()) {
      target.setDate(target.getDate() + 1);
    }
    const diffMins = Math.round((target.getTime() - now.getTime()) / 60000);
    if (diffMins < 0) {
      return t(lang, 'pastLabel');
    }
    const h = Math.floor(diffMins / 60);
    const m = diffMins % 60;
    const parts = [];
    if (h > 0) parts.push(`${h}${t(lang, 'hourShort')}`);
    if (m > 0 || h === 0) parts.push(`${m}${t(lang, 'minShort')}`);
    return `${t(lang, 'inPrefix')} ${parts.join(' ')}`;
  }

  _startHoldRepeat(stepFn) {
    this._stopHoldRepeat();
    stepFn();
    this._repeatCount = 0;
    this._repeatTimer = setTimeout(() => {
      this._repeatInterval = setInterval(() => {
        this._repeatCount += 1;
        stepFn();
        if (this._repeatCount > 12 && this._repeatInterval) {
          clearInterval(this._repeatInterval);
          this._repeatInterval = setInterval(stepFn, 75);
        }
      }, 150);
    }, 360);
  }

  _stopHoldRepeat() {
    if (this._repeatTimer) {
      clearTimeout(this._repeatTimer);
      this._repeatTimer = null;
    }
    if (this._repeatInterval) {
      clearInterval(this._repeatInterval);
      this._repeatInterval = null;
    }
    this._repeatCount = 0;
  }

  _renderEndpointHtml(slotIdx, side, mode, lang) {
    const isStart = side === 'start';
    const badgeLabel = t(lang, isStart ? 'onLabel' : 'offLabel');
    const badgeClass = isStart ? 'ep-badge-on' : 'ep-badge-off';
    const hStep = this._config.hour_step || 1;

    if (mode === 'offset') {
      return `
        <div class="endpoint-box" data-slot="${slotIdx}" data-side="${side}" data-mode="offset">
          <div class="ep-top">
            <span class="ep-badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
            <span class="ep-computed" id="ep-comp-${slotIdx}-${side}"></span>
          </div>
          <div class="picker-controls">
            <button type="button" class="step-btn" data-action="offset-dec" data-slot="${slotIdx}" data-side="${side}" aria-label="-">−</button>
            <div class="offset-readout" id="ep-val-${slotIdx}-${side}">0 ${escapeHtml(t(lang, 'minShort'))}</div>
            <button type="button" class="step-btn" data-action="offset-inc" data-slot="${slotIdx}" data-side="${side}" aria-label="+">+</button>
          </div>
          <div class="ep-sub-label" id="ep-ref-${slotIdx}-${side}"></div>
        </div>
      `;
    }

    return `
      <div class="endpoint-box" data-slot="${slotIdx}" data-side="${side}" data-mode="fixed">
        <div class="ep-top">
          <span class="ep-badge ${badgeClass}">${escapeHtml(badgeLabel)}</span>
          <div class="hour-nudges">
            <button type="button" class="mini-nudge" data-action="hour-dec" data-slot="${slotIdx}" data-side="${side}" title="-${hStep}h">−${hStep}h</button>
            <button type="button" class="mini-nudge" data-action="hour-inc" data-slot="${slotIdx}" data-side="${side}" title="+${hStep}h">+${hStep}h</button>
          </div>
        </div>
        <div class="picker-controls">
          <button type="button" class="step-btn" data-action="min-dec" data-slot="${slotIdx}" data-side="${side}" aria-label="-">−</button>
          <label class="time-pill-wrap">
            <span class="time-display" id="ep-val-${slotIdx}-${side}">--:--</span>
            <input type="time" class="native-time-input" data-slot="${slotIdx}" data-side="${side}" aria-label="${escapeHtml(badgeLabel)}" />
          </label>
          <button type="button" class="step-btn" data-action="min-inc" data-slot="${slotIdx}" data-side="${side}" aria-label="+">+</button>
        </div>
        <div class="ep-sub-label ep-rel" id="ep-rel-${slotIdx}-${side}"></div>
      </div>
    `;
  }

  _renderPrimaryEntityHtml(lang) {
    if (!this._config.primary_entity) return '';
    const hStep = this._config.hour_step || 1;
    const shabbatTimes = this._getShabbatTimes();
    return `
      <div class="primary-stepper-box">
        <div class="primary-head">
          <span class="primary-label" id="primary-entity-label"></span>
          <span class="primary-rel" id="primary-rel-text"></span>
        </div>
        <div class="primary-controls-row">
          <button type="button" class="step-btn lg-step" data-action="primary-min-dec" aria-label="-">−</button>
          <label class="time-pill-wrap lg-pill">
            <span class="time-display lg-time" id="primary-time-display">--:--</span>
            <input type="time" class="native-time-input" id="primary-native-time" />
          </label>
          <button type="button" class="step-btn lg-step" data-action="primary-min-inc" aria-label="+">+</button>
        </div>
        <div class="quick-row" ${this._config.quick_buttons ? '' : 'style="display:none;"'}>
          <button type="button" class="quick-chip" data-action="primary-hour-dec">−${hStep}${escapeHtml(t(lang, 'hourShort'))}</button>
          <button type="button" class="quick-chip" data-action="primary-hour-inc">+${hStep}${escapeHtml(t(lang, 'hourShort'))}</button>
          <button type="button" class="quick-chip" data-quick="today">${escapeHtml(t(lang, 'todayBtn'))}</button>
          <button type="button" class="quick-chip" data-quick="tomorrow">${escapeHtml(t(lang, 'tomorrowBtn'))}</button>
          ${
            shabbatTimes.inTime
              ? `<button type="button" class="quick-chip shabbat-chip" data-quick="shabbat_in">${escapeHtml(t(lang, 'shabbatInBtn'))}</button>`
              : ''
          }
          ${
            shabbatTimes.outTime
              ? `<button type="button" class="quick-chip shabbat-chip" data-quick="shabbat_out">${escapeHtml(t(lang, 'shabbatOutBtn'))}</button>`
              : ''
          }
        </div>
      </div>
    `;
  }

  _renderStructure() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();
    this._lastSignature = `${lang}|${isRtl}|${this._config.compact}|${this._config.slots.length}|${this._config.primary_entity}|${this._config.quick_buttons}`;

    const primaryHtml = this._renderPrimaryEntityHtml(lang);
    const slotsHtml =
      this._config.slots.length === 0 && !this._config.primary_entity
        ? `<div class="empty-state">${escapeHtml(t(lang, 'noSlots'))}</div>`
        : this._config.slots
            .map((slot, idx) => {
              const hasStart =
                slot.start_mode === 'offset' ? Boolean(slot.start_offset_entity) : Boolean(slot.start_entity);
              const hasEnd =
                slot.end_mode === 'offset' ? Boolean(slot.end_offset_entity) : Boolean(slot.end_entity);
              const hasEnable = Boolean(slot.enable_entity);

              return `
                <div class="slot-card" data-slot="${idx}">
                  <div class="slot-header">
                    <span class="slot-title" id="slot-title-${idx}">${escapeHtml(slot.name)}</span>
                    ${
                      hasEnable
                        ? `<button type="button" class="slot-switch" id="slot-sw-${idx}" data-slot="${idx}" role="switch" aria-checked="true">
                            <span class="slot-switch-thumb"></span>
                          </button>`
                        : ''
                    }
                  </div>
                  ${
                    this._config.compact
                      ? `<div class="compact-slot-summary" id="slot-compact-${idx}">--:-- → --:--</div>`
                      : `<div class="endpoints-grid ${hasStart && hasEnd ? 'two-cols' : 'one-col'}">
                          ${hasStart ? this._renderEndpointHtml(idx, 'start', slot.start_mode, lang) : ''}
                          ${hasEnd ? this._renderEndpointHtml(idx, 'end', slot.end_mode, lang) : ''}
                        </div>`
                  }
                </div>
              `;
            })
            .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --msc-radius: var(--ha-card-border-radius, 14px);
          --msc-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
          --msc-text: var(--primary-text-color, #1f2937);
          --msc-subtext: var(--secondary-text-color, #6b7280);
          --msc-ui: var(--primary-color, #0284c7);
          --msc-ui-soft: color-mix(in srgb, var(--msc-ui) 12%, transparent);
          --msc-divider: var(--divider-color, rgba(128, 128, 128, 0.2));
          --msc-surface: rgba(127, 127, 127, 0.06);
          --msc-shabbat: #d97706;
          --msc-shabbat-soft: rgba(245, 158, 11, 0.16);
        }

        ha-card {
          background: var(--msc-bg);
          border-radius: var(--msc-radius);
          color: var(--msc-text);
          box-sizing: border-box;
          overflow: hidden;
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        ha-card.is-issur {
          box-shadow: 0 0 0 1px rgba(245, 158, 11, 0.42), var(--ha-card-box-shadow, none);
        }

        .card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .title-group {
          display: flex;
          align-items: center;
          gap: 8px;
          min-width: 0;
        }

        .title-btn {
          background: none;
          border: none;
          padding: 0;
          margin: 0;
          font: inherit;
          font-size: 1.02rem;
          font-weight: 600;
          color: var(--msc-text);
          cursor: pointer;
          text-align: start;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .title-btn:hover { color: var(--msc-ui); }

        .saving-badge {
          display: none;
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--msc-ui);
          background: var(--msc-ui-soft);
          padding: 2px 7px;
          border-radius: 999px;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 6px;
          flex-shrink: 0;
        }

        .shabbat-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.74rem;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 999px;
          color: var(--msc-subtext);
          background: rgba(127, 127, 127, 0.12);
          white-space: nowrap;
        }

        .shabbat-pill svg { width: 13px; height: 13px; fill: currentColor; }

        ha-card.is-issur .shabbat-pill {
          color: #b45309;
          background: var(--msc-shabbat-soft);
        }

        .target-power-btn {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          color: var(--msc-subtext);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          transition: background 0.16s ease, color 0.16s ease, border-color 0.16s ease;
        }

        .target-power-btn svg { width: 17px; height: 17px; fill: currentColor; }
        .target-power-btn.is-on {
          background: var(--msc-ui);
          border-color: var(--msc-ui);
          color: #ffffff;
        }

        .shabbat-times-bar {
          display: none;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 7px 11px;
          border-radius: 9px;
          background: var(--msc-surface);
          border: 1px solid var(--msc-divider);
          font-size: 0.8rem;
          color: var(--msc-subtext);
          font-variant-numeric: tabular-nums;
        }

        .shabbat-times-bar.visible { display: flex; }

        .shabbat-time-item {
          display: inline-flex;
          align-items: center;
          gap: 5px;
        }

        .shabbat-time-item strong {
          color: var(--msc-text);
          font-weight: 700;
        }

        .lock-banner {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 8px;
          background: var(--msc-shabbat-soft);
          color: #b45309;
          font-size: 0.78rem;
          font-weight: 600;
        }

        ha-card.is-locked .lock-banner { display: flex; }
        .lock-banner svg { width: 14px; height: 14px; fill: currentColor; }

        .primary-stepper-box {
          border: 1px solid var(--msc-divider);
          border-radius: 12px;
          padding: 11px;
          background: var(--msc-surface);
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .primary-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          font-size: 0.84rem;
        }

        .primary-label {
          font-weight: 600;
          color: var(--msc-text);
        }

        .primary-rel {
          font-size: 0.76rem;
          font-weight: 600;
          color: var(--msc-ui);
        }

        .primary-rel.is-past {
          color: #dc2626;
        }

        .primary-controls-row {
          display: flex;
          align-items: center;
          gap: 8px;
          direction: ltr;
        }

        .step-btn.lg-step {
          width: 44px;
          height: 44px;
          font-size: 1.35rem;
          border-radius: 11px;
        }

        .time-pill-wrap.lg-pill {
          height: 44px;
          border-radius: 11px;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
        }

        .time-display.lg-time {
          font-size: 1.32rem;
        }

        .quick-row {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .quick-chip {
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          color: var(--msc-text);
          border-radius: 8px;
          padding: 5px 10px;
          font-size: 0.76rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .quick-chip:hover {
          border-color: var(--msc-ui);
          color: var(--msc-ui);
        }

        .quick-chip.shabbat-chip:hover {
          border-color: var(--msc-shabbat);
          color: var(--msc-shabbat);
        }

        .slots-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .slot-card {
          border: 1px solid var(--msc-divider);
          border-radius: 12px;
          padding: 10px 11px;
          background: var(--msc-surface);
          display: flex;
          flex-direction: column;
          gap: 9px;
          transition: opacity 0.2s ease, border-color 0.2s ease;
        }

        .slot-card.is-disabled {
          opacity: 0.52;
        }

        .slot-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .slot-title {
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--msc-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .slot-switch {
          position: relative;
          width: 38px;
          height: 22px;
          border-radius: 999px;
          border: none;
          background: rgba(127, 127, 127, 0.35);
          padding: 2px;
          cursor: pointer;
          transition: background 0.18s ease;
          flex-shrink: 0;
        }

        .slot-switch[aria-checked="true"] {
          background: var(--msc-ui);
        }

        .slot-switch-thumb {
          display: block;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
          transition: transform 0.18s ease;
        }

        ha-card[dir="ltr"] .slot-switch[aria-checked="true"] .slot-switch-thumb {
          transform: translateX(16px);
        }

        ha-card[dir="rtl"] .slot-switch[aria-checked="true"] .slot-switch-thumb {
          transform: translateX(-16px);
        }

        .endpoints-grid {
          display: grid;
          gap: 8px;
        }

        .endpoints-grid.two-cols {
          grid-template-columns: 1fr 1fr;
        }

        .endpoints-grid.one-col {
          grid-template-columns: 1fr;
        }

        @media (max-width: 400px) {
          .endpoints-grid.two-cols {
            grid-template-columns: 1fr;
          }
        }

        .endpoint-box {
          background: var(--msc-bg);
          border: 1px solid var(--msc-divider);
          border-radius: 10px;
          padding: 8px 9px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ep-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
        }

        .ep-badge {
          font-size: 0.7rem;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 6px;
          letter-spacing: 0.02em;
        }

        .ep-badge-on {
          color: var(--msc-ui);
          background: var(--msc-ui-soft);
        }

        .ep-badge-off {
          color: var(--msc-subtext);
          background: rgba(127, 127, 127, 0.12);
        }

        .ep-computed {
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--msc-ui);
          font-variant-numeric: tabular-nums;
        }

        .hour-nudges {
          display: inline-flex;
          align-items: center;
          gap: 3px;
        }

        .mini-nudge {
          border: 1px solid var(--msc-divider);
          background: transparent;
          color: var(--msc-subtext);
          border-radius: 5px;
          font-size: 0.66rem;
          font-weight: 600;
          padding: 1px 5px;
          cursor: pointer;
          font-family: inherit;
        }

        .mini-nudge:hover {
          color: var(--msc-ui);
          border-color: var(--msc-ui);
        }

        .picker-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          direction: ltr;
        }

        .step-btn {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: 1px solid var(--msc-divider);
          background: var(--msc-surface);
          color: var(--msc-text);
          font-size: 1.05rem;
          font-weight: 700;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
          user-select: none;
          -webkit-user-select: none;
          touch-action: manipulation;
          transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
        }

        .step-btn:hover {
          border-color: var(--msc-ui);
          color: var(--msc-ui);
          background: var(--msc-ui-soft);
        }

        .step-btn:active {
          transform: scale(0.95);
        }

        ha-card.is-locked .step-btn,
        ha-card.is-locked .mini-nudge,
        ha-card.is-locked .native-time-input,
        ha-card.is-locked .quick-chip {
          pointer-events: none;
          opacity: 0.45;
        }

        .time-pill-wrap {
          position: relative;
          flex: 1;
          min-width: 0;
          height: 32px;
          border-radius: 8px;
          background: var(--msc-surface);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          overflow: hidden;
        }

        .time-pill-wrap:hover {
          background: var(--msc-ui-soft);
        }

        .time-display {
          font-size: 1.08rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          color: var(--msc-text);
          pointer-events: none;
        }

        .native-time-input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
          border: none;
        }

        .offset-readout {
          flex: 1;
          text-align: center;
          font-size: 0.98rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          color: var(--msc-text);
          direction: inherit;
        }

        .ep-sub-label {
          font-size: 0.72rem;
          color: var(--msc-subtext);
          text-align: center;
          line-height: 1.25;
        }

        .compact-slot-summary {
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--msc-subtext);
          font-variant-numeric: tabular-nums;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .empty-state {
          text-align: center;
          font-size: 0.84rem;
          color: var(--msc-subtext);
          padding: 16px 8px;
          border: 1px dashed var(--msc-divider);
          border-radius: 10px;
        }
      </style>

      <ha-card dir="${isRtl ? 'rtl' : 'ltr'}">
        <div class="card-header">
          <div class="title-group">
            <button type="button" class="title-btn" id="card-title"></button>
            <span class="saving-badge" id="saving-badge">${escapeHtml(t(lang, 'saving'))}</span>
          </div>
          <div class="header-right">
            <span class="shabbat-pill" id="shabbat-pill" style="display:none;">
              ${ICONS.candle}
              <span id="shabbat-pill-text"></span>
            </span>
            <button type="button" class="target-power-btn" id="target-power-btn" style="display:none;" aria-label="Toggle">
              ${ICONS.power}
            </button>
          </div>
        </div>

        <div class="shabbat-times-bar" id="shabbat-times-bar">
          <span class="shabbat-time-item" id="shabbat-in-item"></span>
          <span class="shabbat-time-item" id="shabbat-out-item"></span>
        </div>

        <div class="lock-banner" id="lock-banner">
          ${ICONS.lock}
          <span>${escapeHtml(t(lang, 'lockedNotice'))}</span>
        </div>

        ${primaryHtml}

        <div class="slots-list" id="slots-list">
          ${slotsHtml}
        </div>
      </ha-card>
    `;

    this._bindEvents();
    this._rendered = true;
  }

  _bindEvents() {
    const root = this.shadowRoot;

    const titleBtn = root.getElementById('card-title');
    if (titleBtn) {
      titleBtn.addEventListener('click', () => {
        const target = this._config.primary_entity || this._config.entity || this._config.issur_melacha_entity;
        if (target) this._openMoreInfo(target);
      });
    }

    const shabbatPill = root.getElementById('shabbat-pill');
    if (shabbatPill) {
      shabbatPill.style.cursor = 'pointer';
      shabbatPill.addEventListener('click', () => {
        if (this._config.issur_melacha_entity) {
          this._openMoreInfo(this._config.issur_melacha_entity);
        }
      });
    }

    const powerBtn = root.getElementById('target-power-btn');
    if (powerBtn) {
      powerBtn.addEventListener('click', () => {
        if (this._config.entity) {
          this._toggleEntity(this._config.entity, true);
        }
      });
    }

    root.querySelectorAll('.slot-switch').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.slot);
        const slot = this._config.slots[idx];
        if (slot?.enable_entity) {
          this._toggleEntity(slot.enable_entity, true);
        }
      });
    });

    const step = this._config.step_minutes || 5;
    const hStep = (this._config.hour_step || 1) * 60;

    root.querySelectorAll('.step-btn, .mini-nudge').forEach((btn) => {
      const action = btn.dataset.action;
      const runAction = () => {
        if (action === 'primary-min-dec') {
          this._adjustFixedTime(this._config.primary_entity, -step);
          return;
        }
        if (action === 'primary-min-inc') {
          this._adjustFixedTime(this._config.primary_entity, step);
          return;
        }
        const idx = Number(btn.dataset.slot);
        const side = btn.dataset.side;
        const slot = this._config.slots[idx];
        if (!slot) return;

        if (action === 'min-dec' || action === 'min-inc' || action === 'hour-dec' || action === 'hour-inc') {
          const entityId = side === 'start' ? slot.start_entity : slot.end_entity;
          let delta = 0;
          if (action === 'min-dec') delta = -step;
          if (action === 'min-inc') delta = step;
          if (action === 'hour-dec') delta = -hStep;
          if (action === 'hour-inc') delta = hStep;
          this._adjustFixedTime(entityId, delta);
        } else if (action === 'offset-dec' || action === 'offset-inc') {
          const entityId = side === 'start' ? slot.start_offset_entity : slot.end_offset_entity;
          const delta = action === 'offset-dec' ? -step : step;
          this._adjustOffsetMinutes(entityId, delta);
        }
      };

      btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        this._startHoldRepeat(runAction);
      });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach((evtName) => {
        btn.addEventListener(evtName, () => this._stopHoldRepeat());
      });
    });

    root.querySelectorAll('.quick-chip[data-action]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const act = chip.dataset.action;
        if (act === 'primary-hour-dec') this._adjustFixedTime(this._config.primary_entity, -hStep);
        if (act === 'primary-hour-inc') this._adjustFixedTime(this._config.primary_entity, hStep);
      });
    });

    root.querySelectorAll('.quick-chip[data-quick]').forEach((chip) => {
      chip.addEventListener('click', () => {
        this._setQuickPreset(this._config.primary_entity, chip.dataset.quick);
      });
    });

    const primaryInput = root.getElementById('primary-native-time');
    if (primaryInput) {
      primaryInput.addEventListener('change', (e) => {
        this._setExactFixedTime(this._config.primary_entity, e.target.value);
      });
    }

    root.querySelectorAll('.native-time-input').forEach((input) => {
      if (input.id === 'primary-native-time') return;
      input.addEventListener('change', (e) => {
        const idx = Number(input.dataset.slot);
        const side = input.dataset.side;
        const slot = this._config.slots[idx];
        if (!slot) return;
        const entityId = side === 'start' ? slot.start_entity : slot.end_entity;
        this._setExactFixedTime(entityId, e.target.value);
      });
    });
  }

  _resolveOffsetDisplay(slot, side, shabbatTimes, lang) {
    const entityId = side === 'start' ? slot.start_offset_entity : slot.end_offset_entity;
    const refKey = side === 'start' ? slot.start_offset_ref : slot.end_offset_ref;
    const refMeta = OFFSET_REF_OPTIONS.find((r) => r.key === refKey) || OFFSET_REF_OPTIONS[0];
    const stateObj = entityId ? this._hass?.states?.[entityId] : null;
    const rawVal = this._pendingValues.has(entityId)
      ? Number(this._pendingValues.get(entityId))
      : Number(stateObj?.state);
    const minutes = Number.isFinite(rawVal) ? Math.round(rawVal) : 0;

    const baseTime = refMeta.base === 'in' ? shabbatTimes.inTime : shabbatTimes.outTime;
    const computed = baseTime ? shiftMinutes(baseTime, refMeta.sign * minutes) : null;

    return {
      minutes,
      valueText: `${minutes} ${t(lang, 'minShort')}`,
      refText: t(lang, refMeta.shortKey),
      computedText: computed ? formatTimeHM(computed.hour, computed.minute) : '',
    };
  }

  _updateState() {
    if (!this._config || !this._hass || !this._rendered) return;
    const root = this.shadowRoot;
    const card = root.querySelector('ha-card');
    const lang = this._getLang();

    const targetObj = this._config.entity ? this._hass.states[this._config.entity] : null;
    const primaryObj = this._config.primary_entity ? this._hass.states[this._config.primary_entity] : null;
    const titleEl = root.getElementById('card-title');
    if (titleEl) {
      titleEl.textContent =
        this._config.name ||
        primaryObj?.attributes?.friendly_name ||
        targetObj?.attributes?.friendly_name ||
        t(lang, 'edOptionalName');
    }

    const isIssur = this._isIssurMelachaActive();
    const isLocked = this._isLocked();
    if (card) {
      card.classList.toggle('is-issur', isIssur);
      card.classList.toggle('is-locked', isLocked);
    }

    const shabbatPill = root.getElementById('shabbat-pill');
    const shabbatPillText = root.getElementById('shabbat-pill-text');
    if (shabbatPill && shabbatPillText) {
      if (this._config.issur_melacha_entity && this._hass.states[this._config.issur_melacha_entity]) {
        shabbatPill.style.display = 'inline-flex';
        shabbatPillText.textContent = isIssur ? t(lang, 'issurActive') : t(lang, 'chol');
      } else {
        shabbatPill.style.display = 'none';
      }
    }

    const powerBtn = root.getElementById('target-power-btn');
    if (powerBtn) {
      if (targetObj) {
        powerBtn.style.display = 'inline-flex';
        const isTargetOn = targetObj.state === 'on' || targetObj.state === 'heat' || targetObj.state === 'electric';
        powerBtn.classList.toggle('is-on', isTargetOn);
        powerBtn.title = isTargetOn ? t(lang, 'turnOff') : t(lang, 'turnOn');
      } else {
        powerBtn.style.display = 'none';
      }
    }

    const shabbatTimes = this._getShabbatTimes();
    const timesBar = root.getElementById('shabbat-times-bar');
    const inItem = root.getElementById('shabbat-in-item');
    const outItem = root.getElementById('shabbat-out-item');
    if (timesBar && inItem && outItem) {
      const showBar =
        this._config.show_shabbat_times && (shabbatTimes.inTime || shabbatTimes.outTime);
      timesBar.classList.toggle('visible', Boolean(showBar));
      if (showBar) {
        inItem.innerHTML = shabbatTimes.inTime
          ? `${escapeHtml(t(lang, 'shabbatIn'))}: <strong>${formatTimeHM(shabbatTimes.inTime.hour, shabbatTimes.inTime.minute)}</strong>`
          : '';
        outItem.innerHTML = shabbatTimes.outTime
          ? `${escapeHtml(t(lang, 'shabbatOut'))}: <strong>${formatTimeHM(shabbatTimes.outTime.hour, shabbatTimes.outTime.minute)}</strong>`
          : '';
      }
    }

    if (this._config.primary_entity) {
      const cur = this._getCurrentFixedTime(this._config.primary_entity);
      const hm = formatTimeHM(cur.hour, cur.minute);
      const pLabel = root.getElementById('primary-entity-label');
      if (pLabel) {
        const baseName = primaryObj?.attributes?.friendly_name || this._config.primary_entity;
        pLabel.textContent = cur.hasDate && cur.date
          ? `${baseName} · ${formatDateShort(cur.date, lang)}`
          : baseName;
      }
      const pTime = root.getElementById('primary-time-display');
      if (pTime) pTime.textContent = hm;
      const pInput = root.getElementById('primary-native-time');
      if (pInput && document.activeElement !== pInput) {
        pInput.value = hm;
      }
      const pRel = root.getElementById('primary-rel-text');
      if (pRel) {
        const relTxt = this._formatRelativeToNow(cur.hasDate ? cur.date : null, cur.hour, cur.minute, lang);
        pRel.textContent = relTxt;
        pRel.classList.toggle('is-past', relTxt === t(lang, 'pastLabel'));
      }
    }

    this._config.slots.forEach((slot, idx) => {
      const slotCard = root.querySelector(`.slot-card[data-slot="${idx}"]`);
      const enableObj = slot.enable_entity ? this._hass.states[slot.enable_entity] : null;
      const isSlotEnabled = !enableObj || enableObj.state === 'on';

      if (slotCard) {
        slotCard.classList.toggle('is-disabled', !isSlotEnabled);
      }

      const swBtn = root.getElementById(`slot-sw-${idx}`);
      if (swBtn) {
        swBtn.setAttribute('aria-checked', isSlotEnabled ? 'true' : 'false');
      }

      const describeSide = (side) => {
        const mode = side === 'start' ? slot.start_mode : slot.end_mode;
        if (mode === 'offset') {
          const info = this._resolveOffsetDisplay(slot, side, shabbatTimes, lang);
          return info.computedText
            ? `${info.computedText} (${info.valueText} ${info.refText})`
            : `${info.valueText} ${info.refText}`;
        }
        const entityId = side === 'start' ? slot.start_entity : slot.end_entity;
        if (!entityId) return '--:--';
        if (this._pendingValues.has(entityId)) {
          const pv = this._pendingValues.get(entityId);
          return formatTimeHM(pv.hour, pv.minute);
        }
        const parsed = parseDateTimeState(this._hass.states[entityId]);
        return parsed ? formatTimeHM(parsed.hour, parsed.minute) : '--:--';
      };

      if (this._config.compact) {
        const compactEl = root.getElementById(`slot-compact-${idx}`);
        if (compactEl) {
          const hasStart = slot.start_mode === 'offset' ? Boolean(slot.start_offset_entity) : Boolean(slot.start_entity);
          const hasEnd = slot.end_mode === 'offset' ? Boolean(slot.end_offset_entity) : Boolean(slot.end_entity);
          const sTxt = hasStart ? `${t(lang, 'onLabel')}: ${describeSide('start')}` : '';
          const eTxt = hasEnd ? `${t(lang, 'offLabel')}: ${describeSide('end')}` : '';
          compactEl.textContent = [sTxt, eTxt].filter(Boolean).join('  •  ');
        }
        return;
      }

      ['start', 'end'].forEach((side) => {
        const mode = side === 'start' ? slot.start_mode : slot.end_mode;
        const valEl = root.getElementById(`ep-val-${idx}-${side}`);
        if (!valEl) return;

        if (mode === 'offset') {
          const info = this._resolveOffsetDisplay(slot, side, shabbatTimes, lang);
          valEl.textContent = info.valueText;
          const refEl = root.getElementById(`ep-ref-${idx}-${side}`);
          if (refEl) refEl.textContent = info.refText;
          const compEl = root.getElementById(`ep-comp-${idx}-${side}`);
          if (compEl) compEl.textContent = info.computedText;
        } else {
          const entityId = side === 'start' ? slot.start_entity : slot.end_entity;
          let parsed = entityId ? parseDateTimeState(this._hass.states[entityId]) : null;
          if (entityId && this._pendingValues.has(entityId)) {
            const pv = this._pendingValues.get(entityId);
            parsed = { date: pv.date, hour: pv.hour, minute: pv.minute, hasDate: pv.hasDate };
          }
          const hm = parsed ? formatTimeHM(parsed.hour, parsed.minute) : '--:--';
          valEl.textContent = hm;
          const inputEl = root.querySelector(`.native-time-input[data-slot="${idx}"][data-side="${side}"]`);
          if (inputEl && parsed && document.activeElement !== inputEl) {
            inputEl.value = hm;
          }
          const relEl = root.getElementById(`ep-rel-${idx}-${side}`);
          if (relEl) {
            relEl.textContent = parsed
              ? this._formatRelativeToNow(parsed.hasDate ? parsed.date : null, parsed.hour, parsed.minute, lang)
              : '';
          }
        }
      });
    });
  }
}

class ModernScheduleCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._dragIdx = null;
  }

  setConfig(config) {
    this._config = {
      name: config?.name || '',
      language: config?.language || 'auto',
      primary_entity: config?.primary_entity || '',
      entity: config?.entity || '',
      issur_melacha_entity: config?.issur_melacha_entity || '',
      shabbat_start_entity: config?.shabbat_start_entity || '',
      shabbat_end_entity: config?.shabbat_end_entity || '',
      step_minutes: clamp(Number(config?.step_minutes) || 5, 1, 30),
      hour_step: clamp(Number(config?.hour_step) || 1, 1, 12),
      commit_delay: clamp(Number(config?.commit_delay ?? 600), 0, 5000),
      show_relative: config?.show_relative !== false,
      quick_buttons: config?.quick_buttons !== false,
      lock_on_issur_melacha: Boolean(config?.lock_on_issur_melacha),
      show_shabbat_times: config?.show_shabbat_times !== false,
      compact: Boolean(config?.compact),
      haptic: config?.haptic !== false,
      rtl: config?.rtl !== undefined ? config.rtl : 'auto',
      slots: Array.isArray(config?.slots)
        ? config.slots.map((s, idx) => normalizeSlot(s, idx))
        : [],
    };
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first && this._config) {
      this._render();
    }
  }

  _getLang() {
    return resolveLang(this._config?.language, this._hass);
  }

  _isRtl() {
    if (this._config?.rtl === true) return true;
    if (this._config?.rtl === false) return false;
    const lang = this._getLang();
    if (RTL_LANGS.has(lang)) return true;
    if (this._config?.language && this._config.language !== 'auto') return false;
    return (document.documentElement.dir || document.body.dir || '') === 'rtl';
  }

  _emitConfig(newConfig) {
    this._config = newConfig;
    fireEvent(this, 'config-changed', { config: newConfig });
  }

  _entitiesByDomains(domains) {
    if (!this._hass || !this._hass.states) return [];
    return Object.keys(this._hass.states)
      .filter((id) => domains.includes(id.split('.')[0]))
      .sort()
      .map((id) => ({
        id,
        name: this._hass.states[id].attributes?.friendly_name || id,
      }));
  }

  _renderEntitySelect(idAttr, domains, selectedValue, noneLabel, extraAttrs = '') {
    const list = this._entitiesByDomains(domains);
    const hasSelected = selectedValue && list.some((e) => e.id === selectedValue);
    const options = [
      `<option value="">${escapeHtml(noneLabel)}</option>`,
      ...list.map(
        (e) =>
          `<option value="${escapeHtml(e.id)}" ${e.id === selectedValue ? 'selected' : ''}>${escapeHtml(e.name)} (${escapeHtml(e.id)})</option>`
      ),
    ];
    if (selectedValue && !hasSelected) {
      options.splice(
        1,
        0,
        `<option value="${escapeHtml(selectedValue)}" selected>${escapeHtml(selectedValue)}</option>`
      );
    }
    return `<select ${idAttr ? `id="${idAttr}"` : ''} ${extraAttrs}>${options.join('')}</select>`;
  }

  _render() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();

    const langOptionsHtml = LANGUAGE_OPTIONS.map((opt) => {
      const label = opt.code === 'auto' ? t(lang, 'edAuto') : opt.label;
      return `<option value="${opt.code}" ${this._config.language === opt.code ? 'selected' : ''}>${escapeHtml(label)}</option>`;
    }).join('');

    const slotsHtml = this._config.slots
      .map((slot, idx) => {
        const renderSideEditor = (side) => {
          const isStart = side === 'start';
          const mode = isStart ? slot.start_mode : slot.end_mode;
          const timeEntity = isStart ? slot.start_entity : slot.end_entity;
          const offsetEntity = isStart ? slot.start_offset_entity : slot.end_offset_entity;
          const offsetRef = isStart ? slot.start_offset_ref : slot.end_offset_ref;

          const refOptions = OFFSET_REF_OPTIONS.map(
            (r) =>
              `<option value="${r.key}" ${offsetRef === r.key ? 'selected' : ''}>${escapeHtml(t(lang, r.labelKey))}</option>`
          ).join('');

          return `
            <div class="sub-box">
              <div class="sub-title">${escapeHtml(t(lang, isStart ? 'edStartSection' : 'edEndSection'))}</div>
              <div class="field">
                <select class="slot-field" data-idx="${idx}" data-key="${side}_mode">
                  <option value="fixed" ${mode === 'fixed' ? 'selected' : ''}>${escapeHtml(t(lang, 'edModeFixed'))}</option>
                  <option value="offset" ${mode === 'offset' ? 'selected' : ''}>${escapeHtml(t(lang, 'edModeOffset'))}</option>
                </select>
              </div>
              ${
                mode === 'offset'
                  ? `
                    <div class="field">
                      <label>${escapeHtml(t(lang, 'edOffsetEntity'))}</label>
                      ${this._renderEntitySelect('', ['number', 'input_number'], offsetEntity, t(lang, 'edNone'), `class="slot-field" data-idx="${idx}" data-key="${side}_offset_entity"`)}
                    </div>
                    <div class="field">
                      <label>${escapeHtml(t(lang, 'edOffsetRef'))}</label>
                      <select class="slot-field" data-idx="${idx}" data-key="${side}_offset_ref">${refOptions}</select>
                    </div>
                  `
                  : `
                    <div class="field">
                      <label>${escapeHtml(t(lang, 'edTimeEntity'))}</label>
                      ${this._renderEntitySelect('', ['input_datetime', 'time', 'datetime'], timeEntity, t(lang, 'edNone'), `class="slot-field" data-idx="${idx}" data-key="${side}_entity"`)}
                    </div>
                  `
              }
            </div>
          `;
        };

        return `
          <div class="slot-editor-card" data-idx="${idx}" draggable="true">
            <div class="slot-editor-head">
              <span class="drag-handle" title="${escapeHtml(t(lang, 'edDragReorder'))}">${ICONS.grip}</span>
              <input type="text" class="slot-field slot-name-input" data-idx="${idx}" data-key="name" value="${escapeHtml(slot.name)}" placeholder="${escapeHtml(t(lang, 'edSlotName'))}" />
              <button type="button" class="remove-btn" data-remove="${idx}">${escapeHtml(t(lang, 'edRemove'))}</button>
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edSlotEnableEntity'))}</label>
              ${this._renderEntitySelect('', ['input_boolean', 'switch', 'automation'], slot.enable_entity, t(lang, 'edNone'), `class="slot-field" data-idx="${idx}" data-key="enable_entity"`)}
            </div>
            <div class="two-sub-cols">
              ${renderSideEditor('start')}
              ${renderSideEditor('end')}
            </div>
          </div>
        `;
      })
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          font-family: var(--paper-font-body1_-_font-family, inherit);
          color: var(--primary-text-color, #1f2937);
        }

        .editor-root {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 4px 0;
        }

        .section {
          border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.25));
          border-radius: 12px;
          padding: 12px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          background: var(--card-background-color, transparent);
        }

        .section-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--primary-color, #0284c7);
        }

        .field {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .field label {
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--secondary-text-color, #6b7280);
        }

        input[type="text"],
        input[type="number"],
        select {
          width: 100%;
          box-sizing: border-box;
          padding: 8px 10px;
          border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.35));
          background: var(--ha-card-background, var(--card-background-color, #ffffff));
          color: var(--primary-text-color, #1f2937);
          font-size: 0.86rem;
          font-family: inherit;
        }

        .row-2, .row-3 {
          display: grid;
          gap: 10px;
        }

        .row-2 { grid-template-columns: 1fr 1fr; }
        .row-3 { grid-template-columns: repeat(3, 1fr); }

        .check-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.84rem;
          cursor: pointer;
        }

        .check-row input {
          width: 16px;
          height: 16px;
          accent-color: var(--primary-color, #0284c7);
        }

        .slot-editor-card {
          border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.3));
          border-radius: 10px;
          padding: 10px;
          background: rgba(127, 127, 127, 0.04);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .slot-editor-head {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .drag-handle {
          cursor: grab;
          color: var(--secondary-text-color, #6b7280);
          display: inline-flex;
          align-items: center;
        }

        .drag-handle svg { width: 18px; height: 18px; fill: currentColor; }

        .slot-name-input { flex: 1; font-weight: 600; }

        .remove-btn {
          border: 1px solid rgba(239, 68, 68, 0.4);
          background: rgba(239, 68, 68, 0.08);
          color: #dc2626;
          border-radius: 8px;
          padding: 6px 10px;
          font-size: 0.78rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .two-sub-cols {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        @media (max-width: 520px) {
          .row-2, .row-3, .two-sub-cols { grid-template-columns: 1fr; }
        }

        .sub-box {
          border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.22));
          border-radius: 8px;
          padding: 8px;
          background: var(--ha-card-background, var(--card-background-color, #ffffff));
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .sub-title {
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--primary-text-color, #1f2937);
        }

        .add-slot-btn {
          align-self: flex-start;
          border: 1px solid var(--primary-color, #0284c7);
          background: color-mix(in srgb, var(--primary-color, #0284c7) 10%, transparent);
          color: var(--primary-color, #0284c7);
          border-radius: 9px;
          padding: 8px 14px;
          font-size: 0.84rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
      </style>

      <div class="editor-root" dir="${isRtl ? 'rtl' : 'ltr'}">
        <div class="section">
          <div class="section-title">${escapeHtml(t(lang, 'edGeneral'))}</div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edName'))}</label>
              <input type="text" id="ed-name" value="${escapeHtml(this._config.name)}" placeholder="${escapeHtml(t(lang, 'edOptionalName'))}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edLanguage'))}</label>
              <select id="ed-language">${langOptionsHtml}</select>
            </div>
          </div>

          <div class="field">
            <label>${escapeHtml(t(lang, 'edPrimaryEntity'))}</label>
            ${this._renderEntitySelect('ed-primary', ['input_datetime', 'time', 'datetime'], this._config.primary_entity, t(lang, 'edNone'))}
          </div>

          <div class="field">
            <label>${escapeHtml(t(lang, 'edTargetEntity'))}</label>
            ${this._renderEntitySelect('ed-entity', ['switch', 'water_heater', 'light', 'input_boolean', 'climate', 'fan'], this._config.entity, t(lang, 'edNone'))}
          </div>

          <div class="field">
            <label>${escapeHtml(t(lang, 'edIssurEntity'))}</label>
            ${this._renderEntitySelect('ed-issur', ['binary_sensor', 'sensor'], this._config.issur_melacha_entity, t(lang, 'edNone'))}
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edStartEntity'))}</label>
              ${this._renderEntitySelect('ed-start', ['sensor'], this._config.shabbat_start_entity, t(lang, 'edNone'))}
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edEndEntity'))}</label>
              ${this._renderEntitySelect('ed-end', ['sensor'], this._config.shabbat_end_entity, t(lang, 'edNone'))}
            </div>
          </div>

          <div class="row-3">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edStepMinutes'))}</label>
              <input type="number" id="ed-step" min="1" max="30" value="${this._config.step_minutes}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edHourStep'))}</label>
              <input type="number" id="ed-hstep" min="1" max="12" value="${this._config.hour_step}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edCommitDelay'))}</label>
              <input type="number" id="ed-delay" min="0" max="5000" step="100" value="${this._config.commit_delay}" />
            </div>
          </div>

          <label class="check-row">
            <input type="checkbox" id="ed-rel" ${this._config.show_relative ? 'checked' : ''} />
            <span>${escapeHtml(t(lang, 'edShowRelative'))}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="ed-quick" ${this._config.quick_buttons ? 'checked' : ''} />
            <span>${escapeHtml(t(lang, 'edQuickButtons'))}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="ed-lock" ${this._config.lock_on_issur_melacha ? 'checked' : ''} />
            <span>${escapeHtml(t(lang, 'edLockIssur'))}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="ed-show-times" ${this._config.show_shabbat_times ? 'checked' : ''} />
            <span>${escapeHtml(t(lang, 'edShowShabbatTimes'))}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="ed-compact" ${this._config.compact ? 'checked' : ''} />
            <span>${escapeHtml(t(lang, 'edCompact'))}</span>
          </label>
          <label class="check-row">
            <input type="checkbox" id="ed-haptic" ${this._config.haptic ? 'checked' : ''} />
            <span>${escapeHtml(t(lang, 'edHaptic'))}</span>
          </label>
        </div>

        <div class="section">
          <div class="section-title">${escapeHtml(t(lang, 'edSlots'))}</div>
          ${slotsHtml}
          <button type="button" class="add-slot-btn" id="ed-add-slot">${escapeHtml(t(lang, 'edAddSlot'))}</button>
        </div>
      </div>
    `;

    this._bindEditorEvents();
  }

  _bindEditorEvents() {
    const root = this.shadowRoot;

    const bindVal = (id, key, transform = (v) => v, rerender = false) => {
      const el = root.getElementById(id);
      if (!el) return;
      const evt = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(evt, (e) => {
        const raw = el.type === 'checkbox' ? e.target.checked : e.target.value;
        const next = { ...this._config, [key]: transform(raw) };
        this._emitConfig(next);
        if (rerender) this._render();
      });
    };

    bindVal('ed-name', 'name');
    bindVal('ed-language', 'language', (v) => v, true);
    bindVal('ed-primary', 'primary_entity', (v) => v, true);
    bindVal('ed-entity', 'entity');
    bindVal('ed-issur', 'issur_melacha_entity');
    bindVal('ed-start', 'shabbat_start_entity');
    bindVal('ed-end', 'shabbat_end_entity');
    bindVal('ed-step', 'step_minutes', (v) => clamp(Number(v) || 5, 1, 30));
    bindVal('ed-hstep', 'hour_step', (v) => clamp(Number(v) || 1, 1, 12), true);
    bindVal('ed-delay', 'commit_delay', (v) => clamp(Number(v) ?? 600, 0, 5000));
    bindVal('ed-rel', 'show_relative', Boolean);
    bindVal('ed-quick', 'quick_buttons', Boolean, true);
    bindVal('ed-lock', 'lock_on_issur_melacha', Boolean);
    bindVal('ed-show-times', 'show_shabbat_times', Boolean);
    bindVal('ed-compact', 'compact', Boolean);
    bindVal('ed-haptic', 'haptic', Boolean);

    root.querySelectorAll('.slot-field').forEach((el) => {
      const evt = el.tagName === 'SELECT' ? 'change' : 'input';
      el.addEventListener(evt, (e) => {
        const idx = Number(el.dataset.idx);
        const key = el.dataset.key;
        const slots = this._config.slots.map((s, i) =>
          i === idx ? { ...s, [key]: e.target.value } : s
        );
        this._emitConfig({ ...this._config, slots });
        if (key === 'start_mode' || key === 'end_mode') {
          this._render();
        }
      });
    });

    root.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.remove);
        const slots = this._config.slots.filter((_, i) => i !== idx);
        this._emitConfig({ ...this._config, slots });
        this._render();
      });
    });

    const addBtn = root.getElementById('ed-add-slot');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        const nextIdx = this._config.slots.length;
        const slots = [
          ...this._config.slots,
          normalizeSlot({ name: `Window ${nextIdx + 1}` }, nextIdx),
        ];
        this._emitConfig({ ...this._config, slots });
        this._render();
      });
    }

    root.querySelectorAll('.slot-editor-card').forEach((cardEl) => {
      cardEl.addEventListener('dragstart', () => {
        this._dragIdx = Number(cardEl.dataset.idx);
      });
      cardEl.addEventListener('dragover', (e) => {
        e.preventDefault();
      });
      cardEl.addEventListener('drop', (e) => {
        e.preventDefault();
        const targetIdx = Number(cardEl.dataset.idx);
        if (this._dragIdx === null || this._dragIdx === targetIdx) return;
        const slots = [...this._config.slots];
        const [moved] = slots.splice(this._dragIdx, 1);
        slots.splice(targetIdx, 0, moved);
        this._dragIdx = null;
        this._emitConfig({ ...this._config, slots });
        this._render();
      });
    });
  }
}

if (!customElements.get('modern-schedule-card')) {
  customElements.define('modern-schedule-card', ModernScheduleCard);
}
if (!customElements.get('modern-schedule-card-editor')) {
  customElements.define('modern-schedule-card-editor', ModernScheduleCardEditor);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === 'modern-schedule-card')) {
  window.customCards.push({
    type: 'modern-schedule-card',
    name: 'Modern Schedule & Shabbat Timer Card',
    description:
      'Modern Lovelace Shabbat timer & schedule card with touch-friendly hold-to-step pickers, debounced saves, relative time, candle-lighting/havdalah offsets, and Jewish Calendar Issur Melacha support.',
    preview: true,
    documentationURL: 'https://github.com/sharonoren1/modern-schedule-card',
  });
}

console.info(
  `%c MODERN-SCHEDULE-CARD %c v${CARD_VERSION} `,
  'color: #ffffff; background: #0284c7; font-weight: 700; padding: 2px 6px; border-radius: 4px 0 0 4px;',
  'color: #0284c7; background: #e0f2fe; font-weight: 700; padding: 2px 6px; border-radius: 0 4px 4px 0;'
);
