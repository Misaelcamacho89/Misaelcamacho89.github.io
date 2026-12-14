const translations = {
  es: {
    "page.title": "Portafolio — Misael Camacho",
    "nav.brand": "Portafolio · Misael Camacho",
    "hero.title": "Portafolio de Proyectos",
    "hero.sub": "Estudiante de último semestre de Ingeniería en Computación (CUCEI) · Guadalajara, Jalisco",
    "hero.description": "Aquí puedes ver y probar directamente mis cuatro proyectos académicos sin descargar ni instalar nada.",
    "projects.title": "Proyectos Académicos",
    "projects.badge": "Proyecto escolar",
    "projects.btnDemo": "Probar demo",
    "projects.btnLive": "Abrir app",
    "projects.btnTab": "Abrir aparte ↗",
    "p1.title": "Gestión de procesos de Linux en Python",
    "p1.btnSim": "Probar simulador",
    "p1.btnShots": "Capturas (4)",
    "p1.desc": "Gestor de tareas y procesos por consola con cola de concurrencia configurable, cancelación, control remoto por red TCP y bitácora de eventos.",
    "p2.title": "Sistema de Gestión de Biblioteca",
    "p2.desc": "Sistema web para administrar libros, alumnos, profesores y préstamos por roles, con cálculo automático de multas por retraso, correo y comprobante PDF.",
    "p3.title": "Sistema de ventas de ropa",
    "p3.desc": "Aplicación web de punto de venta e inventario con carrito, validación de stock, descuentos automáticos, clientes, proveedores y 12 reportes de ventas.",
    "p4.meta": "Máquina de Mealy",
    "p4.btnPlay": "Probar juego",
    "p4.desc": "Mascota virtual interactiva estilo Pokémon basada en un autómata finito con salida (Máquina de Mealy) de 10 estados y 10 entradas con sprites pixel art."
  },
  en: {
    "page.title": "Portfolio — Misael Camacho",
    "nav.brand": "Portfolio · Misael Camacho",
    "hero.title": "Project Portfolio",
    "hero.sub": "Final-Semester Computer Engineering Student (CUCEI) · Guadalajara, Jalisco",
    "hero.description": "Here you can explore and test my four academic projects directly in your browser without downloading or installing anything.",
    "projects.title": "Academic Projects",
    "projects.badge": "Academic project",
    "projects.btnDemo": "Launch demo",
    "projects.btnLive": "Open app",
    "projects.btnTab": "Open in new tab ↗",
    "p1.title": "Linux Process Manager in Python",
    "p1.btnSim": "Run simulator",
    "p1.btnShots": "Screenshots (4)",
    "p1.desc": "Console job and process manager featuring a configurable-concurrency queue, cancellation, TCP network control, and event logging.",
    "p2.title": "Library Management System",
    "p2.desc": "Web system to manage books, students, professors, and loans by role, with automatic overdue fine calculation, email notices, and PDF receipts.",
    "p3.title": "Clothing Sales System",
    "p3.desc": "Point-of-sale and inventory web app featuring a cart, stock validation, automatic discounts, customers, suppliers, and 12 sales reports.",
    "p4.meta": "Mealy Machine",
    "p4.btnPlay": "Play demo",
    "p4.desc": "Interactive Pokémon-style virtual pet modeled as a 10-state, 10-input Mealy finite-state machine with pixel art sprites."
  }
};

let currentLang = "es";

const langToggle = document.getElementById("lang-toggle");
const modal = document.getElementById("demo-modal");
const modalTitle = document.getElementById("modal-title");
const modalSubtitle = document.getElementById("modal-subtitle");
const modalBody = document.getElementById("modal-body");
const modalExtLink = document.getElementById("modal-external-link");
const modalClose = document.getElementById("modal-close");

let simInterval = null;

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = translations[lang];
  if (dict["page.title"]) {
    document.title = dict["page.title"];
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  if (langToggle) {
    langToggle.textContent = lang === "es" ? "EN" : "ES";
  }
}

if (langToggle) {
  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "es" ? "en" : "es");
  });
}

/* Modal & Interactive Project Demos */
function closeModal() {
  if (simInterval) {
    clearInterval(simInterval);
    simInterval = null;
  }
  modal.setAttribute("hidden", "");
  modalBody.innerHTML = "";
  document.body.style.overflow = "";
}

function openModal(mode) {
  if (simInterval) {
    clearInterval(simInterval);
    simInterval = null;
  }
  const isEn = currentLang === "en";

  if (mode === "mistrapitos-demo") {
    modalTitle.textContent = isEn ? "Clothing Sales System (MisTrapitos) — Live App" : "Sistema de ventas de ropa (MisTrapitos) — App en Vivo";
    modalSubtitle.textContent = isEn ? "Full interactive frontend running in your browser with localStorage persistence." : "Aplicación web completa ejecutándose en vivo en tu navegador.";
    modalExtLink.href = "demos/mistrapitos/index.html";
    modalExtLink.removeAttribute("hidden");
    modalBody.innerHTML = `<iframe class="demo-iframe" src="demos/mistrapitos/index.html" title="MisTrapitos Live Demo"></iframe>`;
  } else if (mode === "pibble-demo") {
    modalTitle.textContent = isEn ? "Pibble: The Incredible Dog — Mealy Machine Demo" : "Pibble: The Incredible Dog — Demo Máquina de Mealy";
    modalSubtitle.textContent = isEn ? "Interactive port using the real 10×10 transition/output matrices and pixel art sprites." : "Versión web interactiva con las matrices reales de 10×10 y sprites pixel art originales.";
    modalExtLink.href = "demos/pibble/index.html";
    modalExtLink.removeAttribute("hidden");
    modalBody.innerHTML = `<iframe class="demo-iframe" src="demos/pibble/index.html" title="Pibble Interactive Demo"></iframe>`;
  } else if (mode === "biblioteca-demo") {
    modalTitle.textContent = isEn ? "Library Management System — Interactive Demo" : "Sistema de Gestión de Biblioteca — Demo Interactiva";
    modalSubtitle.textContent = isEn ? "Original uses DB credentials; quick-login buttons are enabled here so anyone can test Admin / Regular roles." : "El sistema original valida credenciales en BD; aquí se habilitaron botones rápidos para probar los roles Admin / Regular.";
    modalExtLink.href = "demos/biblioteca/index.html";
    modalExtLink.removeAttribute("hidden");
    modalBody.innerHTML = `<iframe class="demo-iframe" src="demos/biblioteca/index.html" title="Biblioteca Interactive Demo"></iframe>`;
  } else if (mode === "qumplidor-shots") {
    modalTitle.textContent = isEn ? "Q-umplidor — Real Execution Screenshots" : "Q-umplidor — Capturas Reales de Ejecución";
    modalSubtitle.textContent = isEn ? "Captured from the Python Linux job runner & TCP client-server validation." : "Capturas reales del gestor de procesos en Linux y comunicación cliente-servidor TCP.";
    modalExtLink.setAttribute("hidden", "");

    const shots = [
      {
        src: "assets/screenshots/q-umplidor/operacion-arranque-servidor.png",
        es: "Arranque del servidor TCP con generación de clave de acceso y tiempo de inactividad.",
        en: "TCP server startup generating a session access key and inactivity timeout."
      },
      {
        src: "assets/screenshots/q-umplidor/operacion-consulta-local.png",
        es: "Consulta local de la cola (`queue`) mostrando ID, estado RUNNING, salida y tiempo restante.",
        en: "Local queue status (`queue`) showing job ID, RUNNING state, output path, and remaining time."
      },
      {
        src: "assets/screenshots/q-umplidor/operacion-descubrimiento-cliente.png",
        es: "Cliente remoto descubriendo el servidor en red e ingresando clave de acceso.",
        en: "Remote client discovering the server over the network and authenticating with access key."
      },
      {
        src: "assets/screenshots/q-umplidor/operacion-envio-remoto.png",
        es: "Menú de comandos y envío de tarea remota (`queue sleep 200`) desde el cliente.",
        en: "Command menu and remote job submission (`queue sleep 200`) from the network client."
      }
    ];

    modalBody.innerHTML = `
      <div class="shots-grid">
        ${shots.map(s => `
          <figure class="shot-card" style="margin:0">
            <img src="${s.src}" alt="${isEn ? s.en : s.es}" />
            <figcaption class="shot-caption">${isEn ? s.en : s.es}</figcaption>
          </figure>
        `).join("")}
      </div>
    `;
  } else if (mode === "qumplidor-sim") {
    modalTitle.textContent = isEn ? "Q-umplidor — Interactive Process Queue Simulator" : "Q-umplidor — Simulador Interactivo de Cola de Procesos";
    modalSubtitle.textContent = isEn ? "Try real Q-umplidor commands (concurrency limit, queue, cancel, event log)." : "Prueba los comandos reales de Q-umplidor (concurrencia, cola, cancelación y bitácora).";
    modalExtLink.setAttribute("hidden", "");
    mountQumplidorSimulator(isEn);
  }

  modal.removeAttribute("hidden");
  document.body.style.overflow = "hidden";
}

function mountQumplidorSimulator(isEn) {
  const simState = {
    startedAt: Date.now(),
    limit: 2,
    capacity: 5,
    graceSec: 2,
    maxTimeSec: 0,
    nextDirectId: 1,
    nextQueueId: 1,
    directJobs: [], // Avance 01: sleep N &, ejecutar ... &
    queueJobs: [],  // Avance 02: queue ...
    events: []
  };

  function logEvent(event, jobId = null, details = {}) {
    const ts = new Date().toISOString();
    simState.events.push({ ts, event, job_id: jobId, details });
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    return `${h}h ${String(m).padStart(2, "0")}m ${String(rem).padStart(2, "0")}s`;
  }

  function parseSleepSeconds(cmd) {
    const m = cmd.match(/^sleep\s+(\d+)/i);
    if (m) return Math.min(60, Math.max(1, parseInt(m[1], 10)));
    return 1;
  }

  function simulateOutput(cmd) {
    if (/^echo\s+/i.test(cmd)) {
      return { stdout: cmd.replace(/^echo\s+/i, "").replace(/^["']|["']$/g, "") + "\n", stderr: "", exitCode: 0 };
    }
    if (/^sleep\s+/i.test(cmd)) {
      return { stdout: "", stderr: "", exitCode: 0 };
    }
    if (/^(ls|pwd|whoami|uname|date)/i.test(cmd)) {
      const outputs = {
        ls: "construir.sh  data  docs  README.md  src  validar.sh\n",
        pwd: "/home/misael/Q-umplidor\n",
        whoami: "misael\n",
        uname: "Linux ubuntu-wsl2 5.15.153.1-microsoft-standard-WSL2 x86_64 GNU/Linux\n",
        date: new Date().toString() + "\n"
      };
      const key = cmd.trim().split(/\s+/)[0].toLowerCase();
      return { stdout: outputs[key] || "", stderr: "", exitCode: 0 };
    }
    return {
      stdout: `[sim] Executed "${cmd}" successfully.\n`,
      stderr: "",
      exitCode: 0
    };
  }

  function dispatchQueue() {
    let running = simState.queueJobs.filter(j => j.status === "RUNNING").length;
    for (const job of simState.queueJobs) {
      if (running >= simState.limit) break;
      if (job.status === "QUEUED") {
        job.status = "RUNNING";
        job.startedAt = Date.now();
        const simRes = simulateOutput(job.cmd);
        job.stdout = simRes.stdout;
        job.stderr = simRes.stderr;
        job.exitCode = simRes.exitCode;
        running++;
        logEvent("JOB_STARTED", job.id, { comando: job.cmd });
      }
    }
  }

  modalBody.innerHTML = `
    <div class="sim-container">
      <div class="sim-quick-cmds">
        <span class="sim-label">${isEn ? "Quick commands:" : "Comandos rápidos:"}</span>
        <button type="button" class="cmd-pill" data-cmd="help">help</button>
        <button type="button" class="cmd-pill" data-cmd="sleep 6 &amp;">sleep 6 &amp;</button>
        <button type="button" class="cmd-pill" data-cmd="listar">listar</button>
        <button type="button" class="cmd-pill" data-cmd="queue sleep 8">queue sleep 8</button>
        <button type="button" class="cmd-pill" data-cmd="queue echo Hola Linux">queue echo Hola Linux</button>
        <button type="button" class="cmd-pill" data-cmd="queue">queue</button>
        <button type="button" class="cmd-pill" data-cmd="salida 1">salida 1</button>
        <button type="button" class="cmd-pill" data-cmd="limite 1">limite 1</button>
        <button type="button" class="cmd-pill" data-cmd="politica">politica</button>
        <button type="button" class="cmd-pill" data-cmd="eventos">eventos</button>
        <button type="button" class="cmd-pill" data-cmd="recursos">recursos</button>
        <button type="button" class="cmd-pill" data-cmd="salud">salud</button>
      </div>
      <div id="sim-out" class="sim-output"></div>
      <form id="sim-form" class="sim-form">
        <span class="sim-prompt">Q-umplidor&gt;</span>
        <input id="sim-in" class="sim-input" type="text" autocomplete="off" placeholder="${isEn ? 'Type any command (e.g. help, sleep 5 &, queue echo hi, salud)...' : 'Escribe cualquier comando (ej. help, sleep 5 &, queue echo hola, salud)...'}" />
        <button type="submit" class="btn btn-primary btn-sm">${isEn ? "Run" : "Ejecutar"}</button>
      </form>
    </div>
  `;

  const out = document.getElementById("sim-out");
  const form = document.getElementById("sim-form");
  const input = document.getElementById("sim-in");

  function appendLine(text, cls = "") {
    const div = document.createElement("div");
    if (cls) div.className = cls;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function printHelp() {
    appendLine(
      "Comandos disponibles:\n" +
      "  sleep <segundos>      Ejecutar una espera en primer plano.\n" +
      "  sleep <segundos> &    Ejecutar un trabajo en segundo plano.\n" +
      "  ejecutar <prog> &     Ejecutar un programa en segundo plano.\n" +
      "  estado <id>           Consultar el estado de un trabajo.\n" +
      "  listar                Listar los trabajos registrados.\n" +
      "  codigo <id>           Consultar el código de salida.\n" +
      "  cancelar <id>         Cancelar un trabajo en ejecución.\n" +
      "\n-------------------- AVANCE 02 --------------------\n\n" +
      "  queue <comando>       Ejecutar echo, sleep (&) o un programa en cola.\n" +
      "  queue                 Mostrar la cola de trabajos.\n" +
      "  queue clear           Quitar de la cola los trabajos terminados y sus salidas.\n" +
      "  queue cancelar <id>   Cancelar un trabajo de la cola.\n" +
      "  salida <id>           Mostrar la salida estándar (stdout) de un trabajo de la cola.\n" +
      "  errores <id>          Mostrar la salida de error (stderr) de un trabajo de la cola.\n" +
      "  limite                Ver el límite de concurrencia.\n" +
      "  limite <N>            Cambiar el límite de concurrencia.\n" +
      "  politica              Ver la política de escalamiento (SIGTERM -> SIGKILL).\n" +
      "  eventos               Consultar la bitácora de eventos.\n" +
      "  eventos <id>          Consulta solo los eventos del ID especificado.\n" +
      "  recursos              Revisar procesos y archivos que siguen en uso.\n" +
      "  salud                 Ver el resumen de salud del servicio.\n" +
      "  help                  Mostrar esta ayuda.\n" +
      "  clear                 Limpiar consola.",
      "sim-line-muted"
    );
  }

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;
    appendLine(`Q-umplidor> ${cmd}`, "sim-line-cmd");

    const parts = cmd.split(/\s+/);
    const head = parts[0].toLowerCase();

    if (head === "clear") {
      out.innerHTML = "";
      return;
    }

    if (head === "help") {
      if (parts.length !== 1) {
        appendLine("help: no acepta argumentos. Uso: help", "sim-line-warn");
      } else {
        printHelp();
      }
      return;
    }

    if (head === "sleep") {
      const isBg = parts.length === 3 && parts[2] === "&";
      if (parts.length === 1 || (parts.length === 2 && parts[1] === "&")) {
        appendLine("sleep: faltan los segundos. Uso: sleep <segundos> o sleep <segundos> &", "sim-line-warn");
        return;
      }
      if (parts.length > 3 || (parts.length === 3 && parts[2] !== "&")) {
        appendLine("sleep: argumentos incorrectos. Uso: sleep <segundos> o sleep <segundos> &", "sim-line-warn");
        return;
      }
      const sec = parseInt(parts[1], 10);
      if (isNaN(sec) || sec < 0) {
        appendLine("sleep: los segundos deben ser un entero no negativo", "sim-line-warn");
        return;
      }
      if (!isBg) {
        const clamped = Math.min(3, sec);
        appendLine(`(espera en primer plano simulada: ${sec}s -> completada)`, "sim-line-ok");
      } else {
        const id = simState.nextDirectId++;
        simState.directJobs.push({
          id,
          comando: cmd,
          status: sec === 0 ? "Terminado" : "En ejecución",
          remaining: sec,
          elapsed: 0,
          exitCode: sec === 0 ? 0 : null,
          canceled: false
        });
        appendLine(`ID: [${id}]`, "sim-line-ok");
      }
      return;
    }

    if (head === "ejecutar") {
      if (parts.length < 3 || parts[parts.length - 1] !== "&") {
        appendLine("ejecutar: uso: ejecutar <programa> [argumentos] &", "sim-line-warn");
        return;
      }
      const id = simState.nextDirectId++;
      simState.directJobs.push({
        id,
        comando: cmd,
        status: "En ejecución",
        remaining: 3,
        elapsed: 0,
        exitCode: null,
        canceled: false
      });
      appendLine(`ID: [${id}]`, "sim-line-ok");
      return;
    }

    if (head === "listar") {
      if (parts.length !== 1) {
        appendLine("listar: no acepta argumentos. Uso: listar", "sim-line-warn");
        return;
      }
      if (simState.directJobs.length === 0) {
        appendLine("No hay trabajos registrados", "sim-line-muted");
        return;
      }
      appendLine("ID   ESTADO               TIEMPO   COMANDO", "sim-line-muted");
      simState.directJobs.forEach(j => {
        appendLine(
          `${String(j.id).padEnd(5)}${j.status.padEnd(21)}${`${j.elapsed}s`.padEnd(9)}${j.comando}`,
          j.canceled ? "sim-line-warn" : "sim-line-ok"
        );
      });
      return;
    }

    if (head === "estado") {
      const id = parseInt(parts[1], 10);
      const job = simState.directJobs.find(j => j.id === id);
      if (!job) {
        appendLine(`estado: no existe el trabajo [${parts[1] || ""}]`, "sim-line-warn");
      } else {
        appendLine(`[${job.id}] ${job.comando} -> ${job.status} (${job.elapsed}s)`, "sim-line-ok");
      }
      return;
    }

    if (head === "codigo") {
      if (parts.length !== 2) {
        appendLine("codigo: uso: codigo <id>", "sim-line-warn");
        return;
      }
      const id = parseInt(parts[1], 10);
      const job = simState.directJobs.find(j => j.id === id);
      if (!job) {
        appendLine(`codigo: no existe el trabajo [${parts[1]}]`, "sim-line-warn");
      } else if (job.status === "En ejecución") {
        appendLine(`codigo: el trabajo [${id}] todavía está en ejecución, no tiene código de salida`, "sim-line-warn");
      } else {
        appendLine(`codigo: el trabajo [${id}] terminó con código de salida ${job.exitCode ?? 0}`, "sim-line-ok");
      }
      return;
    }

    if (head === "cancelar") {
      if (parts.length !== 2) {
        appendLine("cancelar: uso: cancelar <id>", "sim-line-warn");
        return;
      }
      const id = parseInt(parts[1], 10);
      const job = simState.directJobs.find(j => j.id === id);
      if (!job) {
        appendLine(`cancelar: no existe el trabajo [${parts[1]}]`, "sim-line-warn");
      } else if (job.status !== "En ejecución") {
        appendLine(`cancelar: el trabajo [${id}] ya terminó (${job.status})`, "sim-line-muted");
      } else {
        job.canceled = true;
        job.status = "Cancelado";
        job.exitCode = -15;
        appendLine(`Trabajo [${id}] cancelado`, "sim-line-warn");
      }
      return;
    }

    if (head === "limite") {
      if (parts.length === 1) {
        appendLine(`Límite de concurrencia actual: ${simState.limit}`, "sim-line-ok");
      } else if (parts.length === 2) {
        const n = parseInt(parts[1], 10);
        if (isNaN(n) || n < 1 || n > 10) {
          appendLine("limite: debe ser un entero entre 1 y 10.", "sim-line-warn");
        } else {
          simState.limit = n;
          logEvent("LIMIT_CHANGED", null, { limite: n });
          dispatchQueue();
          appendLine(`Límite de concurrencia actualizado a ${n}`, "sim-line-ok");
        }
      } else {
        appendLine("limite: uso: limite [N]", "sim-line-warn");
      }
      return;
    }

    if (head === "politica") {
      if (parts.length !== 1) {
        appendLine("politica: no acepta argumentos. Uso: politica", "sim-line-warn");
        return;
      }
      appendLine(
        `Política de escalamiento (RF-30):\n` +
        `  1. SIGTERM al grupo de procesos\n` +
        `  2. Tiempo de gracia (Q_GRACIA_SIGTERM): ${simState.graceSec}s\n` +
        `  3. SIGKILL forzado si sigue activo\n` +
        `  Tiempo máximo en ejecución (Q_TIEMPO_MAXIMO): ${simState.maxTimeSec === 0 ? "sin límite" : simState.maxTimeSec + "s"}`,
        "sim-line-ok"
      );
      return;
    }

    if (head === "eventos") {
      if (parts.length > 2) {
        appendLine("eventos: argumentos incorrectos. Uso: eventos [id]", "sim-line-warn");
        return;
      }
      let list = simState.events;
      if (parts.length === 2) {
        const fid = parseInt(parts[1], 10);
        if (isNaN(fid)) {
          appendLine("eventos: el ID debe ser un número", "sim-line-warn");
          return;
        }
        list = list.filter(ev => ev.job_id === fid);
      }
      if (list.length === 0) {
        appendLine("No hay eventos registrados", "sim-line-muted");
      } else {
        list.slice(-20).forEach(ev => {
          appendLine(`${ev.ts} | ${ev.event}${ev.job_id !== null ? ` [id=${ev.job_id}]` : ""} ${JSON.stringify(ev.details)}`, "sim-line-muted");
        });
      }
      return;
    }

    if (head === "recursos") {
      if (parts.length !== 1) {
        appendLine("recursos: no acepta argumentos. Uso: recursos", "sim-line-warn");
        return;
      }
      const activeQ = simState.queueJobs.filter(j => j.status === "RUNNING");
      const activeD = simState.directJobs.filter(j => j.status === "En ejecución");
      appendLine(
        `Procesos activos en cola: ${activeQ.length}\n` +
        `Procesos directos activos: ${activeD.length}\n` +
        `Archivos de salida activos: ${activeQ.map(j => `cola-${j.id}.out`).join(", ") || "ninguno"}`,
        "sim-line-ok"
      );
      return;
    }

    if (head === "salud") {
      if (parts.length !== 1) {
        appendLine("salud: no acepta argumentos. Uso: salud", "sim-line-warn");
        return;
      }
      const since = new Date(simState.startedAt).toISOString().replace("T", " ").slice(0, 19);
      const uptime = (Date.now() - simState.startedAt) / 1000;
      const runningQ = simState.queueJobs.filter(j => j.status === "RUNNING").length;
      const queuedQ = simState.queueJobs.filter(j => j.status === "QUEUED").length;
      const bgDirect = simState.directJobs.filter(j => j.status === "En ejecución").length;
      const errors = simState.events.filter(ev => ev.event === "JOB_REJECTED").length;
      appendLine(
        `Servicio ................... ACTIVO desde ${since} (${formatDuration(uptime)})\n` +
        `Servidor de red ............ 127.0.0.1:5000 (simulado)\n` +
        `Trabajos en ejecución ....... ${runningQ} de ${simState.limit} (límite de concurrencia)\n` +
        `Trabajos en cola ............ ${queuedQ} de ${simState.capacity} (capacidad de la cola)\n` +
        `Trabajos en segundo plano ... ${bgDirect} (fuera de la cola)\n` +
        `Errores recientes ........... ${errors === 0 ? "ninguno" : errors}`,
        "sim-line-ok"
      );
      return;
    }

    if (head === "salida" || head === "errores") {
      if (parts.length !== 2) {
        appendLine(`${head}: uso: ${head} <id>`, "sim-line-warn");
        return;
      }
      const id = parseInt(parts[1], 10);
      const job = simState.queueJobs.find(j => j.id === id);
      if (!job) {
        appendLine(`${head}: no existe el trabajo [${parts[1]}] en la cola`, "sim-line-warn");
        return;
      }
      if (job.status === "QUEUED") {
        appendLine(`${head}: el trabajo [${id}] sigue en cola, aún no genera archivo`, "sim-line-muted");
        return;
      }
      const content = head === "salida" ? (job.stdout || "(salida estándar vacía)") : (job.stderr || "(sin errores en stderr)");
      appendLine(`--- data/salidas/cola-${id}.${head === "salida" ? "out" : "err"} ---\n${content.trimEnd()}`, "sim-line-ok");
      return;
    }

    if (head === "queue") {
      if (parts.length === 1) {
        if (simState.queueJobs.length === 0) {
          appendLine("No hay trabajos en la cola", "sim-line-muted");
          return;
        }
        appendLine("ID  ESTADO      SALIDA                   TIEMPO    COMANDO", "sim-line-muted");
        simState.queueJobs.forEach(j => {
          const idStr = String(j.id).padEnd(4);
          const stStr = j.status.padEnd(12);
          const outPath = `data/salidas/cola-${j.id}.out`.padEnd(25);
          const remStr = (j.status === "RUNNING" || j.status === "QUEUED" ? `${j.remaining}s` : `${j.elapsed}s`).padEnd(10);
          appendLine(`${idStr}${stStr}${outPath}${remStr}${j.cmd}`, j.status === "CANCELED" ? "sim-line-warn" : "sim-line-ok");
        });
        return;
      }

      if (parts.length === 2 && parts[1].toLowerCase() === "clear") {
        const before = simState.queueJobs.length;
        simState.queueJobs = simState.queueJobs.filter(j => j.status === "QUEUED" || j.status === "RUNNING");
        const removed = before - simState.queueJobs.length;
        appendLine(`Cola limpiada: ${removed} trabajo(s) terminado(s) eliminado(s).`, "sim-line-ok");
        return;
      }

      if (parts[1].toLowerCase() === "cancelar") {
        if (parts.length !== 3) {
          appendLine("queue cancelar: uso: queue cancelar <id>", "sim-line-warn");
          return;
        }
        const id = parseInt(parts[2], 10);
        const job = simState.queueJobs.find(j => j.id === id);
        if (!job) {
          appendLine(`cancelar: no existe el trabajo [${parts[2]}] en la cola.`, "sim-line-warn");
        } else if (job.status === "SUCCEEDED" || job.status === "CANCELED") {
          appendLine(`cancelar: el trabajo [${id}] ya terminó (${job.status}).`, "sim-line-muted");
        } else {
          const wasQueued = job.status === "QUEUED";
          job.status = "CANCELED";
          logEvent("JOB_CANCELLED", id, { antes: wasQueued ? "En cola" : "En ejecución" });
          dispatchQueue();
          appendLine(
            wasQueued
              ? `Trabajo [${id}] cancelado (estaba en cola)`
              : `Trabajo [${id}] cancelado (SIGTERM al grupo de procesos)`,
            "sim-line-warn"
          );
        }
        return;
      }

      const queuedCount = simState.queueJobs.filter(j => j.status === "QUEUED").length;
      if (queuedCount >= simState.capacity) {
        const subCmd = cmd.slice(5).trim();
        logEvent("JOB_REJECTED", null, { comando: subCmd, motivo: "cola llena" });
        appendLine(`queue: cola llena (${queuedCount}/${simState.capacity} en espera), trabajo rechazado.`, "sim-line-warn");
        return;
      }

      const subCmd = cmd.slice(5).trim().replace(/\s*&\s*$/, "");
      const sec = parseSleepSeconds(subCmd);
      const id = simState.nextQueueId++;
      simState.queueJobs.push({
        id,
        cmd: subCmd,
        status: "QUEUED",
        remaining: sec,
        elapsed: 0,
        stdout: "",
        stderr: "",
        exitCode: null
      });
      logEvent("JOB_SUBMITTED", id, { comando: subCmd });
      dispatchQueue();
      appendLine(`ID: [${id}] agregado a la cola`, "sim-line-ok");
      return;
    }

    appendLine(`${parts[0]}: comando no reconocido`, "sim-line-warn");
  }

  simInterval = setInterval(() => {
    let changed = false;
    for (const job of simState.queueJobs) {
      if (job.status === "RUNNING") {
        job.remaining -= 1;
        job.elapsed += 1;
        if (job.remaining <= 0) {
          job.remaining = 0;
          job.status = "SUCCEEDED";
          logEvent("JOB_FINISHED", job.id, { estado: "Terminado", codigo: job.exitCode ?? 0 });
          changed = true;
        }
      }
    }
    for (const job of simState.directJobs) {
      if (job.status === "En ejecución") {
        job.remaining -= 1;
        job.elapsed += 1;
        if (job.remaining <= 0) {
          job.remaining = 0;
          job.status = "Terminado";
          job.exitCode = 0;
        }
      }
    }
    if (changed) dispatchQueue();
  }, 1000);

  appendLine("Q-umplidor · Consola interactiva (Avance 01 + Avance 02 · límite=2, capacidad=5)", "sim-line-ok");
  printHelp();
  runCommand("queue sleep 10");

  modalBody.querySelectorAll(".cmd-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      runCommand(btn.getAttribute("data-cmd"));
      input.focus();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  setTimeout(() => input.focus(), 50);
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openModal(btn.getAttribute("data-open-modal"));
  });
});

if (modalClose) {
  modalClose.addEventListener("click", closeModal);
}
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hasAttribute("hidden")) {
    closeModal();
  }
});
