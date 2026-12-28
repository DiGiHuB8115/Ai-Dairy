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
    if (diff < -daysBefore) occ = new Date(baseDt.getFullYear() + 1, rDt.getMonth(), rDt.getDate());
    return occ;
  }

  let lastWishDataUrl = "", lastWishFilename = "wish-card.png", lastWishPhone = "", lastWishMessage = "";
  function formatWaPhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (!digits) return "";
    if (digits.length === 10) return "91" + digits;
    if (digits.length === 11 && digits.startsWith("0")) return "91" + digits.slice(1);
    return digits;
  }

  function closeAllBackgroundDrawers() {
    if (toolsDrawer) toolsDrawer.classList.remove("open", "calendar-focus", "reminders-focus");
    [panelEntries, panelReminders, panelCalendar, panelTheme, panelDrive].forEach(function (p) { if (p) p.classList.remove("open"); });
    if (yearBtn) { yearBtn.classList.remove("active"); yearBtn.setAttribute("aria-expanded", "false"); }
  }

  function getDateParts(dateStr) {
    const dt = parseDateLocal(dateStr);
    return {
      day: String(dt.getDate()).padStart(2, "0"),
      monthShort: dt.toLocaleDateString("en-US", { month: "short" }).toUpperCase(),
      weekday: dt.toLocaleDateString("en-US", { weekday: "long" }),
      full: dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      year: dt.getFullYear()
    };
  }
  function updateHeaderDate(dateStr) {
    const info = getDateParts(dateStr);
    displayDay.textContent = info.day; displayMonthShort.textContent = info.monthShort;
    displayWeekday.textContent = info.weekday; displayFullDate.textContent = info.full;
    yearText.textContent = String(info.year);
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
    return plainText.length > 0 || htmlStripped.length > 0 || (Array.isArray(p.images) && p.images.length > 0) || (Array.isArray(p.voices) && p.voices.length > 0);
  }
  function loadPageForDate(dateStr) {
    currentDate = dateStr; pageDateInput.value = dateStr; updateHeaderDate(dateStr);
    const entry = pages[dateStr] || { text: "", voices: [], images: [] };
    if (entry.html) diaryEditor.innerHTML = entry.html; else diaryEditor.innerText = entry.text || "";
    updateWordCount(); autoGrowEditor();
    saveState.textContent = pageHasRealContent(entry) ? "Saved" : "New page";
  }
  function saveCurrentPage() {
    const existing = ensurePageObj(currentDate); existing.text = getEditorText(); existing.html = getEditorHtml(); existing.updatedAt = Date.now();
    if (!pageHasRealContent(existing)) delete pages[currentDate];
    if (saveJSON(STORAGE_KEY, pages)) saveState.textContent = "Saved";
    updateWordCount();
  }
  function updateReminderHeaderIndicator(dateStr) {
    const currDt = parseDateLocal(dateStr);
    let activeRem = null, minDiff = Infinity;
    reminders.forEach(function (r) {
      if (!r || !r.date) return;
      const yearly = isYearlyReminder(r);
      const daysBefore = typeof r.daysBefore === "number" ? r.daysBefore : 2;
      const occDt = getOccurrenceForYear(r.date, currDt, yearly, daysBefore);
      const diffDays = Math.round((occDt - currDt) / 86400000);
      if (diffDays === 0 || (diffDays > 0 && diffDays <= daysBefore)) {
        if (diffDays < minDiff) { minDiff = diffDays; activeRem = { rem: r, diff: diffDays, occDt: occDt, yearly: yearly }; }
      }
    });
    activeReminderItem = activeRem ? activeRem.rem : null;
    activeReminderDiff = activeRem ? activeRem.diff : 0;
    activeReminderOccDt = activeRem ? activeRem.occDt : null;
    if (!activeRem) { remBellBtn.classList.remove("visible"); remCountdownPill.classList.remove("visible"); if (remWaBtn) remWaBtn.classList.remove("visible"); return; }
    remBellBtn.classList.add("visible");
  }
  function shiftDate(dateStr, deltaDays) { const dt = parseDateLocal(dateStr); dt.setDate(dt.getDate() + deltaDays); return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0"); }
  const NOTIFIED_KEY = "diary_2027_notified_v18";
  function requestNotificationPermissionIfNeeded() {
    try { if ("Notification" in window && Notification.permission === "default") Notification.requestPermission().catch(function () {}); } catch (e) {}
  }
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
        if (navigator.serviceWorker && navigator.serviceWorker.ready) {
          navigator.serviceWorker.ready.then(function (reg) { if (reg.showNotification) reg.showNotification("Digital Diary Reminder", opts); else new Notification("Digital Diary Reminder", opts); }).catch(function () {});
        } else { try { new Notification("Digital Diary Reminder", opts); } catch (e) {} }
        notifiedMap[key] = true;
      }
    });
    saveJSON(NOTIFIED_KEY, notifiedMap);
  }
  function updateBackupFooter() { backupInfo.textContent = "Backup: " + (backupMeta.lastBackupDate || "—"); }
  diaryEditor.addEventListener("input", function () { autoGrowEditor(); updateWordCount(); saveState.textContent = "Saving..."; clearTimeout(saveTimer); saveTimer = setTimeout(saveCurrentPage, 300); });
  yearBtn.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); toolsDrawer.classList.remove("reminders-focus", "calendar-focus"); const isOpen = toolsDrawer.classList.toggle("open"); yearBtn.classList.toggle("active", isOpen); yearBtn.setAttribute("aria-expanded", String(isOpen)); });


  // ===== AI Voice & Command Assistant (2-Step + Direct) =====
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

  let aiRec = null;
  let aiIsListening = false;
  let aiStep = 1; // 1 = Content/Text, 2 = Command/Style/Save/Reminder
  let aiCapturedText = "";
  let pendingAiPlan = null;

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
    tags.forEach(function (t) {
      const o = document.createElement("option");
      o.value = t; o.textContent = t;
      aiRemTag.appendChild(o);
    });
  }

  function applyStyleToWordInEditor(word, styleObj) {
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

    if (!word) {
      // Style all non-empty text nodes in editor
      let count = 0;
      textNodes.forEach(function (node) {
        const sp = document.createElement("span");
        sp.className = "diary-styled-span";
        Object.keys(styleObj).forEach(function (k) { sp.style[k] = styleObj[k]; });
        sp.textContent = node.nodeValue;
        node.parentNode.replaceChild(sp, node);
        count++;
      });
      if (count > 0) { autoGrowEditor(); updateWordCount(); saveCurrentPage(); }
      return count;
    }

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

  function parseTwoStepOrDirect(cmdRaw, capturedText) {
    const cmd = String(cmdRaw || "").trim();
    const lower = cmd.toLowerCase();

    // Date detection
    let targetDate = currentDate;
    const iso = cmd.match(/(\d{4}-\d{2}-\d{2})/);
    if (iso) targetDate = iso[1];
    else if (/നാളെ|tomorrow/i.test(cmd)) targetDate = shiftDate(getTodayStr(), 1);
    else if (/ഇന്ന്|today/i.test(cmd)) targetDate = getTodayStr();

    // Time detection
    let timeVal = "09:00";
    const tm = cmd.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|മണി)?/i);
    if (tm && parseInt(tm[1], 10) <= 23) {
      let hh = parseInt(tm[1], 10);
      const mm = tm[2] ? tm[2] : "00";
      if (tm[3] && tm[3].toLowerCase() === "pm" && hh < 12) hh += 12;
      if (tm[3] && tm[3].toLowerCase() === "am" && hh === 12) hh = 0;
      if (/വൈകിട്ട്|രാത്രി|ഉച്ചയ്ക്ക്/i.test(cmd) && hh < 12) hh += 12;
      timeVal = String(hh).padStart(2, "0") + ":" + mm;
    }

    // Style detection
    const wantsBold = /ബോൾഡ്|bold/i.test(cmd);
    const wantsBigger = /വലുത്|വലുത|bigger|large/i.test(cmd);
    let foundColor = null;
    for (let i = 0; i < AI_COLOR_MAP.length; i++) {
      if (AI_COLOR_MAP[i].keys.some(function (k) { return lower.includes(k); })) {
        foundColor = AI_COLOR_MAP[i];
        break;
      }
    }
    const styleObj = {};
    const styleDesc = [];
    if (foundColor) { styleObj.color = foundColor.hex; styleDesc.push(foundColor.label); }
    if (wantsBold) { styleObj.fontWeight = "700"; styleDesc.push("Bold"); }
    if (wantsBigger) { styleObj.fontSize = "22px"; styleDesc.push("22px"); }

    const wantsReminder = /റിമൈൻഡർ|reminder|നോട്ടിഫിക്കേഷൻ|അറിയിക്കണം|notification/i.test(cmd);
    const wantsSaveOnly = /^(സേവ്|save)(\s|$)/i.test(cmd) || (/സേവ്\s*ചെയ്യുക|save\s*it/i.test(cmd) && !wantsBold && !foundColor && !wantsReminder);

    let targetWord = cmd
      .replace(/ഇതിന്റെ|ഇതിലെ|ലെറ്റർ|അക്ഷരം|എന്ന\s*വാക്ക്|വാക്ക്|കളർ|കളറിലേക്ക്|നിറം|മാറ്റുക|മാറ്റണം|ആക്കണം|ആക്കുക|ചെയ്യുക|ബോൾഡ്|ബോൾഡിൽ|വലുത്|വലുതാക്കുക|ചുവപ്പ്|നീല|പച്ച|മഞ്ഞ|സ്വർണ്ണം|ഗോൾഡ്|വയലറ്റ്|പർപ്പിൾ|സേവ്/g, " ")
      .replace(/\b(bold|red|blue|green|gold|yellow|purple|violet|color|make|change|to|word|letter|large|bigger|save)\b/gi, " ")
      .replace(/\s+/g, " ")
      .trim();

    return {
      textToWrite: capturedText || (!wantsBold && !foundColor && !wantsBigger && !wantsReminder && !wantsSaveOnly ? cmd : ""),
      targetDate: targetDate,
      timeVal: timeVal,
      styleObj: styleObj,
      styleDesc: styleDesc.join(" + "),
      targetWord: targetWord,
      wantsReminder: wantsReminder,
      wantsSave: wantsSaveOnly || Boolean(capturedText) || Object.keys(styleObj).length > 0
    };
  }

  function showAiPlanPreview(plan) {
    pendingAiPlan = plan;
    if (!aiPreviewBox) return;
    const parts = [];
    if (plan.textToWrite) parts.push('Write on ' + plan.targetDate + ': "' + plan.textToWrite + '"');
    if (plan.styleDesc) parts.push('Style ' + (plan.targetWord ? ('"' + plan.targetWord + '"') : 'text') + ' → ' + plan.styleDesc);
    if (plan.wantsReminder) parts.push('Reminder @ ' + plan.targetDate + ' ' + plan.timeVal);
    if (!parts.length) parts.push('Save current page');
    aiPreviewSummary.textContent = parts.join(" • ");

    if (plan.wantsReminder) {
      populateAiTags();
      aiRemDate.value = plan.targetDate;
      aiRemTime.value = plan.timeVal;
      aiRemDaysBefore.value = "2";
      aiRemNotifyBar.checked = true;
      aiRemRepeatYearly.checked = false;
      aiRemOptions.style.display = "flex";
    } else {
      aiRemOptions.style.display = "none";
    }
    aiPreviewBox.classList.add("open");
  }

  function stopAiMic() {
    if (aiIsListening && aiRec) {
      try { aiRec.stop(); } catch (e) {}
    }
    aiIsListening = false;
    if (aiMicBtn) aiMicBtn.classList.remove("listening");
    if (aiListenToggleBtn) aiListenToggleBtn.classList.remove("listening");
  }

  function startAiMicForStep(stepNum) {
    aiStep = stepNum;
    if (!SpeechRecognition) {
      if (aiListenStatus) aiListenStatus.textContent = stepNum === 1 ? "Step 1: Type text below, then tap Analyze" : "Step 2: Type command (Bold/Color/Reminder/Save)";
      return;
    }
    stopAiMic();
    try {
      aiRec = new SpeechRecognition();
      aiRec.lang = "ml-IN";
      aiRec.interimResults = false;
      aiRec.continuous = false;
      aiRec.onstart = function () {
        aiIsListening = true;
        if (aiMicBtn) aiMicBtn.classList.add("listening");
        if (aiListenToggleBtn) aiListenToggleBtn.classList.add("listening");
        if (aiListenStatus) {
          aiListenStatus.textContent = stepNum === 1
            ? "Step 1/2: Speak the diary text/matter..."
            : "Step 2/2: Speak command (Bold / Color / Reminder / Save)...";
        }
      };
      aiRec.onresult = function (e) {
        const transcript = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || "";
        if (!transcript) return;
        if (aiStep === 1 && !aiCapturedText) {
          aiCapturedText = transcript;
          aiCommandInput.value = transcript;
          if (aiListenStatus) aiListenStatus.textContent = 'Text: "' + transcript + '" — Now tap mic for Command (Bold/Reminder/Save)';
          // Automatically move to Step 2 mic prompt
          setTimeout(function () { startAiMicForStep(2); }, 350);
        } else {
          aiCommandInput.value = transcript;
          const plan = parseTwoStepOrDirect(transcript, aiCapturedText);
          showAiPlanPreview(plan);
        }
      };
      aiRec.onerror = function () {
        if (aiListenStatus) aiListenStatus.textContent = "Mic error — type below & tap Analyze.";
      };
      aiRec.onend = function () {
        aiIsListening = false;
        if (aiMicBtn) aiMicBtn.classList.remove("listening");
        if (aiListenToggleBtn) aiListenToggleBtn.classList.remove("listening");
      };
      aiRec.start();
    } catch (e) {
      if (aiListenStatus) aiListenStatus.textContent = "Voice unavailable — type below.";
    }
  }

  if (aiMicBtn) {
    aiMicBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      closeAllBackgroundDrawers();
      if (aiIsListening) {
        stopAiMic();
        aiAssistantModal.classList.remove("open");
        return;
      }
      aiCapturedText = "";
      pendingAiPlan = null;
      aiCommandInput.value = "";
      aiPreviewBox.classList.remove("open");
      aiAssistantModal.classList.add("open");
      startAiMicForStep(1);
    });
  }
  if (aiCloseBtn) aiCloseBtn.addEventListener("click", function () {
    stopAiMic();
    aiAssistantModal.classList.remove("open");
  });
  if (aiListenToggleBtn) aiListenToggleBtn.addEventListener("click", function () {
    if (aiIsListening) { stopAiMic(); return; }
    startAiMicForStep(aiCapturedText ? 2 : 1);
  });
  if (aiParseBtn) aiParseBtn.addEventListener("click", function () {
    const val = (aiCommandInput.value || "").trim();
    if (!val && !aiCapturedText) return;
    if (!aiCapturedText && !/ബോൾഡ്|bold|ചുവപ്പ്|നീല|പച്ച|റിമൈൻഡർ|reminder|സേവ്|save/i.test(val)) {
      aiCapturedText = val;
      aiCommandInput.value = "";
      if (aiListenStatus) aiListenStatus.textContent = 'Text saved: "' + aiCapturedText + '" — Now enter/speak command (Bold/Reminder/Save)';
      return;
    }
    const plan = parseTwoStepOrDirect(val, aiCapturedText);
    showAiPlanPreview(plan);
  });
  if (aiCancelPreviewBtn) aiCancelPreviewBtn.addEventListener("click", function () {
    aiPreviewBox.classList.remove("open");
    pendingAiPlan = null;
  });
  if (aiConfirmBtn) aiConfirmBtn.addEventListener("click", function () {
    if (!pendingAiPlan) return;
    const plan = pendingAiPlan;
    if (plan.textToWrite) {
      if (plan.targetDate !== currentDate) loadPageForDate(plan.targetDate);
      const cur = getEditorText();
      diaryEditor.innerText = cur + (cur && !cur.endsWith("\n") ? "\n" : "") + plan.textToWrite;
      autoGrowEditor();
      updateWordCount();
      saveCurrentPage();
    }
    if (Object.keys(plan.styleObj).length > 0) {
      applyStyleToWordInEditor(plan.targetWord, plan.styleObj);
    }
    if (plan.wantsReminder) {
      const remTitle = plan.textToWrite || plan.targetWord || aiCommandInput.value.trim() || "Reminder";
      const newRem = {
        id: Date.now(),
        tag: (aiRemTag && aiRemTag.value) || "Meeting",
        date: (aiRemDate && aiRemDate.value) || plan.targetDate,
        time: (aiRemTime && aiRemTime.value) || plan.timeVal,
        title: remTitle,
        phone: "",
        daysBefore: Math.max(0, Math.min(365, parseInt((aiRemDaysBefore && aiRemDaysBefore.value) || "2", 10))),
        displayMode: "bell",
        repeatYearly: Boolean(aiRemRepeatYearly && aiRemRepeatYearly.checked),
        notifyBar: Boolean(aiRemNotifyBar ? aiRemNotifyBar.checked : true)
      };
      reminders.unshift(newRem);
      saveJSON(REM_KEY, reminders);
      if (newRem.notifyBar) {
        requestNotificationPermissionIfNeeded();
        setTimeout(triggerMobileReminderNotifications, 400);
      }
      updateReminderHeaderIndicator(currentDate);
    }
    if (plan.wantsSave) {
      saveCurrentPage();
    }
    statusText.textContent = "AI applied";
    aiCapturedText = "";
    pendingAiPlan = null;
    aiPreviewBox.classList.remove("open");
    aiAssistantModal.classList.remove("open");
  });
  // ===== End AI Voice & Command Assistant =====

  loadPageForDate(currentDate);
  triggerMobileReminderNotifications();
  updateBackupFooter();
})();
