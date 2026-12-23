
const STORAGE_KEY = "uacj_psicologia_planner_v1";
const SYNC_UPDATED_AT_KEY = "uacj_psicologia_planner_v1_updated_at";
const CLOUD_AUTH_MARKER_KEY = "uacj_psicologia_planner_v1_cloud_auth";
const PENDING_EMPTY_RESET_KEY = "uacj_psicologia_planner_v1_cloud_reset_pending";
const IDB_NAME = "psicologia_uacj_db";
const IDB_STORE = "app_state";
const DAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
const DAYS_SHORT = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const TAB_ORDER = ["today", "map", "planner", "current", "tasks"];

const TOTAL_CREDITS_PLAN = 381;
const OBLIGATORY_CREDITS_PLAN = 333;
const OPTATIVE_CREDITS_PLAN = 48;
const MAX_SEMESTER_CREDITS = 52;

const BASE_COURSES = [
  // NIVEL PRINCIPIANTE
  { id: "psicologia-general", code: "PSI-P101", name: "Psicología General", credits: 8, type: "Obligatoria", level: "Principiante", col: 1, prereqs: [] },
  { id: "neuroanatomia", code: "PSI-P102", name: "Neuroanatomía", credits: 8, type: "Obligatoria", level: "Principiante", col: 1, prereqs: [] },
  { id: "teoria-conocimiento", code: "PSI-P103", name: "Introducción a la Teoría del Conocimiento", credits: 8, type: "Obligatoria", level: "Principiante", col: 1, prereqs: [] },
  { id: "bases-biologicas", code: "PSI-P104", name: "Bases Biológicas de la Conducta", credits: 8, type: "Obligatoria", level: "Principiante", col: 1, prereqs: [] },
  { id: "ingles-1", code: "ING-101", name: "Inglés Comunicativo I", credits: 5, type: "Obligatoria", level: "Principiante", col: 1, prereqs: [] },
  { id: "optativa-1", code: "OPT-01", name: "Optativa I (Nivel Principiante)", credits: 8, type: "Optativa", level: "Principiante", col: 1, prereqs: [], note: "Bloque electivo (48 créd. totales)" },

  { id: "medicion-1", code: "PSI-P201", name: "Medición en Psicología I", credits: 8, type: "Obligatoria", level: "Principiante", col: 2, prereqs: [] },
  { id: "sensopercepcion", code: "PSI-P202", name: "Sensopercepción", credits: 8, type: "Obligatoria", level: "Principiante", col: 2, prereqs: ["neuroanatomia"] },
  { id: "cultura-sociedad", code: "PSI-P203", name: "Cultura y Sociedad Mexicana", credits: 8, type: "Obligatoria", level: "Principiante", col: 2, prereqs: [] },
  { id: "motivacion-emocion", code: "PSI-P204", name: "Motivación y Emoción", credits: 8, type: "Obligatoria", level: "Principiante", col: 2, prereqs: [] },
  { id: "ingles-2", code: "ING-102", name: "Inglés Comunicativo II", credits: 5, type: "Obligatoria", level: "Principiante", col: 2, prereqs: ["ingles-1"] },
  { id: "competencias-comunicativas", code: "HUM-201", name: "Competencias Comunicativas con Enfoque de Género", credits: 8, type: "Obligatoria", level: "Principiante", col: 2, prereqs: [] },

  { id: "medicion-2", code: "PSI-P301", name: "Medición en Psicología II", credits: 8, type: "Obligatoria", level: "Principiante", col: 3, prereqs: ["medicion-1"] },
  { id: "desarrollo-psicologico", code: "PSI-P302", name: "Desarrollo Psicológico", credits: 8, type: "Obligatoria", level: "Principiante", col: 3, prereqs: [] },
  { id: "corrientes-contemporaneas", code: "PSI-P303", name: "Corrientes Contemporáneas de la Psicología", credits: 8, type: "Obligatoria", level: "Principiante", col: 3, prereqs: [] },
  { id: "procesos-aprendizaje", code: "PSI-P304", name: "Procesos de Aprendizaje", credits: 8, type: "Obligatoria", level: "Principiante", col: 3, prereqs: ["psicologia-general", "bases-biologicas"] },
  { id: "ingles-3", code: "ING-103", name: "Inglés Comunicativo III", credits: 5, type: "Obligatoria", level: "Principiante", col: 3, prereqs: ["ingles-2"] },
  { id: "pensamiento-lenguaje", code: "PSI-P305", name: "Pensamiento y Lenguaje", credits: 8, type: "Obligatoria", level: "Principiante", col: 3, prereqs: ["psicologia-general", "bases-biologicas"] },

  // NIVEL INTERMEDIO
  { id: "medicion-3", code: "PSI-I401", name: "Medición en Psicología III", credits: 8, type: "Obligatoria", level: "Intermedio", col: 1, prereqs: ["medicion-2"] },
  { id: "etica", code: "PSI-I402", name: "Ética", credits: 8, type: "Obligatoria", level: "Intermedio", col: 1, prereqs: [] },
  { id: "psicologia-social", code: "PSI-I403", name: "Psicología Social", credits: 8, type: "Obligatoria", level: "Intermedio", col: 1, prereqs: ["psicologia-general", "medicion-2"] },
  { id: "competencias-desarrollo", code: "HUM-401", name: "Competencias para el Desarrollo Humano Sustentable", credits: 8, type: "Obligatoria", level: "Intermedio", col: 1, prereqs: ["competencias-comunicativas"] },
  { id: "pensamiento-critico", code: "PSI-I404", name: "Pensamiento Crítico y Creativo", credits: 8, type: "Obligatoria", level: "Intermedio", col: 1, prereqs: ["procesos-aprendizaje", "pensamiento-lenguaje"] },
  { id: "optativa-2", code: "OPT-02", name: "Optativa II (Nivel Intermedio)", credits: 8, type: "Optativa", level: "Intermedio", col: 1, prereqs: [], note: "Bloque electivo (48 créd. totales)" },

  { id: "psicometria", code: "PSI-I501", name: "Psicometría", credits: 8, type: "Obligatoria", level: "Intermedio", col: 2, prereqs: ["medicion-3", "etica"] },
  { id: "psicopatologia", code: "PSI-I502", name: "Psicopatología", credits: 8, type: "Obligatoria", level: "Intermedio", col: 2, prereqs: ["procesos-aprendizaje", "motivacion-emocion", "pensamiento-lenguaje"] },
  { id: "entrevista-psicologica", code: "PSI-I503", name: "Entrevista Psicológica", credits: 8, type: "Obligatoria", level: "Intermedio", col: 2, prereqs: ["medicion-3"] },
  { id: "psicologia-experimental", code: "PSI-I504", name: "Psicología Experimental", credits: 8, type: "Obligatoria", level: "Intermedio", col: 2, prereqs: ["procesos-aprendizaje", "medicion-3"] },
  { id: "metodologia-ciencias-sociales", code: "PSI-I505", name: "Metodología de las Ciencias Sociales", credits: 8, type: "Obligatoria", level: "Intermedio", col: 2, prereqs: [] },
  { id: "optativa-3", code: "OPT-03", name: "Optativa III (Nivel Intermedio)", credits: 8, type: "Optativa", level: "Intermedio", col: 2, prereqs: [], note: "Bloque electivo (48 créd. totales)" },

  { id: "psicologia-clinica", code: "PSI-I602", name: "Psicología Clínica", credits: 8, type: "Obligatoria", level: "Intermedio", col: 3, prereqs: ["psicopatologia", "psicometria", "entrevista-psicologica"] },
  { id: "psicologia-educativa", code: "PSI-I603", name: "Psicología Educativa", credits: 8, type: "Obligatoria", level: "Intermedio", col: 3, prereqs: ["desarrollo-psicologico", "procesos-aprendizaje", "psicometria"] },
  { id: "psicologia-organizacional", code: "PSI-I604", name: "Psicología Organizacional", credits: 8, type: "Obligatoria", level: "Intermedio", col: 3, prereqs: ["psicologia-social", "entrevista-psicologica"] },
  { id: "psicologia-transcultural", code: "PSI-I605", name: "Psicología Transcultural", credits: 8, type: "Obligatoria", level: "Intermedio", col: 3, prereqs: ["cultura-sociedad", "psicologia-social"] },
  { id: "topicos-psicologia-1", code: "PSI-I606", name: "Tópicos en Psicología I", credits: 8, type: "Obligatoria", level: "Intermedio", col: 3, minCredits: 200, prereqs: [], note: "Mín. 200 créditos aprobados" },
  { id: "servicio-social", code: "PSI-I607", name: "Servicio Social", credits: 6, type: "Obligatoria", level: "Intermedio", col: 3, minLevel: "Intermedio", prereqs: [], note: "A partir de nivel intermedio" },

  // NIVEL AVANZADO
  { id: "practicas-profesionales-1", code: "PSI-A701", name: "Prácticas I", credits: 6, type: "Obligatoria", level: "Avanzado", col: 1, prereqs: ["psicologia-clinica", "psicologia-educativa", "psicologia-organizacional"] },
  { id: "topicos-psicologia-2", code: "PSI-A702", name: "Tópicos en Psicología II", credits: 8, type: "Obligatoria", level: "Avanzado", col: 1, prereqs: ["topicos-psicologia-1"] },
  { id: "psicoterapia", code: "PSI-A703", name: "Psicoterapia", credits: 8, type: "Obligatoria", level: "Avanzado", col: 1, prereqs: ["psicologia-clinica", "psicologia-experimental", "entrevista-psicologica", "psicologia-educativa", "psicologia-organizacional"] },
  { id: "competencias-ciudadania", code: "HUM-701", name: "Competencias para el Ejercicio de la Ciudadanía", credits: 10, type: "Obligatoria", level: "Avanzado", col: 1, prereqs: ["competencias-desarrollo"] },

  { id: "practicas-profesionales-2", code: "PSI-A801", name: "Prácticas II", credits: 6, type: "Obligatoria", level: "Avanzado", col: 2, prereqs: ["practicas-profesionales-1"] },
  { id: "modificacion-conducta", code: "PSI-A802", name: "Modificación de Conducta", credits: 8, type: "Obligatoria", level: "Avanzado", col: 2, prereqs: ["psicologia-clinica"] },
  { id: "seminario-investigacion-1", code: "PSI-A803", name: "Seminario de Investigación I", credits: 10, type: "Obligatoria", level: "Avanzado", col: 2, prereqs: ["teoria-conocimiento", "medicion-3", "psicologia-educativa", "metodologia-ciencias-sociales", "competencias-comunicativas", "psicologia-experimental", "psicometria"] },
  { id: "optativa-4", code: "OPT-04", name: "Optativa IV (Nivel Avanzado)", credits: 8, type: "Optativa", level: "Avanzado", col: 2, prereqs: [], note: "Bloque electivo (48 créd. totales)" },

  { id: "practicas-profesionales-3", code: "PSI-A901", name: "Prácticas III", credits: 6, type: "Obligatoria", level: "Avanzado", col: 3, prereqs: ["practicas-profesionales-2"] },
  { id: "intervencion-comunitaria", code: "PSI-A902", name: "Intervención Comunitaria", credits: 8, type: "Obligatoria", level: "Avanzado", col: 3, prereqs: ["psicologia-social", "psicologia-experimental", "modificacion-conducta"] },
  { id: "seminario-investigacion-2", code: "PSI-A903", name: "Seminario de Investigación II", credits: 10, type: "Obligatoria", level: "Avanzado", col: 3, prereqs: ["seminario-investigacion-1"] },
  { id: "optativa-5", code: "OPT-05", name: "Optativa V (Nivel Avanzado)", credits: 8, type: "Optativa", level: "Avanzado", col: 3, prereqs: [], note: "Bloque electivo (48 créd. totales)" },
  { id: "optativa-6", code: "OPT-06", name: "Optativa VI (Complementaria)", credits: 8, type: "Optativa", level: "Avanzado", col: 3, prereqs: [], note: "Bloque electivo (48 créd. totales)" }
];

let COURSES = BASE_COURSES.map(c => ({ ...c }));

const PSYCH_QUOTES = [
  "«Conoce todas las teorías, domina todas las técnicas, pero al tocar un alma humana sé apenas otra alma humana.» — Carl Jung",
  "«La curiosa paradoja es que cuando me acepto tal como soy, entonces puedo cambiar.» — Carl Rogers",
  "«El aprendizaje es experiencia, todo lo demás es información.» — Albert Einstein",
  "«Cada paso constante en tu mapa curricular es una herramienta más para acompañar a otros.»",
  "«Organizar tu mente y tus tiempos también es autocuidado profesional.»"
];

function escapeHtml(str) {
  if (str === null || str === undefined) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDateTime(dtStr) {
  if (!dtStr) return "";
  const d = new Date(dtStr);
  if (isNaN(d.getTime())) return dtStr;
  return d.toLocaleDateString("es-MX", { day: "2-digit", month: "short" }) + " " +
         d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function getModalityMeta(modality) {
  if (modality === "virtual") {
    return { key: "virtual", label: "Campus Virtual", short: "Virtual", icon: "🌐", isAsync: true };
  }
  if (modality === "teams") {
    return { key: "teams", label: "Teams (Remota)", short: "Teams", icon: "💻", isAsync: false };
  }
  return { key: "presencial", label: "Presencial", short: "Presencial", icon: "🏫", isAsync: false };
}

function defaultState() {
  return {
    studentInfo: { name: "", matricula: "", email: "", prompted: false, promptedAt: 0, skippedAt: 0 },
    semesterPeriod: { label: "", startDate: "", endDate: "" },
    approvedIds: [],
    currentIds: [],
    plannedIds: [],
    failedIds: [],
    grades: {},
    courseOverrides: {},
    customCourses: [],
    candidateGroups: {},
    scheduleOptions: [
      { id: "opt-1", name: "Opción A", selections: {} },
      { id: "opt-2", name: "Opción B", selections: {} }
    ],
    activeOptionId: "opt-1",
    currentSchedule: [],
    tasks: [],
    hours: { practicasDone: 0, practicasGoal: 240, servicioDone: 0, servicioGoal: 480 },
    settings: { theme: "default", darkMode: false, notifyBeforeMin: 60, notifyNextClass: true }
  };
}


function makeSafeId(raw, fallbackPrefix, used) {
  let id = String(raw ?? "").trim().replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  if (!id) id = fallbackPrefix;
  let candidate = id;
  let n = 2;
  while (used.has(candidate)) candidate = id + "-" + (n++);
  used.add(candidate);
  return candidate;
}

function sanitizeImportedState(s) {
  if (!s || typeof s !== "object") return s;
  const used = new Set(BASE_COURSES.map(c => c.id));
  const courseIdMap = new Map(BASE_COURSES.map(c => [c.id, c.id]));

  s.customCourses = (Array.isArray(s.customCourses) ? s.customCourses : []).map((c, i) => {
    const oldId = String(c?.id ?? "");
    const newId = makeSafeId(oldId, "custom-" + (i + 1), used);
    if (oldId) courseIdMap.set(oldId, newId);
    return {
      ...c,
      id: newId,
      name: String(c?.name || "Materia personalizada"),
      code: String(c?.code || "OPT-EXT"),
      credits: Math.min(30, Math.max(1, parseInt(c?.credits, 10) || 8)),
      type: c?.type === "Obligatoria" ? "Obligatoria" : "Optativa",
      level: ["Principiante", "Intermedio", "Avanzado"].includes(c?.level) ? c.level : "Avanzado",
      col: Math.min(3, Math.max(1, parseInt(c?.col, 10) || 3)),
      prereqs: Array.isArray(c?.prereqs) ? c.prereqs.map(x => String(x)) : []
    };
  });
  const mapCourseId = (id) => courseIdMap.get(String(id)) || makeSafeId(id, "course", new Set());
  s.customCourses.forEach(c => { c.prereqs = c.prereqs.map(mapCourseId); });

  ["approvedIds", "currentIds", "plannedIds", "failedIds"].forEach(k => {
    s[k] = [...new Set((Array.isArray(s[k]) ? s[k] : []).map(mapCourseId))];
  });
  const remapKeys = (obj) => {
    const out = {};
    if (obj && typeof obj === "object") Object.entries(obj).forEach(([k, v]) => { out[mapCourseId(k)] = v; });
    return out;
  };
  s.grades = remapKeys(s.grades);
  s.courseOverrides = remapKeys(s.courseOverrides);

  const groupUsed = new Set();
  const groupIdMap = new Map();
  const cleanGroups = {};
  if (s.candidateGroups && typeof s.candidateGroups === "object") {
    Object.entries(s.candidateGroups).forEach(([cid, list]) => {
      cleanGroups[mapCourseId(cid)] = (Array.isArray(list) ? list : []).map((g, i) => {
        const oldId = String(g?.id ?? "");
        const newId = makeSafeId(oldId, "grp-" + (i + 1), groupUsed);
        if (oldId) groupIdMap.set(oldId, newId);
        return { ...g, id: newId };
      });
    });
  }
  s.candidateGroups = cleanGroups;

  s.currentSchedule = (Array.isArray(s.currentSchedule) ? s.currentSchedule : []).map(item => ({
    ...item, courseId: mapCourseId(item?.courseId)
  }));

  const taskUsed = new Set();
  s.tasks = (Array.isArray(s.tasks) ? s.tasks : []).map((t, i) => ({
    ...t,
    id: makeSafeId(t?.id, "task-" + (i + 1), taskUsed),
    courseId: t?.courseId ? mapCourseId(t.courseId) : ""
  }));

  const optUsed = new Set();
  const optIdMap = new Map();
  s.scheduleOptions = (Array.isArray(s.scheduleOptions) ? s.scheduleOptions : []).map((o, i) => {
    const oldId = String(o?.id ?? "");
    const newId = makeSafeId(oldId, "opt-" + (i + 1), optUsed);
    if (oldId) optIdMap.set(oldId, newId);
    const selections = {};
    if (o?.selections && typeof o.selections === "object") {
      Object.entries(o.selections).forEach(([cid, gid]) => {
        selections[mapCourseId(cid)] = groupIdMap.get(String(gid)) || makeSafeId(gid, "grp", new Set());
      });
    }
    return { ...o, id: newId, selections };
  });
  if (s.activeOptionId) s.activeOptionId = optIdMap.get(String(s.activeOptionId)) || s.activeOptionId;
  return s;
}

function normalizeDecodedState(parsed) {
  if (!parsed || typeof parsed !== "object") return null;
  if (parsed.v === 1 && Array.isArray(parsed.a)) {
    const resolveId = (val) => (typeof val === "number" && BASE_COURSES[val]) ? BASE_COURSES[val].id : String(val);
    const grades = {};
    if (parsed.g && typeof parsed.g === "object") {
      Object.entries(parsed.g).forEach(([k, v]) => {
        const idx = Number(k);
        const cid = (!Number.isNaN(idx) && BASE_COURSES[idx]) ? BASE_COURSES[idx].id : k;
        grades[cid] = v;
      });
    }
    const hArr = Array.isArray(parsed.h) ? parsed.h : [0, 240, 0, 480];
    const tasks = Array.isArray(parsed.t) ? parsed.t.map((row, i) => ({
      id: "t-sync-" + i + "-" + Date.now(),
      title: String(row[0] || "Tarea"),
      courseId: row[1] !== "" && row[1] !== undefined ? resolveId(row[1]) : "",
      due: String(row[2] || ""),
      done: !!row[3],
      priority: String(row[4] || "media"),
      notes: String(row[5] || ""),
      remind: row[6] !== undefined ? !!row[6] : true,
      notified: false
    })) : [];
    const currentSchedule = Array.isArray(parsed.cs) ? parsed.cs.map(item => ({
      courseId: resolveId(item[0]),
      modality: String(item[1] || "presencial"),
      teacher: String(item[2] || ""),
      room: String(item[3] || ""),
      slots: Array.isArray(item[4]) ? item[4].map(sl => ({
        day: typeof sl[0] === "number" ? (DAYS[sl[0]] || "Lunes") : String(sl[0] || "Lunes"),
        start: String(sl[1] || "08:00"),
        end: String(sl[2] || "10:00")
      })) : []
    })) : [];
    const courseOverrides = {};
    if (parsed.ov && typeof parsed.ov === "object") {
      Object.entries(parsed.ov).forEach(([k, v]) => {
        const cid = resolveId(Number.isNaN(Number(k)) ? k : Number(k));
        if (v && typeof v === "object") courseOverrides[cid] = { ...v };
      });
    }
    const customCourses = Array.isArray(parsed.cc) ? parsed.cc.map(c => ({ ...c })) : [];
    const candidateGroups = {};
    if (parsed.cg && typeof parsed.cg === "object") {
      Object.entries(parsed.cg).forEach(([k, list]) => {
        const cid = resolveId(Number.isNaN(Number(k)) ? k : Number(k));
        if (Array.isArray(list)) {
          candidateGroups[cid] = list.map(g => ({
            id: String(g[0] || ("grp-" + Math.random())),
            modality: String(g[1] || "presencial"),
            teacher: String(g[2] || ""),
            room: String(g[3] || ""),
            slots: Array.isArray(g[4]) ? g[4].map(sl => ({
              day: typeof sl[0] === "number" ? (DAYS[sl[0]] || "Lunes") : String(sl[0] || "Lunes"),
              start: String(sl[1] || "08:00"),
              end: String(sl[2] || "10:00")
            })) : []
          }));
        }
      });
    }
    const semesterPeriod = Array.isArray(parsed.sp)
      ? { label: String(parsed.sp[0] || ""), startDate: String(parsed.sp[1] || ""), endDate: String(parsed.sp[2] || "") }
      : defaultState().semesterPeriod;

    const scheduleOptions = Array.isArray(parsed.so) && parsed.so.length
      ? parsed.so.map((row, i) => {
          const selections = {};
          if (row[2] && typeof row[2] === "object") {
            Object.entries(row[2]).forEach(([cid, gid]) => {
              selections[resolveId(Number.isNaN(Number(cid)) ? cid : Number(cid))] = String(gid);
            });
          }
          return { id: String(row[0] || ("opt-" + (i + 1))), name: String(row[1] || ("Opción " + (i + 1))), selections };
        })
      : defaultState().scheduleOptions;
    return sanitizeImportedState({
      ...defaultState(),
      studentInfo: { ...defaultState().studentInfo, ...(parsed.si && typeof parsed.si === "object" ? parsed.si : {}) },
      settings: { ...defaultState().settings, ...(parsed.st && typeof parsed.st === "object" ? parsed.st : {}) },
      scheduleOptions,
      activeOptionId: String(parsed.ao || scheduleOptions[0].id),
      semesterPeriod,
      approvedIds: parsed.a.map(resolveId),
      currentIds: Array.isArray(parsed.c) ? parsed.c.map(resolveId) : [],
      plannedIds: Array.isArray(parsed.p) ? parsed.p.map(resolveId) : [],
      failedIds: Array.isArray(parsed.f) ? parsed.f.map(resolveId) : [],
      grades,
      courseOverrides,
      customCourses,
      candidateGroups,
      currentSchedule,
      hours: {
        practicasDone: Number(hArr[0]) || 0,
        practicasGoal: Number(hArr[1]) || 240,
        servicioDone: Number(hArr[2]) || 0,
        servicioGoal: Number(hArr[3]) || 480
      },
      tasks
    });
  }
  if (Array.isArray(parsed.approvedIds)) {
    const base = { ...defaultState(), ...parsed };
    base.settings = { ...defaultState().settings, ...(parsed.settings || {}) };
    base.hours = { ...defaultState().hours, ...(parsed.hours || {}) };
    base.studentInfo = { ...defaultState().studentInfo, ...(parsed.studentInfo || {}) };
    base.semesterPeriod = { ...defaultState().semesterPeriod, ...(parsed.semesterPeriod || {}) };
    if (!Array.isArray(base.scheduleOptions) || !base.scheduleOptions.length) {
      base.scheduleOptions = [{ id: "opt-1", name: "Opción A", selections: {} }];
    }
    if (!base.activeOptionId) base.activeOptionId = base.scheduleOptions[0].id;
    return sanitizeImportedState(base);
  }
  return null;
}

function decodeSyncPayload(rawInput) {
  if (!rawInput) return null;
  let clean = String(rawInput).trim().replace(/^["'“”]+|["'“”]+$/g, "").trim();
  const hashIdx = clean.indexOf("#data=");
  if (hashIdx !== -1) clean = clean.slice(hashIdx + 6);
  const queryIdx = clean.indexOf("?data=");
  if (queryIdx !== -1) clean = clean.slice(queryIdx + 6);
  if (clean.startsWith("{")) {
    try { return normalizeDecodedState(JSON.parse(clean)); } catch (e) {}
  }
  clean = clean.replace(/\s+/g, "");
  if (clean.startsWith("U1:")) clean = clean.slice(3);
  try { clean = decodeURIComponent(clean); } catch (e) {}
  try {
    let b64 = clean.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) b64 += "=";
    const jsonStr = decodeURIComponent(escape(atob(b64)));
    return normalizeDecodedState(JSON.parse(jsonStr));
  } catch (e) {
    return null;
  }
}

function loadInitialState() {
  try {
    if (window.location.hash && window.location.hash.startsWith("#data=")) {
      const fromUrl = decodeSyncPayload(window.location.hash);
      history.replaceState(null, "", window.location.pathname + window.location.search);
      if (fromUrl) {
        const existingRaw = localStorage.getItem(STORAGE_KEY);
        const accepted = window.confirm("Este enlace trae un progreso para importar. ¿Quieres reemplazar tu progreso actual? Se guardará una copia de respaldo de lo que tienes ahora.");
        if (accepted) {
          if (existingRaw) localStorage.setItem(STORAGE_KEY + "_backup_before_import", existingRaw);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
          return fromUrl;
        }
        if (existingRaw) {
          const existing = normalizeDecodedState(JSON.parse(existingRaw));
          if (existing) return existing;
        }
        return defaultState();
      }
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = normalizeDecodedState(JSON.parse(raw));
    return parsed || defaultState();
  } catch (e) {
    return defaultState();
  }
}

let state = loadInitialState();

function rebuildCoursesCatalog() {
  const overrides = state.courseOverrides || {};
  const customs = Array.isArray(state.customCourses) ? state.customCourses : [];
  COURSES = BASE_COURSES.map(c => ({ ...c, ...(overrides[c.id] || {}) }));
  customs.forEach(cc => {
    if (!COURSES.some(x => x.id === cc.id)) COURSES.push({ ...cc });
  });
}
rebuildCoursesCatalog();

let currentTab = "map";
let selectedLevel = "Todos";
let mapStatusFilter = "all";
let mapOrientation = "horizontal";
let selectedMatrixCourseId = null;
let searchQuery = "";
let plannerCourseId = "";
let plannerFormOpen = false;
let plannerGroupDraft = {
  editingGroupId: null,
  modality: "presencial",
  teacher: "",
  room: "",
  scheduleMode: "same",
  days: ["Lunes", "Miércoles"],
  start: "08:00",
  end: "10:00",
  perDaySlots: {
    "Lunes": { start: "08:00", end: "10:00" },
    "Miércoles": { start: "08:00", end: "10:00" }
  }
};
let currentCalMode = "agenda";
let monthViewCursor = null;
let monthViewDir = 0;
let monthAnimateNext = true;
let selectedMonthDayKey = "";
let taskFilter = "pending";
let taskCourseFilter = "all";
let currentScheduleDraft = null;
let undoSnapshot = null;
let toastTimer = null;
let deferredInstallPrompt = null;
let notifiedClassKeys = new Set();

function saveToIndexedDB(data) {
  if (!("indexedDB" in window)) return;
  try {
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(IDB_STORE)) {
        req.result.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => {
      try {
        const tx = req.result.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put(JSON.stringify(data), "latest");
      } catch (e) {}
    };
  } catch (e) {}
}

function restoreFromIndexedDBIfNeeded() {
  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
    if (!("indexedDB" in window)) return;
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(IDB_STORE)) req.result.createObjectStore(IDB_STORE);
    };
    req.onsuccess = () => {
      try {
        const tx = req.result.transaction(IDB_STORE, "readonly");
        const getReq = tx.objectStore(IDB_STORE).get("latest");
        getReq.onsuccess = () => {
          try {
            if (!getReq.result || localStorage.getItem(STORAGE_KEY)) return;
            const restored = normalizeDecodedState(JSON.parse(String(getReq.result)));
            if (!restored) return;
            state = restored;
            rebuildCoursesCatalog();
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            applyAppearance();
            render();
            if (studentInfoComplete()) closeModal("studentInfoModal");
            showToast("Progreso restaurado desde el respaldo local");
          } catch (e) {}
        };
      } catch (e) {}
    };
  } catch (e) {}
}


/* === Animaciones con vida: helpers (no tocan datos) === */
let fxLastTap=null, fxPending=null, fxCountPrev={}, fxTabDir=1;
let fxSlidePending=null, fxDayPillLabel=null, fxBarPrev={}, fxRingPrev={}, fxSwitchArrive=null, fxLastFxTab=null;
let fxEnterPending=true; /* primera apertura: animar como entrada de pestaña */
/* ===== Física de resortes real (23 dic 2026) =====
   Un solo integrador semi-implícito con subpasos (estable a 60/120 Hz)
   para burbuja, botones, palomitas, switches, modales, selección
   deslizante y rueda. Cada resorte vive solo mientras se mueve: al
   asentarse cancela su rAF y limpia su estilo en línea. "Frágil" =
   amortiguación baja (rebasa tantito y tiembla suave), nunca caricatura.
   prefers-reduced-motion: salta directo al valor final. */
const FX_SPRING_PRESETS={
  press:{stiffness:540,damping:31,mass:1},    /* baja rápido, sin pasarse */
  release:{stiffness:300,damping:16.5,mass:1},/* suelta: rebasa ~1% y asienta */
  pop:{stiffness:340,damping:15.5,mass:1},    /* palomita / día elegido */
  fragile:{stiffness:225,damping:13,mass:1},  /* tarjeta flotante del día */
  gentle:{stiffness:175,damping:20,mass:1},   /* modal / drawer / toast */
  snappy:{stiffness:430,damping:28,mass:1},   /* selección deslizante */
  switch:{stiffness:390,damping:22.5,mass:1},   /* thumb que llega y tiembla */
  wheel:{stiffness:215,damping:20,mass:1},    /* snap de la rueda 3D */
  bar:{stiffness:95,damping:15.5,mass:1},     /* barras/anillo ~950 ms */
  bubble:{stiffness:255,damping:22,mass:1}, /* burbuja entre pestañas */
  bubbleDrag:{stiffness:580,damping:44,mass:1}/* pegada al dedo */
};
function fxSpringStep(state,target,dt,preset){
  const p=typeof preset==="string"?FX_SPRING_PRESETS[preset]:preset;
  const steps=Math.max(1,Math.min(10,Math.ceil(dt/(1/240))));
  const h=dt/steps;
  for(let i=0;i<steps;i++){
    const accel=(-p.stiffness*(state.x-target)-p.damping*state.v)/(p.mass||1);
    state.v+=accel*h;
    state.x+=state.v*h;
  }
  return state;
}
const fxSpringJobs=new WeakMap();
function fxSpringCancel(el,key){
  const jobs=el&&fxSpringJobs.get(el);
  if(jobs&&jobs[key]){jobs[key].cancelled=true;delete jobs[key];}
}
function fxSpringEl(el,key,opts){
  if(!el){if(opts.onUpdate)opts.onUpdate(opts.to,0);if(opts.onDone)opts.onDone();return;}
  fxSpringCancel(el,key);
  if(fxReduced()||!el.isConnected){
    if(opts.onUpdate)opts.onUpdate(opts.to,0);
    if(opts.onDone)opts.onDone();
    return;
  }
  const job={cancelled:false};
  let jobs=fxSpringJobs.get(el);
  if(!jobs){jobs={};fxSpringJobs.set(el,jobs);}
  jobs[key]=job;
  const state={x:opts.from,v:opts.velocity||0};
  const eps=opts.epsilon||0.0012, velEps=opts.velocityEpsilon||0.012;
  const t0=performance.now();let last=t0;
  if(opts.onUpdate)opts.onUpdate(state.x,state.v);
  const frame=now=>{
    if(job.cancelled||!el.isConnected)return;
    const dt=Math.min(.033,Math.max(.001,(now-last)/1000));last=now;
    fxSpringStep(state,opts.to,dt,opts.preset||"fragile");
    const settled=Math.abs(state.x-opts.to)<eps&&Math.abs(state.v)<velEps;
    if(settled||now-t0>(opts.maxMs||1500)){
      state.x=opts.to;state.v=0;
      if(opts.onUpdate)opts.onUpdate(state.x,0);
      if(jobs[key]===job)delete jobs[key];
      if(opts.onDone)opts.onDone();
      return;
    }
    if(opts.onUpdate)opts.onUpdate(state.x,state.v);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
/* Muestra un resorte como keyframes WAAPI (barras/anillo): la física es
   la misma, pero el navegador compone sin rAF nuestro y sin doble llenado. */
function fxSpringKeyframes(from,to,preset,durationMs,format){
  const state={x:from,v:0},frames=[],steps=Math.max(8,Math.round(durationMs/16.7));
  for(let i=0;i<=steps;i++){
    const x=i===steps?to:state.x;
    frames.push(Object.assign({},format(x),{offset:i/steps}));
    fxSpringStep(state,to,(durationMs/1000)/steps,preset);
  }
  return frames;
}
const FX_POP_SELECTOR=".btn,.chip,.sem-pill,.mini-card-btn,.detail-big-btn,.day-pill-btn,.mode-switch-btn,.month-nav-btn,.month-today-btn,.month-cal-cell,.nav-btn,.d-nav-btn,.hamburger-btn,.drawer-menu-item,.hours-chip,.hours-add,.swatch-btn,.dw-toggle,.dw-view-tab,.badge,.course-card,.task-item,.relation-card,.hmap-node";
function fxSpringPop(el,strength){
  if(!el||fxReduced()||!el.isConnected)return;
  const amp=strength||0.06;
  if(!el.matches(FX_POP_SELECTOR)){
    if(el.animate)el.animate(
      fxSpringKeyframes(1-amp,1,"pop",560,x=>({transform:`scale(${x.toFixed(4)})`})),
      {duration:560,easing:"linear"});
    return;
  }
  fxSpringEl(el,"pop",{from:1-amp,to:1,preset:"pop",
    onUpdate:x=>el.style.setProperty("--fx-pop",x.toFixed(4)),
    onDone:()=>el.style.removeProperty("--fx-pop")});
}
function fxSpringCheck(el,delay){
  if(!el||fxReduced())return;
  const run=()=>{
    if(!el.isConnected)return;
    fxSpringEl(el,"check",{from:0.32,to:1,velocity:2.6,preset:"pop",
      epsilon:0.002,velocityEpsilon:0.03,
      onUpdate:x=>{el.style.transform=`scale(${x.toFixed(3)}) rotate(${((1-x)*-11).toFixed(2)}deg)`;},
      onDone:()=>{el.style.transform="";}});
  };
  if(delay)setTimeout(run,delay);else run();
}
function fxSpringSwitch(sw,fromOpposite){
  if(!sw||fxReduced())return;
  const input=sw.querySelector("input"),thumb=sw.querySelector(".fx-switch-thumb");
  if(!input||!thumb)return;
  const to=input.checked?22:0;
  const from=fromOpposite?(input.checked?0:22):to;
  fxSpringEl(thumb,"switch",{from,to,preset:"switch",epsilon:0.08,velocityEpsilon:1.4,
    onUpdate:(x,v)=>{
      const stretch=1+Math.min(.22,Math.abs(v)/260);
      thumb.style.transform=`translateX(${x.toFixed(2)}px) scaleX(${stretch.toFixed(3)}) scaleY(${(2-stretch).toFixed(3)})`;
    },
    onDone:()=>{thumb.style.transform="";}});
}
/* Botones al apretar: pointerdown responde en el mismo frame (escala a
   medio camino + brillo que barre vía .fx-pressing), el resorte baja el
   resto y al soltar rebota con la velocidad que traía. Sin pointermove
   global: solo down/up/cancel. Si el click re-renderiza, el elemento
   viejo se desconecta y su resorte se apaga solo. */
let fxPressState=null;
function fxPressDepth(el){
  if(el.matches(".course-card,.task-item,.relation-card,.hmap-node"))return 0.986;
  if(el.matches(".detail-big-btn,.drawer-menu-item,.month-cal-cell"))return 0.968;
  if(el.matches(".mini-card-btn,.chip,.sem-pill,.task-check,.hamburger-btn"))return 0.93;
  if(el.matches(".nav-btn,.d-nav-btn"))return 0.94;
  return 0.955;
}
function fxPressRelease(el){
  if(!el||!el.isConnected)return;
  const from=typeof el._fxPressX==="number"?el._fxPressX:1;
  fxSpringEl(el,"press",{from,to:1,velocity:Math.max(-1.6,Math.min(1.6,el._fxPressVel||0)),
    preset:"release",
    onUpdate:(x,v)=>{el._fxPressX=x;el._fxPressVel=v;el.style.setProperty("--fx-press",x.toFixed(4));},
    onDone:()=>{el.style.removeProperty("--fx-press");el.classList.remove("fx-pressing");delete el._fxPressX;delete el._fxPressVel;}});
}
document.addEventListener("pointerdown",e=>{
  if(fxReduced()||(e.pointerType==="mouse"&&e.button!==0))return;
  const el=e.target.closest("button:not(:disabled),a.drawer-menu-item,.course-card,.task-item,.relation-card,.hmap-node,.task-check");
  if(!el||el.closest(".dw-wheel"))return;
  if(el.matches("button")&&el.dataset&&el.dataset.fxSaving)return;
  const depth=fxPressDepth(el);
  const start=1-(1-depth)*0.55; /* respuesta inmediata, sin esperar rAF */
  el.classList.add("fx-pressing");
  el._fxPressX=start;el._fxPressVel=0;
  el.style.setProperty("--fx-press",start.toFixed(4));
  fxPressState={id:e.pointerId,el};
  fxSpringEl(el,"press",{from:start,to:depth,preset:"press",
    onUpdate:(x,v)=>{el._fxPressX=x;el._fxPressVel=v;el.style.setProperty("--fx-press",x.toFixed(4));}});
},{passive:true});
["pointerup","pointercancel"].forEach(type=>{
  document.addEventListener(type,e=>{
    if(!fxPressState||fxPressState.id!==e.pointerId)return;
    const el=fxPressState.el;fxPressState=null;
    fxPressRelease(el);
  },{passive:true});
});
document.addEventListener("change",e=>{
  const sw=e.target.closest&&e.target.closest(".fx-switch");
  if(sw)fxSpringSwitch(sw,true);
});

document.addEventListener("click",e=>{
  const card=e.target.closest(".course-card,.hmap-node,.task-item,.card,.badge");
  const el=card||e.target.closest("button");
  if(el){const r=el.getBoundingClientRect();fxLastTap={rect:{left:r.left,top:r.top,width:r.width,height:r.height},at:Date.now()};}
  const slideBtn=e.target.closest("[data-fx-slide] > button");
  if(slideBtn){
    const wrap=slideBtn.closest("[data-fx-slide]");
    const prev=wrap.querySelector("button.active, button[aria-pressed='true']");
    if(prev&&prev!==slideBtn)fxSlidePending={key:wrap.getAttribute("data-fx-slide"),
      from:{left:prev.offsetLeft,top:prev.offsetTop,width:prev.offsetWidth,height:prev.offsetHeight},at:Date.now()};
  }
  const dayPill=e.target.closest(".days-pill-grid .day-pill-btn");
  if(dayPill)fxDayPillLabel={label:dayPill.textContent.trim(),at:Date.now()};
},true);
function fxSlideAnimate(wrap,from,active){
  if(!wrap||!from||!active||fxReduced()||!active.animate)return;
  const to={left:active.offsetLeft,top:active.offsetTop,width:active.offsetWidth,height:active.offsetHeight};
  if(Math.abs(to.left-from.left)<4&&Math.abs(to.top-from.top)<4)return;
  wrap.querySelectorAll(".fx-slide-pill").forEach(n=>n.remove());
  const pill=document.createElement("span");pill.className="fx-slide-pill";pill.setAttribute("aria-hidden","true");
  pill.style.left=from.left+"px";pill.style.top=from.top+"px";
  pill.style.width=from.width+"px";pill.style.height=from.height+"px";
  pill.style.borderRadius=getComputedStyle(active).borderRadius;
  wrap.appendChild(pill);wrap.classList.add("fx-sliding");
  /* Líquida: la píldora viaja con resorte y su ancho persigue con otro
     resorte más suave, así se estira en el camino y se aplasta tantito
     al llegar. Solo transform (translate + scale), nada de left/width. */
  pill.style.transformOrigin="left center";
  const dx=to.left-from.left, dy=to.top-from.top;
  const targetScaleX=from.width?to.width/from.width:1;
  const targetScaleY=from.height?to.height/from.height:1;
  let curX=0,curY=0,curSX=1,curSY=1,doneCount=0;
  const draw=()=>{pill.style.transform=
    `translate(${curX.toFixed(2)}px,${curY.toFixed(2)}px) scale(${curSX.toFixed(4)},${curSY.toFixed(4)})`;};
  const clean=()=>{if(++doneCount>=3){pill.remove();wrap.classList.remove("fx-sliding");}};
  fxSpringEl(pill,"slideX",{from:0,to:dx,preset:"snappy",epsilon:.25,velocityEpsilon:4,
    onUpdate:x=>{curX=x;draw();},onDone:clean});
  fxSpringEl(pill,"slideY",{from:0,to:dy,preset:"snappy",epsilon:.25,velocityEpsilon:4,
    onUpdate:y=>{curY=y;draw();},onDone:clean});
  fxSpringEl(pill,"slideW",{from:1,to:targetScaleX,velocity:1.15,
    preset:"fragile",epsilon:.002,velocityEpsilon:.03,
    onUpdate:(x,v)=>{curSX=x;curSY=targetScaleY*(1-Math.min(.07,Math.abs(v)*.035));draw();},
    onDone:()=>{curSY=targetScaleY;draw();clean();}});
  setTimeout(()=>{pill.remove();wrap.classList.remove("fx-sliding");},900);
}
function fxSlideScan(){
  if(!fxSlidePending)return;
  const pending=fxSlidePending;fxSlidePending=null;
  if(Date.now()-pending.at>1800)return;
  const wrap=document.querySelector(`[data-fx-slide="${pending.key}"]`);
  if(!wrap)return;
  fxSlideAnimate(wrap,pending.from,wrap.querySelector("button.active, button[aria-pressed='true']"));
}
let fxBarObserver=null;
function fxBarsAndRing(entering){
  /* Barras/anillo con Web Animations, no solo transition CSS: las de
     Progreso nacían con width final inline y el cambio 0->valor en el
     mismo frame del innerHTML se coalescía sin verse (quedaban tiesas).
     Al entrar a la pestaña llenan desde 0 (950ms + brillo); las que
     quedan bajo el fold esperan a ser visibles para llenarse frente a
     Leo en vez de terminar antes de que haga scroll. En el mismo lugar
     animan desde el valor anterior solo si cambió. */
  if(fxBarObserver){fxBarObserver.disconnect();fxBarObserver=null;}
  const schedule=(el,run,delay)=>{
    /* Una sola vez por elemento/entrada: ni el timeout de las visibles
       ni el IntersectionObserver de las de abajo pueden repetirla. */
    const go=()=>{if(el._fxBarStarted)return;el._fxBarStarted=true;if(el.isConnected)run();};
    if(!entering||!("IntersectionObserver" in window)){setTimeout(go,delay);return;}
    const r=el.getBoundingClientRect();
    if(r.bottom>0&&r.top<window.innerHeight*0.94){setTimeout(go,delay);return;}
    if(!fxBarObserver){
      fxBarObserver=new IntersectionObserver(entries=>{
        entries.forEach(en=>{
          if(en.isIntersecting&&en.target._fxBarRun){
            const fn=en.target._fxBarRun;en.target._fxBarRun=null;
            fxBarObserver.unobserve(en.target);fn();
          }
        });
      },{threshold:0.35,rootMargin:"0px 0px -6% 0px"});
    }
    el._fxBarRun=go;fxBarObserver.observe(el);
  };
  document.querySelectorAll("[data-fx-bar]").forEach((el,i)=>{
    const key=el.getAttribute("data-fx-bar"),val=parseFloat(el.getAttribute("data-fx-width"))||0;
    const prev=fxBarPrev[key];fxBarPrev[key]=val;
    const start=entering?0:(prev===undefined?0:prev);
    if(fxReduced()||start===val){el.style.width=val+"%";return;}
    el.style.width=start+"%";
    schedule(el,()=>{
      el.classList.remove("fx-bar-changed");void el.offsetWidth;
      el.classList.add("fx-bar-changed");
      if(el.animate){
        const anim=el.animate(
          fxSpringKeyframes(start,val,"bar",950,x=>({width:Math.max(0,Math.min(100,x)).toFixed(2)+"%"}) ),
          {duration:950,easing:"linear",fill:"forwards"});
        anim.onfinish=()=>{el.style.width=val+"%";anim.cancel();};
      }else{
        /* Sin WAAPI: la transición CSS anima, solo en este caso. */
        el.classList.add("fx-bar-fallback");
        requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.width=val+"%";}));
        setTimeout(()=>el.classList.remove("fx-bar-fallback"),1100);
      }
      setTimeout(()=>el.classList.remove("fx-bar-changed"),1500);
    },entering?Math.min(i,6)*80:0);
  });
  document.querySelectorAll("[data-fx-ring]").forEach(el=>{
    const key=el.getAttribute("data-fx-ring"),pct=Math.max(0,Math.min(100,parseFloat(el.getAttribute("data-fx-pct"))||0));
    const circ=parseFloat(el.getAttribute("stroke-dasharray"))||201.06;
    const prev=fxRingPrev[key];fxRingPrev[key]=pct;
    const start=entering?0:(prev===undefined?0:prev);
    const off=v=>(circ*(1-v/100)).toFixed(2);
    if(fxReduced()||start===pct){el.setAttribute("stroke-dashoffset",off(pct));return;}
    el.setAttribute("stroke-dashoffset",off(start));
    schedule(el,()=>{
      if(el.animate){
        const anim=el.animate(
          fxSpringKeyframes(start,pct,"bar",950,x=>({strokeDashoffset:off(Math.max(0,Math.min(100,x)))})),
          {duration:950,easing:"linear",fill:"forwards"});
        anim.onfinish=()=>{el.setAttribute("stroke-dashoffset",off(pct));anim.cancel();};
      }else{
        el.classList.add("fx-bar-fallback");
        requestAnimationFrame(()=>requestAnimationFrame(()=>el.setAttribute("stroke-dashoffset",off(pct))));
        setTimeout(()=>el.classList.remove("fx-bar-fallback"),1100);
      }
    },0);
  });
}
function fxReduced(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;}
function fxPop(el){fxSpringPop(el,0.065);}
function fxCheckHtml(){return `<span class="fx-check" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M4.5 12.5l4.8 4.8L19.5 6.8"/></svg></span>`;}
let fxApprovedModalId=null, fxApprovedModalAt=0;
function fxSaveBusy(btn){return !!(btn&&btn.dataset&&btn.dataset.fxSaving);}
function fxMarkInvalid(el){
  if(!el)return;
  el.classList.remove("fx-field-invalid");void el.offsetWidth;
  el.classList.add("fx-field-invalid");el.setAttribute("aria-invalid","true");
  el.addEventListener("input",()=>{el.classList.remove("fx-field-invalid");el.removeAttribute("aria-invalid");},{once:true});
  try{el.focus();}catch(e){}
}
/* Botón Guardar -> progreso -> palomita -> done() (cerrar/render/toast).
   Quien llama ya validó y ya guardó (saveState) ANTES de invocar esto:
   la animación nunca es requisito para que el dato quede guardado.
   Doble toque: el botón se deshabilita y fxSaveBusy frena reentradas.
   Reduced-motion o sin botón: done() directo, sin espera. */
function fxSaveButton(btn,done){
  if(!btn||!btn.isConnected||fxReduced()){if(done)done();return;}
  if(btn.dataset.fxSaving)return;
  btn.dataset.fxSaving="1";btn.disabled=true;btn.setAttribute("aria-busy","true");
  const modalCard=btn.closest(".modal-card");
  if(modalCard)modalCard.querySelectorAll("button").forEach(b=>{b.disabled=true;});
  const label=(btn.textContent||"").trim();
  btn.classList.add("btn-save-fx");
  btn.innerHTML=`<span class="save-fx-fill" aria-hidden="true"></span><span class="save-fx-label">${escapeHtml(label)}</span><span class="save-fx-check" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M4.5 12.5l4.8 4.8L19.5 6.8"/></svg></span>`;
  requestAnimationFrame(()=>btn.classList.add("is-saving"));
  setTimeout(()=>{btn.classList.add("is-done");fxSpringCheck(btn.querySelector(".save-fx-check"),0);},460);
  setTimeout(()=>{if(done&&btn.isConnected)done();},780);
}
let fxDeferredApproved=null;
function fxRunApproved(fx){
  const cls=fx.type==="approved"?"fx-just-approved":"fx-just-unapproved";
  const targets=document.querySelectorAll(`[data-node-id="${fx.cid}"],[data-course-id="${fx.cid}"]`);
  if(!targets.length&&fx.rect)fxFly((fx.type==="approved"?"✓ ":"")+fx.label,fx.rect,document.getElementById("nav-map"),false);
  targets.forEach(el=>{
    el.classList.remove("dimmed");
    const r=el.getBoundingClientRect();
    if(r.bottom<70||r.top>innerHeight-90)el.scrollIntoView({block:"center",behavior:fxReduced()?"auto":"smooth"});
    el.classList.remove("fx-just-approved","fx-just-unapproved");void el.offsetWidth;el.classList.add(cls);
    if(fx.type==="approved")el.querySelectorAll(".fx-check").forEach(ch=>fxSpringCheck(ch,340));
    setTimeout(()=>el.classList.remove(cls),1400);
  });
  (fx.unlockIds||[]).slice(0,10).forEach((id,i)=>{
    document.querySelectorAll(`[data-node-id="${id}"],[data-course-id="${id}"]`).forEach(el=>{
      el.classList.remove("dimmed");el.style.animationDelay=(250+i*90)+"ms";
      el.classList.remove("fx-unlocked");void el.offsetWidth;el.classList.add("fx-unlocked");
      setTimeout(()=>{el.classList.remove("fx-unlocked");el.style.animationDelay="";},1800+i*90);
    });
  });
}
function fxFly(label,fromRect,targetEl,dirDown=true){
  if(fxReduced()||!fromRect)return;
  const vw=innerWidth,vh=innerHeight;
  let tx=vw/2,ty=dirDown?vh-92:70;
  if(targetEl){const r=targetEl.getBoundingClientRect();if(r.bottom>0&&r.top<vh){tx=r.left+r.width/2;ty=r.top+Math.min(26,r.height/2);}}
  const g=document.createElement("div");g.className="fx-ghost";g.textContent=label;
  const w=Math.min(Math.max(fromRect.width,90),260);
  g.style.left=(fromRect.left+fromRect.width/2-w/2)+"px";g.style.top=fromRect.top+"px";g.style.width=w+"px";
  document.body.appendChild(g);
  const dx=tx-(fromRect.left+fromRect.width/2),dy=ty-(fromRect.top+14);
  const lift=-Math.min(70,Math.max(24,Math.abs(dx)*.18));
  g.animate([
    {transform:"translate(0,0) scale(1) rotate(0deg)",opacity:1},
    {transform:`translate(${dx*.45}px,${dy*.35+lift}px) scale(.55) rotate(-4deg)`,opacity:.96,offset:.48},
    {transform:`translate(${dx}px,${dy}px) scale(.16) rotate(3deg)`,opacity:.25}
  ],{duration:620,easing:"cubic-bezier(.22,.9,.32,1)"}).onfinish=()=>{g.remove();fxPop(targetEl);};
}
function fxCascade(){
  /* Cascada leve solo al entrar (apertura o cambio de pestaña): máximo
     ~14 tarjetas/secciones visibles, transform/opacity. Si Leo entra y
     sale rapidísimo, el innerHTML nuevo reemplaza y no se acumula nada. */
  if(fxReduced())return;
  const root=document.querySelector("#appMain .tab-view-enter");
  if(!root)return;
  const cand=[...root.children,
    ...Array.from(root.querySelectorAll(".card,.ov-card,.course-card,.task-item,.hmap-node")).slice(0,40)];
  const leaf=cand.filter(el=>!cand.some(o=>o!==el&&el.contains(o)));
  let i=0;
  leaf.forEach(el=>{
    if(i>=14)return;
    if(el.classList.contains("fx-just-approved")||el.classList.contains("fx-just-unapproved"))return;
    const r=el.getBoundingClientRect();
    if(r.top>window.innerHeight*1.15||r.bottom<-40)return;
    el.style.setProperty("--fx-i",i++);el.classList.add("fx-cascade-item");
  });
}
function fxAfterRender(){
  /* Al entrar a una pestaña (o al abrir la app) barras/anillo/contadores
     se llenan desde 0 y las tarjetas entran en cascada, CADA entrada.
     En el mismo lugar (aprobar/guardar) solo animan si el valor cambió. */
  const entering=fxEnterPending||fxLastFxTab!==currentTab;
  fxEnterPending=false;
  if(entering){
    fxLastFxTab=currentTab;fxBarPrev={};fxRingPrev={};
    document.querySelectorAll("[data-fx-count]").forEach(el=>{
      fxCountPrev[el.getAttribute("data-fx-count")]=0;
    });
    fxCascade();
  }
  // números que cuentan bonito: ~950ms, sincronizados con barras/anillo.
  // Easing cúbico in-out: a mitad de camino va a la mitad, se ve subir
  // (el ease-out anterior llegaba al 87% en la mitad y ni se notaba).
  document.querySelectorAll("[data-fx-count]").forEach(el=>{
    const key=el.getAttribute("data-fx-count"),val=parseFloat(el.getAttribute("data-fx-value"))||0;
    const dec=parseInt(el.getAttribute("data-fx-dec")||"0",10);
    let prev=fxCountPrev[key];fxCountPrev[key]=val;
    const suffix=el.getAttribute("data-fx-suffix")||"";
    if(prev===undefined)prev=0; /* elemento nuevo en pantalla: cuenta desde 0 */
    if(prev===val||fxReduced()){el.textContent=val.toFixed(dec)+suffix;return;}
    const token=(el._fxCountToken=(el._fxCountToken||0)+1);
    const t0=performance.now(),dur=950; /* a la par de barras/anillo, una sola vez */
    el.textContent=prev.toFixed(dec)+suffix;
    const step=t=>{
      if(el._fxCountToken!==token||!el.isConnected)return; /* entrada nueva manda */
      const k=Math.min(1,(t-t0)/dur);
      const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
      el.textContent=(prev+(val-prev)*e).toFixed(dec)+suffix;
      if(k<1)requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  fxBarsAndRing(entering);
  fxSlideScan();
  if(fxDayPillLabel&&Date.now()-fxDayPillLabel.at<1800){
    document.querySelectorAll(".days-pill-grid .day-pill-btn").forEach(b=>{
      if(b.textContent.trim()===fxDayPillLabel.label)fxPop(b);
    });
  }
  fxDayPillLabel=null;
  if(fxSwitchArrive){
    const sw=document.querySelector(`[data-fx-switch="${fxSwitchArrive}"]`);
    if(sw&&!fxReduced())fxSpringSwitch(sw,true);
    fxSwitchArrive=null;
  }
  if(!fxPending)return;const fx=fxPending;fxPending=null;
  requestAnimationFrame(()=>{
    if(fx.type==="planned-add"||fx.type==="planned-remove"||fx.type==="current-add"||fx.type==="current-remove"){
      const sweepCls=fx.type==="planned-add"?"fx-sweep-blue":(fx.type==="current-add"?"fx-sweep-amber":"fx-sweep-slate");
      if(fx.cid&&!fxReduced())document.querySelectorAll(`[data-course-id="${fx.cid}"],[data-node-id="${fx.cid}"]`).forEach(el=>{
        el.classList.add(sweepCls);setTimeout(()=>el.classList.remove(sweepCls),750);
      });
      if(fx.type==="planned-add"){
        const target=document.getElementById("nav-planner")||document.querySelector(".badge.b-plan");
        fxFly(fx.label,fx.rect,target,true);
      }else if(fx.type==="planned-remove"){
        fxFly(fx.label,fx.rect,document.getElementById("nav-map"),false);
      }
    }else if(fx.type==="group-add"){
      const target=document.querySelector(".sticky-col .card")||document.getElementById("nav-planner");
      fxFly(fx.label,fx.rect,target,true);
    }else if(fx.type==="approved"||fx.type==="unapproved"){
      const modal=document.getElementById("detailModal");
      if(modal&&modal.classList.contains("open")){fxDeferredApproved=fx;return;}
      fxRunApproved(fx);
    }else if(fx.type==="task"){
      document.querySelectorAll(`[data-task-id="${fx.tid}"]`).forEach(el=>{
        el.classList.add("fx-task-in");
        if(!fxReduced()&&fx.animateAfter!==false){
          el.classList.add(fx.completing?"fx-check-bounce":"fx-sweep-slate");
          if(fx.completing){el.classList.add("fx-sweep-green");fxSpringCheck(el.querySelector(".task-check-box"),70);}
          setTimeout(()=>el.classList.remove("fx-sweep-green","fx-sweep-slate"),800);
        }
      });
    }
  });
}

let cloudSyncAuth = null;
let cloudSyncDb = null;
let cloudSyncUser = null;
let cloudSyncTimer = null;
let firebaseSdkPromise = null;
let cloudSyncStatus = "Inicia sesión para sincronizar tu progreso.";

function setCloudSyncStatus(message) {
  cloudSyncStatus = message;
  const statusEl = document.getElementById("cloudSyncStatus");
  if (statusEl) statusEl.textContent = message;
}

function refreshCloudSyncView() {
  if (currentTab === "settings") render();
}

function stableStateString(value) {
  if (Array.isArray(value)) return `[${value.map(stableStateString).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map(key =>
      JSON.stringify(key) + ":" + stableStateString(value[key])
    ).join(",")}}`;
  }
  return JSON.stringify(value);
}

function hasPlannerData(data) {
  return stableStateString(data) !== stableStateString(defaultState());
}

function hasPendingCloudReset() {
  try {
    return localStorage.getItem(PENDING_EMPTY_RESET_KEY) === "1";
  } catch (e) {
    return false;
  }
}

function clearPendingCloudReset() {
  try {
    localStorage.removeItem(PENDING_EMPTY_RESET_KEY);
  } catch (e) {}
}

function getLocalSyncTimestamp() {
  try {
    return Number(localStorage.getItem(SYNC_UPDATED_AT_KEY)) || 0;
  } catch (e) {
    return 0;
  }
}

function getCloudTimestamp(value) {
  if (value && typeof value.toMillis === "function") return value.toMillis();
  return Number(value) || 0;
}

function saveCloudTimestamp(timestamp) {
  try {
    localStorage.setItem(SYNC_UPDATED_AT_KEY, String(timestamp));
  } catch (e) {}
}

function applyCloudState(cloudState, updatedAt) {
  clearPendingCloudReset();
  state = cloudState;
  rebuildCoursesCatalog();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    saveCloudTimestamp(updatedAt || Date.now());
  } catch (e) {
    showToast("⚠ Se descargó el progreso, pero no se pudo guardar en este dispositivo.");
  }
  saveToIndexedDB(state);
  applyAppearance();
  render();
  setCloudSyncStatus("Progreso cargado desde la nube.");
  showToast("Progreso sincronizado desde la nube.");
}

async function pushStateToCloud(user) {
  if (!user || !cloudSyncDb || cloudSyncAuth?.currentUser?.uid !== user.uid) return;
  if (!hasPlannerData(state) && !hasPendingCloudReset()) {
    setCloudSyncStatus("No hay progreso local para subir.");
    return;
  }

  setCloudSyncStatus("Sincronizando cambios…");
  const stateSnapshot = JSON.parse(JSON.stringify(state));
  const pushedState = stableStateString(stateSnapshot);
  const docRef = cloudSyncDb.collection("users").doc(user.uid)
    .collection("apps").doc("calendario");
  await docRef.set({
    state: stateSnapshot,
    updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
  });
  if (cloudSyncAuth?.currentUser?.uid !== user.uid) return;
  if (stableStateString(state) === pushedState) clearPendingCloudReset();
  setCloudSyncStatus("Progreso sincronizado.");
}

function scheduleCloudSync() {
  if (!cloudSyncUser || !cloudSyncDb) return;
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => {
    pushStateToCloud(cloudSyncUser).catch(error => {
      setCloudSyncStatus("No se pudo sincronizar: " + error.message);
      showToast("No se pudo sincronizar con la nube.");
    });
  }, 900);
}

async function reconcileCloudState(user, manual = false) {
  if (!user || !cloudSyncDb || cloudSyncAuth?.currentUser?.uid !== user.uid) return;
  if (manual) clearTimeout(cloudSyncTimer);

  setCloudSyncStatus("Buscando cambios en la nube…");
  try {
    const docRef = cloudSyncDb.collection("users").doc(user.uid)
      .collection("apps").doc("calendario");
    const snapshot = await docRef.get();
    if (cloudSyncAuth?.currentUser?.uid !== user.uid) return;

    const localHasData = hasPlannerData(state) || hasPendingCloudReset();
    if (!snapshot.exists) {
      if (localHasData) await pushStateToCloud(user);
      else setCloudSyncStatus("Sin progreso en la nube; los datos locales están protegidos.");
      return;
    }

    const cloudData = snapshot.data();
    const cloudState = normalizeDecodedState(cloudData?.state);
    if (!cloudState) {
      setCloudSyncStatus("El documento de la nube no contiene un progreso válido.");
      return;
    }

    const cloudHasData = hasPlannerData(cloudState);
    const cloudUpdatedAt = getCloudTimestamp(cloudData.updatedAt);
    const localUpdatedAt = getLocalSyncTimestamp();
    if (!localHasData && cloudHasData) {
      applyCloudState(cloudState, cloudUpdatedAt);
      return;
    }
    if (localHasData && !cloudHasData) {
      await pushStateToCloud(user);
      return;
    }
    if (!localHasData && !cloudHasData) {
      setCloudSyncStatus("No hay progreso para sincronizar.");
      return;
    }

    const statesMatch = stableStateString(state) === stableStateString(cloudState);
    if (statesMatch) {
      if (cloudUpdatedAt) saveCloudTimestamp(cloudUpdatedAt);
      setCloudSyncStatus("Progreso sincronizado.");
      return;
    }

    if (cloudUpdatedAt > localUpdatedAt || !localUpdatedAt || cloudUpdatedAt === localUpdatedAt) {
      const useCloud = window.confirm(
        "Hay cambios diferentes en este dispositivo y en la nube. ¿Quieres cargar la versión de la nube? Si eliges «Cancelar», se conservará este dispositivo."
      );
      if (useCloud) {
        applyCloudState(cloudState, cloudUpdatedAt);
      } else if (manual) {
        await pushStateToCloud(user);
      } else {
        setCloudSyncStatus("Se conservó el progreso local. Usa «Sincronizar ahora» para subirlo.");
      }
      return;
    }

    await pushStateToCloud(user);
  } catch (error) {
    setCloudSyncStatus("No se pudo sincronizar: " + error.message);
    showToast("No se pudo sincronizar con la nube.");
  }
}

async function signInToCloud() {
  try {
    await loadFirebaseSdk();
    initializeFirebaseCloudSync();
    if (!cloudSyncAuth) throw new Error("Firebase Auth no está disponible.");
    await cloudSyncAuth.signInWithPopup(new window.firebase.auth.GoogleAuthProvider());
    try {
      localStorage.setItem(CLOUD_AUTH_MARKER_KEY, "1");
    } catch (e) {}
  } catch (error) {
    setCloudSyncStatus("No se pudo iniciar sesión: " + error.message);
    showToast("No se pudo iniciar sesión con Google.");
  }
}

async function signOutFromCloud() {
  if (!cloudSyncAuth) return;
  try {
    await cloudSyncAuth.signOut();
  } catch (error) {
    setCloudSyncStatus("No se pudo cerrar sesión: " + error.message);
    showToast("No se pudo cerrar sesión.");
  }
}

async function syncCloudNow() {
  if (!cloudSyncUser) {
    showToast("Inicia sesión para sincronizar tu progreso.");
    return;
  }
  await reconcileCloudState(cloudSyncUser, true);
}

function loadFirebaseSdk() {
  if (window.firebase?.auth && window.firebase?.firestore) return Promise.resolve();
  if (firebaseSdkPromise) return firebaseSdkPromise;
  const template = document.getElementById("firebaseSdkScripts");
  const scripts = template ? [...template.content.querySelectorAll("script[src]")] : [];
  if (!scripts.length) return Promise.reject(new Error("No se encontraron las etiquetas del SDK."));

  firebaseSdkPromise = scripts.reduce((chain, source) => chain.then(() => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source.getAttribute("src");
    script.onload = resolve;
    script.onerror = () => reject(new Error("No se pudo cargar el SDK de Firebase."));
    document.head.appendChild(script);
  })), Promise.resolve()).catch(error => {
    firebaseSdkPromise = null;
    throw error;
  });
  return firebaseSdkPromise;
}

function initializeCloudSync() {
  setCloudSyncStatus("Sin sesión; tu progreso se guarda en este dispositivo.");
  let wasSignedIn = false;
  try {
    wasSignedIn = localStorage.getItem(CLOUD_AUTH_MARKER_KEY) === "1";
  } catch (e) {}
  if (!wasSignedIn) return;
  loadFirebaseSdk().then(initializeFirebaseCloudSync).catch(error => {
    setCloudSyncStatus("No se pudo cargar Firebase: " + error.message);
  });
}

function initializeFirebaseCloudSync() {
  if (!window.firebase?.initializeApp || !window.firebase?.firestore) {
    setCloudSyncStatus("Firebase no está disponible; el guardado local sigue activo.");
    return;
  }
  if (cloudSyncAuth) return;
  try {
    const firebaseConfig = {
      apiKey: "AIzaSyB6KfYf9FQRZrvpvpBaKl0YO5pubx47a00",
      authDomain: "calendario-3bbb1.firebaseapp.com",
      projectId: "calendario-3bbb1",
      storageBucket: "calendario-3bbb1.firebasestorage.app",
      messagingSenderId: "435988421504",
      appId: "1:435988421504:web:1a42662853fcd5d8127f65"
    };
    if (!window.firebase.apps.length) window.firebase.initializeApp(firebaseConfig);
    cloudSyncAuth = window.firebase.auth();
    cloudSyncDb = window.firebase.firestore();
    cloudSyncAuth.onAuthStateChanged(user => {
      clearTimeout(cloudSyncTimer);
      cloudSyncUser = user;
      if (user) {
        try {
          localStorage.setItem(CLOUD_AUTH_MARKER_KEY, "1");
        } catch (e) {}
        setCloudSyncStatus("Conectando con la nube…");
        refreshCloudSyncView();
        reconcileCloudState(user);
      } else {
        try {
          localStorage.removeItem(CLOUD_AUTH_MARKER_KEY);
        } catch (e) {}
        setCloudSyncStatus("Sin sesión; tu progreso se guarda en este dispositivo.");
        refreshCloudSyncView();
      }
    }, error => {
      setCloudSyncStatus("No se pudo verificar la sesión: " + error.message);
      showToast("No se pudo conectar con Firebase.");
    });
  } catch (error) {
    setCloudSyncStatus("No se pudo iniciar Firebase: " + error.message);
    showToast("La sincronización en la nube no está disponible.");
  }
}

function saveState() {
  let savedLocally = false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    savedLocally = true;
    try {
      localStorage.setItem(SYNC_UPDATED_AT_KEY, String(Date.now()));
    } catch (e) {}
  } catch (e) {
    showToast("⚠ No se pudo guardar en el navegador. Exporta tu respaldo .JSON");
  }
  saveToIndexedDB(state);
  if (savedLocally) scheduleCloudSync();
}

function showToast(msg, withUndo = false) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.innerHTML = `<span>${escapeHtml(msg)}</span>` +
    (withUndo && undoSnapshot ? `<button class="toast-undo-btn" onclick="undoLastAction()">Deshacer</button>` : "");
  el.classList.add("show");
  if (!fxReduced()) fxSpringEl(el, "toast", { from: 0, to: 1, preset: "gentle",
    onUpdate: x => {
      el.style.setProperty("--fx-toast-y", ((1 - x) * -10).toFixed(2) + "px");
      el.style.setProperty("--fx-toast-s", (0.94 + x * 0.06).toFixed(4));
    },
    onDone: () => { el.style.removeProperty("--fx-toast-y"); el.style.removeProperty("--fx-toast-s"); } });
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), withUndo ? 4500 : 2600);
}

function captureUndoSnapshot() {
  undoSnapshot = JSON.stringify(state);
}

function undoLastAction() {
  if (!undoSnapshot) return;
  try {
    state = normalizeDecodedState(JSON.parse(undoSnapshot)) || state;
    undoSnapshot = null;
    rebuildCoursesCatalog();
    saveState();
    render(true);
    showToast("Acción deshecha");
  } catch (e) {}
}

function handleSearchInput(el) {
  searchQuery = el.value;
  const pos = el.selectionStart;
  render(true);
  const next = document.querySelector(".search-input");
  if (next) {
    next.focus();
    try { next.setSelectionRange(pos, pos); } catch (e) {}
  }
}

function switchTab(tab) {
  fxTabDir = TAB_ORDER.indexOf(tab) >= TAB_ORDER.indexOf(currentTab) ? 1 : -1;
  fxEnterPending = true; /* cada entrada anima, aunque sea la misma pestaña */
  currentTab = tab;
  document.querySelectorAll(".d-nav-btn").forEach(b => b.classList.toggle("active", b.id === "dnav-" + tab));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.id === "nav-" + tab));
  window.scrollTo(0, 0);
  render();
}

/* ===== Burbuja líquida frágil bajo liquid glass (23 dic 2026) =====
   Canvas 2D ligero, sin librerías: UNA cápsula transparente del color
   de acento (sigue tema y tono personalizable), tipo iPhone liquid
   glass. Nada de tentáculos, gotitas sueltas ni hilo hacia el dedo:
   eso se leía alien/Venom. La cápsula se estira según su velocidad,
   se aplasta leve al apretarla y al llegar, y su brillo especular se
   mueve con el impulso; la cola es solo el borde trasero de la misma
   cápsula persiguiendo con resorte más suave. Arrastrar entre las 5
   pestañas la mueve con el dedo y al soltar hace snap en la más
   cercana (con el impulso del flick); el tap normal sigue igual.
   touch-action: pan-y deja pasar el scroll vertical. Se duerme en
   reposo; prefers-reduced-motion cambia directo, cápsula quieta. */
const bubble = {
  canvas: null, ctx: null, nav: null, btns: [], centers: [], W: 0, H: 0, blobY: 0,
  active: -1, head: { x: 0, vx: 0 }, tail: { x: 0, vx: 0 },
  deform: { x: 0, v: 0 }, press: { x: 0, v: 0 }, pressTarget: 0,
  pulse: 0, droplets: [], pointer: null, reach: 0,
  settled: true, prevSign: 0, raf: 0, last: 0, wakeUntil: 0, ready: false,
  colors: null, drag: null, suppressClickUntil: 0
};
const BUBBLE_VISC = 0.45; /* compat: ya no hay puente/tentáculos que adelgazar */

/* Lógica pura de arrastre/snap (probable en Node) */
function bubbleClampX(x, centers) {
  if (!centers || !centers.length) return x;
  return Math.max(centers[0].x, Math.min(centers[centers.length - 1].x, x));
}
function bubbleNearestIndex(centers, x) {
  let best = 0, bestD = Infinity;
  (centers || []).forEach((c, i) => {
    const d = Math.abs(c.x - x);
    if (d < bestD) { bestD = d; best = i; }
  });
  return best;
}
function bubbleSnapIndex(centers, x, vx) {
  const flick = Math.max(-900, Math.min(900, vx || 0)) * 0.12;
  return bubbleNearestIndex(centers, bubbleClampX(x + flick, centers));
}
function bubbleDragIntent(dx, dy) {
  return Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.15;
}
/* Color de acento para el canvas: acepta #hex, hsl() del tono custom y rgb() */
function bubbleParseColor(str, fallback) {
  const s = String(str || "").trim();
  let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (m) {
    let h = m[1];
    if (h.length === 3) h = h.split("").map(ch => ch + ch).join("");
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }
  m = s.match(/^hsla?\(\s*([\d.]+)(?:deg)?[,\s]+([\d.]+)%[,\s]+([\d.]+)%/i);
  if (m) {
    const h = ((+m[1]) % 360) / 360, sat = +m[2] / 100, li = +m[3] / 100;
    const f = (n) => {
      const k = (n + h * 12) % 12;
      return Math.round(255 * (li - sat * Math.min(li, 1 - li) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    };
    return { r: f(0), g: f(8), b: f(4) };
  }
  m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
  if (m) return { r: +m[1], g: +m[2], b: +m[3] };
  return fallback;
}
function bubbleRgba(c, a) { return `rgba(${c.r},${c.g},${c.b},${a})`; }
function bubbleRefreshColors() {
  const cs = getComputedStyle(document.body);
  bubble.colors = {
    primary: bubbleParseColor(cs.getPropertyValue("--primary"), { r: 107, g: 33, b: 168 }),
    primary2: bubbleParseColor(cs.getPropertyValue("--primary-2"), { r: 147, g: 51, b: 234 }),
    dark: document.body.classList.contains("dark-mode")
  };
  if (bubble.canvas && bubble.active >= 0 && bubble.centers.length) bubbleDraw(0);
}

function bubbleReduced() {
  return typeof fxReduced === "function" ? fxReduced()
    : !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
function bubbleVisible() {
  return bubble.canvas && !document.hidden &&
    window.matchMedia("(max-width: 879px)").matches;
}
function bubbleMeasure(snap) {
  const v = bubble;
  if (!v.canvas) return;
  const cr = v.canvas.getBoundingClientRect();
  if (!cr.width) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
  v.W = cr.width; v.H = cr.height;
  v.canvas.width = Math.round(v.W * dpr);
  v.canvas.height = Math.round(v.H * dpr);
  v.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  v.centers = v.btns.map(b => {
    const r = b.getBoundingClientRect();
    return { x: r.left + r.width / 2 - cr.left, y: r.top + r.height / 2 - cr.top };
  });
  if (v.centers.length) v.blobY = v.centers[0].y;
  if (snap && !v.drag && v.active >= 0 && v.centers[v.active]) {
    v.head.x = v.tail.x = v.centers[v.active].x;
    v.head.vx = v.tail.vx = 0;
    v.droplets.length = 0;
    v.deform.x = v.deform.v = 0; v.press.x = v.press.v = 0; v.pressTarget = 0;
    v.settled = true;
  }
}
function bubbleSpawn() { /* sin gotitas: la burbuja es una sola pieza frágil */ }
function bubbleWake(ms) {
  const v = bubble;
  v.wakeUntil = Math.max(v.wakeUntil, performance.now() + (ms || 420));
  if (!v.raf && bubbleVisible()) {
    v.last = performance.now();
    v.raf = requestAnimationFrame(bubbleFrame);
  }
}
function bubbleStep(dt) {
  const v = bubble;
  if (v.active < 0 || !v.centers[v.active]) return;
  const dragging = !!(v.drag && v.drag.active);
  const target = dragging ? v.drag.x : v.centers[v.active].x;
  /* Resortes reales compartidos: cabeza firme, cola suave (eso estira
     la cápsula), deformación frágil que tiembla al llegar y aplastado
     al apretar que rebota al soltar. */
  const headState = { x: v.head.x, v: v.head.vx };
  fxSpringStep(headState, target, dt, dragging ? "bubbleDrag" : "bubble");
  v.head.x = headState.x; v.head.vx = headState.v;
  const tailState = { x: v.tail.x, v: v.tail.vx };
  fxSpringStep(tailState, v.head.x, dt, { stiffness: 118, damping: 16.5, mass: 1 });
  v.tail.x = tailState.x; v.tail.vx = tailState.v;
  fxSpringStep(v.press, v.pressTarget, dt, "press");
  /* La deformación persigue la velocidad: estira en movimiento y al
     frenar rebasa tantito (jelly bonito, no alien). */
  const deformTarget = Math.max(-1, Math.min(1, v.head.vx / 620));
  fxSpringStep(v.deform, deformTarget, dt, { stiffness: 260, damping: 13.5, mass: 1 });

  const sign = Math.sign(target - v.head.x);
  if (!dragging && !v.settled && v.prevSign !== 0 && sign !== 0 && sign !== v.prevSign && Math.abs(v.head.vx) > 70) {
    v.pulse = 1; /* llegó y se aplasta leve, sin salpicar gotitas */
  }
  if (sign !== 0) v.prevSign = sign;
  if (!dragging && !v.settled && Math.abs(target - v.head.x) < .6 && Math.abs(v.head.vx) < 9 &&
      Math.abs(v.head.x - v.tail.x) < 3 && Math.abs(v.deform.x) < .04 && Math.abs(v.press.x) < .04) {
    v.settled = true;
  }
  v.pulse = Math.max(0, v.pulse - dt * 3.2);
  v.reach = 0; v.droplets.length = 0;
}
function bubbleDraw(t) {
  const v = bubble, ctx = v.ctx;
  if (!ctx || !v.centers.length || v.active < 0) return;
  if (!v.colors) bubbleRefreshColors();
  const col = v.colors, dark = col.dark;
  ctx.clearRect(0, 0, v.W, v.H);
  const reduced = bubbleReduced();
  const dragging = !!(v.drag && v.drag.active);
  const speed = Math.abs(v.head.vx);
  const press = reduced ? 0 : Math.max(0, Math.min(1, v.press.x));
  const deform = reduced ? 0 : v.deform.x;
  /* Estira según velocidad, aplasta leve al apretar/llegar: frágil. */
  const stretch = Math.min(17, speed * .02) + Math.abs(deform) * 5 + press * 4;
  const squash = Math.min(4.5, speed * .005) + v.pulse * 2.2 + press * 3.4;
  const headRx = 31 + stretch;
  const headRy = Math.max(16.5, 23.5 - squash);
  const hy = v.blobY + press * 1.2;

  /* Cápsula única entre cola y cabeza: un solo contorno suave. El
     borde trasero se adelgaza tantito con la distancia, sin romperse
     en gotas ni sacar tentáculos. */
  const left = Math.min(v.tail.x, v.head.x);
  const right = Math.max(v.tail.x, v.head.x);
  const tailRx = 27 * Math.max(.62, 1 - Math.abs(v.head.x - v.tail.x) / 420);
  const x0 = left - (v.tail.x <= v.head.x ? tailRx : headRx);
  const x1 = right + (v.head.x >= v.tail.x ? headRx : tailRx);
  const midX = (x0 + x1) / 2;
  const lean = Math.max(-7, Math.min(7, deform * 7)); /* inclinación con el impulso */
  const capsulePath = (inset) => {
    const a = x0 + inset, b = x1 - inset;
    const ry = Math.max(8, headRy - inset);
    const cx = (a + b) / 2;
    ctx.beginPath();
    ctx.moveTo(a + ry, hy - ry);
    ctx.bezierCurveTo(cx - (b - a) * .22, hy - ry - 1.5 + lean * .12,
                      cx + (b - a) * .22, hy - ry - 1.5 - lean * .12, b - ry, hy - ry);
    ctx.bezierCurveTo(b + ry * .32, hy - ry * .72, b + ry * .32, hy + ry * .72, b - ry, hy + ry);
    ctx.bezierCurveTo(cx + (b - a) * .22, hy + ry + 1.2, cx - (b - a) * .22, hy + ry + 1.2, a + ry, hy + ry);
    ctx.bezierCurveTo(a - ry * .32, hy + ry * .72, a - ry * .32, hy - ry * .72, a + ry, hy - ry);
    ctx.closePath();
  };

  /* Sombra suave del color de acento dentro del vidrio */
  const sh = ctx.createRadialGradient(midX, v.blobY + 19, 2, midX, v.blobY + 19, (x1 - x0) / 2 + 12);
  sh.addColorStop(0, bubbleRgba(col.primary, dark ? .34 : .24));
  sh.addColorStop(1, bubbleRgba(col.primary, 0));
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(midX, v.blobY + 19, (x1 - x0) / 2 + 10, 11, 0, 0, 6.2832);
  ctx.fill();

  /* Vidrio líquido transparente: acento suave, se ve el fondo a través */
  const grad = ctx.createLinearGradient(x0, hy - headRy, x1, hy + headRy);
  grad.addColorStop(0, bubbleRgba(col.primary2, dark ? .40 : .29));
  grad.addColorStop(.45, bubbleRgba(col.primary, dark ? .31 : .21));
  grad.addColorStop(.8, bubbleRgba(col.primary2, dark ? .24 : .15));
  grad.addColorStop(1, bubbleRgba(col.primary, dark ? .36 : .25));
  ctx.fillStyle = grad;
  capsulePath(0);
  ctx.fill();

  /* Luz interna que se mueve con la velocidad (refracción, no mancha) */
  const glowX = v.head.x + lean * 1.6 - headRx * .18;
  const inner = ctx.createRadialGradient(glowX, hy - headRy * .42, 1, glowX, hy - headRy * .42, headRx * 1.05);
  inner.addColorStop(0, "rgba(255,255,255,.34)");
  inner.addColorStop(.55, "rgba(255,255,255,.07)");
  inner.addColorStop(1, "rgba(255,255,255,0)");
  ctx.save();
  capsulePath(1);
  ctx.clip();
  ctx.fillStyle = inner;
  ctx.fillRect(x0, hy - headRy - 2, x1 - x0, headRy * 2 + 4);
  /* Cáustica inferior de acento, suave */
  const caustic = ctx.createRadialGradient(midX + lean, hy + headRy * .78, 1, midX + lean, hy + headRy * .78, (x1 - x0) * .42);
  caustic.addColorStop(0, bubbleRgba(col.primary2, dark ? .34 : .26));
  caustic.addColorStop(1, bubbleRgba(col.primary2, 0));
  ctx.fillStyle = caustic;
  ctx.fillRect(x0, hy, x1 - x0, headRy + 2);
  ctx.restore();

  /* Brillo especular: se desplaza con el impulso y crece al apretar */
  const hlX = v.head.x - headRx * .36 + lean * 1.35;
  const hlY = hy - headRy * .52;
  const hl = ctx.createRadialGradient(hlX, hlY, 1, hlX, hlY, headRx * .6);
  hl.addColorStop(0, `rgba(255,255,255,${(.58 + press * .18).toFixed(2)})`);
  hl.addColorStop(.45, "rgba(255,255,255,.14)");
  hl.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = hl;
  ctx.beginPath();
  ctx.ellipse(hlX + headRx * .05, hlY + headRy * .08, headRx * .5, headRy * .38, -.32 + deform * .1, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.92)";
  ctx.beginPath();
  ctx.ellipse(hlX - headRx * .1, hlY - headRy * .1, 4.4 + press * 1.2, 2.2, -.5, 0, 6.2832);
  ctx.fill();

  /* Cantos de vidrio: arriba blanco, abajo acento. Sin arcoíris alien. */
  ctx.lineCap = "round";
  ctx.strokeStyle = dark ? "rgba(255,255,255,.52)" : "rgba(255,255,255,.88)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(midX, hy, Math.max(10, (x1 - x0) / 2 - 1), headRy - 1, 0, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.strokeStyle = bubbleRgba(col.primary2, dark ? .58 : .48);
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.ellipse(midX, hy, Math.max(10, (x1 - x0) / 2 - 1.5), headRy - 1.5, 0, Math.PI * .18, Math.PI * .82);
  ctx.stroke();
  if (dragging || press > .05) {
    ctx.strokeStyle = `rgba(255,255,255,${(.16 + press * .22).toFixed(2)})`;
    ctx.lineWidth = 2.4;
    capsulePath(2.5);
    ctx.stroke();
  }
}
function bubbleFrame(now) {
  const v = bubble;
  v.raf = 0;
  if (!bubbleVisible() || v.active < 0) return;
  const dt = Math.min(.033, Math.max(.001, (now - v.last) / 1000));
  v.last = now;
  if (!bubbleReduced() || (v.drag && v.drag.active)) bubbleStep(dt);
  bubbleDraw(now / 1000);
  const busy = !v.settled || v.pulse > .01 || Math.abs(v.deform.x) > .03 ||
    Math.abs(v.press.x - v.pressTarget) > .03 || !!(v.drag && v.drag.active);
  if (busy || now < v.wakeUntil) {
    v.raf = requestAnimationFrame(bubbleFrame);
  } else {
    bubbleDraw(0); /* cuadro final quieto, sin gastar batería */
  }
}
function bubbleClearDragPreview() {
  bubble.btns.forEach(b => b.classList.remove("drag-near"));
  if (bubble.nav) bubble.nav.classList.remove("is-dragging");
}
function bubbleInit() {
  const v = bubble;
  if (v.ready) return;
  v.canvas = document.getElementById("waterBubbleCanvas");
  if (!v.canvas) return;
  v.ctx = v.canvas.getContext("2d");
  v.nav = document.getElementById("liquidBottomNav");
  v.btns = Array.prototype.slice.call(document.querySelectorAll(".bottom-nav .nav-btn"));
  v.ready = true;
  bubbleRefreshColors();

  const canvasPoint = (e) => {
    const cr = v.canvas.getBoundingClientRect();
    return { x: e.clientX - cr.left, y: e.clientY - cr.top };
  };

  if (v.nav) {
    /* Respuesta inmediata al tacto: pulso y alcance, sin cambiar aún */
    v.nav.addEventListener("pointerdown", (e) => {
      if (!bubbleVisible() || v.active < 0 || v.drag) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (!v.centers.length) bubbleMeasure(true);
      const p = canvasPoint(e);
      v.drag = {
        id: e.pointerId, active: false,
        startClientX: e.clientX, startClientY: e.clientY,
        offset: Math.abs(p.x - v.head.x) <= 48 ? v.head.x - p.x : 0,
        x: v.head.x, vx: 0, lastT: performance.now()
      };
      v.pointer = p;
      if (!bubbleReduced()) { v.pressTarget = 1; v.settled = false; }
      bubbleWake(800);
      bubbleDraw(performance.now() / 1000);
    });
    v.nav.addEventListener("pointermove", (e) => {
      const d = v.drag;
      if (!d || d.id !== e.pointerId) return;
      const dx = e.clientX - d.startClientX;
      const dy = e.clientY - d.startClientY;
      if (!d.active) {
        /* Solo el gesto horizontal claro arrastra; el vertical es scroll */
        if (!bubbleDragIntent(dx, dy)) { v.pointer = canvasPoint(e); return; }
        d.active = true;
        v.settled = false;
        v.nav.classList.add("is-dragging");
        try { v.nav.setPointerCapture(e.pointerId); } catch (err) {}
        if (navigator.vibrate && !bubbleReduced()) { try { navigator.vibrate(3); } catch (err) {} }
      }
      e.preventDefault();
      const p = canvasPoint(e);
      v.pointer = p;
      const rawX = p.x + d.offset;
      const clamped = bubbleClampX(rawX, v.centers);
      /* Rebote de goma leve más allá de la primera/última pestaña */
      d.x = clamped + (rawX - clamped) * .18;
      const now = performance.now();
      const dt = Math.max(1, now - d.lastT) / 1000;
      const prevX = v.head.x;
      v.head.x += (d.x - v.head.x) * .72; /* pegada al dedo, sin lag */
      const instVx = Math.max(-1400, Math.min(1400, (v.head.x - prevX) / dt));
      d.vx = d.vx * .55 + instVx * .45;
      v.head.vx = d.vx;
      d.lastT = now;
      const near = bubbleNearestIndex(v.centers, bubbleClampX(v.head.x, v.centers));
      v.btns.forEach((b, j) => b.classList.toggle("drag-near", j === near));
      bubbleWake(900);
      bubbleDraw(now / 1000);
    });
    const finishDrag = (e, cancelled) => {
      const d = v.drag;
      if (!d || d.id !== e.pointerId) return;
      const wasActive = d.active;
      const vx = (cancelled || performance.now() - d.lastT > 90) ? 0 : d.vx; /* sin flick si se quedó quieto */
      const x = v.head.x;
      v.drag = null;
      v.pointer = null;
      v.pressTarget = 0; /* al soltar, la cápsula rebota con su resorte */
      bubbleClearDragPreview();
      if (!wasActive) { v.settled = false; bubbleWake(650); return; } /* tap: rebote y el click manda */
      v.suppressClickUntil = Date.now() + 450;
      const idx = bubbleSnapIndex(v.centers, x, vx);
      if (!bubbleReduced()) v.pulse = Math.max(v.pulse, .6);
      if (idx !== v.active && TAB_ORDER[idx]) {
        switchTab(TAB_ORDER[idx]); /* el resorte acomoda la burbuja (snap) */
      } else if (bubbleReduced()) {
        if (v.centers[v.active]) v.head.x = v.tail.x = v.centers[v.active].x;
        v.head.vx = v.tail.vx = 0; v.settled = true;
        bubbleDraw(0);
      } else {
        v.settled = false;
        v.prevSign = Math.sign((v.centers[v.active] ? v.centers[v.active].x : x) - x);
        bubbleWake(1800);
      }
    };
    v.nav.addEventListener("pointerup", (e) => finishDrag(e, false));
    v.nav.addEventListener("pointercancel", (e) => finishDrag(e, true));
    /* Tras arrastrar, el click que sigue no debe cambiar de pestaña otra vez */
    v.nav.addEventListener("click", (e) => {
      if (Date.now() < v.suppressClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      v.drag = null; v.pointer = null; bubbleClearDragPreview();
      bubbleMeasure(true); bubbleDraw(0);
    }, 90);
  });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) { bubbleMeasure(false); bubbleWake(600); }
  });
}
function updateLiquidDockIndicator(tab) {
  bubbleInit();
  const v = bubble;
  if (!v.canvas) return;
  const idx = TAB_ORDER.indexOf(tab);
  v.btns.forEach((b, j) => {
    if (j === idx) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  if (idx < 0) {
    /* Progreso/Ajustes no viven en la barrita: la burbuja se esconde */
    v.canvas.style.opacity = "0";
    bubbleClearDragPreview();
    return;
  }
  v.canvas.style.opacity = "1";
  const first = v.active < 0;
  const changed = idx !== v.active;
  v.active = idx;
  if (!v.centers.length) bubbleMeasure(true);
  if (first) { bubbleMeasure(true); bubbleDraw(0); return; }
  if (!changed) { if (v.settled && !v.raf) bubbleDraw(0); return; }
  if (bubbleReduced()) {
    /* Cambio directo, sin tentáculos ni gotitas */
    if (v.centers[idx]) { v.head.x = v.tail.x = v.centers[idx].x; }
    v.head.vx = v.tail.vx = 0;
    v.droplets.length = 0; v.reach = 0; v.pulse = 0;
    v.deform.x = v.deform.v = 0; v.press.x = v.press.v = 0; v.pressTarget = 0;
    v.settled = true;
    bubbleDraw(0);
    return;
  }
  v.settled = false;
  v.prevSign = Math.sign((v.centers[idx] ? v.centers[idx].x : v.head.x) - v.head.x);
  bubbleWake(2200);
}

/* Tarjeta flotante: el backdrop sigue al visualViewport para que el teclado
   no tape campos ni el botón Guardar; el campo enfocado se desplaza a la vista. */
function syncModalViewport() {
  const vv = window.visualViewport;
  const root = document.documentElement.style;
  if (vv) {
    root.setProperty("--modal-vv-height", Math.round(vv.height) + "px");
    root.setProperty("--modal-vv-top", Math.round(vv.offsetTop) + "px");
  } else {
    root.removeProperty("--modal-vv-height");
    root.removeProperty("--modal-vv-top");
  }
}
function scrollModalFieldIntoView(el) {
  if (!el || !el.closest || !el.closest(".modal-card")) return;
  const behavior = (typeof fxReduced === "function" && fxReduced()) ? "auto" : "smooth";
  try { el.scrollIntoView({ block: "center", behavior }); } catch (e) { el.scrollIntoView(); }
}
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", () => {
    syncModalViewport();
    const active = document.activeElement;
    if (active && active.closest && active.closest(".modal-card")) {
      setTimeout(() => scrollModalFieldIntoView(active), 60);
    }
  });
  window.visualViewport.addEventListener("scroll", syncModalViewport);
}
window.addEventListener("orientationchange", () => setTimeout(syncModalViewport, 120));
document.addEventListener("focusin", (e) => {
  const t = e.target;
  if (t && t.matches && t.matches(".modal-card input, .modal-card select, .modal-card textarea")) {
    syncModalViewport();
    setTimeout(() => scrollModalFieldIntoView(t), 90);
    setTimeout(() => scrollModalFieldIntoView(t), 340);
  }
});
syncModalViewport();

function openModal(id) {
  syncModalViewport();
  const el = document.getElementById(id);
  if (!el) return;
  const wasOpen = el.classList.contains("open");
  el.classList.add("open");
  /* Tarjeta flotante con resorte frágil: sube, rebasa tantito y asienta.
     Si ya estaba abierta (aprobar dentro del detalle) el pop es mínimo. */
  const card = el.querySelector(".modal-card");
  if (card && !fxReduced()) {
    const fragileDay = id === "monthDayModal";
    fxSpringEl(card, "modal", {
      from: wasOpen ? 0.35 : 0, to: 1,
      preset: fragileDay ? "fragile" : "gentle",
      onUpdate: x => {
        const scale = (fragileDay ? 0.93 : 0.945) + x * (fragileDay ? 0.07 : 0.055);
        card.style.transform = `translateY(${((1 - x) * (fragileDay ? 16 : 12)).toFixed(2)}px) scale(${scale.toFixed(4)})`;
        card.style.opacity = String(Math.max(0, Math.min(1, x * 1.6)));
      },
      onDone: () => { card.style.transform = ""; card.style.opacity = ""; }
    });
  }
}

function closeModal(id) {
  if(id==="detailModal"&&fxDeferredApproved){const fx=fxDeferredApproved;fxDeferredApproved=null;setTimeout(()=>fxRunApproved(fx),120);}
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const siModal = document.getElementById("studentInfoModal");
  if (siModal && siModal.classList.contains("open")) { skipStudentInfoPrompt(); return; }
  document.querySelectorAll(".modal-backdrop.open").forEach(el => el.classList.remove("open"));
  if (typeof closeDrawer === "function") closeDrawer();
});

function applyAppearance() {
  const s = state.settings || defaultState().settings;
  document.body.className = "";
  if (s.darkMode) document.body.classList.add("dark-mode");
  const vars = ["--primary", "--primary-2", "--accent-glow", "--primary-soft", "--primary-border"];
  vars.forEach(v => document.body.style.removeProperty(v));
  if (s.theme === "custom") {
    const hue = ((Number(s.customHue) || 270) % 360 + 360) % 360;
    const l1 = s.darkMode ? 70 : 46;
    const l2 = s.darkMode ? 76 : 56;
    document.body.style.setProperty("--primary", `hsl(${hue}, 78%, ${l1}%)`);
    document.body.style.setProperty("--primary-2", `hsl(${(hue + 38) % 360}, 85%, ${l2}%)`);
    document.body.style.setProperty("--accent-glow", `hsla(${hue}, 85%, 55%, 0.32)`);
    document.body.style.setProperty("--primary-soft", `hsla(${hue}, 85%, 55%, 0.15)`);
    document.body.style.setProperty("--primary-border", `hsla(${hue}, 85%, 60%, 0.45)`);
  } else if (s.theme && s.theme !== "default") {
    document.body.classList.add("theme-" + s.theme);
  }
  if (typeof bubbleRefreshColors === "function" && bubble.ready) bubbleRefreshColors();
  const meta = document.getElementById("metaThemeColor");
  if (meta) meta.setAttribute("content", s.darkMode ? "#05030a" : "#6b21a8");
}

function setCustomHue(hue) {
  if (!state.settings) state.settings = defaultState().settings;
  state.settings.theme = "custom";
  state.settings.customHue = Number(hue) || 0;
  applyAppearance();
  saveState();
  const label = document.getElementById("customHueLabel");
  if (label) label.textContent = "Tu color · " + Math.round(state.settings.customHue) + "°";
}

function getCourse(id) {
  return COURSES.find(c => c.id === id) || null;
}

function getApprovedCredits() {
  return COURSES.filter(c => state.approvedIds.includes(c.id)).reduce((a, b) => a + b.credits, 0);
}

function getCurrentCredits() {
  return COURSES.filter(c => state.currentIds.includes(c.id)).reduce((a, b) => a + b.credits, 0);
}

function getPlannedCredits() {
  return COURSES.filter(c => state.plannedIds.includes(c.id)).reduce((a, b) => a + b.credits, 0);
}

function isCourseUnlocked(c) {
  if (!c) return false;
  if (c.minCredits && getApprovedCredits() < c.minCredits) return false;
  if (c.minLevel === "Intermedio" && getApprovedCredits() < 135) return false;
  if (c.minLevel === "Avanzado" && getApprovedCredits() < 273) return false;
  const reqs = Array.isArray(c.prereqs) ? c.prereqs : [];
  return reqs.every(pid => state.approvedIds.includes(pid));
}

function getAverageGrade() {
  const vals = state.approvedIds
    .map(id => Number(state.grades?.[id]))
    .filter(n => !Number.isNaN(n) && n > 0);
  if (!vals.length) return null;
  return (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2);
}

function getWeightedAverageGrade() {
  let sumProd = 0;
  let sumCreds = 0;
  state.approvedIds.forEach(id => {
    const g = Number(state.grades?.[id]);
    const c = getCourse(id);
    if (!Number.isNaN(g) && g > 0 && c) {
      sumProd += g * c.credits;
      sumCreds += c.credits;
    }
  });
  if (!sumCreds) return null;
  return (sumProd / sumCreds).toFixed(2);
}

function getEstimatedGraduationText() {
  const appCreds = getApprovedCredits();
  const currCreds = getCurrentCredits();
  const remaining = Math.max(0, TOTAL_CREDITS_PLAN - (appCreds + currCreds));
  const now = new Date();
  const period = state.semesterPeriod || {};
  const endObj = period.endDate ? new Date(period.endDate + "T23:59:59") : null;
  const hasValidEnd = endObj && !isNaN(endObj.getTime());

  let baseMonth = hasValidEnd ? endObj.getMonth() : now.getMonth();
  let year = hasValidEnd ? endObj.getFullYear() : now.getFullYear();

  if (remaining === 0) {
    if (currCreds === 0) return "¡Créditos completados! Listo para egresar";
    if (hasValidEnd) {
      const mName = endObj.toLocaleDateString("es-MX", { month: "long" });
      return `${mName.charAt(0).toUpperCase() + mName.slice(1)} ${year} (al cerrar este semestre)`;
    }
    return baseMonth <= 5 ? `Mayo ${year} (al cerrar este semestre)` : `Diciembre ${year} (al cerrar este semestre)`;
  }

  const pace = currCreds >= 24 ? currCreds : 42;
  const futureSemsNeeded = Math.ceil(remaining / pace);

  let isFall = baseMonth >= 6;
  if (!hasValidEnd) {
    const isClosingFirstHalf = baseMonth >= 4 && baseMonth <= 6;
    const isClosingSecondHalf = baseMonth >= 10 || baseMonth === 0;
    const includesActiveSem = currCreds > 0 && !isClosingFirstHalf && !isClosingSecondHalf;
    if (isClosingFirstHalf) isFall = false;
    else if (baseMonth >= 10) isFall = true;
    const extraStep = includesActiveSem ? 1 : 0;
    for (let i = 0; i < futureSemsNeeded + extraStep; i++) {
      if (isFall) { isFall = false; year++; }
      else { isFall = true; }
    }
    return `${isFall ? "Diciembre" : "Mayo"} ${year} (~${futureSemsNeeded} sem. más)`;
  }

  for (let i = 0; i < futureSemsNeeded; i++) {
    if (isFall) { isFall = false; year++; }
    else { isFall = true; }
  }
  return `${isFall ? "Diciembre" : "Mayo"} ${year} (~${futureSemsNeeded} sem. más)`;
}

function saveSemesterPeriod(field, value) {
  if (!state.semesterPeriod) state.semesterPeriod = { label: "", startDate: "", endDate: "" };
  state.semesterPeriod[field] = value;
  saveState();
  render();
}

function getSemesterCountdownInfo() {
  const period = state.semesterPeriod || {};
  const now = new Date();
  const sDate = period.startDate ? new Date(period.startDate + "T00:00:00") : null;
  const eDate = period.endDate ? new Date(period.endDate + "T23:59:59") : null;
  const validStart = sDate && !isNaN(sDate.getTime());
  const validEnd = eDate && !isNaN(eDate.getTime());

  if (!validStart && !validEnd) return null;

  if (validStart && now < sDate) {
    const daysToStart = Math.ceil((sDate - now) / (1000 * 60 * 60 * 24));
    return {
      phase: "upcoming",
      shortText: daysToStart === 1 ? "Mañana inician clases" : `Faltan ${daysToStart} días para iniciar clases`,
      badgeClass: "b-plan",
      pct: 0
    };
  }

  if (validEnd) {
    const daysLeft = Math.ceil((eDate - now) / (1000 * 60 * 60 * 24));
    let pct = 0;
    if (validStart && eDate > sDate) {
      const elapsed = Math.max(0, Math.min(eDate - sDate, now - sDate));
      pct = Math.round((elapsed / (eDate - sDate)) * 100);
    }
    if (daysLeft < 0) {
      return { phase: "ended", shortText: "Semestre finalizado", badgeClass: "b-app", pct: 100 };
    }
    if (daysLeft === 0) {
      return { phase: "active", shortText: "¡Último día de semestre!", badgeClass: "b-curr", pct };
    }
    return {
      phase: "active",
      shortText: daysLeft === 1 ? "Falta 1 día para terminar este semestre" : `Faltan ${daysLeft} días para terminar este semestre`,
      badgeClass: daysLeft <= 14 ? "b-curr" : "b-avail",
      pct
    };
  }

  return null;
}

function getRelatedTreeSets(courseId) {
  const prereqSet = new Set();
  const unlockSet = new Set();

  function walkPrereqs(id) {
    const c = getCourse(id);
    if (!c) return;
    (c.prereqs || []).forEach(pid => {
      if (!prereqSet.has(pid)) {
        prereqSet.add(pid);
        walkPrereqs(pid);
      }
    });
  }

  function walkUnlocks(id) {
    COURSES.forEach(c => {
      if ((c.prereqs || []).includes(id) && !unlockSet.has(c.id)) {
        unlockSet.add(c.id);
        walkUnlocks(c.id);
      }
    });
  }

  walkPrereqs(courseId);
  walkUnlocks(courseId);
  return { prereqSet, unlockSet };
}

function toggleApproved(cid) {
  captureUndoSnapshot();
  const idx = state.approvedIds.indexOf(cid);
  if (idx >= 0) {
    state.approvedIds.splice(idx, 1);
    fxApprovedModalId=null;
    fxPending={type:"unapproved",cid,label:getCourse(cid)?.name||"",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null,unlockIds:[]};
    showToast("Materia desmarcada", true);
  } else {
    const beforeUnlocked = new Set(COURSES.filter(c=>isCourseUnlocked(c)).map(c=>c.id));
    state.approvedIds.push(cid);
    fxApprovedModalId=cid;fxApprovedModalAt=Date.now();
    fxPending={type:"approved",cid,label:getCourse(cid)?.name||"",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null,unlockIds:COURSES.filter(c=>!beforeUnlocked.has(c.id)&&isCourseUnlocked(c)&&!state.approvedIds.includes(c.id)).map(c=>c.id)};
    state.currentIds = state.currentIds.filter(x => x !== cid);
    state.plannedIds = state.plannedIds.filter(x => x !== cid);
    state.failedIds = state.failedIds.filter(x => x !== cid);
    showToast("✓ Materia aprobada", true);
  }
  saveState();
  render(true);
}

function togglePlanned(cid) {
  captureUndoSnapshot();
  if (state.approvedIds.includes(cid)) return;
  const idx = state.plannedIds.indexOf(cid);
  if (idx >= 0) {
    state.plannedIds.splice(idx, 1);
    fxPending={type:"planned-remove",cid,label:getCourse(cid)?.name||"Materia",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null};
    showToast("Quitada del planeador", true);
  } else {
    state.plannedIds.push(cid);
    fxPending={type:"planned-add",cid,label:getCourse(cid)?.name||"Materia",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null};
    state.currentIds = state.currentIds.filter(x => x !== cid);
    showToast("Agregada al planeador", true);
  }
  saveState();
  render(true);
}

function toggleCurrent(cid) {
  captureUndoSnapshot();
  if (state.approvedIds.includes(cid)) return;
  const idx = state.currentIds.indexOf(cid);
  if (idx >= 0) {
    state.currentIds.splice(idx, 1);
    state.currentSchedule = state.currentSchedule.filter(s => s.courseId !== cid);
    fxPending={type:"current-remove",cid};
    showToast("Quitada de semestre actual", true);
  } else {
    state.currentIds.push(cid);
    state.plannedIds = state.plannedIds.filter(x => x !== cid);
    fxPending={type:"current-add",cid};
    showToast("Marcada como cursando ahora", true);
  }
  saveState();
  render(true);
}

function setCourseGrade(cid, val) {
  const num = parseFloat(val);
  if (!state.grades) state.grades = {};
  if (Number.isNaN(num) || val === "") {
    delete state.grades[cid];
  } else {
    state.grades[cid] = Math.min(10, Math.max(0, num));
  }
  saveState();
  render(true);
}

function approveWholeLevel(levelName) {
  captureUndoSnapshot();
  const list = COURSES.filter(c => c.level === levelName);
  list.forEach(c => {
    if (!state.approvedIds.includes(c.id)) state.approvedIds.push(c.id);
    state.currentIds = state.currentIds.filter(x => x !== c.id);
    state.plannedIds = state.plannedIds.filter(x => x !== c.id);
  });
  saveState();
  showToast(`Nivel ${levelName} marcado como aprobado`, true);
  render();
}

function approveUpToBlock(blockNumber) {
  captureUndoSnapshot();
  const levelMap = { 1: ["Principiante", 1], 2: ["Principiante", 2], 3: ["Principiante", 3], 4: ["Intermedio", 1], 5: ["Intermedio", 2], 6: ["Intermedio", 3] };
  const order = ["Principiante", "Intermedio", "Avanzado"];
  const [targetLvl, targetCol] = levelMap[blockNumber] || ["Principiante", 1];
  const targetLvlIdx = order.indexOf(targetLvl);

  COURSES.forEach(c => {
    const cLvlIdx = order.indexOf(c.level);
    if (cLvlIdx < targetLvlIdx || (cLvlIdx === targetLvlIdx && (c.col || 1) <= targetCol)) {
      if (!state.approvedIds.includes(c.id)) state.approvedIds.push(c.id);
      state.currentIds = state.currentIds.filter(x => x !== c.id);
      state.plannedIds = state.plannedIds.filter(x => x !== c.id);
    }
  });
  saveState();
  showToast(`Bloques 1 al ${blockNumber} aprobados`, true);
  render();
}

function suggestNextSemester() {
  captureUndoSnapshot();
  const unlocked = COURSES.filter(c => !state.approvedIds.includes(c.id) && !state.currentIds.includes(c.id) && isCourseUnlocked(c));
  unlocked.sort((a, b) => getRelatedTreeSets(b.id).unlockSet.size - getRelatedTreeSets(a.id).unlockSet.size);
  let creds = 0;
  const picked = [];
  for (const c of unlocked) {
    if (creds + c.credits <= 46) {
      picked.push(c.id);
      creds += c.credits;
    }
  }
  state.plannedIds = picked;
  saveState();
  showToast(`${picked.length} materias (${creds} cr.) sugeridas en Planeador`, true);
  switchTab("planner");
}

function getBestRecommendedCourse() {
  const candidates = COURSES.filter(c =>
    !state.approvedIds.includes(c.id) &&
    !state.currentIds.includes(c.id) &&
    isCourseUnlocked(c)
  );
  if (!candidates.length) return null;
  candidates.sort((a, b) => {
    const uA = getRelatedTreeSets(a.id).unlockSet.size;
    const uB = getRelatedTreeSets(b.id).unlockSet.size;
    if (uB !== uA) return uB - uA;
    return b.credits - a.credits;
  });
  return candidates[0];
}

/* ===== Perfil del estudiante: nombre, matrícula y correo =====
   El campo studentInfo existía en el estado y en respaldo/importación,
   pero ninguna pantalla lo pedía ni lo mostraba. Al abrir, si falta
   nombre, matrícula o correo, se pide en tarjeta flotante; omitir o
   guardar incompleto no vuelve a preguntar hasta pasados 7 días.
   Sin nombre guardado el saludo es genérico ("Bienvenido"): la app no
   trae ningún nombre fijo, por si se pasa a otra persona. Un nombre ya
   guardado en el dispositivo se respeta tal cual. */
const STUDENT_INFO_REASK_MS = 7 * 24 * 60 * 60 * 1000;
function getStudentName() {
  return String(state.studentInfo?.name || "").trim();
}
function getWelcomeGreeting() {
  const n = getStudentName();
  return n ? "Bienvenido, " + n : "Bienvenido";
}
function studentInfoComplete() {
  const i = state.studentInfo || {};
  return !!(String(i.name || "").trim() && String(i.matricula || "").trim() && String(i.email || "").trim());
}
function maybeStudentInfoPrompt() {
  if (studentInfoComplete()) return;
  const i = state.studentInfo || {};
  const last = Math.max(Number(i.skippedAt) || 0, Number(i.promptedAt) || 0);
  if (last && Date.now() - last < STUDENT_INFO_REASK_MS) return;
  if (i.prompted && !last) return; /* ya se le preguntó en una versión anterior */
  if (document.querySelector(".modal-backdrop.open")) return;
  openStudentInfoModal();
}
function openStudentInfoModal() {
  const i = state.studentInfo || {};
  const body = document.getElementById("studentInfoModalBody");
  if (!body) return;
  body.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px;">
      <div>
        <div style="font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--primary);">Psicología UACJ</div>
        <h3 style="margin:3px 0 4px;font-size:20px;font-weight:800;">${escapeHtml(getWelcomeGreeting())}</h3>
        <p style="font-size:12.5px;color:var(--text-muted);margin:0;">Guarda tu nombre, tu matrícula y tu correo para tenerlos a la mano en tu calendario. Quedan solo en tu dispositivo y en tu respaldo.</p>
      </div>
      <button type="button" class="btn btn-outline btn-sm" onclick="skipStudentInfoPrompt()" aria-label="Omitir por ahora">✕</button>
    </div>
    <label style="font-size:12px;font-weight:700;display:block;margin:12px 0 4px;">Nombre</label>
    <input type="text" id="studentNameInput" class="input-field" autocomplete="name" placeholder="Tu nombre" value="${escapeHtml(i.name || "")}">
    <label style="font-size:12px;font-weight:700;display:block;margin:10px 0 4px;">Matrícula</label>
    <input type="text" id="studentMatriculaInput" class="input-field" inputmode="numeric" autocomplete="off" placeholder="Ej. 254389" value="${escapeHtml(i.matricula || "")}">
    <label style="font-size:12px;font-weight:700;display:block;margin:10px 0 4px;">Correo</label>
    <input type="email" id="studentEmailInput" class="input-field" autocomplete="email" placeholder="tu.correo@uacj.mx" value="${escapeHtml(i.email || "")}">
    <div class="modal-actions" style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px;flex-wrap:wrap;">
      <button type="button" class="btn btn-outline" onclick="skipStudentInfoPrompt()">Omitir por ahora</button>
      <button type="button" class="btn btn-primary" onclick="saveStudentInfoFromPrompt(this)">Guardar</button>
    </div>`;
  openModal("studentInfoModal");
}
function saveStudentInfoFromPrompt(btn) {
  const name = document.getElementById("studentNameInput")?.value.trim() || "";
  const matricula = document.getElementById("studentMatriculaInput")?.value.trim() || "";
  const email = document.getElementById("studentEmailInput")?.value.trim() || "";
  if (!name && !matricula && !email) { showToast("Escribe tu nombre, tu matrícula o tu correo, o elige Omitir por ahora"); return; }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Revisa el correo, parece incompleto");
    if (typeof fxMarkInvalid === "function") fxMarkInvalid(document.getElementById("studentEmailInput"));
    return;
  }
  state.studentInfo = { ...(state.studentInfo || {}), name, matricula, email, prompted: true, promptedAt: Date.now(), skippedAt: 0 };
  saveState();
  const done = () => { closeModal("studentInfoModal"); showToast("Perfil guardado"); render(true); };
  if (typeof fxSaveButton === "function" && btn) fxSaveButton(btn, done); else done();
}
function skipStudentInfoPrompt() {
  state.studentInfo = { ...(state.studentInfo || {}), prompted: true, skippedAt: Date.now() };
  saveState();
  closeModal("studentInfoModal");
}
function saveStudentProfile(btn) {
  const name = document.getElementById("profileNameInput")?.value.trim() || "";
  const matricula = document.getElementById("profileMatriculaInput")?.value.trim() || "";
  const email = document.getElementById("profileEmailInput")?.value.trim() || "";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("Revisa el correo, parece incompleto");
    if (typeof fxMarkInvalid === "function") fxMarkInvalid(document.getElementById("profileEmailInput"));
    return;
  }
  state.studentInfo = { ...(state.studentInfo || {}), name, matricula, email, prompted: true, promptedAt: Date.now(), skippedAt: 0 };
  saveState();
  const done = () => { showToast("Perfil guardado"); render(true); };
  if (typeof fxSaveButton === "function" && btn) fxSaveButton(btn, done); else done();
}

function renderTodayTab() {
  const now = new Date();
  const jsDay = now.getDay();
  const todayName = jsDay >= 1 && jsDay <= 6 ? DAYS[jsDay - 1] : null;
  const dateStr = now.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" });

  const todayClasses = [];
  if (todayName) {
    state.currentSchedule.forEach(item => {
      const c = getCourse(item.courseId);
      if (!c || item.modality === "virtual") return;
      (item.slots || []).forEach(sl => {
        if (sl.day === todayName) {
          todayClasses.push({
            course: c,
            teacher: item.teacher || "",
            room: item.room || "",
            modality: item.modality || "presencial",
            slot: sl
          });
        }
      });
    });
    todayClasses.sort((a, b) => timeToMin(a.slot.start) - timeToMin(b.slot.start));
  }

  const virtualNow = state.currentSchedule
    .filter(s => s.modality === "virtual" && getCourse(s.courseId))
    .map(s => ({ ...s, course: getCourse(s.courseId) }));

  const pendingTasks = state.tasks
    .filter(t => !t.done)
    .sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"))
    .slice(0, 6);

  const quote = PSYCH_QUOTES[now.getDate() % PSYCH_QUOTES.length];
  const nowMin = now.getHours()*60+now.getMinutes();
  const nextClass = todayClasses.find(i=>timeToMin(i.slot.end)>nowMin) || null;
  const dayPct = todayClasses.length ? Math.round(todayClasses.filter(i=>timeToMin(i.slot.end)<=nowMin).length/todayClasses.length*100) : Math.round(nowMin/1440*100);

  return `
    <div class="tab-view-enter">
      <div class="hero-banner">
        <div>
          <div style="font-size:12px;font-weight:700;opacity:0.86;text-transform:capitalize;">${escapeHtml(dateStr)}</div>
          <h2 style="margin:3px 0 4px;font-size:20px;font-weight:800;">${escapeHtml(getWelcomeGreeting())}</h2>
          <div style="font-size:12px;opacity:0.92;max-width:560px;">${escapeHtml(quote)}</div>
        </div>
        <div class="row-flex">
          <button class="btn btn-sm" style="background:rgba(255,255,255,0.22);color:#fff;border:1px solid rgba(255,255,255,0.35);" onclick="openNewTaskModal()">+ Tarea</button>
          <button class="btn btn-sm" style="background:#fff;color:var(--primary);" onclick="switchTab('map')">Ver Mapa</button>
        </div>
      </div>

      ${state.approvedIds.length === 0 ? `
        <div class="card">
          <div class="section-title"><span>🚀 Configuración rápida de avance</span></div>
          <p style="font-size:12.5px;color:var(--text-muted);margin:0 0 10px;">
            Si ya cursaste semestres anteriores, marca de un toque hasta qué bloque ya aprobaste:
          </p>
          <div class="row-flex">
            <button class="btn btn-outline btn-sm" onclick="approveUpToBlock(1)">Hasta Bloque 1</button>
            <button class="btn btn-outline btn-sm" onclick="approveUpToBlock(2)">Hasta Bloque 2</button>
            <button class="btn btn-outline btn-sm" onclick="approveUpToBlock(3)">Nivel Principiante</button>
            <button class="btn btn-outline btn-sm" onclick="approveUpToBlock(4)">Hasta Bloque 4</button>
            <button class="btn btn-outline btn-sm" onclick="approveUpToBlock(5)">Hasta Bloque 5</button>
            <button class="btn btn-outline btn-sm" onclick="approveUpToBlock(6)">Nivel Intermedio</button>
          </div>
        </div>
      ` : ""}

      <div class="split-layout">
        <div class="card">
          <div class="section-title">
            <span>Clases de Hoy ${todayName ? `(${todayName})` : ""}</span>
            <span class="row-flex" style="gap:6px;">
              <button class="btn btn-outline btn-sm" onclick="openMonthView()">📅 Mes</button>
              <button class="btn btn-outline btn-sm" onclick="switchTab('current')">Horario</button>
            </span>
          </div>
          ${todayClasses.length ? `<div class="fx-daybar" role="img" aria-label="Avance del día ${dayPct} por ciento"><div data-fx-bar="day" data-fx-width="${dayPct}" style="width:${dayPct}%;"></div></div>` + todayClasses.map(item => {
            const mod = getModalityMeta(item.modality);
            return `
              <div class="${nextClass&&item.course.id===nextClass.course.id&&item.slot.start===nextClass.slot.start?'fx-next-class':''}" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:8px;">
                <div>
                  <strong style="font-size:13.5px;">${escapeHtml(item.course.name)}</strong>
                  <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                    ${mod.icon} ${mod.short}${item.teacher ? " · 👤 " + escapeHtml(item.teacher) : ""}${item.room ? " · 📍 " + escapeHtml(item.room) : ""}
                  </div>
                </div>
                <span class="badge b-avail">${format12h(item.slot.start)} - ${format12h(item.slot.end)}</span>
              </div>
            `;
          }).join("") : `<p style="font-size:13px;color:var(--text-muted);margin:0;">No tienes clases con horario fijo programadas para hoy.</p>`}

          ${virtualNow.length ? `
            <div style="margin-top:10px;padding:8px 11px;border-radius:12px;background:var(--green-bg);font-size:12px;">
              <strong style="color:var(--green);">🌐 Campus Virtual (En línea):</strong>
              <div style="margin-top:2px;">${virtualNow.map(v => escapeHtml(v.course.name)).join(" · ")}</div>
            </div>
          ` : ""}
        </div>

        <div class="card">
          <div class="section-title">
            <span>Próximas Entregas (<span class="fx-count" data-fx-count="todayPending" data-fx-value="${pendingTasks.length}">${pendingTasks.length}</span>)</span>
            <button class="btn btn-outline btn-sm" onclick="switchTab('tasks')">Ver todas</button>
          </div>
          ${pendingTasks.length ? pendingTasks.map(t => {
            const c = getCourse(t.courseId);
            const overdue = isTaskOverdue(t);
            return `
              <div class="task-item ${overdue ? 'overdue' : ''}" style="cursor:pointer;" onclick="openTaskDetailModal('${t.id}')">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:9px;width:100%;min-width:0;">
                  <div style="min-width:0;">
                    <div style="font-size:13px;font-weight:800;">${escapeHtml(t.title)}</div>
                    <div style="font-size:11px;color:var(--text-muted);">${c ? escapeHtml(c.name) : "General"}${t.due ? " · " + formatDateTime(t.due) : ""}${taskDueChip(t)}</div>
                    ${t.notes ? `<div style="font-size:11px;color:var(--primary);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📝 ${escapeHtml(t.notes)}</div>` : ""}
                  </div>
                  <span style="font-size:12px;font-weight:800;color:var(--text-muted);flex-shrink:0;">Ver ›</span>
                </div>
              </div>
            `;
          }).join("") : `<p style="font-size:13px;color:var(--text-muted);margin:0;">¡Sin entregas pendientes! Usa <strong>+ Tarea</strong> para anotar exámenes o reportes.</p>`}
        </div>
      </div>
    </div>
  `;
}

function renderCourseCard(c) {
  const isApp = state.approvedIds.includes(c.id);
  const isPlan = state.plannedIds.includes(c.id);
  const isCurr = state.currentIds.includes(c.id);
  const isFail = state.failedIds.includes(c.id);
  const unlocked = isCourseUnlocked(c);

  let cls = "course-card";
  let badgeHtml = `<span class="badge b-avail">Disponible</span>`;
  if (isApp) { cls += " approved"; badgeHtml = `<span class="badge b-app">${fxCheckHtml()}Aprobada</span>`; }
  else if (isCurr) { cls += " current"; badgeHtml = `<span class="badge b-curr">Cursando</span>`; }
  else if (isPlan) { cls += " planned"; badgeHtml = `<span class="badge b-plan">Planeada</span>`; }
  else if (isFail) { cls += " failed"; badgeHtml = `<span class="badge b-fail">Recursar</span>`; }
  else if (!unlocked) { cls += " locked"; badgeHtml = `<span class="badge b-lock">🔒 Bloqueada</span>`; }

  const prereqNames = (c.prereqs || []).map(pid => getCourse(pid)?.name || pid);
  const grade = state.grades?.[c.id];

  return `
    <div class="${cls}" data-course-id="${c.id}" onclick="openCourseDetail('${c.id}')">
      <div class="course-cred-strip">
        <strong style="font-size:16px;">${c.credits}</strong>
        <span style="font-size:9.5px;font-weight:700;">CRÉD</span>
      </div>
      <div class="course-body-wide">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
            <div class="course-name">${escapeHtml(c.name)}</div>
            ${badgeHtml}
          </div>
          <div class="course-meta-line">${escapeHtml(c.code)} · ${escapeHtml(c.type)} · Bloque ${c.col || 1}${grade ? ` · Calif: <strong>${grade}</strong>` : ""}</div>
          ${prereqNames.length ? `<div class="course-req-line">Req: ${escapeHtml(prereqNames.join(", "))}</div>` : (c.note ? `<div class="course-req-line">${escapeHtml(c.note)}</div>` : "")}
        </div>
        <div class="course-actions-bar" onclick="event.stopPropagation()">
          <div class="row-flex" style="gap:5px;">
            <button class="mini-card-btn ${isApp ? 'is-app' : ''}" onclick="toggleApproved('${c.id}')">${isApp ? fxCheckHtml() + 'Aprobada' : 'Aprobar'}</button>
            ${!isApp ? `<button class="mini-card-btn ${isPlan ? 'is-plan' : ''}" onclick="togglePlanned('${c.id}')">${isPlan ? '✓ Planeada' : '+ Planear'}</button>` : ""}
          </div>
          <button class="mini-card-btn is-route" onclick="openCourseDetail('${c.id}')">Ver ruta ›</button>
        </div>
      </div>
    </div>
  `;
}

function hmapActionBarHtml(cid) {
  const c = getCourse(cid);
  if (!c) return "";
  const isApp = state.approvedIds.includes(cid);
  const isPlan = state.plannedIds.includes(cid);
  const status = isApp ? "✓ Aprobada · toca el nombre para ver detalle" : (isPlan ? "✓ En tu planeador · toca el nombre para ver detalle" : "Toca el nombre para ver detalle");
  return `<div class="hmap-action-top">
      <button type="button" class="hmap-action-name" onclick="openCourseDetail('${cid}')" aria-label="Ver detalle de ${escapeHtml(c.name)}">${escapeHtml(c.name)} ›<small>${status}</small></button>
      <button type="button" class="btn btn-outline hmap-action-close" onclick="clearMatrixSelection();" aria-label="Deseleccionar materia" title="Deseleccionar">✕</button>
    </div>
    <div class="hmap-action-main">
      <button type="button" class="btn ${isApp ? 'is-approved-state' : 'btn-green'}" aria-pressed="${isApp}" onclick="toggleApproved('${cid}')">${isApp ? '↩ Desaprobar' : '✓ Aprobar'}</button>
      <button type="button" class="btn ${isPlan ? 'is-planned-state' : 'btn-blue'}" aria-pressed="${isPlan}" ${isApp ? 'disabled title="Ya está aprobada"' : ''} onclick="togglePlanned('${cid}')">${isPlan ? 'Quitar del plan' : '+ Planear'}</button>
    </div>`;
}

function renderMapTab() {
  const appCreds = getApprovedCredits();
  const pct = Math.min(100, Math.round((appCreds / TOTAL_CREDITS_PLAN) * 100));
  const levelName = appCreds >= 273 ? "Avanzado" : (appCreds >= 135 ? "Intermedio" : "Principiante");
  const nextGoalTxt = appCreds < 135
    ? `Faltan ${135 - appCreds} cr. para Intermedio`
    : (appCreds < 273 ? `Faltan ${273 - appCreds} cr. para Avanzado` : "Nivel máximo alcanzado");

  const filtered = COURSES.filter(c => {
    if (selectedLevel !== "Todos" && c.level !== selectedLevel) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      if (!c.name.toLowerCase().includes(q) && !c.code.toLowerCase().includes(q)) return false;
    }
    const isApp = state.approvedIds.includes(c.id);
    const unlocked = isCourseUnlocked(c);
    if (mapStatusFilter === "approved" && !isApp) return false;
    if (mapStatusFilter === "available" && (isApp || !unlocked)) return false;
    if (mapStatusFilter === "planned" && !state.plannedIds.includes(c.id)) return false;
    if (mapStatusFilter === "locked" && (isApp || unlocked)) return false;
    return true;
  });

  const levels = ["Principiante", "Intermedio", "Avanzado"];
  const relSets = selectedMatrixCourseId ? getRelatedTreeSets(selectedMatrixCourseId) : { prereqSet: new Set(), unlockSet: new Set() };

  return `
    <div class="tab-view-enter">
      <div class="overview-grid-2x2">
        <div class="ov-card">
          <div class="ov-top"><span>Progreso Total</span><span class="badge b-app">${pct}%</span></div>
          <div class="ov-big"><span class="fx-count" data-fx-count="approvedCredits" data-fx-value="${appCreds}">${appCreds}</span> <span class="muted-unit">/ ${TOTAL_CREDITS_PLAN} cr.</span></div>
          <div class="ov-bar-track"><div class="ov-bar-fill" data-fx-bar="credits" data-fx-width="${pct}" style="width:${pct}%;"></div></div>
        </div>
        <div class="ov-card">
          <div class="ov-top"><span>Nivel Curricular</span></div>
          <div class="ov-big" style="font-size:18px;color:var(--primary);">${levelName}</div>
          <div class="ov-sub">${nextGoalTxt}</div>
        </div>
      </div>

      <div class="card">
        <div class="section-title">
          <span>Mapa Curricular (${filtered.length} materias)</span>
          <div class="mode-switch-wrap" data-fx-slide="map-orientation" style="margin-bottom:0;width:220px;">
            <button type="button" class="mode-switch-btn ${mapOrientation === 'horizontal' ? 'active' : ''}" onclick="mapOrientation='horizontal'; render();">⇄ Horizontal</button>
            <button type="button" class="mode-switch-btn ${mapOrientation === 'vertical' ? 'active' : ''}" onclick="mapOrientation='vertical'; render();">☰ Lista Vertical</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:8px;margin-bottom:8px;">
          <input type="search" class="search-input" style="margin-bottom:0;" placeholder="Buscar materia o clave..." value="${escapeHtml(searchQuery)}" oninput="handleSearchInput(this);">
          <select style="margin-bottom:0;font-weight:700;" onchange="mapStatusFilter=this.value; render();">
            <option value="all" ${mapStatusFilter === 'all' ? 'selected' : ''}>Estado: Todas (${COURSES.length})</option>
            <option value="available" ${mapStatusFilter === 'available' ? 'selected' : ''}>Disponibles</option>
            <option value="approved" ${mapStatusFilter === 'approved' ? 'selected' : ''}>Aprobadas (${state.approvedIds.length})</option>
            <option value="planned" ${mapStatusFilter === 'planned' ? 'selected' : ''}>Planeadas (${state.plannedIds.length})</option>
            <option value="locked" ${mapStatusFilter === 'locked' ? 'selected' : ''}>Bloqueadas</option>
          </select>
        </div>

        <div class="sem-pills-strip" data-fx-slide="map-level" style="margin-bottom:4px;padding-bottom:6px;">
          ${["Todos", "Principiante", "Intermedio", "Avanzado"].map(lvl => `
            <button type="button" class="sem-pill ${selectedLevel === lvl ? 'active' : ''}" onclick="selectedLevel='${lvl}'; render();">
              ${lvl}
            </button>
          `).join("")}
        </div>

        <details class="fold">
          <summary>Herramientas rápidas de mapa y carga</summary>
          <div class="row-flex" style="padding-top:6px;">
            <button class="btn btn-primary btn-sm" onclick="suggestNextSemester()">✨ Sugerir próximo semestre</button>
            <button class="btn btn-outline btn-sm" onclick="approveWholeLevel('Principiante')">✓ Aprobar Principiante</button>
            <button class="btn btn-outline btn-sm" onclick="approveWholeLevel('Intermedio')">✓ Aprobar Intermedio</button>
            <button class="btn btn-outline btn-sm" onclick="openNewCourseModal()">+ Nueva materia</button>
          </div>
        </details>
      </div>

      ${mapOrientation === "horizontal" ? `
        <div class="hmap-legend-bar" id="hmapLegendBar">
          <span>
            ${selectedMatrixCourseId
              ? `Seriación de <strong>${escapeHtml(getCourse(selectedMatrixCourseId)?.name || "")}</strong> · <span style="color:#d97706;font-weight:800;">--- Prerrequisitos</span> · <span style="color:#0891b2;font-weight:800;">--- Desbloquea</span>`
              : "Toca cualquier materia para ver sus flechas curvas de seriación."}
          </span>

        </div>

        <div class="hmap-outer" id="hmapOuter" onclick="if(event.target===this || event.target.id==='hmapCanvasWrap' || event.target.classList.contains('hmap-levels-row')){ clearMatrixSelection(); }">
          <div class="hmap-canvas-wrap" id="hmapCanvasWrap">
            <svg class="hmap-svg-layer" id="hmapSvgLayer"></svg>
            <div class="hmap-levels-row">
              ${levels.map(lvl => {
                const lvlCourses = filtered.filter(c => c.level === lvl);
                return `
                  <div class="hmap-level-box">
                    <div class="hmap-level-head">
                      <span>Nivel ${lvl}</span>
                      <span>${lvlCourses.length} mat.</span>
                    </div>
                    <div class="hmap-cols-grid">
                      ${[1, 2, 3].map(colNum => {
                        const colCourses = lvlCourses.filter(c => (c.col || 1) === colNum);
                        return `
                          <div class="hmap-col">
                            <div class="hmap-col-label">Bloque ${colNum}</div>
                            ${colCourses.map(c => {
                              const isApp = state.approvedIds.includes(c.id);
                              const isCurr = state.currentIds.includes(c.id);
                              const isPlan = state.plannedIds.includes(c.id);
                              const unlocked = isCourseUnlocked(c);
                              let cls = "hmap-node";
                              if (isApp) cls += " approved";
                              else if (isCurr) cls += " current";
                              else if (isPlan) cls += " planned";
                              else if (!unlocked) cls += " locked";

                              if (selectedMatrixCourseId) {
                                if (selectedMatrixCourseId === c.id) cls += " is-selected";
                                else if (relSets.prereqSet.has(c.id)) cls += " is-prereq-rel";
                                else if (relSets.unlockSet.has(c.id)) cls += " is-unlock-rel";
                                else cls += " dimmed";
                              }

                              return `
                                <div class="${cls}" data-node-id="${c.id}" onclick="event.stopPropagation(); handleMatrixNodeClick('${c.id}')">
                                  <div style="font-size:10.5px;font-weight:800;line-height:1.18;">${escapeHtml(c.name)}</div>
                                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;font-size:9.5px;color:var(--text-muted);font-weight:700;">
                                    <span>${c.credits} cr.</span>
                                    <span>${isApp ? fxCheckHtml() : (isCurr ? 'Cursando' : (isPlan ? 'Plan' : (!unlocked ? '🔒' : 'Disp.')))}</span>
                                  </div>

                                </div>
                              `;
                            }).join("")}
                          </div>
                        `;
                      }).join("")}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        </div>
        <div class="hmap-action-bar" id="hmapActionBar" style="${selectedMatrixCourseId?'':'display:none;'}">
          ${selectedMatrixCourseId ? hmapActionBarHtml(selectedMatrixCourseId) : ""}
        </div>
      ` : `
        ${levels.map(lvl => {
          const lvlCourses = filtered.filter(c => c.level === lvl);
          if (!lvlCourses.length) return "";
          const lvlCreds = lvlCourses.reduce((a, b) => a + b.credits, 0);
          return `
            <div class="sem-section-header">
              <div class="sem-section-title">Nivel ${lvl} <span>(${lvlCourses.length} materias)</span></div>
              <div class="sem-section-creds">${lvlCreds} créd.</div>
            </div>
            <div class="courses-grid">
              ${lvlCourses.map(c => renderCourseCard(c)).join("")}
            </div>
          `;
        }).join("")}
      `}
    </div>
  `;
}

function updateMatrixSelectionUI() {
  const wrap = document.getElementById("hmapCanvasWrap");
  if (!wrap) { render(true); return; }
  const relSets = selectedMatrixCourseId
    ? getRelatedTreeSets(selectedMatrixCourseId)
    : { prereqSet: new Set(), unlockSet: new Set() };

  wrap.querySelectorAll(".hmap-node").forEach(node => {
    const id = node.getAttribute("data-node-id");
    node.classList.remove("is-selected", "is-prereq-rel", "is-unlock-rel", "dimmed");
    if (!selectedMatrixCourseId) return;
    if (id === selectedMatrixCourseId) {
      node.classList.add("is-selected");
    } else if (relSets.prereqSet.has(id)) node.classList.add("is-prereq-rel");
    else if (relSets.unlockSet.has(id)) node.classList.add("is-unlock-rel");
    else node.classList.add("dimmed");
  });

  const legend = document.getElementById("hmapLegendBar");
  if (legend) {
    if (selectedMatrixCourseId) {
      const name = escapeHtml(getCourse(selectedMatrixCourseId)?.name || "");
      legend.innerHTML = `<span>Seriación de <strong>${name}</strong> · <span style="color:#d97706;font-weight:800;">--- Prerrequisitos</span> · <span style="color:#0891b2;font-weight:800;">--- Desbloquea</span></span>`;
    } else {
      legend.innerHTML = `<span>Toca cualquier materia para ver sus flechas curvas de seriación.</span>`;
    }
  }
  const bar=document.getElementById("hmapActionBar");
  if(bar){
    if(selectedMatrixCourseId){
      bar.style.display="flex";
      bar.innerHTML=hmapActionBarHtml(selectedMatrixCourseId);
    }else{bar.style.display="none";bar.innerHTML="";}
  }
  requestAnimationFrame(drawHorizontalMapArrows);
}

function handleMatrixNodeClick(cid) {
  selectedMatrixCourseId = (selectedMatrixCourseId === cid) ? null : cid;
  updateMatrixSelectionUI();
}

function clearMatrixSelection() {
  if (!selectedMatrixCourseId) return;
  selectedMatrixCourseId = null;
  updateMatrixSelectionUI();
}

function drawHorizontalMapArrows() {
  const svg = document.getElementById("hmapSvgLayer");
  const wrap = document.getElementById("hmapCanvasWrap");
  if (!svg || !wrap) return;
  svg.innerHTML = "";
  if (!selectedMatrixCourseId) return;

  const selNode = wrap.querySelector(`[data-node-id="${selectedMatrixCourseId}"]`);
  if (!selNode) return;

  const wrapRect = wrap.getBoundingClientRect();
  const getBox = (el) => {
    const r = el.getBoundingClientRect();
    return {
      left: r.left - wrapRect.left,
      right: r.right - wrapRect.left,
      top: r.top - wrapRect.top,
      bottom: r.bottom - wrapRect.top,
      midY: (r.top - wrapRect.top) + r.height / 2,
      midX: (r.left - wrapRect.left) + r.width / 2
    };
  };

  const selBox = getBox(selNode);
  const { prereqSet, unlockSet } = getRelatedTreeSets(selectedMatrixCourseId);
  let pathsHtml = `
    <defs>
      <marker id="arrowPrereq" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#f59e0b"></path>
      </marker>
      <marker id="arrowUnlock" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,1 L7,4 L0,7 Z" fill="#06b6d4"></path>
      </marker>
    </defs>
  `;

  const makeCurve = (fromBox, toBox, cls, markerId) => {
    const goRight = toBox.midX >= fromBox.midX;
    const x1 = goRight ? fromBox.right : fromBox.left;
    const y1 = fromBox.midY;
    const x2 = goRight ? toBox.left : toBox.right;
    const y2 = toBox.midY;
    const dx = Math.max(36, Math.abs(x2 - x1) * 0.48);
    const c1x = goRight ? x1 + dx : x1 - dx;
    const c2x = goRight ? x2 - dx : x2 + dx;
    return `<path class="hmap-arrow-path ${cls}" d="M ${x1} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${x2} ${y2}" marker-end="url(#${markerId})"></path>`;
  };

  prereqSet.forEach(pid => {
    const pEl = wrap.querySelector(`[data-node-id="${pid}"]`);
    if (pEl) pathsHtml += makeCurve(getBox(pEl), selBox, "hmap-arrow-prereq", "arrowPrereq");
  });

  unlockSet.forEach(uid => {
    const uEl = wrap.querySelector(`[data-node-id="${uid}"]`);
    if (uEl) pathsHtml += makeCurve(selBox, getBox(uEl), "hmap-arrow-unlock", "arrowUnlock");
  });

  svg.innerHTML = pathsHtml;
}

function openCourseDetail(cid, focusTree = false, readOnly = false) {
  const c = getCourse(cid);
  if (!c) return;

  if (focusTree && currentTab === "map" && mapOrientation === "horizontal") {
    selectedMatrixCourseId = cid;
    if (document.getElementById("hmapCanvasWrap")) updateMatrixSelectionUI();
    else render(true);
  }

  const isApp = state.approvedIds.includes(c.id);
  const isCurr = state.currentIds.includes(c.id);
  const isPlan = state.plannedIds.includes(c.id);
  const unlocked = isCourseUnlocked(c);
  const grade = state.grades?.[c.id] ?? "";

  const prereqCourses = (c.prereqs || []).map(pid => getCourse(pid)).filter(Boolean);
  const unlockCourses = COURSES.filter(x => (x.prereqs || []).includes(c.id));

  let statusPill = `<span class="detail-status-pill is-avail">Disponible para cursar</span>`;
  if (isApp) statusPill = `<span class="detail-status-pill is-app">${fxCheckHtml()}Materia Aprobada</span>`;
  else if (isCurr) statusPill = `<span class="detail-status-pill">Cursando este semestre</span>`;
  else if (isPlan) statusPill = `<span class="detail-status-pill">En tu planeador</span>`;
  else if (!unlocked) statusPill = `<span class="detail-status-pill">🔒 Bloqueada por prerrequisitos</span>`;

  document.getElementById("detailModalBody").classList.toggle("fx-approved-in-modal",
    isApp && fxApprovedModalId === c.id && Date.now() - fxApprovedModalAt < 4000);
  document.getElementById("detailModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
      <div>
        <div class="detail-top-meta">${escapeHtml(c.code)} · Nivel ${escapeHtml(c.level)} · ${c.credits} créditos · ${escapeHtml(c.type)}</div>
        <h2 class="detail-title-lg">${escapeHtml(c.name)}</h2>
      </div>
      <button class="btn btn-outline btn-sm" onclick="closeModal('detailModal')">✕</button>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
      ${statusPill}
      ${!readOnly ? `<button class="btn btn-outline btn-sm" onclick="closeModal('detailModal'); openEditCourseModal('${c.id}');">✎ Editar materia</button>` : `<span class="badge b-lock">Solo lectura</span>`}
    </div>

    ${c.note ? `<div style="margin-top:10px;padding:8px 11px;border-radius:11px;background:var(--surface-2);font-size:12px;color:var(--text-muted);">ℹ️ ${escapeHtml(c.note)}</div>` : ""}

    ${!readOnly ? `
      <div class="detail-action-row">
        <button class="detail-big-btn btn-soft-green ${isApp ? 'active' : ''}" onclick="toggleApproved('${c.id}'); openCourseDetail('${c.id}', false, false);">
          ${isApp ? fxCheckHtml() + 'Aprobada' : 'Marcar Aprobada'}
        </button>
        <button class="detail-big-btn btn-soft-blue ${isPlan ? 'active' : ''}" ${isApp ? 'disabled' : ''} onclick="togglePlanned('${c.id}'); openCourseDetail('${c.id}', false, false);">
          ${isPlan ? '✓ Planeada' : '+ Planear'}
        </button>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
        <button class="btn ${isCurr ? 'btn-amber' : 'btn-outline'} btn-sm" ${isApp ? 'disabled' : ''} onclick="toggleCurrent('${c.id}'); openCourseDetail('${c.id}', false, false);">
          ${isCurr ? '✓ Cursando ahora' : 'Marcar Cursando'}
        </button>
        <div style="display:flex;align-items:center;gap:6px;">
          <label style="font-size:12px;font-weight:700;white-space:nowrap;">Calif:</label>
          <input type="number" step="0.1" min="0" max="10" placeholder="0 - 10" style="margin-bottom:0;padding:6px 9px;" value="${grade}" onchange="setCourseGrade('${c.id}', this.value)">
        </div>
      </div>
    ` : ""}

    <div class="detail-group-label">Prerrequisitos (${prereqCourses.length})</div>
    ${prereqCourses.length ? prereqCourses.map(p => {
      const pDone = state.approvedIds.includes(p.id);
      return `
        <div class="relation-card req-card ${pDone ? 'done' : ''}" onclick="openCourseDetail('${p.id}', false, ${readOnly})">
          <div>
            <strong style="font-size:13px;">${escapeHtml(p.name)}</strong>
            <div style="font-size:11px;opacity:0.85;">${escapeHtml(p.code)} · Nivel ${p.level}</div>
          </div>
          <span style="font-size:12px;font-weight:800;">${pDone ? '✓ Aprobada' : 'Pendiente ›'}</span>
        </div>
      `;
    }).join("") : `<p style="font-size:12.5px;color:var(--text-muted);margin:0 0 8px;">Sin prerrequisitos directos.</p>`}

    <div class="detail-group-label">Materias que desbloquea (${unlockCourses.length})</div>
    ${unlockCourses.length ? unlockCourses.map(u => `
      <div class="relation-card unlock-card" onclick="openCourseDetail('${u.id}', false, ${readOnly})">
        <div>
          <strong style="font-size:13px;">${escapeHtml(u.name)}</strong>
          <div style="font-size:11px;opacity:0.85;">${escapeHtml(u.code)} · Nivel ${u.level} · ${u.credits} créd.</div>
        </div>
        <span style="font-size:12px;font-weight:800;">Ver ›</span>
      </div>
    `).join("") : `<p style="font-size:12.5px;color:var(--text-muted);margin:0;">No es prerrequisito directo de materias posteriores.</p>`}
  `;
  openModal("detailModal");
  if(document.getElementById("detailModalBody").classList.contains("fx-approved-in-modal"))
    document.querySelectorAll("#detailModalBody .detail-big-btn .fx-check").forEach(ch=>fxSpringCheck(ch,40));
}

function openNewCourseModal() {
  document.getElementById("editCourseModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="margin:0;font-size:17px;color:var(--primary);">+ Agregar Materia / Optativa</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal('editCourseModal')">✕</button>
    </div>
    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Nombre de la materia</label>
    <input type="text" id="ncName" class="input-field" placeholder="Ej. Psicología Forense">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Clave</label>
        <input type="text" id="ncCode" class="input-field" value="OPT-EXT">
      </div>
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Créditos</label>
        <input type="number" id="ncCredits" class="input-field" min="1" max="20" value="8">
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Nivel</label>
        <select id="ncLevel">
          <option value="Principiante">Principiante</option>
          <option value="Intermedio">Intermedio</option>
          <option value="Avanzado" selected>Avanzado</option>
        </select>
      </div>
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Bloque (1-3)</label>
        <select id="ncCol">
          <option value="1">Bloque 1</option>
          <option value="2">Bloque 2</option>
          <option value="3" selected>Bloque 3</option>
        </select>
      </div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
      <button class="btn btn-outline" onclick="closeModal('editCourseModal')">Cancelar</button>
      <button class="btn btn-primary" onclick="saveNewCustomCourse(this)">Agregar al mapa</button>
    </div>
  `;
  openModal("editCourseModal");
}

function saveNewCustomCourse(btn) {
  if (fxSaveBusy(btn)) return;
  const name = (document.getElementById("ncName")?.value || "").trim();
  if (!name) { showToast("Escribe el nombre de la materia"); fxMarkInvalid(document.getElementById("ncName")); return; }
  const code = (document.getElementById("ncCode")?.value || "").trim() || "OPT-EXT";
  const credits = Math.max(1, parseInt(document.getElementById("ncCredits")?.value, 10) || 8);
  const level = document.getElementById("ncLevel")?.value || "Avanzado";
  const col = parseInt(document.getElementById("ncCol")?.value, 10) || 3;

  if (!Array.isArray(state.customCourses)) state.customCourses = [];
  state.customCourses.push({
    id: "custom-" + Date.now(),
    code,
    name,
    credits,
    type: "Optativa",
    level,
    col,
    prereqs: []
  });
  rebuildCoursesCatalog();
  saveState();
  fxSaveButton(btn, () => { closeModal("editCourseModal"); showToast("Materia agregada al mapa"); render(); });
}

function openEditCourseModal(cid) {
  const c = getCourse(cid);
  if (!c) return;
  document.getElementById("editCourseModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="margin:0;font-size:17px;color:var(--primary);">Editar Materia</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal('editCourseModal')">✕</button>
    </div>
    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Nombre</label>
    <input type="text" id="ecName" class="input-field" value="${escapeHtml(c.name)}">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Clave</label>
        <input type="text" id="ecCode" class="input-field" value="${escapeHtml(c.code)}">
      </div>
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Créditos</label>
        <input type="number" id="ecCredits" class="input-field" min="1" max="20" value="${c.credits}">
      </div>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
      <button class="btn btn-outline" onclick="closeModal('editCourseModal')">Cancelar</button>
      <button class="btn btn-primary" onclick="saveCourseEdit('${c.id}', this)">Guardar cambios</button>
    </div>
  `;
  openModal("editCourseModal");
}

function saveCourseEdit(cid, btn) {
  if (fxSaveBusy(btn)) return;
  const name = (document.getElementById("ecName")?.value || "").trim();
  if (!name) { showToast("Escribe el nombre de la materia"); fxMarkInvalid(document.getElementById("ecName")); return; }
  const code = (document.getElementById("ecCode")?.value || "").trim() || "PSI";
  const credits = Math.max(1, parseInt(document.getElementById("ecCredits")?.value, 10) || 8);

  const customIdx = (state.customCourses || []).findIndex(x => x.id === cid);
  if (customIdx >= 0) {
    state.customCourses[customIdx] = { ...state.customCourses[customIdx], name, code, credits };
  } else {
    if (!state.courseOverrides) state.courseOverrides = {};
    state.courseOverrides[cid] = { ...(state.courseOverrides[cid] || {}), name, code, credits };
  }
  rebuildCoursesCatalog();
  saveState();
  fxSaveButton(btn, () => { closeModal("editCourseModal"); showToast("Materia actualizada"); render(); });
}

function getActiveScheduleOption() {
  if (!Array.isArray(state.scheduleOptions) || !state.scheduleOptions.length) {
    state.scheduleOptions = [{ id: "opt-1", name: "Opción A", selections: {} }];
  }
  let found = state.scheduleOptions.find(o => o.id === state.activeOptionId);
  if (!found) {
    found = state.scheduleOptions[0];
    state.activeOptionId = found.id;
  }
  if (!found.selections) found.selections = {};
  return found;
}

function setGroupDraftField(field, val) {
  plannerGroupDraft[field] = val;
  render(true);
}

function toggleGroupDraftDay(dayName) {
  const idx = plannerGroupDraft.days.indexOf(dayName);
  if (idx >= 0) {
    if (plannerGroupDraft.days.length > 1) plannerGroupDraft.days.splice(idx, 1);
  } else {
    plannerGroupDraft.days.push(dayName);
    if (!plannerGroupDraft.perDaySlots[dayName]) {
      plannerGroupDraft.perDaySlots[dayName] = { start: plannerGroupDraft.start, end: plannerGroupDraft.end };
    }
  }
  render(true);
}

function timeToMin(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return 0;
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

function format12h(hhmm) {
  if (!hhmm || !hhmm.includes(":")) return hhmm || "";
  let [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "pm" : "am";
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, "0")}${ampm}`;
}

function slotsOverlap(s1, s2) {
  if (!s1 || !s2 || s1.day !== s2.day) return false;
  const a1 = timeToMin(s1.start), a2 = timeToMin(s1.end);
  const b1 = timeToMin(s2.start), b2 = timeToMin(s2.end);
  return a1 < b2 && b1 < a2;
}

function findConflictsInEntries(entries) {
  const clashes = [];
  for (let i = 0; i < entries.length; i++) {
    for (let j = i + 1; j < entries.length; j++) {
      if (entries[i].course.id !== entries[j].course.id && slotsOverlap(entries[i].slot, entries[j].slot)) {
        clashes.push(`${entries[i].course.name} vs ${entries[j].course.name} (${entries[i].slot.day})`);
      }
    }
  }
  return Array.from(new Set(clashes));
}

function renderVisualCalendarGrid(entries) {
  const activeDays = DAYS.slice(0, 5);
  if (entries.some(e => e.slot.day === "Sábado")) activeDays.push("Sábado");

  const ROW_H = 24;
  let minHour = entries.length ? 23 : 8;
  let maxHour = entries.length ? 6 : 18;
  entries.forEach(e => {
    const sH = Math.floor(timeToMin(e.slot.start) / 60);
    const eH = Math.ceil(timeToMin(e.slot.end) / 60);
    if (sH < minHour) minHour = sH;
    if (eH > maxHour) maxHour = eH;
  });
  minHour = Math.max(6, minHour);
  maxHour = Math.min(23, Math.max(minHour + 4, maxHour));
  const totalHours = maxHour - minHour;
  const colHeight = totalHours * ROW_H;

  const hoursList = [];
  for (let h = minHour; h < maxHour; h++) hoursList.push(h);

  return `
    <div class="cal-grid-wrap">
      <div class="cal-grid" style="grid-template-columns: 40px repeat(${activeDays.length}, minmax(54px, 1fr));">
        <div class="cal-head">Hora</div>
        ${activeDays.map(d => `<div class="cal-head">${d.slice(0, 3)}</div>`).join("")}

        <div class="cal-time-col" style="height:${colHeight}px;">
          ${hoursList.map(h => `<div class="cal-time-slot">${String(h).padStart(2, "0")}:00</div>`).join("")}
        </div>

        ${activeDays.map(dayName => {
          const dayItems = entries.filter(e => e.slot.day === dayName);
          return `
            <div class="cal-day-col" style="height:${colHeight}px;">
              ${dayItems.map(item => {
                const startM = timeToMin(item.slot.start) - minHour * 60;
                const durM = Math.max(30, timeToMin(item.slot.end) - timeToMin(item.slot.start));
                const topPx = (startM / 60) * ROW_H;
                const heightPx = Math.max(18, (durM / 60) * ROW_H - 2);
                const hasClash = dayItems.some(other => other !== item && slotsOverlap(item.slot, other.slot));
                const mod = getModalityMeta(item.modality);
                const blockBg = hasClash
                  ? ""
                  : (item.modality === "teams" ? "background:var(--blue-bg);border-left-color:var(--blue);" : "");
                return `
                  <div class="cal-event-block ${hasClash ? 'clash' : ''}" style="top:${topPx}px;height:${heightPx}px;left:2px;right:2px;${blockBg}" title="${escapeHtml(item.course.name)} (${format12h(item.slot.start)}-${format12h(item.slot.end)})">
                    <div style="font-size:9px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${mod.icon} ${escapeHtml(item.course.name)}</div>
                    ${heightPx >= 28 ? `<div style="font-size:8px;opacity:0.85;">${format12h(item.slot.start)}-${format12h(item.slot.end)}</div>` : ""}
                  </div>
                `;
              }).join("")}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

/* === Vista de mes limpia: carga por color, tap = tarjeta flotante del día ===
   Solo usa datos que Leo ya tiene (horario actual + tareas). Nada se guarda:
   el cursor del mes y el día elegido viven solo en esta sesión. */
function monthKeyOf(y, m, d) {
  return y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}
function monthParseKey(key) {
  const m = String(key || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
}
function monthClassesForDate(date) {
  const jsDay = date.getDay();
  if (jsDay < 1 || jsDay > 6) return [];
  const dayName = DAYS[jsDay - 1];
  const out = [];
  (state.currentSchedule || []).forEach(item => {
    if (item.modality === "virtual") return;
    const c = getCourse(item.courseId);
    if (!c) return;
    (item.slots || []).forEach(sl => {
      if (sl.day === dayName) out.push({ course: c, teacher: item.teacher || "", room: item.room || "", modality: item.modality || "presencial", slot: sl });
    });
  });
  out.sort((a, b) => timeToMin(a.slot.start) - timeToMin(b.slot.start));
  return out;
}
function monthTasksForDate(key, includeDone) {
  return (state.tasks || [])
    .filter(t => t.due && String(t.due).slice(0, 10) === key && (includeDone || !t.done))
    .sort((a, b) => String(a.due).localeCompare(String(b.due)));
}
/* Carga del día: rojo si hay entrega; ámbar si hay 3+ clases o 6+ horas de clase;
   verde tranquilo en cualquier otro caso (incluye día libre). */
function monthLoadLevel(classCount, classMinutes, taskCount) {
  if (taskCount > 0) return "delivery";
  if (classCount >= 3 || classMinutes >= 360) return "busy";
  return "calm";
}
function monthDayInfo(date) {
  const key = monthKeyOf(date.getFullYear(), date.getMonth(), date.getDate());
  const classes = monthClassesForDate(date);
  const minutes = classes.reduce((acc, i) => acc + Math.max(0, timeToMin(i.slot.end) - timeToMin(i.slot.start)), 0);
  const tasks = monthTasksForDate(key, false);
  return { date, key, classes, minutes, tasks, level: monthLoadLevel(classes.length, minutes, tasks.length) };
}
/* Entregas en días seguidos a partir de llaves YYYY-MM-DD (fecha local, sin desfase). */
function monthConsecutiveDeliveryRuns(keys) {
  const uniq = Array.from(new Set(keys)).sort();
  const runs = [];
  let run = [];
  uniq.forEach(k => {
    const prev = run.length ? monthParseKey(run[run.length - 1]) : null;
    const cur = monthParseKey(k);
    if (prev && cur && Math.round((cur - prev) / 86400000) === 1) run.push(k);
    else { if (run.length >= 2) runs.push(run); run = [k]; }
  });
  if (run.length >= 2) runs.push(run);
  return runs;
}
function monthWeekReading(year, month) {
  const first = new Date(year, month, 1);
  const last = new Date(year, month + 1, 0);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const isCurrentMonth = year === now.getFullYear() && month === now.getMonth();
  const monday = new Date(year, month, 1 - ((first.getDay() + 6) % 7));
  const weeks = [];
  const deliveryKeys = [];
  let hasFixedSchedule = false;
  for (let wStart = new Date(monday); wStart <= last; wStart.setDate(wStart.getDate() + 7)) {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(wStart.getFullYear(), wStart.getMonth(), wStart.getDate() + i);
      const info = monthDayInfo(d);
      days.push(info);
      if (info.classes.length) hasFixedSchedule = true;
      if (d >= first && d <= last) info.tasks.forEach(() => deliveryKeys.push(info.key));
    }
    const classCount = days.reduce((a, x) => a + x.classes.length, 0);
    const minutes = days.reduce((a, x) => a + x.minutes, 0);
    const taskCount = days.reduce((a, x) => a + x.tasks.length, 0);
    const busyDays = days.filter(x => x.level === "busy").length;
    weeks.push({
      start: days[0].date, end: days[6].date, classCount, minutes, taskCount, busyDays,
      score: taskCount * 4 + busyDays * 1.5 + classCount * 0.35 + minutes / 600
    });
  }
  const candidates = isCurrentMonth ? weeks.filter(w => w.end >= today) : weeks;
  const pool = candidates.length ? candidates : weeks;
  const lightest = pool.slice().sort((a, b) => (a.score - b.score) || (a.start - b.start))[0] || null;
  let runs = monthConsecutiveDeliveryRuns(deliveryKeys);
  if (isCurrentMonth) runs = runs.filter(r => monthParseKey(r[r.length - 1]) >= today);
  return {
    lightest,
    run: runs[0] || null,
    hasData: hasFixedSchedule || deliveryKeys.length > 0
  };
}
function monthShortDate(date) {
  return date.toLocaleDateString("es-MX", { day: "numeric", month: "short" }).replace(".", "");
}
function setCurrentCalMode(mode) {
  currentCalMode = mode;
  if (mode === "month") monthAnimateNext = true;
  render(true);
}
function openMonthView() {
  const now = new Date();
  currentCalMode = "month";
  monthViewCursor = { y: now.getFullYear(), m: now.getMonth() };
  monthViewDir = 0;
  monthAnimateNext = true;
  switchTab("current");
}
function changeMonthView(delta) {
  const now = new Date();
  const cur = monthViewCursor || { y: now.getFullYear(), m: now.getMonth() };
  const next = new Date(cur.y, cur.m + delta, 1);
  monthViewCursor = { y: next.getFullYear(), m: next.getMonth() };
  monthViewDir = delta > 0 ? 1 : -1;
  monthAnimateNext = true;
  render(true);
}
function goMonthToday() {
  const now = new Date();
  monthViewCursor = { y: now.getFullYear(), m: now.getMonth() };
  monthViewDir = 0;
  monthAnimateNext = true;
  selectedMonthDayKey = monthKeyOf(now.getFullYear(), now.getMonth(), now.getDate());
  render(true);
  setTimeout(() => fxSpringPop(document.querySelector(`[data-month-day="${selectedMonthDayKey}"]`), 0.09), 60);
}
function renderCurrentMonthCalendar() {
  const now = new Date();
  const todayKey = monthKeyOf(now.getFullYear(), now.getMonth(), now.getDate());
  if (!monthViewCursor) monthViewCursor = { y: now.getFullYear(), m: now.getMonth() };
  const { y: year, m: month } = monthViewCursor;
  const animate = monthAnimateNext;
  monthAnimateNext = false;
  const dirCls = monthViewDir > 0 ? "month-slide-next" : (monthViewDir < 0 ? "month-slide-prev" : "");
  monthViewDir = 0;

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;
  const levelLabel = { calm: "tranquilo", busy: "cargado", delivery: "con entrega" };

  const cellsHtml = [];
  for (let i = 0; i < totalCells; i++) {
    const date = new Date(year, month, 1 - startOffset + i);
    const info = monthDayInfo(date);
    const inMonth = date.getMonth() === month;
    const isToday = info.key === todayKey;
    const isSelected = info.key === selectedMonthDayKey;
    const classDots = Array.from({ length: Math.min(4, info.classes.length) }, () => `<span class="month-class-dot"></span>`).join("");
    const aria = `${date.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long" })}: ${info.classes.length} clase(s), ${info.tasks.length} entrega(s), día ${levelLabel[info.level]}`;
    cellsHtml.push(`
      <button type="button" data-month-day="${info.key}" aria-label="${escapeHtml(aria)}" aria-pressed="${isSelected}"
        class="month-cal-cell load-${info.level}${inMonth ? "" : " other-month"}${isToday ? " is-today" : ""}${isSelected ? " is-selected" : ""}"
        style="--mi:${Math.min(i, 18)}" onclick="openMonthDay('${info.key}')">
        ${info.tasks.length > 1 ? `<span class="month-task-count">${info.tasks.length}</span>` : ""}
        <span class="month-day-num">${date.getDate()}</span>
        <span class="month-dots"><span class="month-load-dot ${info.level}"></span>${classDots}</span>
      </button>`);
  }

  const reading = monthWeekReading(year, month);
  let readingHtml;
  if (!reading.hasData) {
    readingHtml = `Todavía no hay horario fijo ni entregas anotadas para leer el mes. En cuanto agregues, aquí te digo qué semana se ve más ligera.`;
  } else {
    const w = reading.lightest;
    readingHtml = `Semana más ligera: <strong>${monthShortDate(w.start)} – ${monthShortDate(w.end)}</strong> · ${w.classCount} clase(s)${w.taskCount ? ` y ${w.taskCount} entrega(s)` : ", sin entregas"}. Buen hueco para respirar o adelantar tantito, sin prisa.`;
    if (reading.run) {
      const runDates = reading.run.map(k => monthParseKey(k));
      const runTxt = runDates.map(d => d.getDate()).join(", ").replace(/, ([^,]*)$/, " y $1") +
        " de " + runDates[runDates.length - 1].toLocaleDateString("es-MX", { month: "long" });
      readingHtml += `<div style="margin-top:6px;">Entregas seguidas el <strong>${escapeHtml(runTxt)}</strong>: si adelantas una tantito antes, se siente menos pesado.</div>`;
    }
  }

  const title = firstDay.toLocaleDateString("es-MX", { month: "long", year: "numeric" });
  return `
    <div class="month-toolbar">
      <button type="button" class="month-nav-btn" aria-label="Mes anterior" onclick="changeMonthView(-1)">‹</button>
      <div class="month-title">${escapeHtml(title)}</div>
      <button type="button" class="month-today-btn" onclick="goMonthToday()">Hoy</button>
      <button type="button" class="month-nav-btn" aria-label="Mes siguiente" onclick="changeMonthView(1)">›</button>
    </div>
    <p class="month-hint">Toca un día para ver sus clases y entregas.</p>
    <div class="month-stage ${dirCls}${animate ? " month-animate" : ""}">
      <div class="month-cal-grid">
        ${["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map(h => `<div class="month-cal-head">${h}</div>`).join("")}
        ${cellsHtml.join("")}
      </div>
    </div>
    <div class="month-legend">
      <span><span class="month-load-dot calm"></span>Tranquilo</span>
      <span><span class="month-load-dot busy"></span>Cargado</span>
      <span><span class="month-load-dot delivery"></span>Entrega</span>
      <span><span class="month-class-dot"></span>Puntitos = clases</span>
    </div>
    <div class="month-reading">${readingHtml}</div>
  `;
}
function openMonthDay(key) {
  const date = monthParseKey(key);
  if (!date) return;
  selectedMonthDayKey = key;
  document.querySelectorAll(".month-cal-cell").forEach(el => {
    const on = el.getAttribute("data-month-day") === key;
    el.classList.toggle("is-selected", on);
    el.setAttribute("aria-pressed", on ? "true" : "false");
    if (on) fxSpringPop(el, 0.09); /* el día se levanta con resorte */
  });

  const info = monthDayInfo(date);
  const doneTasks = monthTasksForDate(key, true).filter(t => t.done);
  const virtualNow = (state.currentSchedule || [])
    .filter(s => s.modality === "virtual" && getCourse(s.courseId))
    .map(s => getCourse(s.courseId).name);
  const levelMeta = {
    calm: { badge: "b-app", text: "🟢 Día tranquilo" },
    busy: { badge: "b-curr", text: "🟠 Día cargado" },
    delivery: { badge: "b-fail", text: "🔴 Día con entrega" }
  }[info.level];
  const rawTitle = date.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const title = rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1);
  const hasFixedSchedule = (state.currentSchedule || []).some(s => s.modality !== "virtual" && (s.slots || []).length);

  const classesHtml = info.classes.length ? info.classes.map(item => {
    const mod = getModalityMeta(item.modality);
    return `
      <div class="month-day-row">
        <div style="min-width:0;">
          <strong style="font-size:13.5px;">${escapeHtml(item.course.name)}</strong>
          <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${mod.icon} ${mod.short}${item.teacher ? " · 👤 " + escapeHtml(item.teacher) : ""}${item.room ? " · 📍 " + escapeHtml(item.room) : ""}</div>
        </div>
        <span class="badge b-avail" style="flex-shrink:0;">${format12h(item.slot.start)} - ${format12h(item.slot.end)}</span>
      </div>`;
  }).join("") : `<p style="font-size:13px;color:var(--text-muted);margin:0 0 8px;">Sin clases con horario fijo este día.</p>`;

  const tasksHtml = info.tasks.length ? info.tasks.map(t => {
    const c = getCourse(t.courseId);
    const timeTxt = t.due && String(t.due).includes("T")
      ? new Date(t.due).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      : "";
    return `
      <button type="button" class="month-day-row" onclick="closeModal('monthDayModal'); openTaskDetailModal('${t.id}')">
        <span style="min-width:0;">
          <strong style="font-size:13.5px;">📌 ${escapeHtml(t.title)}</strong>
          <span style="display:block;font-size:11.5px;color:var(--text-muted);margin-top:2px;">${c ? escapeHtml(c.name) : "General"}${timeTxt ? " · ⏰ " + escapeHtml(timeTxt) : ""}${taskDueChip(t)}</span>
        </span>
        <span style="font-size:12px;font-weight:800;color:var(--text-muted);flex-shrink:0;">Ver ›</span>
      </button>`;
  }).join("") : `<p style="font-size:13px;color:var(--text-muted);margin:0;">Sin entregas este día.</p>`;

  const freeHtml = (!info.classes.length && !info.tasks.length)
    ? `<div style="padding:11px 12px;border-radius:14px;background:var(--green-bg);border:1px solid rgba(16,185,129,0.42);font-size:13px;margin-bottom:12px;">🌿 <strong>Día libre</strong> según lo que tienes anotado. Aprovéchalo para descansar o adelantar tantito, tú decides.</div>`
    : "";
  const noDataHtml = (!hasFixedSchedule && !info.tasks.length && !virtualNow.length)
    ? `<p style="font-size:12px;color:var(--text-muted);margin:0 0 12px;">Todavía no hay horario confirmado ni entregas anotadas; en cuanto agregues, este día se llena solo.</p>`
    : "";

  document.getElementById("monthDayModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
      <div style="min-width:0;">
        <div style="font-size:11.5px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Tu día</div>
        <h2 style="margin:3px 0 0;font-size:18px;color:var(--text);line-height:1.25;">${escapeHtml(title)}</h2>
      </div>
      <button class="btn btn-outline btn-sm" onclick="closeModal('monthDayModal')">✕</button>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
      <span class="badge ${levelMeta.badge}">${levelMeta.text}</span>
      <span class="badge b-avail">${info.classes.length} clase(s)</span>
      <span class="badge ${info.tasks.length ? "b-fail" : "b-lock"}">${info.tasks.length} entrega(s)</span>
    </div>
    ${freeHtml}
    ${noDataHtml}
    <div class="section-title"><span>Clases</span></div>
    ${classesHtml}
    <div class="section-title" style="margin-top:12px;"><span>Entregas</span></div>
    ${tasksHtml}
    ${doneTasks.length ? `<p style="font-size:12px;color:var(--green);font-weight:700;margin:8px 0 0;">✓ Ya completaste ${doneTasks.length} tarea(s) de este día.</p>` : ""}
    ${virtualNow.length ? `<p style="font-size:12px;color:var(--text-muted);margin:12px 0 0;">🌐 Campus Virtual sin horario fijo: ${virtualNow.map(n => escapeHtml(n)).join(" · ")}</p>` : ""}
  `;
  openModal("monthDayModal");
}

function updatePerDaySlotTime(dayName, key, val) {
  if (!plannerGroupDraft.perDaySlots[dayName]) {
    plannerGroupDraft.perDaySlots[dayName] = { start: plannerGroupDraft.start, end: plannerGroupDraft.end };
  }
  plannerGroupDraft.perDaySlots[dayName][key] = val;
}

function formatCandidateLabel(g, idx = 0) {
  const mod = getModalityMeta(g.modality);
  const schTxt = mod.isAsync
    ? "Campus Virtual"
    : (g.slots || []).map(s => `${s.day.slice(0, 3)} ${format12h(s.start)}-${format12h(s.end)}`).join(", ");
  if (g.teacher) return `${g.teacher} · ${schTxt}`;
  return `Opción ${idx + 1} · ${schTxt}`;
}

function startEditCandidateGroup(cid, gid) {
  const groups = state.candidateGroups[cid] || [];
  const g = groups.find(x => x.id === gid);
  if (!g) return;
  plannerCourseId = cid;
  plannerFormOpen = true;
  const days = (g.slots && g.slots.length) ? Array.from(new Set(g.slots.map(s => s.day))) : ["Lunes", "Miércoles"];
  const perDaySlots = {};
  (g.slots || []).forEach(s => { perDaySlots[s.day] = { start: s.start, end: s.end }; });
  const firstSlot = (g.slots && g.slots[0]) || { start: "08:00", end: "10:00" };
  const isUniform = (g.slots || []).every(s => s.start === firstSlot.start && s.end === firstSlot.end);

  plannerGroupDraft = {
    editingGroupId: g.id,
    modality: g.modality || "presencial",
    teacher: g.teacher || "",
    room: g.room || "",
    scheduleMode: isUniform ? "same" : "custom",
    days,
    start: firstSlot.start,
    end: firstSlot.end,
    perDaySlots
  };
  render(true);
}

function openAddGroupForm(cid) {
  plannerCourseId = cid;
  plannerFormOpen = true;
  plannerGroupDraft.editingGroupId = null;
  plannerGroupDraft.modality = "presencial";
  plannerGroupDraft.teacher = "";
  plannerGroupDraft.room = "";
  render(true);
}

function cancelEditCandidateGroup() {
  plannerFormOpen = false;
  plannerGroupDraft.editingGroupId = null;
  plannerGroupDraft.modality = "presencial";
  plannerGroupDraft.teacher = "";
  plannerGroupDraft.room = "";
  render(true);
}

function addCandidateGroup(btn) {
  if (!plannerCourseId || fxSaveBusy(btn)) return;
  const modality = plannerGroupDraft.modality || "presencial";
  let slots = [];

  if (modality !== "virtual") {
    if (plannerGroupDraft.scheduleMode === "same") {
      if (timeToMin(plannerGroupDraft.start) >= timeToMin(plannerGroupDraft.end)) {
        showToast("La hora de fin debe ser mayor a la de inicio");
        return;
      }
      slots = plannerGroupDraft.days.map(d => ({
        day: d,
        start: plannerGroupDraft.start,
        end: plannerGroupDraft.end
      }));
    } else {
      for (const d of plannerGroupDraft.days) {
        const s = plannerGroupDraft.perDaySlots[d] || { start: plannerGroupDraft.start, end: plannerGroupDraft.end };
        if (timeToMin(s.start) >= timeToMin(s.end)) {
          showToast(`Revisa las horas del día ${d}`);
          return;
        }
        slots.push({ day: d, start: s.start, end: s.end });
      }
    }
  }

  let groupToast = "Horario guardado";
  if (!state.candidateGroups[plannerCourseId]) state.candidateGroups[plannerCourseId] = [];
  const list = state.candidateGroups[plannerCourseId];

  if (plannerGroupDraft.editingGroupId) {
    const idx = list.findIndex(x => x.id === plannerGroupDraft.editingGroupId);
    if (idx >= 0) {
      list[idx] = {
        ...list[idx],
        modality,
        teacher: (plannerGroupDraft.teacher || "").trim(),
        room: modality === "presencial" ? (plannerGroupDraft.room || "").trim() : "",
        slots
      };
      groupToast = "Horario actualizado";
    }
    plannerGroupDraft.editingGroupId = null;
  } else {
    const newId = "grp-" + Date.now();
    list.push({
      id: newId,
      modality,
      teacher: (plannerGroupDraft.teacher || "").trim(),
      room: modality === "presencial" ? (plannerGroupDraft.room || "").trim() : "",
      slots
    });
    const activeOpt = getActiveScheduleOption();
    if (!activeOpt.selections[plannerCourseId]) {
      activeOpt.selections[plannerCourseId] = newId;
    }
    groupToast = "Opción de horario agregada";
  }

  fxPending={type:"group-add",label:getCourse(plannerCourseId)?.name||"Grupo",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null};
  plannerGroupDraft.teacher = "";
  plannerGroupDraft.room = "";
  plannerFormOpen = false;
  saveState();
  fxSaveButton(btn, () => { showToast(groupToast); render(true); });
}

function deleteCandidateGroup(cid, gid) {
  if (!state.candidateGroups[cid]) return;
  fxPending={type:"planned-remove",label:getCourse(cid)?.name||"Grupo",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null};
  state.candidateGroups[cid] = state.candidateGroups[cid].filter(g => g.id !== gid);
  state.scheduleOptions.forEach(opt => {
    if (opt.selections && opt.selections[cid] === gid) delete opt.selections[cid];
  });
  if (plannerGroupDraft.editingGroupId === gid) cancelEditCandidateGroup();
  saveState();
  render(true);
}

function selectGroupForOption(cid, gid) {
  const opt = getActiveScheduleOption();
  if (!gid) delete opt.selections[cid];
  else { opt.selections[cid] = gid; fxPending={type:"group-add",label:getCourse(cid)?.name||"Grupo",rect:fxLastTap&&Date.now()-fxLastTap.at<1500?fxLastTap.rect:null}; }
  saveState();
  render(true);
}

function addScheduleOption() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const nextLetter = letters[state.scheduleOptions.length % letters.length];
  const id = "opt-" + Date.now();
  state.scheduleOptions.push({ id, name: `Opción ${nextLetter}`, selections: {} });
  state.activeOptionId = id;
  saveState();
  render(true);
}

function scoreScheduleCombination(selectionMap) {
  let scheduledCount = 0;
  const byDay = {};
  DAYS.forEach(d => { byDay[d] = []; });

  Object.entries(selectionMap).forEach(([cid, gid]) => {
    const g = (state.candidateGroups[cid] || []).find(x => x.id === gid);
    if (!g) return;
    scheduledCount++;
    if (g.modality === "virtual") return;
    (g.slots || []).forEach(sl => {
      if (!byDay[sl.day]) byDay[sl.day] = [];
      byDay[sl.day].push({ start: timeToMin(sl.start), end: timeToMin(sl.end) });
    });
  });

  let gapMinutes = 0;
  let activeDays = 0;
  Object.values(byDay).forEach(list => {
    if (!list.length) return;
    activeDays++;
    list.sort((a, b) => a.start - b.start);
    for (let i = 1; i < list.length; i++) {
      gapMinutes += Math.max(0, list[i].start - list[i - 1].end);
    }
  });

  return scheduledCount * 10000 - gapMinutes * 2 - activeDays * 40;
}

function generateConflictFreeOption() {
  const coursesWithGroups = state.plannedIds
    .map(cid => ({ cid, groups: state.candidateGroups[cid] || [] }))
    .filter(x => x.groups.length > 0);

  if (!coursesWithGroups.length) {
    showToast("Agrega primero opciones de horario a tus materias");
    return;
  }

  const validCombos = [];
  const seenSignatures = new Set();
  const usedSlots = [];

  function backtrack(idx, currentSel) {
    if (validCombos.length >= 120) return;
    if (idx === coursesWithGroups.length) {
      const keys = Object.keys(currentSel);
      if (keys.length > 0) {
        const sig = keys.sort().map(k => `${k}:${currentSel[k]}`).join("|");
        if (!seenSignatures.has(sig)) {
          seenSignatures.add(sig);
          validCombos.push({
            selections: { ...currentSel },
            count: keys.length,
            score: scoreScheduleCombination(currentSel)
          });
        }
      }
      return;
    }

    const { cid, groups } = coursesWithGroups[idx];
    for (const g of groups) {
      const slots = g.modality === "virtual" ? [] : (g.slots || []);
      const hasClash = slots.some(s1 => usedSlots.some(s2 => slotsOverlap(s1, s2)));
      if (!hasClash) {
        slots.forEach(s => usedSlots.push(s));
        currentSel[cid] = g.id;
        backtrack(idx + 1, currentSel);
        delete currentSel[cid];
        slots.forEach(() => usedSlots.pop());
      }
    }
    backtrack(idx + 1, currentSel);
  }

  backtrack(0, {});

  if (!validCombos.length) {
    showToast("Todos los horarios registrados chocan entre sí");
    return;
  }

  const maxCoursesPlaced = Math.max(...validCombos.map(c => c.count));
  const bestPool = validCombos
    .filter(c => c.count === maxCoursesPlaced)
    .sort((a, b) => b.score - a.score);

  const topCombos = bestPool.slice(0, 4);
  const letters = "ABCD";

  state.scheduleOptions = topCombos.map((combo, i) => ({
    id: "opt-auto-" + Date.now() + "-" + i,
    name: i === 0 ? "Opción A (Mejor)" : `Opción ${letters[i]} (Alt. ${i + 1})`,
    selections: combo.selections
  }));
  state.activeOptionId = state.scheduleOptions[0].id;
  saveState();
  showToast(`✨ ${topCombos.length} opción(es) con ${maxCoursesPlaced}/${coursesWithGroups.length} materias sin empalme`);
  render(true);
}

function confirmFinalScheduleOption() {
  const activeOpt = getActiveScheduleOption();
  if (!state.plannedIds.length) {
    showToast("No tienes materias planeadas");
    return;
  }
  captureUndoSnapshot();
  const newSchedule = [];
  state.plannedIds.forEach(cid => {
    if (!state.currentIds.includes(cid)) state.currentIds.push(cid);
    const gid = activeOpt.selections[cid];
    const g = (state.candidateGroups[cid] || []).find(x => x.id === gid);
    if (g) {
      newSchedule.push({
        courseId: cid,
        modality: g.modality || "presencial",
        teacher: g.teacher || "",
        room: g.room || "",
        slots: (g.slots || []).map(s => ({ ...s }))
      });
    }
  });
  state.currentSchedule = newSchedule;
  state.plannedIds = [];
  saveState();
  showToast("¡Horario confirmado en Semestre Actual!", true);
  switchTab("current");
}

function buildScheduleTextSummary(activeOpt) {
  const lines = [`Horario Planeado — ${activeOpt.name}`];
  state.plannedIds.forEach(cid => {
    const c = getCourse(cid);
    if (!c) return;
    const gid = activeOpt.selections[cid];
    const g = (state.candidateGroups[cid] || []).find(x => x.id === gid);
    if (!g) {
      lines.push(`• ${c.name}: Sin horario elegido`);
    } else if (g.modality === "virtual") {
      lines.push(`• ${c.name}: 🌐 Campus Virtual (En línea)${g.teacher ? " | Prof. " + g.teacher : ""}`);
    } else {
      const mod = getModalityMeta(g.modality);
      const sch = (g.slots || []).map(s => `${s.day.slice(0,3)} ${format12h(s.start)}-${format12h(s.end)}`).join(", ");
      lines.push(`• ${c.name}: ${mod.icon} ${mod.short} | ${sch}${g.teacher ? " | Prof. " + g.teacher : ""}${g.room ? " | Salón " + g.room : ""}`);
    }
  });
  return lines.join("\n");
}

function renderPlannerTab() {
  const plannedCourses = state.plannedIds.map(id => getCourse(id)).filter(Boolean);
  const plannedCreds = plannedCourses.reduce((a, b) => a + b.credits, 0);
  const overCredits = plannedCreds > MAX_SEMESTER_CREDITS;

  const appCreds = getApprovedCredits();
  const currentPct = Math.min(100, Math.round((appCreds / TOTAL_CREDITS_PLAN) * 100));
  const projectedCreds = appCreds + plannedCreds;
  const projectedPct = Math.min(100, Math.round((projectedCreds / TOTAL_CREDITS_PLAN) * 100));
  const currentLevel = appCreds >= 273 ? "Avanzado" : (appCreds >= 135 ? "Intermedio" : "Principiante");
  const projectedLevel = projectedCreds >= 273 ? "Avanzado" : (projectedCreds >= 135 ? "Intermedio" : "Principiante");
  const levelUpText = projectedLevel !== currentLevel ? ` · ¡Subirías a nivel ${projectedLevel}!` : "";

  if (!plannerCourseId || !state.plannedIds.includes(plannerCourseId)) {
    plannerCourseId = plannedCourses[0]?.id || "";
    plannerGroupDraft.editingGroupId = null;
  }

  const activeOpt = getActiveScheduleOption();
  const entries = [];
  const virtualSelected = [];
  plannedCourses.forEach(c => {
    const selGid = activeOpt.selections[c.id];
    const groups = state.candidateGroups[c.id] || [];
    const chosen = groups.find(g => g.id === selGid);
    if (!chosen) return;
    if (chosen.modality === "virtual") {
      virtualSelected.push({ course: c, group: chosen });
    } else {
      (chosen.slots || []).forEach(sl => entries.push({
        course: c,
        group: chosen,
        teacher: chosen.teacher || "",
        modality: chosen.modality || "presencial",
        slot: sl
      }));
    }
  });
  const conflicts = findConflictsInEntries(entries);
  const currentCandidates = plannerCourseId ? (state.candidateGroups[plannerCourseId] || []) : [];
  const isEditing = !!plannerGroupDraft.editingGroupId;
  const draftMod = plannerGroupDraft.modality || "presencial";
  const groupFormHtml = `
              <div style="padding:12px;border-radius:15px;background:var(--surface-2);border:1.5px solid ${isEditing ? 'var(--amber)' : 'var(--border)'};margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                  <div style="font-size:12.5px;font-weight:800;color:${isEditing ? 'var(--amber)' : 'var(--primary)'};">
                    ${isEditing ? '✎ Editando opción de horario' : '+ Agregar opción de horario'}
                  </div>
                  <button type="button" class="btn btn-outline btn-sm" style="padding:3px 9px;font-size:11px;" onclick="cancelEditCandidateGroup()">Cancelar</button>
                </div>

                <label style="font-size:11.5px;font-weight:800;color:var(--text-muted);display:block;margin-bottom:4px;">MODALIDAD DE CLASE</label>
                <div data-fx-slide="planner-modality" style="display:grid;grid-template-columns:repeat(3, 1fr);gap:6px;margin-bottom:10px;">
                  <button type="button" class="day-pill-btn ${draftMod === 'presencial' ? 'active' : ''}" onclick="setGroupDraftField('modality','presencial')">🏫 Presencial</button>
                  <button type="button" class="day-pill-btn ${draftMod === 'teams' ? 'active' : ''}" onclick="setGroupDraftField('modality','teams')">💻 Teams</button>
                  <button type="button" class="day-pill-btn ${draftMod === 'virtual' ? 'active' : ''}" onclick="setGroupDraftField('modality','virtual')">🌐 Campus Virtual</button>
                </div>

                <div style="display:grid;grid-template-columns:${draftMod === 'presencial' ? '1fr 1fr' : '1fr'};gap:8px;">
                  <input type="text" class="input-field" style="margin-bottom:8px;" placeholder="Docente (opcional)" value="${escapeHtml(plannerGroupDraft.teacher)}" oninput="plannerGroupDraft.teacher=this.value">
                  ${draftMod === "presencial" ? `
                    <input type="text" class="input-field" style="margin-bottom:8px;" placeholder="Salón / Edificio (ej. V-204)" value="${escapeHtml(plannerGroupDraft.room)}" oninput="plannerGroupDraft.room=this.value">
                  ` : ""}
                </div>

                ${draftMod === "virtual" ? `
                  <div style="padding:9px 11px;border-radius:11px;background:var(--green-bg);border:1px solid rgba(16,185,129,0.35);color:var(--green);font-size:12px;font-weight:700;margin-bottom:10px;">
                    🌐 Campus Virtual (en línea): no requiere horario fijo y no marca empalmes en el calendario.
                  </div>
                ` : `
                  <div class="days-pill-grid">
                    ${DAYS.map((d, idx) => `
                      <button type="button" class="day-pill-btn ${plannerGroupDraft.days.includes(d) ? 'active' : ''}" onclick="toggleGroupDraftDay('${d}')">${DAYS_SHORT[idx]}</button>
                    `).join("")}
                  </div>

                  <div class="mode-switch-wrap" data-fx-slide="planner-schedmode">
                    <button type="button" class="mode-switch-btn ${plannerGroupDraft.scheduleMode === 'same' ? 'active' : ''}" onclick="setGroupDraftField('scheduleMode','same')">Misma hora</button>
                    <button type="button" class="mode-switch-btn ${plannerGroupDraft.scheduleMode === 'custom' ? 'active' : ''}" onclick="setGroupDraftField('scheduleMode','custom')">Hora distinta por día</button>
                  </div>

                  ${plannerGroupDraft.scheduleMode === "same" ? `
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">
                      <div>
                        <label style="font-size:11px;font-weight:700;">Entrada</label>
                        ${wheelPickButtonHtml("time", plannerGroupDraft.start, "openPlannerTimeWheel('start')", "Hora de entrada")}
                      </div>
                      <div>
                        <label style="font-size:11px;font-weight:700;">Salida</label>
                        ${wheelPickButtonHtml("time", plannerGroupDraft.end, "openPlannerTimeWheel('end')", "Hora de salida")}
                      </div>
                    </div>
                  ` : `
                    <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px;">
                      ${plannerGroupDraft.days.map(d => {
                        const cur = plannerGroupDraft.perDaySlots[d] || { start: plannerGroupDraft.start, end: plannerGroupDraft.end };
                        return `
                          <div style="display:grid;grid-template-columns:72px 1fr 1fr;gap:6px;align-items:center;">
                            <span style="font-size:12px;font-weight:800;">${d.slice(0,3)}</span>
                            ${wheelPickButtonHtml("time", cur.start, `openPlannerPerDayTimeWheel('${d}','start')`, "Hora de entrada " + d, true)}
                            ${wheelPickButtonHtml("time", cur.end, `openPlannerPerDayTimeWheel('${d}','end')`, "Hora de salida " + d, true)}
                          </div>
                        `;
                      }).join("")}
                    </div>
                  `}
                `}

                <button type="button" class="btn ${isEditing ? 'btn-amber' : 'btn-primary'} btn-sm" style="width:100%;" onclick="addCandidateGroup(this)">
                  ${isEditing ? '✓ Guardar cambios' : '+ Guardar opción de horario'}
                </button>
              </div>
  `;
  const recommended = getBestRecommendedCourse();
  const recUnlocks = recommended ? getRelatedTreeSets(recommended.id).unlockSet.size : 0;

  return `
    <div class="tab-view-enter">
      ${recommended && !state.plannedIds.includes(recommended.id) ? `
        <div class="card">
          <div class="section-title">
            <span>⭐ Siguiente materia recomendada</span>
            <span class="badge b-avail">${recommended.credits} créd.</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <strong style="font-size:14.5px;">${escapeHtml(recommended.name)}</strong>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">
                Nivel ${recommended.level} · ${recUnlocks > 0 ? `Destraba <strong>${recUnlocks}</strong> materia(s) futuras` : "Disponible en tu ruta"}
              </div>
            </div>
            <div class="row-flex">
              <button class="btn btn-outline btn-sm" onclick="openCourseDetail('${recommended.id}')">Ver ruta</button>
              <button class="btn btn-primary btn-sm" onclick="togglePlanned('${recommended.id}')">+ Planear</button>
            </div>
          </div>
        </div>
      ` : ""}

      <div class="card">
        <div class="section-title">
          <span>Materias Planeadas (${plannedCourses.length})</span>
          <span class="badge ${overCredits ? 'b-fail' : 'b-plan'}" id="plannerCreditsBadge"><span class="fx-count" data-fx-count="plannedCredits" data-fx-value="${plannedCreds}">${plannedCreds}</span> / ${MAX_SEMESTER_CREDITS} créd.</span>
        </div>

        ${plannedCreds > 0 ? `
          <div style="padding:10px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:12px;margin-bottom:6px;flex-wrap:wrap;">
              <span style="font-weight:800;color:var(--text);">📈 Proyección al aprobar este semestre:</span>
              <span style="font-weight:800;color:var(--primary);">${currentPct}% → ${projectedPct}% (${projectedCreds}/${TOTAL_CREDITS_PLAN} cr.)</span>
            </div>
            <div style="height:8px;border-radius:999px;background:var(--border);overflow:hidden;display:flex;">
              <div style="width:${currentPct}%;background:var(--green);height:100%;" title="Actual: ${appCreds} cr."></div>
              <div style="width:${Math.max(0, projectedPct - currentPct)}%;background:linear-gradient(90deg, var(--primary), var(--primary-2));height:100%;" title="Planeado: +${plannedCreds} cr."></div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-muted);margin-top:5px;">
              <span>Actual: <strong>${appCreds} cr.</strong> (${currentLevel})</span>
              <span><strong>+${plannedCreds} cr.</strong>${levelUpText}</span>
            </div>
          </div>
        ` : ""}

        ${overCredits ? `<div class="conflict-box">Excedes el límite recomendado de ${MAX_SEMESTER_CREDITS} créditos por semestre.</div>` : ""}
        ${plannedCourses.length ? `
          <div class="row-flex">
            ${plannedCourses.map(c => `
              <span class="badge b-plan" style="font-size:12px;padding:6px 10px;">
                ${escapeHtml(c.name)} (${c.credits} cr.)
                <span style="cursor:pointer;margin-left:5px;font-weight:900;" onclick="togglePlanned('${c.id}')">✕</span>
              </span>
            `).join("")}
          </div>
        ` : `<p style="font-size:13px;color:var(--text-muted);margin:0;">Aún no tienes materias planeadas. Ve al <strong>Mapa</strong> y toca <strong>Planear</strong> en las materias que quieras llevar el próximo semestre.</p>`}
      </div>

      ${plannedCourses.length ? `
        <div class="split-layout">
          <div>
            <div class="card">
              <div class="section-title">
                <span>1. Grupos de tus materias</span>
                <span class="badge b-avail">${plannedCourses.length} materia(s)</span>
              </div>
              <p style="font-size:12px;color:var(--text-muted);margin:0 0 6px;">Todo junto: en cada materia agregas o editas sus grupos ahí mismo, sin subir a cambiar de materia. Toca un grupo para elegirlo.</p>
              ${plannedCourses.map(c => {
                const groups = state.candidateGroups[c.id] || [];
                return `
                <div style="padding:12px 2px;border-top:1px solid var(--border);">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                    <strong style="font-size:13.5px;">${escapeHtml(c.name)}</strong>
                    <span class="badge b-plan">${groups.length} grupo(s)</span>
                  </div>
                  ${groups.length ? groups.map((g, idx) => {
                    const isSelected = activeOpt.selections[c.id] === g.id;
                    const mod = getModalityMeta(g.modality);
                    const schTxt = mod.isAsync
                      ? "🌐 Campus Virtual (En línea)"
                      : (g.slots || []).map(sl => `${sl.day.slice(0,3)} ${format12h(sl.start)}-${format12h(sl.end)}`).join(", ");
                    return `
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;border-radius:13px;background:${isSelected ? 'var(--primary-soft)' : 'var(--surface-solid)'};border:1.5px solid ${isSelected ? 'var(--primary)' : 'var(--border)'};margin-bottom:7px;">
                        <div style="min-width:0;cursor:pointer;flex:1;" onclick="selectGroupForOption('${c.id}','${g.id}')">
                          <div style="font-size:13px;font-weight:800;">
                            ${isSelected ? '✓ ' : ''}${mod.icon} ${mod.short}${g.teacher ? " · 👤 " + escapeHtml(g.teacher) : ` · Grupo ${idx + 1}`}
                          </div>
                          <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">
                            ${escapeHtml(schTxt)}${g.room ? " · 📍 Salón " + escapeHtml(g.room) : ""}
                          </div>
                        </div>
                        <div class="row-flex" style="gap:5px;flex-shrink:0;">
                          <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;" onclick="startEditCandidateGroup('${c.id}','${g.id}')">✎</button>
                          <button type="button" class="btn btn-outline btn-sm" style="padding:4px 8px;color:var(--red);" onclick="deleteCandidateGroup('${c.id}','${g.id}')">✕</button>
                        </div>
                      </div>`;
                  }).join("") : `<p style="font-size:12.5px;color:var(--text-muted);margin:0 0 8px;">Sin grupos todavía.</p>`}
                  ${plannerFormOpen && plannerCourseId === c.id ? groupFormHtml : `
                    <button type="button" class="btn btn-outline btn-sm" style="width:100%;" onclick="openAddGroupForm('${c.id}')">+ Agregar grupo a ${escapeHtml(c.name)}</button>
                  `}
                </div>`;
              }).join("")}
            </div>
          </div>

          <div class="sticky-col">
            <div class="card">
              <div class="section-title">
                <span>2. Comparador y Horario</span>
                <div class="row-flex" style="gap:5px;">
                  <button type="button" class="btn btn-outline btn-sm" onclick="addScheduleOption()">+ Opción</button>
                  <button type="button" class="btn btn-primary btn-sm" onclick="generateConflictFreeOption()">✨ Auto-combinar</button>
                </div>
              </div>

              <div class="sem-pills-strip" data-fx-slide="planner-option" style="margin-bottom:8px;">
                ${state.scheduleOptions.map(opt => `
                  <button type="button" class="sem-pill ${opt.id === activeOpt.id ? 'active' : ''}" onclick="state.activeOptionId='${opt.id}'; saveState(); render(true);">
                    ${escapeHtml(opt.name)}
                  </button>
                `).join("")}
              </div>

              <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px;">
                ${plannedCourses.map(c => {
                  const groups = state.candidateGroups[c.id] || [];
                  const curSel = activeOpt.selections[c.id] || "";
                  return `
                    <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:8px;align-items:center;">
                      <span style="font-size:12.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(c.name)}</span>
                      <select style="margin-bottom:0;padding:6px 8px;font-size:12px;" onchange="selectGroupForOption('${c.id}', this.value)">
                        <option value="">-- Elegir horario --</option>
                        ${groups.map((g, gIdx) => `<option value="${g.id}" ${curSel === g.id ? 'selected' : ''}>${escapeHtml(formatCandidateLabel(g, gIdx))}</option>`).join("")}
                      </select>
                    </div>
                  `;
                }).join("")}
              </div>

              ${conflicts.length
                ? `<div class="conflict-box">⚠️ Empalme detectado: ${escapeHtml(conflicts.join(" · "))}</div>`
                : (entries.length || virtualSelected.length
                  ? `<div class="ok-box">✓ Sin empalmes entre tus horarios seleccionados.</div>`
                  : "")}

              ${renderVisualCalendarGrid(entries)}

              ${virtualSelected.length ? `
                <div style="margin-top:10px;padding:8px 11px;border-radius:12px;background:var(--green-bg);font-size:12px;">
                  <strong style="color:var(--green);">🌐 En Campus Virtual (sin ocupar bloque):</strong>
                  <div style="margin-top:2px;">${virtualSelected.map(v => `${escapeHtml(v.course.name)}${v.group.teacher ? " (" + escapeHtml(v.group.teacher) + ")" : ""}`).join(" · ")}</div>
                </div>
              ` : ""}

              <div style="display:grid;grid-template-columns:1fr 1.3fr;gap:8px;margin-top:12px;">
                <button type="button" class="btn btn-outline btn-sm" onclick="copyTextValue(buildScheduleTextSummary(getActiveScheduleOption()), 'Resumen de horario copiado')">📋 Copiar resumen</button>
                <button type="button" class="btn btn-green btn-sm" onclick="confirmFinalScheduleOption()">✓ Confirmar como Semestre Actual</button>
              </div>
            </div>
          </div>
        </div>
      ` : ""}
    </div>
  `;
}

function renderCurrentAgendaView() {
  const daysWithClasses = DAYS.map(dayName => {
    const items = [];
    state.currentSchedule.forEach(item => {
      if (item.modality === "virtual") return;
      const c = getCourse(item.courseId);
      if (!c) return;
      (item.slots || []).forEach(sl => {
        if (sl.day === dayName) {
          items.push({
            course: c,
            teacher: item.teacher || "",
            room: item.room || "",
            modality: item.modality || "presencial",
            slot: sl
          });
        }
      });
    });
    items.sort((a, b) => timeToMin(a.slot.start) - timeToMin(b.slot.start));
    return { dayName, items };
  }).filter(g => g.items.length > 0);

  if (!daysWithClasses.length) {
    return `<p style="font-size:13px;color:var(--text-muted);margin:0;">Aún no tienes clases con horario fijo. Toca <strong>✎ Editar día, hora y salón</strong> en cualquiera de tus materias abajo.</p>`;
  }

  const todayJs = new Date().getDay();
  const todayName = todayJs >= 1 && todayJs <= 6 ? DAYS[todayJs - 1] : "";

  return `
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${daysWithClasses.map(group => {
        const isToday = group.dayName === todayName;
        return `
          <div style="padding:11px 12px;border-radius:16px;background:var(--surface-2);border:1.5px solid ${isToday ? 'var(--primary)' : 'var(--border)'};">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:13.5px;color:${isToday ? 'var(--primary)' : 'var(--text)'};">${group.dayName}</strong>
              ${isToday ? `<span class="badge b-avail">Hoy</span>` : `<span style="font-size:11px;font-weight:700;color:var(--text-muted);">${group.items.length} clase(s)</span>`}
            </div>
            <div style="display:flex;flex-direction:column;gap:7px;">
              ${group.items.map(it => {
                const placeLabel = it.modality === "teams"
                  ? "💻 Microsoft Teams"
                  : (it.room ? `📍 Salón ${escapeHtml(it.room)}` : "🏫 Salón por definir");
                return `
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding:9px 11px;border-radius:13px;background:var(--surface-solid);border:1px solid var(--border);cursor:pointer;" onclick="openEditCurrentScheduleModal('${it.course.id}')">
                    <div style="min-width:0;">
                      <div style="font-size:13.5px;font-weight:800;color:var(--text);">${escapeHtml(it.course.name)}</div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--text-muted);margin-top:3px;font-weight:700;">
                        <span style="color:var(--primary);">${placeLabel}</span>
                        ${it.teacher ? `<span>· 👤 ${escapeHtml(it.teacher)}</span>` : ""}
                      </div>
                    </div>
                    <div style="text-align:right;flex-shrink:0;">
                      <div style="font-size:12.5px;font-weight:900;color:var(--text);">${format12h(it.slot.start)}</div>
                      <div style="font-size:11px;font-weight:700;color:var(--text-muted);">a ${format12h(it.slot.end)}</div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}


async function shareScheduleImage() {
  const byDay = DAYS.map(day => ({
    day,
    items: []
  }));
  state.currentSchedule.forEach(item => {
    const c = getCourse(item.courseId);
    if (!c || item.modality === "virtual") return;
    (item.slots || []).forEach(sl => {
      const bucket = byDay.find(b => b.day === sl.day);
      if (bucket) bucket.items.push({ course: c, item, slot: sl });
    });
  });
  byDay.forEach(b => b.items.sort((a, z) => timeToMin(a.slot.start) - timeToMin(z.slot.start)));
  const activeDays = byDay.filter(b => b.items.length);
  const virtual = state.currentSchedule.filter(x => x.modality === "virtual" && getCourse(x.courseId));
  if (!activeDays.length && !virtual.length) {
    showToast("Primero confirma tu horario en Semestre Actual");
    return;
  }

  const W = 1080, pad = 64;
  const rowH = 118, dayHeadH = 64;
  let H = 300 + activeDays.reduce((a, b) => a + dayHeadH + b.items.length * rowH + 26, 0);
  if (virtual.length) H += dayHeadH + virtual.length * 64 + 26;
  H += 90;

  const canvas = document.createElement("canvas");
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext("2d");
  const cs = getComputedStyle(document.body);
  const primary = cs.getPropertyValue("--primary").trim() || "#6b21a8";
  const primary2 = cs.getPropertyValue("--primary-2").trim() || "#9333ea";

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, primary); bg.addColorStop(1, primary2);
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,255,255,0.14)";
  ctx.beginPath(); ctx.arc(W - 90, 60, 260, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(40, H - 40, 220, 0, Math.PI * 2); ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 58px system-ui, sans-serif";
  ctx.fillText("Mi horario", pad, 118);
  ctx.font = "600 32px system-ui, sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  const period = state.semesterPeriod?.label || "Psicología UACJ";
  ctx.fillText(period, pad, 172);
  ctx.font = "600 27px system-ui, sans-serif";
  ctx.fillText(`${state.currentIds.length} materias · ${getCurrentCredits()} créditos`, pad, 220);

  let y = 268;
  const card = (x, yy, w, h) => {
    ctx.fillStyle = "rgba(255,255,255,0.94)";
    ctx.beginPath(); ctx.roundRect(x, yy, w, h, 28); ctx.fill();
  };
  const fit = (text, maxW) => {
    let t = text;
    while (ctx.measureText(t).width > maxW && t.length > 4) t = t.slice(0, -2);
    return t === text ? t : t.trim() + "…";
  };

  activeDays.forEach(b => {
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 36px system-ui, sans-serif";
    ctx.fillText(b.day, pad, y + 42);
    y += dayHeadH;
    b.items.forEach(({ course, item, slot }) => {
      card(pad, y, W - pad * 2, rowH - 14);
      ctx.fillStyle = primary;
      ctx.beginPath(); ctx.roundRect(pad, y, 14, rowH - 14, 7); ctx.fill();
      ctx.fillStyle = "#171321";
      ctx.font = "800 33px system-ui, sans-serif";
      ctx.fillText(fit(course.name, W - pad * 2 - 330), pad + 38, y + 46);
      ctx.fillStyle = "#5b556e";
      ctx.font = "600 27px system-ui, sans-serif";
      const detail = [item.teacher, item.room ? "Salón " + item.room : "", item.modality === "teams" ? "Teams" : ""].filter(Boolean).join(" · ");
      if (detail) ctx.fillText(fit(detail, W - pad * 2 - 330), pad + 38, y + 84);
      ctx.fillStyle = primary;
      ctx.font = "800 30px system-ui, sans-serif";
      ctx.textAlign = "right";
      ctx.fillText(format12h(slot.start), W - pad - 30, y + 46);
      ctx.fillStyle = "#5b556e";
      ctx.font = "600 26px system-ui, sans-serif";
      ctx.fillText("a " + format12h(slot.end), W - pad - 30, y + 84);
      ctx.textAlign = "left";
      y += rowH;
    });
    y += 26;
  });

  if (virtual.length) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 36px system-ui, sans-serif";
    ctx.fillText("Campus Virtual", pad, y + 42);
    y += dayHeadH;
    virtual.forEach(v => {
      const c = getCourse(v.courseId);
      card(pad, y, W - pad * 2, 54);
      ctx.fillStyle = "#171321";
      ctx.font = "700 29px system-ui, sans-serif";
      ctx.fillText(fit(c.name + (v.teacher ? " · " + v.teacher : ""), W - pad * 2 - 70), pad + 34, y + 37);
      y += 64;
    });
    y += 26;
  }

  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "600 25px system-ui, sans-serif";
  ctx.fillText("Psicología UACJ", pad, H - 44);

  const blob = await new Promise(res => canvas.toBlob(res, "image/png"));
  if (!blob) { showToast("No se pudo generar la imagen"); return; }
  const file = new File([blob], "mi-horario-uacj.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: "Mi horario — Psicología UACJ" });
      return;
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "mi-horario-uacj.png";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  showToast("Imagen de tu horario descargada");
}

function renderCurrentTab() {
  const entries = [];
  state.currentSchedule.forEach(item => {
    const c = getCourse(item.courseId);
    if (!c || item.modality === "virtual") return;
    (item.slots || []).forEach(sl => entries.push({
      course: c,
      teacher: item.teacher || "",
      room: item.room || "",
      modality: item.modality || "presencial",
      slot: sl
    }));
  });
  const virtualSchedules = state.currentSchedule.filter(s => s.modality === "virtual" && getCourse(s.courseId));
  const currCreds = getCurrentCredits();
  const countdown = getSemesterCountdownInfo();

  return `
    <div class="tab-view-enter">
      <div class="card">
        <div class="section-title">
          <span>Semestre Actual (<span class="fx-count" data-fx-count="currentCount" data-fx-value="${state.currentIds.length}">${state.currentIds.length}</span> materias)</span>
          <span class="badge b-curr"><span class="fx-count" data-fx-count="currentCredits" data-fx-value="${currCreds}">${currCreds}</span> créd.</span>
        </div>

        ${countdown ? `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 12px;border-radius:13px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:10px;flex-wrap:wrap;">
            <span style="font-size:12.5px;font-weight:800;color:var(--text);">⏳ ${escapeHtml(countdown.shortText)}</span>
            <button type="button" class="btn btn-outline btn-sm" style="padding:4px 9px;font-size:11px;" onclick="switchTab('progress')">Cambiar fechas</button>
          </div>
        ` : ""}

        <button type="button" class="btn btn-primary btn-sm" style="width:100%;margin-bottom:10px;" onclick="shareScheduleImage()">Compartir mi horario como imagen</button>

        <div class="mode-switch-wrap" data-fx-slide="current-mode" style="grid-template-columns:repeat(3, 1fr);margin-bottom:12px;">
          <button type="button" class="mode-switch-btn ${currentCalMode === 'agenda' ? 'active' : ''}" onclick="setCurrentCalMode('agenda')">📋 Por Día</button>
          <button type="button" class="mode-switch-btn ${currentCalMode === 'week' ? 'active' : ''}" onclick="setCurrentCalMode('week')">🗓 Semana</button>
          <button type="button" class="mode-switch-btn ${currentCalMode === 'month' ? 'active' : ''}" onclick="setCurrentCalMode('month')">📅 Mes</button>
        </div>

        ${currentCalMode === "agenda"
          ? renderCurrentAgendaView()
          : (currentCalMode === "week"
            ? (entries.length
              ? renderVisualCalendarGrid(entries)
              : `<p style="font-size:13px;color:var(--text-muted);margin:0;">${virtualSchedules.length ? "Tus materias actuales son en Campus Virtual (sin horario fijo)." : "Aún no tienes horario confirmado. Confírmalo desde el <strong>Planeador</strong> o toca <strong>✎ Editar</strong> en tus materias abajo."}</p>`)
            : renderCurrentMonthCalendar())}

        ${virtualSchedules.length ? `
          <div style="margin-top:12px;padding:10px 12px;border-radius:14px;background:var(--green-bg);border:1px solid rgba(16,185,129,0.42);font-size:12.5px;">
            <strong style="color:var(--green);">🌐 Materias en Campus Virtual (En línea · Sin horario fijo):</strong>
            <div style="color:var(--text);margin-top:4px;line-height:1.45;">
              ${virtualSchedules.map(vs => {
                const c = getCourse(vs.courseId);
                return `• <strong>${escapeHtml(c.name)}</strong>${vs.teacher ? " · 👤 " + escapeHtml(vs.teacher) : ""}`;
              }).join("<br>")}
            </div>
          </div>
        ` : ""}
      </div>

      <div class="card">
        <div class="section-title"><span>Detalle por Materia (${state.currentIds.length})</span></div>
        ${state.currentIds.length ? state.currentIds.map(cid => {
          const c = getCourse(cid);
          if (!c) return "";
          const sch = state.currentSchedule.find(s => s.courseId === cid);
          const mod = getModalityMeta(sch?.modality);
          const slotsList = sch?.slots || [];

          return `
            <div style="padding:13px;border-radius:16px;background:var(--surface-2);border:1.5px solid var(--border);margin-bottom:10px;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div style="min-width:0;">
                  <div style="font-size:15px;font-weight:800;color:var(--text);line-height:1.25;">${escapeHtml(c.name)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-top:3px;font-weight:700;">
                    ${sch ? `${mod.icon} ${mod.label}` : "⚠️ Sin horario ni salón asignado"}
                    ${sch?.teacher ? ` · 👤 ${escapeHtml(sch.teacher)}` : ""}
                  </div>
                </div>
                <span class="badge b-avail" style="flex-shrink:0;">${c.credits} cr.</span>
              </div>

              ${sch && !mod.isAsync && slotsList.length ? `
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:9px;">
                  ${slotsList.map(sl => `
                    <div style="padding:6px 10px;border-radius:11px;background:var(--surface-solid);border:1px solid var(--border);font-size:12px;font-weight:800;color:var(--text);display:inline-flex;align-items:center;gap:6px;">
                      <span style="color:var(--primary);">${sl.day.slice(0,3)}</span>
                      <span>${format12h(sl.start)} - ${format12h(sl.end)}</span>
                      ${sch.room ? `<span style="color:var(--green);">· 📍 Salón ${escapeHtml(sch.room)}</span>` : ""}
                    </div>
                  `).join("")}
                </div>
              ` : ""}

              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;margin-top:10px;padding-top:9px;border-top:1px solid var(--border);">
                <button class="btn btn-outline btn-sm" onclick="openEditCurrentScheduleModal('${cid}')">✎ Editar día, hora y salón</button>
                <div style="display:flex;gap:6px;">
                  <button class="btn btn-green btn-sm" onclick="toggleApproved('${cid}')">${fxCheckHtml()}Aprobar</button>
                  <button class="btn btn-outline btn-sm" style="color:var(--red);" onclick="toggleCurrent('${cid}')">Quitar</button>
                </div>
              </div>
            </div>
          `;
        }).join("") : `<p style="font-size:13px;color:var(--text-muted);margin:0;">No tienes materias marcadas como cursando actualmente.</p>`}
      </div>
    </div>
  `;
}

function openEditCurrentScheduleModal(cid) {
  const c = getCourse(cid);
  if (!c) return;
  const existing = state.currentSchedule.find(s => s.courseId === cid);
  const slots = (existing && Array.isArray(existing.slots) && existing.slots.length)
    ? existing.slots.map(s => ({ ...s }))
    : [{ day: "Lunes", start: "08:00", end: "10:00" }];

  currentScheduleDraft = {
    courseId: cid,
    modality: existing?.modality || "presencial",
    teacher: existing?.teacher || "",
    room: existing?.room || "",
    slots
  };
  renderCurrentScheduleModalBody();
  openModal("currentScheduleModal");
}

function renderCurrentScheduleModalBody() {
  if (!currentScheduleDraft) return;
  const c = getCourse(currentScheduleDraft.courseId);
  if (!c) return;
  const modKey = currentScheduleDraft.modality || "presencial";

  document.getElementById("currentScheduleModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <div>
        <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);">EDITAR EN SEMESTRE ACTUAL</div>
        <h2 style="margin:2px 0 0;font-size:17px;color:var(--primary);">${escapeHtml(c.name)}</h2>
      </div>
      <button class="btn btn-outline btn-sm" onclick="closeModal('currentScheduleModal')">✕</button>
    </div>

    <label style="font-size:11.5px;font-weight:800;color:var(--text-muted);display:block;margin-bottom:4px;">MODALIDAD</label>
    <div data-fx-slide="current-modality" style="display:grid;grid-template-columns:repeat(3, 1fr);gap:6px;margin-bottom:10px;">
      <button type="button" class="day-pill-btn ${modKey === 'presencial' ? 'active' : ''}" onclick="currentScheduleDraft.modality='presencial'; renderCurrentScheduleModalBody();">🏫 Presencial</button>
      <button type="button" class="day-pill-btn ${modKey === 'teams' ? 'active' : ''}" onclick="currentScheduleDraft.modality='teams'; renderCurrentScheduleModalBody();">💻 Teams</button>
      <button type="button" class="day-pill-btn ${modKey === 'virtual' ? 'active' : ''}" onclick="currentScheduleDraft.modality='virtual'; renderCurrentScheduleModalBody();">🌐 Campus Virtual</button>
    </div>

    <div style="display:grid;grid-template-columns:${modKey === 'presencial' ? '1fr 1fr' : '1fr'};gap:8px;">
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Docente</label>
        <input type="text" class="input-field" placeholder="Ej. Dra. Gómez" value="${escapeHtml(currentScheduleDraft.teacher)}" oninput="currentScheduleDraft.teacher=this.value">
      </div>
      ${modKey === "presencial" ? `
        <div>
          <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Salón / Edificio</label>
          <input type="text" class="input-field" placeholder="Ej. Edif. V-204" value="${escapeHtml(currentScheduleDraft.room)}" oninput="currentScheduleDraft.room=this.value">
        </div>
      ` : ""}
    </div>

    ${modKey === "virtual" ? `
      <div style="padding:10px 12px;border-radius:12px;background:var(--green-bg);border:1px solid rgba(16,185,129,0.35);color:var(--green);font-size:12.5px;font-weight:700;margin-bottom:14px;">
        🌐 En Campus Virtual (en línea) la materia no ocupa bloques en el calendario semanal ni mensual.
      </div>
    ` : `
      <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">Días y horarios</label>
      ${currentScheduleDraft.slots.map((sl, idx) => `
        <div style="display:grid;grid-template-columns:1.1fr 1fr 1fr auto;gap:6px;align-items:center;margin-bottom:7px;">
          <select style="margin-bottom:0;padding:8px;" onchange="currentScheduleDraft.slots[${idx}].day=this.value">
            ${DAYS.map(dn => `<option value="${dn}" ${sl.day === dn ? 'selected' : ''}>${dn.slice(0, 3)}</option>`).join("")}
          </select>
          ${wheelPickButtonHtml("time", sl.start, `openCurrentSlotTimeWheel(${idx},'start')`, "Hora de entrada", true)}
          ${wheelPickButtonHtml("time", sl.end, `openCurrentSlotTimeWheel(${idx},'end')`, "Hora de salida", true)}
          <button type="button" class="btn btn-outline btn-sm" style="padding:7px 9px;" onclick="removeCurrentDraftSlot(${idx})" ${currentScheduleDraft.slots.length <= 1 ? 'disabled' : ''}>✕</button>
        </div>
      `).join("")}

      <button type="button" class="btn btn-outline btn-sm" style="margin-bottom:14px;" onclick="addCurrentDraftSlot()">+ Agregar día</button>
    `}

    <div style="display:flex;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--border);">
      <button type="button" class="btn btn-outline btn-sm" onclick="closeModal('currentScheduleModal'); openEditCourseModal('${c.id}');">Editar nombre/créd.</button>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-outline" onclick="closeModal('currentScheduleModal')">Cancelar</button>
        <button type="button" class="btn btn-primary" onclick="saveCurrentScheduleEdit(this)">Guardar</button>
      </div>
    </div>
  `;
  fxSlideScan();
}

function addCurrentDraftSlot() {
  if (!currentScheduleDraft) return;
  currentScheduleDraft.slots.push({ day: "Miércoles", start: "08:00", end: "10:00" });
  renderCurrentScheduleModalBody();
}

function removeCurrentDraftSlot(idx) {
  if (!currentScheduleDraft || currentScheduleDraft.slots.length <= 1) return;
  currentScheduleDraft.slots.splice(idx, 1);
  renderCurrentScheduleModalBody();
}

function saveCurrentScheduleEdit(btn) {
  if (!currentScheduleDraft || fxSaveBusy(btn)) return;
  const modality = currentScheduleDraft.modality || "presencial";
  if (modality !== "virtual") {
    for (const sl of currentScheduleDraft.slots) {
      if (timeToMin(sl.start) >= timeToMin(sl.end)) {
        showToast("La hora de fin debe ser mayor a la de inicio");
        return;
      }
    }
  }
  const cid = currentScheduleDraft.courseId;
  const entry = {
    courseId: cid,
    modality,
    teacher: (currentScheduleDraft.teacher || "").trim(),
    room: modality === "presencial" ? (currentScheduleDraft.room || "").trim() : "",
    slots: modality === "virtual" ? [] : currentScheduleDraft.slots.map(s => ({ ...s }))
  };

  const idx = state.currentSchedule.findIndex(s => s.courseId === cid);
  if (idx >= 0) state.currentSchedule[idx] = entry;
  else state.currentSchedule.push(entry);

  currentScheduleDraft = null;
  saveState();
  fxSaveButton(btn, () => { closeModal("currentScheduleModal"); showToast("Horario y datos actualizados"); render(); });
}

function taskDueLabel(t,now){
  if(!t||t.done||!t.due)return null;
  const m=String(t.due).match(/^(\d{4})-(\d{2})-(\d{2})/);if(!m)return null;
  const dueDay=new Date(+m[1],+m[2]-1,+m[3]);
  const n=now?new Date(now):new Date();
  const today=new Date(n.getFullYear(),n.getMonth(),n.getDate());
  const days=Math.round((dueDay-today)/86400000);
  if(days===0)return{text:"hoy",cls:"soon",days};
  if(days===1)return{text:"mañana",cls:"soon",days};
  if(days>1)return{text:`en ${days} días`,cls:"",days};
  if(days===-1)return{text:"vencida hace 1 día",cls:"over",days};
  return{text:`vencida hace ${-days} días`,cls:"over",days};
}
function taskDueChip(t){const d=taskDueLabel(t);return d?`<span class="due-chip ${d.cls}">${d.text}</span>`:"";}
function isTaskOverdue(t) {
  if (!t || t.done || !t.due) return false;
  return new Date(t.due).getTime() < Date.now();
}

function toggleTask(tid) {
  const t = state.tasks.find(x => x.id === tid);
  if (!t) return;
  const completing = !t.done;
  t.done = !t.done;
  saveState();
  const row=document.querySelector(`[data-task-id="${tid}"]`);
  const inPlace=!!(completing&&row&&!fxReduced()&&currentTab==="tasks");
  fxPending={type:"task",tid,completing,animateAfter:!inPlace};
  if(inPlace){
    row.classList.add("fx-striking","fx-check-bounce","fx-sweep-green");
    fxSpringCheck(row.querySelector(".task-check-box"),70);
    setTimeout(()=>render(true),460);
  }else render();
}

function openTaskDetailModal(tid) {
  const t = state.tasks.find(x => x.id === tid);
  if (!t) return;
  const c = getCourse(t.courseId);
  const overdue = isTaskOverdue(t);
  const prioLabels = { alta: "Alta", media: "Media", baja: "Baja" };
  const prioBadge = t.priority === "alta" ? "b-fail" : (t.priority === "baja" ? "b-lock" : "b-curr");

  document.getElementById("newTaskModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
      <div>
        <div style="font-size:11.5px;font-weight:800;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.4px;">Detalle de Entrega</div>
        <h2 style="margin:3px 0 0;font-size:18px;color:var(--text);line-height:1.25;">${escapeHtml(t.title)}</h2>
      </div>
      <button class="btn btn-outline btn-sm" onclick="closeModal('newTaskModal')">✕</button>
    </div>

    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
      <span class="badge ${t.done ? 'b-app' : (overdue ? 'b-fail' : 'b-avail')}">
        ${t.done ? fxCheckHtml() + 'Completada' : (overdue ? '⚠ Vencida' : 'Pendiente')}
      </span>
      <span class="badge ${prioBadge}">Prioridad ${prioLabels[t.priority] || "Media"}</span>
      ${t.remind ? `<span class="badge b-plan">🔔 Con aviso</span>` : ""}
    </div>

    <div style="padding:11px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);display:flex;flex-direction:column;gap:8px;font-size:12.5px;margin-bottom:14px;">
      <div><strong>Materia:</strong> ${c ? `${escapeHtml(c.name)} (${escapeHtml(c.code)})` : "General / Sin materia"}</div>
      <div><strong>Fecha límite:</strong> ${t.due ? formatDateTime(t.due) : "Sin fecha asignada"}${taskDueChip(t)}</div>
      ${t.notes ? `
        <div style="padding-top:6px;border-top:1px dashed var(--border);">
          <strong>Notas / Requisitos:</strong>
          <div style="margin-top:3px;color:var(--text);white-space:pre-wrap;line-height:1.4;">${escapeHtml(t.notes)}</div>
        </div>
      ` : ""}
    </div>

    <div style="display:grid;grid-template-columns:1fr auto auto;gap:8px;">
      <button type="button" class="btn ${t.done ? 'btn-outline' : 'btn-green'}" onclick="toggleTask('${t.id}'); closeModal('newTaskModal');">
        ${t.done ? '↩ Pendiente' : fxCheckHtml() + 'Terminar'}
      </button>
      <button type="button" class="btn btn-outline" onclick="openEditTaskModal('${t.id}')">✎ Editar</button>
      <button type="button" class="btn btn-red" onclick="deleteTask('${t.id}'); closeModal('newTaskModal');">Eliminar</button>
    </div>
  `;
  openModal("newTaskModal");
}

function deleteTask(tid) {
  captureUndoSnapshot();
  state.tasks = state.tasks.filter(x => x.id !== tid);
  saveState();
  showToast("Tarea eliminada", true);
  render();
}

function getTaskSelectableCourses(extraCourseId = "") {
  const chosenIds = Array.from(new Set([
    ...(state.currentIds || []),
    ...(extraCourseId ? [extraCourseId] : [])
  ]));
  const list = chosenIds.map(id => getCourse(id)).filter(Boolean);
  if (list.length) return list;
  return COURSES.filter(c => !state.approvedIds.includes(c.id));
}

/* ===== Ruedas 3D de fecha y hora para tareas (cilindro inclinado) =====
   Misma tarjeta flotante, dos vistas con pestañitas Fecha | Hora: día,
   mes y año en una; hora, minutos y am/pm en la otra (formato 12 h de la
   app, format12h). El valor elegido va en grande, derecho y oscuro; los
   vecinos se inclinan (rotateX), se achican, se desvanecen y se
   desenfocan según su distancia al centro. Arrastre + inercia + snap,
   tocar un valor lo centra, flechas del teclado y rueda del mouse también.
   Se sigue guardando IGUAL que antes: el input datetime-local de respaldo
   discreto (ntDue/etDue, plegado) es la fuente que leen
   saveNewTaskFromModal y saveEditedTask, con el mismo formato
   "YYYY-MM-DDTHH:MM" o "" sin fecha. La tarea nueva nace sin fecha y la
   hora existente se conserva al editar (23:59 si no traía hora).
   Sin librerías. */
const DW_ITEM_H = 31; /* paso compacto entre renglones de la rueda */
const DW_MONTHS_SHORT = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const DW_PARTS = ["day", "month", "year", "hour", "minute", "ampm"];
const dwStates = {};

function dwPad(n) { return String(n).padStart(2, "0"); }
function dwDaysInMonth(year, month0) { return new Date(year, month0 + 1, 0).getDate(); }
function dwReduced() {
  return typeof fxReduced === "function" ? fxReduced()
    : !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
}
/* Conversión 12 h <-> 24 h (pura, probable en Node). ampm: 0 = am, 1 = pm */
function dwClamp(n, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(Number(n) || 0))); }
function dwHour24(hour12, ampm) {
  const h = dwClamp(hour12, 1, 12) % 12;
  return h + (ampm ? 12 : 0);
}
function dwParts12(h24, minute) {
  const h = dwClamp(h24, 0, 23);
  return { hour12: h % 12 || 12, minute: dwClamp(minute, 0, 59), ampm: h >= 12 ? 1 : 0 };
}
function dwTimeString(hour12, minute, ampm) {
  return dwPad(dwHour24(hour12, ampm)) + ":" + dwPad(dwClamp(minute, 0, 59));
}
function dwParseDue(due) {
  const m = String(due || "").match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
  if (!m) return null;
  const y = +m[1], mo = +m[2] - 1, d = +m[3];
  if (mo < 0 || mo > 11 || d < 1 || d > dwDaysInMonth(y, mo)) return null;
  const time = m[4] ? dwPad(dwClamp(+m[4], 0, 23)) + ":" + dwPad(dwClamp(+m[5], 0, 59)) : "23:59";
  return { y, mo, d, time };
}

function taskDateWheelHtml(prefix, dueValue) {
  const has = !!dwParseDue(dueValue);
  const wheel = (part, label) =>
    `<div class="dw-wheel" data-dw-part="${part}" role="spinbutton" tabindex="0" aria-label="${label}" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"></div>`;
  return `
    <div class="dw-wrap${has ? "" : " is-off"}" id="${prefix}DwWrap">
      <div class="dw-head">
        <span>Fecha y hora límite</span>
        <button type="button" class="dw-toggle" id="${prefix}DwToggle" aria-pressed="${has}">${has ? "Con fecha" : "Sin fecha"}</button>
      </div>
      <div class="dw-result" id="${prefix}DwResult" aria-live="polite"></div>
      <div class="dw-view-tabs" data-fx-slide="dw-view" role="group" aria-label="Fecha u hora">
        <button type="button" class="dw-view-tab" data-dw-view="date" aria-pressed="true">Fecha</button>
        <button type="button" class="dw-view-tab" data-dw-view="time" aria-pressed="false">Hora</button>
      </div>
      <div class="dw-panel" data-dw-panel="date">
        <div class="dw-wheels">
          ${wheel("day", "Día")}
          ${wheel("month", "Mes")}
          ${wheel("year", "Año")}
        </div>
      </div>
      <div class="dw-panel" data-dw-panel="time" hidden>
        <div class="dw-wheels dw-wheels-time">
          ${wheel("hour", "Hora")}
          ${wheel("minute", "Minutos")}
          ${wheel("ampm", "am o pm")}
          <span class="dw-colon" aria-hidden="true">:</span>
        </div>
      </div>
      <details class="dw-fallback">
        <summary>Respaldo nativo (solo si lo necesitas)</summary>
        <div class="dw-fallback-row">
          <label for="${prefix}Due">Fecha y hora</label>
          <input type="datetime-local" id="${prefix}Due" class="input-field" value="${escapeHtml(dueValue || "")}">
        </div>
      </details>
    </div>`;
}

function dwWheelValues(part, state) {
  if (part === "day") {
    const y = state.wheels.year.values[Math.round(state.wheels.year.pos)].v;
    const mo = state.wheels.month.values[Math.round(state.wheels.month.pos)].v;
    const dim = dwDaysInMonth(y, mo);
    return Array.from({ length: dim }, (_, i) => ({ v: i + 1, label: String(i + 1) }));
  }
  if (part === "month") return DW_MONTHS_SHORT.map((label, i) => ({ v: i, label }));
  if (part === "hour") return Array.from({ length: 12 }, (_, i) => ({ v: i + 1, label: String(i + 1) }));
  if (part === "minute") return Array.from({ length: 60 }, (_, i) => ({ v: i, label: dwPad(i) }));
  if (part === "ampm") return [{ v: 0, label: "am" }, { v: 1, label: "pm" }];
  const nowY = new Date().getFullYear();
  let lo = nowY - 2, hi = nowY + 8;
  if (state.dueYear) { lo = Math.min(lo, state.dueYear); hi = Math.max(hi, state.dueYear); }
  const out = [];
  for (let y = lo; y <= hi; y++) out.push({ v: y, label: String(y) });
  return out;
}
function dwIndexOfValue(wheel, value) {
  const i = wheel.values.findIndex(x => x.v === value);
  return i >= 0 ? i : 0;
}
function dwSelected(state, part) {
  const w = state.wheels[part];
  const i = Math.max(0, Math.min(w.values.length - 1, Math.round(w.pos)));
  return w.values[i].v;
}
function dwTimeFromWheels(state) {
  if (!state.wheels.hour) return state.time;
  return dwTimeString(dwSelected(state, "hour"), dwSelected(state, "minute"), dwSelected(state, "ampm"));
}
function dwIso(state) {
  const y = dwSelected(state, "year");
  const mo = dwSelected(state, "month");
  const d = Math.min(dwSelected(state, "day"), dwDaysInMonth(y, mo));
  return `${y}-${dwPad(mo + 1)}-${dwPad(d)}T${dwTimeFromWheels(state)}`;
}
function dwTick(state, part) {
  /* Tick sutil al cruzar un valor: vibración cortita + brillo en la
     banda central, con freno para no vibrar en ráfaga al girar rápido. */
  const w = state.wheels[part];
  const idx = Math.round(w.pos);
  if (w._tickIdx === idx) return;
  w._tickIdx = idx;
  if (dwReduced()) return;
  const now = performance.now();
  if (now - (w._tickAt || 0) < 42) return;
  w._tickAt = now;
  if (navigator.vibrate) { try { navigator.vibrate(1); } catch (err) {} }
  w.el.classList.add("is-ticking");
  clearTimeout(w._tickTimer);
  w._tickTimer = setTimeout(() => w.el.classList.remove("is-ticking"), 95);
}
function dwRenderWheel(state, part) {
  const w = state.wheels[part];
  const base = Math.floor(w.pos);
  w.pool.forEach((el, k) => {
    const idx = base + k - 4;
    if (idx < 0 || idx >= w.values.length) { el.style.display = "none"; return; }
    const off = idx - w.pos;
    const ao = Math.abs(off);
    if (ao > 4.2) { el.style.display = "none"; return; }
    el.style.display = "flex";
    el.textContent = w.values[idx].label;
    /* Cilindro de verdad: cada renglón vive sobre la superficie curva
       (ángulo -> Y comprimida en los bordes + Z hacia atrás), no en
       una lista plana inclinada. Vecinos: rotateX + escala menor +
       desvanecido + desenfoque leve solo lejos del centro. */
    const angle = Math.max(-78, Math.min(78, off * 24));
    const rad = angle * Math.PI / 180;
    const radius = 82;
    const y = Math.sin(rad) * radius;
    const z = (Math.cos(rad) - 1) * radius;
    const scale = 1.22 / (1 + ao * .24);
    const blur = ao > 1.6 ? Math.min(1.5, (ao - 1.6) * .8) : 0;
    el.style.transform = `translateY(${y.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateX(${(-angle).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    el.style.opacity = Math.exp(-ao * .62).toFixed(3);
    el.style.filter = blur ? `blur(${blur.toFixed(2)}px)` : "none";
    el.style.zIndex = String(20 - Math.round(ao * 2));
    el.classList.toggle("is-sel", ao < .5);
  });
  const sel = w.values[Math.max(0, Math.min(w.values.length - 1, Math.round(w.pos)))];
  const nowVal = part === "month" ? sel.v + 1 : sel.v;
  w.el.setAttribute("aria-valuenow", String(nowVal));
  w.el.setAttribute("aria-valuemin", String(part === "month" ? 1 : w.values[0].v));
  w.el.setAttribute("aria-valuemax", String(part === "month" ? 12 : w.values[w.values.length - 1].v));
  w.el.setAttribute("aria-valuetext", part === "month"
    ? new Date(2026, sel.v, 1).toLocaleDateString("es-MX", { month: "long" })
    : (part === "ampm" ? (sel.v ? "p. m." : "a. m.") : sel.label));
}
function dwRenderResult(state) {
  const el = state.resultEl;
  if (!state.enabled) {
    el.innerHTML = `Sin fecha límite<small>Gira la rueda 3D para poner fecha y hora</small>`;
    return;
  }
  const iso = dwIso(state);
  const p = dwParseDue(iso);
  const date = new Date(p.y, p.mo, p.d);
  let big = date.toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  big = big.charAt(0).toUpperCase() + big.slice(1);
  const due = typeof taskDueLabel === "function" ? taskDueLabel({ due: iso, done: false }) : null;
  const hora = typeof format12h === "function" ? format12h(dwTimeFromWheels(state)) : dwTimeFromWheels(state);
  const chip = due ? ` · <span class="due-chip ${due.cls}">${escapeHtml(due.text)}</span>` : "";
  el.innerHTML = state.view === "time"
    ? `${escapeHtml(hora)}<small>${escapeHtml(big)}${chip}</small>`
    : `${escapeHtml(big)}<small>${escapeHtml(hora)}${chip}</small>`;
}
function dwSync(state) {
  state.time = dwTimeFromWheels(state);
  /* Si cambió mes/año, el día se ajusta al mes real (31 ene -> 28/29 feb) */
  const dayW = state.wheels.day;
  const prevDay = dwSelected(state, "day");
  const fresh = dwWheelValues("day", state);
  if (fresh.length !== dayW.values.length) {
    dayW.values = fresh;
    dayW.pos = Math.min(dayW.pos, fresh.length - 1);
    if (prevDay > fresh.length) dayW.pos = fresh.length - 1;
    dwRenderWheel(state, "day");
  }
  const key = state.enabled ? dwIso(state) : "";
  if (state._syncKey === key) return;
  state._syncKey = key;
  state.input.value = key;
  state.wrap.classList.toggle("is-off", !state.enabled);
  state.toggleBtn.textContent = state.enabled ? "Con fecha" : "Sin fecha";
  state.toggleBtn.setAttribute("aria-pressed", String(state.enabled));
  dwRenderResult(state);
}
function dwEnable(state, on) {
  state.enabled = on;
  dwSync(state);
}
function dwAnimateTo(state, part, targetIdx) {
  const w = state.wheels[part];
  const target = Math.max(0, Math.min(w.values.length - 1, targetIdx));
  if (dwReduced()) {
    w.pos = target; w.vel = 0; w.target = null;
    dwRenderWheel(state, part);
    dwSync(state);
    return;
  }
  w.target = target;
  /* La velocidad NO se borra: si Leo interrumpe el giro, el resorte
     arranca con el impulso que traía y asienta sin tirón. */
  dwRun(state);
}
function dwRun(state) {
  if (state.raf) return;
  state.last = performance.now();
  const frame = (now) => {
    state.raf = 0;
    const dt = Math.min(.033, Math.max(.001, (now - state.last) / 1000));
    state.last = now;
    let busy = false;
    DW_PARTS.forEach(part => {
      const w = state.wheels[part];
      const max = w.values.length - 1;
      if (w.dragging) { busy = true; w.el.classList.add("is-moving"); return; }
      if (w.target !== null && w.target !== undefined) {
        /* Snap con resorte real: rebasa tantito el valor y tiembla
           suave al asentarse, como la rueda del reloj de iPhone. */
        const spring = { x: w.pos, v: w.vel };
        fxSpringStep(spring, w.target, dt, "wheel");
        w.pos = spring.x; w.vel = spring.v;
        if (Math.abs(w.target - w.pos) < .0015 && Math.abs(w.vel) < .02) {
          w.pos = w.target; w.vel = 0; w.target = null;
        } else busy = true;
        dwRenderWheel(state, part);
        dwSync(state);
        dwTick(state, part);
      } else if (Math.abs(w.vel) > .01) {
        /* Inercia con fricción; al bajar el impulso, el snap hereda la
           velocidad restante en vez de frenar en seco. */
        w.pos += w.vel * dt;
        w.vel *= Math.exp(-1.85 * dt);
        if (w.pos < 0 || w.pos > max) {
          w.target = Math.max(0, Math.min(max, Math.round(w.pos)));
        } else if (Math.abs(w.vel) < 1.15) {
          w.target = Math.max(0, Math.min(max, Math.round(w.pos + w.vel * .1)));
        }
        busy = true;
        dwRenderWheel(state, part);
        dwSync(state);
        dwTick(state, part);
      }
      w.el.classList.toggle("is-moving", busy && (w.target !== null && w.target !== undefined || Math.abs(w.vel) > .01));
    });
    if (busy) state.raf = requestAnimationFrame(frame);
    else DW_PARTS.forEach(part => state.wheels[part].el.classList.remove("is-moving"));
  };
  state.raf = requestAnimationFrame(frame);
}
function dwSetFromDue(state, due, animate) {
  const p = dwParseDue(due);
  if (!p) { dwEnable(state, false); return; }
  state.time = p.time;
  state.dueYear = p.y;
  state.enabled = true;
  const tp = dwParts12(+p.time.slice(0, 2), +p.time.slice(3, 5));
  state.wheels.hour.pos = tp.hour12 - 1;
  state.wheels.minute.pos = tp.minute;
  state.wheels.ampm.pos = tp.ampm;
  ["hour", "minute", "ampm"].forEach(part => dwRenderWheel(state, part));
  /* Año primero (puede ampliar el rango), luego mes y día */
  state.wheels.year.values = dwWheelValues("year", state);
  const yi = dwIndexOfValue(state.wheels.year, p.y);
  const mi = p.mo;
  if (animate && !dwReduced()) {
    dwAnimateTo(state, "year", yi);
    dwAnimateTo(state, "month", mi);
    /* El día se centra cuando mes/año ya van en camino */
    setTimeout(() => {
      state.wheels.day.values = dwWheelValues("day", state);
      dwAnimateTo(state, "day", Math.min(p.d, state.wheels.day.values.length) - 1);
    }, 60);
  } else {
    state.wheels.year.pos = yi;
    state.wheels.month.pos = mi;
    state.wheels.day.values = dwWheelValues("day", state);
    state.wheels.day.pos = Math.min(p.d, state.wheels.day.values.length) - 1;
    DW_PARTS.forEach(part => dwRenderWheel(state, part));
  }
  dwSync(state);
}
function initTaskDateWheel(prefix, dueValue) {
  const wrap = document.getElementById(prefix + "DwWrap");
  if (!wrap) return;
  const parsed = dwParseDue(dueValue);
  const state = {
    prefix, wrap,
    resultEl: document.getElementById(prefix + "DwResult"),
    toggleBtn: document.getElementById(prefix + "DwToggle"),
    input: document.getElementById(prefix + "Due"),
    wheels: {}, enabled: !!parsed, view: "date",
    time: parsed ? parsed.time : "23:59",
    dueYear: parsed ? parsed.y : null,
    raf: 0, last: 0
  };
  dwStates[prefix] = state;

  /* Sin fecha: la rueda se precarga en mañana, lista para girar */
  const seed = parsed || (() => {
    const t = new Date(); t.setDate(t.getDate() + 1);
    return { y: t.getFullYear(), mo: t.getMonth(), d: t.getDate() };
  })();
  state.dueYear = state.dueYear || seed.y;

  DW_PARTS.forEach(part => {
    const el = wrap.querySelector(`[data-dw-part="${part}"]`);
    const w = { part, el, values: [], pos: 0, vel: 0, target: null, dragging: false, pool: [] };
    state.wheels[part] = w;
    for (let i = 0; i < 10; i++) {
      const item = document.createElement("div");
      item.className = "dw-item";
      item.setAttribute("aria-hidden", "true");
      el.appendChild(item);
      w.pool.push(item);
    }
  });
  state.wheels.year.values = dwWheelValues("year", state);
  state.wheels.year.pos = dwIndexOfValue(state.wheels.year, seed.y);
  state.wheels.month.values = dwWheelValues("month", state);
  state.wheels.month.pos = seed.mo;
  state.wheels.day.values = dwWheelValues("day", state);
  state.wheels.day.pos = Math.min(seed.d, state.wheels.day.values.length) - 1;
  const seedTime = dwParts12(+state.time.slice(0, 2), +state.time.slice(3, 5));
  ["hour", "minute", "ampm"].forEach(part => { state.wheels[part].values = dwWheelValues(part, state); });
  state.wheels.hour.pos = seedTime.hour12 - 1;
  state.wheels.minute.pos = seedTime.minute;
  state.wheels.ampm.pos = seedTime.ampm;
  DW_PARTS.forEach(part => dwRenderWheel(state, part));
  dwSync(state);

  /* Pestañitas Fecha | Hora dentro de la misma tarjeta (sin tarjeta nativa) */
  wrap.querySelectorAll("[data-dw-view]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tabsWrap = btn.closest("[data-fx-slide]");
      const prevTab = tabsWrap ? tabsWrap.querySelector("button[aria-pressed='true']") : null;
      const fromTab = (prevTab && prevTab !== btn)
        ? { left: prevTab.offsetLeft, top: prevTab.offsetTop, width: prevTab.offsetWidth, height: prevTab.offsetHeight }
        : null;
      state.view = btn.getAttribute("data-dw-view") === "time" ? "time" : "date";
      wrap.querySelectorAll("[data-dw-view]").forEach(b =>
        b.setAttribute("aria-pressed", String(b === btn)));
      if (fromTab && typeof fxSlideAnimate === "function") fxSlideAnimate(tabsWrap, fromTab, btn);
      wrap.querySelectorAll("[data-dw-panel]").forEach(panel => {
        panel.hidden = panel.getAttribute("data-dw-panel") !== state.view;
        if (!panel.hidden && !dwReduced()) fxSpringEl(panel, "dwPanel",
          { from: 0, to: 1, preset: "fragile",
            onUpdate: x => {
              panel.style.transform = `translateY(${((1 - x) * 7).toFixed(2)}px) scale(${(0.982 + x * 0.018).toFixed(4)})`;
              panel.style.opacity = String(Math.max(0, Math.min(1, x * 1.7)));
            },
            onDone: () => { panel.style.transform = ""; panel.style.opacity = ""; } });
      });
      DW_PARTS.forEach(part => dwRenderWheel(state, part));
      dwRenderResult(state);
    });
  });

  state.toggleBtn.addEventListener("click", () => { dwEnable(state, !state.enabled); if (typeof fxPop === "function") fxPop(state.toggleBtn); });

  /* Respaldo nativo: si Leo elige ahí, la rueda se centra en esa fecha */
  state.input.addEventListener("input", () => {
    if (dwParseDue(state.input.value)) dwSetFromDue(state, state.input.value, false);
  });
  state.input.addEventListener("change", () => {
    if (!state.input.value) dwEnable(state, false);
    else if (dwParseDue(state.input.value)) dwSetFromDue(state, state.input.value, false);
  });

  DW_PARTS.forEach(part => {
    const w = state.wheels[part];
    const el = w.el;
    let startY = 0, startPos = 0, lastY = 0, lastT = 0, startT = 0, moved = 0, lastTick = Math.round(w.pos);

    el.addEventListener("pointerdown", (e) => {
      if (!state.enabled) dwEnable(state, true);
      w.dragging = true; w.target = null; w.vel = 0;
      el.classList.add("is-moving");
      startY = lastY = e.clientY;
      startPos = w.pos; moved = 0;
      startT = lastT = performance.now();
      lastTick = Math.round(w.pos);
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      try { el.focus({ preventScroll: true }); } catch (err) {}
    });
    el.addEventListener("pointermove", (e) => {
      if (!w.dragging) return;
      const now = performance.now();
      const dy = e.clientY - startY;
      moved = Math.max(moved, Math.abs(dy));
      let raw = startPos - dy / DW_ITEM_H;
      const max = w.values.length - 1;
      if (raw < 0) raw = raw * .35;
      if (raw > max) raw = max + (raw - max) * .35;
      const dt = Math.max(1, now - lastT) / 1000;
      const instVel = -((e.clientY - lastY) / DW_ITEM_H) / dt;
      w.vel = w.vel * .65 + instVel * .35;
      lastY = e.clientY; lastT = now;
      w.pos = raw;
      dwRenderWheel(state, part);
      dwSync(state);
      if (Math.round(w.pos) !== lastTick) { lastTick = Math.round(w.pos); dwTick(state, part); }
    });
    const release = (e, isTap) => {
      if (!w.dragging) return;
      w.dragging = false;
      el.classList.remove("is-moving");
      const max = w.values.length - 1;
      if (isTap && moved < 6 && performance.now() - startT < 400) {
        /* Tocar un valor lo centra */
        const r = el.getBoundingClientRect();
        const rows = Math.round((e.clientY - r.top - r.height / 2) / DW_ITEM_H);
        dwAnimateTo(state, part, Math.round(w.pos) + rows);
        return;
      }
      if (dwReduced() || Math.abs(w.vel) < .55) {
        w.vel = 0;
        dwAnimateTo(state, part, Math.round(Math.max(0, Math.min(max, w.pos))));
      } else {
        w.vel = Math.max(-14, Math.min(14, w.vel));
        dwRun(state);
      }
    };
    el.addEventListener("pointerup", (e) => release(e, true));
    el.addEventListener("pointercancel", (e) => release(e, false));

    el.addEventListener("keydown", (e) => {
      const max = w.values.length - 1;
      const cur = Math.round(w.pos);
      let target = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") target = cur + 1;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") target = cur - 1;
      else if (e.key === "PageDown") target = cur + 5;
      else if (e.key === "PageUp") target = cur - 5;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = max;
      if (target === null) return;
      e.preventDefault();
      if (!state.enabled) dwEnable(state, true);
      dwAnimateTo(state, part, target);
    });

    let wheelAcc = 0;
    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      wheelAcc += e.deltaY;
      if (Math.abs(wheelAcc) < 40) return;
      const step = wheelAcc > 0 ? 1 : -1;
      wheelAcc = 0;
      if (!state.enabled) dwEnable(state, true);
      dwAnimateTo(state, part, Math.round(w.pos) + step);
    }, { passive: false });
  });
}

/* ===== Selector 3D genérico tipo reloj (hora o fecha) =====
   Misma rueda cilindro de tareas para TODOS los demás selectores:
   planeador (misma hora y por día), horario actual y fechas del
   semestre. Botón con el valor -> tarjeta flotante con rueda 3D
   (perspectiva, vecinos desvanecidos, inercia + snap con resorte),
   respaldo nativo plegado y mismo formato guardado ("HH:MM" o
   "YYYY-MM-DD"). No toca almacenamiento: cada flujo guarda como antes. */
let wpState = null;
function wheelPickButtonHtml(kind, value, onclick, label, compact) {
  let text;
  if (kind === "time") text = value ? format12h(value) : "Elegir hora";
  else if (value) {
    const p = dwParseDue(value);
    text = p ? `${p.d} ${DW_MONTHS_SHORT[p.mo]} ${p.y}` : value;
  } else text = "Elegir fecha";
  return `<button type="button" class="wp-field${compact ? " wp-field-compact" : ""}" onclick="${onclick}" aria-label="${escapeHtml(label || text)}: ${escapeHtml(text)}. Abrir rueda 3D"><span>${escapeHtml(text)}</span><span class="wp-field-chev" aria-hidden="true">▾</span></button>`;
}
function wpValues(part, st) {
  if (part === "day") {
    const y = st.wheels.year.values[Math.round(st.wheels.year.pos)].v;
    const mo = st.wheels.month.values[Math.round(st.wheels.month.pos)].v;
    return Array.from({ length: dwDaysInMonth(y, mo) }, (_, i) => ({ v: i + 1, label: String(i + 1) }));
  }
  if (part === "month") return DW_MONTHS_SHORT.map((label, i) => ({ v: i, label }));
  if (part === "hour") return Array.from({ length: 12 }, (_, i) => ({ v: i + 1, label: String(i + 1) }));
  if (part === "minute") return Array.from({ length: 60 }, (_, i) => ({ v: i, label: dwPad(i) }));
  if (part === "ampm") return [{ v: 0, label: "am" }, { v: 1, label: "pm" }];
  const nowY = new Date().getFullYear();
  let lo = nowY - 2, hi = nowY + 8;
  if (st.seedYear) { lo = Math.min(lo, st.seedYear); hi = Math.max(hi, st.seedYear); }
  const out = [];
  for (let y = lo; y <= hi; y++) out.push({ v: y, label: String(y) });
  return out;
}
function wpSelected(st, part) {
  const w = st.wheels[part];
  const i = Math.max(0, Math.min(w.values.length - 1, Math.round(w.pos)));
  return w.values[i].v;
}
function wpValue(st) {
  if (st.kind === "time") return dwTimeString(wpSelected(st, "hour"), wpSelected(st, "minute"), wpSelected(st, "ampm"));
  const y = wpSelected(st, "year"), mo = wpSelected(st, "month");
  const d = Math.min(wpSelected(st, "day"), dwDaysInMonth(y, mo));
  return `${y}-${dwPad(mo + 1)}-${dwPad(d)}`;
}
function wpRenderWheel(st, part) {
  const w = st.wheels[part], base = Math.floor(w.pos);
  w.pool.forEach((el, k) => {
    const idx = base + k - 4;
    if (idx < 0 || idx >= w.values.length) { el.style.display = "none"; return; }
    const off = idx - w.pos, ao = Math.abs(off);
    if (ao > 4.2) { el.style.display = "none"; return; }
    el.style.display = "flex";
    el.textContent = w.values[idx].label;
    const angle = Math.max(-78, Math.min(78, off * 24));
    const rad = angle * Math.PI / 180, radius = 82;
    const y = Math.sin(rad) * radius, z = (Math.cos(rad) - 1) * radius;
    const scale = 1.22 / (1 + ao * .24);
    const blur = ao > 1.6 ? Math.min(1.5, (ao - 1.6) * .8) : 0;
    el.style.transform = `translateY(${y.toFixed(1)}px) translateZ(${z.toFixed(1)}px) rotateX(${(-angle).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    el.style.opacity = Math.exp(-ao * .62).toFixed(3);
    el.style.filter = blur ? `blur(${blur.toFixed(2)}px)` : "none";
    el.style.zIndex = String(20 - Math.round(ao * 2));
    el.classList.toggle("is-sel", ao < .5);
  });
  const sel = w.values[Math.max(0, Math.min(w.values.length - 1, Math.round(w.pos)))];
  w.el.setAttribute("aria-valuenow", String(part === "month" ? sel.v + 1 : sel.v));
  w.el.setAttribute("aria-valuetext", part === "month"
    ? new Date(2026, sel.v, 1).toLocaleDateString("es-MX", { month: "long" })
    : (part === "ampm" ? (sel.v ? "p. m." : "a. m.") : sel.label));
}
function wpSync(st) {
  if (st.kind === "date") {
    const dayW = st.wheels.day, prevDay = wpSelected(st, "day");
    const fresh = wpValues("day", st);
    if (fresh.length !== dayW.values.length) {
      dayW.values = fresh;
      dayW.pos = Math.min(dayW.pos, fresh.length - 1);
      if (prevDay > fresh.length) dayW.pos = fresh.length - 1;
      wpRenderWheel(st, "day");
    }
  }
  const v = wpValue(st);
  if (st.nativeInput) st.nativeInput.value = v;
  if (st.kind === "time") st.resultEl.textContent = format12h(v);
  else {
    const p = dwParseDue(v);
    let big = new Date(p.y, p.mo, p.d).toLocaleDateString("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    st.resultEl.textContent = big.charAt(0).toUpperCase() + big.slice(1);
  }
}
function wpRun(st) {
  if (st.raf) return;
  st.last = performance.now();
  const frame = (now) => {
    st.raf = 0;
    const dt = Math.min(.033, Math.max(.001, (now - st.last) / 1000));
    st.last = now;
    let busy = false;
    st.parts.forEach(part => {
      const w = st.wheels[part], max = w.values.length - 1;
      if (w.dragging) { busy = true; w.el.classList.add("is-moving"); return; }
      if (w.target !== null && w.target !== undefined) {
        const spring = { x: w.pos, v: w.vel };
        fxSpringStep(spring, w.target, dt, "wheel");
        w.pos = spring.x; w.vel = spring.v;
        if (Math.abs(w.target - w.pos) < .0015 && Math.abs(w.vel) < .02) { w.pos = w.target; w.vel = 0; w.target = null; }
        else busy = true;
        wpRenderWheel(st, part); wpSync(st);
      } else if (Math.abs(w.vel) > .01) {
        w.pos += w.vel * dt;
        w.vel *= Math.exp(-1.85 * dt);
        if (w.pos < 0 || w.pos > max) w.target = Math.max(0, Math.min(max, Math.round(w.pos)));
        else if (Math.abs(w.vel) < 1.15) w.target = Math.max(0, Math.min(max, Math.round(w.pos + w.vel * .1)));
        busy = true;
        wpRenderWheel(st, part); wpSync(st);
      }
      w.el.classList.toggle("is-moving", busy && (w.target !== null && w.target !== undefined || Math.abs(w.vel) > .01));
    });
    if (busy) st.raf = requestAnimationFrame(frame);
    else st.parts.forEach(part => st.wheels[part].el.classList.remove("is-moving"));
  };
  st.raf = requestAnimationFrame(frame);
}
function wpAnimateTo(st, part, targetIdx) {
  const w = st.wheels[part];
  const target = Math.max(0, Math.min(w.values.length - 1, targetIdx));
  if (dwReduced()) { w.pos = target; w.vel = 0; w.target = null; wpRenderWheel(st, part); wpSync(st); return; }
  w.target = target;
  wpRun(st);
}
function wpSetFromValue(st, value) {
  if (st.kind === "time") {
    const m = String(value || "").match(/^(\d{2}):(\d{2})/);
    if (!m) return;
    const tp = dwParts12(+m[1], +m[2]);
    st.wheels.hour.pos = tp.hour12 - 1;
    st.wheels.minute.pos = tp.minute;
    st.wheels.ampm.pos = tp.ampm;
  } else {
    const p = dwParseDue(value);
    if (!p) return;
    st.seedYear = p.y;
    st.wheels.year.values = wpValues("year", st);
    st.wheels.year.pos = Math.max(0, st.wheels.year.values.findIndex(x => x.v === p.y));
    st.wheels.month.pos = p.mo;
    st.wheels.day.values = wpValues("day", st);
    st.wheels.day.pos = Math.min(p.d, st.wheels.day.values.length) - 1;
  }
  st.parts.forEach(part => { st.wheels[part].vel = 0; st.wheels[part].target = null; wpRenderWheel(st, part); });
  wpSync(st);
}
function closeWheelPicker() {
  if (!wpState) return;
  const st = wpState; wpState = null;
  if (st.raf) cancelAnimationFrame(st.raf);
  document.removeEventListener("keydown", st.onKey, true);
  st.overlay.remove();
}
function openWheelPicker(opts) {
  closeWheelPicker();
  const kind = opts.kind === "date" ? "date" : "time";
  const parts = kind === "time" ? ["hour", "minute", "ampm"] : ["day", "month", "year"];
  const labels = { day: "Día", month: "Mes", year: "Año", hour: "Hora", minute: "Minutos", ampm: "am o pm" };
  const overlay = document.createElement("div");
  overlay.className = "wp-backdrop";
  overlay.innerHTML = `
    <div class="wp-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(opts.title || "Elegir")}">
      <div class="wp-head"><span>${escapeHtml(opts.title || "Elegir")}</span>
        <button type="button" class="btn btn-outline btn-sm" data-wp-close aria-label="Cerrar">✕</button></div>
      <div class="dw-result" data-wp-result aria-live="polite"></div>
      <div class="dw-wheels${kind === "time" ? " dw-wheels-time" : ""}">
        ${parts.map(part => `<div class="dw-wheel" data-wp-part="${part}" role="spinbutton" tabindex="0" aria-label="${labels[part]}"></div>`).join("")}
        ${kind === "time" ? `<span class="dw-colon" aria-hidden="true">:</span>` : ""}
      </div>
      <details class="dw-fallback">
        <summary>Respaldo nativo (solo si lo necesitas)</summary>
        <div class="dw-fallback-row"><label>${kind === "time" ? "Hora" : "Fecha"}</label>
        <input type="${kind === "time" ? "time" : "date"}" class="input-field" data-wp-native></div>
      </details>
      <div class="wp-actions">
        ${opts.allowClear ? `<button type="button" class="btn btn-outline" data-wp-clear>Quitar</button>` : ""}
        <span class="wp-actions-spacer"></span>
        <button type="button" class="btn btn-outline" data-wp-cancel>Cancelar</button>
        <button type="button" class="btn btn-primary" data-wp-ok>Listo</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  const now = new Date();
  const seedDate = dwParseDue(opts.value) || { y: now.getFullYear(), mo: now.getMonth(), d: now.getDate() };
  const st = wpState = {
    kind, parts, overlay, wheels: {}, raf: 0, last: 0,
    resultEl: overlay.querySelector("[data-wp-result]"),
    nativeInput: overlay.querySelector("[data-wp-native]"),
    seedYear: seedDate.y,
    onConfirm: opts.onConfirm
  };
  parts.forEach(part => {
    const el = overlay.querySelector(`[data-wp-part="${part}"]`);
    const w = { part, el, values: [], pos: 0, vel: 0, target: null, dragging: false, pool: [] };
    st.wheels[part] = w;
    for (let i = 0; i < 10; i++) {
      const item = document.createElement("div");
      item.className = "dw-item";
      item.setAttribute("aria-hidden", "true");
      el.appendChild(item);
      w.pool.push(item);
    }
  });
  if (kind === "time") {
    ["hour", "minute", "ampm"].forEach(part => { st.wheels[part].values = wpValues(part, st); });
    wpSetFromValue(st, /^\d{2}:\d{2}/.test(opts.value || "") ? opts.value : "08:00");
  } else {
    st.wheels.year.values = wpValues("year", st);
    st.wheels.month.values = wpValues("month", st);
    st.wheels.day.values = wpValues("day", st);
    wpSetFromValue(st, opts.value || `${seedDate.y}-${dwPad(seedDate.mo + 1)}-${dwPad(seedDate.d)}`);
  }
  st.onKey = (e) => { if (e.key === "Escape") { e.stopPropagation(); closeWheelPicker(); } };
  document.addEventListener("keydown", st.onKey, true);
  overlay.addEventListener("pointerdown", (e) => { if (e.target === overlay) closeWheelPicker(); });
  overlay.querySelector("[data-wp-close]").addEventListener("click", closeWheelPicker);
  overlay.querySelector("[data-wp-cancel]").addEventListener("click", closeWheelPicker);
  const clearBtn = overlay.querySelector("[data-wp-clear]");
  if (clearBtn) clearBtn.addEventListener("click", () => { const cb = st.onConfirm; closeWheelPicker(); if (cb) cb(""); });
  overlay.querySelector("[data-wp-ok]").addEventListener("click", () => {
    st.parts.forEach(part => { const w = st.wheels[part]; w.pos = Math.max(0, Math.min(w.values.length - 1, Math.round(w.pos))); });
    const v = wpValue(st), cb = st.onConfirm;
    closeWheelPicker();
    if (cb) cb(v);
  });
  st.nativeInput.addEventListener("change", () => { if (st.nativeInput.value) wpSetFromValue(st, st.nativeInput.value); });
  parts.forEach(part => {
    const w = st.wheels[part], el = w.el;
    let startY = 0, startPos = 0, lastY = 0, lastT = 0, startT = 0, moved = 0;
    el.addEventListener("pointerdown", (e) => {
      w.dragging = true; w.target = null; w.vel = 0;
      el.classList.add("is-moving");
      startY = lastY = e.clientY; startPos = w.pos; moved = 0;
      startT = lastT = performance.now();
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      try { el.focus({ preventScroll: true }); } catch (err) {}
    });
    el.addEventListener("pointermove", (e) => {
      if (!w.dragging) return;
      const nowT = performance.now(), dy = e.clientY - startY;
      moved = Math.max(moved, Math.abs(dy));
      let raw = startPos - dy / DW_ITEM_H;
      const max = w.values.length - 1;
      if (raw < 0) raw = raw * .35;
      if (raw > max) raw = max + (raw - max) * .35;
      const dt = Math.max(1, nowT - lastT) / 1000;
      const instVel = -((e.clientY - lastY) / DW_ITEM_H) / dt;
      w.vel = w.vel * .65 + instVel * .35;
      lastY = e.clientY; lastT = nowT;
      w.pos = raw;
      wpRenderWheel(st, part); wpSync(st);
    });
    const release = (e, isTap) => {
      if (!w.dragging) return;
      w.dragging = false;
      el.classList.remove("is-moving");
      const max = w.values.length - 1;
      if (isTap && moved < 6 && performance.now() - startT < 400) {
        const r = el.getBoundingClientRect();
        const rows = Math.round((e.clientY - r.top - r.height / 2) / DW_ITEM_H);
        wpAnimateTo(st, part, Math.round(w.pos) + rows);
        return;
      }
      if (dwReduced() || Math.abs(w.vel) < .55) {
        w.vel = 0;
        wpAnimateTo(st, part, Math.round(Math.max(0, Math.min(max, w.pos))));
      } else {
        w.vel = Math.max(-14, Math.min(14, w.vel));
        wpRun(st);
      }
    };
    el.addEventListener("pointerup", (e) => release(e, true));
    el.addEventListener("pointercancel", (e) => release(e, false));
    el.addEventListener("keydown", (e) => {
      const max = w.values.length - 1, cur = Math.round(w.pos);
      let target = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") target = cur + 1;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") target = cur - 1;
      else if (e.key === "PageDown") target = cur + 5;
      else if (e.key === "PageUp") target = cur - 5;
      else if (e.key === "Home") target = 0;
      else if (e.key === "End") target = max;
      if (target === null) return;
      e.preventDefault();
      wpAnimateTo(st, part, target);
    });
    let wheelAcc = 0;
    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      wheelAcc += e.deltaY;
      if (Math.abs(wheelAcc) < 40) return;
      const step = wheelAcc > 0 ? 1 : -1;
      wheelAcc = 0;
      wpAnimateTo(st, part, Math.round(w.pos) + step);
    }, { passive: false });
  });
  const card = overlay.querySelector(".wp-card");
  if (card && !dwReduced() && typeof fxSpringEl === "function") {
    fxSpringEl(card, "wpCard", { from: 0, to: 1, preset: "fragile",
      onUpdate: x => {
        card.style.transform = `translateY(${((1 - x) * 14).toFixed(2)}px) scale(${(0.945 + x * 0.055).toFixed(4)})`;
        card.style.opacity = String(Math.max(0, Math.min(1, x * 1.6)));
      },
      onDone: () => { card.style.transform = ""; card.style.opacity = ""; } });
  }
}
function openPlannerTimeWheel(key) {
  openWheelPicker({ kind: "time", title: key === "start" ? "Hora de entrada" : "Hora de salida",
    value: plannerGroupDraft[key],
    onConfirm: v => { plannerGroupDraft[key] = v; render(true); } });
}
function openPlannerPerDayTimeWheel(dayName, key) {
  const cur = plannerGroupDraft.perDaySlots[dayName] || { start: plannerGroupDraft.start, end: plannerGroupDraft.end };
  openWheelPicker({ kind: "time", title: `${dayName} · ${key === "start" ? "Entrada" : "Salida"}`,
    value: cur[key],
    onConfirm: v => { updatePerDaySlotTime(dayName, key, v); render(true); } });
}
function openCurrentSlotTimeWheel(idx, key) {
  if (!currentScheduleDraft || !currentScheduleDraft.slots[idx]) return;
  const sl = currentScheduleDraft.slots[idx];
  openWheelPicker({ kind: "time", title: `${sl.day} · ${key === "start" ? "Entrada" : "Salida"}`,
    value: sl[key],
    onConfirm: v => { if (currentScheduleDraft && currentScheduleDraft.slots[idx]) { currentScheduleDraft.slots[idx][key] = v; renderCurrentScheduleModalBody(); } } });
}
function openSemesterDateWheel(field) {
  const period = state.semesterPeriod || {};
  openWheelPicker({ kind: "date", allowClear: true,
    title: field === "startDate" ? "Inicio de clases" : "Fin de semestre",
    value: period[field] || "",
    onConfirm: v => saveSemesterPeriod(field, v) });
}

function openNewTaskModal() {
  const selectableCourses = getTaskSelectableCourses();
  document.getElementById("newTaskModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="margin:0;font-size:17px;color:var(--primary);">+ Nueva Tarea / Entrega</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal('newTaskModal')">✕</button>
    </div>

    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Título de la entrega</label>
    <input type="text" id="ntTitle" class="input-field" placeholder="Ej. Reporte de observación...">

    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Materia del semestre actual</label>
    <select id="ntCourse">
      <option value="">General / Sin materia</option>
      ${selectableCourses.map(c => `<option value="${c.id}">${escapeHtml(c.name)}</option>`).join("")}
    </select>

    ${taskDateWheelHtml("nt", "")}

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:end;">
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Prioridad</label>
        <select id="ntPriority" style="margin-bottom:0;">
          <option value="media">Media</option>
          <option value="alta">Alta</option>
          <option value="baja">Baja</option>
        </select>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;min-height:44px;cursor:pointer;">
        <span class="fx-switch"><input type="checkbox" id="ntRemind" checked aria-label="Recordatorio previo"><span class="fx-switch-track" aria-hidden="true"><span class="fx-switch-thumb"></span></span></span>
        <span>Recordatorio previo</span>
      </label>
    </div>

    <label style="font-size:12px;font-weight:700;display:block;margin:10px 0 4px;">Notas y requisitos (opcional)</label>
    <textarea id="ntNotes" class="input-field" rows="3" placeholder="Ej. Entrega en físico engargolado, formato APA 7, en parejas..."></textarea>

    <div class="modal-actions" style="display:flex;justify-content:flex-end;gap:8px;">
      <button type="button" class="btn btn-outline" onclick="closeModal('newTaskModal')">Cancelar</button>
      <button type="button" class="btn btn-primary" onclick="saveNewTaskFromModal(this)">Guardar tarea</button>
    </div>
  `;
  openModal("newTaskModal");
  initTaskDateWheel("nt", "");
}

function saveNewTaskFromModal(btn) {
  if (fxSaveBusy(btn)) return;
  const title = (document.getElementById("ntTitle")?.value || "").trim();
  if (!title) { showToast("Escribe un título para la tarea"); fxMarkInvalid(document.getElementById("ntTitle")); return; }
  const courseId = document.getElementById("ntCourse")?.value || "";
  const due = document.getElementById("ntDue")?.value || "";
  const priority = document.getElementById("ntPriority")?.value || "media";
  const notes = (document.getElementById("ntNotes")?.value || "").trim();
  const remind = !!document.getElementById("ntRemind")?.checked;

  state.tasks.push({
    id: "task-" + Date.now(),
    title,
    courseId,
    due,
    priority,
    notes,
    remind,
    notified: false,
    done: false
  });
  saveState();
  fxSaveButton(btn, () => { closeModal("newTaskModal"); showToast("Tarea agregada"); render(); });
}

function openEditTaskModal(tid) {
  const t = state.tasks.find(x => x.id === tid);
  if (!t) return;
  const selectableCourses = getTaskSelectableCourses(t.courseId);
  document.getElementById("newTaskModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="margin:0;font-size:17px;color:var(--primary);">✎ Editar Tarea</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal('newTaskModal')">✕</button>
    </div>

    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Título de la entrega</label>
    <input type="text" id="etTitle" class="input-field" value="${escapeHtml(t.title)}">

    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Materia</label>
    <select id="etCourse">
      <option value="">General / Sin materia</option>
      ${selectableCourses.map(c => `<option value="${c.id}" ${t.courseId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join("")}
    </select>

    ${taskDateWheelHtml("et", t.due || "")}

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:end;">
      <div>
        <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Prioridad</label>
        <select id="etPriority" style="margin-bottom:0;">
          <option value="media" ${t.priority === 'media' ? 'selected' : ''}>Media</option>
          <option value="alta" ${t.priority === 'alta' ? 'selected' : ''}>Alta</option>
          <option value="baja" ${t.priority === 'baja' ? 'selected' : ''}>Baja</option>
        </select>
      </div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;min-height:44px;cursor:pointer;">
        <span class="fx-switch"><input type="checkbox" id="etRemind" ${t.remind ? 'checked' : ''} aria-label="Recordatorio previo"><span class="fx-switch-track" aria-hidden="true"><span class="fx-switch-thumb"></span></span></span>
        <span>Recordatorio previo</span>
      </label>
    </div>

    <label style="font-size:12px;font-weight:700;display:block;margin:10px 0 4px;">Notas y requisitos</label>
    <textarea id="etNotes" class="input-field" rows="3" placeholder="Ej. Entrega en físico, portada oficial, equipo...">${escapeHtml(t.notes || "")}</textarea>

    <div class="modal-actions" style="display:flex;justify-content:flex-end;gap:8px;">
      <button type="button" class="btn btn-outline" onclick="closeModal('newTaskModal')">Cancelar</button>
      <button type="button" class="btn btn-primary" onclick="saveEditedTask('${t.id}', this)">Guardar cambios</button>
    </div>
  `;
  openModal("newTaskModal");
  initTaskDateWheel("et", t.due || "");
}

function saveEditedTask(tid, btn) {
  if (fxSaveBusy(btn)) return;
  const t = state.tasks.find(x => x.id === tid);
  if (!t) return;
  const title = (document.getElementById("etTitle")?.value || "").trim();
  if (!title) { showToast("Escribe un título para la tarea"); fxMarkInvalid(document.getElementById("etTitle")); return; }
  const newDue = document.getElementById("etDue")?.value || "";
  if (newDue !== t.due) t.notified = false;
  t.title = title;
  t.courseId = document.getElementById("etCourse")?.value || "";
  t.due = newDue;
  t.priority = document.getElementById("etPriority")?.value || "media";
  t.notes = (document.getElementById("etNotes")?.value || "").trim();
  t.remind = !!document.getElementById("etRemind")?.checked;

  saveState();
  fxSaveButton(btn, () => { closeModal("newTaskModal"); showToast("Tarea actualizada"); render(); });
}

function exportTasksICS() {
  const dated = state.tasks.filter(t => !t.done && t.due);
  if (!dated.length) { showToast("No tienes tareas pendientes con fecha"); return; }
  const esc = (txt) => String(txt || "")
    .replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
  const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const nowStamp = fmt(new Date());
  const remindMin = Math.max(0, parseInt(state.settings?.notifyBeforeMin, 10) || 60);
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Psicologia UACJ//ES", "CALSCALE:GREGORIAN"];
  dated.forEach(t => {
    const dt = new Date(t.due);
    if (isNaN(dt.getTime())) return;
    const end = new Date(dt.getTime() + 60 * 60 * 1000);
    const cName = getCourse(t.courseId)?.name || "Psicología UACJ";
    lines.push(
      "BEGIN:VEVENT",
      `UID:${String(t.id).replace(/[^A-Za-z0-9_-]/g, "-")}@psicologia-uacj`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART:${fmt(dt)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${esc(t.title)} (${esc(cName)})`
    );
    if (t.notes) lines.push(`DESCRIPTION:${esc(t.notes)}`);
    if (t.remind !== false) {
      lines.push("BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${esc(t.title)}`, `TRIGGER:-PT${remindMin}M`, "END:VALARM");
    }
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "entregas-psicologia-uacj.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Calendario .ICS descargado");
}

function renderTasksTab() {
  const pendingCount = state.tasks.filter(t => !t.done).length;
  const overdueCount = state.tasks.filter(t => isTaskOverdue(t)).length;
  const doneCount = state.tasks.filter(t => t.done).length;

  const currentCoursesList = state.currentIds.map(id => getCourse(id)).filter(Boolean);
  if (taskCourseFilter !== "all" && !state.currentIds.includes(taskCourseFilter)) {
    taskCourseFilter = "all";
  }

  const filtered = state.tasks.filter(t => {
    if (taskFilter === "pending" && t.done) return false;
    if (taskFilter === "overdue" && !isTaskOverdue(t)) return false;
    if (taskFilter === "done" && !t.done) return false;
    if (taskCourseFilter !== "all" && t.courseId !== taskCourseFilter) return false;
    return true;
  }).sort((a, b) => (a.due || "9999").localeCompare(b.due || "9999"));

  return `
    <div class="tab-view-enter">
      <div class="card">
        <div class="section-title">
          <span>Tareas y Entregas (<span class="fx-count" data-fx-count="tasksTotal" data-fx-value="${state.tasks.length}">${state.tasks.length}</span>)</span>
          <div class="row-flex">
            <button class="btn btn-outline btn-sm" onclick="exportTasksICS()">📅 Exportar .ICS</button>
            <button class="btn btn-primary btn-sm" onclick="openNewTaskModal()">+ Nueva tarea</button>
          </div>
        </div>

        <div data-fx-slide="task-filter" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="chip ${taskFilter === 'pending' ? 'active' : ''}" onclick="taskFilter='pending'; render();">Pendientes (<span class="fx-count" data-fx-count="tasksPending" data-fx-value="${pendingCount}">${pendingCount}</span>)</button>
          <button class="chip ${taskFilter === 'overdue' ? 'active' : ''}" onclick="taskFilter='overdue'; render();">Vencidas (${overdueCount})</button>
          <button class="chip ${taskFilter === 'done' ? 'active' : ''}" onclick="taskFilter='done'; render();">Completadas (${doneCount})</button>
          <button class="chip ${taskFilter === 'all' ? 'active' : ''}" onclick="taskFilter='all'; render();">Todas</button>
        </div>

        <select style="margin-bottom:0;" onchange="taskCourseFilter=this.value; render();">
          <option value="all">Todas mis materias en curso (${currentCoursesList.length})</option>
          ${currentCoursesList.map(c => `<option value="${c.id}" ${taskCourseFilter === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join("")}
        </select>
      </div>

      <div class="card">
        ${filtered.length ? filtered.map(t => {
          const c = getCourse(t.courseId);
          const overdue = isTaskOverdue(t);
          return `
            <div data-task-id="${t.id}" class="task-item ${t.done ? 'done' : ''} ${overdue ? 'overdue' : ''}">
              <div style="display:flex;align-items:flex-start;gap:10px;min-width:0;flex:1;">
                <label class="task-check"><input type="checkbox" ${t.done ? 'checked' : ''} aria-label="${t.done ? 'Marcar pendiente' : 'Marcar hecha'}: ${escapeHtml(t.title)}" onclick="toggleTask('${t.id}')"><span class="task-check-box" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="M4.5 12.5l4.8 4.8L19.5 6.8"/></svg></span></label>
                <div style="min-width:0;flex:1;cursor:pointer;" onclick="openTaskDetailModal('${t.id}')">
                  <div style="font-size:13.5px;font-weight:800;"><span class="task-title-fx">${escapeHtml(t.title)}</span></div>
                  <div style="font-size:11.5px;color:var(--primary);font-weight:700;">${c ? escapeHtml(c.name) : "General"}</div>
                  ${t.due ? `<div style="font-size:11px;color:${overdue ? 'var(--red)' : 'var(--text-muted)'};margin-top:2px;">${overdue ? '⚠ Vencida: ' : '⏰ '}${formatDateTime(t.due)}${taskDueChip(t)}</div>` : ""}
                  ${t.notes ? `<div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;white-space:pre-wrap;line-height:1.35;">📝 ${escapeHtml(t.notes)}</div>` : ""}
                </div>
              </div>
              <div class="row-flex" style="gap:5px;flex-shrink:0;">
                <button class="btn btn-outline btn-sm" style="padding:5px 8px;" onclick="openEditTaskModal('${t.id}')" title="Editar tarea">✎</button>
                <button class="btn btn-outline btn-sm" style="padding:5px 8px;color:var(--red);" onclick="deleteTask('${t.id}')" title="Eliminar">✕</button>
              </div>
            </div>
          `;
        }).join("") : `<p style="font-size:13px;color:var(--text-muted);margin:0;">No hay tareas en esta vista.</p>`}
      </div>
    </div>
  `;
}

function openHoursEditModal(kind) {
  const isPrac = kind === "practicas";
  const curDone = isPrac ? (state.hours.practicasDone || 0) : (state.hours.servicioDone || 0);
  const curGoal = isPrac ? (state.hours.practicasGoal || 240) : (state.hours.servicioGoal || 480);

  document.getElementById("hoursEditModalBody").innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h2 style="margin:0;font-size:17px;color:var(--primary);">${isPrac ? "Prácticas Profesionales" : "Servicio Social"}</h2>
      <button class="btn btn-outline btn-sm" onclick="closeModal('hoursEditModal')">✕</button>
    </div>
    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Horas acumuladas</label>
    <input type="number" id="heDone" class="input-field" min="0" value="${curDone}">
    <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Meta de horas</label>
    <input type="number" id="heGoal" class="input-field" min="1" value="${curGoal}">
    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:8px;">
      <button class="btn btn-outline" onclick="closeModal('hoursEditModal')">Cancelar</button>
      <button class="btn btn-primary" onclick="saveHoursModal('${kind}', this)">Guardar horas</button>
    </div>
  `;
  openModal("hoursEditModal");
}

function saveHoursModal(kind, btn) {
  if (fxSaveBusy(btn)) return;
  const done = Math.max(0, parseInt(document.getElementById("heDone")?.value, 10) || 0);
  const goal = Math.max(1, parseInt(document.getElementById("heGoal")?.value, 10) || 240);
  if (kind === "practicas") {
    state.hours.practicasDone = done;
    state.hours.practicasGoal = goal;
  } else {
    state.hours.servicioDone = done;
    state.hours.servicioGoal = goal;
  }
  saveState();
  fxSaveButton(btn, () => { closeModal("hoursEditModal"); showToast("Horas actualizadas"); render(); });
}

function renderHoursRow(kind, title, done, goal, pct, greenTone) {
  const remaining = Math.max(0, goal - done);
  return `
    <div class="hours-row">
      <div class="hours-head">
        <span class="hours-title">${title}</span>
        <span class="hours-numbers"><strong class="fx-count" data-fx-count="hours-${kind}" data-fx-value="${done}" data-fx-dec="${Number.isInteger(done)?0:1}">${done}</strong> / ${goal} h</span>
      </div>
      <div class="hours-bar ${greenTone ? "green" : ""}" role="img" aria-label="${title}: ${done} de ${goal} horas, ${pct} por ciento">
        <div data-fx-bar="hours-${kind}" data-fx-width="${pct}" style="width:${pct}%;"></div>
      </div>
      <div class="hours-meta">
        <span>${pct}% completado</span>
        <span>${remaining > 0 ? `Te faltan ${remaining} h` : "Meta cumplida"}</span>
      </div>
      <div class="hours-controls">
        <input type="number" inputmode="decimal" min="0" step="0.5" class="input-field hours-input" id="hoursInput-${kind}" placeholder="Horas que te firmaron" aria-label="Horas que te firmaron en ${title}">
        <button type="button" class="hours-add" onclick="addSignedHoursFromInput('${kind}', this)">Sumar</button>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
        <span style="font-size:11px;color:var(--text-muted);">Se suma sola a tu acumulado</span>
        <button type="button" class="hours-edit" onclick="openHoursEditModal('${kind}')">Editar meta</button>
      </div>
    </div>`;
}

function addSignedHoursFromInput(kind, btn) {
  if (fxSaveBusy(btn)) return;
  const input = document.getElementById("hoursInput-" + kind);
  const value = parseFloat(input?.value);
  if (!value || value <= 0) { showToast("Escribe las horas que te firmaron"); fxMarkInvalid(input); return; }
  captureUndoSnapshot();
  const clean = Math.round(value * 10) / 10;
  if (kind === "practicas") {
    state.hours.practicasDone = Math.round(((state.hours.practicasDone || 0) + clean) * 10) / 10;
  } else {
    state.hours.servicioDone = Math.round(((state.hours.servicioDone || 0) + clean) * 10) / 10;
  }
  saveState();
  const total = kind === "practicas" ? state.hours.practicasDone : state.hours.servicioDone;
  fxSaveButton(btn, () => { showToast(`+${clean} h · Acumulado: ${total} h`, true); render(true); });
}

function renderProgressTab() {
  const appCreds = getApprovedCredits();
  const currCreds = getCurrentCredits();
  const planCreds = getPlannedCredits();
  const pct = Math.min(100, Math.round((appCreds / TOTAL_CREDITS_PLAN) * 100));
  const projectedCreds = appCreds + currCreds + planCreds;
  const projectedPct = Math.min(100, Math.round((projectedCreds / TOTAL_CREDITS_PLAN) * 100));
  const projectedLevel = projectedCreds >= 273 ? "Avanzado" : (projectedCreds >= 135 ? "Intermedio" : "Principiante");

  const obligApp = COURSES.filter(c => c.type === "Obligatoria" && state.approvedIds.includes(c.id)).reduce((a, b) => a + b.credits, 0);
  const optApp = COURSES.filter(c => c.type === "Optativa" && state.approvedIds.includes(c.id)).reduce((a, b) => a + b.credits, 0);
  const levelName = appCreds >= 273 ? "Avanzado" : (appCreds >= 135 ? "Intermedio" : "Principiante");
  const avg = getAverageGrade();
  const weightedAvg = getWeightedAverageGrade();
  const gradedCount = state.approvedIds.filter(id => Number(state.grades?.[id]) > 0).length;
  const gradEst = getEstimatedGraduationText();

  const pracDone = state.hours?.practicasDone || 0;
  const pracGoal = state.hours?.practicasGoal || 240;
  const pracPct = Math.min(100, Math.round((pracDone / pracGoal) * 100));

  const servDone = state.hours?.servicioDone || 0;
  const servGoal = state.hours?.servicioGoal || 480;
  const servPct = Math.min(100, Math.round((servDone / servGoal) * 100));

  const levels = ["Principiante", "Intermedio", "Avanzado"];
  const remainingCourses = COURSES.filter(c => !state.approvedIds.includes(c.id));
  const remainingCreds = remainingCourses.reduce((acc, c) => acc + c.credits, 0);

  const currWidthPct = Math.min(100 - pct, Math.round((currCreds / TOTAL_CREDITS_PLAN) * 100));
  const planWidthPct = Math.max(0, projectedPct - pct - currWidthPct);

  const period = state.semesterPeriod || {};
  const countdown = getSemesterCountdownInfo();

  return `
    <div class="tab-view-enter">
      <div class="card">
        <div class="section-title">
          <span>Avance y Proyección Curricular</span>
          <span class="badge b-app">Nivel ${levelName}</span>
        </div>

        <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
          <svg class="progress-ring" width="76" height="76" viewBox="0 0 76 76" role="img" aria-label="Avance ${pct} por ciento">
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#059669"></stop>
                <stop offset="100%" stop-color="#34d399"></stop>
              </linearGradient>
            </defs>
            <circle class="ring-track" cx="38" cy="38" r="32" fill="none" stroke-width="9"></circle>
            <circle class="ring-value" data-fx-ring="credits" data-fx-pct="${pct}" cx="38" cy="38" r="32" fill="none" stroke="url(#ringGrad)" stroke-width="9" stroke-linecap="round"
              stroke-dasharray="201.06" stroke-dashoffset="${(201.06 * (1 - pct / 100)).toFixed(2)}" transform="rotate(-90 38 38)"></circle>
            <text x="38" y="43" text-anchor="middle" font-size="17" font-weight="900" fill="var(--text)" class="fx-count" data-fx-count="creditsPct" data-fx-value="${pct}" data-fx-suffix="%">${pct}%</text>
          </svg>
          <div style="min-width:0;">
            ${(currCreds > 0 || planCreds > 0) ? `<div style="font-size:15px;font-weight:800;color:var(--primary);">→ ${projectedPct}% proyectado</div>` : ""}
            <div style="font-size:13px;font-weight:700;color:var(--text-muted);margin-top:2px;">
              <strong style="color:var(--text);" class="fx-count" data-fx-count="approvedCredits" data-fx-value="${appCreds}">${appCreds}</strong> / ${TOTAL_CREDITS_PLAN} créditos aprobados
            </div>
            <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">Te faltan ${Math.max(0, TOTAL_CREDITS_PLAN - appCreds)} créditos</div>
          </div>
        </div>

        <div class="pro-progress-wrap" role="img" aria-label="Aprobados ${appCreds}, cursando ${currCreds}, planeados ${planCreds} de ${TOTAL_CREDITS_PLAN} créditos">
          <div class="pro-progress">
            <div class="pro-seg-approved" data-fx-bar="pro-approved" data-fx-width="${pct}" style="width:${pct}%;" title="Aprobados: ${appCreds} cr."></div>
            ${currCreds > 0 ? `<div class="pro-seg-current" data-fx-bar="pro-current" data-fx-width="${currWidthPct}" style="width:${currWidthPct}%;" title="Cursando: +${currCreds} cr."></div>` : ""}
            ${planCreds > 0 ? `<div class="pro-seg-planned" data-fx-bar="pro-planned" data-fx-width="${planWidthPct}" style="width:${planWidthPct}%;" title="Planeados: +${planCreds} cr."></div>` : ""}
          </div>
          <span class="pro-tick" style="left:35.4%;"></span>
          <span class="pro-tick-label" style="left:35.4%;">Intermedio · 135</span>
          <span class="pro-tick" style="left:71.7%;"></span>
          <span class="pro-tick-label" style="left:71.7%;">Avanzado · 273</span>
        </div>

        <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;font-weight:700;color:var(--text-muted);margin-bottom:12px;">
          <span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:9px;height:9px;border-radius:50%;background:#10b981;"></span>Aprobados: ${appCreds} cr.</span>
          ${currCreds > 0 ? `<span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:9px;height:9px;border-radius:50%;background:#f59e0b;"></span>Cursando: +${currCreds} cr.</span>` : ""}
          ${planCreds > 0 ? `<span style="display:inline-flex;align-items:center;gap:5px;"><span style="width:9px;height:9px;border-radius:50%;background:#3b82f6;"></span>Planeados: +${planCreds} cr.</span>` : ""}
          ${(currCreds > 0 || planCreds > 0) ? `<span>· Subirías a <strong>${projectedLevel}</strong></span>` : ""}
        </div>

        <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;padding-top:10px;border-top:1px solid var(--border);">
          <div style="padding:8px 10px;border-radius:13px;background:var(--surface-2);">
            <div style="font-size:10.5px;font-weight:700;color:var(--text-muted);">Calificación Total</div>
            <div style="font-size:18px;font-weight:900;color:var(--primary);margin-top:2px;">${avg || "—"}</div>
            <div style="font-size:10px;color:var(--text-muted);">${weightedAvg ? `Pond: ${weightedAvg} (${gradedCount} mat.)` : "Sin notas aún"}</div>
          </div>
          <div style="padding:8px 10px;border-radius:13px;background:var(--surface-2);">
            <div style="font-size:10.5px;font-weight:700;color:var(--text-muted);">Oblig. / Optativas</div>
            <div style="font-size:15px;font-weight:800;margin-top:4px;">${obligApp}<span style="font-size:11px;color:var(--text-muted);">/${OBLIGATORY_CREDITS_PLAN}</span></div>
            <div style="font-size:10px;color:var(--text-muted);">Opt: ${optApp}/${OPTATIVE_CREDITS_PLAN} cr.</div>
          </div>
          <div style="padding:8px 10px;border-radius:13px;background:var(--surface-2);">
            <div style="font-size:10.5px;font-weight:700;color:var(--text-muted);">Egreso Estimado</div>
            <div style="font-size:12px;font-weight:800;margin-top:4px;line-height:1.25;">${escapeHtml(gradEst)}</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-title">
          <span>🗓 Duración del Semestre Actual</span>
          ${countdown ? `<span class="badge ${countdown.badgeClass}">${escapeHtml(countdown.shortText)}</span>` : ""}
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin:0 0 10px;">
          Configura las fechas de inicio y cierre de tu semestre para calcular los días restantes y tu proyección exacta de egreso.
        </p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <div>
            <label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:4px;">Inicio de clases</label>
            ${wheelPickButtonHtml("date", period.startDate || "", "openSemesterDateWheel('startDate')", "Inicio de clases")}
          </div>
          <div>
            <label style="font-size:11.5px;font-weight:700;display:block;margin-bottom:4px;">Fin de semestre</label>
            ${wheelPickButtonHtml("date", period.endDate || "", "openSemesterDateWheel('endDate')", "Fin de semestre")}
          </div>
        </div>
        ${countdown && period.startDate && period.endDate ? `
          <div style="margin-top:10px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:4px;">
              <span>Progreso del semestre</span>
              <span>${countdown.pct}%</span>
            </div>
            <div class="ov-bar-track" style="margin-top:0;"><div class="ov-bar-fill" data-fx-bar="semester" data-fx-width="${countdown.pct}" style="width:${countdown.pct}%;"></div></div>
          </div>
        ` : ""}
      </div>

      <div class="card">
        <div class="section-title"><span>Horas</span></div>
        ${renderHoursRow("servicio", "Servicio Social", servDone, servGoal, servPct, true)}
        ${renderHoursRow("practicas", "Prácticas Profesionales", pracDone, pracGoal, pracPct, false)}
      </div>

      <div class="card">
        <div class="section-title">
          <span>Materias Restantes para Terminar (${remainingCourses.length})</span>
          <span class="badge b-lock">${remainingCreds} créd. pendientes</span>
        </div>
        <p style="font-size:12px;color:var(--text-muted);margin:0 0 12px;">
          Listado informativo de tus materias faltantes. Toca cualquiera para consultar sus prerrequisitos y qué materias desbloquea.
        </p>

        ${remainingCourses.length ? levels.map(lvl => {
          const list = remainingCourses.filter(c => c.level === lvl);
          if (!list.length) return "";
          return `
            <div style="margin-bottom:12px;">
              <div style="font-size:11.5px;font-weight:800;color:var(--primary);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:6px;">
                Nivel ${lvl} (${list.length})
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                ${list.map(c => {
                  const isCurr = state.currentIds.includes(c.id);
                  const isPlan = state.plannedIds.includes(c.id);
                  const unlocked = isCourseUnlocked(c);
                  const tagHtml = isCurr
                    ? `<span class="badge b-curr">Cursando</span>`
                    : (isPlan
                      ? `<span class="badge b-plan">Planeada</span>`
                      : (unlocked
                        ? `<span class="badge b-avail">Disponible</span>`
                        : `<span class="badge b-lock">🔒 Bloqueada</span>`));
                  return `
                    <div onclick="openCourseDetail('${c.id}', true, true)" style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:9px 11px;border-radius:13px;background:var(--surface-2);border:1px solid var(--border);cursor:pointer;">
                      <div style="min-width:0;">
                        <div style="font-size:13px;font-weight:800;color:var(--text);">${escapeHtml(c.name)}</div>
                        <div style="font-size:11px;color:var(--text-muted);margin-top:1px;">${escapeHtml(c.code)} • ${escapeHtml(c.type)} • ${c.credits} créd.</div>
                      </div>
                      <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                        ${tagHtml}
                        <span style="font-size:12px;font-weight:800;color:var(--text-muted);">›</span>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("") : `<p style="font-size:13px;color:var(--green);font-weight:700;margin:0;">🎉 ¡Ya completaste todas las materias de tu plan curricular!</p>`}
      </div>

      <div class="card no-print">
        <div class="section-title"><span>Reporte de Avance</span></div>
        <button class="btn btn-primary" style="width:100%;" onclick="window.print()">🖨 Imprimir / Guardar PDF de Avance</button>
      </div>
    </div>
  `;
}

function setThemeColor(themeId) {
  if (!state.settings) state.settings = defaultState().settings;
  state.settings.theme = themeId;
  applyAppearance();
  saveState();
  render();
}

function toggleDarkMode() {
  if (!state.settings) state.settings = defaultState().settings;
  state.settings.darkMode = !state.settings.darkMode;
  fxSwitchArrive = "dark";
  applyAppearance();
  saveState();
  render();
}

function resetAllProgressData() {
  captureUndoSnapshot();
  const keepSettings = state.settings;
  state = defaultState();
  state.settings = keepSettings;
  try {
    localStorage.setItem(PENDING_EMPTY_RESET_KEY, "1");
  } catch (e) {}
  rebuildCoursesCatalog();
  saveState();
  render();
  showToast("Progreso reiniciado", true);
}

function renderSettingsTab() {
  const s = state.settings || defaultState().settings;
  const notifStatus = ("Notification" in window) ? Notification.permission : "unsupported";
  const leadOptions = [
    { val: 15, label: "15 min antes" },
    { val: 30, label: "30 min antes" },
    { val: 60, label: "1 hora antes" },
    { val: 180, label: "3 horas antes" },
    { val: 720, label: "12 horas antes" },
    { val: 1440, label: "1 día antes" }
  ];
  const themes = [
    { id: "default", name: "Morado UACJ", color: "#6b21a8" },
    { id: "gold", name: "Amarillo Solar", color: "#d97706" },
    { id: "teal", name: "Verde Esmeralda", color: "#0f766e" },
    { id: "ocean", name: "Azul Océano", color: "#1d4ed8" },
    { id: "rose", name: "Carmesí", color: "#be123c" },
    { id: "pink", name: "Rosa", color: "#db2777" },
    { id: "orange", name: "Naranja", color: "#ea580c" },
    { id: "menta", name: "Menta", color: "#059669" },
    { id: "coral", name: "Coral", color: "#fb7185" },
    { id: "lavanda", name: "Lavanda", color: "#7c3aed" },
    { id: "cielo", name: "Cielo", color: "#0284c7" },
    { id: "durazno", name: "Durazno", color: "#f59e0b" },
    { id: "lima", name: "Lima", color: "#65a30d" },
    { id: "fucsia", name: "Fucsia", color: "#c026d3" },
    { id: "indigo", name: "Índigo", color: "#4f46e5" }
  ];

  return `
    <div class="tab-view-enter">
      <div class="card">
        <div class="section-title">
          <span>Ajustes y Respaldos</span>
          <button class="btn btn-outline btn-sm" onclick="switchTab('map')">← Volver</button>
        </div>
        <p style="font-size:12.5px;color:var(--text-muted);margin:0;">Personaliza la apariencia, las notificaciones y sincroniza tu progreso entre dispositivos.</p>
      </div>

      <div class="card cloud-sync-card">
        <div class="section-title"><span>Sincronización en la nube</span></div>
        <p class="cloud-sync-identity" id="cloudSyncIdentity">${cloudSyncUser
          ? `Sesión iniciada como ${escapeHtml(cloudSyncUser.email || cloudSyncUser.displayName || "Cuenta Google")}`
          : "Sin sesión iniciada"}</p>
        <p class="cloud-sync-status" id="cloudSyncStatus" role="status" aria-live="polite">${escapeHtml(cloudSyncStatus)}</p>
        <div class="cloud-sync-actions">
          <button type="button" class="btn ${cloudSyncUser ? "btn-outline" : "btn-primary"} btn-sm"
            onclick="${cloudSyncUser ? "signOutFromCloud()" : "signInToCloud()"}">
            ${cloudSyncUser ? "Cerrar sesión" : "Iniciar sesión con Google"}
          </button>
          <button type="button" class="btn btn-outline btn-sm" onclick="syncCloudNow()" ${cloudSyncUser ? "" : "disabled"}>
            Sincronizar ahora
          </button>
        </div>
      </div>

      <div class="split-layout">
        <div class="card">
          <div class="section-title"><span>Tu perfil</span></div>
          <label style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Nombre</label>
          <input type="text" id="profileNameInput" class="input-field" autocomplete="name" placeholder="Tu nombre" value="${escapeHtml(state.studentInfo?.name || "")}">
          <label style="font-size:12px;font-weight:700;display:block;margin:10px 0 4px;">Matrícula</label>
          <input type="text" id="profileMatriculaInput" class="input-field" inputmode="numeric" autocomplete="off" placeholder="Ej. 254389" value="${escapeHtml(state.studentInfo?.matricula || "")}">
          <label style="font-size:12px;font-weight:700;display:block;margin:10px 0 4px;">Correo</label>
          <input type="email" id="profileEmailInput" class="input-field" autocomplete="email" placeholder="tu.correo@uacj.mx" value="${escapeHtml(state.studentInfo?.email || "")}">
          <div style="display:flex;justify-content:flex-end;margin-top:12px;">
            <button type="button" class="btn btn-primary btn-sm" onclick="saveStudentProfile(this)">Guardar perfil</button>
          </div>
        </div>

        <div class="card">
          <div class="section-title"><span>Apariencia y Tema</span></div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:12px;">
            <div>
              <strong style="font-size:13.5px;">Modo Oscuro OLED</strong>
              <div style="font-size:12px;color:var(--text-muted);">Alto contraste para pantallas OLED</div>
            </div>
            <label class="fx-switch" data-fx-switch="dark" aria-label="Modo Oscuro OLED">
              <input type="checkbox" ${s.darkMode ? 'checked' : ''} onchange="toggleDarkMode()">
              <span class="fx-switch-track" aria-hidden="true"><span class="fx-switch-thumb"></span></span>
            </label>
          </div>

          <div style="font-size:12.5px;font-weight:800;margin-bottom:6px;">Color principal</div>
          <div class="swatch-grid">
            ${themes.map(th => `
              <button type="button" class="swatch-btn ${(s.theme || 'default') === th.id ? 'active' : ''}" onclick="setThemeColor('${th.id}')">
                <span class="swatch-dot" style="background:${th.color};"></span>
                <span>${th.name}</span>
              </button>
            `).join("")}
          </div>

          <div style="margin-top:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <span style="font-size:12.5px;font-weight:800;">O ajusta tu propio color</span>
              <span id="customHueLabel" style="font-size:11.5px;font-weight:700;color:var(--text-muted);">${s.theme === 'custom' ? 'Tu color · ' + Math.round(s.customHue || 270) + '°' : 'Desliza y se aplica al momento'}</span>
            </div>
            <input type="range" min="0" max="360" step="1" class="hue-slider" value="${s.customHue ?? 270}" oninput="setCustomHue(this.value)" aria-label="Ajustar color principal">
            <div class="color-preview" style="margin-top:10px;"></div>
          </div>

          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
            <div class="section-title"><span>Notificaciones de Tareas y Clases</span></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
              <select style="flex:1;min-width:145px;margin-bottom:0;font-size:12.5px;padding:8px 10px;" onchange="updateNotifyLead(this.value)">
                ${leadOptions.map(o => `<option value="${o.val}" ${(s.notifyBeforeMin || 60) === o.val ? "selected" : ""}>Tareas: ${o.label}</option>`).join("")}
              </select>
              ${notifStatus !== "granted"
                ? `<button class="btn btn-primary btn-sm" style="white-space:nowrap;" onclick="requestNotificationsPermission()">Activar notificaciones</button>`
                : `<button class="btn btn-outline btn-sm" style="white-space:nowrap;" onclick="sendTestTaskNotification()">Probar aviso</button>`
              }
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:700;cursor:pointer;">
              <span class="fx-switch"><input type="checkbox" ${s.notifyNextClass !== false ? "checked" : ""} onchange="toggleNextClassNotify(this.checked)" aria-label="Avisarme 15 min antes de mi siguiente clase"><span class="fx-switch-track" aria-hidden="true"><span class="fx-switch-thumb"></span></span></span>
              <span>Avisarme 15 min antes de mi siguiente clase (con salón y hora)</span>
            </label>
          </div>
        </div>

        <div class="card">
          <div class="section-title"><span>Respaldo y Transferencia</span></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;">
            <button class="btn btn-primary btn-sm" onclick="exportProgressJSON()">⬇ Exportar .JSON</button>
            <button class="btn btn-outline btn-sm" onclick="document.getElementById('importJsonInput').click()">⬆ Importar .JSON</button>
            <input type="file" id="importJsonInput" accept=".json,application/json" style="display:none;" onchange="importProgressJSON(this)">
          </div>

          <div style="font-size:12.5px;font-weight:800;margin-bottom:5px;">Código rápido de transferencia</div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:6px;margin-bottom:8px;">
            <input type="text" readonly class="input-field" style="margin-bottom:0;font-size:11px;font-family:monospace;" value="${escapeHtml(encodeStateTransferCode())}">
            <button class="btn btn-outline btn-sm" onclick="copyTextValue(encodeStateTransferCode(), 'Código copiado')">Copiar</button>
          </div>
          <div style="display:grid;grid-template-columns:1fr auto;gap:6px;">
            <input type="text" id="pasteTransferCodeInput" class="input-field" style="margin-bottom:0;font-size:12px;" placeholder="Pega aquí código U1:... de otro equipo">
            <button class="btn btn-green btn-sm" onclick="importFromTransferCodeInput()">Cargar</button>
          </div>

          <div style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:12px;color:var(--text-muted);">Reiniciar avance curricular</span>
            <button class="btn btn-red btn-sm" onclick="resetAllProgressData()">Reiniciar todo</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function encodeStateTransferCode() {
  try {
    const idToIdx = {};
    BASE_COURSES.forEach((c, i) => { idToIdx[c.id] = i; });
    const packId = (id) => (idToIdx[id] !== undefined ? idToIdx[id] : id);
    const packDay = (d) => {
      const idx = DAYS.indexOf(d);
      return idx >= 0 ? idx : d;
    };
    const grades = {};
    Object.entries(state.grades || {}).forEach(([k, v]) => {
      if (v !== null && v !== undefined && v !== "") grades[packId(k)] = v;
    });
    const ov = {};
    Object.entries(state.courseOverrides || {}).forEach(([k, v]) => {
      if (v && typeof v === "object") ov[packId(k)] = v;
    });
    const cg = {};
    Object.entries(state.candidateGroups || {}).forEach(([k, list]) => {
      if (Array.isArray(list) && list.length) {
        cg[packId(k)] = list.map(g => [
          g.id,
          g.modality || "presencial",
          g.teacher || "",
          g.room || "",
          (g.slots || []).map(sl => [packDay(sl.day), sl.start, sl.end])
        ]);
      }
    });
    const sp = state.semesterPeriod || {};
    const compact = {
      v: 1,
      a: (state.approvedIds || []).map(packId),
      c: (state.currentIds || []).map(packId),
      p: (state.plannedIds || []).map(packId),
      f: (state.failedIds || []).map(packId),
      g: grades,
      ov,
      cc: Array.isArray(state.customCourses) ? state.customCourses : [],
      cg,
      sp: [sp.label || "", sp.startDate || "", sp.endDate || ""],
      cs: (state.currentSchedule || []).map(item => [
        packId(item.courseId),
        item.modality || "presencial",
        item.teacher || "",
        item.room || "",
        (item.slots || []).map(sl => [packDay(sl.day), sl.start, sl.end])
      ]),
      t: (state.tasks || []).map(t => [
        t.title || "",
        t.courseId ? packId(t.courseId) : "",
        t.due || "",
        t.done ? 1 : 0,
        t.priority || "media",
        t.notes || "",
        t.remind !== false ? 1 : 0
      ]),
      h: [
        state.hours?.practicasDone || 0,
        state.hours?.practicasGoal || 240,
        state.hours?.servicioDone || 0,
        state.hours?.servicioGoal || 480
      ],
      si: state.studentInfo || {},
      st: state.settings || {},
      so: (state.scheduleOptions || []).map(o => {
        const sel = {};
        Object.entries(o.selections || {}).forEach(([cid, gid]) => { sel[packId(cid)] = gid; });
        return [o.id, o.name || "", sel];
      }),
      ao: state.activeOptionId || ""
    };
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(compact))))
      .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    return "U1:" + b64;
  } catch (e) {
    return "";
  }
}

function importFromTransferCodeInput() {
  const raw = document.getElementById("pasteTransferCodeInput")?.value || "";
  const decoded = decodeSyncPayload(raw);
  if (!decoded) {
    showToast("Código inválido o incompleto");
    return;
  }
  captureUndoSnapshot();
  state = decoded;
  rebuildCoursesCatalog();
  saveState();
  applyAppearance();
  render();
  showToast("Progreso importado correctamente", true);
}

function exportProgressJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `respaldo-psicologia-uacj-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("Respaldo .JSON descargado");
}

function importProgressJSON(input) {
  const file = input?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = normalizeDecodedState(JSON.parse(String(reader.result || "")));
      if (!parsed) { showToast("Archivo JSON no válido"); return; }
      captureUndoSnapshot();
      state = parsed;
      rebuildCoursesCatalog();
      saveState();
      applyAppearance();
      render();
      showToast("Respaldo restaurado", true);
    } catch (e) {
      showToast("No se pudo leer el archivo");
    }
  };
  reader.readAsText(file);
}

function copyTextValue(text, msg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => showToast(msg));
  } else {
    showToast(msg);
  }
}

function openDrawer() {
  document.getElementById("drawerBackdrop")?.classList.add("open");
  const panel = document.getElementById("drawerPanel");
  if (!panel) return;
  panel.classList.add("open");
  if (!fxReduced()) fxSpringEl(panel, "drawer", { from: 1, to: 0, preset: "gentle",
    epsilon: 0.002, velocityEpsilon: 0.02,
    onUpdate: x => { panel.style.transform = `translate3d(${(x * 105).toFixed(2)}%,0,0)`; },
    onDone: () => { panel.style.transform = ""; } });
}

function closeDrawer() {
  document.getElementById("drawerBackdrop")?.classList.remove("open");
  const panel = document.getElementById("drawerPanel");
  if (panel) { fxSpringCancel(panel, "drawer"); panel.style.transform = ""; panel.classList.remove("open"); }
}

function updateNotifyLead(val) {
  if (!state.settings) state.settings = defaultState().settings;
  state.settings.notifyBeforeMin = parseInt(val, 10) || 60;
  saveState();
  showToast("Tiempo de aviso actualizado");
}

function toggleNextClassNotify(checked) {
  if (!state.settings) state.settings = defaultState().settings;
  state.settings.notifyNextClass = !!checked;
  saveState();
  showToast(checked ? "Recordatorio de siguiente clase activado" : "Recordatorio de clases desactivado");
}

function requestNotificationsPermission() {
  if (!("Notification" in window)) {
    showToast("Este navegador no soporta notificaciones");
    return;
  }
  Notification.requestPermission().then(perm => {
    render();
    if (perm === "granted") {
      showToast("¡Notificaciones activadas!");
      sendTestTaskNotification();
    } else {
      showToast("Permiso de notificaciones denegado");
    }
  });
}

function sendTestTaskNotification() {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Psicología UACJ", {
      body: "Las alertas de tareas y de tu siguiente clase están activas."
    });
  } else {
    showToast("Activa primero el permiso del navegador");
  }
}

function checkDueTasksAndClassesNotifications() {
  const now = new Date();
  const leadMs = ((state.settings?.notifyBeforeMin) || 60) * 60 * 1000;
  let changed = false;

  (state.tasks || []).forEach(t => {
    if (t.done || !t.remind || !t.due || t.notified) return;
    const dueTime = new Date(t.due).getTime();
    if (isNaN(dueTime)) return;
    const diff = dueTime - now.getTime();
    if (diff > 0 && diff <= leadMs) {
      t.notified = true;
      changed = true;
      const cName = getCourse(t.courseId)?.name || "Psicología UACJ";
      const msg = `Entrega próxima: ${t.title} (${cName})`;
      showToast("🔔 " + msg);
      if ("Notification" in window && Notification.permission === "granted") {
        try { new Notification("Recordatorio de Tarea — UACJ", { body: msg }); } catch (e) {}
      }
    }
  });

  if (state.settings?.notifyNextClass !== false) {
    const jsDay = now.getDay();
    const todayName = jsDay >= 1 && jsDay <= 6 ? DAYS[jsDay - 1] : null;
    const nowMin = now.getHours() * 60 + now.getMinutes();
    const dateKey = now.toISOString().slice(0, 10);

    if (todayName) {
      (state.currentSchedule || []).forEach(item => {
        if (item.modality === "virtual") return;
        const c = getCourse(item.courseId);
        if (!c) return;
        (item.slots || []).forEach(sl => {
          if (sl.day !== todayName) return;
          const startMin = timeToMin(sl.start);
          const diffMin = startMin - nowMin;
          const key = `${dateKey}-${c.id}-${sl.start}`;
          if (diffMin > 0 && diffMin <= 15 && !notifiedClassKeys.has(key)) {
            notifiedClassKeys.add(key);
            const where = item.modality === "teams" ? "Teams" : (item.room ? `Salón ${item.room}` : "Presencial");
            const body = `En ${diffMin} min: ${c.name} (${format12h(sl.start)} · ${where})`;
            showToast("🏫 " + body);
            if ("Notification" in window && Notification.permission === "granted") {
              try { new Notification("Siguiente clase — Psicología UACJ", { body }); } catch (e) {}
            }
          }
        });
      });
    }
  }

  if (changed) saveState();
}

function setupStaticPWA() {
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });
}

function triggerInstallApp() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    deferredInstallPrompt = null;
  } else {
    showToast("En tu navegador abre el menú (⋮ o Compartir) y elige 'Agregar a pantalla de inicio'");
  }
}

function updateHeaderAndNavBadges() {
  const appCreds = getApprovedCredits();
  const pct = Math.min(100, Math.round((appCreds / TOTAL_CREDITS_PLAN) * 100));
  const hdr = document.getElementById("hdrProgressSummary");
  if (hdr) hdr.textContent = `${appCreds}/${TOTAL_CREDITS_PLAN} · ${pct}%`;

  const drawerPct = document.getElementById("drawerMenuProgressPct");
  if (drawerPct) drawerPct.textContent = `${pct}%`;

  const pendingTasks = state.tasks.filter(t => !t.done).length;
  ["dnavTaskCount", "navTaskCount", "drawerPendingBadge"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    if (pendingTasks > 0) {
      el.style.display = "inline-flex";
      el.textContent = pendingTasks;
    } else {
      el.style.display = "none";
    }
  });
}

function render(preserveScroll = false) {
  const prevScroll = preserveScroll ? window.scrollY : 0;
  const prevMapOuter = document.getElementById("hmapOuter");
  const prevMapScroll = prevMapOuter ? { left: prevMapOuter.scrollLeft, top: prevMapOuter.scrollTop } : null;
  const mainEl = document.getElementById("appMain");
  if (!mainEl) return;
  mainEl.classList.toggle("no-enter-animations", !!preserveScroll);

  if (currentTab === "today") mainEl.innerHTML = renderTodayTab();
  else if (currentTab === "map") mainEl.innerHTML = renderMapTab();
  else if (currentTab === "planner") mainEl.innerHTML = renderPlannerTab();
  else if (currentTab === "current") mainEl.innerHTML = renderCurrentTab();
  else if (currentTab === "tasks") mainEl.innerHTML = renderTasksTab();
  else if (currentTab === "progress") mainEl.innerHTML = renderProgressTab();
  else if (currentTab === "settings") mainEl.innerHTML = renderSettingsTab();
  else mainEl.innerHTML = renderMapTab();

  if (preserveScroll) {
    const entered = mainEl.querySelector(".tab-view-enter");
    if (entered) entered.classList.remove("tab-view-enter");
    const mapOuter = document.getElementById("hmapOuter");
    if (mapOuter && prevMapScroll) { mapOuter.scrollLeft = prevMapScroll.left; mapOuter.scrollTop = prevMapScroll.top; }
  }
  updateHeaderAndNavBadges();
  updateLiquidDockIndicator(currentTab);
  fxAfterRender();

  if (currentTab === "map" && mapOrientation === "horizontal") {
    requestAnimationFrame(drawHorizontalMapArrows);
  }
  if (preserveScroll) {
    window.scrollTo(0, prevScroll);
  }
}

window.addEventListener("resize", () => {
  if (currentTab === "map" && mapOrientation === "horizontal" && selectedMatrixCourseId) {
    drawHorizontalMapArrows();
  }
});

/* Sin pointermove global: fijar --mx/--my repintaba el degradado de la
   tarjeta en cada movimiento del dedo, también haciendo scroll. */

applyAppearance();
setupStaticPWA();
restoreFromIndexedDBIfNeeded();
render();
initializeCloudSync();
setTimeout(maybeStudentInfoPrompt, 900);
setTimeout(checkDueTasksAndClassesNotifications, 1500);
setInterval(checkDueTasksAndClassesNotifications, 30000);
