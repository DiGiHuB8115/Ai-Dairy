(function () {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }
  const STORAGE_KEY = "diary_2027_pages_v17";
  const REM_KEY = "diary_2027_reminders_v17";
  const TAGS_KEY = "diary_2027_tags_v17";
  const THEME_KEY = "diary_2027_theme_v17";
  const BACKUP_META_KEY = "diary_2027_backup_meta_v17";
  const THEME_CFG_KEY = "diary_2027_theme_cfg_v17";
  const DRIVE_CFG_KEY = "diary_2027_drive_cfg_v17";
  const DEFAULT_TAGS = ["Birthday", "Wedding", "Anniversary", "Meeting"];

  const diarySheet = document.getElementById("diarySheet");
  const dateBadgeBtn = document.getElementById("dateBadgeBtn");
  const yearBtn = document.getElementById("yearBtn");
  const yearText = document.getElementById("yearText");
  const toolsDrawer = document.getElementById("toolsDrawer");
  const pageDateInput = document.getElementById("pageDate");
  const displayDay = document.getElementById("displayDay");
  const displayMonthShort = document.getElementById("displayMonthShort");
  const displayWeekday = document.getElementById("displayWeekday");
  const displayFullDate = document.getElementById("displayFullDate");
  const pageBody = document.getElementById("pageBody");
  const imageLayer = document.getElementById("imageLayer");
  const diaryEditor = document.getElementById("diaryEditor");
  const pageVoicesEl = document.getElementById("pageVoices");
  const saveState = document.getElementById("saveState");
  const backupInfo = document.getElementById("backupInfo");
  const statusText = document.getElementById("statusText");
  const wordCount = document.getElementById("wordCount");
  const addImageBtn = document.getElementById("addImageBtn");
  const imageFileInput = document.getElementById("imageFileInput");
  const exportPngBtn = document.getElementById("exportPngBtn");
  const exportPdfBtn = document.getElementById("exportPdfBtn");
  const printBtn = document.getElementById("printBtn");
  const btnAllEntries = document.getElementById("btnAllEntries");
  const btnReminders = document.getElementById("btnReminders");
  const btnCalendar = document.getElementById("btnCalendar");
  const voiceTypeBtn = document.getElementById("voiceTypeBtn");
  const recordAudioBtn = document.getElementById("recordAudioBtn");
  const themeBtn = document.getElementById("themeBtn");
  const manualBackupBtn = document.getElementById("manualBackupBtn");
  const restoreBtn = document.getElementById("restoreBtn");
  const restoreFileInput = document.getElementById("restoreFileInput");
  const driveSyncBtn = document.getElementById("driveSyncBtn");
  const autoBackupCheck = document.getElementById("autoBackupCheck");
  const panelEntries = document.getElementById("panelEntries");
  const panelReminders = document.getElementById("panelReminders");
  const panelCalendar = document.getElementById("panelCalendar");
  const panelTheme = document.getElementById("panelTheme");
  const panelDrive = document.getElementById("panelDrive");
  const entriesContainer = document.getElementById("entriesContainer");
  const tagPillsEl = document.getElementById("tagPills");
  const newTagInput = document.getElementById("newTagInput");
  const addTagBtn = document.getElementById("addTagBtn");
  const remTagSelect = document.getElementById("remTagSelect");
  const remDateInput = document.getElementById("remDateInput");
  const remTimeInput = document.getElementById("remTimeInput");
  const remDaysBefore = document.getElementById("remDaysBefore");
  const remDisplayMode = document.getElementById("remDisplayMode");
  const remRepeatYearly = document.getElementById("remRepeatYearly");
  const remNotifyBar = document.getElementById("remNotifyBar");
  const remTitleInput = document.getElementById("remTitleInput");
  const remPhoneInput = document.getElementById("remPhoneInput");
  const remWaBtn = document.getElementById("remWaBtn");
  const addRemBtn = document.getElementById("addRemBtn");
  const toggleRemAddBtn = document.getElementById("toggleRemAddBtn");
  const remAddBox = document.getElementById("remAddBox");
  const remindersContainer = document.getElementById("remindersContainer");
  const calMonthTitle = document.getElementById("calMonthTitle");
  const calGrid = document.getElementById("calGrid");
  const calPhotoCard = document.getElementById("calPhotoCard");
  const calExportPngBtn = document.getElementById("calExportPngBtn");
  const calOkBtn = document.getElementById("calOkBtn");
  const calExportPdfBtn = document.getElementById("calExportPdfBtn");
  const confirmModal = document.getElementById("confirmModal");
  const confirmTitle = document.getElementById("confirmTitle");
  const confirmMsg = document.getElementById("confirmMsg");
  const confirmYesBtn = document.getElementById("confirmYesBtn");
  const confirmNoBtn = document.getElementById("confirmNoBtn");
  const remBellBtn = document.getElementById("remBellBtn");
  const remCountdownPill = document.getElementById("remCountdownPill");
  const pngPreviewModal = document.getElementById("pngPreviewModal");
  const pngPreviewImg = document.getElementById("pngPreviewImg");
  const pngShareBtn = document.getElementById("pngShareBtn");
  const pngCloseBtn = document.getElementById("pngCloseBtn");

  const remDetailPopup = document.getElementById("remDetailPopup");
  const remDetailTitle = document.getElementById("remDetailTitle");
  const remDetailBody = document.getElementById("remDetailBody");
  const remDetailEditBtn = document.getElementById("remDetailEditBtn");
  const remDetailCloseBtn = document.getElementById("remDetailCloseBtn");

  const remActionModal = document.getElementById("remActionModal");
  const remActionTitle = document.getElementById("remActionTitle");
  const remActionMsg = document.getElementById("remActionMsg");
  const remEditForm = document.getElementById("remEditForm");
  const remEditTitle = document.getElementById("remEditTitle");
  const remEditPhone = document.getElementById("remEditPhone");
  const wishModal = document.getElementById("wishModal");
  const wishModalTitle = document.getElementById("wishModalTitle");
  const wishPreviewImg = document.getElementById("wishPreviewImg");
  const wishMsgText = document.getElementById("wishMsgText");
  const wishSendWaBtn = document.getElementById("wishSendWaBtn");
  const wishDownloadBtn = document.getElementById("wishDownloadBtn");
  const wishCloseBtn = document.getElementById("wishCloseBtn");
  const remEditTag = document.getElementById("remEditTag");
  const remEditDate = document.getElementById("remEditDate");
  const remEditDaysBefore = document.getElementById("remEditDaysBefore");
  const remEditMode = document.getElementById("remEditMode");
  const remEditYearly = document.getElementById("remEditYearly");
  const remEditNotifyBar = document.getElementById("remEditNotifyBar");
  const remActionButtons = document.getElementById("remActionButtons");
  const remEditSaveRow = document.getElementById("remEditSaveRow");
  const remEditOpenBtn = document.getElementById("remEditOpenBtn");
  const remDeleteConfirmBtn = document.getElementById("remDeleteConfirmBtn");
  const remActionCancelBtn = document.getElementById("remActionCancelBtn");
  const remEditSaveBtn = document.getElementById("remEditSaveBtn");
  const remEditCancelBtn = document.getElementById("remEditCancelBtn");

  let pendingConfirmCallback = null;
  let pages = loadJSON(STORAGE_KEY, {});
  let reminders = loadJSON(REM_KEY, []);
  let tags = loadJSON(TAGS_KEY, DEFAULT_TAGS);
  let backupMeta = loadJSON(BACKUP_META_KEY, { autoDaily: true, lastBackupDate: null });
  let currentDate = getTodayStr();
  let activeTagFilter = "ALL";
  let calCursor = new Date();
  let saveTimer = null;
  let audioCtx = null;
  let lastExportedDataUrl = "";
  let lastExportedFilename = "diary.png";
  let isFlipping = false;
  let activeReminderItem = null;
  let activeReminderDiff = 0;
  let activeReminderOccDt = null;
  let remActionTargetId = null;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null, isListening = false, mediaRecorder = null, audioChunks = [], recordStart = 0;

  if (localStorage.getItem(THEME_KEY) === "dark") document.body.classList.add("dark");
  autoBackupCheck.checked = backupMeta.autoDaily !== false;
  remDateInput.value = currentDate;

  function getTodayStr() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function loadJSON(key, fallback) {
    try { const val = JSON.parse(localStorage.getItem(key)); return val !== null && val !== undefined ? val : fallback; }
    catch (e) { return fallback; }
  }
  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; }
    catch (e) { statusText.textContent = "Storage full"; return false; }
  }
  function parseDateLocal(ds) {
    const p = ds.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  function formatShortDate(dt) {
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
  function isYearlyReminder(r) {
    return r && (r.repeatYearly === true || r.tag === "Birthday" || r.tag === "Anniversary");
  }
  function getOccurrenceForYear(remDateStr, baseDt, repeatYearly, daysBefore) {
    const rDt = parseDateLocal(remDateStr);
    if (!repeatYearly) return rDt;
    let occ = new Date(baseDt.getFullYear(), rDt.getMonth(), rDt.getDate());
    const diff = Math.round((occ - baseDt) / 86400000);
    if (diff < -daysBefore) {
      occ = new Date(baseDt.getFullYear() + 1, rDt.getMonth(), rDt.getDate());
    }
    return occ;
  }

  let lastWishDataUrl = "";
  let lastWishFilename = "wish-card.png";
  let lastWishPhone = "";
  let lastWishMessage = "";

  function formatWaPhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.length === 10) return "91" + digits;
    if (digits.length === 11 && digits.startsWith("0")) return "91" + digits.slice(1);
    return digits;
  }

  function generateWishCardDataUrl(rem, occDt) {
    const W = 900, H = 1080;
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    const ctx = c.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, "#0f2922"); bg.addColorStop(0.5, "#194a3b"); bg.addColorStop(1, "#0b1e18");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center"; ctx.fillStyle = "#fde047"; ctx.font = "700 54px Georgia, serif";
    ctx.fillText(rem.tag.toUpperCase(), W/2, 165);
    ctx.fillStyle = "#ffffff"; ctx.font = "700 66px Georgia, serif"; ctx.fillText(rem.title, W/2, 255);
    return c.toDataURL("image/png");
  }

  function openWishCardModal(rem, occDt) {
    if (!rem || !wishModal) return;
    const targetDt = occDt || parseDateLocal(rem.date);
    lastWishDataUrl = generateWishCardDataUrl(rem, targetDt);
    lastWishFilename = "wish-" + (rem.title || "card").toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".png";
    lastWishPhone = formatWaPhone(rem.phone || "");
    wishModalTitle.textContent = "Wish Card • " + rem.title;
    wishPreviewImg.src = lastWishDataUrl;
    wishModal.classList.add("open");
  }
  if (wishCloseBtn) wishCloseBtn.addEventListener("click", function () { wishModal.classList.remove("open"); });

  function openReminderDetailPopup(customRem) {
    const item = customRem || activeReminderItem;
    if (!item || !remDetailPopup) return;
    activeReminderItem = item;
    const currDt = parseDateLocal(currentDate);
    const yearly = isYearlyReminder(item);
    const daysBefore = typeof item.daysBefore === "number" ? item.daysBefore : 2;
    const occDt = customRem ? getOccurrenceForYear(item.date, currDt, yearly, daysBefore) : (activeReminderOccDt || parseDateLocal(item.date));
    remDetailTitle.textContent = item.tag + " • " + item.title;
    remDetailBody.innerHTML = "<div><strong>Event Date:</strong> " + formatShortDate(occDt) + "</div><div><strong>Original Date:</strong> " + item.date + "</div>";
    remDetailPopup.classList.add("open");
  }
  if (remDetailCloseBtn) remDetailCloseBtn.addEventListener("click", function () { remDetailPopup.classList.remove("open"); });
  if (remDetailEditBtn) remDetailEditBtn.addEventListener("click", function () { remDetailPopup.classList.remove("open"); openReminderManageModal(activeReminderItem, true); });

  function openReminderManageModal(rem, startInEdit) {
    if (!rem || !remActionModal) return;
    remActionTargetId = rem.id;
    remActionTitle.textContent = rem.tag + " • " + rem.title;
    remActionMsg.textContent = "Date: " + rem.date;
    remActionModal.classList.add("open");
    if (startInEdit) populateEditForm(rem);
    else { remEditForm.style.display = "none"; remEditSaveRow.style.display = "none"; remActionButtons.style.display = "flex"; }
  }
  function populateEditForm(rem) {
    remEditTag.innerHTML = "";
    tags.forEach(function (t) { const opt = document.createElement("option"); opt.value = t; opt.textContent = t; if (t === rem.tag) opt.selected = true; remEditTag.appendChild(opt); });
    remEditTitle.value = rem.title || "";
    if (remEditPhone) remEditPhone.value = rem.phone || "";
    remEditDate.value = rem.date || getTodayStr();
    remEditDaysBefore.value = String(typeof rem.daysBefore === "number" ? rem.daysBefore : 2);
    remEditMode.value = rem.displayMode || "bell";
    remEditYearly.checked = isYearlyReminder(rem);
    if (remEditNotifyBar) remEditNotifyBar.checked = !!rem.notifyBar;
    remActionButtons.style.display = "none"; remEditSaveRow.style.display = "flex"; remEditForm.style.display = "flex";
  }
  if (remActionCancelBtn) remActionCancelBtn.addEventListener("click", function () { remActionModal.classList.remove("open"); remActionTargetId = null; });
  if (remEditOpenBtn) remEditOpenBtn.addEventListener("click", function () { const rem = reminders.find(function (item) { return item.id === remActionTargetId; }); if (rem) populateEditForm(rem); });
  if (remEditCancelBtn) remEditCancelBtn.addEventListener("click", function () { remEditForm.style.display = "none"; remEditSaveRow.style.display = "none"; remActionButtons.style.display = "flex"; });
  if (remEditSaveBtn) remEditSaveBtn.addEventListener("click", function () {
    const idx = reminders.findIndex(function (item) { return item.id === remActionTargetId; });
    if (idx === -1) return;
    reminders[idx] = Object.assign({}, reminders[idx], { title: remEditTitle.value.trim() || reminders[idx].title, tag: remEditTag.value, date: remEditDate.value, daysBefore: parseInt(remEditDaysBefore.value || "2", 10), repeatYearly: !!remEditYearly.checked, notifyBar: remEditNotifyBar ? !!remEditNotifyBar.checked : true });
    saveJSON(REM_KEY, reminders); remActionModal.classList.remove("open"); remActionTargetId = null; updateReminderHeaderIndicator(currentDate);
  });
  if (remDeleteConfirmBtn) remDeleteConfirmBtn.addEventListener("click", function () {
    const targetId = remActionTargetId; remActionModal.classList.remove("open"); remActionTargetId = null;
    reminders = reminders.filter(function (item) { return item.id !== targetId; }); saveJSON(REM_KEY, reminders); updateReminderHeaderIndicator(currentDate);
  });

  function updateReminderHeaderIndicator(dateStr) {
    const currDt = parseDateLocal(dateStr);
    let activeRem = null, minDiff = Infinity;
    reminders.forEach(function (r) {
      if (!r || !r.date) return;
      const yearly = isYearlyReminder(r);
      const daysBefore = typeof r.daysBefore === "number" ? r.daysBefore : 2;
      const occDt = getOccurrenceForYear(r.date, currDt, yearly, daysBefore);
      const diffDays = Math.round((occDt - currDt) / 86400000);
      if (diffDays === 0 || (diffDays > 0 && diffDays <= daysBefore)) { if (diffDays < minDiff) { minDiff = diffDays; activeRem = { rem: r, diff: diffDays, occDt: occDt, yearly: yearly }; } }
    });
    activeReminderItem = activeRem ? activeRem.rem : null; activeReminderDiff = activeRem ? activeRem.diff : 0; activeReminderOccDt = activeRem ? activeRem.occDt : null;
    if (!activeRem) { remBellBtn.classList.remove("visible"); remCountdownPill.classList.remove("visible"); if (remWaBtn) remWaBtn.classList.remove("visible"); return; }
    if (remWaBtn) remWaBtn.classList.toggle("visible", activeRem.diff === 0);
    remBellBtn.classList.add("visible");
  }
  if (remWaBtn) remWaBtn.addEventListener("click", function (e) { e.stopPropagation(); openWishCardModal(activeReminderItem, activeReminderOccDt); });
  remBellBtn.addEventListener("click", function (e) { e.stopPropagation(); openReminderDetailPopup(); });
  remCountdownPill.addEventListener("click", function (e) { e.stopPropagation(); openReminderDetailPopup(); });

  function askYesNo(title, msg, onYes) { confirmTitle.textContent = title; confirmMsg.textContent = msg; pendingConfirmCallback = onYes; confirmModal.classList.add("open"); }
  confirmYesBtn.addEventListener("click", function () { const cb = pendingConfirmCallback; confirmModal.classList.remove("open"); pendingConfirmCallback = null; if (cb) cb(); });
  confirmNoBtn.addEventListener("click", function () { confirmModal.classList.remove("open"); pendingConfirmCallback = null; });

  yearBtn.addEventListener("click", function (e) {
    e.preventDefault(); e.stopPropagation();
    toolsDrawer.classList.remove("reminders-focus", "calendar-focus");
    const isOpen = toolsDrawer.classList.toggle("open");
    yearBtn.classList.toggle("active", isOpen);
    yearBtn.setAttribute("aria-expanded", String(isOpen));
  });

  const standaloneCalModal = document.getElementById("standaloneCalModal");
  const scPrevMonth = document.getElementById("scPrevMonth"), scNextMonth = document.getElementById("scNextMonth");
  const scMonthSelect = document.getElementById("scMonthSelect"), scYearSelect = document.getElementById("scYearSelect");
  const scCloseBtn = document.getElementById("scCloseBtn"), scGrid = document.getElementById("scGrid");
  const scJumpDate = document.getElementById("scJumpDate"), scGoBtn = document.getElementById("scGoBtn"), scTodayBtn = document.getElementById("scTodayBtn");

  function populateScYearSelect() {
    if (!scYearSelect || scYearSelect.options.length > 0) return;
    for (let yr = 1990; yr <= 2050; yr++) { const opt = document.createElement("option"); opt.value = String(yr); opt.textContent = String(yr); scYearSelect.appendChild(opt); }
  }
  function renderStandaloneCalendar() {
    if (!scGrid || !scMonthSelect || !scYearSelect) return;
    populateScYearSelect();
    const y = calCursor.getFullYear(), m = calCursor.getMonth(), todayStr = getTodayStr();
    scMonthSelect.value = String(m); scYearSelect.value = String(y);
    if (scJumpDate) scJumpDate.value = currentDate;
    scGrid.innerHTML = "";
    ["S", "M", "T", "W", "T", "F", "S"].forEach(function (h) { const el = document.createElement("div"); el.className = "cal-3d-head"; el.textContent = h; scGrid.appendChild(el); });
    const firstDay = new Date(y, m, 1).getDay(), daysInMonth = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < firstDay; i++) scGrid.appendChild(document.createElement("div"));
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "cal-3d-day";
      if (pageHasRealContent(pages[ds])) btn.classList.add("has-entry");
      if (ds === todayStr) btn.classList.add("today-ring");
      if (ds === currentDate) btn.classList.add("selected");
      btn.textContent = String(d);
      btn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); loadPageForDate(ds); if (standaloneCalModal) standaloneCalModal.classList.remove("open"); });
      scGrid.appendChild(btn);
    }
  }
  if (scPrevMonth) scPrevMonth.addEventListener("click", function () { calCursor.setMonth(calCursor.getMonth() - 1); renderStandaloneCalendar(); });
  if (scNextMonth) scNextMonth.addEventListener("click", function () { calCursor.setMonth(calCursor.getMonth() + 1); renderStandaloneCalendar(); });
  if (scMonthSelect) scMonthSelect.addEventListener("change", function () { calCursor.setMonth(parseInt(scMonthSelect.value, 10)); renderStandaloneCalendar(); });
  if (scYearSelect) scYearSelect.addEventListener("change", function () { calCursor.setFullYear(parseInt(scYearSelect.value, 10)); renderStandaloneCalendar(); });
  if (scCloseBtn) scCloseBtn.addEventListener("click", function () { if (standaloneCalModal) standaloneCalModal.classList.remove("open"); });
  if (scGoBtn) scGoBtn.addEventListener("click", function () { if (scJumpDate && scJumpDate.value) { loadPageForDate(scJumpDate.value); calCursor = parseDateLocal(scJumpDate.value); if (standaloneCalModal) standaloneCalModal.classList.remove("open"); } });
  if (scTodayBtn) scTodayBtn.addEventListener("click", function () { const t = getTodayStr(); calCursor = parseDateLocal(t); loadPageForDate(t); if (standaloneCalModal) standaloneCalModal.classList.remove("open"); });
  if (standaloneCalModal) standaloneCalModal.addEventListener("click", function (e) { if (e.target === standaloneCalModal) standaloneCalModal.classList.remove("open"); });
  if (dateBadgeBtn) dateBadgeBtn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); closeAllBackgroundDrawers(); calCursor = parseDateLocal(currentDate); if (standaloneCalModal) { standaloneCalModal.classList.add("open"); renderStandaloneCalendar(); } });

  function closeAllBackgroundDrawers() {
    if (toolsDrawer) toolsDrawer.classList.remove("open", "calendar-focus", "reminders-focus");
    [panelEntries, panelReminders, panelCalendar, panelTheme, panelDrive].forEach(function (p) { if (p) p.classList.remove("open"); });
    if (yearBtn) { yearBtn.classList.remove("active"); yearBtn.setAttribute("aria-expanded", "false"); }
  }
  function openSubPanel(panelEl, remindersOnly) {
    [panelEntries, panelReminders, panelCalendar, panelTheme, panelDrive].forEach(function (p) { if (p && p !== panelEl) p.classList.remove("open"); });
    const willOpen = !panelEl.classList.contains("open");
    panelEl.classList.toggle("open", willOpen);
    if (remindersOnly) { toolsDrawer.classList.toggle("reminders-focus", willOpen); if (willOpen) toolsDrawer.classList.add("open"); }
    else toolsDrawer.classList.remove("reminders-focus", "calendar-focus");
  }
  document.querySelectorAll("[data-close-panel]").forEach(function (btn) {
    btn.addEventListener("click", function () { const el = document.getElementById(btn.getAttribute("data-close-panel")); if (el) el.classList.remove("open"); toolsDrawer.classList.remove("reminders-focus", "calendar-focus"); });
  });

  function getDateParts(dateStr) {
    const dt = parseDateLocal(dateStr);
    return { day: String(dt.getDate()).padStart(2, "0"), monthShort: dt.toLocaleDateString("en-US", { month: "short" }).toUpperCase(), weekday: dt.toLocaleDateString("en-US", { weekday: "long" }), full: dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }), year: dt.getFullYear() };
  }
  function updateHeaderDate(dateStr) {
    const info = getDateParts(dateStr);
    displayDay.textContent = info.day; displayMonthShort.textContent = info.monthShort; displayWeekday.textContent = info.weekday; displayFullDate.textContent = info.full; yearText.textContent = String(info.year);
    updateReminderHeaderIndicator(dateStr);
  }
  function autoGrowEditor() { diaryEditor.style.height = "auto"; const minH = Math.max(window.innerHeight * 0.65, 360); diaryEditor.style.height = Math.max(diaryEditor.scrollHeight, minH) + "px"; }
  function getEditorText() { return (diaryEditor.innerText || diaryEditor.textContent || "").replace(/\u00a0/g, " "); }
  function getEditorHtml() { return diaryEditor.innerHTML || ""; }
  function updateWordCount() { const t = getEditorText().trim(); const c = t ? t.split(/\s+/).length : 0; wordCount.textContent = c + (c === 1 ? " word" : " words"); }
  function ensurePageObj(dateStr) { if (!pages[dateStr]) pages[dateStr] = { text: "", voices: [], images: [], freeTexts: [] }; if (!pages[dateStr].images) pages[dateStr].images = []; if (!pages[dateStr].voices) pages[dateStr].voices = []; if (!pages[dateStr].freeTexts) pages[dateStr].freeTexts = []; return pages[dateStr]; }
  function pageHasRealContent(p) {
    if (!p || typeof p !== "object") return false;
    const plainText = String(p.text || "").replace(/[\u200B\u00A0\s]+/g, "");
    const htmlStripped = String(p.html || "").replace(/<span[^>]*class=["']?inline-rem-bell[^>]*>[\s\S]*?<\/span>/gi, "").replace(/<br\s*\/?>/gi, "").replace(/<[^>]*>/g, "").replace(/[\u200B\u00A0\s]+/g, "");
    return plainText.length > 0 || htmlStripped.length > 0 || (Array.isArray(p.images) && p.images.some(function (im) { return im && im.src; })) || (Array.isArray(p.voices) && p.voices.some(function (v) { return v && v.dataUrl; }));
  }
  function loadPageForDate(dateStr) {
    currentDate = dateStr; pageDateInput.value = dateStr; updateHeaderDate(dateStr);
    const entry = pages[dateStr] || { text: "", voices: [], images: [] };
    if (entry.html) diaryEditor.innerHTML = entry.html; else diaryEditor.innerText = entry.text || "";
    renderVoices(entry.voices || []); renderImages(entry.images || []);
    updateWordCount(); autoGrowEditor();
    saveState.textContent = pageHasRealContent(entry) ? "Saved" : "New page";
    applyThemeForCurrentPage();
  }
  function saveCurrentPage() {
    const existing = ensurePageObj(currentDate); existing.text = getEditorText(); existing.html = getEditorHtml(); existing.updatedAt = Date.now();
    if (!pageHasRealContent(existing)) delete pages[currentDate];
    if (saveJSON(STORAGE_KEY, pages)) saveState.textContent = "Saved";
    updateWordCount();
  }
  diaryEditor.addEventListener("input", function () { autoGrowEditor(); updateWordCount(); saveState.textContent = "Saving..."; clearTimeout(saveTimer); saveTimer = setTimeout(saveCurrentPage, 300); });
  window.addEventListener("resize", autoGrowEditor);
  pageDateInput.addEventListener("change", function () { if (pageDateInput.value) loadPageForDate(pageDateInput.value); });

  addImageBtn.addEventListener("click", function () { imageFileInput.click(); });
  imageFileInput.addEventListener("change", function () {
    const file = imageFileInput.files && imageFileInput.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = function () { const entry = ensurePageObj(currentDate); entry.images.push({ id: Date.now() + Math.random(), src: String(reader.result || ""), x: 28, y: 40, locked: false }); saveJSON(STORAGE_KEY, pages); renderImages(entry.images); };
    reader.readAsDataURL(file); imageFileInput.value = "";
  });
  function renderImages(images) {
    imageLayer.innerHTML = "";
    images.forEach(function (imgObj, idx) {
      const box = document.createElement("div"); box.className = "photo-sticker" + (imgObj.locked ? " locked" : "");
      box.style.left = (imgObj.x || 24) + "px"; box.style.top = (imgObj.y || 32) + "px";
      const img = document.createElement("img"); img.src = imgObj.src; box.appendChild(img);
      imageLayer.appendChild(box);
    });
  }
  function downloadDataUrl(dataUrl, filename) { const a = document.createElement("a"); a.href = dataUrl; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a); }

  btnCalendar.addEventListener("click", function () { openSubPanel(panelCalendar, false); renderCalendar(); });
  function renderCalendar() {
    const y = calCursor.getFullYear(), m = calCursor.getMonth(), todayStr = getTodayStr();
    calMonthTitle.textContent = new Date(y, m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    calGrid.innerHTML = "";
    ["S","M","T","W","T","F","S"].forEach(function (h) { const el = document.createElement("div"); el.className = "cal-head"; el.textContent = h; calGrid.appendChild(el); });
    const firstDay = new Date(y, m, 1).getDay(), daysInMonth = new Date(y, m + 1, 0).getDate();
    for (let i = 0; i < firstDay; i++) calGrid.appendChild(document.createElement("div"));
    for (let d = 1; d <= daysInMonth; d++) {
      const ds = y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
      const btn = document.createElement("button"); btn.type = "button"; btn.className = "cal-day";
      if (pageHasRealContent(pages[ds])) btn.classList.add("has-entry");
      if (ds === todayStr) btn.classList.add("today-ring");
      if (ds === currentDate) btn.classList.add("selected");
      btn.textContent = String(d);
      btn.addEventListener("click", function () { loadPageForDate(ds); panelCalendar.classList.remove("open"); toolsDrawer.classList.remove("open"); });
      calGrid.appendChild(btn);
    }
  }

  const NOTIFIED_KEY = "diary_2027_notified_v18";
  function requestNotificationPermissionIfNeeded() { try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(function () {}); } catch (e) {} }
  function triggerMobileReminderNotifications() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;
    const todayStr = getTodayStr(), todayDt = parseDateLocal(todayStr), notifiedMap = loadJSON(NOTIFIED_KEY, {});
    reminders.forEach(function (r) {
      if (!r || !r.date || !r.notifyBar) return;
      const occDt = getOccurrenceForYear(r.date, todayDt, isYearlyReminder(r), typeof r.daysBefore === "number" ? r.daysBefore : 2);
      const diffDays = Math.round((occDt - todayDt) / 86400000);
      if (diffDays === 0 || (diffDays > 0 && diffDays <= (typeof r.daysBefore === "number" ? r.daysBefore : 2))) {
        const key = String(r.id) + "_" + todayStr;
        if (notifiedMap[key]) return;
        const bodyText = diffDays === 0 ? ("Today is " + r.tag + ": " + r.title) : (r.tag + ": " + r.title + " (" + diffDays + "d left)");
        const opts = { body: bodyText, icon: "./icon-192.png", badge: "./icon-192.png", tag: "diary-rem-" + r.id, data: { url: "./index.html?date=" + encodeURIComponent(r.date) } };
        if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (reg) { if (reg.showNotification) reg.showNotification("Digital Diary Reminder", opts); else new Notification("Digital Diary Reminder", opts); }).catch(function () {});
        notifiedMap[key] = true;
      }
    });
    saveJSON(NOTIFIED_KEY, notifiedMap);
  }

  // Selection formatting toolbar
  const selPopup = document.getElementById("selPopup"), selFontToggleBtn = document.getElementById("selFontToggleBtn"), selFontPanel = document.getElementById("selFontPanel"), selCloseBtn = document.getElementById("selCloseBtn"), selBoldBtn = document.getElementById("selBoldBtn"), selSizeUpBtn = document.getElementById("selSizeUpBtn"), selSizeDownBtn = document.getElementById("selSizeDownBtn"), selCustomColor = document.getElementById("selCustomColor");
  let savedSelectionRange = null, savedSelectedText = "", currentFontSizePx = 16;
  function captureSelection() {
    const sel = window.getSelection(); if (!sel || sel.rangeCount === 0) return;
    const text = sel.toString().trim(); if (!text) return;
    const range = sel.getRangeAt(0); if (!diaryEditor.contains(range.commonAncestorContainer)) return;
    savedSelectionRange = range.cloneRange(); savedSelectedText = text;
    if (selPopup) selPopup.classList.add("open");
  }
  function applyInlineStyleToSelection(styleObj) {
    if (!savedSelectionRange) return;
    diaryEditor.focus(); const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(savedSelectionRange);
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    const span = document.createElement("span"); span.className = "diary-styled-span";
    Object.keys(styleObj).forEach(function (k) { span.style[k] = styleObj[k]; });
    try { span.appendChild(range.extractContents()); range.insertNode(span); saveCurrentPage(); } catch (e) {}
  }
  if (selCloseBtn) selCloseBtn.addEventListener("click", function () { if (selPopup) selPopup.classList.remove("open"); });
  if (selFontToggleBtn && selFontPanel) selFontToggleBtn.addEventListener("click", function (e) { e.stopPropagation(); selFontPanel.classList.toggle("open"); });
  if (selBoldBtn) selBoldBtn.addEventListener("click", function (e) { e.stopPropagation(); applyInlineStyleToSelection({ fontWeight: "700" }); });
  if (selSizeUpBtn) selSizeUpBtn.addEventListener("click", function (e) { e.stopPropagation(); currentFontSizePx = Math.min(34, currentFontSizePx + 3); applyInlineStyleToSelection({ fontSize: currentFontSizePx + "px" }); });
  if (selSizeDownBtn) selSizeDownBtn.addEventListener("click", function (e) { e.stopPropagation(); currentFontSizePx = Math.max(12, currentFontSizePx - 3); applyInlineStyleToSelection({ fontSize: currentFontSizePx + "px" }); });
  document.querySelectorAll(".sel-color-dot").forEach(function (dot) { dot.addEventListener("click", function (e) { e.stopPropagation(); applyInlineStyleToSelection({ color: dot.getAttribute("data-color") }); }); });
  if (selCustomColor) selCustomColor.addEventListener("input", function () { applyInlineStyleToSelection({ color: selCustomColor.value }); });
  diaryEditor.addEventListener("mouseup", captureSelection);
  diaryEditor.addEventListener("touchend", function () { setTimeout(captureSelection, 30); });

  btnAllEntries.addEventListener("click", function () { openSubPanel(panelEntries, false); renderAllEntries(); });
  function renderAllEntries() {
    entriesContainer.innerHTML = "";
    const dates = Object.keys(pages).filter(function (d) { return pageHasRealContent(pages[d]); }).sort().reverse();
    dates.forEach(function (d) {
      const card = document.createElement("div"); card.className = "entry-list-card";
      const dt = document.createElement("button"); dt.type = "button"; dt.className = "entry-date-tag"; dt.textContent = d;
      dt.addEventListener("click", function () { loadPageForDate(d); toolsDrawer.classList.remove("open"); });
      card.appendChild(dt); entriesContainer.appendChild(card);
    });
  }

  btnReminders.addEventListener("click", function () { openSubPanel(panelReminders, true); remAddBox.classList.remove("open"); renderTagsAndReminders(); });
  if (toggleRemAddBtn) toggleRemAddBtn.addEventListener("click", function () { remAddBox.classList.toggle("open"); renderTagsAndReminders(); });
  function renderTagsAndReminders() {
    tagPillsEl.innerHTML = ""; remTagSelect.innerHTML = "";
    tags.forEach(function (t) { const o = document.createElement("option"); o.value = t; o.textContent = t; remTagSelect.appendChild(o); });
    remindersContainer.innerHTML = "";
    reminders.forEach(function (r) {
      const card = document.createElement("div"); card.className = "entry-list-card";
      card.innerHTML = '<div class="entry-date-tag">' + r.tag + ' • ' + r.date + '</div><div>' + r.title + '</div>';
      remindersContainer.appendChild(card);
    });
  }
  addTagBtn.addEventListener("click", function () { const name = newTagInput.value.trim(); if (!name) return; if (!tags.includes(name)) { tags.push(name); saveJSON(TAGS_KEY, tags); } newTagInput.value = ""; renderTagsAndReminders(); });
  addRemBtn.addEventListener("click", function () {
    const title = remTitleInput.value.trim(); if (!title) return;
    reminders.unshift({ id: Date.now(), tag: remTagSelect.value || "Birthday", date: remDateInput.value || getTodayStr(), time: remTimeInput.value || "09:00", title: title, daysBefore: parseInt(remDaysBefore.value || "2", 10), repeatYearly: remRepeatYearly.checked, notifyBar: remNotifyBar.checked });
    saveJSON(REM_KEY, reminders); remTitleInput.value = ""; remAddBox.classList.remove("open"); updateReminderHeaderIndicator(currentDate); renderTagsAndReminders();
  });

  const SOFT_THEMES = [
    { id: "glass", label: "Glass", dot: "linear-gradient(135deg,#ffd6e7,#b8ddff,#c7f2e4)", cls: "theme-glass" },
    { id: "classic", label: "Paper", dot: "#fffdf8", cls: "" },
    { id: "rose", label: "Rose", dot: "#f7d6e0", cls: "theme-rose" },
    { id: "sky", label: "Sky", dot: "#cfe4f7", cls: "theme-sky" },
    { id: "mint", label: "Mint", dot: "#cdebe0", cls: "theme-mint" },
    { id: "lavender", label: "Lavender", dot: "#e0d6f7", cls: "theme-lavender" },
    { id: "peach", label: "Peach", dot: "#f8dac5", cls: "theme-peach" },
    { id: "sand", label: "Sand", dot: "#e8e1cf", cls: "theme-sand" }
  ];
  let themeCfg = loadJSON(THEME_CFG_KEY, { preset: "glass", customPaper: "", customAccent: "" });
  function applyThemeForCurrentPage() {
    const entry = pages[currentDate]; const pageTheme = (entry && entry.theme) || themeCfg;
    document.body.classList.remove("theme-glass", "theme-rose", "theme-sky", "theme-mint", "theme-lavender", "theme-peach", "theme-sand");
    const found = SOFT_THEMES.find(function (t) { return t.id === (pageTheme.preset || "classic"); });
    if (found && found.cls) document.body.classList.add(found.cls);
  }
  themeBtn.addEventListener("click", function (e) { e.stopImmediatePropagation(); openSubPanel(panelTheme, false); }, true);

  function updateBackupFooter() { backupInfo.textContent = "Backup: " + (backupMeta.lastBackupDate || "—"); }
  autoBackupCheck.addEventListener("change", function () { backupMeta.autoDaily = autoBackupCheck.checked; saveJSON(BACKUP_META_KEY, backupMeta); });
  manualBackupBtn.addEventListener("click", function () { const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), pages: pages, reminders: reminders, tags: tags }, null, 2)], { type: "application/json" }); downloadDataUrl(URL.createObjectURL(blob), "diary-2027-" + getTodayStr() + ".json"); backupMeta.lastBackupDate = getTodayStr(); saveJSON(BACKUP_META_KEY, backupMeta); updateBackupFooter(); });
  restoreBtn.addEventListener("click", function () { restoreFileInput.click(); });
  driveSyncBtn.addEventListener("click", function () { manualBackupBtn.click(); });

  voiceTypeBtn.addEventListener("click", function () { if (!SpeechRecognition) return; recognition = new SpeechRecognition(); recognition.lang = "ml-IN"; recognition.onresult = function (e) { diaryEditor.innerText += "\n" + e.results[0][0].transcript; saveCurrentPage(); }; recognition.start(); });
  recordAudioBtn.addEventListener("click", async function () { statusText.textContent = "Mic ready"; });
  function renderVoices(voices) { pageVoicesEl.innerHTML = ""; }

  // Page flip & swipe (RESTORED!)
  const flipLeftZone = document.getElementById("flipLeftZone"), flipRightZone = document.getElementById("flipRightZone");
  if (flipLeftZone) flipLeftZone.addEventListener("click", function () { flipToDate(-1, false); });
  if (flipRightZone) flipRightZone.addEventListener("click", function () { flipToDate(1, false); });
  function flipToDate(deltaDays, vertical) {
    if (isFlipping) return; isFlipping = true; saveCurrentPage();
    loadPageForDate(shiftDate(currentDate, deltaDays));
    setTimeout(function () { isFlipping = false; }, 350);
  }
  let dragStartX = 0, dragStartY = 0, dragTracking = false;
  function onDragStart(clientX, clientY, target) { if (isFlipping || toolsDrawer.classList.contains("open")) return; if (target && target.closest(".photo-sticker, .tools-drawer, .modal-backdrop, button, input, select, .sel-popup, #aiMicBtn")) return; dragStartX = clientX; dragStartY = clientY; dragTracking = true; }
  function onDragEnd(clientX, clientY) { if (!dragTracking) return; dragTracking = false; const dx = clientX - dragStartX, dy = clientY - dragStartY; if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) flipToDate(dx < 0 ? 1 : -1, false); }
  diarySheet.addEventListener("touchstart", function (e) { if (e.touches && e.touches.length) onDragStart(e.touches[0].clientX, e.touches[0].clientY, e.target); }, { passive: true });
  diarySheet.addEventListener("touchend", function (e) { if (e.changedTouches && e.changedTouches.length) onDragEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY); }, { passive: true });

  // ===== AI Voice & Style Assistant (Accurate styling + reminders + notes) =====
  const aiMicBtn = document.getElementById("aiMicBtn");
  const aiAssistantModal = document.getElementById("aiAssistantModal");
  const aiCloseBtn = document.getElementById("aiCloseBtn");
  const aiListenToggleBtn = document.getElementById("aiListenToggleBtn");
  const aiListenStatus = document.getElementById("aiListenStatus");
  const aiCommandInput = document.getElementById("aiCommandInput");
  const aiParseBtn = document.getElementById("aiParseBtn");
  const aiPreviewBox = document.getElementById("aiPreviewBox");
  const aiPreviewSummary = document.getElementById("aiPreviewSummary");
  const aiRemOptions = document.getElementById("aiRemOptions");
  const aiRemDate = document.getElementById("aiRemDate");
  const aiRemTime = document.getElementById("aiRemTime");
  const aiRemDaysBefore = document.getElementById("aiRemDaysBefore");
  const aiRemTag = document.getElementById("aiRemTag");
  const aiRemNotifyBar = document.getElementById("aiRemNotifyBar");
  const aiRemRepeatYearly = document.getElementById("aiRemRepeatYearly");
  const aiConfirmBtn = document.getElementById("aiConfirmBtn");
  const aiCancelPreviewBtn = document.getElementById("aiCancelPreviewBtn");

  let aiRec = null, aiIsListening = false, pendingAiAction = null;

  const AI_COLOR_MAP = [
    { keys: ["ചുവപ്പ്", "ചുവപ്പ", "red"], hex: "#e11d48", label: "Red" },
    { keys: ["നീല", "blue"], hex: "#2563eb", label: "Blue" },
    { keys: ["പച്ച", "green"], hex: "#059669", label: "Green" },
    { keys: ["മഞ്ഞ", "സ്വർണ്ണം", "ഗോൾഡ്", "gold", "yellow"], hex: "#d97706", label: "Gold" },
    { keys: ["വയലറ്റ്", "പർപ്പിൾ", "purple", "violet"], hex: "#7c3aed", label: "Purple" }
  ];

  function populateAiTags() {
    if (!aiRemTag) return;
    aiRemTag.innerHTML = "";
    tags.forEach(function (t) { const o = document.createElement("option"); o.value = t; o.textContent = t; aiRemTag.appendChild(o); });
  }

  function applyStyleToWordInEditor(word, styleObj) {
    if (!word) return 0;
    const walker = document.createTreeWalker(diaryEditor, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement && node.parentElement.closest(".inline-rem-bell")) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const textNodes = [];
    let n;
    while ((n = walker.nextNode())) textNodes.push(n);

    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const rx = new RegExp(escaped, "gi");
    let count = 0;
    textNodes.forEach(function (node) {
      const val = node.nodeValue;
      if (!rx.test(val)) return;
      rx.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let lastIdx = 0, match;
      while ((match = rx.exec(val)) !== null) {
        if (match.index > lastIdx) frag.appendChild(document.createTextNode(val.slice(lastIdx, match.index)));
        const sp = document.createElement("span");
        sp.className = "diary-styled-span";
        Object.keys(styleObj).forEach(function (k) { sp.style[k] = styleObj[k]; });
        sp.textContent = match[0];
        frag.appendChild(sp);
        lastIdx = match.index + match[0].length;
        count++;
      }
      if (lastIdx < val.length) frag.appendChild(document.createTextNode(val.slice(lastIdx)));
      node.parentNode.replaceChild(frag, node);
    });
    if (count > 0) { autoGrowEditor(); updateWordCount(); saveCurrentPage(); }
    return count;
  }

  function parseAiCommand(raw) {
    const cmd = String(raw || "").trim();
    if (!cmd) return null;
    const lower = cmd.toLowerCase();

    const wantsBold = /ബോൾഡ്|bold/i.test(cmd);
    const wantsBigger = /വലുത്|വലുത|bigger|large/i.test(cmd);
    let foundColor = null;
    for (let i = 0; i < AI_COLOR_MAP.length; i++) {
      if (AI_COLOR_MAP[i].keys.some(function (k) { return lower.includes(k); })) { foundColor = AI_COLOR_MAP[i]; break; }
    }

    const isRem = /റിമൈൻഡർ|reminder|നോട്ടിഫിക്കേഷൻ|അറിയിക്കണം|notification/i.test(cmd);
    if (isRem) {
      let targetDate = currentDate;
      const iso = cmd.match(/(\d{4}-\d{2}-\d{2})/);
      if (iso) targetDate = iso[1];
      else if (/നാളെ|tomorrow/i.test(cmd)) targetDate = shiftDate(getTodayStr(), 1);
      else if (/ഇന്ന്|today/i.test(cmd)) targetDate = getTodayStr();
      return { type: "reminder", title: cmd, date: targetDate, time: "09:00", daysBefore: 2, repeatYearly: /വർഷം|yearly|birthday|ജന്മദിനം/i.test(cmd) };
    }

    // Style command: bold / color / size (even if user says "ലെറ്റർ ബോൾഡിൽ ആക്കണം" or "ഇത് ബോൾഡ് ആക്കണം")
    if (wantsBold || foundColor || wantsBigger) {
      let targetWord = cmd
        .replace(/ഇതിന്റെ|ഇതിലെ|ലെറ്റർ|അക്ഷരം|എന്ന\s*വാക്ക്|വാക്ക്|കളർ|കളറിലേക്ക്|നിറം|മാറ്റുക|മാറ്റണം|ആക്കണം|ആക്കുക|ചെയ്യുക|ബോൾഡ്|ബോൾഡിൽ|വലുത്|വലുതാക്കുക|ചുവപ്പ്|നീല|പച്ച|മഞ്ഞ|സ്വർണ്ണം|ഗോൾഡ്|വയലറ്റ്|പർപ്പിൾ/g, " ")
        .replace(/\b(bold|red|blue|green|gold|yellow|purple|violet|color|make|change|to|word|letter|large|bigger)\b/gi, " ")
        .replace(/\s+/g, " ")
        .trim();
      const styleObj = {};
      const desc = [];
      if (foundColor) { styleObj.color = foundColor.hex; desc.push(foundColor.label); }
      if (wantsBold) { styleObj.fontWeight = "700"; desc.push("Bold"); }
      if (wantsBigger) { styleObj.fontSize = "22px"; desc.push("22px"); }
      // If no specific word was extracted, style the whole current editor text
      return { type: "style", word: targetWord, styleObj: styleObj, desc: desc.join(" + ") };
    }

    return { type: "entry", date: currentDate, text: cmd };
  }

  function showAiPreview(action) {
    pendingAiAction = action;
    if (!action || !aiPreviewBox) return;
    if (action.type === "style") {
      aiPreviewSummary.textContent = action.word ? ('Style "' + action.word + '" → ' + action.desc) : ('Style entire page → ' + action.desc);
      aiRemOptions.style.display = "none";
    } else if (action.type === "reminder") {
      aiPreviewSummary.textContent = 'Reminder: "' + action.title + '"';
      populateAiTags();
      aiRemDate.value = action.date; aiRemTime.value = action.time; aiRemDaysBefore.value = String(action.daysBefore);
      aiRemNotifyBar.checked = true; aiRemRepeatYearly.checked = !!action.repeatYearly;
      aiRemOptions.style.display = "flex";
    } else {
      aiPreviewSummary.textContent = 'Write on ' + action.date + ': "' + action.text + '"';
      aiRemOptions.style.display = "none";
    }
    aiPreviewBox.classList.add("open");
  }

  function startStopAiListening() {
    if (!SpeechRecognition) { if (aiListenStatus) aiListenStatus.textContent = "Voice not supported — type below."; return; }
    if (aiIsListening && aiRec) { aiRec.stop(); return; }
    try {
      aiRec = new SpeechRecognition();
      aiRec.lang = "ml-IN"; aiRec.interimResults = false; aiRec.continuous = false;
      aiRec.onstart = function () {
        aiIsListening = true;
        if (aiMicBtn) aiMicBtn.classList.add("listening");
        if (aiListenToggleBtn) aiListenToggleBtn.classList.add("listening");
        if (aiListenStatus) aiListenStatus.textContent = "Listening... (Speak now)";
      };
      aiRec.onresult = function (e) {
        const transcript = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
        if (transcript) { aiCommandInput.value = transcript; const act = parseAiCommand(transcript); if (act) showAiPreview(act); }
      };
      aiRec.onend = function () {
        aiIsListening = false;
        if (aiMicBtn) aiMicBtn.classList.remove("listening");
        if (aiListenToggleBtn) aiListenToggleBtn.classList.remove("listening");
        if (aiListenStatus) aiListenStatus.textContent = "Tap mic & speak in Malayalam or English";
      };
      aiRec.start();
    } catch (e) { if (aiListenStatus) aiListenStatus.textContent = "Voice unavailable — type below."; }
  }

  if (aiMicBtn) {
    aiMicBtn.addEventListener("click", function (e) {
      e.preventDefault(); e.stopPropagation();
      closeAllBackgroundDrawers();
      if (aiIsListening && aiRec) {
        aiRec.stop(); aiIsListening = false;
        aiMicBtn.classList.remove("listening");
        if (aiListenToggleBtn) aiListenToggleBtn.classList.remove("listening");
        aiAssistantModal.classList.remove("open");
        return;
      }
      aiPreviewBox.classList.remove("open"); aiCommandInput.value = ""; pendingAiAction = null;
      aiAssistantModal.classList.add("open");
      startStopAiListening();
    });
  }
  if (aiCloseBtn) aiCloseBtn.addEventListener("click", function () { if (aiIsListening && aiRec) aiRec.stop(); aiAssistantModal.classList.remove("open"); });
  if (aiListenToggleBtn) aiListenToggleBtn.addEventListener("click", startStopAiListening);
  if (aiParseBtn) aiParseBtn.addEventListener("click", function () { const act = parseAiCommand(aiCommandInput.value); if (act) showAiPreview(act); });
  if (aiCancelPreviewBtn) aiCancelPreviewBtn.addEventListener("click", function () { aiPreviewBox.classList.remove("open"); pendingAiAction = null; });
  if (aiConfirmBtn) aiConfirmBtn.addEventListener("click", function () {
    if (!pendingAiAction) return;
    if (pendingAiAction.type === "style") {
      let changed = 0;
      if (pendingAiAction.word) {
        changed = applyStyleToWordInEditor(pendingAiAction.word, pendingAiAction.styleObj);
      } else {
        Object.keys(pendingAiAction.styleObj).forEach(function (k) { diaryEditor.style[k] = pendingAiAction.styleObj[k]; });
        changed = 1;
        saveCurrentPage();
      }
      statusText.textContent = changed > 0 ? "Style applied" : "Word not found";
    } else if (pendingAiAction.type === "reminder") {
      reminders.unshift({ id: Date.now(), tag: aiRemTag.value || "Meeting", date: aiRemDate.value || currentDate, time: aiRemTime.value || "09:00", title: pendingAiAction.title, daysBefore: parseInt(aiRemDaysBefore.value || "2", 10), repeatYearly: !!aiRemRepeatYearly.checked, notifyBar: !!aiRemNotifyBar.checked });
      saveJSON(REM_KEY, reminders); updateReminderHeaderIndicator(currentDate);
    } else if (pendingAiAction.type === "entry") {
      const cur = getEditorText();
      diaryEditor.innerText = cur + (cur && !cur.endsWith("\n") ? "\n" : "") + pendingAiAction.text;
      autoGrowEditor(); updateWordCount(); saveCurrentPage();
    }
    aiPreviewBox.classList.remove("open"); aiAssistantModal.classList.remove("open"); pendingAiAction = null;
  });

  loadPageForDate(currentDate);
  triggerMobileReminderNotifications();
  updateBackupFooter();
})();
