/**
 * Modern Schedule & Shabbat Timer Card for Home Assistant
 * Repository: https://github.com/sharonoren1/modern-schedule-card
 * Author: Oren Sharon (sharonoren1)
 * License: MIT
 */

const CARD_VERSION = '1.2.0';

const RTL_LANGS = new Set(['he']);

const WEEKDAYS = [
  { idx: 0, en: 'Sun', he: 'א׳', ru: 'Вс', fr: 'Dim', de: 'So', es: 'Dom', it: 'Dom', nl: 'Zo' },
  { idx: 1, en: 'Mon', he: 'ב׳', ru: 'Пн', fr: 'Lun', de: 'Mo', es: 'Lun', it: 'Lun', nl: 'Ma' },
  { idx: 2, en: 'Tue', he: 'ג׳', ru: 'Вт', fr: 'Mar', de: 'Di', es: 'Mar', it: 'Mar', nl: 'Di' },
  { idx: 3, en: 'Wed', he: 'ד׳', ru: 'Ср', fr: 'Mer', de: 'Mi', es: 'Mié', it: 'Mer', nl: 'Wo' },
  { idx: 4, en: 'Thu', he: 'ה׳', ru: 'Чт', fr: 'Jeu', de: 'Do', es: 'Jue', it: 'Gio', nl: 'Do' },
  { idx: 5, en: 'Fri', he: 'ו׳', ru: 'Пт', fr: 'Ven', de: 'Fr', es: 'Vie', it: 'Ven', nl: 'Vr' },
  { idx: 6, en: 'Sat', he: 'ש׳', ru: 'Сб', fr: 'Sam', de: 'Sa', es: 'Sáb', it: 'Sab', nl: 'Za' },
];

const TRANSLATIONS = {
  en: {
    tabShabbat: 'Shabbat & Chag',
    tabManual: 'Manual Schedule',
    issurActive: 'Issur Melacha',
    chol: 'Weekday / Chol',
    shabbatIn: 'In',
    shabbatOut: 'Out',
    minShort: 'm',
    hourShort: 'h',
    inPrefix: 'in',
    pastLabel: 'passed',
    beforeInLabel: 'Before In',
    afterOutLabel: 'After Out',
    onDevices: 'ON entities',
    offDevices: 'OFF entities',
    onTime: 'ON day & time',
    offTime: 'OFF day & time',
    recurring: 'Recurring',
    oneTime: 'One-time',
    enabled: 'Enabled',
    disabled: 'Disabled',
    lockedNotice: 'Locked during Issur Melacha',
    emptyShabbat: 'Add Shabbat/Chag rules in the Visual Editor or YAML',
    emptyManual: 'Add manual schedule rules in the Visual Editor or YAML',
    noEntitiesSelected: 'No entities selected',
    edGeneral: 'General & Shabbat / Chag Integration',
    edName: 'Card Title',
    edOptionalName: 'Shabbat & Schedule Card',
    edLanguage: 'Language',
    edAuto: 'Auto (Home Assistant)',
    edIssurEntity: 'Issur Melacha Sensor (Jewish Calendar)',
    edShabbatInEntity: 'Shabbat Candle Lighting Sensor',
    edShabbatOutEntity: 'Shabbat Havdalah Sensor',
    edChagInEntity: 'Chag / Yom Tov Start Sensor (optional)',
    edChagOutEntity: 'Chag / Yom Tov End Sensor (optional)',
    edNone: '-- None --',
    edBeforeInMins: 'Default Minutes BEFORE In',
    edAfterOutMins: 'Default Minutes AFTER Out',
    edBeforeInEntity: 'Before-In Offset Entity (optional number.*)',
    edAfterOutEntity: 'After-Out Offset Entity (optional number.*)',
    edStepMinutes: 'Minute Step (+/-)',
    edHourStep: 'Hour Step (+/-)',
    edCommitDelay: 'Save Delay (ms, 0 = instant)',
    edDefaultTab: 'Default Tab',
    edShowRelative: 'Show relative time',
    edShowShabbatTimes: 'Show In/Out times bar',
    edLockIssur: 'Lock manual/guarded changes during Issur Melacha',
    edHaptic: 'Haptic Feedback',
    edShabbatRules: 'Shabbat / Chag Rules (Issur Melacha)',
    edAddShabbatRule: '+ Add Shabbat / Chag Rule',
    edManualRules: 'Manual Schedule Rules (Day, Time & Recurring)',
    edAddManualRule: '+ Add Manual Rule',
    edRuleName: 'Rule Name',
    edRuleEnableEntity: 'Rule Toggle Entity (input_boolean / switch / automation)',
    edWhenPhase: 'Trigger Phase',
    edPhaseBeforeIn: 'Before In (Candle Lighting / Chag Start)',
    edPhaseAfterOut: 'After Out (Havdalah / Chag End)',
    edOnEntities: 'Entities to Turn ON (multiple)',
    edOffEntities: 'Entities to Turn OFF (can differ)',
    edOnDay: 'ON Day',
    edOnTime: 'ON Time',
    edOffDay: 'OFF Day',
    edOffTime: 'OFF Time',
    edRepeatDays: 'Repeat Days (empty = one-time)',
    edRemove: 'Remove',
    edDragReorder: 'Drag to reorder',
  },
  he: {
    tabShabbat: 'שבת וחג',
    tabManual: 'תזמון ידני',
    issurActive: 'איסור מלאכה',
    chol: 'חול',
    shabbatIn: 'כניסה',
    shabbatOut: 'יציאה',
    minShort: 'דק׳',
    hourShort: 'שע׳',
    inPrefix: 'בעוד',
    pastLabel: 'עבר',
    beforeInLabel: 'לפני כניסה',
    afterOutLabel: 'אחרי יציאה',
    onDevices: 'התקנים להדלקה',
    offDevices: 'התקנים לכיבוי',
    onTime: 'יום ושעת הדלקה',
    offTime: 'יום ושעת כיבוי',
    recurring: 'מחזורי',
    oneTime: 'חד־פעמי',
    enabled: 'פעיל',
    disabled: 'כבוי',
    lockedNotice: 'נעול בזמן איסור מלאכה',
    emptyShabbat: 'הוסף כללי שבת/חג בעורך הוויזואלי או ב-YAML',
    emptyManual: 'הוסף כללי תזמון ידני בעורך הוויזואלי או ב-YAML',
    noEntitiesSelected: 'לא נבחרו התקנים',
    edGeneral: 'הגדרות כלליות ואינטגרציית שבת / חג',
    edName: 'כותרת הכרטיס',
    edOptionalName: 'שעון שבת ותזמון',
    edLanguage: 'שפה',
    edAuto: 'אוטומטי (Home Assistant)',
    edIssurEntity: 'חיישן איסור מלאכה (Jewish Calendar)',
    edShabbatInEntity: 'חיישן כניסת שבת (Candle Lighting)',
    edShabbatOutEntity: 'חיישן צאת שבת (Havdalah)',
    edChagInEntity: 'חיישן כניסת חג / יו״ט (אופציונלי)',
    edChagOutEntity: 'חיישן יציאת חג / יו״ט (אופציונלי)',
    edNone: '-- ללא --',
    edBeforeInMins: 'ברירת מחדל: דקות לפני כניסה',
    edAfterOutMins: 'ברירת מחדל: דקות אחרי יציאה',
    edBeforeInEntity: 'ישות דקות לפני כניסה (אופציונלי number.*)',
    edAfterOutEntity: 'ישות דקות אחרי יציאה (אופציונלי number.*)',
    edStepMinutes: 'קפיצת דקות (+/-)',
    edHourStep: 'קפיצת שעות (+/-)',
    edCommitDelay: 'השהיית שמירה (מילישניות, 0 = מיידי)',
    edDefaultTab: 'לשונית ברירת מחדל',
    edShowRelative: 'הצג זמן יחסי',
    edShowShabbatTimes: 'הצג שורת כניסה ויציאה',
    edLockIssur: 'נעל שינויים בזמן איסור מלאכה',
    edHaptic: 'רטט במגע (Haptic)',
    edShabbatRules: 'כללי שבת / חג (תלות באיסור מלאכה)',
    edAddShabbatRule: '+ הוסף כלל שבת / חג',
    edManualRules: 'כללי תזמון ידני (יום, שעה ומחזוריות)',
    edAddManualRule: '+ הוסף כלל ידני',
    edRuleName: 'שם הכלל',
    edRuleEnableEntity: 'מתג הפעלה של הכלל (input_boolean / switch / automation)',
    edWhenPhase: 'מועד הפעולה',
    edPhaseBeforeIn: 'לפני כניסה (כניסת שבת / חג)',
    edPhaseAfterOut: 'אחרי יציאה (צאת שבת / מוצאי חג)',
    edOnEntities: 'התקנים להדלקה (אחד או יותר)',
    edOffEntities: 'התקנים לכיבוי (יכולים להיות שונים)',
    edOnDay: 'יום הדלקה',
    edOnTime: 'שעת הדלקה',
    edOffDay: 'יום כיבוי',
    edOffTime: 'שעת כיבוי',
    edRepeatDays: 'ימי חזרה מחזוריים (ריק = חד־פעמי)',
    edRemove: 'הסר',
    edDragReorder: 'גרור לשינוי סדר',
  },
  ru: {
    tabShabbat: 'Шаббат и Хаг',
    tabManual: 'Ручное расписание',
    issurActive: 'Исур Мелаха',
    chol: 'Будни / Холь',
    shabbatIn: 'Вход',
    shabbatOut: 'Выход',
    minShort: 'м',
    hourShort: 'ч',
    inPrefix: 'через',
    pastLabel: 'прошло',
    beforeInLabel: 'До входа',
    afterOutLabel: 'После выхода',
    onDevices: 'Устройства ВКЛ',
    offDevices: 'Устройства ВЫКЛ',
    onTime: 'День и время ВКЛ',
    offTime: 'День и время ВЫКЛ',
    recurring: 'Повтор',
    oneTime: 'Разово',
    enabled: 'Вкл',
    disabled: 'Выкл',
    lockedNotice: 'Заблокировано во время Исур Мелаха',
    emptyShabbat: 'Добавьте правила Шаббата/Хага в редакторе или YAML',
    emptyManual: 'Добавьте правила ручного расписания в редакторе или YAML',
    noEntitiesSelected: 'Устройства не выбраны',
    edGeneral: 'Общие настройки и Шаббат / Хаг',
    edName: 'Заголовок карточки',
    edOptionalName: 'Таймер Шаббата и расписание',
    edLanguage: 'Язык',
    edAuto: 'Авто (Home Assistant)',
    edIssurEntity: 'Датчик Исур Мелаха (Jewish Calendar)',
    edShabbatInEntity: 'Датчик зажигания свечей (Шаббат)',
    edShabbatOutEntity: 'Датчик Авдалы (Шаббат)',
    edChagInEntity: 'Датчик начала Хага (опц.)',
    edChagOutEntity: 'Датчик конца Хага (опц.)',
    edNone: '-- Нет --',
    edBeforeInMins: 'Минут ДО входа (по умолч.)',
    edAfterOutMins: 'Минут ПОСЛЕ выхода (по умолч.)',
    edBeforeInEntity: 'Объект минут ДО входа (опц. number.*)',
    edAfterOutEntity: 'Объект минут ПОСЛЕ выхода (опц. number.*)',
    edStepMinutes: 'Шаг минут (+/-)',
    edHourStep: 'Шаг часов (+/-)',
    edCommitDelay: 'Задержка сохранения (мс, 0 = сразу)',
    edDefaultTab: 'Вкладка по умолчанию',
    edShowRelative: 'Показывать оставшееся время',
    edShowShabbatTimes: 'Показывать время входа/выхода',
    edLockIssur: 'Блокировать при Исур Мелаха',
    edHaptic: 'Виброотклик',
    edShabbatRules: 'Правила Шаббата / Хага',
    edAddShabbatRule: '+ Добавить правило Шаббат/Хаг',
    edManualRules: 'Правила ручного расписания',
    edAddManualRule: '+ Добавить ручное правило',
    edRuleName: 'Название правила',
    edRuleEnableEntity: 'Переключатель правила (input_boolean / switch / automation)',
    edWhenPhase: 'Фаза срабатывания',
    edPhaseBeforeIn: 'До входа (Шаббат / Хаг)',
    edPhaseAfterOut: 'После выхода (Шаббат / Хаг)',
    edOnEntities: 'Устройства включения (несколько)',
    edOffEntities: 'Устройства выключения (могут отличаться)',
    edOnDay: 'День ВКЛ',
    edOnTime: 'Время ВКЛ',
    edOffDay: 'День ВЫКЛ',
    edOffTime: 'Время ВЫКЛ',
    edRepeatDays: 'Дни повтора (пусто = разово)',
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

const ICONS = {
  candle: '<svg viewBox="0 0 24 24"><path d="M9 2h6v2H9V2zm3 3c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72V10H9v12h6V10h-2V8.72c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2zm-1 7h2v8h-2v-8z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>',
  grip: '<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
  repeat: '<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>',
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
  } catch (_) {}
}

function pad2(n) {
  return String(Math.floor(Math.abs(n))).padStart(2, '0');
}

function parseClockState(stateObj) {
  if (!stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown') {
    return null;
  }
  const raw = String(stateObj.state || '').trim();
  const isoMatch = raw.match(/(\d{2}):(\d{2})/);
  if (isoMatch) {
    if (raw.includes('T')) {
      const dt = new Date(raw);
      if (!Number.isNaN(dt.getTime())) {
        return { hour: dt.getHours(), minute: dt.getMinutes() };
      }
    }
    return {
      hour: clamp(Number(isoMatch[1]), 0, 23),
      minute: clamp(Number(isoMatch[2]), 0, 59),
    };
  }
  return null;
}

function shiftMinutes(baseTime, deltaMinutes) {
  if (!baseTime) return null;
  const total = (((baseTime.hour * 60 + baseTime.minute + deltaMinutes) % 1440) + 1440) % 1440;
  return {
    hour: Math.floor(total / 60),
    minute: total % 60,
  };
}

function formatHM(hour, minute) {
  if (!Number.isFinite(hour) || !Number.isFinite(minute)) return '--:--';
  return `${pad2(hour)}:${pad2(minute)}`;
}

function normalizeShabbatRule(rule = {}, idx = 0) {
  return {
    id: rule.id || `shabbat_${idx + 1}`,
    name: rule.name || `Rule ${idx + 1}`,
    enabled: rule.enabled !== false,
    enable_entity: rule.enable_entity || '',
    phase: rule.phase === 'after_out' ? 'after_out' : 'before_in',
    offset_minutes: Number.isFinite(Number(rule.offset_minutes)) ? Number(rule.offset_minutes) : 20,
    on_entities: Array.isArray(rule.on_entities) ? rule.on_entities : [],
    off_entities: Array.isArray(rule.off_entities) ? rule.off_entities : [],
  };
}

function normalizeManualRule(rule = {}, idx = 0) {
  return {
    id: rule.id || `manual_${idx + 1}`,
    name: rule.name || `Schedule ${idx + 1}`,
    enabled: rule.enabled !== false,
    enable_entity: rule.enable_entity || '',
    on_day: clamp(Number(rule.on_day ?? 0), 0, 6),
    on_time: rule.on_time || '07:00',
    off_day: clamp(Number(rule.off_day ?? 0), 0, 6),
    off_time: rule.off_time || '08:00',
    on_entities: Array.isArray(rule.on_entities) ? rule.on_entities : [],
    off_entities: Array.isArray(rule.off_entities) ? rule.off_entities : [],
    repeat_days: Array.isArray(rule.repeat_days) ? rule.repeat_days.map(Number) : [],
  };
}

class ModernScheduleCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._activeTab = 'shabbat';
    this._rendered = false;
    this._lastSignature = null;
    this._pendingTimers = new Map();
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
    let shabbatIn = '';
    let shabbatOut = '';
    let sampleSwitch = '';

    if (hass && hass.states) {
      const ids = Object.keys(hass.states);
      issurEntity = ids.find((id) => /issur_melacha/i.test(id)) || '';
      shabbatIn = ids.find((id) => /candle_lighting/i.test(id)) || '';
      shabbatOut = ids.find((id) => /havdalah/i.test(id)) || '';
      sampleSwitch =
        ids.find((id) => id.startsWith('switch.') || id.startsWith('water_heater.') || id.startsWith('light.')) ||
        '';
    }

    return {
      name: '',
      language: 'auto',
      default_tab: 'shabbat',
      issur_melacha_entity: issurEntity,
      shabbat_in_entity: shabbatIn,
      shabbat_out_entity: shabbatOut,
      chag_in_entity: '',
      chag_out_entity: '',
      default_before_in_minutes: 20,
      default_after_out_minutes: 20,
      before_in_offset_entity: '',
      after_out_offset_entity: '',
      step_minutes: 5,
      hour_step: 1,
      commit_delay: 400,
      show_relative: true,
      show_shabbat_times: true,
      lock_on_issur_melacha: false,
      haptic: true,
      rtl: 'auto',
      shabbat_rules: [
        normalizeShabbatRule(
          {
            name: 'Before Shabbat / Chag In',
            enabled: true,
            phase: 'before_in',
            offset_minutes: 20,
            on_entities: sampleSwitch ? [sampleSwitch] : [],
            off_entities: sampleSwitch ? [sampleSwitch] : [],
          },
          0
        ),
      ],
      manual_rules: [
        normalizeManualRule(
          {
            name: 'Daily / Weekly Window',
            enabled: true,
            on_day: 0,
            on_time: '07:00',
            off_day: 0,
            off_time: '08:00',
            on_entities: sampleSwitch ? [sampleSwitch] : [],
            off_entities: sampleSwitch ? [sampleSwitch] : [],
            repeat_days: [0, 1, 2, 3, 4],
          },
          0
        ),
      ],
    };
  }

  setConfig(config) {
    this._config = {
      name: config?.name || config?.title || '',
      language: config?.language || 'auto',
      default_tab: config?.default_tab === 'manual' ? 'manual' : 'shabbat',
      issur_melacha_entity: config?.issur_melacha_entity || '',
      shabbat_in_entity: config?.shabbat_in_entity || '',
      shabbat_out_entity: config?.shabbat_out_entity || '',
      chag_in_entity: config?.chag_in_entity || '',
      chag_out_entity: config?.chag_out_entity || '',
      default_before_in_minutes: Number.isFinite(Number(config?.default_before_in_minutes))
        ? Number(config.default_before_in_minutes)
        : 20,
      default_after_out_minutes: Number.isFinite(Number(config?.default_after_out_minutes))
        ? Number(config.default_after_out_minutes)
        : 20,
      before_in_offset_entity: config?.before_in_offset_entity || '',
      after_out_offset_entity: config?.after_out_offset_entity || '',
      step_minutes: clamp(Number(config?.step_minutes) || 5, 1, 30),
      hour_step: clamp(Number(config?.hour_step) || 1, 1, 12),
      commit_delay: clamp(Number(config?.commit_delay ?? 400), 0, 5000),
      show_relative: config?.show_relative !== false,
      show_shabbat_times: config?.show_shabbat_times !== false,
      lock_on_issur_melacha: Boolean(config?.lock_on_issur_melacha),
      haptic: config?.haptic !== false,
      rtl: config?.rtl !== undefined ? config.rtl : 'auto',
      shabbat_rules: Array.isArray(config?.shabbat_rules)
        ? config.shabbat_rules.map((r, i) => normalizeShabbatRule(r, i))
        : [],
      manual_rules: Array.isArray(config?.manual_rules)
        ? config.manual_rules.map((r, i) => normalizeManualRule(r, i))
        : [],
    };

    if (!this._rendered) {
      this._activeTab = this._config.default_tab;
    }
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
    const sig = `${this._getLang()}|${this._isRtl()}|${this._activeTab}|${this._config.shabbat_rules.length}|${this._config.manual_rules.length}`;
    if (!this._rendered || sig !== this._lastSignature) {
      this._renderStructure();
    }
    this._updateState();
  }

  getCardSize() {
    const count =
      this._activeTab === 'shabbat'
        ? this._config?.shabbat_rules?.length || 1
        : this._config?.manual_rules?.length || 1;
    return 2 + count * 3;
  }

  getGridOptions() {
    const count =
      this._activeTab === 'shabbat'
        ? this._config?.shabbat_rules?.length || 1
        : this._config?.manual_rules?.length || 1;
    return {
      columns: 6,
      min_columns: 6,
      rows: Math.min(14, Math.max(4, 2 + count * 3)),
      min_rows: 4,
    };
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

  _isIssurMelachaActive() {
    const id = this._config.issur_melacha_entity;
    if (!id) return false;
    const st = String(this._hass?.states?.[id]?.state || '').toLowerCase();
    return st === 'on' || st === 'true' || st === 'active';
  }

  _isLocked() {
    return Boolean(this._config.lock_on_issur_melacha && this._isIssurMelachaActive());
  }

  _getBoundaryTimes() {
    const chagIn = this._config.chag_in_entity ? parseClockState(this._hass?.states?.[this._config.chag_in_entity]) : null;
    const shabbatIn = this._config.shabbat_in_entity
      ? parseClockState(this._hass?.states?.[this._config.shabbat_in_entity])
      : null;
    const chagOut = this._config.chag_out_entity
      ? parseClockState(this._hass?.states?.[this._config.chag_out_entity])
      : null;
    const shabbatOut = this._config.shabbat_out_entity
      ? parseClockState(this._hass?.states?.[this._config.shabbat_out_entity])
      : null;

    return {
      inTime: chagIn || shabbatIn,
      outTime: chagOut || shabbatOut,
    };
  }

  _getRuleOffsetMinutes(rule) {
    if (rule.phase === 'before_in' && this._config.before_in_offset_entity) {
      const v = Number(this._hass?.states?.[this._config.before_in_offset_entity]?.state);
      if (Number.isFinite(v)) return Math.round(v);
    }
    if (rule.phase === 'after_out' && this._config.after_out_offset_entity) {
      const v = Number(this._hass?.states?.[this._config.after_out_offset_entity]?.state);
      if (Number.isFinite(v)) return Math.round(v);
    }
    if (Number.isFinite(Number(rule.offset_minutes))) {
      return Math.round(Number(rule.offset_minutes));
    }
    return rule.phase === 'before_in'
      ? this._config.default_before_in_minutes
      : this._config.default_after_out_minutes;
  }

  _emitConfigUpdate(mutateFn) {
    const nextConfig = {
      ...this._config,
      shabbat_rules: this._config.shabbat_rules.map((r) => ({
        ...r,
        on_entities: [...r.on_entities],
        off_entities: [...r.off_entities],
      })),
      manual_rules: this._config.manual_rules.map((r) => ({
        ...r,
        on_entities: [...r.on_entities],
        off_entities: [...r.off_entities],
        repeat_days: [...r.repeat_days],
      })),
    };
    mutateFn(nextConfig);
    this._config = nextConfig;
    this._rendered = false;
    this._renderStructure();
    this._updateState();

    const delay = this._config.commit_delay ?? 400;
    if (delay <= 0) {
      fireEvent(this, 'config-changed', { config: nextConfig });
      return;
    }
    if (this._pendingTimers.has('config')) {
      clearTimeout(this._pendingTimers.get('config'));
    }
    const timer = setTimeout(() => {
      this._pendingTimers.delete('config');
      fireEvent(this, 'config-changed', { config: this._config });
    }, delay);
    this._pendingTimers.set('config', timer);
  }

  _toggleEntityState(entityId) {
    if (!entityId || !this._hass?.states?.[entityId]) return;
    const domain = entityId.split('.')[0];
    const isOn = this._hass.states[entityId].state === 'on';
    triggerHaptic(this, this._config.haptic, 'light');
    this._hass.callService(domain, isOn ? 'turn_off' : 'turn_on', { entity_id: entityId });
  }

  _adjustManualTime(ruleIdx, field, deltaMinutes) {
    if (this._isLocked()) {
      triggerHaptic(this, this._config.haptic, 'failure');
      return;
    }
    const rule = this._config.manual_rules[ruleIdx];
    if (!rule) return;
    const [hh, mm] = String(rule[field] || '08:00').split(':').map(Number);
    const baseHour = Number.isFinite(hh) ? hh : 8;
    const baseMin = Number.isFinite(mm) ? mm : 0;
    const total = baseHour * 60 + baseMin + deltaMinutes;
    const dayDelta = Math.floor(total / 1440);
    const wrapped = (((total % 1440) + 1440) % 1440);
    const nextTime = formatHM(Math.floor(wrapped / 60), wrapped % 60);
    const dayField = field === 'on_time' ? 'on_day' : 'off_day';
    const nextDay = (((Number(rule[dayField] ?? 0) + dayDelta) % 7) + 7) % 7;

    triggerHaptic(this, this._config.haptic, 'selection');
    this._emitConfigUpdate((cfg) => {
      cfg.manual_rules[ruleIdx][field] = nextTime;
      if (dayDelta !== 0) {
        cfg.manual_rules[ruleIdx][dayField] = nextDay;
      }
    });
  }

  _cycleDay(ruleIdx, dayField, dir) {
    if (this._isLocked()) return;
    triggerHaptic(this, this._config.haptic, 'selection');
    this._emitConfigUpdate((cfg) => {
      const cur = Number(cfg.manual_rules[ruleIdx][dayField] ?? 0);
      cfg.manual_rules[ruleIdx][dayField] = (((cur + dir) % 7) + 7) % 7;
    });
  }

  _toggleRepeatDay(ruleIdx, dayIdx) {
    if (this._isLocked()) return;
    triggerHaptic(this, this._config.haptic, 'selection');
    this._emitConfigUpdate((cfg) => {
      const arr = cfg.manual_rules[ruleIdx].repeat_days || [];
      const exists = arr.includes(dayIdx);
      cfg.manual_rules[ruleIdx].repeat_days = exists
        ? arr.filter((d) => d !== dayIdx)
        : [...arr, dayIdx].sort((a, b) => a - b);
    });
  }

  _toggleRuleEnabled(kind, idx) {
    const listKey = kind === 'shabbat' ? 'shabbat_rules' : 'manual_rules';
    const rule = this._config[listKey]?.[idx];
    if (!rule) return;

    if (kind === 'shabbat' && rule.enable_entity && this._hass?.states?.[rule.enable_entity]) {
      this._toggleEntityState(rule.enable_entity);
      return;
    }
    if (kind === 'manual' && rule.enable_entity && this._hass?.states?.[rule.enable_entity]) {
      this._toggleEntityState(rule.enable_entity);
      return;
    }

    if (this._isLocked()) {
      triggerHaptic(this, this._config.haptic, 'failure');
      return;
    }
    triggerHaptic(this, this._config.haptic, 'light');
    this._emitConfigUpdate((cfg) => {
      cfg[listKey][idx].enabled = !cfg[listKey][idx].enabled;
    });
  }

  _isRuleEnabled(kind, rule) {
    if (rule.enable_entity && this._hass?.states?.[rule.enable_entity]) {
      return this._hass.states[rule.enable_entity].state === 'on';
    }
    return Boolean(rule.enabled);
  }

  _getEntityFriendlyName(entityId) {
    return this._hass?.states?.[entityId]?.attributes?.friendly_name || entityId;
  }

  _getEntityStateLabel(entityId) {
    const st = this._hass?.states?.[entityId]?.state;
    if (!st) return '';
    if (st === 'on') return 'ON';
    if (st === 'off') return 'OFF';
    return st;
  }

  _startHoldRepeat(stepFn) {
    this._stopHoldRepeat();
    stepFn();
    this._repeatCount = 0;
    this._repeatTimer = setTimeout(() => {
      this._repeatInterval = setInterval(() => {
        this._repeatCount += 1;
        stepFn();
        if (this._repeatCount > 10 && this._repeatInterval) {
          clearInterval(this._repeatInterval);
          this._repeatInterval = setInterval(stepFn, 80);
        }
      }, 150);
    }, 350);
  }

  _stopHoldRepeat() {
    if (this._repeatTimer) clearTimeout(this._repeatTimer);
    if (this._repeatInterval) clearInterval(this._repeatInterval);
    this._repeatTimer = null;
    this._repeatInterval = null;
    this._repeatCount = 0;
  }

  _renderEntityChips(entities = [], lang) {
    if (!entities.length) {
      return `<span class="muted-chip">${escapeHtml(t(lang, 'noEntitiesSelected'))}</span>`;
    }
    return entities
      .map((eid) => {
        const name = this._getEntityFriendlyName(eid);
        const st = this._getEntityStateLabel(eid);
        const isOn = st === 'ON';
        return `
          <button type="button" class="entity-chip ${isOn ? 'is-on' : ''}" data-entity="${escapeHtml(eid)}" title="${escapeHtml(eid)}">
            <span class="dot"></span>
            <span>${escapeHtml(name)}</span>
          </button>
        `;
      })
      .join('');
  }

  _renderShabbatTab(lang, boundaries) {
    const rules = this._config.shabbat_rules;
    if (!rules.length) {
      return `<div class="empty-box">${escapeHtml(t(lang, 'emptyShabbat'))}</div>`;
    }

    return rules
      .map((rule, idx) => {
        const enabled = this._isRuleEnabled('shabbat', rule);
        const mins = this._getRuleOffsetMinutes(rule);
        const isBeforeIn = rule.phase === 'before_in';
        const base = isBeforeIn ? boundaries.inTime : boundaries.outTime;
        const sign = isBeforeIn ? -1 : 1;
        const computed = base ? shiftMinutes(base, sign * mins) : null;
        const phaseLabel = isBeforeIn ? t(lang, 'beforeInLabel') : t(lang, 'afterOutLabel');

        return `
          <div class="rule-card ${enabled ? '' : 'is-off'}">
            <div class="rule-top">
              <div class="rule-title-wrap">
                <span class="rule-name">${escapeHtml(rule.name)}</span>
                <span class="meta-pill">${escapeHtml(phaseLabel)} · ${mins} ${escapeHtml(t(lang, 'minShort'))}${computed ? ` (${formatHM(computed.hour, computed.minute)})` : ''}</span>
              </div>
              <button type="button" class="toggle-switch" data-kind="shabbat" data-idx="${idx}" role="switch" aria-checked="${enabled}">
                <span class="toggle-thumb"></span>
              </button>
            </div>

            <div class="entity-groups">
              <div class="entity-group">
                <div class="group-label">${escapeHtml(t(lang, 'onDevices'))}</div>
                <div class="chips-wrap">${this._renderEntityChips(rule.on_entities, lang)}</div>
              </div>
              <div class="entity-group">
                <div class="group-label">${escapeHtml(t(lang, 'offDevices'))}</div>
                <div class="chips-wrap">${this._renderEntityChips(rule.off_entities, lang)}</div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  _renderManualTab(lang) {
    const rules = this._config.manual_rules;
    if (!rules.length) {
      return `<div class="empty-box">${escapeHtml(t(lang, 'emptyManual'))}</div>`;
    }

    const hStep = this._config.hour_step || 1;
    const dayLabel = (dIdx) => WEEKDAYS[dIdx]?.[lang] || WEEKDAYS[dIdx]?.en || '';

    return rules
      .map((rule, idx) => {
        const enabled = this._isRuleEnabled('manual', rule);
        const isRecurring = Array.isArray(rule.repeat_days) && rule.repeat_days.length > 0;

        const repeatChipsHtml = WEEKDAYS.map((wd) => {
          const active = rule.repeat_days.includes(wd.idx);
          const lbl = wd[lang] || wd.en;
          return `
            <button type="button" class="day-pill ${active ? 'active' : ''}" data-rule="${idx}" data-day="${wd.idx}">
              ${escapeHtml(lbl)}
            </button>
          `;
        }).join('');

        return `
          <div class="rule-card ${enabled ? '' : 'is-off'}">
            <div class="rule-top">
              <div class="rule-title-wrap">
                <span class="rule-name">${escapeHtml(rule.name)}</span>
                <span class="meta-pill ${isRecurring ? 'is-recurring' : ''}">
                  ${isRecurring ? `${ICONS.repeat} ${escapeHtml(t(lang, 'recurring'))}` : escapeHtml(t(lang, 'oneTime'))}
                </span>
              </div>
              <button type="button" class="toggle-switch" data-kind="manual" data-idx="${idx}" role="switch" aria-checked="${enabled}">
                <span class="toggle-thumb"></span>
              </button>
            </div>

            <div class="schedule-grid">
              <div class="time-col">
                <div class="col-caption">${escapeHtml(t(lang, 'onTime'))}</div>
                <div class="day-stepper" dir="ltr">
                  <button type="button" class="tiny-btn" data-maction="day-prev" data-rule="${idx}" data-field="on_day">‹</button>
                  <span class="day-readout">${escapeHtml(dayLabel(rule.on_day))}</span>
                  <button type="button" class="tiny-btn" data-maction="day-next" data-rule="${idx}" data-field="on_day">›</button>
                </div>
                <div class="clock-stepper" dir="ltr">
                  <button type="button" class="step-btn" data-maction="min-dec" data-rule="${idx}" data-field="on_time">−</button>
                  <span class="clock-val">${escapeHtml(rule.on_time)}</span>
                  <button type="button" class="step-btn" data-maction="min-inc" data-rule="${idx}" data-field="on_time">+</button>
                </div>
                <div class="hour-row" dir="ltr">
                  <button type="button" class="mini-btn" data-maction="hour-dec" data-rule="${idx}" data-field="on_time">−${hStep}h</button>
                  <button type="button" class="mini-btn" data-maction="hour-inc" data-rule="${idx}" data-field="on_time">+${hStep}h</button>
                </div>
              </div>

              <div class="time-col">
                <div class="col-caption">${escapeHtml(t(lang, 'offTime'))}</div>
                <div class="day-stepper" dir="ltr">
                  <button type="button" class="tiny-btn" data-maction="day-prev" data-rule="${idx}" data-field="off_day">‹</button>
                  <span class="day-readout">${escapeHtml(dayLabel(rule.off_day))}</span>
                  <button type="button" class="tiny-btn" data-maction="day-next" data-rule="${idx}" data-field="off_day">›</button>
                </div>
                <div class="clock-stepper" dir="ltr">
                  <button type="button" class="step-btn" data-maction="min-dec" data-rule="${idx}" data-field="off_time">−</button>
                  <span class="clock-val">${escapeHtml(rule.off_time)}</span>
                  <button type="button" class="step-btn" data-maction="min-inc" data-rule="${idx}" data-field="off_time">+</button>
                </div>
                <div class="hour-row" dir="ltr">
                  <button type="button" class="mini-btn" data-maction="hour-dec" data-rule="${idx}" data-field="off_time">−${hStep}h</button>
                  <button type="button" class="mini-btn" data-maction="hour-inc" data-rule="${idx}" data-field="off_time">+${hStep}h</button>
                </div>
              </div>
            </div>

            <div class="repeat-bar">
              ${repeatChipsHtml}
            </div>

            <div class="entity-groups">
              <div class="entity-group">
                <div class="group-label">${escapeHtml(t(lang, 'onDevices'))}</div>
                <div class="chips-wrap">${this._renderEntityChips(rule.on_entities, lang)}</div>
              </div>
              <div class="entity-group">
                <div class="group-label">${escapeHtml(t(lang, 'offDevices'))}</div>
                <div class="chips-wrap">${this._renderEntityChips(rule.off_entities, lang)}</div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  _renderStructure() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();
    this._lastSignature = `${lang}|${isRtl}|${this._activeTab}|${this._config.shabbat_rules.length}|${this._config.manual_rules.length}`;

    const boundaries = this._getBoundaryTimes();
    const bodyHtml =
      this._activeTab === 'shabbat'
        ? this._renderShabbatTab(lang, boundaries)
        : this._renderManualTab(lang);

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          --msc-radius: var(--ha-card-border-radius, 14px);
          --msc-bg: var(--ha-card-background, var(--card-background-color, #ffffff));
          --msc-text: var(--primary-text-color, #1f2937);
          --msc-subtext: var(--secondary-text-color, #6b7280);
          --msc-ui: var(--primary-color, #0284c7);
          --msc-ui-soft: color-mix(in srgb, var(--msc-ui) 13%, transparent);
          --msc-divider: var(--divider-color, rgba(128, 128, 128, 0.2));
          --msc-surface: rgba(127, 127, 127, 0.05);
          --msc-shabbat: #d97706;
          --msc-shabbat-soft: rgba(245, 158, 11, 0.16);
        }

        ha-card {
          background: var(--msc-bg);
          border-radius: var(--msc-radius);
          color: var(--msc-text);
          padding: 14px;
          display: flex;
          flex-direction: column;
          gap: 11px;
          box-sizing: border-box;
        }

        .top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .card-title {
          margin: 0;
          font-size: 1.04rem;
          font-weight: 700;
          color: var(--msc-text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 0.74rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
          background: rgba(127, 127, 127, 0.12);
          color: var(--msc-subtext);
          white-space: nowrap;
        }

        .status-pill.is-active {
          background: var(--msc-shabbat-soft);
          color: #b45309;
        }

        .status-pill svg { width: 13px; height: 13px; fill: currentColor; }

        .segmented {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4px;
          padding: 3px;
          border-radius: 11px;
          background: var(--msc-surface);
          border: 1px solid var(--msc-divider);
        }

        .seg-btn {
          border: none;
          background: transparent;
          color: var(--msc-subtext);
          font-family: inherit;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 7px 10px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .seg-btn.active {
          background: var(--msc-bg);
          color: var(--msc-text);
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .times-strip {
          display: none;
          align-items: center;
          justify-content: space-between;
          padding: 7px 11px;
          border-radius: 10px;
          background: var(--msc-surface);
          font-size: 0.8rem;
          color: var(--msc-subtext);
          font-variant-numeric: tabular-nums;
        }

        .times-strip.visible { display: flex; }
        .times-strip strong { color: var(--msc-text); }

        .lock-banner {
          display: none;
          align-items: center;
          gap: 6px;
          padding: 7px 10px;
          border-radius: 9px;
          background: var(--msc-shabbat-soft);
          color: #b45309;
          font-size: 0.78rem;
          font-weight: 700;
        }

        ha-card.is-locked .lock-banner { display: flex; }
        .lock-banner svg { width: 14px; height: 14px; fill: currentColor; }

        .rules-stack {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .rule-card {
          border-radius: 12px;
          padding: 11px;
          background: var(--msc-surface);
          display: flex;
          flex-direction: column;
          gap: 9px;
          transition: opacity 0.16s ease;
        }

        .rule-card.is-off {
          opacity: 0.56;
        }

        .rule-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .rule-title-wrap {
          display: flex;
          flex-direction: column;
          gap: 2px;
          min-width: 0;
        }

        .rule-name {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--msc-text);
        }

        .meta-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.74rem;
          font-weight: 600;
          color: var(--msc-subtext);
          font-variant-numeric: tabular-nums;
        }

        .meta-pill.is-recurring {
          color: var(--msc-ui);
        }

        .meta-pill svg { width: 13px; height: 13px; fill: currentColor; }

        .toggle-switch {
          position: relative;
          width: 42px;
          height: 24px;
          border-radius: 999px;
          border: none;
          background: rgba(127, 127, 127, 0.35);
          padding: 2px;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.16s ease;
        }

        .toggle-switch[aria-checked="true"] {
          background: var(--msc-ui);
        }

        .toggle-thumb {
          display: block;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
          transition: transform 0.16s ease;
        }

        ha-card[dir="ltr"] .toggle-switch[aria-checked="true"] .toggle-thumb {
          transform: translateX(18px);
        }

        ha-card[dir="rtl"] .toggle-switch[aria-checked="true"] .toggle-thumb {
          transform: translateX(-18px);
        }

        .entity-groups {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        @media (max-width: 460px) {
          .entity-groups { grid-template-columns: 1fr; }
        }

        .entity-group {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .group-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--msc-subtext);
        }

        .chips-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
        }

        .entity-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          color: var(--msc-text);
          border-radius: 8px;
          padding: 4px 8px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .entity-chip .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: rgba(127, 127, 127, 0.45);
        }

        .entity-chip.is-on {
          border-color: var(--msc-ui);
          background: var(--msc-ui-soft);
        }

        .entity-chip.is-on .dot {
          background: var(--msc-ui);
        }

        .muted-chip {
          font-size: 0.74rem;
          color: var(--msc-subtext);
        }

        .schedule-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        @media (max-width: 460px) {
          .schedule-grid { grid-template-columns: 1fr; }
        }

        .time-col {
          background: var(--msc-bg);
          border: 1px solid var(--msc-divider);
          border-radius: 10px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .col-caption {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--msc-subtext);
        }

        .day-stepper, .clock-stepper, .hour-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
        }

        .tiny-btn, .step-btn, .mini-btn {
          border: 1px solid var(--msc-divider);
          background: var(--msc-surface);
          color: var(--msc-text);
          border-radius: 7px;
          cursor: pointer;
          font-family: inherit;
          font-weight: 700;
          user-select: none;
          touch-action: manipulation;
        }

        .tiny-btn {
          width: 26px;
          height: 26px;
          font-size: 0.95rem;
        }

        .day-readout {
          font-size: 0.84rem;
          font-weight: 700;
        }

        .step-btn {
          width: 32px;
          height: 32px;
          font-size: 1.05rem;
        }

        .clock-val {
          font-size: 1.05rem;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .mini-btn {
          flex: 1;
          padding: 3px 6px;
          font-size: 0.68rem;
          color: var(--msc-subtext);
        }

        .repeat-bar {
          display: flex;
          gap: 4px;
          justify-content: space-between;
        }

        .day-pill {
          flex: 1;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          color: var(--msc-subtext);
          border-radius: 7px;
          padding: 5px 2px;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }

        .day-pill.active {
          background: var(--msc-ui);
          border-color: var(--msc-ui);
          color: #ffffff;
        }

        .empty-box {
          text-align: center;
          padding: 16px 10px;
          border: 1px dashed var(--msc-divider);
          border-radius: 10px;
          color: var(--msc-subtext);
          font-size: 0.84rem;
        }
      </style>

      <ha-card dir="${isRtl ? 'rtl' : 'ltr'}">
        <div class="top-bar">
          <h2 class="card-title" id="card-title"></h2>
          <span class="status-pill" id="status-pill" style="display:none;">
            ${ICONS.candle}
            <span id="status-pill-text"></span>
          </span>
        </div>

        <div class="segmented">
          <button type="button" class="seg-btn ${this._activeTab === 'shabbat' ? 'active' : ''}" data-tab="shabbat">
            ${escapeHtml(t(lang, 'tabShabbat'))}
          </button>
          <button type="button" class="seg-btn ${this._activeTab === 'manual' ? 'active' : ''}" data-tab="manual">
            ${escapeHtml(t(lang, 'tabManual'))}
          </button>
        </div>

        <div class="times-strip" id="times-strip">
          <span id="in-time-label"></span>
          <span id="out-time-label"></span>
        </div>

        <div class="lock-banner">
          ${ICONS.lock}
          <span>${escapeHtml(t(lang, 'lockedNotice'))}</span>
        </div>

        <div class="rules-stack">
          ${bodyHtml}
        </div>
      </ha-card>
    `;

    this._bindEvents();
    this._rendered = true;
  }

  _bindEvents() {
    const root = this.shadowRoot;

    root.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTab = btn.dataset.tab;
        if (nextTab && nextTab !== this._activeTab) {
          this._activeTab = nextTab;
          triggerHaptic(this, this._config.haptic, 'selection');
          this._renderStructure();
          this._updateState();
        }
      });
    });

    root.querySelectorAll('.toggle-switch').forEach((sw) => {
      sw.addEventListener('click', () => {
        this._toggleRuleEnabled(sw.dataset.kind, Number(sw.dataset.idx));
      });
    });

    root.querySelectorAll('.entity-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        this._toggleEntityState(chip.dataset.entity);
      });
    });

    root.querySelectorAll('.day-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        this._toggleRepeatDay(Number(pill.dataset.rule), Number(pill.dataset.day));
      });
    });

    const step = this._config.step_minutes || 5;
    const hStep = (this._config.hour_step || 1) * 60;

    root.querySelectorAll('[data-maction]').forEach((btn) => {
      const maction = btn.dataset.maction;
      const rIdx = Number(btn.dataset.rule);
      const field = btn.dataset.field;

      const exec = () => {
        if (maction === 'day-prev') this._cycleDay(rIdx, field, -1);
        else if (maction === 'day-next') this._cycleDay(rIdx, field, 1);
        else if (maction === 'min-dec') this._adjustManualTime(rIdx, field, -step);
        else if (maction === 'min-inc') this._adjustManualTime(rIdx, field, step);
        else if (maction === 'hour-dec') this._adjustManualTime(rIdx, field, -hStep);
        else if (maction === 'hour-inc') this._adjustManualTime(rIdx, field, hStep);
      };

      if (maction === 'day-prev' || maction === 'day-next') {
        btn.addEventListener('click', exec);
      } else {
        btn.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 && e.pointerType === 'mouse') return;
          this._startHoldRepeat(exec);
        });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => {
          btn.addEventListener(ev, () => this._stopHoldRepeat());
        });
      }
    });
  }

  _updateState() {
    if (!this._config || !this._hass || !this._rendered) return;
    const root = this.shadowRoot;
    const lang = this._getLang();
    const card = root.querySelector('ha-card');

    const titleEl = root.getElementById('card-title');
    if (titleEl) {
      titleEl.textContent = this._config.name || t(lang, 'edOptionalName');
    }

    const isIssur = this._isIssurMelachaActive();
    const isLocked = this._isLocked();
    if (card) {
      card.classList.toggle('is-locked', isLocked);
    }

    const pill = root.getElementById('status-pill');
    const pillText = root.getElementById('status-pill-text');
    if (pill && pillText) {
      if (this._config.issur_melacha_entity && this._hass.states[this._config.issur_melacha_entity]) {
        pill.style.display = 'inline-flex';
        pill.classList.toggle('is-active', isIssur);
        pillText.textContent = isIssur ? t(lang, 'issurActive') : t(lang, 'chol');
      } else {
        pill.style.display = 'none';
      }
    }

    const boundaries = this._getBoundaryTimes();
    const strip = root.getElementById('times-strip');
    const inLbl = root.getElementById('in-time-label');
    const outLbl = root.getElementById('out-time-label');
    if (strip && inLbl && outLbl) {
      const show = this._config.show_shabbat_times && (boundaries.inTime || boundaries.outTime);
      strip.classList.toggle('visible', Boolean(show));
      if (show) {
        inLbl.innerHTML = boundaries.inTime
          ? `${escapeHtml(t(lang, 'shabbatIn'))}: <strong>${formatHM(boundaries.inTime.hour, boundaries.inTime.minute)}</strong>`
          : '';
        outLbl.innerHTML = boundaries.outTime
          ? `${escapeHtml(t(lang, 'shabbatOut'))}: <strong>${formatHM(boundaries.outTime.hour, boundaries.outTime.minute)}</strong>`
          : '';
      }
    }
  }
}

class ModernScheduleCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._dragKind = null;
    this._dragIdx = null;
  }

  setConfig(config) {
    this._config = {
      name: config?.name || '',
      language: config?.language || 'auto',
      default_tab: config?.default_tab === 'manual' ? 'manual' : 'shabbat',
      issur_melacha_entity: config?.issur_melacha_entity || '',
      shabbat_in_entity: config?.shabbat_in_entity || '',
      shabbat_out_entity: config?.shabbat_out_entity || '',
      chag_in_entity: config?.chag_in_entity || '',
      chag_out_entity: config?.chag_out_entity || '',
      default_before_in_minutes: Number.isFinite(Number(config?.default_before_in_minutes))
        ? Number(config.default_before_in_minutes)
        : 20,
      default_after_out_minutes: Number.isFinite(Number(config?.default_after_out_minutes))
        ? Number(config.default_after_out_minutes)
        : 20,
      before_in_offset_entity: config?.before_in_offset_entity || '',
      after_out_offset_entity: config?.after_out_offset_entity || '',
      step_minutes: clamp(Number(config?.step_minutes) || 5, 1, 30),
      hour_step: clamp(Number(config?.hour_step) || 1, 1, 12),
      commit_delay: clamp(Number(config?.commit_delay ?? 400), 0, 5000),
      show_relative: config?.show_relative !== false,
      show_shabbat_times: config?.show_shabbat_times !== false,
      lock_on_issur_melacha: Boolean(config?.lock_on_issur_melacha),
      haptic: config?.haptic !== false,
      rtl: config?.rtl !== undefined ? config.rtl : 'auto',
      shabbat_rules: Array.isArray(config?.shabbat_rules)
        ? config.shabbat_rules.map((r, i) => normalizeShabbatRule(r, i))
        : [],
      manual_rules: Array.isArray(config?.manual_rules)
        ? config.manual_rules.map((r, i) => normalizeManualRule(r, i))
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

  _emit(next) {
    this._config = next;
    fireEvent(this, 'config-changed', { config: next });
  }

  _allEntitiesByDomains(domains) {
    if (!this._hass?.states) return [];
    return Object.keys(this._hass.states)
      .filter((id) => domains.includes(id.split('.')[0]))
      .sort()
      .map((id) => ({
        id,
        name: this._hass.states[id].attributes?.friendly_name || id,
      }));
  }

  _selectSingle(domains, selected, noneLabel, attrs = '') {
    const list = this._allEntitiesByDomains(domains);
    const has = selected && list.some((x) => x.id === selected);
    const opts = [
      `<option value="">${escapeHtml(noneLabel)}</option>`,
      ...list.map(
        (x) => `<option value="${escapeHtml(x.id)}" ${x.id === selected ? 'selected' : ''}>${escapeHtml(x.name)} (${escapeHtml(x.id)})</option>`
      ),
    ];
    if (selected && !has) {
      opts.splice(1, 0, `<option value="${escapeHtml(selected)}" selected>${escapeHtml(selected)}</option>`);
    }
    return `<select ${attrs}>${opts.join('')}</select>`;
  }

  _multiEntitiesBox(domains, selectedList = [], idx, kind, field) {
    const controllable = this._allEntitiesByDomains(domains);
    const selectedSet = new Set(selectedList);

    const chips = controllable
      .map((item) => {
        const checked = selectedSet.has(item.id);
        return `
          <label class="multi-item">
            <input type="checkbox" class="multi-check" data-kind="${kind}" data-idx="${idx}" data-field="${field}" value="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} />
            <span>${escapeHtml(item.name)}</span>
          </label>
        `;
      })
      .join('');

    return `<div class="multi-box">${chips || `<span class="muted">${escapeHtml(this._allEntitiesByDomains(domains).length ? '' : 'No entities')}</span>`}</div>`;
  }

  _render() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();
    const deviceDomains = ['switch', 'water_heater', 'light', 'input_boolean', 'climate', 'fan'];

    const shabbatEditors = this._config.shabbat_rules
      .map((r, idx) => `
        <div class="box" data-kind="shabbat" data-idx="${idx}" draggable="true">
          <div class="box-head">
            <span class="grip">${ICONS.grip}</span>
            <input type="text" class="r-field" data-kind="shabbat" data-idx="${idx}" data-field="name" value="${escapeHtml(r.name)}" placeholder="${escapeHtml(t(lang, 'edRuleName'))}" />
            <button type="button" class="del-btn" data-del-kind="shabbat" data-del-idx="${idx}">${escapeHtml(t(lang, 'edRemove'))}</button>
          </div>

          <div class="row-3">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edWhenPhase'))}</label>
              <select class="r-field" data-kind="shabbat" data-idx="${idx}" data-field="phase">
                <option value="before_in" ${r.phase === 'before_in' ? 'selected' : ''}>${escapeHtml(t(lang, 'edPhaseBeforeIn'))}</option>
                <option value="after_out" ${r.phase === 'after_out' ? 'selected' : ''}>${escapeHtml(t(lang, 'edPhaseAfterOut'))}</option>
              </select>
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edStepMinutes'))}</label>
              <input type="number" class="r-field" data-kind="shabbat" data-idx="${idx}" data-field="offset_minutes" value="${r.offset_minutes}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edRuleEnableEntity'))}</label>
              ${this._selectSingle(['input_boolean', 'switch', 'automation'], r.enable_entity, t(lang, 'edNone'), `class="r-field" data-kind="shabbat" data-idx="${idx}" data-field="enable_entity"`)}
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edOnEntities'))}</label>
              ${this._multiEntitiesBox(deviceDomains, r.on_entities, idx, 'shabbat', 'on_entities')}
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edOffEntities'))}</label>
              ${this._multiEntitiesBox(deviceDomains, r.off_entities, idx, 'shabbat', 'off_entities')}
            </div>
          </div>
        </div>
      `)
      .join('');

    const manualEditors = this._config.manual_rules
      .map((r, idx) => {
        const dayOpts = WEEKDAYS.map(
          (w) => `<option value="${w.idx}" ${Number(r.on_day) === w.idx ? 'selected' : ''}>${escapeHtml(w[lang] || w.en)}</option>`
        ).join('');
        const offDayOpts = WEEKDAYS.map(
          (w) => `<option value="${w.idx}" ${Number(r.off_day) === w.idx ? 'selected' : ''}>${escapeHtml(w[lang] || w.en)}</option>`
        ).join('');

        return `
          <div class="box" data-kind="manual" data-idx="${idx}" draggable="true">
            <div class="box-head">
              <span class="grip">${ICONS.grip}</span>
              <input type="text" class="r-field" data-kind="manual" data-idx="${idx}" data-field="name" value="${escapeHtml(r.name)}" placeholder="${escapeHtml(t(lang, 'edRuleName'))}" />
              <button type="button" class="del-btn" data-del-kind="manual" data-del-idx="${idx}">${escapeHtml(t(lang, 'edRemove'))}</button>
            </div>

            <div class="field">
              <label>${escapeHtml(t(lang, 'edRuleEnableEntity'))}</label>
              ${this._selectSingle(['input_boolean', 'switch', 'automation'], r.enable_entity, t(lang, 'edNone'), `class="r-field" data-kind="manual" data-idx="${idx}" data-field="enable_entity"`)}
            </div>

            <div class="row-2">
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOnDay'))}</label>
                <select class="r-field" data-kind="manual" data-idx="${idx}" data-field="on_day">${dayOpts}</select>
              </div>
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOnTime'))}</label>
                <input type="time" class="r-field" data-kind="manual" data-idx="${idx}" data-field="on_time" value="${escapeHtml(r.on_time)}" />
              </div>
            </div>

            <div class="row-2">
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOffDay'))}</label>
                <select class="r-field" data-kind="manual" data-idx="${idx}" data-field="off_day">${offDayOpts}</select>
              </div>
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOffTime'))}</label>
                <input type="time" class="r-field" data-kind="manual" data-idx="${idx}" data-field="off_time" value="${escapeHtml(r.off_time)}" />
              </div>
            </div>

            <div class="row-2">
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOnEntities'))}</label>
                ${this._multiEntitiesBox(deviceDomains, r.on_entities, idx, 'manual', 'on_entities')}
              </div>
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOffEntities'))}</label>
                ${this._multiEntitiesBox(deviceDomains, r.off_entities, idx, 'manual', 'off_entities')}
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: inherit; color: var(--primary-text-color, #1f2937); }
        .wrap { display: flex; flex-direction: column; gap: 14px; padding: 4px 0; }
        .sec { border: 1px solid var(--divider-color, rgba(128,128,128,0.25)); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
        .sec-title { font-size: 0.86rem; font-weight: 700; color: var(--primary-color, #0284c7); }
        .row-2, .row-3 { display: grid; gap: 10px; }
        .row-2 { grid-template-columns: 1fr 1fr; }
        .row-3 { grid-template-columns: repeat(3, 1fr); }
        @media (max-width: 540px) { .row-2, .row-3 { grid-template-columns: 1fr; } }
        .field { display: flex; flex-direction: column; gap: 4px; }
        .field label { font-size: 0.76rem; font-weight: 600; color: var(--secondary-text-color, #6b7280); }
        input[type="text"], input[type="number"], input[type="time"], select {
          width: 100%; box-sizing: border-box; padding: 7px 9px; border-radius: 8px;
          border: 1px solid var(--divider-color, rgba(128,128,128,0.35));
          background: var(--ha-card-background, var(--card-background-color, #fff));
          color: var(--primary-text-color, #1f2937); font-family: inherit; font-size: 0.84rem;
        }
        .box { border: 1px solid var(--divider-color, rgba(128,128,128,0.3)); border-radius: 10px; padding: 10px; background: rgba(127,127,127,0.04); display: flex; flex-direction: column; gap: 8px; }
        .box-head { display: flex; align-items: center; gap: 8px; }
        .grip { cursor: grab; display: inline-flex; color: var(--secondary-text-color); }
        .grip svg { width: 18px; height: 18px; fill: currentColor; }
        .del-btn { border: 1px solid rgba(239,68,68,0.4); background: rgba(239,68,68,0.08); color: #dc2626; border-radius: 8px; padding: 5px 10px; font-weight: 700; cursor: pointer; font-family: inherit; }
        .add-btn { align-self: flex-start; border: 1px solid var(--primary-color, #0284c7); background: color-mix(in srgb, var(--primary-color, #0284c7) 10%, transparent); color: var(--primary-color, #0284c7); border-radius: 9px; padding: 7px 12px; font-weight: 700; cursor: pointer; font-family: inherit; }
        .chk { display: flex; align-items: center; gap: 8px; font-size: 0.84rem; cursor: pointer; }
        .multi-box { max-height: 130px; overflow-y: auto; border: 1px solid var(--divider-color, rgba(128,128,128,0.3)); border-radius: 8px; padding: 6px 8px; background: var(--ha-card-background, var(--card-background-color, #fff)); display: flex; flex-direction: column; gap: 4px; }
        .multi-item { display: flex; align-items: center; gap: 6px; font-size: 0.78rem; cursor: pointer; }
        .multi-item input { width: auto; }
      </style>

      <div class="wrap" dir="${isRtl ? 'rtl' : 'ltr'}">
        <div class="sec">
          <div class="sec-title">${escapeHtml(t(lang, 'edGeneral'))}</div>
          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edName'))}</label>
              <input type="text" id="cfg-name" value="${escapeHtml(this._config.name)}" placeholder="${escapeHtml(t(lang, 'edOptionalName'))}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edLanguage'))}</label>
              <select id="cfg-lang">
                ${LANGUAGE_OPTIONS.map((o) => `<option value="${o.code}" ${this._config.language === o.code ? 'selected' : ''}>${escapeHtml(o.code === 'auto' ? t(lang, 'edAuto') : o.label)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edIssurEntity'))}</label>
              ${this._selectSingle(['binary_sensor', 'sensor'], this._config.issur_melacha_entity, t(lang, 'edNone'), 'id="cfg-issur"')}
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edDefaultTab'))}</label>
              <select id="cfg-tab">
                <option value="shabbat" ${this._config.default_tab === 'shabbat' ? 'selected' : ''}>${escapeHtml(t(lang, 'tabShabbat'))}</option>
                <option value="manual" ${this._config.default_tab === 'manual' ? 'selected' : ''}>${escapeHtml(t(lang, 'tabManual'))}</option>
              </select>
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edShabbatInEntity'))}</label>
              ${this._selectSingle(['sensor'], this._config.shabbat_in_entity, t(lang, 'edNone'), 'id="cfg-shin"')}
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edShabbatOutEntity'))}</label>
              ${this._selectSingle(['sensor'], this._config.shabbat_out_entity, t(lang, 'edNone'), 'id="cfg-shout"')}
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edChagInEntity'))}</label>
              ${this._selectSingle(['sensor'], this._config.chag_in_entity, t(lang, 'edNone'), 'id="cfg-chin"')}
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edChagOutEntity'))}</label>
              ${this._selectSingle(['sensor'], this._config.chag_out_entity, t(lang, 'edNone'), 'id="cfg-chout"')}
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edBeforeInMins'))}</label>
              <input type="number" id="cfg-bin" value="${this._config.default_before_in_minutes}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edAfterOutMins'))}</label>
              <input type="number" id="cfg-aout" value="${this._config.default_after_out_minutes}" />
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edBeforeInEntity'))}</label>
              ${this._selectSingle(['number', 'input_number'], this._config.before_in_offset_entity, t(lang, 'edNone'), 'id="cfg-bin-ent"')}
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edAfterOutEntity'))}</label>
              ${this._selectSingle(['number', 'input_number'], this._config.after_out_offset_entity, t(lang, 'edNone'), 'id="cfg-aout-ent"')}
            </div>
          </div>

          <div class="row-3">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edStepMinutes'))}</label>
              <input type="number" id="cfg-step" min="1" max="30" value="${this._config.step_minutes}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edHourStep'))}</label>
              <input type="number" id="cfg-hstep" min="1" max="12" value="${this._config.hour_step}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edCommitDelay'))}</label>
              <input type="number" id="cfg-delay" min="0" max="5000" step="100" value="${this._config.commit_delay}" />
            </div>
          </div>

          <label class="chk"><input type="checkbox" id="cfg-times" ${this._config.show_shabbat_times ? 'checked' : ''} /><span>${escapeHtml(t(lang, 'edShowShabbatTimes'))}</span></label>
          <label class="chk"><input type="checkbox" id="cfg-lock" ${this._config.lock_on_issur_melacha ? 'checked' : ''} /><span>${escapeHtml(t(lang, 'edLockIssur'))}</span></label>
          <label class="chk"><input type="checkbox" id="cfg-haptic" ${this._config.haptic ? 'checked' : ''} /><span>${escapeHtml(t(lang, 'edHaptic'))}</span></label>
        </div>

        <div class="sec">
          <div class="sec-title">${escapeHtml(t(lang, 'edShabbatRules'))}</div>
          ${shabbatEditors}
          <button type="button" class="add-btn" id="add-shabbat-rule">${escapeHtml(t(lang, 'edAddShabbatRule'))}</button>
        </div>

        <div class="sec">
          <div class="sec-title">${escapeHtml(t(lang, 'edManualRules'))}</div>
          ${manualEditors}
          <button type="button" class="add-btn" id="add-manual-rule">${escapeHtml(t(lang, 'edAddManualRule'))}</button>
        </div>
      </div>
    `;

    this._bindEditor();
  }

  _bindEditor() {
    const root = this.shadowRoot;
    const bindField = (id, key, fn = (v) => v, rerender = false) => {
      const el = root.getElementById(id);
      if (!el) return;
      const ev = el.tagName === 'SELECT' || el.type === 'checkbox' ? 'change' : 'input';
      el.addEventListener(ev, (e) => {
        const val = el.type === 'checkbox' ? e.target.checked : e.target.value;
        this._emit({ ...this._config, [key]: fn(val) });
        if (rerender) this._render();
      });
    };

    bindField('cfg-name', 'name');
    bindField('cfg-lang', 'language', (v) => v, true);
    bindField('cfg-issur', 'issur_melacha_entity');
    bindField('cfg-tab', 'default_tab');
    bindField('cfg-shin', 'shabbat_in_entity');
    bindField('cfg-shout', 'shabbat_out_entity');
    bindField('cfg-chin', 'chag_in_entity');
    bindField('cfg-chout', 'chag_out_entity');
    bindField('cfg-bin', 'default_before_in_minutes', Number);
    bindField('cfg-aout', 'default_after_out_minutes', Number);
    bindField('cfg-bin-ent', 'before_in_offset_entity');
    bindField('cfg-aout-ent', 'after_out_offset_entity');
    bindField('cfg-step', 'step_minutes', (v) => clamp(Number(v) || 5, 1, 30));
    bindField('cfg-hstep', 'hour_step', (v) => clamp(Number(v) || 1, 1, 12));
    bindField('cfg-delay', 'commit_delay', (v) => clamp(Number(v) ?? 400, 0, 5000));
    bindField('cfg-times', 'show_shabbat_times', Boolean);
    bindField('cfg-lock', 'lock_on_issur_melacha', Boolean);
    bindField('cfg-haptic', 'haptic', Boolean);

    root.querySelectorAll('.r-field').forEach((el) => {
      const ev = el.tagName === 'SELECT' || el.type === 'time' ? 'change' : 'input';
      el.addEventListener(ev, (e) => {
        const kind = el.dataset.kind;
        const idx = Number(el.dataset.idx);
        const field = el.dataset.field;
        const listKey = kind === 'shabbat' ? 'shabbat_rules' : 'manual_rules';
        const nextList = this._config[listKey].map((item, i) => {
          if (i !== idx) return item;
          const parsedVal = field === 'offset_minutes' || field === 'on_day' || field === 'off_day'
            ? Number(e.target.value)
            : e.target.value;
          return { ...item, [field]: parsedVal };
        });
        this._emit({ ...this._config, [listKey]: nextList });
      });
    });

    root.querySelectorAll('.multi-check').forEach((chk) => {
      chk.addEventListener('change', () => {
        const kind = chk.dataset.kind;
        const idx = Number(chk.dataset.idx);
        const field = chk.dataset.field;
        const listKey = kind === 'shabbat' ? 'shabbat_rules' : 'manual_rules';
        const nextList = this._config[listKey].map((item, i) => {
          if (i !== idx) return item;
          const set = new Set(item[field] || []);
          if (chk.checked) set.add(chk.value);
          else set.delete(chk.value);
          return { ...item, [field]: Array.from(set) };
        });
        this._emit({ ...this._config, [listKey]: nextList });
      });
    });

    root.querySelectorAll('[data-del-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const listKey = btn.dataset.delKind === 'shabbat' ? 'shabbat_rules' : 'manual_rules';
        const idx = Number(btn.dataset.delIdx);
        const nextList = this._config[listKey].filter((_, i) => i !== idx);
        this._emit({ ...this._config, [listKey]: nextList });
        this._render();
      });
    });

    root.getElementById('add-shabbat-rule')?.addEventListener('click', () => {
      const next = [
        ...this._config.shabbat_rules,
        normalizeShabbatRule({ offset_minutes: this._config.default_before_in_minutes }, this._config.shabbat_rules.length),
      ];
      this._emit({ ...this._config, shabbat_rules: next });
      this._render();
    });

    root.getElementById('add-manual-rule')?.addEventListener('click', () => {
      const next = [
        ...this._config.manual_rules,
        normalizeManualRule({}, this._config.manual_rules.length),
      ];
      this._emit({ ...this._config, manual_rules: next });
      this._render();
    });

    root.querySelectorAll('.box[draggable="true"]').forEach((box) => {
      box.addEventListener('dragstart', () => {
        this._dragKind = box.dataset.kind;
        this._dragIdx = Number(box.dataset.idx);
      });
      box.addEventListener('dragover', (e) => e.preventDefault());
      box.addEventListener('drop', (e) => {
        e.preventDefault();
        const targetKind = box.dataset.kind;
        const targetIdx = Number(box.dataset.idx);
        if (this._dragKind !== targetKind || this._dragIdx === null || this._dragIdx === targetIdx) return;
        const listKey = targetKind === 'shabbat' ? 'shabbat_rules' : 'manual_rules';
        const arr = [...this._config[listKey]];
        const [moved] = arr.splice(this._dragIdx, 1);
        arr.splice(targetIdx, 0, moved);
        this._dragKind = null;
        this._dragIdx = null;
        this._emit({ ...this._config, [listKey]: arr });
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
      'Dual-mode Lovelace card for Shabbat/Chag Issur Melacha rules and manual day/time/recurring schedules with per-rule toggles and multi-entity ON/OFF lists.',
    preview: true,
    documentationURL: 'https://github.com/sharonoren1/modern-schedule-card',
  });
}

console.info(
  `%c MODERN-SCHEDULE-CARD %c v${CARD_VERSION} `,
  'color: #ffffff; background: #0284c7; font-weight: 700; padding: 2px 6px; border-radius: 4px 0 0 4px;',
  'color: #0284c7; background: #e0f2fe; font-weight: 700; padding: 2px 6px; border-radius: 0 4px 4px 0;'
);
