/* ===========================================================
   FITFORGE — UI / WIZARD
   =========================================================== */

const STEPS = [
  {
    key: "name",
    title: "What should we call you?",
    subtitle: "Just for your plan header.",
    type: "text",
    placeholder: "e.g. Arjun"
  },
  {
    key: "style",
    title: "What are you training?",
    subtitle: "Pick one or both — the plan blends them.",
    type: "multi",
    options: [
      { value: "bodybuilding", label: "Bodybuilding", hint: "Weights, machines, cables" },
      { value: "calisthenics", label: "Calisthenics", hint: "Bodyweight, bars, rings" }
    ]
  },
  {
    key: "level",
    title: "Your experience level?",
    subtitle: "Be honest — this decides exercise difficulty.",
    type: "single",
    options: [
      { value: "beginner", label: "Beginner", hint: "New or < 6 months consistent training" },
      { value: "intermediate", label: "Intermediate", hint: "6 months – 2 years consistent training" },
      { value: "advanced", label: "Advanced", hint: "2+ years, comfortable with complex movements" }
    ]
  },
  {
    key: "goal",
    title: "Primary goal?",
    subtitle: "This sets your rep ranges.",
    type: "single",
    options: [
      { value: "hypertrophy", label: "Build Muscle", hint: "Moderate reps, more volume" },
      { value: "strength", label: "Build Strength", hint: "Lower reps, heavier loads" },
      { value: "endurance", label: "Muscular Endurance", hint: "Higher reps, less rest" }
    ]
  },
  {
    key: "days",
    title: "How many days a week?",
    subtitle: "Pick what you can actually stick to.",
    type: "single",
    options: [
      { value: 3, label: "3 days", hint: "Full body split" },
      { value: 4, label: "4 days", hint: "Upper / Lower split" },
      { value: 5, label: "5 days", hint: "Push / Pull / Legs+" },
      { value: 6, label: "6 days", hint: "Push / Pull / Legs x2" }
    ]
  },
  {
    key: "equipment",
    title: "What equipment do you have access to?",
    subtitle: "Select all that apply — bodyweight-only is fine.",
    type: "multi",
    options: [
      { value: "none", label: "Bodyweight only" },
      { value: "dumbbell", label: "Dumbbells" },
      { value: "barbell", label: "Barbell" },
      { value: "bench", label: "Bench" },
      { value: "pull-up bar", label: "Pull-up bar" },
      { value: "dip bar", label: "Dip bar" },
      { value: "cable", label: "Cable machine" },
      { value: "machine", label: "Gym machines" },
      { value: "resistance band", label: "Resistance band" },
      { value: "ab wheel", label: "Ab wheel" }
    ]
  },
  {
    key: "injuries",
    title: "Any injuries or areas to protect?",
    subtitle: "The plan will avoid exercises that stress these. Skip if none.",
    type: "multi",
    options: [
      { value: "knee", label: "Knee" },
      { value: "shoulder", label: "Shoulder" },
      { value: "lower_back", label: "Lower back" },
      { value: "wrist", label: "Wrist" },
      { value: "elbow", label: "Elbow" }
    ]
  }
];

let currentStep = 0;
const app = document.getElementById("app");

function initProfile() {
  state.profile.equipment = ["none"];
  state.profile.style = [];
  state.profile.injuries = [];
}
initProfile();

function renderProgress() {
  const dots = STEPS.map((_, i) =>
    `<span class="dot ${i === currentStep ? "active" : ""} ${i < currentStep ? "done" : ""}"></span>`
  ).join("");
  return `<div class="progress">${dots}</div>`;
}

function renderStep() {
  const step = STEPS[currentStep];
  let bodyHtml = "";

  if (step.type === "text") {
    bodyHtml = `<input type="text" id="field-input" class="text-input" placeholder="${step.placeholder}" value="${state.profile[step.key] || ""}" autofocus />`;
  } else {
    const current = state.profile[step.key];
    bodyHtml = `<div class="option-grid">` + step.options.map(opt => {
      const isMulti = step.type === "multi";
      const selected = isMulti
        ? (current || []).includes(opt.value)
        : current === opt.value;
      return `
        <button class="option-card ${selected ? "selected" : ""}" data-value="${opt.value}" data-type="${step.type}">
          <span class="option-label">${opt.label}</span>
          ${opt.hint ? `<span class="option-hint">${opt.hint}</span>` : ""}
        </button>`;
    }).join("") + `</div>`;
  }

  app.innerHTML = `
    <div class="wizard">
      ${renderProgress()}
      <div class="step-num">STEP ${currentStep + 1} / ${STEPS.length}</div>
      <h1 class="step-title">${step.title}</h1>
      <p class="step-subtitle">${step.subtitle}</p>
      ${bodyHtml}
      <div class="nav-row">
        ${currentStep > 0 ? `<button id="back-btn" class="btn-ghost">Back</button>` : "<span></span>"}
        <button id="next-btn" class="btn-primary">${currentStep === STEPS.length - 1 ? "Generate My Plan" : "Next"}</button>
      </div>
    </div>
  `;

  attachStepEvents(step);
}

function attachStepEvents(step) {
  if (step.type === "text") {
    document.getElementById("field-input").addEventListener("input", e => {
      state.profile[step.key] = e.target.value;
    });
  } else {
    document.querySelectorAll(".option-card").forEach(card => {
      card.addEventListener("click", () => {
        const val = card.dataset.type === "single" ? card.dataset.value : card.dataset.value;
        if (step.type === "single") {
          const parsed = isNaN(val) ? val : Number(val);
          state.profile[step.key] = parsed;
        } else {
          let arr = state.profile[step.key] || [];
          const v = isNaN(val) ? val : val;
          if (step.key === "equipment" && v === "none") {
            arr = arr.includes("none") ? [] : ["none"];
          } else {
            arr = arr.filter(x => x !== "none");
            if (arr.includes(v)) arr = arr.filter(x => x !== v);
            else arr.push(v);
          }
          state.profile[step.key] = arr;
        }
        renderStep();
      });
    });
  }

  document.getElementById("next-btn").addEventListener("click", () => {
    if (!validateStep(step)) return;
    if (currentStep === STEPS.length - 1) {
      showResults();
    } else {
      currentStep++;
      renderStep();
    }
  });

  const back = document.getElementById("back-btn");
  if (back) back.addEventListener("click", () => { currentStep--; renderStep(); });
}

function validateStep(step) {
  if (step.key === "name") return true; // optional
  if (step.key === "style" && (!state.profile.style || state.profile.style.length === 0)) {
    flashError("Pick at least one training style.");
    return false;
  }
  return true;
}

function flashError(msg) {
  const existing = document.querySelector(".error-msg");
  if (existing) existing.remove();
  const el = document.createElement("div");
  el.className = "error-msg";
  el.textContent = msg;
  document.querySelector(".wizard").appendChild(el);
}

function showResults() {
  app.innerHTML = `
    <div class="loading-screen">
      <div class="plate-loader"><div class="bar"></div><div class="plate p1"></div><div class="plate p2"></div></div>
      <p>Loading your plan${state.profile.name ? ", " + state.profile.name : ""}...</p>
    </div>`;
  setTimeout(() => {
    const plan = generatePlan(state.profile);
    renderResults(plan);
  }, 700);
}

function renderResults(plan) {
  const dayTabs = plan.days.map((d, i) =>
    `<button class="tab ${i === 0 ? "active" : ""}" data-day="${i}">${d.title.split("—")[0].trim()}</button>`
  ).join("");

  const dayPanels = plan.days.map((d, i) => `
    <div class="day-panel ${i === 0 ? "active" : ""}" data-day="${i}">
      <h3 class="day-heading">${d.title}</h3>

      <div class="block warmup-block">
        <div class="block-label">Warm-up (5–8 min)</div>
        <ul class="ex-list">
          ${d.warmup.map(w => `<li><span class="ex-name">${w.name}</span><span class="ex-meta">${w.duration}</span></li>`).join("")}
        </ul>
      </div>

      <div class="block">
        <div class="block-label">Workout</div>
        <div class="ex-cards">
          ${d.exercises.map(ex => `
            <div class="ex-card">
              <div class="ex-card-top">
                <span class="ex-card-name">${ex.name}</span>
                <span class="tag">${ex.style.includes("calisthenics") && !ex.style.includes("bodybuilding") ? "Calisthenics" : ex.style.includes("bodybuilding") && !ex.style.includes("calisthenics") ? "Bodybuilding" : "Both"}</span>
              </div>
              <div class="ex-card-stats">
                <div><span class="num">${ex.sets}</span><span class="lbl">sets</span></div>
                <div><span class="num">${ex.reps}</span><span class="lbl">reps</span></div>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="block stretch-block">
        <div class="block-label">Cool-down Stretch</div>
        <ul class="ex-list">
          ${d.stretch.map(s => `<li><span class="ex-name">${s.name}</span><span class="ex-meta">${s.duration}</span></li>`).join("")}
        </ul>
      </div>
    </div>
  `).join("");

  app.innerHTML = `
    <div class="results">
      <div class="results-header">
        <div class="eyebrow">YOUR PLAN${plan.profile.name ? " — " + plan.profile.name.toUpperCase() : ""}</div>
        <h1>${plan.profile.days}-Day ${plan.profile.style.map(s => s[0].toUpperCase() + s.slice(1)).join(" + ")} Split</h1>
        <div class="chip-row">
          <span class="chip">${plan.profile.level}</span>
          <span class="chip">${plan.profile.goal}</span>
          ${plan.profile.injuries.length ? `<span class="chip warn">avoiding: ${plan.profile.injuries.join(", ")}</span>` : ""}
        </div>
      </div>
      <div class="tabs">${dayTabs}</div>
      <div class="panels">${dayPanels}</div>
      <button id="restart-btn" class="btn-ghost restart">Start Over</button>
    </div>
  `;

  document.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".day-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.querySelector(`.day-panel[data-day="${tab.dataset.day}"]`).classList.add("active");
    });
  });

  document.getElementById("restart-btn").addEventListener("click", () => {
    currentStep = 0;
    initProfile();
    state.profile.name = "";
    state.profile.level = "beginner";
    state.profile.goal = "hypertrophy";
    state.profile.days = 3;
    renderStep();
  });
}

renderStep();
