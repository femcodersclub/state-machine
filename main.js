// ═══════════════════════════════════════════════════════
//  STATE MACHINE
//  Demuestra: closures, scope, this, bind/call/apply
// ═══════════════════════════════════════════════════════

const ProfileStateMachine = (function() {

  // ── Estado privado (scope del IIFE) ──────────────────
  const STATES = ['STEP_1','STEP_2','STEP_3','STEP_4','COMPLETED'];
  const TRANSITIONS = {
    STEP_1: 'STEP_2',
    STEP_2: 'STEP_3',
    STEP_3: 'STEP_4',
    STEP_4: 'COMPLETED'
  };

  // ── Closure: los datos "viven" aquí ─────────────────
  let _state   = 'STEP_1';
  let _history = ['STEP_1'];
  let _data    = {};

  // ── Máquina pública ──────────────────────────────────
  const machine = {

    get current() { return _state; },
    get history()  { return [..._history]; },
    get data()     { return { ..._data }; },

    // this.canTransition() — valida la transición
    canTransition(to) {
      return TRANSITIONS[_state] === to;
    },

    // this.next() — avanza si la transición es válida
    next() {
      const nextState = TRANSITIONS[_state];
      if (!nextState) return false;
      _history.push(nextState);
      _state = nextState;
      return true;
    },

    // this.back() — retrocede en el historial
    back() {
      if (_history.length <= 1) return false;
      _history.pop();
      _state = _history[_history.length - 1];
      return true;
    },

    // this.save(data) — persiste datos del paso actual
    save(stepData) {
      Object.assign(_data, stepData);
    },

    // Método vinculado con bind para evitar perder contexto
    reset: null // se asigna más abajo con bind
  };

  function _reset() {
    _state   = 'STEP_1';
    _history = ['STEP_1'];
    _data    = {};
  }

  // bind — garantiza que 'this' dentro de reset sea siempre machine
  machine.reset = _reset.bind(machine);

  return machine;

})();

// ═══════════════════════════════════════════════════════
//  UI CONTROLLER
// ═══════════════════════════════════════════════════════

const UI = {

  stepLabels: ['Datos Básicos','Stack Tech','Preferencias','Resumen'],
  conceptNotes: [
    'El <strong>scope</strong> léxico encierra los datos de este paso: solo este panel puede leer y escribir sus variables.',
    'El <strong>closure</strong> recuerda las tecnologías seleccionadas aunque navegues atrás y vuelvas. El estado vive en la función externa.',
    '<strong>this</strong> permite que la máquina se referencie a sí misma al validar transiciones. Sin <code>this</code>, cada método no sabría a qué máquina pertenece.',
    '<strong>bind</strong> fija el contexto del handler de confirmación. Sin él, <code>this</code> dentro del callback sería <em>undefined</em> o el elemento DOM.'
  ],

  init() {
    this.buildProgress();
    this.bindChips();
    this.bindToggles();
    this.bindRanges();
    document.getElementById('btn-next').addEventListener('click', this.handleNext.bind(this));
    document.getElementById('btn-back').addEventListener('click', this.handleBack.bind(this));
    this.render();
  },

  buildProgress() {
    const row    = document.getElementById('stepsRow');
    const labels = document.getElementById('stepsLabels');
    this.stepLabels.forEach((lbl, i) => {
      const bubble = document.createElement('div');
      bubble.className = 'step-bubble';
      bubble.id = `bubble-${i+1}`;
      bubble.textContent = i + 1;
      row.appendChild(bubble);
      if (i < 3) {
        const line = document.createElement('div');
        line.className = 'step-line';
        line.id = `line-${i+1}`;
        row.appendChild(line);
      }
      const wrap = document.createElement('div');
      wrap.className = 'step-label-wrap';
      wrap.id = `labelwrap-${i+1}`;
      const span = document.createElement('span');
      span.className = 'step-label';
      span.textContent = lbl;
      wrap.appendChild(span);
      labels.appendChild(wrap);
    });
  },

  currentStep() {
    return parseInt(ProfileStateMachine.current.replace('STEP_','')) || 4;
  },

  handleNext() {
    const step = this.currentStep();
    // Guardar datos del paso actual (closure)
    ProfileStateMachine.save(this.collectStep(step));

    if (step === 4) {
      // bind en acción: confirm está vinculado a la máquina
      const confirm = function() {
        ProfileStateMachine.next();
        this.render();
      }.bind(this);
      confirm();
      return;
    }
    ProfileStateMachine.next();
    this.render();
  },

  handleBack() {
    ProfileStateMachine.back();
    this.render();
  },

  collectStep(step) {
    if (step === 1) return {
      name: document.getElementById('f-name').value,
      role: document.getElementById('f-role').value,
      years: document.getElementById('f-years').value
    };
    if (step === 2) {
      const langs = [...document.querySelectorAll('#chips-lang .chip.selected')].map(c=>c.textContent);
      const fws   = [...document.querySelectorAll('#chips-fw .chip.selected')].map(c=>c.textContent);
      const lvls  = ['','Junior','Intermedio','Senior','Staff'];
      return { langs, frameworks: fws, level: lvls[document.getElementById('f-level').value] };
    }
    if (step === 3) {
      const mode   = document.querySelector('#tg-mode .toggle-btn.active')?.dataset.val || '';
      const sector = document.querySelector('#tg-sector .toggle-btn.active')?.dataset.val || '';
      return { mode, sector, salary: document.getElementById('f-salary').value + 'k€' };
    }
    return {};
  },

  render() {
    const sm   = ProfileStateMachine;
    const raw  = sm.current;
    const step = raw === 'COMPLETED' ? 5 : parseInt(raw.replace('STEP_',''));
    const isCompleted = raw === 'COMPLETED';

    // Panels
    document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
    const targetPanel = document.getElementById(`panel-${isCompleted ? 4 : step}`);
    if (targetPanel) targetPanel.classList.add('active');

    // Progress bubbles
    for (let i = 1; i <= 4; i++) {
      const b = document.getElementById(`bubble-${i}`);
      const lw = document.getElementById(`labelwrap-${i}`);
      const line = document.getElementById(`line-${i}`);
      b.className = 'step-bubble';
      lw.className = 'step-label-wrap';
      if (isCompleted || i < step) {
        b.classList.add('done');
        b.textContent = '✓';
        lw.classList.add('done');
        if (line) line.classList.add('done');
      } else if (i === step) {
        b.classList.add('active');
        b.textContent = i;
        lw.classList.add('active');
        if (line) line.classList.remove('done');
      } else {
        b.textContent = i;
        if (line) line.classList.remove('done');
      }
    }

    // Nav buttons
    const btnBack = document.getElementById('btn-back');
    const btnNext = document.getElementById('btn-next');
    btnBack.disabled = sm.history.length <= 1;
    document.getElementById('cur-step').textContent = Math.min(step, 4);

    if (isCompleted) {
      btnNext.style.display = 'none';
      document.getElementById('success-banner').style.display = 'block';
      this.buildSummary();
    } else if (step === 4) {
      btnNext.style.display = '';
      btnNext.className = 'btn btn-success';
      btnNext.textContent = '✓ Confirmar perfil';
      this.buildSummary();
    } else {
      btnNext.style.display = '';
      btnNext.className = 'btn btn-primary';
      btnNext.textContent = 'Siguiente →';
    }

    // Debug panel
    this.updateDebug(step, isCompleted);
  },

  buildSummary() {
    const d = ProfileStateMachine.data;
    const el = document.getElementById('summary-content');
    el.innerHTML = `
      <div class="summary-card">
        <h4>Nombre</h4>
        <p>${d.name || '—'}</p>
      </div>
      <div class="summary-card">
        <h4>Rol</h4>
        <p>${d.role || '—'}</p>
      </div>
      <div class="summary-card">
        <h4>Experiencia</h4>
        <p>${d.years || '—'}</p>
      </div>
      <div class="summary-card">
        <h4>Nivel</h4>
        <p>${d.level || '—'}</p>
      </div>
      <div class="summary-card" style="grid-column:1/-1">
        <h4>Stack</h4>
        <div class="tech-badges">
          ${[...(d.langs||[]), ...(d.frameworks||[])].map(t=>`<span class="tech-badge">${t}</span>`).join('') || '—'}
        </div>
      </div>
      <div class="summary-card">
        <h4>Modalidad</h4>
        <p>${d.mode || '—'}</p>
      </div>
      <div class="summary-card">
        <h4>Sector</h4>
        <p>${d.sector || '—'}</p>
      </div>
      <div class="summary-card" style="grid-column:1/-1">
        <h4>Salario esperado</h4>
        <p>${d.salary || '—'}</p>
      </div>
    `;
  },

  updateDebug(step, isCompleted) {
    const sm = ProfileStateMachine;
    const states = ['STEP_1','STEP_2','STEP_3','STEP_4','COMPLETED'];
    const labels = ['Datos Básicos','Stack Tech','Preferencias','Resumen','Completado'];

    // Current state badge
    const cur = document.getElementById('dbg-current');
    cur.textContent = sm.current;
    cur.className = `debug-badge ${isCompleted ? 'badge-done' : 'badge-active'}`;

    // History
    const hist = document.getElementById('dbg-history');
    hist.innerHTML = sm.history.map((s,i) => {
      const isLast = i === sm.history.length - 1;
      const cls = isLast ? 'badge-active' : 'badge-done';
      return `<div class="state-row">
        <span class="state-name">${i+1}.</span>
        <span class="debug-badge ${cls}" style="font-size:.68rem;padding:2px 8px">${s}</span>
      </div>`;
    }).join('');

    // Saved data
    const d = sm.data;
    const keys = Object.keys(d).filter(k => d[k] && (Array.isArray(d[k]) ? d[k].length : true));
    document.getElementById('dbg-saved').innerHTML = keys.length
      ? `<span style="color:var(--success)">${keys.length} campo${keys.length>1?'s':''} guardado${keys.length>1?'s':''} ✓</span>`
      : '— sin datos —';

    // Next transition
    const nextEl = document.getElementById('dbg-next');
    const nextState = isCompleted ? null : states[states.indexOf(sm.current)+1];
    nextEl.innerHTML = nextState
      ? `<span class="debug-badge badge-pending">${nextState} · disponible</span>`
      : `<span class="debug-badge badge-done">COMPLETED ✓</span>`;

    // Data in closure
    const preview = {};
    if (d.name)   preview.name = d.name.split(' ')[0] || d.name;
    if (d.role)   preview.role = d.role.split(' ')[0];
    if (d.langs?.length) preview['langs[]'] = d.langs.length;
    if (d.mode)   preview.mode = d.mode;
    document.getElementById('dbg-data').textContent = JSON.stringify(preview, null, 0)
      .replace(/"/g,"'").replace(/,/g,', ');

    // Concept note
    const idx = Math.min(step-1, 3);
    document.getElementById('cn-text').innerHTML = this.conceptNotes[idx];
  },

  bindChips() {
    document.querySelectorAll('.chip').forEach(chip => {
      chip.addEventListener('click', () => chip.classList.toggle('selected'));
    });
  },

  bindToggles() {
    document.querySelectorAll('.toggle-group').forEach(group => {
      group.querySelectorAll('.toggle-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          group.querySelectorAll('.toggle-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
    });
  },

  bindRanges() {
    const levels = ['','Junior','Intermedio','Senior','Staff'];
    const lvl = document.getElementById('f-level');
    lvl.addEventListener('input', () => {
      document.getElementById('level-val').textContent = levels[lvl.value];
    });
    const sal = document.getElementById('f-salary');
    sal.addEventListener('input', () => {
      document.getElementById('salary-val').textContent = sal.value + 'k€';
    });
  }
};

UI.init();