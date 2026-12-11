/**
 * ============================================================================
 * VIRTUAL LABS: CELL BALANCING CONTROL STRATEGIES (ACTIVE & PASSIVE) MONITORING
 * Modular Application Script (Zero External Dependencies - 100% Offline Ready)
 * ============================================================================
 */
(function () {
  'use strict';

  /* ==================== 1. PORTAL NAVIGATION & SIDEBAR ==================== */
  const SECTIONS = ['aim', 'theory', 'pretest', 'procedure', 'simulation', 'posttest', 'references', 'feedback'];
  const SECTION_NAMES = {
    aim: 'Aim',
    theory: 'Theory',
    pretest: 'Pretest',
    procedure: 'Procedure',
    simulation: 'Simulation',
    posttest: 'Posttest',
    references: 'References',
    feedback: 'Feedback'
  };
  const visitedSections = new Set(['aim']);

  function navigateToSection(sectionId) {
    if (!SECTIONS.includes(sectionId)) return;

    document.querySelectorAll('.vl-section').forEach(el => el.classList.add('hidden'));
    const target = document.getElementById(`section-${sectionId}`);
    if (target) target.classList.remove('hidden');

    document.querySelectorAll('.vl-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.section === sectionId);
    });

    const crumb = document.getElementById('breadcrumbCurrent');
    if (crumb) crumb.textContent = SECTION_NAMES[sectionId];

    visitedSections.add(sectionId);
    const pct = Math.round((visitedSections.size / SECTIONS.length) * 100);
    document.getElementById('labProgressPercent').textContent = `${pct}%`;
    document.getElementById('labProgressBar').style.width = `${pct}%`;

    closeMobileSidebar();
    if (sectionId === 'simulation') {
      setTimeout(renderAllCharts, 40);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openMobileSidebar() {
    document.getElementById('leftSidebar').classList.add('open');
    document.getElementById('sidebarBackdrop').classList.remove('hidden');
  }

  function closeMobileSidebar() {
    document.getElementById('leftSidebar').classList.remove('open');
    document.getElementById('sidebarBackdrop').classList.add('hidden');
  }

  function initNavigation() {
    document.querySelectorAll('.vl-nav-item').forEach(btn => {
      btn.addEventListener('click', () => navigateToSection(btn.dataset.section));
    });

    document.querySelectorAll('[data-nav-target]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToSection(el.dataset.navTarget);
      });
    });

    const menuBtn = document.getElementById('mobileMenuBtn');
    menuBtn.addEventListener('click', () => {
      const sb = document.getElementById('leftSidebar');
      if (window.innerWidth <= 1024) {
        if (sb.classList.contains('open')) closeMobileSidebar();
        else openMobileSidebar();
      } else {
        sb.classList.toggle('hidden');
      }
    });

    document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);
  }

  /* ==================== 2. PRETEST & POSTTEST (10 QUESTIONS EACH) ==================== */
  const PRETEST_QUESTIONS = [
    {
      q: 'What is the primary purpose of cell balancing in a series-connected Lithium-ion battery pack?',
      options: [
        'To increase the nominal chemistry voltage of a single cell above 5 V',
        'To equalize voltage and State of Charge (SOC) across all series cells',
        'To convert DC pack power into 3-phase AC power',
        'To permanently disconnect weak cells from the pack'
      ],
      answer: 1,
      explanation: 'Cell balancing equalizes individual cell voltages and SOC in a series string so no single cell hits over-voltage or under-voltage limits prematurely.'
    },
    {
      q: 'Why do identical series-connected cells drift apart in voltage over repeated cycles?',
      options: [
        'Small differences in internal resistance, capacity, self-discharge rate, and local temperature',
        'Because series cells carry completely different currents during charging',
        'Because copper busbars generate reverse polarity',
        'Cell imbalance only occurs in lead-acid batteries, never Lithium-ion'
      ],
      answer: 0,
      explanation: 'Even though series current is identical, manufacturing variations and thermal gradients cause individual cells to age and self-discharge at slightly different rates.'
    },
    {
      q: 'In Passive Cell Balancing, what happens to excess energy removed from a higher-voltage cell?',
      options: [
        'It is transferred directly into the lowest-voltage cell',
        'It is fed back to the AC grid',
        'It is dissipated as thermal energy (heat) through a shunt bleed resistor',
        'It is stored indefinitely inside an inductor'
      ],
      answer: 2,
      explanation: 'Passive balancing closes a MOSFET switch across a bleed resistor, converting excess charge into I²R heat.'
    },
    {
      q: 'Which subsystem monitors per-cell voltages, pack temperatures, and commands the balancing switches?',
      options: [
        'AC Induction Motor Drive',
        'Battery Management System (BMS)',
        'Bridge Rectifier',
        'Mechanical Circuit Breaker'
      ],
      answer: 1,
      explanation: 'The BMS uses Analog Front-End (AFE) voltage sensors and a microcontroller to monitor cells and control passive or active balancing hardware.'
    },
    {
      q: 'What happens during charging if an unbalanced pack has NO balancing and one cell hits 4.20 V first?',
      options: [
        'The charger increases voltage to force lower cells to catch up',
        'The BMS must stop charging early, leaving other cells undercharged',
        'The 4.20 V cell naturally leaks energy into adjacent cells without circuitry',
        'The pack capacity doubles automatically'
      ],
      answer: 1,
      explanation: 'To prevent dangerous overcharging of the highest cell, the BMS halts charging early, reducing total usable pack capacity.'
    },
    {
      q: 'How does Active Cell Balancing equalize cell voltages?',
      options: [
        'By dissipating high-cell energy in ceramic resistors',
        'By shutting off the cooling fan',
        'By transferring charge from higher-voltage cells into lower-voltage cells',
        'By shorting the battery terminals intermittently'
      ],
      answer: 2,
      explanation: 'Active balancing uses reactive elements (capacitors, inductors, or DC-DC converters) to shuttle charge from donor (high) cells to recipient (low) cells.'
    },
    {
      q: 'Which energy-transfer components are commonly used in Active Cell Balancing circuits?',
      options: [
        'Switched capacitors, inductors, transformers, and bidirectional DC-DC converters',
        'Only carbon-film bleed resistors',
        'Thermal fuses and neon indicators',
        'Linear voltage regulators only'
      ],
      answer: 0,
      explanation: 'Reactive storage elements (capacitors/inductors) and DC-DC converters enable high-efficiency non-dissipative charge transfer.'
    },
    {
      q: 'Which balancing topology has a simpler circuit layout and lower Bill of Materials (BOM) cost?',
      options: [
        'Isolated Flyback Active Balancing',
        'Passive Bleed Resistor Balancing',
        'Bidirectional Buck-Boost Matrix Balancing',
        'Multi-winding Transformer Balancing'
      ],
      answer: 1,
      explanation: 'Passive balancing requires only one MOSFET switch and one resistor per cell, making it compact and inexpensive.'
    },
    {
      q: 'What is the main thermal limitation of Passive Cell Balancing at high bleed currents?',
      options: [
        'It freezes the battery electrolyte',
        'It generates substantial heat on the BMS PCB, requiring thermal management',
        'It reverses current direction in the pack',
        'It lowers internal resistance to zero'
      ],
      answer: 1,
      explanation: 'Because 100% of bled energy becomes Joule heat, bleed currents are typically limited to ~50–250 mA to avoid overheating the PCB.'
    },
    {
      q: 'Why is terminal voltage alone only an approximation of State of Charge (SOC) in real batteries?',
      options: [
        'Voltmeters cannot read DC cell voltages',
        'Cell terminal voltage is affected by load current (IR drop), temperature, and flat OCV curves (such as LFP)',
        'All Li-ion cells stay fixed at 3.70 V from 0% to 100% SOC',
        'SOC depends only on pack weight'
      ],
      answer: 1,
      explanation: 'Load current IR drop, ambient temperature, and flat open-circuit voltage plateaus (especially in LiFePO4) mean BMS algorithms combine voltage with Coulomb counting.'
    }
  ];

  const POSTTEST_QUESTIONS = [
    {
      q: 'During Passive Cell Balancing in our 2D simulation, which voltage level do all cells converge toward?',
      options: [
        'The initial highest cell voltage',
        'The initial lowest cell voltage (V_min)',
        'Double the pack average voltage',
        'Zero volts'
      ],
      answer: 1,
      explanation: 'Passive balancing only discharges cells above the lowest cell; therefore, all higher cells bleed down until they match V_min.'
    },
    {
      q: 'In Active Cell Balancing, why do balanced cell voltages settle near the initial pack average voltage?',
      options: [
        'Because an external charger injects energy into every cell',
        'Because excess energy from high cells is transferred into low cells rather than wasted as heat',
        'Because the lowest cell is bypassed out of the circuit',
        'Because bleed resistors warm up the low cells'
      ],
      answer: 1,
      explanation: 'Active transfer lowers high donor cells while simultaneously raising low recipient cells, converging near the pack mean voltage (minus small converter losses).'
    },
    {
      q: 'If Cell 1 = 4.10 V, Cell 3 = 3.70 V, and target threshold is 0.02 V, when does the BMS stop balancing?',
      options: [
        'When Cell 1 drops to 0.02 V',
        'When (V_max − V_min) becomes less than or equal to 0.02 V',
        'After 2 seconds regardless of cell voltages',
        'When all cells reach 4.20 V'
      ],
      answer: 1,
      explanation: 'The BMS monitors the maximum voltage spread ΔV = V_max − V_min and terminates balancing once ΔV ≤ threshold.'
    },
    {
      q: 'When comparing Passive vs. Active balancing on identical initial imbalances, which strategy wastes dramatically less energy?',
      options: [
        'Passive Balancing',
        'Active Balancing',
        'Both waste 100% of excess energy',
        'Neither consumes or transfers any energy'
      ],
      answer: 1,
      explanation: 'Active balancing transfers ~90% of removed energy to weaker cells (only ~10% loss), whereas Passive balancing wastes 100% of bled energy as heat.'
    },
    {
      q: 'During Passive Balancing, why must the bleed MOSFET on the lowest-voltage cell remain OFF?',
      options: [
        'To avoid discharging the weakest cell any further and wasting pack energy',
        'Because the lowest cell has no negative terminal',
        'To maximize PCB heating',
        'Because MOSFETs cannot conduct below 4.10 V'
      ],
      answer: 0,
      explanation: 'Discharging the lowest cell would delay convergence and waste energy; only cells higher than V_min + threshold are bled.'
    },
    {
      q: 'What is the effect of tightening the target ΔV threshold from 0.050 V down to 0.010 V?',
      options: [
        'Balancing finishes much sooner with wider final spread',
        'Balancing takes longer in order to achieve closer voltage uniformity',
        'The Active Balancing module switches into Passive mode',
        'Voltage spread increases'
      ],
      answer: 1,
      explanation: 'A tighter threshold requires more charge to be bled or shuttled, increasing balancing duration while improving final cell uniformity.'
    },
    {
      q: 'If an Active Balancing DC-DC converter operates at 90% efficiency and extracts 0.500 Wh from donor cells, how much energy reaches recipient cells?',
      options: [
        '0.500 Wh',
        '0.450 Wh (with 0.050 Wh lost in switching/conduction)',
        '0.050 Wh',
        '0.000 Wh'
      ],
      answer: 1,
      explanation: 'E_delivered = η × E_donor = 0.90 × 0.500 Wh = 0.450 Wh, while 0.050 Wh is dissipated as converter loss.'
    },
    {
      q: 'Why does an unbalanced battery pack deliver less usable energy during discharge?',
      options: [
        'The highest cell hits over-voltage cutoff during discharge',
        'The lowest cell reaches under-voltage cutoff first, forcing BMS shutdown while stronger cells still hold charge',
        'All cells discharge at different series currents',
        'Series resistance drops to zero'
      ],
      answer: 1,
      explanation: 'The weakest cell hits the safe minimum voltage first, causing the BMS to open the discharge contactor and leaving trapped energy in higher cells.'
    },
    {
      q: 'In the 2D lab setup, why must the BMS Controller sense individual cell taps before commanding Passive or Active hardware?',
      options: [
        'To identify which cells are highest (donor/bleed) and lowest (recipient/reference) using real-time ΔV',
        'To boost cell voltage above 12 V per cell',
        'To disconnect the voltmeter',
        'To reverse battery polarity'
      ],
      answer: 0,
      explanation: 'The BMS must continuously measure every cell tap to compute V_max, V_min, and ΔV before activating the appropriate balancing channels.'
    },
    {
      q: 'Which real-world application benefits MOST from Active Cell Balancing despite higher component cost?',
      options: [
        'A single-cell AA remote control',
        'Large Electric Vehicle (EV) traction packs and grid-scale Battery Energy Storage Systems (BESS)',
        'A disposable coin-cell watch',
        'A 1.2 V NiMH solar garden light'
      ],
      answer: 1,
      explanation: 'High-capacity EV and BESS packs store large amounts of energy where active balancing recovers significant driving range and minimizes cooling requirements.'
    }
  ];

  function renderQuiz(formId, questions, prefix) {
    const form = document.getElementById(formId);
    if (!form) return;
    form.innerHTML = questions.map((item, idx) => {
      const optsHtml = item.options.map((opt, oIdx) => {
        const inputId = `${prefix}-q${idx}-o${oIdx}`;
        return `
          <label class="vl-qopt-label" id="${prefix}-lbl-${idx}-${oIdx}" for="${inputId}">
            <input type="radio" id="${inputId}" name="${prefix}-q${idx}" value="${oIdx}" />
            <span>${opt}</span>
          </label>
        `;
      }).join('');

      return `
        <div class="vl-qcard" id="${prefix}-card-${idx}">
          <div class="vl-qhead">
            <span class="vl-qnum">Q${idx + 1}</span>
            <span>${item.q}</span>
          </div>
          <div class="vl-qopts">${optsHtml}</div>
          <div class="vl-qexp hidden" id="${prefix}-exp-${idx}">
            <strong>Explanation:</strong> ${item.explanation}
          </div>
        </div>
      `;
    }).join('');
  }

  function gradeQuiz(questions, prefix, bannerId, textId, badgeId) {
    let score = 0;
    let answered = 0;

    questions.forEach((item, idx) => {
      const selected = document.querySelector(`input[name="${prefix}-q${idx}"]:checked`);
      const card = document.getElementById(`${prefix}-card-${idx}`);
      const exp = document.getElementById(`${prefix}-exp-${idx}`);
      exp.classList.remove('hidden');

      card.classList.remove('correct-card', 'wrong-card');
      item.options.forEach((_, oIdx) => {
        document.getElementById(`${prefix}-lbl-${idx}-${oIdx}`).classList.remove('opt-correct', 'opt-wrong');
      });

      document.getElementById(`${prefix}-lbl-${idx}-${item.answer}`).classList.add('opt-correct');

      if (selected) {
        answered++;
        const chosen = parseInt(selected.value, 10);
        if (chosen === item.answer) {
          score++;
          card.classList.add('correct-card');
        } else {
          document.getElementById(`${prefix}-lbl-${idx}-${chosen}`).classList.add('opt-wrong');
          card.classList.add('wrong-card');
        }
      } else {
        card.classList.add('wrong-card');
      }
    });

    const pct = Math.round((score / questions.length) * 100);
    const remark = pct >= 80 ? 'Excellent work!' : pct >= 50 ? 'Good attempt — review explanations below.' : 'Please review the Theory tab and try again.';
    document.getElementById(bannerId).classList.remove('hidden');
    document.getElementById(badgeId).textContent = `${score} / ${questions.length}`;
    document.getElementById(textId).textContent = `Answered ${answered} of ${questions.length} questions (${pct}%). ${remark}`;
  }

  function resetQuiz(formId, questions, prefix, bannerId) {
    document.getElementById(formId).reset();
    document.getElementById(bannerId).classList.add('hidden');
    questions.forEach((item, idx) => {
      const card = document.getElementById(`${prefix}-card-${idx}`);
      card.classList.remove('correct-card', 'wrong-card');
      document.getElementById(`${prefix}-exp-${idx}`).classList.add('hidden');
      item.options.forEach((_, oIdx) => {
        document.getElementById(`${prefix}-lbl-${idx}-${oIdx}`).classList.remove('opt-correct', 'opt-wrong');
      });
    });
  }

  /* ==================== 3. 2D GUIDED EQUIPMENT SETUP & WIRING ==================== */
  const EQUIPMENT_LINEUP = [
    { id: 'battery_pack', name: '4S Li-Ion Battery Pack', step: 1, slotId: 'slot_battery' },
    { id: 'bms_controller', name: 'BMS Controller Unit', step: 2, slotId: 'slot_bms' },
    { id: 'passive_bank', name: 'Passive Bleed Bank', step: 3, slotId: 'slot_passive' },
    { id: 'active_module', name: 'Active Balancing Module', step: 4, slotId: 'slot_active' },
    { id: 'voltage_monitor', name: 'Digital Voltage Monitor', step: 5, slotId: 'slot_vmon' },
    { id: 'thermal_meter', name: 'Thermal & Power Meter', step: 6, slotId: 'slot_tmon' },
    { id: 'leads_kit', name: 'Connecting Leads Kit', step: 7, slotId: null }
  ];

  // Coordinates in 1000x500 workbench space (percentage CSS positions match SVG viewBox!)
  const WORKBENCH_SLOTS = [
    { id: 'slot_vmon', title: 'Slot 5: Voltage Monitor', step: 5, eqId: 'voltage_monitor', x: 30, y: 30, w: 220, h: 195 },
    { id: 'slot_tmon', title: 'Slot 6: Thermal & Power Meter', step: 6, eqId: 'thermal_meter', x: 30, y: 265, w: 220, h: 195 },
    { id: 'slot_battery', title: 'Slot 1: 4S Li-Ion Battery Pack', step: 1, eqId: 'battery_pack', x: 295, y: 150, w: 230, h: 205 },
    { id: 'slot_bms', title: 'Slot 2: BMS Controller Unit', step: 2, eqId: 'bms_controller', x: 575, y: 165, w: 175, h: 175 },
    { id: 'slot_passive', title: 'Slot 3: Passive Bleed Bank', step: 3, eqId: 'passive_bank', x: 785, y: 30, w: 185, h: 195 },
    { id: 'slot_active', title: 'Slot 4: Active Balancing Module', step: 4, eqId: 'active_module', x: 785, y: 265, w: 185, h: 195 }
  ];

  // Required terminal-to-terminal wiring steps (Step 7 substeps)
  const WIRING_PAIRS = [
    {
      id: 'w_bat_bms',
      label: 'Connect Battery Pack Sense Out to BMS Controller Sense In',
      from: { id: 'p_bat_out', x: 525, y: 252, label: 'Pack Out' },
      to: { id: 'p_bms_in', x: 575, y: 252, label: 'BMS Sense' },
      path: 'M 525 252 L 575 252',
      role: 'sense'
    },
    {
      id: 'w_bms_passive',
      label: 'Connect BMS Bleed Bus to Passive Bleed Resistor Bank',
      from: { id: 'p_bms_pas', x: 662, y: 165, label: 'Bleed Bus' },
      to: { id: 'p_pas_in', x: 785, y: 125, label: 'Shunt In' },
      path: 'M 662 165 L 662 125 L 785 125',
      role: 'passive'
    },
    {
      id: 'w_bms_active',
      label: 'Connect BMS Transfer Bus to Active Balancing Module',
      from: { id: 'p_bms_act', x: 662, y: 340, label: 'Shuttle Bus' },
      to: { id: 'p_act_in', x: 785, y: 360, label: 'DC-DC Port' },
      path: 'M 662 340 L 662 360 L 785 360',
      role: 'active'
    },
    {
      id: 'w_bat_mon',
      label: 'Connect Battery Pack Telemetry Tap to Voltage & Thermal Monitors',
      from: { id: 'p_bat_mon', x: 295, y: 252, label: 'Tap Bus' },
      to: { id: 'p_mon_in', x: 250, y: 252, label: 'Monitor Bus' },
      path: 'M 295 252 L 272 252 L 272 130 L 250 130 M 272 252 L 272 365 L 250 365',
      role: 'telemetry'
    }
  ];

  const setupState = {
    currentStep: 1, // 1..6 = place equipment, 7 = connect 4 wires, 8 = ready to simulate
    placedSlots: new Set(),
    selectedTrayEqId: null,
    leadsActive: false,
    connectedWires: new Set(),
    pendingPin: null
  };

  function getEquipmentSvgThumb(eqId) {
    switch (eqId) {
      case 'battery_pack':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><rect x="4" y="6" width="56" height="30" rx="4" fill="#eef6fc" stroke="#003366" stroke-width="2"/><rect x="10" y="12" width="8" height="18" fill="#38bdf8" stroke="#003366"/><rect x="22" y="12" width="8" height="18" fill="#ef4444" stroke="#003366"/><rect x="34" y="12" width="8" height="18" fill="#f59e0b" stroke="#003366"/><rect x="46" y="12" width="8" height="18" fill="#10b981" stroke="#003366"/></svg>`;
      case 'bms_controller':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><rect x="8" y="6" width="48" height="30" rx="4" fill="#0f172a" stroke="#003366" stroke-width="2"/><rect x="20" y="14" width="24" height="14" rx="2" fill="#38bdf8"/><circle cx="14" cy="12" r="2" fill="#10b981"/><circle cx="50" cy="12" r="2" fill="#ff6600"/></svg>`;
      case 'passive_bank':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><rect x="6" y="6" width="52" height="30" rx="4" fill="#fff7ed" stroke="#ff6600" stroke-width="2"/><polyline points="12,21 18,13 24,29 30,13 36,29 42,13 48,21 52,21" fill="none" stroke="#dc2626" stroke-width="2.2"/></svg>`;
      case 'active_module':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><rect x="6" y="6" width="52" height="30" rx="4" fill="#ecfeff" stroke="#0284c7" stroke-width="2"/><path d="M14 23 Q20 12 26 23 Q32 12 38 23" fill="none" stroke="#0284c7" stroke-width="2.2"/><line x1="45" y1="13" x2="45" y2="29" stroke="#ff6600" stroke-width="2.5"/><line x1="51" y1="13" x2="51" y2="29" stroke="#ff6600" stroke-width="2.5"/></svg>`;
      case 'voltage_monitor':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><rect x="8" y="5" width="48" height="32" rx="4" fill="#f8fafc" stroke="#003366" stroke-width="2"/><rect x="14" y="10" width="36" height="14" rx="2" fill="#0f172a"/><text x="32" y="21" text-anchor="middle" font-size="9" font-family="monospace" fill="#34d399">4.12V</text></svg>`;
      case 'thermal_meter':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><rect x="8" y="5" width="48" height="32" rx="4" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/><circle cx="24" cy="27" r="5" fill="#ef4444"/><rect x="22" y="10" width="4" height="15" rx="2" fill="#ef4444"/><text x="41" y="24" text-anchor="middle" font-size="9" font-weight="bold" fill="#b91c1c">°C</text></svg>`;
      case 'leads_kit':
        return `<svg class="eq-tray-svg" viewBox="0 0 64 42"><path d="M10 30 C18 8, 46 34, 54 12" fill="none" stroke="#ef4444" stroke-width="2.6"/><path d="M10 14 C22 32, 42 10, 54 28" fill="none" stroke="#003366" stroke-width="2.6"/><circle cx="10" cy="30" r="3" fill="#ef4444"/><circle cx="54" cy="12" r="3" fill="#ef4444"/></svg>`;
      default:
        return '';
    }
  }

  function showSetupMessage(msg, type = 'info') {
    const box = document.getElementById('simFeedbackBanner');
    box.textContent = msg;
    box.className = `sim-feedback-banner ${type}`;
    box.classList.remove('hidden');
  }

  function hideSetupMessage() {
    document.getElementById('simFeedbackBanner').classList.add('hidden');
  }

  function renderEquipmentLineup() {
    const row = document.getElementById('equipmentLineupRow');
    row.innerHTML = EQUIPMENT_LINEUP.map(eq => {
      const isPlaced = eq.slotId ? setupState.placedSlots.has(eq.slotId) : (setupState.currentStep === 8);
      const isNext = (setupState.currentStep === eq.step);
      const isSelected = (setupState.selectedTrayEqId === eq.id) || (eq.id === 'leads_kit' && setupState.leadsActive);

      let statusLabel = `Step ${eq.step}`;
      if (isPlaced) statusLabel = eq.id === 'leads_kit' ? 'Wired ✓' : 'Placed ✓';
      else if (isNext) statusLabel = `Next (Step ${eq.step})`;

      return `
        <div class="eq-tray-item ${isPlaced ? 'placed' : ''} ${isNext ? 'next-step' : ''} ${isSelected ? 'selected-item' : ''}"
             role="listitem"
             draggable="${!isPlaced}"
             data-eq-id="${eq.id}"
             title="${eq.name}">
          <span class="eq-tray-step-tag">${statusLabel}</span>
          ${getEquipmentSvgThumb(eq.id)}
          <span class="eq-tray-name">${eq.name}</span>
        </div>
      `;
    }).join('');

    row.querySelectorAll('.eq-tray-item').forEach(card => {
      const eqId = card.dataset.eqId;
      card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', eqId);
        setupState.selectedTrayEqId = eqId;
      });
      card.addEventListener('click', () => handleTrayItemClick(eqId));
    });
  }

  function handleTrayItemClick(eqId) {
    const eq = EQUIPMENT_LINEUP.find(i => i.id === eqId);
    if (!eq) return;

    if (setupState.currentStep === 8) {
      showSetupMessage('All equipment is already arranged and wired! Use the Control Panel below to run the simulation.', 'success');
      return;
    }

    if (eq.step !== setupState.currentStep) {
      const expected = EQUIPMENT_LINEUP.find(i => i.step === setupState.currentStep);
      showSetupMessage(`Follow Step ${setupState.currentStep}: First select "${expected.name}" from the equipment line.`, 'warn');
      return;
    }

    if (eqId === 'leads_kit') {
      setupState.leadsActive = true;
      setupState.selectedTrayEqId = null;
      showSetupMessage('Connecting Leads selected! Now click the two pulsing terminal pins on the 2D workbench to connect Wire 1 of 4.', 'info');
      renderEquipmentLineup();
      renderWorkbench();
      return;
    }

    setupState.selectedTrayEqId = eqId;
    showSetupMessage(`Selected "${eq.name}". Now click the highlighted ${WORKBENCH_SLOTS.find(s => s.id === eq.slotId).title} on the 2D workbench.`, 'info');
    renderEquipmentLineup();
  }

  function attemptPlaceEquipment(eqId, slotId) {
    if (setupState.currentStep >= 7) return;
    const expectedEq = EQUIPMENT_LINEUP.find(i => i.step === setupState.currentStep);
    const targetSlot = WORKBENCH_SLOTS.find(s => s.id === slotId);

    if (!expectedEq || !targetSlot) return;

    if (eqId !== expectedEq.id) {
      showSetupMessage(`Step ${setupState.currentStep} requires "${expectedEq.name}" first.`, 'warn');
      return;
    }

    if (targetSlot.eqId !== eqId) {
      showSetupMessage(`"${expectedEq.name}" belongs in ${WORKBENCH_SLOTS.find(s => s.eqId === eqId).title}.`, 'warn');
      return;
    }

    setupState.placedSlots.add(slotId);
    setupState.selectedTrayEqId = null;
    setupState.currentStep++;

    if (setupState.currentStep === 7) {
      showSetupMessage('All 6 apparatus units placed! Now click "Connecting Leads Kit" in the equipment line to wire the circuit.', 'success');
    } else {
      const nextEq = EQUIPMENT_LINEUP.find(i => i.step === setupState.currentStep);
      showSetupMessage(`Great! ${expectedEq.name} placed. Next: Place "${nextEq.name}".`, 'success');
    }

    updateSetupInstructionBar();
    renderEquipmentLineup();
    renderWorkbench();
  }

  function handleTerminalPinClick(pinId) {
    if (setupState.currentStep !== 7) return;
    if (!setupState.leadsActive) {
      showSetupMessage('Click "Connecting Leads Kit" in the equipment line first to start wiring!', 'warn');
      return;
    }

    const pairIdx = setupState.connectedWires.size;
    const currentPair = WIRING_PAIRS[pairIdx];
    if (!currentPair) return;

    const validPins = [currentPair.from.id, currentPair.to.id];
    if (!validPins.includes(pinId)) {
      showSetupMessage(`Step 7.${pairIdx + 1}: Click the pulsing pins (${currentPair.from.label} and ${currentPair.to.label}).`, 'warn');
      return;
    }

    if (!setupState.pendingPin) {
      setupState.pendingPin = pinId;
      const otherLabel = pinId === currentPair.from.id ? currentPair.to.label : currentPair.from.label;
      showSetupMessage(`Lead attached! Now click "${otherLabel}" to complete this connection.`, 'info');
      renderWorkbench();
      return;
    }

    if (setupState.pendingPin === pinId) {
      setupState.pendingPin = null;
      renderWorkbench();
      return;
    }

    // Complete connection
    setupState.connectedWires.add(currentPair.id);
    setupState.pendingPin = null;

    if (setupState.connectedWires.size === WIRING_PAIRS.length) {
      setupState.currentStep = 8;
      setupState.leadsActive = false;
      unlockSimulationControls();
      showSetupMessage('Experiment setup & wiring complete! Choose Passive, Active, or Compare Both below and click "Start Monitoring".', 'success');
    } else {
      const nextPair = WIRING_PAIRS[setupState.connectedWires.size];
      showSetupMessage(`Wire ${setupState.connectedWires.size} connected! Next: ${nextPair.label}.`, 'success');
    }

    updateSetupInstructionBar();
    renderEquipmentLineup();
    renderWorkbench();
  }

  function updateSetupInstructionBar() {
    const stepBadge = document.getElementById('simStepBadge');
    const titleEl = document.getElementById('simInstTitle');
    const descEl = document.getElementById('simInstDesc');
    const progText = document.getElementById('simSetupProgressText');
    const progFill = document.getElementById('simSetupProgressFill');
    const wbTag = document.getElementById('workbenchStateTag');
    const wireStatus = document.getElementById('wiringStepStatus');
    const wireCountText = document.getElementById('wireCountText');

    const totalTasks = 7; // 6 placements + 1 wiring phase
    const completed = setupState.placedSlots.size + (setupState.currentStep === 8 ? 1 : 0);
    const pct = Math.round((completed / totalTasks) * 100);
    progText.textContent = `Setup: ${completed} / ${totalTasks}`;
    progFill.style.width = `${pct}%`;

    if (setupState.currentStep <= 6) {
      const eq = EQUIPMENT_LINEUP.find(i => i.step === setupState.currentStep);
      const slot = WORKBENCH_SLOTS.find(s => s.id === eq.slotId);
      stepBadge.textContent = `STEP ${setupState.currentStep} OF 8`;
      titleEl.textContent = `Arrange Equipment: Place ${eq.name}`;
      descEl.innerHTML = `Drag <strong>${eq.name}</strong> from the equipment line into the highlighted <strong>${slot.title}</strong> (or click item then click slot).`;
      wbTag.textContent = `Setup Mode (${setupState.placedSlots.size}/6 placed)`;
      wireStatus.classList.add('hidden');
    } else if (setupState.currentStep === 7) {
      const wireIdx = setupState.connectedWires.size;
      const pair = WIRING_PAIRS[wireIdx];
      stepBadge.textContent = `STEP 7 OF 8`;
      titleEl.textContent = `Wire Circuit (${wireIdx + 1} of 4): ${pair ? pair.label : ''}`;
      descEl.innerHTML = setupState.leadsActive
        ? `Click the two pulsing terminals (<strong>${pair.from.label}</strong> &harr; <strong>${pair.to.label}</strong>) on the 2D workbench.`
        : `Click <strong>Connecting Leads Kit</strong> in the equipment line, then connect the highlighted terminals.`;
      wbTag.textContent = 'Wiring Mode';
      wireStatus.classList.remove('hidden');
      wireCountText.textContent = `${wireIdx} / ${WIRING_PAIRS.length}`;
    } else {
      stepBadge.textContent = 'STEP 8 OF 8 • READY';
      titleEl.textContent = '2D Apparatus Ready for Cell Balancing Monitoring';
      descEl.innerHTML = 'Select <strong>Passive Balancing</strong>, <strong>Active Balancing</strong>, or <strong>Compare Both</strong> below and click <strong>Start Monitoring</strong>.';
      wbTag.textContent = simState.status === 'running' ? 'Live Monitoring Active' : 'Setup Complete';
      wireStatus.classList.remove('hidden');
      wireCountText.textContent = `${WIRING_PAIRS.length} / ${WIRING_PAIRS.length}`;
    }
  }

  function unlockSimulationControls() {
    const panel = document.getElementById('simControlPanel');
    panel.classList.remove('locked');
    document.getElementById('simControlLockMsg').textContent = 'Apparatus arranged and wired. Configure initial cell voltages or strategy and run the simulation.';

    ['strategySelect', 'presetSelect', 'thresholdInput', 'speedSelect', 'cellV0', 'cellV1', 'cellV2', 'cellV3', 'startSimBtn', 'resetSimRunBtn'].forEach(id => {
      document.getElementById(id).disabled = false;
    });
    updateRunButtons();
  }

  function lockSimulationControls() {
    const panel = document.getElementById('simControlPanel');
    panel.classList.add('locked');
    document.getElementById('simControlLockMsg').textContent = 'Complete equipment arrangement & wiring above to unlock experiment controls.';

    ['strategySelect', 'presetSelect', 'thresholdInput', 'speedSelect', 'cellV0', 'cellV1', 'cellV2', 'cellV3', 'startSimBtn', 'pauseSimBtn', 'resumeSimBtn', 'resetSimRunBtn'].forEach(id => {
      document.getElementById(id).disabled = true;
    });
  }

  function resetFullSetup() {
    stopTimer();
    simState.status = 'ready';
    setupState.currentStep = 1;
    setupState.placedSlots.clear();
    setupState.selectedTrayEqId = null;
    setupState.leadsActive = false;
    setupState.connectedWires.clear();
    setupState.pendingPin = null;

    lockSimulationControls();
    initSimTrackFromInputs();
    updateSetupInstructionBar();
    renderEquipmentLineup();
    renderWorkbench();
    updateTelemetryAndReport();
    renderAllCharts();
    showSetupMessage('Workbench cleared. Follow Step 1 to arrange the equipment line one by one.', 'info');
  }

  /* ==================== 4. 2D WORKBENCH RENDERER & ANIMATION ==================== */
  function renderWorkbench() {
    const slotsLayer = document.getElementById('wbSlotsLayer');
    const guidesLayer = document.getElementById('wbGuideTracks');
    const wiresLayer = document.getElementById('wbWiresLayer');
    const flowLayer = document.getElementById('wbFlowLayer');
    const pinsLayer = document.getElementById('wbTerminalsLayer');

    // 1. Render Faint Guide Tracks
    guidesLayer.innerHTML = WIRING_PAIRS.map(w => `
      <path d="${w.path}" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 5" opacity="0.65" />
    `).join('');

    // 2. Render 6 Slots (Empty Drop Zone or Live 2D Apparatus Card)
    slotsLayer.innerHTML = WORKBENCH_SLOTS.map(slot => {
      const isOccupied = setupState.placedSlots.has(slot.id);
      const isTarget = (setupState.currentStep === slot.step);
      const leftPct = (slot.x / 1000) * 100;
      const topPct = (slot.y / 500) * 100;
      const wPct = (slot.w / 1000) * 100;
      const hPct = (slot.h / 500) * 100;

      const innerHtml = isOccupied
        ? renderOccupiedSlotContent(slot)
        : `<div class="wb-slot-empty-label">${slot.title}</div><div class="wb-slot-empty-sub">${isTarget ? 'Drop or Click Here' : `Locked (Step ${slot.step})`}</div>`;

      return `
        <div class="wb-slot ${isOccupied ? 'occupied' : ''} ${isTarget ? 'target-highlight' : ''}"
             data-slot-id="${slot.id}"
             style="left:${leftPct}%; top:${topPct}%; width:${wPct}%; height:${hPct}%;">
          ${innerHtml}
        </div>
      `;
    }).join('');

    // Attach drop & click handlers on empty slots
    slotsLayer.querySelectorAll('.wb-slot').forEach(slotEl => {
      const slotId = slotEl.dataset.slotId;
      slotEl.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (!setupState.placedSlots.has(slotId)) slotEl.classList.add('drag-over');
      });
      slotEl.addEventListener('dragleave', () => slotEl.classList.remove('drag-over'));
      slotEl.addEventListener('drop', (e) => {
        e.preventDefault();
        slotEl.classList.remove('drag-over');
        const eqId = e.dataTransfer.getData('text/plain') || setupState.selectedTrayEqId;
        if (eqId) attemptPlaceEquipment(eqId, slotId);
      });
      slotEl.addEventListener('click', () => {
        if (!setupState.placedSlots.has(slotId) && setupState.selectedTrayEqId) {
          attemptPlaceEquipment(setupState.selectedTrayEqId, slotId);
        }
      });
    });

    // 3. Render Connected Wires & Live Animated Flow
    const activeTrack = getActiveDisplayTrack();
    const isRunning = simState.status === 'running';
    const curMode = simState.strategy === 'compare' ? 'active' : simState.strategy;

    wiresLayer.innerHTML = WIRING_PAIRS.map(w => {
      if (!setupState.connectedWires.has(w.id)) return '';
      let stroke = '#003366';
      let animClass = '';
      let marker = '';

      if (isRunning) {
        if (w.role === 'sense' || w.role === 'telemetry') {
          stroke = '#0284c7';
          animClass = 'wb-wire-animated';
        } else if (w.role === 'passive' && (curMode === 'passive' || simState.strategy === 'compare')) {
          stroke = '#ff6600';
          animClass = 'wb-wire-animated';
          marker = 'marker-end="url(#arrowOrange)"';
        } else if (w.role === 'active' && (curMode === 'active' || simState.strategy === 'compare')) {
          stroke = '#0284c7';
          animClass = 'wb-wire-animated';
          marker = 'marker-end="url(#arrowCyan)"';
        }
      }

      return `<path d="${w.path}" fill="none" stroke="${stroke}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" class="${animClass}" ${marker} />`;
    }).join('');

    // Live energy status badge in SVG flow layer
    if (isRunning && activeTrack) {
      const msg = simState.strategy === 'passive'
        ? `Passive Bleed: ${simState.passive.resistorsOn.filter(Boolean).length} Shunt(s) Active • Heat Loss ${simState.passive.energyLossWh.toFixed(4)} Wh`
        : (simState.active.donor >= 0
          ? `Active Shuttle: C${simState.active.donor + 1} → C${simState.active.recipient + 1} (η = 90%)`
          : 'Equalizing Cell Voltages...');
      flowLayer.innerHTML = `
        <rect x="295" y="458" width="455" height="28" rx="6" fill="#0f172a" opacity="0.92"/>
        <text x="522" y="476" text-anchor="middle" font-size="12" font-weight="700" fill="#38bdf8">${msg}</text>
      `;
    } else {
      flowLayer.innerHTML = '';
    }

    // 4. Render Terminal Pins during Step 7 (and static pins once wired)
    if (setupState.currentStep >= 7) {
      const activePair = setupState.currentStep === 7 ? WIRING_PAIRS[setupState.connectedWires.size] : null;
      const pinsHtml = [];

      WIRING_PAIRS.forEach(w => {
        const isConnected = setupState.connectedWires.has(w.id);
        const isCurrentPair = activePair && activePair.id === w.id;
        [w.from, w.to].forEach(pin => {
          const isPending = setupState.pendingPin === pin.id;
          let fill = isConnected ? '#10b981' : '#ffffff';
          let stroke = isConnected ? '#065f46' : '#64748b';
          let extraCls = '';
          if (isCurrentPair && !isConnected) {
            fill = isPending ? '#ff6600' : '#fff7ed';
            stroke = '#ff6600';
            extraCls = 'pin-target';
          }
          pinsHtml.push(`
            <g class="wb-terminal-pin ${extraCls}" data-pin-id="${pin.id}">
              <circle cx="${pin.x}" cy="${pin.y}" r="${isCurrentPair ? 8.5 : 5.5}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
              ${isCurrentPair ? `
                <rect x="${pin.x - 32}" y="${pin.y - 26}" width="64" height="15" rx="4" fill="#ffffff" stroke="#ff6600" stroke-width="1"/>
                <text x="${pin.x}" y="${pin.y - 15}" text-anchor="middle" font-size="9" font-weight="700" fill="#003366">${pin.label}</text>
              ` : ''}
            </g>
          `);
        });
      });

      pinsLayer.innerHTML = pinsHtml.join('');
      pinsLayer.querySelectorAll('.wb-terminal-pin').forEach(pinEl => {
        pinEl.addEventListener('click', (e) => {
          e.stopPropagation();
          handleTerminalPinClick(pinEl.dataset.pinId);
        });
      });
    } else {
      pinsLayer.innerHTML = '';
    }
  }

  function renderOccupiedSlotContent(slot) {
    const track = getActiveDisplayTrack();
    const vs = track.voltages;
    const vMax = Math.max(...vs);
    const vMin = Math.min(...vs);
    const deltaV = vMax - vMin;
    const isBalanced = deltaV <= simState.threshold;

    if (slot.eqId === 'battery_pack') {
      const cellsHtml = vs.map((v, i) => {
        const pct = Math.max(8, Math.min(100, Math.round(((v - 2.8) / (4.2 - 2.8)) * 100)));
        const soc = Math.max(0, Math.min(100, ((v - 3.0) / 1.2) * 100));
        let cls = '';
        let barCol = '#0284c7';
        if (isBalanced) { cls = 'cell-balanced'; barCol = '#10b981'; }
        else if (v >= vMax - 0.04) { cls = 'cell-high'; barCol = '#ef4444'; }
        else if (v <= vMin + 0.04) { cls = 'cell-low'; barCol = '#f59e0b'; }

        return `
          <div class="wb-cell-unit ${cls}">
            <strong>C${i + 1}</strong>
            <div class="wb-cell-tank">
              <div class="wb-cell-fill" style="height:${pct}%; background:${barCol};"></div>
            </div>
            <span class="wb-cell-v">${v.toFixed(2)}V</span>
            <span style="color:#64748b;font-size:9px;">${soc.toFixed(0)}%</span>
          </div>
        `;
      }).join('');

      return `
        <div class="wb-slot-title">
          <span>4S Li-Ion Battery Pack</span>
          <span class="wb-slot-badge ${isBalanced ? 'active-badge' : ''}">${isBalanced ? 'Balanced' : '4S Pack'}</span>
        </div>
        <div class="wb-cells-row">${cellsHtml}</div>
      `;
    }

    if (slot.eqId === 'bms_controller') {
      const modeText = simState.strategy === 'passive' ? 'PASSIVE SHUNT' : simState.strategy === 'active' ? 'ACTIVE DC-DC' : 'DUAL COMPARE';
      return `
        <div class="wb-slot-title">
          <span>BMS Controller</span>
          <span class="wb-slot-badge ${simState.status === 'running' ? 'active-badge' : ''}">${simState.status.toUpperCase()}</span>
        </div>
        <div class="wb-module-body">
          <div class="wb-lcd-screen">
            MODE: ${modeText}<br/>
            &Delta;V  : ${deltaV.toFixed(3)} V<br/>
            THR : &le; ${simState.threshold.toFixed(3)} V<br/>
            STAT: ${isBalanced ? 'EQUALIZED' : simState.status === 'running' ? 'BALANCING' : 'MONITOR'}
          </div>
        </div>
      `;
    }

    if (slot.eqId === 'passive_bank') {
      const resOn = simState.passive.resistorsOn;
      const activeCount = resOn.filter(Boolean).length;
      const showPassiveActive = (simState.status === 'running') && (simState.strategy === 'passive' || simState.strategy === 'compare');
      const chips = [0, 1, 2, 3].map(i => {
        const bleeding = showPassiveActive && resOn[i];
        return `<div class="wb-res-chip ${bleeding ? 'bleeding' : ''}">R${i + 1}: ${bleeding ? 'BLEED' : 'OFF'}</div>`;
      }).join('');

      return `
        <div class="wb-slot-title">
          <span>Passive Bleed Bank</span>
          <span class="wb-slot-badge ${showPassiveActive && activeCount > 0 ? 'heat-badge' : ''}">${showPassiveActive && activeCount > 0 ? 'HEAT ON' : 'STANDBY'}</span>
        </div>
        <div class="wb-resistor-grid">${chips}</div>
        <div style="font-size:10.5px;color:#b91c1c;font-weight:700;margin-top:6px;">
          Bleed Loss: ${simState.passive.energyLossWh.toFixed(4)} Wh
        </div>
      `;
    }

    if (slot.eqId === 'active_module') {
      const a = simState.active;
      const showActive = (simState.status === 'running') && (simState.strategy === 'active' || simState.strategy === 'compare') && a.donor >= 0;
      return `
        <div class="wb-slot-title">
          <span>Active Shuttle Module</span>
          <span class="wb-slot-badge ${showActive ? 'active-badge' : ''}">${showActive ? 'TRANSFER' : 'STANDBY'}</span>
        </div>
        <div class="wb-module-body">
          <div class="wb-lcd-screen green-lcd">
            TOPOLOGY: DC-DC<br/>
            EFF (&eta;) : 90.0 %<br/>
            FLOW    : ${showActive ? `C${a.donor + 1} -> C${a.recipient + 1}` : 'IDLE'}<br/>
            XFER    : ${a.transferredWh.toFixed(4)} Wh
          </div>
        </div>
      `;
    }

    if (slot.eqId === 'voltage_monitor') {
      return `
        <div class="wb-slot-title">
          <span>Voltage Monitor (DMM)</span>
          <span class="wb-slot-badge active-badge">4-CH</span>
        </div>
        <div class="wb-module-body">
          <div class="wb-lcd-screen green-lcd">
            C1: ${vs[0].toFixed(3)} V | C2: ${vs[1].toFixed(3)} V<br/>
            C3: ${vs[2].toFixed(3)} V | C4: ${vs[3].toFixed(3)} V<br/>
            PACK SUM: ${(vs[0] + vs[1] + vs[2] + vs[3]).toFixed(2)} V<br/>
            SPREAD &Delta;V: ${deltaV.toFixed(3)} V
          </div>
        </div>
      `;
    }

    if (slot.eqId === 'thermal_meter') {
      const heatW = simState.strategy === 'passive'
        ? (simState.status === 'running' ? simState.passive.resistorsOn.filter(Boolean).length * 2.15 : 0)
        : (simState.status === 'running' ? 0.35 : 0);
      const tempC = 25.0 + (track.energyLossWh * 165);
      return `
        <div class="wb-slot-title">
          <span>Thermal &amp; Loss Meter</span>
          <span class="wb-slot-badge ${heatW > 1 ? 'heat-badge' : ''}">${tempC.toFixed(1)} °C</span>
        </div>
        <div class="wb-module-body">
          <div class="wb-lcd-screen amber-lcd">
            HEAT PWR: ${heatW.toFixed(2)} W<br/>
            WASTED  : ${track.energyLossWh.toFixed(4)} Wh<br/>
            JOULES  : ${(track.energyLossWh * 3600).toFixed(1)} J<br/>
            PCB TEMP: ${tempC.toFixed(1)} &deg;C
          </div>
        </div>
      `;
    }
    return '';
  }

  /* ==================== 5. MATHEMATICAL CELL BALANCING ENGINE ==================== */
  const PRESETS = {
    slight: [3.96, 3.88, 3.84, 3.91],
    moderate: [4.12, 3.86, 3.70, 3.98],
    severe: [4.18, 3.74, 3.53, 3.95]
  };

  const CELL_CAP_AH = 2.5;
  const ACTIVE_EFF = 0.90;

  const simState = {
    status: 'ready', // 'ready' | 'running' | 'paused' | 'completed'
    strategy: 'passive',
    threshold: 0.02,
    speed: 'normal',
    timerId: null,
    initialVoltages: [4.12, 3.86, 3.70, 3.98],
    passive: null,
    active: null
  };

  function getActiveDisplayTrack() {
    if (!simState.passive || !simState.active) {
      return {
        voltages: [...simState.initialVoltages],
        energyLossWh: 0,
        transferredWh: 0,
        timeSec: 0,
        resistorsOn: [false, false, false, false],
        donor: -1,
        recipient: -1
      };
    }
    return simState.strategy === 'passive' ? simState.passive : simState.active;
  }

  function readCellInputs() {
    const vals = [];
    for (let i = 0; i < 4; i++) {
      const v = parseFloat(document.getElementById(`cellV${i}`).value);
      if (isNaN(v) || v < 2.80 || v > 4.20) {
        return { valid: false, error: `Cell ${i + 1} voltage must be between 2.80 V and 4.20 V.` };
      }
      vals.push(Number(v.toFixed(4)));
    }
    const thr = parseFloat(document.getElementById('thresholdInput').value);
    if (isNaN(thr) || thr < 0.005 || thr > 0.25) {
      return { valid: false, error: 'Target ΔV threshold must be between 0.005 V and 0.250 V.' };
    }
    return { valid: true, voltages: vals, threshold: thr };
  }

  function initSimTrackFromInputs() {
    const parsed = readCellInputs();
    const errBox = document.getElementById('simInputError');
    if (!parsed.valid) {
      errBox.textContent = parsed.error;
      errBox.classList.remove('hidden');
      return false;
    }
    errBox.classList.add('hidden');

    simState.strategy = document.getElementById('strategySelect').value;
    simState.speed = document.getElementById('speedSelect').value;
    simState.threshold = parsed.threshold;
    simState.initialVoltages = [...parsed.voltages];

    const initDelta = Math.max(...parsed.voltages) - Math.min(...parsed.voltages);

    simState.passive = {
      voltages: [...parsed.voltages],
      resistorsOn: [false, false, false, false],
      energyLossWh: 0,
      timeSec: 0,
      done: initDelta <= simState.threshold,
      historyTime: [0],
      historyVoltages: parsed.voltages.map(v => [v]),
      historyDeltaV: [Number(initDelta.toFixed(4))]
    };

    simState.active = {
      voltages: [...parsed.voltages],
      donor: -1,
      recipient: -1,
      energyLossWh: 0,
      transferredWh: 0,
      timeSec: 0,
      done: initDelta <= simState.threshold,
      historyTime: [0],
      historyVoltages: parsed.voltages.map(v => [v]),
      historyDeltaV: [Number(initDelta.toFixed(4))]
    };

    return true;
  }

  function stepPassive(dtSec) {
    const p = simState.passive;
    if (p.done) return;

    const vMin = Math.min(...p.voltages);
    const vMax = Math.max(...p.voltages);
    if ((vMax - vMin) <= simState.threshold || p.timeSec >= 240) {
      p.done = true;
      p.resistorsOn.fill(false);
      return;
    }

    p.timeSec = Number((p.timeSec + dtSec).toFixed(1));
    for (let i = 0; i < 4; i++) {
      const diff = p.voltages[i] - vMin;
      if (diff > Math.max(simState.threshold * 0.55, 0.004)) {
        p.resistorsOn[i] = true;
        const drop = Math.min(diff * 0.85, (diff * 0.036 + 0.0022) * dtSec);
        const vOld = p.voltages[i];
        const vNew = Math.max(vMin, vOld - drop);
        p.voltages[i] = Number(vNew.toFixed(4));
        p.energyLossWh += (vOld - vNew) * CELL_CAP_AH;
      } else {
        p.resistorsOn[i] = false;
      }
    }

    const newDelta = Math.max(...p.voltages) - Math.min(...p.voltages);
    p.historyTime.push(p.timeSec);
    p.voltages.forEach((v, idx) => p.historyVoltages[idx].push(v));
    p.historyDeltaV.push(Number(newDelta.toFixed(4)));

    if (newDelta <= simState.threshold || p.timeSec >= 240) {
      p.done = true;
      p.resistorsOn.fill(false);
    }
  }

  function stepActive(dtSec) {
    const a = simState.active;
    if (a.done) return;

    let maxIdx = 0;
    let minIdx = 0;
    for (let i = 1; i < 4; i++) {
      if (a.voltages[i] > a.voltages[maxIdx]) maxIdx = i;
      if (a.voltages[i] < a.voltages[minIdx]) minIdx = i;
    }

    const deltaV = a.voltages[maxIdx] - a.voltages[minIdx];
    if (deltaV <= simState.threshold || maxIdx === minIdx || a.timeSec >= 240) {
      a.done = true;
      a.donor = -1;
      a.recipient = -1;
      return;
    }

    a.timeSec = Number((a.timeSec + dtSec).toFixed(1));
    a.donor = maxIdx;
    a.recipient = minIdx;

    const vOut = Math.min(deltaV * 0.42, (deltaV * 0.062 + 0.0032) * dtSec);
    const vIn = vOut * ACTIVE_EFF;

    a.voltages[maxIdx] = Number((a.voltages[maxIdx] - vOut).toFixed(4));
    a.voltages[minIdx] = Number((a.voltages[minIdx] + vIn).toFixed(4));

    const outWh = vOut * CELL_CAP_AH;
    const inWh = outWh * ACTIVE_EFF;
    a.transferredWh += inWh;
    a.energyLossWh += (outWh - inWh);

    const newDelta = Math.max(...a.voltages) - Math.min(...a.voltages);
    a.historyTime.push(a.timeSec);
    a.voltages.forEach((v, idx) => a.historyVoltages[idx].push(v));
    a.historyDeltaV.push(Number(newDelta.toFixed(4)));

    if (newDelta <= simState.threshold || a.timeSec >= 240) {
      a.done = true;
      a.donor = -1;
      a.recipient = -1;
    }
  }

  function simTick() {
    if (simState.status !== 'running') return;
    const dt = 1.0;

    if (simState.strategy === 'passive') {
      stepPassive(dt);
      if (simState.passive.done) finishSim();
    } else if (simState.strategy === 'active') {
      stepActive(dt);
      if (simState.active.done) finishSim();
    } else {
      stepPassive(dt);
      stepActive(dt);
      if (simState.passive.done && simState.active.done) finishSim();
    }

    renderWorkbench();
    updateTelemetryAndReport();
    renderAllCharts();
  }

  function getSpeedMs() {
    if (simState.speed === 'slow') return 550;
    if (simState.speed === 'fast') return 85;
    return 240;
  }

  function stopTimer() {
    if (simState.timerId !== null) {
      clearInterval(simState.timerId);
      simState.timerId = null;
    }
  }

  function startSim() {
    if (setupState.currentStep < 8) return;
    if (!initSimTrackFromInputs()) return;
    stopTimer();
    simState.status = 'running';
    updateRunButtons();
    updateSetupInstructionBar();
    renderWorkbench();
    updateTelemetryAndReport();
    renderAllCharts();
    simState.timerId = setInterval(simTick, getSpeedMs());
  }

  function pauseSim() {
    if (simState.status !== 'running') return;
    stopTimer();
    simState.status = 'paused';
    updateRunButtons();
    renderWorkbench();
    updateTelemetryAndReport();
  }

  function resumeSim() {
    if (simState.status !== 'paused') return;
    simState.status = 'running';
    updateRunButtons();
    renderWorkbench();
    simState.timerId = setInterval(simTick, getSpeedMs());
  }

  function finishSim() {
    stopTimer();
    simState.status = 'completed';
    updateRunButtons();
    updateSetupInstructionBar();
  }

  function resetSimValues() {
    stopTimer();
    simState.status = 'ready';
    initSimTrackFromInputs();
    updateRunButtons();
    updateSetupInstructionBar();
    renderWorkbench();
    updateTelemetryAndReport();
    renderAllCharts();
  }

  function updateRunButtons() {
    if (setupState.currentStep < 8) return;
    const s = simState.status;
    document.getElementById('startSimBtn').disabled = (s === 'running' || s === 'paused');
    document.getElementById('pauseSimBtn').disabled = (s !== 'running');
    document.getElementById('resumeSimBtn').disabled = (s !== 'paused');
    document.getElementById('resetSimRunBtn').disabled = false;
  }

  /* ==================== 6. TELEMETRY, COMPARISON & REPORT ==================== */
  function updateTelemetryAndReport() {
    const track = getActiveDisplayTrack();
    const vs = track.voltages;
    let maxV = vs[0], maxIdx = 0;
    let minV = vs[0], minIdx = 0;
    vs.forEach((v, i) => {
      if (v > maxV) { maxV = v; maxIdx = i; }
      if (v < minV) { minV = v; minIdx = i; }
    });
    const deltaV = maxV - minV;

    document.getElementById('kpiMaxV').textContent = `${maxV.toFixed(3)} V`;
    document.getElementById('kpiMaxCell').textContent = `Cell ${maxIdx + 1}`;
    document.getElementById('kpiMinV').textContent = `${minV.toFixed(3)} V`;
    document.getElementById('kpiMinCell').textContent = `Cell ${minIdx + 1}`;
    document.getElementById('kpiDeltaV').textContent = `${deltaV.toFixed(3)} V`;
    document.getElementById('kpiTarget').textContent = `Target ≤ ${simState.threshold.toFixed(3)} V`;
    document.getElementById('kpiTime').textContent = `${track.timeSec.toFixed(1)} s`;
    document.getElementById('kpiModeTag').textContent = simState.strategy.toUpperCase();
    document.getElementById('kpiEnergyLoss').textContent = `${track.energyLossWh.toFixed(4)} Wh`;
    document.getElementById('kpiEnergyJ').textContent = `${(track.energyLossWh * 3600).toFixed(1)} J`;

    if (simState.strategy === 'passive') {
      document.getElementById('kpiEff').textContent = '0.0 %';
    } else {
      document.getElementById('kpiEff').textContent = '90.0 %';
    }
    document.getElementById('kpiStatusText').textContent =
      setupState.currentStep < 8 ? 'Setup Pending' :
      simState.status === 'completed' ? 'Balanced ✓' :
      simState.status === 'running' ? 'Balancing...' :
      simState.status === 'paused' ? 'Paused' : 'Ready';

    // Compare Mode side-by-side mini cards
    const cmpSec = document.getElementById('compareLiveSection');
    if (simState.strategy === 'compare' && simState.passive && simState.active) {
      cmpSec.classList.remove('hidden');
      const pDelta = Math.max(...simState.passive.voltages) - Math.min(...simState.passive.voltages);
      const aDelta = Math.max(...simState.active.voltages) - Math.min(...simState.active.voltages);
      document.getElementById('cmpPassiveStats').textContent = `ΔV: ${pDelta.toFixed(3)} V | Loss: ${simState.passive.energyLossWh.toFixed(4)} Wh | ${simState.passive.timeSec.toFixed(0)}s`;
      document.getElementById('cmpActiveStats').textContent = `ΔV: ${aDelta.toFixed(3)} V | Loss: ${simState.active.energyLossWh.toFixed(4)} Wh | ${simState.active.timeSec.toFixed(0)}s`;

      document.getElementById('cmpPassiveCells').innerHTML = simState.passive.voltages.map((v, i) => `
        <div class="sim-mini-cell"><span>C${i + 1}</span><strong>${v.toFixed(3)}V</strong><small>${simState.passive.resistorsOn[i] ? 'Bleed ON' : 'Idle'}</small></div>
      `).join('');

      document.getElementById('cmpActiveCells').innerHTML = simState.active.voltages.map((v, i) => {
        const tag = i === simState.active.donor ? 'Donor' : i === simState.active.recipient ? 'Target' : 'Idle';
        return `<div class="sim-mini-cell"><span>C${i + 1}</span><strong>${v.toFixed(3)}V</strong><small>${tag}</small></div>`;
      }).join('');
    } else {
      cmpSec.classList.add('hidden');
    }

    // Observation Table
    const tbody = document.getElementById('obsTableBody');
    const thead = document.getElementById('obsTableHead');

    if (simState.strategy === 'compare' && simState.passive && simState.active) {
      thead.innerHTML = '<th>Cell #</th><th>Initial (V)</th><th>Passive Final (V)</th><th>Active Final (V)</th><th>Energy Saved Advantage</th>';
      tbody.innerHTML = simState.initialVoltages.map((initV, i) => {
        const pv = simState.passive.voltages[i];
        const av = simState.active.voltages[i];
        return `
          <tr>
            <td><strong>Cell ${i + 1}</strong></td>
            <td>${initV.toFixed(3)} V</td>
            <td>${pv.toFixed(3)} V (${(pv - initV >= 0 ? '+' : '')}${(pv - initV).toFixed(3)})</td>
            <td>${av.toFixed(3)} V (${(av - initV >= 0 ? '+' : '')}${(av - initV).toFixed(3)})</td>
            <td>+${((av - pv) * 1000).toFixed(1)} mV higher</td>
          </tr>
        `;
      }).join('');
    } else {
      thead.innerHTML = '<th>Cell #</th><th>Initial Voltage (V)</th><th>Current / Final Voltage (V)</th><th>Net Change (&Delta;V)</th><th>SOC (%)</th><th>Status</th>';
      tbody.innerHTML = simState.initialVoltages.map((initV, i) => {
        const curV = vs[i];
        const diff = curV - initV;
        const soc = Math.max(0, Math.min(100, ((curV - 3.0) / 1.2) * 100));
        const st = deltaV <= simState.threshold ? 'Balanced' : (curV >= maxV - 0.04 ? 'High' : curV <= minV + 0.04 ? 'Low' : 'Normal');
        return `
          <tr>
            <td><strong>Cell ${i + 1}</strong></td>
            <td>${initV.toFixed(3)} V</td>
            <td>${curV.toFixed(3)} V</td>
            <td>${diff >= 0 ? '+' : ''}${diff.toFixed(3)} V</td>
            <td>${soc.toFixed(1)} %</td>
            <td><strong>${st}</strong></td>
          </tr>
        `;
      }).join('');
    }

    // Auto Summary Text
    const sumEl = document.getElementById('obsSummaryText');
    const initSpread = Math.max(...simState.initialVoltages) - Math.min(...simState.initialVoltages);
    if (setupState.currentStep < 8) {
      sumEl.textContent = 'Arrange the 6 instruments from the equipment line onto the 2D workbench and connect all 4 leads to begin live monitoring.';
    } else if (simState.status === 'ready') {
      sumEl.innerHTML = `Ready with initial spread <strong>${initSpread.toFixed(3)} V</strong>. Click <strong>Start Monitoring</strong> to observe ${simState.strategy} cell balancing.`;
    } else if (simState.strategy === 'compare') {
      sumEl.innerHTML = `<strong>Comparison Result:</strong> Passive Balancing dissipated <strong>${simState.passive.energyLossWh.toFixed(4)} Wh</strong> as heat in <strong>${simState.passive.timeSec.toFixed(1)} s</strong> (converging down toward V<sub>min</sub>), whereas Active Balancing transferred <strong>${simState.active.transferredWh.toFixed(4)} Wh</strong> with only <strong>${simState.active.energyLossWh.toFixed(4)} Wh</strong> loss in <strong>${simState.active.timeSec.toFixed(1)} s</strong>.`;
    } else if (simState.strategy === 'passive') {
      sumEl.innerHTML = `<strong>Passive Balancing:</strong> Bleed resistors dissipated excess energy from higher cells, reducing &Delta;V from <strong>${initSpread.toFixed(3)} V</strong> to <strong>${deltaV.toFixed(3)} V</strong> in <strong>${track.timeSec.toFixed(1)} s</strong> with <strong>${track.energyLossWh.toFixed(4)} Wh</strong> (${(track.energyLossWh * 3600).toFixed(1)} J) lost as heat.`;
    } else {
      sumEl.innerHTML = `<strong>Active Balancing:</strong> Bidirectional DC-DC shuttle transferred <strong>${simState.active.transferredWh.toFixed(4)} Wh</strong> from donor cells to recipient cells at 90% efficiency, reducing &Delta;V from <strong>${initSpread.toFixed(3)} V</strong> to <strong>${deltaV.toFixed(3)} V</strong> in <strong>${track.timeSec.toFixed(1)} s</strong>.`;
    }
  }

  /* ==================== 7. CUSTOM OFFLINE 2D CANVAS CHARTS ==================== */
  function prepareCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 420));
    const h = 210;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function drawLineChart(canvasId, xLabels, series, yMin, yMax, yUnit) {
    const prep = prepareCanvas(canvasId);
    if (!prep) return;
    const { ctx, w, h } = prep;
    const pad = { top: 28, right: 16, bottom: 28, left: 46 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;

    // Grid & Y ticks
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#64748b';
    ctx.font = '10px Segoe UI, sans-serif';
    for (let g = 0; g <= 4; g++) {
      const yy = pad.top + (ph * g) / 4;
      const val = yMax - ((yMax - yMin) * g) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.left, yy);
      ctx.lineTo(w - pad.right, yy);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(2) + yUnit, pad.left - 5, yy + 3);
    }

    // X-axis label
    const maxTime = xLabels.length > 1 ? xLabels[xLabels.length - 1] : 1;
    ctx.textAlign = 'center';
    ctx.fillText(`0s`, pad.left, h - 8);
    ctx.fillText(`${Math.round(maxTime / 2)}s`, pad.left + pw / 2, h - 8);
    ctx.fillText(`${Math.round(maxTime)}s`, w - pad.right - 8, h - 8);

    // Legend
    let lx = pad.left;
    series.forEach(s => {
      ctx.fillStyle = s.color;
      ctx.fillRect(lx, 8, 10, 10);
      ctx.fillStyle = '#1e293b';
      ctx.textAlign = 'left';
      ctx.fillText(s.label, lx + 14, 16);
      lx += ctx.measureText(s.label).width + 26;
    });

    // Series paths
    series.forEach(s => {
      if (!s.data || s.data.length === 0) return;
      ctx.save();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2.2;
      if (s.dashed) ctx.setLineDash([5, 4]);
      ctx.beginPath();
      s.data.forEach((val, idx) => {
        const x = s.data.length === 1 ? pad.left : pad.left + (idx / (s.data.length - 1)) * pw;
        const norm = (val - yMin) / Math.max(0.001, yMax - yMin);
        const y = pad.top + ph - Math.max(0, Math.min(1, norm)) * ph;
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      ctx.restore();
    });
  }

  function drawEnergyBarChart() {
    const prep = prepareCanvas('chartEnergy');
    if (!prep) return;
    const { ctx, w, h } = prep;
    const pad = { top: 24, right: 16, bottom: 36, left: 48 };
    const pw = w - pad.left - pad.right;
    const ph = h - pad.top - pad.bottom;

    const pLoss = simState.passive ? simState.passive.energyLossWh : 0;
    const aLoss = simState.active ? simState.active.energyLossWh : 0;
    const aXfer = simState.active ? simState.active.transferredWh : 0;
    const maxVal = Math.max(0.05, pLoss, aLoss, aXfer) * 1.18;

    ctx.strokeStyle = '#e2e8f0';
    ctx.fillStyle = '#64748b';
    ctx.font = '10px Segoe UI, sans-serif';
    for (let g = 0; g <= 4; g++) {
      const yy = pad.top + (ph * g) / 4;
      const val = maxVal - (maxVal * g) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.left, yy);
      ctx.lineTo(w - pad.right, yy);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.fillText(val.toFixed(3), pad.left - 5, yy + 3);
    }

    const bars = [
      { label: 'Passive Heat Loss', val: pLoss, color: '#ff6600' },
      { label: 'Active Loss', val: aLoss, color: '#0284c7' },
      { label: 'Active Transferred', val: aXfer, color: '#10b981' }
    ];
    const slotW = pw / bars.length;
    const barW = Math.min(54, slotW * 0.52);

    bars.forEach((b, idx) => {
      const cx = pad.left + slotW * idx + slotW / 2;
      const bh = (b.val / maxVal) * ph;
      const by = pad.top + ph - bh;
      ctx.fillStyle = b.color;
      ctx.fillRect(cx - barW / 2, by, barW, bh);

      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.font = 'bold 10px Consolas, monospace';
      ctx.fillText(b.val.toFixed(3) + ' Wh', cx, Math.max(14, by - 5));

      ctx.font = '10px Segoe UI, sans-serif';
      ctx.fillStyle = '#334155';
      ctx.fillText(b.label, cx, h - 14);
    });
  }

  function renderAllCharts() {
    const track = getActiveDisplayTrack();
    const tAxis = track.historyTime || [0];
    const colors = ['#003366', '#ff6600', '#10b981', '#0284c7'];
    const vSeries = [0, 1, 2, 3].map(i => ({
      label: `C${i + 1}`,
      color: colors[i],
      data: (track.historyVoltages && track.historyVoltages[i]) ? track.historyVoltages[i] : [simState.initialVoltages[i]]
    }));
    drawLineChart('chartVoltages', tAxis, vSeries, 2.8, 4.25, 'V');

    const dSeries = [];
    if (simState.strategy === 'passive' || simState.strategy === 'compare') {
      dSeries.push({ label: 'Passive ΔV', color: '#ff6600', data: simState.passive ? simState.passive.historyDeltaV : [0] });
    }
    if (simState.strategy === 'active' || simState.strategy === 'compare') {
      dSeries.push({ label: 'Active ΔV', color: '#003366', data: simState.active ? simState.active.historyDeltaV : [0] });
    }
    const maxLen = Math.max(...dSeries.map(s => s.data.length), 2);
    dSeries.push({ label: 'Threshold', color: '#10b981', dashed: true, data: new Array(maxLen).fill(simState.threshold) });
    const longestT = (simState.passive && simState.active && simState.passive.historyTime.length >= simState.active.historyTime.length)
      ? simState.passive.historyTime
      : (simState.active ? simState.active.historyTime : [0]);
    const maxDv = Math.max(0.1, ...dSeries.flatMap(s => s.data)) * 1.1;
    drawLineChart('chartDeltaV', longestT, dSeries, 0, maxDv, 'V');

    drawEnergyBarChart();
  }

  /* ==================== 8. FEEDBACK & EVENT BINDINGS ==================== */
  function initFeedback() {
    const labels = {
      1: '1 / 5 — Needs Improvement',
      2: '2 / 5 — Fair',
      3: '3 / 5 — Good',
      4: '4 / 5 — Very Good',
      5: '5 / 5 — Excellent'
    };

    document.querySelectorAll('.star-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const r = parseInt(btn.dataset.rating, 10);
        document.getElementById('fbRatingValue').value = String(r);
        document.getElementById('starRatingLabel').textContent = labels[r];
        document.querySelectorAll('.star-btn').forEach(s => {
          s.classList.toggle('active', parseInt(s.dataset.rating, 10) <= r);
        });
      });
    });

    document.getElementById('feedbackForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fbStudentName').value.trim();
      const email = document.getElementById('fbEmail').value.trim();
      const rating = document.getElementById('fbRatingValue').value;
      const learned = document.getElementById('fbLearned').value.trim();
      const err = document.getElementById('fbErrorMsg');

      if (!name || !learned) {
        err.textContent = 'Please enter your name and key learning observations before submitting.';
        err.classList.remove('hidden');
        return;
      }
      err.classList.add('hidden');
      document.getElementById('feedbackForm').classList.add('hidden');
      document.getElementById('feedbackConfirmation').classList.remove('hidden');
      document.getElementById('feedbackSummaryDetails').innerHTML =
        `<strong>Student:</strong> ${name}${email ? ` (${email})` : ''} &bull; <strong>Rating:</strong> ${rating}/5<br/><strong>Takeaway:</strong> "${learned}"`;
    });

    document.getElementById('submitAnotherFbBtn').addEventListener('click', () => {
      document.getElementById('feedbackForm').reset();
      document.getElementById('fbRatingValue').value = '5';
      document.getElementById('starRatingLabel').textContent = labels[5];
      document.querySelectorAll('.star-btn').forEach(s => s.classList.add('active'));
      document.getElementById('feedbackConfirmation').classList.add('hidden');
      document.getElementById('feedbackForm').classList.remove('hidden');
    });
  }

  function initSimEvents() {
    document.getElementById('resetSetupBtn').addEventListener('click', resetFullSetup);
    document.getElementById('startSimBtn').addEventListener('click', startSim);
    document.getElementById('pauseSimBtn').addEventListener('click', pauseSim);
    document.getElementById('resumeSimBtn').addEventListener('click', resumeSim);
    document.getElementById('resetSimRunBtn').addEventListener('click', resetSimValues);

    document.getElementById('strategySelect').addEventListener('change', () => {
      if (simState.status === 'ready') {
        initSimTrackFromInputs();
        renderWorkbench();
        updateTelemetryAndReport();
        renderAllCharts();
      }
    });

    document.getElementById('presetSelect').addEventListener('change', (e) => {
      const val = e.target.value;
      if (PRESETS[val]) {
        PRESETS[val].forEach((v, i) => {
          document.getElementById(`cellV${i}`).value = v.toFixed(2);
        });
        if (simState.status === 'ready') {
          initSimTrackFromInputs();
          renderWorkbench();
          updateTelemetryAndReport();
          renderAllCharts();
        }
      }
    });

    [0, 1, 2, 3].forEach(i => {
      document.getElementById(`cellV${i}`).addEventListener('input', () => {
        document.getElementById('presetSelect').value = 'custom';
        if (simState.status === 'ready') {
          initSimTrackFromInputs();
          renderWorkbench();
          updateTelemetryAndReport();
          renderAllCharts();
        }
      });
    });

    document.getElementById('thresholdInput').addEventListener('change', () => {
      if (simState.status === 'ready') {
        initSimTrackFromInputs();
        renderWorkbench();
        updateTelemetryAndReport();
        renderAllCharts();
      }
    });

    document.getElementById('speedSelect').addEventListener('change', (e) => {
      simState.speed = e.target.value;
      if (simState.status === 'running') {
        stopTimer();
        simState.timerId = setInterval(simTick, getSpeedMs());
      }
    });

    window.addEventListener('resize', () => {
      if (!document.getElementById('section-simulation').classList.contains('hidden')) {
        renderAllCharts();
      }
    });
  }

  /* ==================== 9. INITIALIZATION ==================== */
  window.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    renderQuiz('pretestForm', PRETEST_QUESTIONS, 'pre');
    renderQuiz('posttestForm', POSTTEST_QUESTIONS, 'post');

    document.getElementById('submitPretestBtn').addEventListener('click', () => {
      gradeQuiz(PRETEST_QUESTIONS, 'pre', 'pretestScoreBanner', 'pretestScoreText', 'pretestScoreBadge');
    });
    document.getElementById('resetPretestBtn').addEventListener('click', () => {
      resetQuiz('pretestForm', PRETEST_QUESTIONS, 'pre', 'pretestScoreBanner');
    });
    document.getElementById('submitPosttestBtn').addEventListener('click', () => {
      gradeQuiz(POSTTEST_QUESTIONS, 'post', 'posttestScoreBanner', 'posttestScoreText', 'posttestScoreBadge');
    });
    document.getElementById('resetPosttestBtn').addEventListener('click', () => {
      resetQuiz('posttestForm', POSTTEST_QUESTIONS, 'post', 'posttestScoreBanner');
    });

    initFeedback();
    initSimEvents();
    initSimTrackFromInputs();
    updateSetupInstructionBar();
    renderEquipmentLineup();
    renderWorkbench();
    updateTelemetryAndReport();
    renderAllCharts();
  });
})();
