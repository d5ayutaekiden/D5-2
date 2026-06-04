const STORAGE_KEY = "training-ledger-v4";
const historicalDateFixes = {
  IMG_2423: { from: "2026-06-01", to: "2026-06-02" },
  IMG_2424: { from: "2026-06-02", to: "2026-06-03" },
  IMG_2425: { from: "2026-06-03", to: "2026-06-04" }
};

const sessionOrder = ["LEGS", "PUSH A", "PULL A", "REST DAY", "PUSH B", "PULL B"];

const templates = [
  {
    id: "LEGS",
    name: "LEGS SESSION",
    exercises: [
      ex("hanging-leg-raise", "ハンギングレッグレイズ", "腹筋", 2, ["10-15", "10-15"], "3"),
      ex("calf-raise", "カーフレイズ", "カーフ", 2, ["7-9", "7-9"], "3"),
      ex("wide-squat", "ワイドスクワット", "内転筋", 2, ["7-9", "7-9"], "3"),
      ex("seated-leg-curl", "シーテッドレッグカール", "ハムストリング", 3, ["7-9", "7-9", "7-9"], "3"),
      ex("smith-squat", "スミスマシンスクワット", "大腿四頭筋", 2, ["5-7", "5-7"], "3-5"),
      ex("leg-press-45", "45°レッグプレス", "大臀筋", 2, ["5-7", "5-7"], "3-5"),
      ex("leg-extension", "レッグエクステンション", "大腿四頭筋", 2, ["8-10", "8-10"], "3")
    ]
  },
  {
    id: "PUSH A",
    name: "PUSH SESSION A",
    exercises: [
      ex("cable-raise", "ケーブルレイズ", "サイドデルト/僧帽筋下部", 2, ["6-8", "6-8"], "3"),
      ex("bench-press", "ベンチプレス", "大胸筋上部/中部", 2, ["5-7", "5-7"], "3-5"),
      ex("smith-high-incline-press", "スミスマシンハイインクラインプレス", "フロント/大胸筋上部", 2, ["5-7", "5-7"], "3-5"),
      ex("dips", "ディップス", "大胸筋下部/三頭筋", 2, ["5-7", "5-7"], "3-5"),
      ex("cable-fly", "ケーブルフライ", "大胸筋中部", 2, ["7-9", "7-9"], "3-5"),
      ex("db-side-raise", "DBサイドレイズ", "サイドデルト", 3, ["7-9", "7-9", ""], "3"),
      ex("rope-pressdown", "ローププレスダウン", "三頭筋", 3, ["7-9", "7-9", ""], "3")
    ]
  },
  {
    id: "PULL A",
    name: "PULL SESSION A",
    exercises: [
      ex("wide-grip-pulldown", "ワイドグリッププルダウン", "広背筋中部下部", 2, ["7-9", "7-9"], "3-5"),
      ex("straight-bar-seated-row", "ストレートバーシーテッドロウ", "上背部", 3, ["7-9", "7-9", "7-9"], "3-5"),
      ex("front-pull", "フロントプル", "広背筋上部", 2, ["7-9", "7-9"], "3-5"),
      ex("sldl", "SLDL", "ハムストリング", 2, ["5-7", "5-7"], "3-5"),
      ex("cable-pullover", "ケーブルプルオーバー", "広背筋", 2, ["10-12", "10-12"], "3"),
      ex("db-preacher-curl", "DBプリーチャーカール", "二頭筋", 3, ["6-12", "6-12", "6-12"], "3"),
      ex("db-hammer-curl", "DBハンマーカール", "上腕筋・腕橈骨筋", 2, ["8-10", "8-10"], "3"),
      ex("calf-raise", "カーフレイズ", "カーフ", 2, ["7-9", "7-9"], "3")
    ]
  },
  {
    id: "REST DAY",
    name: "REST DAY",
    isRest: true,
    exercises: []
  },
  {
    id: "PUSH B",
    name: "PUSH SESSION B",
    exercises: [
      ex("cable-raise", "ケーブルレイズ", "サイドデルト/僧帽筋下部", 2, ["8-10", "8-10"], "3"),
      ex("smith-shoulder-press", "スミスショルダープレス", "フロントデルト/サイドデルト", 2, ["5-7", "5-7"], "3-5"),
      ex("smith-incline-press", "スミスマシンインクラインプレス", "大胸筋上部", 2, ["5-7", "5-7"], "3-5"),
      ex("smith-jm-press", "スミスマシンJMプレス", "三頭筋", 2, ["5-7", "5-7"], "3-5"),
      ex("machine-chest-press", "マシンチェストプレス", "大胸筋", 2, ["7-9", "7-9"], "3"),
      ex("db-side-raise", "DBサイドレイズ", "サイドデルト", 2, ["10-12", "10-12"], "3"),
      ex("rope-pressdown", "ローププレスダウン", "三頭筋", 3, ["8-10", "8-10", "8-10"], "3"),
      ex("machine-crunch", "マシンクランチ", "腹筋", 2, ["10-12", "10-12"], "3")
    ]
  },
  {
    id: "PULL B",
    name: "PULL SESSION B",
    exercises: [
      ex("v-bar-pulldown", "Vバープルダウン", "広背筋", 2, ["7-9", "7-9"], "3-5"),
      ex("iso-lateral-row", "アイソラテラルロウ", "上背部", 3, ["7-9", "7-9", "7-9"], "3-5"),
      ex("wide-grip-lat-pulldown", "ワイドグリップラットプルダウン", "広背筋", 2, ["5-7", "5-7"], "3-5"),
      ex("kelso-shrug", "ケルソーシュラッグ（DYロウ）", "僧帽筋", 2, ["7-9", "7-9"], "3"),
      ex("reverse-pec-fly", "リバースペックフライ", "リアデルト", 2, ["10-12", "10-12"], "3"),
      ex("db-preacher-curl", "DBプリーチャーカール", "二頭筋", 3, ["6-12", "6-12", "6-12"], "3"),
      ex("db-seated-hammer-curl", "DBシーテッドハンマーカール", "上腕筋・腕橈骨筋", 2, ["8-10", "8-10"], "3")
    ]
  }
];

const state = loadState();
let chartMetric = "volume";
let activeTemplateEditor = sessionOrder[0];
let timer = {
  total: 180,
  remaining: 180,
  intervalId: null,
  running: false
};

const elements = {
  tabs: document.querySelectorAll(".tab"),
  views: {
    today: document.querySelector("#todayView"),
    history: document.querySelector("#historyView"),
    summary: document.querySelector("#summaryView"),
    settings: document.querySelector("#settingsView")
  },
  viewTitle: document.querySelector("#viewTitle"),
  todayLabel: document.querySelector("#todayLabel"),
  sessionDate: document.querySelector("#sessionDate"),
  sessionTemplate: document.querySelector("#sessionTemplate"),
  condition: document.querySelector("#condition"),
  sessionNote: document.querySelector("#sessionNote"),
  restDayPanel: document.querySelector("#restDayPanel"),
  workoutForm: document.querySelector("#workoutForm"),
  exerciseBlocks: document.querySelector("#exerciseBlocks"),
  exerciseBlockTemplate: document.querySelector("#exerciseBlockTemplate"),
  setRowTemplate: document.querySelector("#setRowTemplate"),
  addExercise: document.querySelector("#addExercise"),
  syncStatus: document.querySelector("#syncStatus"),
  syncPending: document.querySelector("#syncPending"),
  exportCsv: document.querySelector("#exportCsv"),
  historyList: document.querySelector("#historyList"),
  historySearch: document.querySelector("#historySearch"),
  historyRange: document.querySelector("#historyRange"),
  chartMetric: document.querySelector("#chartMetric"),
  weeklyChart: document.querySelector("#weeklyChart"),
  summaryExercise: document.querySelector("#summaryExercise"),
  exerciseSummary: document.querySelector("#exerciseSummary"),
  appsScriptUrl: document.querySelector("#appsScriptUrl"),
  saveSettings: document.querySelector("#saveSettings"),
  testSheetSync: document.querySelector("#testSheetSync"),
  pendingList: document.querySelector("#pendingList"),
  templateEditorSelect: document.querySelector("#templateEditorSelect"),
  templateEditList: document.querySelector("#templateEditList"),
  addTemplateExercise: document.querySelector("#addTemplateExercise"),
  resetTemplateEdit: document.querySelector("#resetTemplateEdit"),
  saveTemplateEdit: document.querySelector("#saveTemplateEdit"),
  templateList: document.querySelector("#templateList"),
  timerDisplay: document.querySelector("#timerDisplay"),
  timerSeconds: document.querySelector("#timerSeconds"),
  startTimer: document.querySelector("#startTimer"),
  pauseTimer: document.querySelector("#pauseTimer"),
  resetTimer: document.querySelector("#resetTimer")
};

const viewTitles = {
  today: "本日入力",
  history: "履歴",
  summary: "集計",
  settings: "設定"
};

init();

function init() {
  elements.todayLabel.textContent = new Intl.DateTimeFormat("ja-JP", { dateStyle: "full" }).format(new Date());
  elements.sessionDate.value = formatDate(new Date());
  elements.appsScriptUrl.value = state.settings.appsScriptUrl;
  renderTemplateOptions();
  renderTemplateEditorOptions();
  bindEvents();
  renderSelectedTemplate();
  renderAll();
}

function ex(id, name, part, sets, targetReps, rest) {
  return { id, name, part, sets, targetReps, rest };
}

function buildExerciseCatalog() {
  const map = new Map();
  templates.flatMap((template) => template.exercises).forEach((exercise) => {
    if (!map.has(exercise.id)) map.set(exercise.id, exercise);
  });
  Object.values(state.templateOverrides || {}).forEach((template) => {
    (template.exercises || []).forEach((exercise) => {
      if (!map.has(exercise.id)) map.set(exercise.id, exercise);
    });
  });
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name, "ja"));
}

function bindEvents() {
  elements.tabs.forEach((tab) => {
    tab.addEventListener("click", () => switchView(tab.dataset.view));
  });

  elements.sessionTemplate.addEventListener("change", renderSelectedTemplate);
  elements.sessionDate.addEventListener("change", updateAllPreviousRecords);
  elements.workoutForm.addEventListener("submit", saveWorkout);
  elements.addExercise.addEventListener("click", () => addExerciseBlock());
  elements.syncPending.addEventListener("click", syncPendingRows);
  elements.exportCsv.addEventListener("click", exportCsv);
  elements.historySearch.addEventListener("input", renderHistory);
  elements.historyRange.addEventListener("change", renderHistory);
  elements.historyList.addEventListener("click", handleHistoryClick);
  elements.chartMetric.addEventListener("change", () => {
    chartMetric = elements.chartMetric.value;
    renderChart();
  });
  elements.summaryExercise.addEventListener("change", renderSummary);
  elements.saveSettings.addEventListener("click", saveSettings);
  elements.testSheetSync.addEventListener("click", testSheetSync);
  elements.templateEditorSelect.addEventListener("change", () => {
    activeTemplateEditor = elements.templateEditorSelect.value;
    renderTemplateEditor();
  });
  elements.templateEditList.addEventListener("change", handleTemplateEditorChange);
  elements.templateEditList.addEventListener("click", (event) => {
    const button = event.target.closest(".remove-template-exercise");
    if (button) button.closest(".template-edit-row").remove();
  });
  elements.addTemplateExercise.addEventListener("click", addTemplateEditorRow);
  elements.resetTemplateEdit.addEventListener("click", resetTemplateEdit);
  elements.saveTemplateEdit.addEventListener("click", saveTemplateEdit);
  elements.timerSeconds.addEventListener("input", () => {
    if (!timer.running) resetTimerFromInput();
  });
  elements.startTimer.addEventListener("click", startTimer);
  elements.pauseTimer.addEventListener("click", pauseTimer);
  elements.resetTimer.addEventListener("click", resetTimerFromInput);
}

function switchView(view) {
  elements.tabs.forEach((tab) => tab.classList.toggle("is-active", tab.dataset.view === view));
  Object.entries(elements.views).forEach(([key, section]) => {
    section.classList.toggle("is-active", key === view);
  });
  elements.viewTitle.textContent = viewTitles[view];
  if (view === "summary") renderChart();
}

function renderTemplateOptions() {
  elements.sessionTemplate.innerHTML = getEffectiveTemplates()
    .map((template) => `<option value="${escapeHtml(template.id)}">${escapeHtml(template.name)}</option>`)
    .join("");
}

function renderSelectedTemplate() {
  const template = getEffectiveTemplate(elements.sessionTemplate.value);
  elements.exerciseBlocks.innerHTML = "";
  elements.restDayPanel.hidden = !template.isRest;
  elements.addExercise.disabled = Boolean(template.isRest);
  if (!template.isRest) {
    template.exercises.forEach((exercise) => addExerciseBlock(displayExercise(exercise)));
    const restSeconds = restToSeconds(template.exercises[0]?.rest || "3");
    elements.timerSeconds.value = restSeconds;
    resetTimerFromInput();
  }
  updateTodayTotals();
}

function addExerciseBlock(exercise = getExerciseCatalog()[0]) {
  const fragment = elements.exerciseBlockTemplate.content.cloneNode(true);
  const block = fragment.querySelector(".exercise-block");
  const select = block.querySelector(".exercise-select");
  select.innerHTML = getExerciseCatalog()
    .map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(displayExercise(item).name)}</option>`)
    .join("");
  select.value = exercise.id;
  select.addEventListener("change", () => {
    const selected = findExercise(select.value);
    renderExerciseMeta(block, selected);
    renderDefaultSets(block, selected);
  });

  block.querySelector(".add-set").addEventListener("click", () => {
    addSetRow(block, getBlockExercise(block));
    updateTodayTotals();
  });
  block.querySelector(".remove-exercise").addEventListener("click", () => {
    block.remove();
    updateTodayTotals();
  });

  elements.exerciseBlocks.appendChild(fragment);
  renderExerciseMeta(block, exercise);
  renderDefaultSets(block, exercise);
}

function renderExerciseMeta(block, exercise) {
  block.dataset.name = exercise.name;
  block.dataset.part = exercise.part;
  block.dataset.targetReps = JSON.stringify(exercise.targetReps);
  block.dataset.rest = exercise.rest;
  block.dataset.goalSets = String(exercise.sets);
  block.dataset.memo = exercise.memo || "";
  const meta = block.querySelector(".exercise-meta-line");
  const reps = exercise.targetReps.filter(Boolean).join(" / ") || "-";
  const memo = exercise.memo ? ` / ${exercise.memo}` : "";
  meta.textContent = `${exercise.part} / 目標 ${exercise.sets}セット / reps ${reps} / rest ${exercise.rest}分${memo}`;
}

function getBlockExercise(block) {
  const base = findExercise(block.querySelector(".exercise-select").value);
  return {
    ...base,
    name: block.dataset.name || base.name,
    part: block.dataset.part || base.part,
    targetReps: JSON.parse(block.dataset.targetReps || "[]"),
    rest: block.dataset.rest || base.rest,
    sets: Number(block.dataset.goalSets) || base.sets,
    memo: block.dataset.memo || base.memo || ""
  };
}

function renderDefaultSets(block, exercise) {
  const setList = block.querySelector(".set-list");
  setList.innerHTML = "";
  for (let index = 1; index <= exercise.sets; index += 1) {
    addSetRow(block, exercise, index);
  }
  updateTodayTotals();
}

function addSetRow(block, exercise, explicitSetNo) {
  const setList = block.querySelector(".set-list");
  const setNo = explicitSetNo || setList.children.length + 1;
  const fragment = elements.setRowTemplate.content.cloneNode(true);
  const row = fragment.querySelector(".set-row");
  row.dataset.setNo = String(setNo);
  row.querySelector(".set-number").textContent = `${setNo}set`;
  const target = exercise.targetReps[setNo - 1] || "追加";
  row.querySelector(".set-reps").placeholder = target === "追加" ? "8" : target;
  row.querySelector(".remove-set").addEventListener("click", () => {
    row.remove();
    renumberSets(block);
    updateTodayTotals();
  });
  row.querySelectorAll(".mini-button").forEach((button) => {
    button.addEventListener("click", () => adjustSetValue(row, button.dataset.field, Number(button.dataset.delta)));
  });
  row.querySelector(".finish-set").addEventListener("click", () => finishSet(block));
  row.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => {
      updateSetGuidance(block, row);
      updateTodayTotals();
    });
  });
  setList.appendChild(fragment);
  updatePreviousRecord(block, row);
}

function renumberSets(block) {
  block.querySelectorAll(".set-row").forEach((row, index) => {
    const setNo = index + 1;
    row.dataset.setNo = String(setNo);
    row.querySelector(".set-number").textContent = `${setNo}set`;
  });
  updateExercisePreviousRecords(block);
}

function updateAllPreviousRecords() {
  elements.exerciseBlocks.querySelectorAll(".exercise-block").forEach(updateExercisePreviousRecords);
}

function updateExercisePreviousRecords(block) {
  block.querySelectorAll(".set-row").forEach((row) => updatePreviousRecord(block, row));
}

function updatePreviousRecord(block, row) {
  const exerciseId = block.querySelector(".exercise-select").value;
  const setNo = Number(row.dataset.setNo);
  const previous = findPreviousSet(exerciseId, setNo, elements.sessionDate.value);
  const weightInput = row.querySelector(".set-weight");
  if (previous && weightInput.value === "" && previous.weightKg !== "" && previous.weightKg !== null) {
    weightInput.value = previous.weightKg;
  }
  row.querySelector(".previous-record-text").textContent = previous
    ? `${formatWeight(previous.weightKg)} / ${previous.reps}回 / RIR${previous.rir}${previous.note ? ` / ${previous.note}` : ""}`
    : "記録なし";
  updateSetGuidance(block, row, previous);
}

function updateSetGuidance(block, row, knownPrevious) {
  const exerciseId = block.querySelector(".exercise-select").value;
  const setNo = Number(row.dataset.setNo);
  const previous = knownPrevious || findPreviousSet(exerciseId, setNo, elements.sessionDate.value);
  const weightKg = numberValue(row.querySelector(".set-weight").value);
  const reps = numberValue(row.querySelector(".set-reps").value);
  const rirValue = row.querySelector(".set-rir").value;
  const rir = rirValue === "" ? null : numberValue(rirValue);
  const diff = row.querySelector(".previous-diff");
  const suggestion = row.querySelector(".next-suggestion");

  if (previous && (weightKg || reps)) {
    const weightDiff = weightKg ? weightKg - numberValue(previous.weightKg) : 0;
    const repDiff = reps ? reps - numberValue(previous.reps) : 0;
    const parts = [];
    if (weightKg) parts.push(`重量 ${formatSigned(weightDiff)}kg`);
    if (reps) parts.push(`回数 ${formatSigned(repDiff)}`);
    diff.textContent = parts.join(" / ");
  } else {
    diff.textContent = "";
  }

  const exercise = getBlockExercise(block);
  const target = parseTargetRange(exercise.targetReps[setNo - 1]);
  if (weightKg && reps && target && rir !== null && reps >= target.max && rir >= 2) {
    suggestion.textContent = `次回候補: ${formatNumber(weightKg + 2.5)}kg`;
  } else if (weightKg && reps && target && reps < target.min) {
    suggestion.textContent = `次回候補: ${formatNumber(Math.max(0, weightKg - 2.5))}kg`;
  } else {
    suggestion.textContent = "";
  }
}

function adjustSetValue(row, field, delta) {
  const input = field === "weight" ? row.querySelector(".set-weight") : row.querySelector(".set-reps");
  const current = Number(input.value || 0);
  input.value = Math.max(0, current + delta);
  updateSetGuidance(row.closest(".exercise-block"), row);
  updateTodayTotals();
}

function finishSet(block) {
  const exercise = getBlockExercise(block);
  elements.timerSeconds.value = restToSeconds(exercise.rest);
  resetTimerFromInput();
  startTimer();
}

function findPreviousSet(exerciseId, setNo, beforeDate) {
  return [...state.records]
    .filter((record) => record.date < beforeDate && record.exerciseId === exerciseId && record.setNo === setNo)
    .sort((a, b) => b.date.localeCompare(a.date))
    [0];
}

async function saveWorkout(event) {
  event.preventDefault();
  const template = getEffectiveTemplate(elements.sessionTemplate.value);
  const sessionId = createSessionId(template.id);
  const rows = template.isRest ? [buildRestRecord(template)] : collectWorkoutRows(template);
  if (!rows.length) return;
  const incomplete = template.isRest ? [] : findIncompleteExerciseNames();
  if (incomplete.length && !window.confirm(`未入力の種目があります: ${incomplete.join("、")}\nこのまま保存しますか？`)) return;

  rows.forEach((row) => {
    row.sessionId = sessionId;
  });
  state.records.push(...rows);
  state.pending.push(...rows.map((row) => ({ ...row, pendingId: createRecordId(row) })));
  persist();
  renderAll();

  await syncPendingRows();
  clearInputsAfterSave();
  updateAllPreviousRecords();
  updateTodayTotals();
}

function collectWorkoutRows(template) {
  const rows = [];
  elements.exerciseBlocks.querySelectorAll(".exercise-block").forEach((block) => {
    const exercise = getBlockExercise(block);
    block.querySelectorAll(".set-row").forEach((row) => {
      const weightKg = numberValue(row.querySelector(".set-weight").value);
      const reps = numberValue(row.querySelector(".set-reps").value);
      const rirValue = row.querySelector(".set-rir").value;
      const rir = rirValue === "" ? "" : numberValue(rirValue);
      if (!weightKg && !reps && rir === "" && !row.querySelector(".set-note").value.trim()) return;
      const setNo = Number(row.dataset.setNo);
      rows.push({
        date: elements.sessionDate.value,
        session: template.id,
        condition: elements.condition.value,
        sessionNote: elements.sessionNote.value.trim(),
        exerciseId: exercise.id,
        exercise: exercise.name,
        part: exercise.part,
        setNo,
        targetReps: exercise.targetReps[setNo - 1] || "",
        restMinutes: exercise.rest,
        weightKg,
        reps,
        rir,
        note: row.querySelector(".set-note").value.trim(),
        recordId: createRecordId()
      });
    });
  });
  return rows;
}

function findIncompleteExerciseNames() {
  const names = [];
  elements.exerciseBlocks.querySelectorAll(".exercise-block").forEach((block) => {
    const exercise = getBlockExercise(block);
    const hasLoggedSet = [...block.querySelectorAll(".set-row")].some((row) => {
      const weightKg = numberValue(row.querySelector(".set-weight").value);
      const reps = numberValue(row.querySelector(".set-reps").value);
      const rir = row.querySelector(".set-rir").value;
      const note = row.querySelector(".set-note").value.trim();
      return weightKg || reps || rir !== "" || note;
    });
    if (!hasLoggedSet) names.push(exercise.name);
  });
  return names;
}

function hasAnyTodayInput() {
  return [...elements.exerciseBlocks.querySelectorAll(".set-row")].some((row) => {
    return row.querySelector(".set-weight").value !== ""
      || row.querySelector(".set-reps").value !== ""
      || row.querySelector(".set-rir").value !== ""
      || row.querySelector(".set-note").value.trim() !== "";
  });
}

function buildRestRecord(template) {
  return {
    date: elements.sessionDate.value,
    session: template.id,
    condition: elements.condition.value,
    sessionNote: elements.sessionNote.value.trim(),
    exerciseId: "",
    exercise: "REST DAY",
    part: "",
    setNo: "",
    targetReps: "",
    restMinutes: "",
    weightKg: "",
    reps: "",
    rir: "",
    note: "",
    recordId: createRecordId()
  };
}

async function syncPendingRows() {
  if (!state.settings.appsScriptUrl || !state.pending.length) {
    renderSyncStatus();
    return;
  }

  try {
    const queue = [...state.pending];
    for (const pendingRow of queue) {
      await postRowsToSheet([stripPendingId(pendingRow)]);
      state.pending = state.pending.filter((row) => row.pendingId !== pendingRow.pendingId);
      persist();
      renderSyncStatus();
      renderPendingList();
    }
  } catch {
    elements.syncStatus.textContent = `未送信 ${state.pending.length}件 / 再送信待ち`;
    return;
  }
  renderAll();
}

async function postRowsToSheet(rows) {
  for (const row of rows) {
    await postPayloadByJsonp(state.settings.appsScriptUrl, JSON.stringify({ rows: [row] }));
  }
}

function postPayloadByJsonp(url, payload) {
  return new Promise((resolve, reject) => {
    if (!url) {
      reject(new Error("Apps Script URL is empty"));
      return;
    }

    const callbackName = `trainingLedgerCallback${Date.now()}${Math.random().toString(36).slice(2)}`;
    const script = document.createElement("script");
    const separator = url.includes("?") ? "&" : "?";
    let settled = false;

    const cleanup = () => {
      delete window[callbackName];
      script.remove();
    };
    const fail = () => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(new Error("Google Sheets sync failed"));
    };

    window[callbackName] = (response) => {
      if (settled) return;
      settled = true;
      cleanup();
      if (response && response.ok) {
        resolve(response);
      } else {
        reject(new Error(response?.message || "Google Sheets sync failed"));
      }
    };

    script.onerror = fail;
    script.src = `${url}${separator}callback=${encodeURIComponent(callbackName)}&payload=${encodeURIComponent(payload)}&_=${Date.now()}`;
    window.setTimeout(fail, 12000);
    document.body.appendChild(script);
  });
}

function stripPendingId(row) {
  const { pendingId, ...record } = row;
  return record;
}

function clearInputsAfterSave() {
  elements.exerciseBlocks.querySelectorAll(".set-row input").forEach((input) => {
    input.value = "";
  });
}

function renderAll() {
  renderSyncStatus();
  renderStats();
  renderSummaryFilter();
  renderSummary();
  renderHistory();
  renderTemplateList();
  renderPendingList();
  updateTodayTotals();
}

function updateTodayTotals() {
  const rows = collectVisibleInputRows();
  const exerciseIds = new Set(rows.map((row) => row.exerciseId));
  setText("#todayExerciseCount", exerciseIds.size);
  setText("#todaySetCount", rows.length);
  setText("#todayRepCount", formatNumber(sum(rows, (row) => row.reps)));
  setText("#todayVolume", formatNumber(sum(rows, (row) => row.weightKg * row.reps)));
}

function collectVisibleInputRows() {
  const rows = [];
  elements.exerciseBlocks.querySelectorAll(".exercise-block").forEach((block) => {
    const exercise = findExercise(block.querySelector(".exercise-select").value);
    block.querySelectorAll(".set-row").forEach((row) => {
      const weightKg = numberValue(row.querySelector(".set-weight").value);
      const reps = numberValue(row.querySelector(".set-reps").value);
      if (!weightKg && !reps) return;
      rows.push({ exerciseId: exercise.id, weightKg, reps });
    });
  });
  return rows;
}

function renderStats() {
  const workoutRows = state.records.filter((record) => record.exerciseId);
  const sessions = new Set(state.records.map((record) => `${record.date}-${record.session}`));
  const rirs = workoutRows.map((record) => record.rir).filter((value) => value || value === 0);
  setText("#totalSessions", sessions.size);
  setText("#totalSets", workoutRows.length);
  setText("#totalVolume", formatNumber(sum(workoutRows, recordVolume)));
  setText("#avgRir", rirs.length ? (sum(rirs, (value) => Number(value)) / rirs.length).toFixed(1) : "-");
}

function renderSummaryFilter() {
  const current = elements.summaryExercise.value;
  elements.summaryExercise.innerHTML = `<option value="all">全種目</option>${getExerciseCatalog()
    .map((exercise) => `<option value="${escapeHtml(exercise.id)}">${escapeHtml(displayExercise(exercise).name)}</option>`)
    .join("")}`;
  elements.summaryExercise.value = current || "all";
}

function renderSummary() {
  const selected = elements.summaryExercise.value;
  const byExercise = new Map();
  state.records.filter((record) => record.exerciseId).forEach((record) => {
    if (selected !== "all" && record.exerciseId !== selected) return;
    const current = byExercise.get(record.exerciseId) || {
      name: record.exercise,
      part: record.part,
      sets: 0,
      volume: 0,
      maxWeight: 0
    };
    current.sets += 1;
    current.volume += recordVolume(record);
    current.maxWeight = Math.max(current.maxWeight, Number(record.weightKg) || 0);
    byExercise.set(record.exerciseId, current);
  });

  const items = [...byExercise.values()].sort((a, b) => b.volume - a.volume);
  const maxVolume = Math.max(...items.map((item) => item.volume), 1);
  elements.exerciseSummary.innerHTML = items.length
    ? items.map((item) => `
      <article class="summary-item">
        <div class="summary-top">
          <strong>${escapeHtml(item.name)}</strong>
          <span class="pill">${escapeHtml(item.part)}</span>
        </div>
        <div class="summary-meta">${item.sets}セット / ${formatNumber(item.volume)} vol / 最大 ${formatNumber(item.maxWeight)}kg</div>
        <div class="bar-track"><div class="bar-fill" style="width: ${(item.volume / maxVolume) * 100}%"></div></div>
      </article>
    `).join("")
    : `<div class="empty-state">まだ集計できる記録がありません。</div>`;
}

function renderChart() {
  const canvas = elements.weeklyChart;
  const ctx = canvas.getContext("2d");
  const weeks = buildWeeklySeries();
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(320, rect.width) * dpr;
  canvas.height = 230 * dpr;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const width = canvas.width / dpr;
  const height = 230;
  const pad = { top: 20, right: 16, bottom: 34, left: 44 };
  const values = weeks.map((week) => week[chartMetric]);
  const max = Math.max(...values, 1);
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const barW = Math.max(18, plotW / weeks.length - 12);

  ctx.strokeStyle = "#dbe3dd";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, pad.top + plotH);
  ctx.lineTo(width - pad.right, pad.top + plotH);
  ctx.stroke();

  ctx.fillStyle = "#66736c";
  ctx.font = "12px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";
  ctx.fillText(formatNumber(max), 8, pad.top + 5);
  ctx.fillText("0", 26, pad.top + plotH + 4);

  weeks.forEach((week, index) => {
    const x = pad.left + index * (plotW / weeks.length) + 6;
    const h = (week[chartMetric] / max) * (plotH - 8);
    const y = pad.top + plotH - h;
    ctx.fillStyle = chartMetric === "volume" ? "#27745d" : "#bc7b20";
    ctx.fillRect(x, y, barW, h);
    ctx.fillStyle = "#66736c";
    ctx.fillText(week.label, x - 2, height - 10);
  });
}

function buildWeeklySeries() {
  const weeks = [];
  const today = new Date();
  for (let index = 5; index >= 0; index -= 1) {
    const start = startOfWeek(addDays(today, -7 * index));
    const end = addDays(start, 6);
    weeks.push({ start, end, label: `${start.getMonth() + 1}/${start.getDate()}`, volume: 0, sets: 0 });
  }
  state.records.filter((record) => record.exerciseId).forEach((record) => {
    const date = new Date(`${record.date}T00:00:00`);
    const week = weeks.find((item) => date >= item.start && date <= item.end);
    if (!week) return;
    week.volume += recordVolume(record);
    week.sets += 1;
  });
  return weeks;
}

function renderHistory() {
  const query = elements.historySearch.value.trim().toLowerCase();
  const range = elements.historyRange.value;
  const cutoff = range === "all" ? null : addDays(new Date(), -Number(range));
  const grouped = groupRecordsBySession(state.records)
    .filter((session) => {
      if (cutoff && new Date(`${session.date}T00:00:00`) < cutoff) return false;
      const searchText = `${session.session} ${session.condition} ${session.note} ${session.records.map((record) => `${record.exercise} ${record.note}`).join(" ")}`.toLowerCase();
      return !query || searchText.includes(query);
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  elements.historyList.innerHTML = grouped.length
    ? grouped.map((session) => `
      <article class="history-item" data-session-key="${escapeHtml(session.key)}">
        <div class="history-top">
          <div>
            <strong>${formatDisplayDate(session.date)} / ${escapeHtml(session.session)}</strong>
            <div class="history-meta">${escapeHtml(session.condition || "")}${session.note ? ` / ${escapeHtml(session.note)}` : ""}</div>
          </div>
          <span class="pill">${session.records.filter((record) => record.exerciseId).length}セット / ${formatNumber(sum(session.records, recordVolume))} vol</span>
        </div>
        <div class="history-session-edit">
          <label>日付<input class="history-date" type="date" value="${escapeHtml(session.date)}"></label>
          <label>体調<input class="history-condition" type="text" value="${escapeHtml(session.condition || "")}"></label>
          <label>メモ<input class="history-note" type="text" value="${escapeHtml(session.note || "")}"></label>
        </div>
        <div class="history-records">
          ${session.records.map((record) => renderHistoryRecord(record)).join("")}
        </div>
        <div class="history-actions">
          <button class="ghost-button save-history-session" type="button">編集を保存</button>
          <button class="danger-button delete-history-session" type="button">この履歴を削除</button>
        </div>
      </article>
    `).join("")
    : `<div class="empty-state">条件に合う履歴がありません。</div>`;
}

function renderHistoryRecord(record) {
  if (!record.exerciseId) {
    return `
      <div class="history-record" data-record-id="${escapeHtml(record.recordId)}">
        <strong>${escapeHtml(record.exercise || "REST DAY")}</strong>
        <label>備考<input class="history-record-note" type="text" value="${escapeHtml(record.note || "")}"></label>
        <button class="icon-button delete-history-record" type="button" aria-label="行削除">×</button>
      </div>
    `;
  }

  return `
    <div class="history-record" data-record-id="${escapeHtml(record.recordId)}">
      <strong>${escapeHtml(record.exercise)}</strong>
      <label>set<input class="history-set-no" type="number" min="1" step="1" value="${escapeHtml(record.setNo)}"></label>
      <label>kg<input class="history-weight" type="text" inputmode="decimal" value="${escapeHtml(record.weightKg)}"></label>
      <label>回<input class="history-reps" type="number" inputmode="numeric" min="0" step="1" value="${escapeHtml(record.reps)}"></label>
      <label>RIR<input class="history-rir" type="number" inputmode="decimal" min="0" max="10" step="0.5" value="${escapeHtml(record.rir)}"></label>
      <label>備考<input class="history-record-note" type="text" value="${escapeHtml(record.note || "")}"></label>
      <button class="icon-button delete-history-record" type="button" aria-label="行削除">×</button>
    </div>
  `;
}

function handleHistoryClick(event) {
  const deleteSession = event.target.closest(".delete-history-session");
  if (deleteSession) {
    const item = deleteSession.closest(".history-item");
    deleteHistorySession(item.dataset.sessionKey);
    return;
  }

  const saveSession = event.target.closest(".save-history-session");
  if (saveSession) {
    saveHistorySession(saveSession.closest(".history-item"));
    return;
  }

  const deleteRecord = event.target.closest(".delete-history-record");
  if (deleteRecord) {
    deleteHistoryRecord(deleteRecord.closest(".history-record").dataset.recordId);
  }
}

function deleteHistorySession(sessionKey) {
  if (!window.confirm("この日の履歴をアプリ内から削除しますか？")) return;
  state.records = state.records.filter((record) => sessionKeyForRecord(record) !== sessionKey);
  state.pending = state.pending.filter((record) => sessionKeyForRecord(record) !== sessionKey);
  persist();
  renderAll();
}

function deleteHistoryRecord(recordId) {
  if (!window.confirm("このセットをアプリ内から削除しますか？")) return;
  state.records = state.records.filter((record) => record.recordId !== recordId);
  state.pending = state.pending.filter((record) => record.recordId !== recordId);
  persist();
  renderAll();
}

function saveHistorySession(item) {
  const recordIds = [...item.querySelectorAll(".history-record")].map((row) => row.dataset.recordId);
  const date = item.querySelector(".history-date").value;
  const condition = item.querySelector(".history-condition").value.trim();
  const sessionNote = item.querySelector(".history-note").value.trim();

  const updateRecord = (record) => {
    if (!recordIds.includes(record.recordId)) return record;
    const row = item.querySelector(`.history-record[data-record-id="${cssEscape(record.recordId)}"]`);
    return {
      ...record,
      date,
      condition,
      sessionNote,
      setNo: row.querySelector(".history-set-no") ? numberValue(row.querySelector(".history-set-no").value) : record.setNo,
      weightKg: row.querySelector(".history-weight") ? parseWeightInput(row.querySelector(".history-weight").value) : record.weightKg,
      reps: row.querySelector(".history-reps") ? numberValue(row.querySelector(".history-reps").value) : record.reps,
      rir: row.querySelector(".history-rir") && row.querySelector(".history-rir").value !== "" ? numberValue(row.querySelector(".history-rir").value) : "",
      note: row.querySelector(".history-record-note").value.trim()
    };
  };

  state.records = state.records.map(updateRecord);
  state.pending = state.pending.map(updateRecord);
  persist();
  renderAll();
}

function groupRecordsBySession(records) {
  const map = new Map();
  records.forEach((record) => {
    const key = sessionKeyForRecord(record);
    const current = map.get(key) || {
      key,
      date: record.date,
      session: record.session,
      condition: record.condition,
      note: record.sessionNote,
      records: []
    };
    current.records.push(record);
    map.set(key, current);
  });
  return [...map.values()];
}

function renderTemplateList() {
  elements.templateList.innerHTML = getEffectiveTemplates().map((template) => `
    <article class="template-item">
      <div>
        <strong>${escapeHtml(template.name)}</strong>
        <div class="exercise-meta">${template.isRest ? "休養日" : `${template.exercises.length}種目`}</div>
      </div>
      <button class="ghost-button compact edit-template-shortcut" data-template-id="${escapeHtml(template.id)}" type="button">編集</button>
    </article>
  `).join("");
  elements.templateList.querySelectorAll(".edit-template-shortcut").forEach((button) => {
    button.addEventListener("click", () => {
      activeTemplateEditor = button.dataset.templateId;
      elements.templateEditorSelect.value = activeTemplateEditor;
      renderTemplateEditor();
    });
  });
  renderTemplateEditor();
  renderTemplateEditorOptions();
}

function renderPendingList() {
  if (!elements.pendingList) return;
  elements.pendingList.innerHTML = state.pending.length
    ? state.pending.slice(0, 30).map((record) => `
      <article class="pending-item">
        <strong>${escapeHtml(record.date)} / ${escapeHtml(record.session)} / ${escapeHtml(record.exercise)}</strong>
        <div class="exercise-meta">${record.exerciseId ? `${record.setNo}set ${formatRecord(record)}` : "休養日"}</div>
      </article>
    `).join("")
    : `<div class="empty-state">未送信はありません。</div>`;
}

function renderSyncStatus() {
  elements.syncStatus.textContent = `未送信 ${state.pending.length}件`;
}

function saveSettings() {
  state.settings.appsScriptUrl = elements.appsScriptUrl.value.trim();
  persist();
  renderSyncStatus();
}

async function testSheetSync() {
  state.settings.appsScriptUrl = elements.appsScriptUrl.value.trim();
  persist();
  if (!state.settings.appsScriptUrl) {
    elements.syncStatus.textContent = "Apps Script URLを入れてください";
    return;
  }

  const now = new Date();
  const testRow = {
    date: formatDate(now),
    session: "TEST",
    condition: "接続テスト",
    sessionNote: "Training Ledgerからの接続テスト",
    exerciseId: "sheet-sync-test",
    exercise: "接続テスト",
    part: "テスト",
    setNo: 1,
    targetReps: "",
    restMinutes: "",
    weightKg: "",
    reps: "",
    rir: "",
    note: `送信時刻 ${now.toLocaleString("ja-JP")}`
  };

  try {
    elements.syncStatus.textContent = "接続テスト送信中";
    await postRowsToSheet([testRow]);
    elements.syncStatus.textContent = "接続テスト送信済み / シートを確認";
  } catch {
    elements.syncStatus.textContent = "接続テスト失敗 / URLとデプロイを確認";
  }
}

function renderTemplateEditorOptions() {
  const current = elements.templateEditorSelect.value || activeTemplateEditor;
  elements.templateEditorSelect.innerHTML = getEffectiveTemplates()
    .map((template) => `<option value="${escapeHtml(template.id)}">${escapeHtml(template.name)}</option>`)
    .join("");
  activeTemplateEditor = current || sessionOrder[0];
  elements.templateEditorSelect.value = activeTemplateEditor;
}

function renderTemplateEditor() {
  const template = getEffectiveTemplate(activeTemplateEditor);
  if (!template || template.isRest) {
    elements.templateEditList.innerHTML = `<div class="empty-state">休養日は編集する種目がありません。</div>`;
    return;
  }
  elements.templateEditList.innerHTML = template.exercises.map((exercise) => renderTemplateEditorRow(exercise)).join("");
}

function renderTemplateEditorRow(exercise) {
  return `
    <article class="template-edit-row" data-exercise-id="${escapeHtml(exercise.id)}">
      <label>種目<select class="template-exercise-id">${exerciseOptions(exercise.id)}</select></label>
      <label>表示名<input class="template-exercise-name" type="text" value="${escapeHtml(exercise.name)}"></label>
      <label>部位<input class="template-exercise-part" type="text" value="${escapeHtml(exercise.part)}"></label>
      <label>セット数<input class="template-exercise-sets" type="number" min="1" max="8" step="1" value="${escapeHtml(exercise.sets)}"></label>
      <label>目標レップ<input class="template-exercise-reps" type="text" value="${escapeHtml((exercise.targetReps || []).join(" / "))}" placeholder="例: 7-9 / 7-9"></label>
      <label>休憩<input class="template-exercise-rest" type="text" value="${escapeHtml(exercise.rest)}" placeholder="3 or 3-5"></label>
      <label class="wide-field">固定メモ<input class="template-exercise-memo" type="text" value="${escapeHtml(exercise.memo || "")}" placeholder="椅子位置、グリップ、フォームなど"></label>
      <button class="icon-button remove-template-exercise" type="button" aria-label="種目削除">×</button>
    </article>
  `;
}

function exerciseOptions(selectedId) {
  return getExerciseCatalog()
    .map((exercise) => `<option value="${escapeHtml(exercise.id)}" ${exercise.id === selectedId ? "selected" : ""}>${escapeHtml(displayExercise(exercise).name)}</option>`)
    .join("");
}

function handleTemplateEditorChange(event) {
  if (!event.target.classList.contains("template-exercise-id")) return;
  const row = event.target.closest(".template-edit-row");
  const exercise = findExercise(event.target.value);
  row.dataset.exerciseId = exercise.id;
  row.querySelector(".template-exercise-name").value = exercise.name;
  row.querySelector(".template-exercise-part").value = exercise.part;
  row.querySelector(".template-exercise-sets").value = exercise.sets;
  row.querySelector(".template-exercise-reps").value = exercise.targetReps.join(" / ");
  row.querySelector(".template-exercise-rest").value = exercise.rest;
  row.querySelector(".template-exercise-memo").value = exercise.memo || "";
}

function addTemplateEditorRow() {
  const exercise = displayExercise(getExerciseCatalog()[0]);
  elements.templateEditList.insertAdjacentHTML("beforeend", renderTemplateEditorRow(exercise));
}

function resetTemplateEdit() {
  if (!window.confirm("このテンプレートの編集内容を元に戻しますか？")) return;
  if (hasAnyTodayInput() && !window.confirm("本日入力の未保存内容が消える可能性があります。続けますか？")) return;
  delete state.templateOverrides[activeTemplateEditor];
  persist();
  renderTemplateOptions();
  renderSelectedTemplate();
  renderAll();
}

function saveTemplateEdit() {
  const base = getTemplate(activeTemplateEditor);
  if (!base || base.isRest) return;
  if (hasAnyTodayInput() && !window.confirm("本日入力の未保存内容が消える可能性があります。テンプレを保存しますか？")) return;
  const editedExercises = [...elements.templateEditList.querySelectorAll(".template-edit-row")].map((row) => {
    const sets = Math.max(1, numberValue(row.querySelector(".template-exercise-sets").value) || 1);
    const targetReps = normalizeTargetReps(row.querySelector(".template-exercise-reps").value, sets);
    const id = row.querySelector(".template-exercise-id").value;
    return {
      id,
      name: row.querySelector(".template-exercise-name").value.trim() || findBaseExercise(id).name,
      part: row.querySelector(".template-exercise-part").value.trim() || findBaseExercise(id).part,
      sets,
      targetReps,
      rest: row.querySelector(".template-exercise-rest").value.trim() || "3",
      memo: row.querySelector(".template-exercise-memo").value.trim()
    };
  });

  state.templateOverrides[activeTemplateEditor] = {
    id: base.id,
    name: base.name,
    exercises: editedExercises
  };
  persist();
  renderTemplateOptions();
  renderSelectedTemplate();
  renderAll();
}

function exportCsv() {
  const header = ["date", "session", "condition", "session_note", "exercise", "part", "set_no", "target_reps", "rest_minutes", "weight_kg", "reps", "rir", "note"];
  const rows = state.records.map((record) => [
    record.date,
    record.session,
    record.condition,
    record.sessionNote,
    record.exercise,
    record.part,
    record.setNo,
    record.targetReps,
    record.restMinutes,
    record.weightKg,
    record.reps,
    record.rir,
    record.note
  ]);
  const csv = [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `training-ledger-${formatDate(new Date())}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function startTimer() {
  if (timer.running) return;
  if (timer.remaining <= 0) resetTimerFromInput();
  timer.running = true;
  timer.intervalId = window.setInterval(() => {
    timer.remaining = Math.max(0, timer.remaining - 1);
    renderTimer();
    if (timer.remaining <= 0) {
      pauseTimer();
      vibrate();
    }
  }, 1000);
}

function pauseTimer() {
  timer.running = false;
  window.clearInterval(timer.intervalId);
}

function resetTimerFromInput() {
  pauseTimer();
  timer.total = Math.max(10, numberValue(elements.timerSeconds.value) || 180);
  timer.remaining = timer.total;
  renderTimer();
}

function renderTimer() {
  const minutes = Math.floor(timer.remaining / 60);
  const seconds = timer.remaining % 60;
  elements.timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function vibrate() {
  if ("vibrate" in navigator) navigator.vibrate([250, 120, 250]);
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      return {
        records: normalizeRecords(migrateHistoricalDates(parsed.records?.length ? parsed.records : window.TRAINING_LEDGER_SEED_RECORDS || [])),
        pending: normalizeRecords(migrateHistoricalDates(parsed.pending || [])),
        exerciseOverrides: parsed.exerciseOverrides || {},
        templateOverrides: parsed.templateOverrides || {},
        settings: parsed.settings || { appsScriptUrl: "" }
      };
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
  return {
    records: normalizeRecords(migrateHistoricalDates(window.TRAINING_LEDGER_SEED_RECORDS || [])),
    pending: [],
    exerciseOverrides: {},
    templateOverrides: {},
    settings: { appsScriptUrl: "" }
  };
}

function normalizeRecords(records) {
  return records.map((record) => {
    const exercise = record.exercise || "";
    const rawSetNo = record.setNo ?? record.set_no ?? "";
    const normalized = {
      ...record,
      sessionNote: record.sessionNote ?? record.session_note ?? "",
      setNo: rawSetNo === "" ? "" : numberValue(rawSetNo),
      targetReps: record.targetReps ?? record.target_reps ?? "",
      restMinutes: record.restMinutes ?? record.rest_minutes ?? "",
      weightKg: record.weightKg ?? record.weight_kg ?? "",
      sourceImage: record.sourceImage ?? record.source_image ?? "",
      exerciseId: exercise === "REST DAY" ? "" : record.exerciseId || guessExerciseId(exercise),
      recordId: record.recordId || createRecordId(record)
    };
    return normalized;
  });
}

function migrateHistoricalDates(records) {
  return records.map((record) => {
    const sourceImage = record.sourceImage || record.source_image;
    const fix = historicalDateFixes[sourceImage];
    if (!fix || record.date !== fix.from) return record;
    return { ...record, date: fix.to };
  });
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getTemplate(id) {
  return templates.find((template) => template.id === id) || templates[0];
}

function getEffectiveTemplates() {
  return templates.map((template) => getEffectiveTemplate(template.id));
}

function getEffectiveTemplate(id) {
  const base = getTemplate(id);
  const override = state.templateOverrides?.[base.id];
  if (!override || base.isRest) return base;
  return {
    ...base,
    name: override.name || base.name,
    exercises: (override.exercises || base.exercises).map((exercise) => displayExercise({
      ...exercise,
      targetReps: Array.isArray(exercise.targetReps) ? exercise.targetReps : normalizeTargetReps(exercise.targetReps, exercise.sets),
      sets: Number(exercise.sets) || 1
    }))
  };
}

function findExercise(id) {
  return displayExercise(findBaseExercise(id));
}

function findBaseExercise(id) {
  return getExerciseCatalog().find((exercise) => exercise.id === id) || getExerciseCatalog()[0];
}

function getExerciseCatalog() {
  return buildExerciseCatalog();
}

function displayExercise(exercise) {
  const override = state.exerciseOverrides?.[exercise.id] || {};
  return {
    ...exercise,
    name: override.name || exercise.name,
    part: override.part || exercise.part,
    memo: exercise.memo ?? ""
  };
}

function guessExerciseId(name) {
  if (!name) return "";
  const normalized = normalizeName(name);
  const aliases = {
    bp: "bench-press",
    "ベンチプレス": "bench-press",
    "レッグレイズ": "hanging-leg-raise",
    "カーフ": "calf-raise",
    "Yレイズ": "cable-raise",
    "ケーブルYレイズ": "cable-raise",
    "サイドレイズ": "db-side-raise",
    "プレスダウン": "rope-pressdown",
    "ストレートバーロウ": "straight-bar-seated-row",
    "ワイドプルダウン": "wide-grip-pulldown",
    "プリーチャーカール": "db-preacher-curl",
    "ハンマーカール": "db-hammer-curl"
  };
  if (aliases[name] || aliases[normalized]) return aliases[name] || aliases[normalized];
  const all = templates.flatMap((template) => template.exercises);
  const found = all.find((exercise) => normalizeName(exercise.name) === normalized);
  return found ? found.id : normalized.replace(/[^a-z0-9一-龠ぁ-んァ-ンー]/gi, "-").toLowerCase();
}

function recordVolume(record) {
  return (Number(record.weightKg) || 0) * (Number(record.reps) || 0);
}

function restToSeconds(rest) {
  const first = Number(String(rest).split("-")[0]);
  return Number.isFinite(first) ? first * 60 : 180;
}

function formatRecord(record) {
  const parts = [];
  if (record.weightKg || record.weightKg === 0) parts.push(formatWeight(record.weightKg));
  if (record.reps || record.reps === 0) parts.push(`${record.reps}回`);
  if (record.rir || record.rir === 0) parts.push(`RIR${record.rir}`);
  if (record.note) parts.push(record.note);
  return parts.join(" / ");
}

function formatWeight(value) {
  const number = Number(value);
  return Number.isFinite(number) ? `${formatNumber(number)}kg` : String(value || "-");
}

function numberValue(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
}

function parseWeightInput(value) {
  const text = String(value ?? "").trim();
  if (text === "") return "";
  const number = Number(text);
  return Number.isFinite(number) ? number : text;
}

function sum(items, selector) {
  return items.reduce((total, item) => total + selector(item), 0);
}

function sessionKeyForRecord(record) {
  return record.sessionId || `${record.date}-${record.session}`;
}

function createSessionId(templateId) {
  return `session-${formatDate(new Date())}-${templateId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function createRecordId(record = {}) {
  const seed = [
    record.date,
    record.session,
    record.exercise || record.exerciseId,
    record.setNo || record.set_no,
    record.weightKg || record.weight_kg,
    record.reps,
    record.sourceImage || record.source_image,
    Date.now(),
    Math.random()
  ].join("|");
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = ((hash << 5) - hash + seed.charCodeAt(index)) | 0;
  }
  return `rec-${Math.abs(hash).toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function normalizeTargetReps(value, sets) {
  const parts = Array.isArray(value)
    ? value
    : String(value || "").split(/[\/,、]/).map((item) => item.trim()).filter(Boolean);
  const fallback = parts[0] || "";
  return Array.from({ length: sets }, (_, index) => parts[index] || fallback);
}

function parseTargetRange(value) {
  if (!value) return null;
  const numbers = String(value).match(/\d+(\.\d+)?/g);
  if (!numbers?.length) return null;
  const min = Number(numbers[0]);
  const max = Number(numbers[1] || numbers[0]);
  return { min, max };
}

function formatSigned(value) {
  if (!Number.isFinite(value)) return "±0";
  if (value > 0) return `+${formatNumber(value)}`;
  if (value < 0) return formatNumber(value);
  return "±0";
}

function normalizeName(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, "");
}

function cssEscape(value) {
  if (window.CSS?.escape) return CSS.escape(value);
  return String(value).replace(/["\\]/g, "\\$&");
}

function setText(selector, value) {
  document.querySelector(selector).textContent = value;
}

function formatNumber(value) {
  return new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 1 }).format(value);
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(value) {
  return new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
    weekday: "short"
  }).format(new Date(`${value}T00:00:00`));
}

function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function startOfWeek(date) {
  const copy = new Date(date);
  const day = copy.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  copy.setDate(copy.getDate() + diff);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}
