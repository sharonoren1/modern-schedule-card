/**
 * Modern Schedule & Shabbat Timer Card for Home Assistant
 * Repository: https://github.com/sharonoren1/modern-schedule-card
 * Author: Oren Sharon (sharonoren1)
 * License: MIT
 */

const CARD_VERSION = '1.9';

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
    tabWeekday: 'Regular Days',
    tabShabbat: 'Shabbat & Chag',
    issurActive: 'Issur Melacha',
    chol: 'Regular',
    shabbatIn: 'In',
    shabbatOut: 'Out',
    minShort: 'm',
    hourShort: 'h',
    groupEntities: 'Group Entities',
    allGroupsToggle: 'All Groups',
    onSchedule: 'ON (Day & Time)',
    offSchedule: 'OFF (Day & Time)',
    addGroup: '+ Add Group',
    addEntityBtn: '+ Entity',
    selectEntityPlaceholder: 'Select entity...',
    lockedNotice: 'Locked during Issur Melacha',
    emptyWeekday: 'No groups yet. Click "+ Add Group" to create one.',
    emptyShabbat: 'No Shabbat/Chag groups yet. Click "+ Add Group" to create one.',
    noEntitiesSelected: 'No entities in group',
    removeGroupTitle: 'Remove group',
    removeEntityTitle: 'Remove entity from group',
    editGroupNameTitle: 'Edit group name',
    edGeneral: 'General & Shabbat / Chag Settings',
    edName: 'Card Title',
    edOptionalName: 'Schedule & Shabbat Card',
    edLanguage: 'Language',
    edAuto: 'Auto (Home Assistant)',
    edDefaultTab: 'Default Tab',
    edIssurEntity: 'Issur Melacha Sensor (Jewish Calendar)',
    edShabbatInEntity: 'Shabbat In Sensor (Candle Lighting)',
    edShabbatOutEntity: 'Shabbat Out Sensor (Havdalah)',
    edChagInEntity: 'Chag / Yom Tov In Sensor (optional)',
    edChagOutEntity: 'Chag / Yom Tov Out Sensor (optional)',
    edNone: '-- None --',
    edBeforeInMins: 'Minutes BEFORE Shabbat / Chag In',
    edAfterOutMins: 'Minutes AFTER Shabbat / Chag Out',
    edBeforeInEntity: 'Before-In Offset Entity (optional number.*)',
    edAfterOutEntity: 'After-Out Offset Entity (optional number.*)',
    edStepMinutes: 'Minute Step (+/-)',
    edHourStep: 'Hour Step (+/-)',
    edShowTimes: 'Show Shabbat / Chag In & Out times',
    edLockIssur: 'Lock changes during Issur Melacha',
    edHaptic: 'Haptic Feedback',
    edWeekdayGroups: 'Regular Days Groups (Entities + ON/OFF Day & Time)',
    edShabbatGroups: 'Shabbat & Chag Groups (Entities + ON/OFF Day & Time)',
    edAddWeekdayGroup: '+ Add Group',
    edAddShabbatGroup: '+ Add Shabbat / Chag Group',
    edGroupName: 'Group Name',
    edEnableEntity: 'Group Toggle Entity (optional input_boolean / switch)',
    edGroupEntities: 'Entities in Group (shared for ON & OFF)',
    edOnDay: 'ON Day',
    edOnTime: 'ON Time',
    edOffDay: 'OFF Day',
    edOffTime: 'OFF Time',
    edUseBeforeIn: 'Anchor ON to earliest upcoming In − offset',
    edUseAfterOut: 'Anchor OFF to earliest upcoming Out + offset',
    edRemove: 'Remove',
    edDragReorder: 'Drag to reorder',
  },
  he: {
    tabWeekday: 'ימים רגילים',
    tabShabbat: 'שבת וחג',
    issurActive: 'איסור מלאכה',
    chol: 'רגיל',
    shabbatIn: 'כניסה',
    shabbatOut: 'יציאה',
    minShort: 'דק׳',
    hourShort: 'שע׳',
    groupEntities: 'התקנים בקבוצה',
    allGroupsToggle: 'כל הקבוצות',
    onSchedule: 'הדלקה (יום ושעה)',
    offSchedule: 'כיבוי (יום ושעה)',
    addGroup: '+ הוסף קבוצה',
    addEntityBtn: '+ התקן',
    selectEntityPlaceholder: 'בחר התקן להוספה...',
    lockedNotice: 'נעול בזמן איסור מלאכה',
    emptyWeekday: 'אין עדיין קבוצות. לחץ "+ הוסף קבוצה" ליצירה.',
    emptyShabbat: 'אין עדיין קבוצות לשבת וחג. לחץ "+ הוסף קבוצה" ליצירה.',
    noEntitiesSelected: 'לא נבחרו התקנים לקבוצה',
    removeGroupTitle: 'הסר קבוצה',
    removeEntityTitle: 'הסר התקן מהקבוצה',
    editGroupNameTitle: 'ערוך שם קבוצה',
    edGeneral: 'הגדרות כלליות, שבת וחג ואופסטים',
    edName: 'כותרת הכרטיס',
    edOptionalName: 'שעון שבת ותזמון',
    edLanguage: 'שפה',
    edAuto: 'אוטומטי (Home Assistant)',
    edDefaultTab: 'כרטיסיית ברירת מחדל',
    edIssurEntity: 'חיישן איסור מלאכה (Jewish Calendar)',
    edShabbatInEntity: 'חיישן כניסת שבת (Candle Lighting)',
    edShabbatOutEntity: 'חיישן צאת שבת (Havdalah)',
    edChagInEntity: 'חיישן כניסת חג / יו״ט (אופציונלי)',
    edChagOutEntity: 'חיישן יציאת חג / יו״ט (אופציונלי)',
    edNone: '-- ללא --',
    edBeforeInMins: 'זמן לפני כניסת שבת / חג (בדקות)',
    edAfterOutMins: 'זמן אחרי יציאת שבת / חג (בדקות)',
    edBeforeInEntity: 'ישות אופסט לפני כניסה (אופציונלי number.*)',
    edAfterOutEntity: 'ישות אופסט אחרי יציאה (אופציונלי number.*)',
    edStepMinutes: 'קפיצת דקות (+/-)',
    edHourStep: 'קפיצת שעות (+/-)',
    edShowTimes: 'הצג שעות כניסה ויציאה (בשבת וחג)',
    edLockIssur: 'נעל שינויים בזמן איסור מלאכה',
    edHaptic: 'רטט במגע (Haptic)',
    edWeekdayGroups: 'קבוצות ימים רגילים (התקנים + יום ושעת הדלקה וכיבוי)',
    edShabbatGroups: 'קבוצות שבת וחג (התקנים + יום ושעת הדלקה וכיבוי)',
    edAddWeekdayGroup: '+ הוסף קבוצה',
    edAddShabbatGroup: '+ הוסף קבוצת שבת וחג',
    edGroupName: 'שם הקבוצה',
    edEnableEntity: 'מתג הפעלה לקבוצה (אופציונלי input_boolean / switch)',
    edGroupEntities: 'התקנים בקבוצה (להדלקה ולכיבוי)',
    edOnDay: 'יום הדלקה',
    edOnTime: 'שעת הדלקה',
    edOffDay: 'יום כיבוי',
    edOffTime: 'שעת כיבוי',
    edUseBeforeIn: 'עגן הדלקה לכניסה הקרובה ביותר פחות אופסט',
    edUseAfterOut: 'עגן כיבוי ליציאה הקרובה ביותר ועוד אופסט',
    edRemove: 'הסר',
    edDragReorder: 'גרור לשינוי סדר',
  },
  ru: {
    tabWeekday: 'Обычные дни',
    tabShabbat: 'Шаббат и Хаг',
    issurActive: 'Исур Мелаха',
    chol: 'Обычно',
    shabbatIn: 'Вход',
    shabbatOut: 'Выход',
    minShort: 'м',
    hourShort: 'ч',
    groupEntities: 'Устройства группы',
    allGroupsToggle: 'Все группы',
    onSchedule: 'ВКЛ (День и время)',
    offSchedule: 'ВЫКЛ (День и время)',
    addGroup: '+ Добавить группу',
    addEntityBtn: '+ Устройство',
    selectEntityPlaceholder: 'Выберите устройство...',
    lockedNotice: 'Заблокировано во время Исур Мелаха',
    emptyWeekday: 'Нет групп. Нажмите "+ Добавить группу".',
    emptyShabbat: 'Нет групп для Шаббата/Хага. Нажмите "+ Добавить группу".',
    noEntitiesSelected: 'Устройства не выбраны',
    removeGroupTitle: 'Удалить группу',
    removeEntityTitle: 'Удалить устройство из группы',
    editGroupNameTitle: 'Изменить название группы',
    edGeneral: 'Общие настройки, Шаббат/Хаг и смещения',
    edName: 'Заголовок карточки',
    edOptionalName: 'Таймер Шаббата и расписание',
    edLanguage: 'Язык',
    edAuto: 'Авто (Home Assistant)',
    edDefaultTab: 'Вкладка по умолчанию',
    edIssurEntity: 'Датчик Исур Мелаха (Jewish Calendar)',
    edShabbatInEntity: 'Датчик входа Шаббата',
    edShabbatOutEntity: 'Датчик выхода Шаббата',
    edChagInEntity: 'Датчик начала Хага (опц.)',
    edChagOutEntity: 'Датчик конца Хага (опц.)',
    edNone: '-- Нет --',
    edBeforeInMins: 'Минут ДО входа Шаббата / Хага',
    edAfterOutMins: 'Минут ПОСЛЕ выхода Шаббата / Хага',
    edBeforeInEntity: 'Объект смещения ДО входа (опц. number.*)',
    edAfterOutEntity: 'Объект смещения ПОСЛЕ выхода (опц. number.*)',
    edStepMinutes: 'Шаг минут (+/-)',
    edHourStep: 'Шаг часов (+/-)',
    edShowTimes: 'Показывать время входа/выхода (в Шаббат/Хаг)',
    edLockIssur: 'Блокировать при Исур Мелаха',
    edHaptic: 'Виброотклик',
    edWeekdayGroups: 'Группы (Устройства + День/время ВКЛ и ВЫКЛ)',
    edShabbatGroups: 'Группы Шаббата и Хага (Устройства + День/время ВКЛ и ВЫКЛ)',
    edAddWeekdayGroup: '+ Добавить группу',
    edAddShabbatGroup: '+ Добавить группу Шаббат/Хаг',
    edGroupName: 'Название группы',
    edEnableEntity: 'Переключатель группы (опц. input_boolean / switch)',
    edGroupEntities: 'Устройства группы',
    edOnDay: 'День ВКЛ',
    edOnTime: 'Время ВКЛ',
    edOffDay: 'День ВЫКЛ',
    edOffTime: 'Время ВЫКЛ',
    edUseBeforeIn: 'Привязать ВКЛ к ближайшему входу − смещение',
    edUseAfterOut: 'Привязать ВЫКЛ к ближайшему выходу + смещение',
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

const CONTROLLABLE_DOMAINS = ['light', 'switch', 'input_boolean', 'fan'];

const ICONS = {
  candle: '<svg viewBox="0 0 24 24"><path d="M9 2h6v2H9V2zm3 3c-1.1 0-2 .9-2 2 0 .74.4 1.38 1 1.72V10H9v12h6V10h-2V8.72c.6-.34 1-.98 1-1.72 0-1.1-.9-2-2-2zm-1 7h2v8h-2v-8z"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>',
  grip: '<svg viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
  trash: '<svg viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>',
  edit: '<svg viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/></svg>',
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

function parseHMString(hmStr, fallback = { hour: 8, minute: 0 }) {
  const m = String(hmStr || '').match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return { ...fallback };
  return {
    hour: clamp(Number(m[1]), 0, 23),
    minute: clamp(Number(m[2]), 0, 59),
  };
}

function formatHM(hour, minute) {
  return `${pad2(hour)}:${pad2(minute)}`;
}

function shiftClockAndDay(baseHour, baseMinute, baseDay, deltaMinutes) {
  const totalRaw = baseHour * 60 + baseMinute + deltaMinutes;
  const dayDelta = Math.floor(totalRaw / 1440);
  const wrapped = (((totalRaw % 1440) + 1440) % 1440);
  const hour = Math.floor(wrapped / 60);
  const minute = wrapped % 60;
  const day = baseDay !== null && baseDay !== undefined
    ? (((Number(baseDay) + dayDelta) % 7) + 7) % 7
    : null;
  return { hour, minute, day };
}

function detectJewishCalendarEntities(hass) {
  const result = {
    issur: '',
    shabbatIn: '',
    shabbatOut: '',
    chagIn: '',
    chagOut: '',
  };
  if (!hass || !hass.states) return result;
  const ids = Object.keys(hass.states);
  const jcIds = ids.filter((id) => /jewish_calendar/i.test(id));
  const pool = jcIds.length ? jcIds : ids;

  result.issur =
    jcIds.find((id) => /issur_melacha/i.test(id)) ||
    ids.find((id) => /issur_melacha/i.test(id)) ||
    '';

  result.shabbatIn =
    jcIds.find((id) => /(shabbat|candle).*(in|start|lighting)/i.test(id) || /candle_lighting/i.test(id)) ||
    ids.find((id) => /candle_lighting/i.test(id)) ||
    '';

  result.shabbatOut =
    jcIds.find((id) => /(shabbat|havdalah).*(out|end)/i.test(id) || /havdalah/i.test(id)) ||
    ids.find((id) => /havdalah/i.test(id)) ||
    '';

  result.chagIn =
    jcIds.find((id) => /(chag|yom_tov|holiday|fest).*(in|start|begin)/i.test(id)) ||
    '';

  result.chagOut =
    jcIds.find((id) => /(chag|yom_tov|holiday|fest).*(out|end)/i.test(id)) ||
    '';

  if (!result.shabbatIn) {
    result.shabbatIn = pool.find((id) => /candle_lighting/i.test(id)) || '';
  }
  if (!result.shabbatOut) {
    result.shabbatOut = pool.find((id) => /havdalah/i.test(id)) || '';
  }

  return result;
}

function parseBoundaryTimestamp(stateObj) {
  if (!stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown') {
    return null;
  }
  const raw = String(stateObj.state || '').trim();
  const dt = new Date(raw);
  if (!Number.isNaN(dt.getTime()) && (raw.includes('T') || raw.includes('-') || raw.includes('/'))) {
    return {
      hour: dt.getHours(),
      minute: dt.getMinutes(),
      day: dt.getDay(),
      ts: dt.getTime(),
    };
  }
  const match = raw.match(/(\d{1,2}):(\d{2})/);
  if (match) {
    const now = new Date();
    const h = clamp(Number(match[1]), 0, 23);
    const m = clamp(Number(match[2]), 0, 59);
    const cand = new Date(now.getFullYear(), now.getMonth(), now.getDate(), h, m, 0, 0);
    if (cand.getTime() < now.getTime() - 6 * 3600000) {
      cand.setDate(cand.getDate() + 1);
    }
    return { hour: h, minute: m, day: cand.getDay(), ts: cand.getTime() };
  }
  return null;
}

// Picks the earliest upcoming boundary between Shabbat and Chag (whichever comes first)
function pickEarliestBoundary(shabbatBoundary, chagBoundary) {
  const candidates = [shabbatBoundary, chagBoundary].filter(Boolean);
  if (!candidates.length) return null;
  const nowTs = Date.now() - 15 * 60000;
  const upcoming = candidates.filter((c) => c.ts >= nowTs).sort((a, b) => a.ts - b.ts);
  if (upcoming.length) return upcoming[0];
  return candidates.sort((a, b) => Math.abs(a.ts - Date.now()) - Math.abs(b.ts - Date.now()))[0];
}

function normalizeGroup(grp = {}, idx = 0, kind = 'weekday') {
  const mergedEntities = Array.isArray(grp.entities)
    ? grp.entities
    : Array.from(new Set([...(grp.on_entities || []), ...(grp.off_entities || [])]));

  return {
    id: grp.id || `${kind}_grp_${idx + 1}`,
    name: grp.name || `Group ${idx + 1}`,
    enabled: grp.enabled !== false,
    enable_entity: grp.enable_entity || '',
    entities: mergedEntities,
    on_day: clamp(Number(grp.on_day ?? (kind === 'shabbat' ? 5 : 0)), 0, 6),
    on_time: grp.on_time || (kind === 'shabbat' ? '16:30' : '07:00'),
    off_day: clamp(Number(grp.off_day ?? (kind === 'shabbat' ? 6 : 0)), 0, 6),
    off_time: grp.off_time || (kind === 'shabbat' ? '18:00' : '08:00'),
    use_before_in_offset: kind === 'shabbat' ? grp.use_before_in_offset !== false : false,
    use_after_out_offset: kind === 'shabbat' ? grp.use_after_out_offset !== false : false,
  };
}

class ModernScheduleCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._activeTab = 'weekday';
    this._pickerOpenFor = null;
    this._editingNameFor = null;
    this._rendered = false;
    this._lastSignature = null;
    this._repeatTimer = null;
    this._repeatInterval = null;
    this._repeatCount = 0;
    this._tickInterval = null;
    this._firedKeys = new Set();
  }

  connectedCallback() {
    if (!this._tickInterval) {
      this._tickInterval = setInterval(() => {
        this._evaluateDueSchedules();
      }, 15000);
    }
  }

  disconnectedCallback() {
    this._stopHoldRepeat();
    if (this._tickInterval) {
      clearInterval(this._tickInterval);
      this._tickInterval = null;
    }
  }

  static getConfigElement() {
    return document.createElement('modern-schedule-card-editor');
  }

  static getStubConfig(hass) {
    const jc = detectJewishCalendarEntities(hass);
    let sampleEntities = [];

    if (hass && hass.states) {
      const ids = Object.keys(hass.states);
      sampleEntities = ids
        .filter((id) => CONTROLLABLE_DOMAINS.includes(id.split('.')[0]))
        .slice(0, 2);
    }

    return {
      name: '',
      language: 'auto',
      default_tab: 'weekday',
      issur_melacha_entity: jc.issur,
      shabbat_in_entity: jc.shabbatIn,
      shabbat_out_entity: jc.shabbatOut,
      chag_in_entity: jc.chagIn,
      chag_out_entity: jc.chagOut,
      before_in_minutes: 20,
      after_out_minutes: 20,
      before_in_offset_entity: '',
      after_out_offset_entity: '',
      step_minutes: 5,
      hour_step: 1,
      show_times: true,
      lock_on_issur_melacha: false,
      haptic: true,
      rtl: 'auto',
      weekday_groups: [
        normalizeGroup(
          {
            name: 'Group 1',
            enabled: true,
            entities: sampleEntities,
            on_day: 0,
            on_time: '07:00',
            off_day: 0,
            off_time: '08:00',
          },
          0,
          'weekday'
        ),
      ],
      shabbat_groups: [
        normalizeGroup(
          {
            name: 'Shabbat & Chag 1',
            enabled: true,
            entities: sampleEntities,
            on_day: 5,
            on_time: '16:30',
            off_day: 6,
            off_time: '18:00',
            use_before_in_offset: true,
            use_after_out_offset: true,
          },
          0,
          'shabbat'
        ),
      ],
    };
  }

  setConfig(config) {
    this._config = {
      ...(config?.type ? { type: config.type } : {}),
      name: config?.name || config?.title || '',
      language: config?.language || 'auto',
      default_tab: config?.default_tab === 'shabbat' ? 'shabbat' : 'weekday',
      issur_melacha_entity: config?.issur_melacha_entity || '',
      shabbat_in_entity: config?.shabbat_in_entity || '',
      shabbat_out_entity: config?.shabbat_out_entity || '',
      chag_in_entity: config?.chag_in_entity || '',
      chag_out_entity: config?.chag_out_entity || '',
      before_in_minutes: Number.isFinite(Number(config?.before_in_minutes))
        ? Number(config.before_in_minutes)
        : Number.isFinite(Number(config?.default_before_in_minutes))
          ? Number(config.default_before_in_minutes)
          : 20,
      after_out_minutes: Number.isFinite(Number(config?.after_out_minutes))
        ? Number(config.after_out_minutes)
        : Number.isFinite(Number(config?.default_after_out_minutes))
          ? Number(config.default_after_out_minutes)
          : 20,
      before_in_offset_entity: config?.before_in_offset_entity || '',
      after_out_offset_entity: config?.after_out_offset_entity || '',
      step_minutes: clamp(Number(config?.step_minutes) || 5, 1, 30),
      hour_step: clamp(Number(config?.hour_step) || 1, 1, 12),
      show_times: config?.show_times !== false && config?.show_shabbat_times !== false,
      lock_on_issur_melacha: Boolean(config?.lock_on_issur_melacha),
      haptic: config?.haptic !== false,
      rtl: config?.rtl !== undefined ? config.rtl : 'auto',
      weekday_groups: Array.isArray(config?.weekday_groups)
        ? config.weekday_groups.map((g, i) => normalizeGroup(g, i, 'weekday'))
        : [],
      shabbat_groups: Array.isArray(config?.shabbat_groups)
        ? config.shabbat_groups.map((g, i) => normalizeGroup(g, i, 'shabbat'))
        : [],
    };

    const saved = this._loadLocalState();
    const incomingHasWeekday = Array.isArray(config?.weekday_groups) && config.weekday_groups.length > 0;
    const incomingHasShabbat = Array.isArray(config?.shabbat_groups) && config.shabbat_groups.length > 0;
    if (saved && !incomingHasWeekday && !incomingHasShabbat) {
      if (Array.isArray(saved.weekday_groups) && saved.weekday_groups.length) {
        this._config.weekday_groups = saved.weekday_groups.map((g, i) => normalizeGroup(g, i, 'weekday'));
      }
      if (Array.isArray(saved.shabbat_groups) && saved.shabbat_groups.length) {
        this._config.shabbat_groups = saved.shabbat_groups.map((g, i) => normalizeGroup(g, i, 'shabbat'));
      }
      if (Number.isFinite(Number(saved.before_in_minutes))) {
        this._config.before_in_minutes = Number(saved.before_in_minutes);
      }
      if (Number.isFinite(Number(saved.after_out_minutes))) {
        this._config.after_out_minutes = Number(saved.after_out_minutes);
      }
    }

    if (!this._rendered) {
      this._activeTab = saved?.active_tab || this._config.default_tab;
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
    if (!this._jcApplied && hass?.states) {
      const jc = detectJewishCalendarEntities(hass);
      if (!this._config.issur_melacha_entity && jc.issur) this._config.issur_melacha_entity = jc.issur;
      if (!this._config.shabbat_in_entity && jc.shabbatIn) this._config.shabbat_in_entity = jc.shabbatIn;
      if (!this._config.shabbat_out_entity && jc.shabbatOut) this._config.shabbat_out_entity = jc.shabbatOut;
      if (!this._config.chag_in_entity && jc.chagIn) this._config.chag_in_entity = jc.chagIn;
      if (!this._config.chag_out_entity && jc.chagOut) this._config.chag_out_entity = jc.chagOut;
      this._jcApplied = true;
    }
    const sig = `${this._getLang()}|${this._isRtl()}|${this._activeTab}|${this._pickerOpenFor}|${this._editingNameFor}|${this._config.weekday_groups.length}|${this._config.shabbat_groups.length}`;
    if (!this._rendered || sig !== this._lastSignature) {
      this._renderStructure();
    }
    this._updateState();
  }

  getCardSize() {
    const count =
      this._activeTab === 'shabbat'
        ? this._config?.shabbat_groups?.length || 1
        : this._config?.weekday_groups?.length || 1;
    return 2 + count * 3;
  }

  getGridOptions() {
    const count =
      this._activeTab === 'shabbat'
        ? this._config?.shabbat_groups?.length || 1
        : this._config?.weekday_groups?.length || 1;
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
    const chagIn = this._config.chag_in_entity ? parseBoundaryTimestamp(this._hass?.states?.[this._config.chag_in_entity]) : null;
    const shabbatIn = this._config.shabbat_in_entity
      ? parseBoundaryTimestamp(this._hass?.states?.[this._config.shabbat_in_entity])
      : null;
    const chagOut = this._config.chag_out_entity
      ? parseBoundaryTimestamp(this._hass?.states?.[this._config.chag_out_entity])
      : null;
    const shabbatOut = this._config.shabbat_out_entity
      ? parseBoundaryTimestamp(this._hass?.states?.[this._config.shabbat_out_entity])
      : null;

    const activeIn = pickEarliestBoundary(shabbatIn, chagIn);
    const activeOut = pickEarliestBoundary(shabbatOut, chagOut);

    return {
      inTime: activeIn ? { hour: activeIn.hour, minute: activeIn.minute } : null,
      outTime: activeOut ? { hour: activeOut.hour, minute: activeOut.minute } : null,
      inFull: activeIn,
      outFull: activeOut,
    };
  }

  _getBeforeInMinutes() {
    if (this._config.before_in_offset_entity) {
      const v = Number(this._hass?.states?.[this._config.before_in_offset_entity]?.state);
      if (Number.isFinite(v)) return Math.round(v);
    }
    return Math.round(Number(this._config.before_in_minutes ?? 20));
  }

  _getAfterOutMinutes() {
    if (this._config.after_out_offset_entity) {
      const v = Number(this._hass?.states?.[this._config.after_out_offset_entity]?.state);
      if (Number.isFinite(v)) return Math.round(v);
    }
    return Math.round(Number(this._config.after_out_minutes ?? 20));
  }

  _getStorageKey() {
    const base = this._config?.name || this._config?.title || 'main';
    return `msc_state_v1_${encodeURIComponent(String(base))}`;
  }

  _saveLocalState(cfg) {
    try {
      localStorage.setItem(this._getStorageKey(), JSON.stringify({
        weekday_groups: cfg.weekday_groups,
        shabbat_groups: cfg.shabbat_groups,
        before_in_minutes: cfg.before_in_minutes,
        after_out_minutes: cfg.after_out_minutes,
        active_tab: this._activeTab,
      }));
    } catch (_) {}
  }

  _loadLocalState() {
    try {
      const raw = localStorage.getItem(this._getStorageKey());
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  _getListKeyByKind(kind) {
    return kind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
  }

  _emitConfigUpdate(mutateFn) {
    const nextConfig = {
      ...(this._config?.type ? { type: this._config.type } : {}),
      ...this._config,
      weekday_groups: this._config.weekday_groups.map((g) => ({
        ...g,
        entities: [...(g.entities || [])],
      })),
      shabbat_groups: this._config.shabbat_groups.map((g) => ({
        ...g,
        entities: [...(g.entities || [])],
      })),
    };
    mutateFn(nextConfig);
    this._config = nextConfig;
    this._saveLocalState(nextConfig);
    this._rendered = false;
    this._renderStructure();
    this._updateState();
    fireEvent(this, 'config-changed', { config: nextConfig });
  }

  _evaluateDueSchedules() {
    if (!this._config || !this._hass) return;
    if (this._isLocked()) return;

    const now = new Date();
    const curDay = now.getDay();
    const curHM = formatHM(now.getHours(), now.getMinutes());
    const minuteStamp = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}_${curHM}`;

    const boundaries = this._getBoundaryTimes();
    const beforeInMins = this._getBeforeInMinutes();
    const afterOutMins = this._getAfterOutMinutes();

    const runForGroupList = (kind, groups) => {
      (groups || []).forEach((grp) => {
        if (!this._isGroupEnabled(grp)) return;
        const onEff = this._computeEffectiveClock(kind, grp, 'on', boundaries, beforeInMins, afterOutMins);
        const offEff = this._computeEffectiveClock(kind, grp, 'off', boundaries, beforeInMins, afterOutMins);

        if (Number(onEff.day) === curDay && onEff.clock === curHM) {
          const k = `${kind}_${grp.id}_on_${minuteStamp}`;
          if (!this._firedKeys.has(k)) {
            this._firedKeys.add(k);
            (grp.entities || []).forEach((eid) => {
              const dom = eid.split('.')[0];
              if (CONTROLLABLE_DOMAINS.includes(dom) && this._hass.states[eid]) {
                this._hass.callService(dom, 'turn_on', { entity_id: eid });
              }
            });
          }
        }

        if (Number(offEff.day) === curDay && offEff.clock === curHM) {
          const k = `${kind}_${grp.id}_off_${minuteStamp}`;
          if (!this._firedKeys.has(k)) {
            this._firedKeys.add(k);
            (grp.entities || []).forEach((eid) => {
              const dom = eid.split('.')[0];
              if (CONTROLLABLE_DOMAINS.includes(dom) && this._hass.states[eid]) {
                this._hass.callService(dom, 'turn_off', { entity_id: eid });
              }
            });
          }
        }
      });
    };

    runForGroupList('weekday', this._config.weekday_groups);
    runForGroupList('shabbat', this._config.shabbat_groups);
  }

  _toggleEntityState(entityId) {
    if (!entityId || !this._hass?.states?.[entityId]) return;
    const domain = entityId.split('.')[0];
    if (!CONTROLLABLE_DOMAINS.includes(domain)) return;
    const isOn = this._hass.states[entityId].state === 'on';
    triggerHaptic(this, this._config.haptic, 'light');
    this._hass.callService(domain, isOn ? 'turn_off' : 'turn_on', { entity_id: entityId });
  }

  _toggleGroupEnabled(kind, idx) {
    const listKey = this._getListKeyByKind(kind);
    const grp = this._config[listKey]?.[idx];
    if (!grp) return;

    if (grp.enable_entity && this._hass?.states?.[grp.enable_entity]) {
      this._toggleEntityState(grp.enable_entity);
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

  _areAllGroupsEnabled(kind) {
    const listKey = this._getListKeyByKind(kind);
    const groups = this._config[listKey] || [];
    if (!groups.length) return false;
    return groups.every((g) => this._isGroupEnabled(g));
  }

  _toggleAllGroups(kind) {
    if (this._isLocked()) {
      triggerHaptic(this, this._config.haptic, 'failure');
      return;
    }
    const listKey = this._getListKeyByKind(kind);
    const targetState = !this._areAllGroupsEnabled(kind);
    triggerHaptic(this, this._config.haptic, 'light');
    this._emitConfigUpdate((cfg) => {
      cfg[listKey] = (cfg[listKey] || []).map((g) => {
        if (g.enable_entity && this._hass?.states?.[g.enable_entity]) {
          const dom = g.enable_entity.split('.')[0];
          if (CONTROLLABLE_DOMAINS.includes(dom)) {
            this._hass.callService(dom, targetState ? 'turn_on' : 'turn_off', { entity_id: g.enable_entity });
          }
        }
        return { ...g, enabled: targetState };
      });
    });
  }

  _isGroupEnabled(grp) {
    if (grp.enable_entity && this._hass?.states?.[grp.enable_entity]) {
      return this._hass.states[grp.enable_entity].state === 'on';
    }
    return Boolean(grp.enabled);
  }

  _renameGroup(kind, idx, nextName) {
    const listKey = this._getListKeyByKind(kind);
    const trimmed = String(nextName ?? '').trim();
    this._editingNameFor = null;
    this._emitConfigUpdate((cfg) => {
      if (cfg[listKey][idx]) {
        cfg[listKey][idx].name = trimmed || `Group ${idx + 1}`;
      }
    });
  }

  _cycleDay(kind, idx, dayField, dir) {
    if (this._isLocked()) return;
    const listKey = this._getListKeyByKind(kind);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._emitConfigUpdate((cfg) => {
      const cur = Number(cfg[listKey][idx][dayField] ?? 0);
      cfg[listKey][idx][dayField] = (((cur + dir) % 7) + 7) % 7;
    });
  }

  _adjustTime(kind, idx, timeField, deltaMinutes) {
    if (this._isLocked()) {
      triggerHaptic(this, this._config.haptic, 'failure');
      return;
    }
    const listKey = this._getListKeyByKind(kind);
    const grp = this._config[listKey]?.[idx];
    if (!grp) return;

    const curHM = parseHMString(grp[timeField], { hour: 8, minute: 0 });
    const total = curHM.hour * 60 + curHM.minute + deltaMinutes;
    const dayDelta = Math.floor(total / 1440);
    const wrapped = (((total % 1440) + 1440) % 1440);
    const nextHM = formatHM(Math.floor(wrapped / 60), wrapped % 60);
    const dayField = timeField === 'on_time' ? 'on_day' : 'off_day';
    const nextDay = (((Number(grp[dayField] ?? 0) + dayDelta) % 7) + 7) % 7;

    triggerHaptic(this, this._config.haptic, 'selection');
    this._emitConfigUpdate((cfg) => {
      cfg[listKey][idx][timeField] = nextHM;
      if (dayDelta !== 0) {
        cfg[listKey][idx][dayField] = nextDay;
      }
      if (kind === 'shabbat') {
        if (timeField === 'on_time') cfg[listKey][idx].use_before_in_offset = false;
        if (timeField === 'off_time') cfg[listKey][idx].use_after_out_offset = false;
      }
    });
  }

  _addQuickGroup(kind) {
    if (this._isLocked()) return;
    const listKey = this._getListKeyByKind(kind);
    triggerHaptic(this, this._config.haptic, 'light');
    this._emitConfigUpdate((cfg) => {
      const nextIdx = cfg[listKey].length;
      cfg[listKey].push(normalizeGroup({}, nextIdx, kind));
    });
  }

  _removeGroup(kind, idx) {
    if (this._isLocked()) {
      triggerHaptic(this, this._config.haptic, 'failure');
      return;
    }
    const listKey = this._getListKeyByKind(kind);
    triggerHaptic(this, this._config.haptic, 'light');
    if (this._pickerOpenFor === `${kind}:${idx}`) {
      this._pickerOpenFor = null;
    }
    if (this._editingNameFor === `${kind}:${idx}`) {
      this._editingNameFor = null;
    }
    this._emitConfigUpdate((cfg) => {
      cfg[listKey] = cfg[listKey].filter((_, i) => i !== idx);
    });
  }

  _addEntityToGroup(kind, idx, entityId) {
    if (!entityId || this._isLocked()) return;
    const listKey = this._getListKeyByKind(kind);
    triggerHaptic(this, this._config.haptic, 'selection');
    this._emitConfigUpdate((cfg) => {
      const cur = cfg[listKey][idx]?.entities || [];
      if (!cur.includes(entityId)) {
        cfg[listKey][idx].entities = [...cur, entityId];
      }
    });
  }

  _removeEntityFromGroup(kind, idx, entityId) {
    if (!entityId || this._isLocked()) return;
    const listKey = this._getListKeyByKind(kind);
    triggerHaptic(this, this._config.haptic, 'light');
    this._emitConfigUpdate((cfg) => {
      const cur = cfg[listKey][idx]?.entities || [];
      cfg[listKey][idx].entities = cur.filter((id) => id !== entityId);
    });
  }

  _getAvailableEntitiesForGroup(existingEntities = []) {
    if (!this._hass?.states) return [];
    const existingSet = new Set(existingEntities);
    return Object.keys(this._hass.states)
      .filter((id) => CONTROLLABLE_DOMAINS.includes(id.split('.')[0]) && !existingSet.has(id))
      .sort()
      .map((id) => ({
        id,
        name: this._hass.states[id].attributes?.friendly_name || id,
      }));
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

  _renderGroupEntities(kind, idx, entities = [], lang) {
    const chips = entities
      .map((eid) => {
        const stObj = this._hass?.states?.[eid];
        const name = stObj?.attributes?.friendly_name || eid;
        const isOn = stObj?.state === 'on';
        return `
          <div class="ent-pill ${isOn ? 'is-on' : ''}">
            <button type="button" class="ent-main" data-entity="${escapeHtml(eid)}" title="${escapeHtml(eid)}">
              <span class="dot"></span>
              <span>${escapeHtml(name)}</span>
            </button>
            <button type="button" class="ent-x" data-rem-ent="${escapeHtml(eid)}" data-kind="${kind}" data-idx="${idx}" title="${escapeHtml(t(lang, 'removeEntityTitle'))}">×</button>
          </div>
        `;
      })
      .join('');

    const pickerKey = `${kind}:${idx}`;
    const isPickerOpen = this._pickerOpenFor === pickerKey;
    const available = isPickerOpen ? this._getAvailableEntitiesForGroup(entities) : [];

    const addControlHtml = isPickerOpen
      ? `
        <select class="inline-ent-select" data-kind="${kind}" data-idx="${idx}">
          <option value="">${escapeHtml(t(lang, 'selectEntityPlaceholder'))}</option>
          ${available.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)} (${escapeHtml(item.id)})</option>`).join('')}
        </select>
      `
      : `<button type="button" class="add-ent-chip" data-open-picker="${pickerKey}">${escapeHtml(t(lang, 'addEntityBtn'))}</button>`;

    return `
      ${chips || `<span class="muted">${escapeHtml(t(lang, 'noEntitiesSelected'))}</span>`}
      ${addControlHtml}
    `;
  }

  _computeEffectiveClock(kind, grp, side, boundaries, beforeInMins, afterOutMins) {
    const isOn = side === 'on';
    const baseHM = parseHMString(isOn ? grp.on_time : grp.off_time, { hour: 8, minute: 0 });
    const fallbackDay = clamp(Number(grp[isOn ? 'on_day' : 'off_day'] ?? (isOn ? 5 : 6)), 0, 6);

    if (kind !== 'shabbat') {
      return {
        clock: formatHM(baseHM.hour, baseHM.minute),
        day: fallbackDay,
        offsetNote: '',
      };
    }

    const lang = this._getLang();
    if (isOn && grp.use_before_in_offset !== false) {
      const refFull = boundaries.inFull;
      const baseH = refFull ? refFull.hour : baseHM.hour;
      const baseM = refFull ? refFull.minute : baseHM.minute;
      const baseD = refFull && refFull.day !== null ? refFull.day : fallbackDay;
      const shifted = shiftClockAndDay(baseH, baseM, baseD, -Math.abs(beforeInMins));
      return {
        clock: formatHM(shifted.hour, shifted.minute),
        day: shifted.day !== null ? shifted.day : fallbackDay,
        offsetNote: `−${Math.abs(beforeInMins)}${t(lang, 'minShort')} ${t(lang, 'shabbatIn')}`,
      };
    }

    if (!isOn && grp.use_after_out_offset !== false) {
      const refFull = boundaries.outFull;
      const baseH = refFull ? refFull.hour : baseHM.hour;
      const baseM = refFull ? refFull.minute : baseHM.minute;
      const baseD = refFull && refFull.day !== null ? refFull.day : fallbackDay;
      const shifted = shiftClockAndDay(baseH, baseM, baseD, Math.abs(afterOutMins));
      return {
        clock: formatHM(shifted.hour, shifted.minute),
        day: shifted.day !== null ? shifted.day : fallbackDay,
        offsetNote: `+${Math.abs(afterOutMins)}${t(lang, 'minShort')} ${t(lang, 'shabbatOut')}`,
      };
    }

    return {
      clock: formatHM(baseHM.hour, baseHM.minute),
      day: fallbackDay,
      offsetNote: '',
    };
  }

  _renderGroupsList(kind, lang, boundaries) {
    const listKey = this._getListKeyByKind(kind);
    const groups = this._config[listKey] || [];
    const beforeInMins = this._getBeforeInMinutes();
    const afterOutMins = this._getAfterOutMinutes();
    const hStep = this._config.hour_step || 1;
    const dayLabel = (dIdx) => WEEKDAYS[dIdx]?.[lang] || WEEKDAYS[dIdx]?.en || '';

    const bulkBarHtml = groups.length
      ? `
        <div class="bulk-bar">
          <span class="bulk-lbl">${escapeHtml(t(lang, 'allGroupsToggle'))}</span>
          <button type="button" class="toggle-sw" id="all-groups-sw" data-all-kind="${kind}" role="switch" aria-checked="${this._areAllGroupsEnabled(kind)}">
            <span class="toggle-thumb"></span>
          </button>
        </div>
      `
      : '';

    if (!groups.length) {
      const emptyMsg = kind === 'shabbat' ? t(lang, 'emptyShabbat') : t(lang, 'emptyWeekday');
      return `
        <div class="empty-box">${escapeHtml(emptyMsg)}</div>
        <button type="button" class="quick-add-btn" data-add-kind="${kind}">${escapeHtml(t(lang, 'addGroup'))}</button>
      `;
    }

    const cardsHtml = groups
      .map((grp, idx) => {
        const enabled = this._isGroupEnabled(grp);
        const onEff = this._computeEffectiveClock(kind, grp, 'on', boundaries, beforeInMins, afterOutMins);
        const offEff = this._computeEffectiveClock(kind, grp, 'off', boundaries, beforeInMins, afterOutMins);
        const nameKey = `${kind}:${idx}`;
        const isEditingName = this._editingNameFor === nameKey;

        return `
          <div class="grp-card ${enabled ? '' : 'is-off'}">
            <div class="grp-head">
              ${
                isEditingName
                  ? `<input type="text" class="inline-name-input" data-kind="${kind}" data-idx="${idx}" value="${escapeHtml(grp.name)}" />`
                  : `<div class="grp-title-row">
                      <span class="grp-title">${escapeHtml(grp.name)}</span>
                      <button type="button" class="edit-name-btn" data-edit-name="${nameKey}" title="${escapeHtml(t(lang, 'editGroupNameTitle'))}" aria-label="${escapeHtml(t(lang, 'editGroupNameTitle'))}">${ICONS.edit}</button>
                    </div>`
              }
              <div class="grp-actions">
                <button type="button" class="toggle-sw" data-kind="${kind}" data-idx="${idx}" role="switch" aria-checked="${enabled}">
                  <span class="toggle-thumb"></span>
                </button>
                <button type="button" class="del-grp-btn" data-del-grp-kind="${kind}" data-del-grp-idx="${idx}" title="${escapeHtml(t(lang, 'removeGroupTitle'))}" aria-label="${escapeHtml(t(lang, 'removeGroupTitle'))}">
                  ${ICONS.trash}
                </button>
              </div>
            </div>

            <div class="grp-entities-block">
              <div class="block-lbl">${escapeHtml(t(lang, 'groupEntities'))}</div>
              <div class="chips-wrap">${this._renderGroupEntities(kind, idx, grp.entities, lang)}</div>
            </div>

            <div class="io-grid">
              <div class="io-box">
                <div class="io-top">
                  <span class="io-lbl">${escapeHtml(t(lang, 'onSchedule'))}</span>
                  ${onEff.offsetNote ? `<span class="eff-tag">${escapeHtml(onEff.offsetNote)}</span>` : ''}
                </div>
                <div class="day-row" dir="ltr">
                  <button type="button" class="tiny-btn" data-gaction="day-prev" data-kind="${kind}" data-idx="${idx}" data-field="on_day">‹</button>
                  <span class="day-txt">${escapeHtml(dayLabel(onEff.day))}</span>
                  <button type="button" class="tiny-btn" data-gaction="day-next" data-kind="${kind}" data-idx="${idx}" data-field="on_day">›</button>
                </div>
                <div class="time-row" dir="ltr">
                  <button type="button" class="step-btn" data-gaction="min-dec" data-kind="${kind}" data-idx="${idx}" data-field="on_time">−</button>
                  <span class="time-txt">${escapeHtml(onEff.clock)}</span>
                  <button type="button" class="step-btn" data-gaction="min-inc" data-kind="${kind}" data-idx="${idx}" data-field="on_time">+</button>
                </div>
                <div class="hr-row" dir="ltr">
                  <button type="button" class="mini-btn" data-gaction="hour-dec" data-kind="${kind}" data-idx="${idx}" data-field="on_time">−${hStep}h</button>
                  <button type="button" class="mini-btn" data-gaction="hour-inc" data-kind="${kind}" data-idx="${idx}" data-field="on_time">+${hStep}h</button>
                </div>
              </div>

              <div class="io-box">
                <div class="io-top">
                  <span class="io-lbl">${escapeHtml(t(lang, 'offSchedule'))}</span>
                  ${offEff.offsetNote ? `<span class="eff-tag">${escapeHtml(offEff.offsetNote)}</span>` : ''}
                </div>
                <div class="day-row" dir="ltr">
                  <button type="button" class="tiny-btn" data-gaction="day-prev" data-kind="${kind}" data-idx="${idx}" data-field="off_day">‹</button>
                  <span class="day-txt">${escapeHtml(dayLabel(offEff.day))}</span>
                  <button type="button" class="tiny-btn" data-gaction="day-next" data-kind="${kind}" data-idx="${idx}" data-field="off_day">›</button>
                </div>
                <div class="time-row" dir="ltr">
                  <button type="button" class="step-btn" data-gaction="min-dec" data-kind="${kind}" data-idx="${idx}" data-field="off_time">−</button>
                  <span class="time-txt">${escapeHtml(offEff.clock)}</span>
                  <button type="button" class="step-btn" data-gaction="min-inc" data-kind="${kind}" data-idx="${idx}" data-field="off_time">+</button>
                </div>
                <div class="hr-row" dir="ltr">
                  <button type="button" class="mini-btn" data-gaction="hour-dec" data-kind="${kind}" data-idx="${idx}" data-field="off_time">−${hStep}h</button>
                  <button type="button" class="mini-btn" data-gaction="hour-inc" data-kind="${kind}" data-idx="${idx}" data-field="off_time">+${hStep}h</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    return `${bulkBarHtml}${cardsHtml}<button type="button" class="quick-add-btn" data-add-kind="${kind}">${escapeHtml(t(lang, 'addGroup'))}</button>`;
  }

  _renderStructure() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();
    this._lastSignature = `${lang}|${isRtl}|${this._activeTab}|${this._pickerOpenFor}|${this._editingNameFor}|${this._config.weekday_groups.length}|${this._config.shabbat_groups.length}`;

    const boundaries = this._getBoundaryTimes();
    const bodyHtml = this._renderGroupsList(this._activeTab, lang, boundaries);
    const showShabbatTimesBar = this._activeTab === 'shabbat' && this._config.show_times && (boundaries.inTime || boundaries.outTime);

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
          display: ${showShabbatTimesBar ? 'flex' : 'none'};
          align-items: center;
          justify-content: space-between;
          padding: 7px 11px;
          border-radius: 10px;
          background: var(--msc-surface);
          font-size: 0.8rem;
          color: var(--msc-subtext);
          font-variant-numeric: tabular-nums;
        }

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

        .bulk-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 10px;
          border-radius: 10px;
          background: var(--msc-surface);
          border: 1px solid var(--msc-divider);
        }

        .bulk-lbl {
          font-size: 0.8rem;
          font-weight: 700;
          color: var(--msc-subtext);
        }

        .groups-stack {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .grp-card {
          border-radius: 12px;
          padding: 11px;
          background: var(--msc-surface);
          display: flex;
          flex-direction: column;
          gap: 9px;
          transition: opacity 0.16s ease;
        }

        .grp-card.is-off { opacity: 0.56; }

        .grp-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .grp-title-row {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }

        .grp-title {
          font-size: 0.92rem;
          font-weight: 700;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .edit-name-btn {
          width: 24px;
          height: 24px;
          border-radius: 6px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--msc-subtext);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
          flex-shrink: 0;
        }

        .edit-name-btn:hover {
          color: var(--msc-ui);
          border-color: var(--msc-divider);
          background: var(--msc-bg);
        }

        .edit-name-btn svg { width: 13px; height: 13px; fill: currentColor; }

        .inline-name-input {
          flex: 1;
          min-width: 120px;
          padding: 5px 8px;
          border-radius: 8px;
          border: 1px solid var(--msc-ui);
          background: var(--msc-bg);
          color: var(--msc-text);
          font-family: inherit;
          font-size: 0.88rem;
          font-weight: 700;
        }

        .grp-actions {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }

        .del-grp-btn {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid rgba(239, 68, 68, 0.35);
          background: rgba(239, 68, 68, 0.08);
          color: #dc2626;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          padding: 0;
        }

        .del-grp-btn svg { width: 15px; height: 15px; fill: currentColor; }

        .toggle-sw {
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

        .toggle-sw[aria-checked="true"] { background: var(--msc-ui); }

        .toggle-thumb {
          display: block;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
          transition: transform 0.16s ease;
        }

        ha-card[dir="ltr"] .toggle-sw[aria-checked="true"] .toggle-thumb { transform: translateX(18px); }
        ha-card[dir="rtl"] .toggle-sw[aria-checked="true"] .toggle-thumb { transform: translateX(-18px); }

        .grp-entities-block {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .block-lbl {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--msc-subtext);
        }

        .chips-wrap {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
        }

        .ent-pill {
          display: inline-flex;
          align-items: center;
          border: 1px solid var(--msc-divider);
          background: var(--msc-bg);
          border-radius: 8px;
          overflow: hidden;
        }

        .ent-pill.is-on {
          border-color: var(--msc-ui);
          background: var(--msc-ui-soft);
        }

        .ent-main {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          border: none;
          background: transparent;
          color: var(--msc-text);
          padding: 4px 7px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }

        .ent-main .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: rgba(127, 127, 127, 0.45);
        }

        .ent-pill.is-on .dot { background: var(--msc-ui); }

        .ent-x {
          border: none;
          border-inline-start: 1px solid var(--msc-divider);
          background: transparent;
          color: var(--msc-subtext);
          font-size: 0.85rem;
          font-weight: 700;
          padding: 3px 6px;
          cursor: pointer;
          line-height: 1;
        }

        .ent-x:hover {
          color: #dc2626;
          background: rgba(239, 68, 68, 0.08);
        }

        .add-ent-chip {
          border: 1px dashed var(--msc-ui);
          background: transparent;
          color: var(--msc-ui);
          border-radius: 8px;
          padding: 4px 9px;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }

        .inline-ent-select {
          padding: 4px 8px;
          border-radius: 8px;
          border: 1px solid var(--msc-ui);
          background: var(--msc-bg);
          color: var(--msc-text);
          font-size: 0.76rem;
          font-family: inherit;
          max-width: 220px;
        }

        .muted {
          font-size: 0.74rem;
          color: var(--msc-subtext);
        }

        .io-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        @media (max-width: 460px) {
          .io-grid { grid-template-columns: 1fr; }
        }

        .io-box {
          background: var(--msc-bg);
          border: 1px solid var(--msc-divider);
          border-radius: 10px;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .io-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          flex-wrap: wrap;
        }

        .io-lbl {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--msc-subtext);
        }

        .eff-tag {
          font-size: 0.68rem;
          font-weight: 700;
          color: #b45309;
          background: var(--msc-shabbat-soft);
          padding: 1px 6px;
          border-radius: 6px;
        }

        .day-row, .time-row, .hr-row {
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

        .tiny-btn { width: 26px; height: 26px; font-size: 0.95rem; }
        .day-txt { font-size: 0.84rem; font-weight: 700; }
        .step-btn { width: 32px; height: 32px; font-size: 1.05rem; }
        .time-txt { font-size: 1.05rem; font-weight: 800; font-variant-numeric: tabular-nums; }
        .mini-btn { flex: 1; padding: 3px 6px; font-size: 0.68rem; color: var(--msc-subtext); }

        .quick-add-btn {
          align-self: flex-start;
          border: 1px solid var(--msc-ui);
          background: var(--msc-ui-soft);
          color: var(--msc-ui);
          border-radius: 9px;
          padding: 6px 12px;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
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
          <button type="button" class="seg-btn ${this._activeTab === 'weekday' ? 'active' : ''}" data-tab="weekday">
            ${escapeHtml(t(lang, 'tabWeekday'))}
          </button>
          <button type="button" class="seg-btn ${this._activeTab === 'shabbat' ? 'active' : ''}" data-tab="shabbat">
            ${escapeHtml(t(lang, 'tabShabbat'))}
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

        <div class="groups-stack">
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
          this._pickerOpenFor = null;
          this._editingNameFor = null;
          if (this._config) this._saveLocalState(this._config);
          triggerHaptic(this, this._config.haptic, 'selection');
          this._renderStructure();
          this._updateState();
        }
      });
    });

    root.querySelectorAll('[data-edit-name]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._editingNameFor = btn.dataset.editName;
        this._renderStructure();
        this._updateState();
        const inp = this.shadowRoot.querySelector('.inline-name-input');
        if (inp) {
          inp.focus();
          inp.select();
        }
      });
    });

    root.querySelectorAll('.inline-name-input').forEach((inp) => {
      const commitName = () => {
        this._renameGroup(inp.dataset.kind, Number(inp.dataset.idx), inp.value);
      };
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitName();
        } else if (e.key === 'Escape') {
          this._editingNameFor = null;
          this._renderStructure();
          this._updateState();
        }
      });
      inp.addEventListener('blur', commitName);
    });

    root.querySelectorAll('[data-all-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._toggleAllGroups(btn.dataset.allKind);
      });
    });

    root.querySelectorAll('.toggle-sw').forEach((sw) => {
      if (sw.hasAttribute('data-all-kind')) return;
      sw.addEventListener('click', () => {
        this._toggleGroupEnabled(sw.dataset.kind, Number(sw.dataset.idx));
      });
    });

    root.querySelectorAll('[data-del-grp-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._removeGroup(btn.dataset.delGrpKind, Number(btn.dataset.delGrpIdx));
      });
    });

    root.querySelectorAll('.ent-main').forEach((chip) => {
      chip.addEventListener('click', () => {
        this._toggleEntityState(chip.dataset.entity);
      });
    });

    root.querySelectorAll('[data-rem-ent]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this._removeEntityFromGroup(btn.dataset.kind, Number(btn.dataset.idx), btn.dataset.remEnt);
      });
    });

    root.querySelectorAll('[data-open-picker]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._pickerOpenFor = btn.dataset.openPicker;
        this._renderStructure();
        this._updateState();
        const sel = this.shadowRoot.querySelector('.inline-ent-select');
        if (sel) sel.focus();
      });
    });

    root.querySelectorAll('.inline-ent-select').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const val = e.target.value;
        this._pickerOpenFor = null;
        if (val) {
          this._addEntityToGroup(sel.dataset.kind, Number(sel.dataset.idx), val);
        } else {
          this._renderStructure();
          this._updateState();
        }
      });
      sel.addEventListener('blur', () => {
        if (this._pickerOpenFor) {
          this._pickerOpenFor = null;
          this._renderStructure();
          this._updateState();
        }
      });
    });

    root.querySelectorAll('.quick-add-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this._addQuickGroup(btn.dataset.addKind);
      });
    });

    const step = this._config.step_minutes || 5;
    const hStep = (this._config.hour_step || 1) * 60;

    root.querySelectorAll('[data-gaction]').forEach((btn) => {
      const gaction = btn.dataset.gaction;
      const kind = btn.dataset.kind;
      const idx = Number(btn.dataset.idx);
      const field = btn.dataset.field;

      const exec = () => {
        if (gaction === 'day-prev') this._cycleDay(kind, idx, field, -1);
        else if (gaction === 'day-next') this._cycleDay(kind, idx, field, 1);
        else if (gaction === 'min-dec') this._adjustTime(kind, idx, field, -step);
        else if (gaction === 'min-inc') this._adjustTime(kind, idx, field, step);
        else if (gaction === 'hour-dec') this._adjustTime(kind, idx, field, -hStep);
        else if (gaction === 'hour-inc') this._adjustTime(kind, idx, field, hStep);
      };

      if (gaction === 'day-prev' || gaction === 'day-next') {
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
    this._evaluateDueSchedules();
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
      const show = this._activeTab === 'shabbat' && this._config.show_times && (boundaries.inTime || boundaries.outTime);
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
      ...(config?.type ? { type: config.type } : {}),
      name: config?.name || '',
      language: config?.language || 'auto',
      default_tab: config?.default_tab === 'shabbat' ? 'shabbat' : 'weekday',
      issur_melacha_entity: config?.issur_melacha_entity || '',
      shabbat_in_entity: config?.shabbat_in_entity || '',
      shabbat_out_entity: config?.shabbat_out_entity || '',
      chag_in_entity: config?.chag_in_entity || '',
      chag_out_entity: config?.chag_out_entity || '',
      before_in_minutes: Number.isFinite(Number(config?.before_in_minutes))
        ? Number(config.before_in_minutes)
        : Number.isFinite(Number(config?.default_before_in_minutes))
          ? Number(config.default_before_in_minutes)
          : 20,
      after_out_minutes: Number.isFinite(Number(config?.after_out_minutes))
        ? Number(config.after_out_minutes)
        : Number.isFinite(Number(config?.default_after_out_minutes))
          ? Number(config.default_after_out_minutes)
          : 20,
      before_in_offset_entity: config?.before_in_offset_entity || '',
      after_out_offset_entity: config?.after_out_offset_entity || '',
      step_minutes: clamp(Number(config?.step_minutes) || 5, 1, 30),
      hour_step: clamp(Number(config?.hour_step) || 1, 1, 12),
      show_times: config?.show_times !== false && config?.show_shabbat_times !== false,
      lock_on_issur_melacha: Boolean(config?.lock_on_issur_melacha),
      haptic: config?.haptic !== false,
      rtl: config?.rtl !== undefined ? config.rtl : 'auto',
      weekday_groups: Array.isArray(config?.weekday_groups)
        ? config.weekday_groups.map((g, i) => normalizeGroup(g, i, 'weekday'))
        : [],
      shabbat_groups: Array.isArray(config?.shabbat_groups)
        ? config.shabbat_groups.map((g, i) => normalizeGroup(g, i, 'shabbat'))
        : [],
    };
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first && this._config && hass?.states) {
      const jc = detectJewishCalendarEntities(hass);
      let changed = false;
      const next = { ...this._config };
      if (!next.issur_melacha_entity && jc.issur) { next.issur_melacha_entity = jc.issur; changed = true; }
      if (!next.shabbat_in_entity && jc.shabbatIn) { next.shabbat_in_entity = jc.shabbatIn; changed = true; }
      if (!next.shabbat_out_entity && jc.shabbatOut) { next.shabbat_out_entity = jc.shabbatOut; changed = true; }
      if (!next.chag_in_entity && jc.chagIn) { next.chag_in_entity = jc.chagIn; changed = true; }
      if (!next.chag_out_entity && jc.chagOut) { next.chag_out_entity = jc.chagOut; changed = true; }
      if (changed) {
        this._emit(next);
      }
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
    const payload = {
      ...(this._config?.type ? { type: this._config.type } : {}),
      ...next,
    };
    this._config = payload;
    fireEvent(this, 'config-changed', { config: payload });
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

  _multiEntitiesBox(domains, selectedList = [], idx, kind) {
    const controllable = this._allEntitiesByDomains(domains);
    const selectedSet = new Set(selectedList);

    const chips = controllable
      .map((item) => {
        const checked = selectedSet.has(item.id);
        return `
          <label class="multi-item">
            <input type="checkbox" class="multi-check" data-kind="${kind}" data-idx="${idx}" value="${escapeHtml(item.id)}" ${checked ? 'checked' : ''} />
            <span>${escapeHtml(item.name)}</span>
          </label>
        `;
      })
      .join('');

    return `<div class="multi-box">${chips}</div>`;
  }

  _renderGroupEditorList(kind, lang, deviceDomains) {
    const listKey = kind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
    const groups = this._config[listKey] || [];

    return groups
      .map((g, idx) => {
        const onDayOpts = WEEKDAYS.map(
          (w) => `<option value="${w.idx}" ${Number(g.on_day) === w.idx ? 'selected' : ''}>${escapeHtml(w[lang] || w.en)}</option>`
        ).join('');
        const offDayOpts = WEEKDAYS.map(
          (w) => `<option value="${w.idx}" ${Number(g.off_day) === w.idx ? 'selected' : ''}>${escapeHtml(w[lang] || w.en)}</option>`
        ).join('');

        return `
          <div class="box" data-kind="${kind}" data-idx="${idx}" draggable="true">
            <div class="box-head">
              <span class="grip">${ICONS.grip}</span>
              <input type="text" class="g-field" data-kind="${kind}" data-idx="${idx}" data-field="name" value="${escapeHtml(g.name)}" placeholder="${escapeHtml(t(lang, 'edGroupName'))}" />
              <button type="button" class="del-btn" data-del-kind="${kind}" data-del-idx="${idx}">${escapeHtml(t(lang, 'edRemove'))}</button>
            </div>

            <div class="field">
              <label>${escapeHtml(t(lang, 'edEnableEntity'))}</label>
              ${this._selectSingle(['input_boolean', 'switch', 'automation'], g.enable_entity, t(lang, 'edNone'), `class="g-field" data-kind="${kind}" data-idx="${idx}" data-field="enable_entity"`)}
            </div>

            <div class="field">
              <label>${escapeHtml(t(lang, 'edGroupEntities'))}</label>
              ${this._multiEntitiesBox(deviceDomains, g.entities, idx, kind)}
            </div>

            <div class="row-2">
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOnDay'))}</label>
                <select class="g-field" data-kind="${kind}" data-idx="${idx}" data-field="on_day">${onDayOpts}</select>
              </div>
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOnTime'))}</label>
                <input type="time" class="g-field" data-kind="${kind}" data-idx="${idx}" data-field="on_time" value="${escapeHtml(g.on_time)}" />
              </div>
            </div>

            <div class="row-2">
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOffDay'))}</label>
                <select class="g-field" data-kind="${kind}" data-idx="${idx}" data-field="off_day">${offDayOpts}</select>
              </div>
              <div class="field">
                <label>${escapeHtml(t(lang, 'edOffTime'))}</label>
                <input type="time" class="g-field" data-kind="${kind}" data-idx="${idx}" data-field="off_time" value="${escapeHtml(g.off_time)}" />
              </div>
            </div>

            ${
              kind === 'shabbat'
                ? `
                  <label class="chk">
                    <input type="checkbox" class="g-chk" data-kind="${kind}" data-idx="${idx}" data-field="use_before_in_offset" ${g.use_before_in_offset !== false ? 'checked' : ''} />
                    <span>${escapeHtml(t(lang, 'edUseBeforeIn'))}</span>
                  </label>
                  <label class="chk">
                    <input type="checkbox" class="g-chk" data-kind="${kind}" data-idx="${idx}" data-field="use_after_out_offset" ${g.use_after_out_offset !== false ? 'checked' : ''} />
                    <span>${escapeHtml(t(lang, 'edUseAfterOut'))}</span>
                  </label>
                `
                : ''
            }
          </div>
        `;
      })
      .join('');
  }

  _render() {
    if (!this._config) return;
    const lang = this._getLang();
    const isRtl = this._isRtl();

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: inherit; color: var(--primary-text-color, #1f2937); }
        .wrap { display: flex; flex-direction: column; gap: 14px; padding: 4px 0; }
        .sec { border: 1px solid var(--divider-color, rgba(128,128,128,0.25)); border-radius: 12px; padding: 12px; display: flex; flex-direction: column; gap: 10px; }
        .sec-title { font-size: 0.86rem; font-weight: 700; color: var(--primary-color, #0284c7); }
        .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        @media (max-width: 540px) { .row-2 { grid-template-columns: 1fr; } }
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
        .chk input { width: auto; }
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
              <label>${escapeHtml(t(lang, 'edDefaultTab'))}</label>
              <select id="cfg-tab">
                <option value="weekday" ${this._config.default_tab === 'weekday' ? 'selected' : ''}>${escapeHtml(t(lang, 'tabWeekday'))}</option>
                <option value="shabbat" ${this._config.default_tab === 'shabbat' ? 'selected' : ''}>${escapeHtml(t(lang, 'tabShabbat'))}</option>
              </select>
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edIssurEntity'))}</label>
              ${this._selectSingle(['binary_sensor', 'sensor'], this._config.issur_melacha_entity, t(lang, 'edNone'), 'id="cfg-issur"')}
            </div>
          </div>

          <div class="row-2">
            <div class="field">
              <label>${escapeHtml(t(lang, 'edBeforeInMins'))}</label>
              <input type="number" id="cfg-bin" value="${this._config.before_in_minutes}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edAfterOutMins'))}</label>
              <input type="number" id="cfg-aout" value="${this._config.after_out_minutes}" />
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
              <label>${escapeHtml(t(lang, 'edStepMinutes'))}</label>
              <input type="number" id="cfg-step" min="1" max="30" value="${this._config.step_minutes}" />
            </div>
            <div class="field">
              <label>${escapeHtml(t(lang, 'edHourStep'))}</label>
              <input type="number" id="cfg-hstep" min="1" max="12" value="${this._config.hour_step}" />
            </div>
          </div>

          <label class="chk"><input type="checkbox" id="cfg-times" ${this._config.show_times ? 'checked' : ''} /><span>${escapeHtml(t(lang, 'edShowTimes'))}</span></label>
          <label class="chk"><input type="checkbox" id="cfg-lock" ${this._config.lock_on_issur_melacha ? 'checked' : ''} /><span>${escapeHtml(t(lang, 'edLockIssur'))}</span></label>
          <label class="chk"><input type="checkbox" id="cfg-haptic" ${this._config.haptic ? 'checked' : ''} /><span>${escapeHtml(t(lang, 'edHaptic'))}</span></label>
        </div>

        <div class="sec">
          <div class="sec-title">${escapeHtml(t(lang, 'edWeekdayGroups'))}</div>
          ${this._renderGroupEditorList('weekday', lang, CONTROLLABLE_DOMAINS)}
          <button type="button" class="add-btn" id="add-weekday-grp">${escapeHtml(t(lang, 'edAddWeekdayGroup'))}</button>
        </div>

        <div class="sec">
          <div class="sec-title">${escapeHtml(t(lang, 'edShabbatGroups'))}</div>
          ${this._renderGroupEditorList('shabbat', lang, CONTROLLABLE_DOMAINS)}
          <button type="button" class="add-btn" id="add-shabbat-grp">${escapeHtml(t(lang, 'edAddShabbatGroup'))}</button>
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
    bindField('cfg-lang', 'language', (v) => v, false);
    const langSel = root.getElementById('cfg-lang');
    if (langSel) {
      langSel.addEventListener('change', () => {
        setTimeout(() => {
          if (this.isConnected) this._render();
        }, 0);
      });
    }
    bindField('cfg-tab', 'default_tab');
    bindField('cfg-issur', 'issur_melacha_entity');
    bindField('cfg-bin', 'before_in_minutes', Number);
    bindField('cfg-aout', 'after_out_minutes', Number);
    bindField('cfg-bin-ent', 'before_in_offset_entity');
    bindField('cfg-aout-ent', 'after_out_offset_entity');
    bindField('cfg-shin', 'shabbat_in_entity');
    bindField('cfg-shout', 'shabbat_out_entity');
    bindField('cfg-chin', 'chag_in_entity');
    bindField('cfg-chout', 'chag_out_entity');
    bindField('cfg-step', 'step_minutes', (v) => clamp(Number(v) || 5, 1, 30));
    bindField('cfg-hstep', 'hour_step', (v) => clamp(Number(v) || 1, 1, 12));
    bindField('cfg-times', 'show_times', Boolean);
    bindField('cfg-lock', 'lock_on_issur_melacha', Boolean);
    bindField('cfg-haptic', 'haptic', Boolean);

    root.querySelectorAll('.g-field').forEach((el) => {
      const ev = el.tagName === 'SELECT' || el.type === 'time' ? 'change' : 'input';
      el.addEventListener(ev, (e) => {
        const listKey = el.dataset.kind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
        const idx = Number(el.dataset.idx);
        const field = el.dataset.field;
        const nextList = this._config[listKey].map((item, i) => {
          if (i !== idx) return item;
          const val = field === 'on_day' || field === 'off_day' ? Number(e.target.value) : e.target.value;
          return { ...item, [field]: val };
        });
        this._emit({ ...this._config, [listKey]: nextList });
      });
    });

    root.querySelectorAll('.g-chk').forEach((chk) => {
      chk.addEventListener('change', () => {
        const listKey = chk.dataset.kind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
        const idx = Number(chk.dataset.idx);
        const field = chk.dataset.field;
        const nextList = this._config[listKey].map((item, i) =>
          i === idx ? { ...item, [field]: chk.checked } : item
        );
        this._emit({ ...this._config, [listKey]: nextList });
      });
    });

    root.querySelectorAll('.multi-check').forEach((chk) => {
      chk.addEventListener('change', () => {
        const listKey = chk.dataset.kind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
        const idx = Number(chk.dataset.idx);
        const nextList = this._config[listKey].map((item, i) => {
          if (i !== idx) return item;
          const set = new Set(item.entities || []);
          if (chk.checked) set.add(chk.value);
          else set.delete(chk.value);
          return { ...item, entities: Array.from(set) };
        });
        this._emit({ ...this._config, [listKey]: nextList });
      });
    });

    root.querySelectorAll('[data-del-kind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const listKey = btn.dataset.delKind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
        const idx = Number(btn.dataset.delIdx);
        const nextList = this._config[listKey].filter((_, i) => i !== idx);
        this._emit({ ...this._config, [listKey]: nextList });
        this._render();
      });
    });

    root.getElementById('add-weekday-grp')?.addEventListener('click', () => {
      const next = [
        ...this._config.weekday_groups,
        normalizeGroup({}, this._config.weekday_groups.length, 'weekday'),
      ];
      this._emit({ ...this._config, weekday_groups: next });
      this._render();
    });

    root.getElementById('add-shabbat-grp')?.addEventListener('click', () => {
      const next = [
        ...this._config.shabbat_groups,
        normalizeGroup({}, this._config.shabbat_groups.length, 'shabbat'),
      ];
      this._emit({ ...this._config, shabbat_groups: next });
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
        const listKey = targetKind === 'shabbat' ? 'shabbat_groups' : 'weekday_groups';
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
      'Lovelace schedule and Shabbat/Chag timer card with earliest upcoming Shabbat/Chag boundary sync, inline group name editing, bulk & group toggles, and live scheduling.',
    preview: true,
    documentationURL: 'https://github.com/sharonoren1/modern-schedule-card',
  });
}

console.info(
  `%c MODERN-SCHEDULE-CARD %c v${CARD_VERSION} `,
  'color: #ffffff; background: #0284c7; font-weight: 700; padding: 2px 6px; border-radius: 4px 0 0 4px;',
  'color: #0284c7; background: #e0f2fe; font-weight: 700; padding: 2px 6px; border-radius: 0 4px 4px 0;'
);
