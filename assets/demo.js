// Demo de la portada: una canción corta, compuesta para esta página y tocada con Web Audio.
// Imita la ventana de la app (perfiles, silenciar, solo, repetir, velocidad). No separa audio.
{
  const lang = document.documentElement.lang === "en" ? "en" : "es";
  const T = {
    es: {
      song: "Canción de ejemplo", split: "Separar en", tracks: "pistas", play: "Reproducir", pause: "Pausar",
      speed: "Velocidad", position: "Posición", mute: "Silenciar", solo: "Solo", volume: "Volumen",
      from: "Desde acá", to: "Hasta acá", unloop: "No repetir", profiles: "Qué escuchar",
      hint: "Arrastrá sobre una pista para repetir ese fragmento.",
      looping: (a, b) => `Repitiendo de ${a} a ${b}`,
      solo_view: "Escuchar solo", along: "Tocar encima",
      vocals: "Voz", drums: "Batería", bass: "Bajo", guitar: "Guitarra", piano: "Piano", other: "Otros",
      all: "Todo", groove: "Groove", karaoke: "Karaoke", trio: "Trío",
      free: "Mezcla propia: silenciá, dejá sola o bajá cada pista a tu gusto.",
      noaudio: "Este navegador no puede reproducir la demo.",
    },
    en: {
      song: "Example song", split: "Split into", tracks: "tracks", play: "Play", pause: "Pause",
      speed: "Speed", position: "Position", mute: "Mute", solo: "Solo", volume: "Volume",
      from: "Start here", to: "End here", unloop: "Stop looping", profiles: "What to hear",
      hint: "Drag across a track to loop that passage.",
      looping: (a, b) => `Looping ${a} to ${b}`,
      solo_view: "Listen alone", along: "Play along",
      vocals: "Vocals", drums: "Drums", bass: "Bass", guitar: "Guitar", piano: "Piano", other: "Other",
      all: "Everything", groove: "Groove", karaoke: "Karaoke", trio: "Trio",
      free: "Your own mix: mute, solo or turn down each track as you like.",
      noaudio: "This browser cannot play the demo.",
    },
  }[lang];

  // Los consejos son los mismos de la app (src/pureplay/profiles.py).
  const G = {
    es: {
      all: ["Escuchá el tema entero antes de separarlo. Ubicá las partes (intro, estrofa y estribillo) y elegí el fragmento que querés trabajar."],
      vocals: ["Fijate dónde respira, qué notas sostiene y cuáles apenas toca. Prestá atención a si canta justo sobre el pulso, un poco antes o un poco después.",
        "Cantá o tocá la melodía sobre la canción sin voz. Repetí una frase corta hasta que salga de memoria y después sumá la siguiente."],
      bass: ["Buscá la nota que cae al empezar cada compás: suele marcar el acorde. Después escuchá los silencios, porque el largo de cada nota también hace al ritmo.",
        "Tocá la línea apoyándote en la batería. Empezá solo con la primera nota de cada compás y agregá las demás cuando el pulso esté firme."],
      drums: ["Seguí un solo sonido por vez: primero el más grave, después el que marca el contratiempo y al final los más agudos. Congas, bongó y otras percusiones suelen caer en esta pista.",
        "Llevá vos el ritmo sobre la canción sin batería. Si te adelantás o te atrasás, se nota enseguida: bajá la velocidad y subila de a poco."],
      guitar: ["Distinguí si acompaña con acordes o toca una melodía, y en qué momento cambia. Esta pista es experimental: puede faltar una parte o colarse otro instrumento.",
        "Practicá primero los cambios de acorde sin rasguido, justo a tiempo. Cuando salgan sin mirar, sumá el ritmo de la mano derecha."],
      piano: ["Separá de oído los graves de los agudos: muchas veces hacen cosas distintas. Esta pista es la más experimental y suele traer ruidos de la separación.",
        "Tocá solo los acordes, uno por compás. Después agregá el ritmo y dejá los adornos para el final."],
      other: ["Acá queda lo que no entró en las demás pistas, como teclados, vientos o cuerdas. Elegí un solo instrumento y seguilo de principio a fin.",
        "Quedan las pistas que dan ritmo y voz, con lugar para vos. Probá armar tu propio acompañamiento con pocas notas."],
      groove: ["Batería y bajo. Escuchá en qué golpes coinciden y en cuáles se responden. Es una buena base para improvisar o practicar tu parte con pulso firme."],
      karaoke: [, "La canción sin voz, para cantar vos. Si te perdés en una entrada, poné la voz bajita como guía y bajala del todo cuando ya no la necesites."],
      trio: ["Guitarra, bajo y batería. Escuchá cómo se reparten el espacio: cuando uno se mueve mucho, los otros suelen sostener."],
    },
    en: {
      all: ["Listen to the whole song before taking it apart. Find the sections (intro, verse and chorus) and pick the passage you want to work on."],
      vocals: ["Notice where the singer breathes, which notes are held and which are barely touched. Listen for whether the phrasing sits on, ahead of or behind the beat.",
        "Sing or play the melody over the track without vocals. Loop one short phrase until you know it by heart, then add the next one."],
      bass: ["Find the note that lands at the start of each bar: it usually outlines the chord. Then listen to the rests, because note length is part of the rhythm too.",
        "Play the line leaning on the drums. Start with only the first note of each bar and add the rest once your pulse is steady."],
      drums: ["Follow one sound at a time: first the lowest, then the backbeat, then the highest ones. Congas, bongos and other percussion usually end up in this track.",
        "Carry the rhythm yourself over the track without drums. Rushing or dragging shows right away: slow it down, then bring the speed back up gradually."],
      guitar: ["Work out whether it is strumming chords or playing a melody, and when it switches. This track is experimental: parts may be missing or bleed in.",
        "Practise the chord changes first, without strumming and right on time. Once they feel automatic, add the strumming pattern."],
      piano: ["Pick apart the low and high registers by ear: they often do different things. This is the most experimental track and often has separation noise.",
        "Play just the chords, one per bar. Then add the rhythm, and leave the embellishments for last."],
      other: ["This holds whatever did not fit the other tracks, such as keys, horns or strings. Choose a single instrument and follow it from start to end.",
        "What remains is mostly rhythm and vocals, with room for you. Try building your own accompaniment with just a few notes."],
      groove: ["Drums and bass. Listen for where they hit together and where they answer each other. It is a good base for improvising or practising with a steady pulse."],
      karaoke: [, "The song without vocals, for you to sing. If you miss an entry, keep the vocals on low as a guide and turn them off once you no longer need them."],
      trio: ["Guitar, bass and drums. Listen to how they share the space: when one gets busy, the others tend to hold steady."],
    },
  }[lang];

  const PROFILES = {
    all: [], vocals: ["vocals"], bass: ["bass"], drums: ["drums"], guitar: ["guitar"], piano: ["piano"],
    other: ["other"], groove: ["drums", "bass"], karaoke: ["vocals"], trio: ["guitar", "bass", "drums"],
  };
  const SOURCES = ["vocals", "drums", "bass", "guitar", "piano", "other"];
  const SPLITS = { 4: ["vocals", "drums", "bass", "other"], 6: SOURCES };
  const sourcesOf = track => (split === 4 && track === "other" ? ["other", "guitar", "piano"] : [track]);

  // --- La canción: 8 compases de 16 pasos -------------------------------------------------
  const BARS = 8, STEPS = BARS * 16, BPM = 96, STEP = 60 / BPM / 4;
  const hz = midi => 440 * 2 ** ((midi - 69) / 12);
  const notes = []; // {source, step, len (pasos), kind, midi, vel}
  const add = (source, step, len, kind, midi, vel) => notes.push({ source, step, len, kind, midi, vel });
  const CHORDS = [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]]; // Am F C G
  const MELODY = [ // compás, paso, largo, nota
    [2, 0, 3, 72], [2, 4, 3, 72], [2, 8, 2, 71], [2, 10, 5, 67], [3, 2, 2, 67], [3, 4, 3, 71], [3, 8, 7, 74],
    [4, 0, 3, 76], [4, 4, 3, 76], [4, 8, 2, 74], [4, 10, 5, 72], [5, 2, 2, 69], [5, 4, 3, 72], [5, 8, 7, 77],
    [6, 0, 3, 76], [6, 4, 2, 74], [6, 6, 2, 72], [6, 8, 7, 67], [7, 2, 2, 71], [7, 4, 2, 72], [7, 6, 9, 74],
  ];
  for (let bar = 0; bar < BARS; bar++) {
    const at = bar * 16, chord = CHORDS[bar % 4], [root, ...upper] = chord, next = CHORDS[(bar + 1) % 4][0];
    for (const s of [0, 8]) add("drums", at + s, 3, "kick", 0, 1);
    if (bar % 2) add("drums", at + 10, 2, "kick", 0, .7);
    for (const s of [4, 12]) add("drums", at + s, 2, "snare", 0, .7);
    for (let s = 0; s < 16; s += 2) add("drums", at + s, 1, "hat", 0, s % 4 ? .5 : .28);
    for (const [s, m, v] of [[2, 62, .4], [6, 62, .55], [14, 57, .75], [15, 57, .6]]) add("drums", at + s, 2, "conga", m, v);
    if (bar === 7) for (const s of [9, 11, 13]) add("drums", at + s, 1, "conga", 64, .7);
    add("bass", at, 5, "bass", root - 12, 1);
    add("bass", at + 6, 4, "bass", root - 5, .8);
    add("bass", at + 12, 3, "bass", next - 12, .75);
    if (bar > 0) for (const s of [2, 5, 10, 13]) upper.forEach((m, i) => add("guitar", at + s + i * .12, 2, "guitar", m + 12, s === 10 ? .7 : .5));
    if (bar > 1) [0, 3, 6, 8, 11, 14].forEach((s, i) => {
      add("piano", at + s, 2, "piano", upper[i % 3] + 12, .6);
      if (i % 2 === 0) add("piano", at + s, 2, "piano", upper[(i + 1) % 3] + 24, .4);
    });
    if (bar > 3) for (const m of upper) add("other", at, 15, "pad", m + 12, .6);
  }
  for (const [bar, s, len, m] of MELODY) add("vocals", bar * 16 + s, len, "voice", m, .9);
  const byStep = Array.from({ length: STEPS }, () => []);
  for (const n of notes) byStep[Math.floor(n.step)].push(n);

  // --- Instrumentos -----------------------------------------------------------------------
  let ctx, out, noise, gains = {};
  function openAudio() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const limit = ctx.createDynamicsCompressor();
    limit.connect(ctx.destination);
    out = ctx.createGain();
    out.gain.value = .55;
    out.connect(limit);
    noise = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    newBus();
  }
  let bus;
  function newBus() { // un canal nuevo por reproducción: al pausar o saltar se apaga el anterior
    if (bus) {
      const old = bus;
      old.gain.setTargetAtTime(0, ctx.currentTime, .015);
      setTimeout(() => old.disconnect(), 200);
    }
    bus = ctx.createGain();
    bus.connect(out);
    for (const s of SOURCES) { gains[s] = ctx.createGain(); gains[s].gain.value = level(s); gains[s].connect(bus); }
  }
  const osc = (type, f, t, end, to) => {
    const o = ctx.createOscillator();
    o.type = type; o.frequency.value = f; o.connect(to); o.start(t); o.stop(end);
    return o;
  };
  const filter = (type, f, q, to) => {
    const b = ctx.createBiquadFilter();
    b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to);
    return b;
  };
  const env = (t, peak, attack, decay, to) => { // golpe: sube rápido y cae
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
    g.connect(to);
    return g;
  };
  const hold = (t, len, peak, attack, release, to) => { // nota sostenida
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.setValueAtTime(peak, t + Math.max(len, attack));
    g.gain.linearRampToValueAtTime(0, t + Math.max(len, attack) + release);
    g.connect(to);
    return g;
  };
  const hiss = (t, len, to) => {
    const n = ctx.createBufferSource();
    n.buffer = noise; n.connect(to); n.start(t, Math.random() * .2, len);
  };
  const PLAY = {
    kick(t, n, to) { const o = osc("sine", 130, t, t + .35, env(t, n.vel, .002, .28, to)); o.frequency.exponentialRampToValueAtTime(45, t + .09); },
    snare(t, n, to) { hiss(t, .2, filter("highpass", 1400, .5, env(t, n.vel * .5, .001, .15, to))); osc("triangle", 190, t, t + .12, env(t, n.vel * .4, .001, .08, to)); },
    hat(t, n, to) { hiss(t, .06, filter("highpass", 7500, .5, env(t, n.vel * .3, .001, .045, to))); },
    conga(t, n, to) { const f = hz(n.midi), o = osc("sine", f * 1.25, t, t + .4, env(t, n.vel * .6, .002, .24, to)); o.frequency.exponentialRampToValueAtTime(f, t + .04); hiss(t, .02, filter("bandpass", 1800, 1, env(t, n.vel * .3, .001, .015, to))); },
    bass(t, n, to, len) { const g = filter("lowpass", 520, 1, hold(t, len * .85, n.vel * .17, .008, .06, to)); osc("sawtooth", hz(n.midi), t, t + len + .1, g); osc("sine", hz(n.midi), t, t + len + .1, g); },
    guitar(t, n, to) { const f = filter("lowpass", 2800, 1, env(t, n.vel * .26, .003, .3, to)); f.frequency.exponentialRampToValueAtTime(700, t + .25); osc("sawtooth", hz(n.midi), t, t + .35, f); osc("square", hz(n.midi) * 1.003, t, t + .35, f); },
    piano(t, n, to) { const g = env(t, n.vel * .42, .003, .55, to); osc("triangle", hz(n.midi), t, t + .6, g); osc("sine", hz(n.midi) * 2, t, t + .6, env(t, n.vel * .17, .002, .25, to)); },
    pad(t, n, to, len) { const f = filter("lowpass", 1100, .5, hold(t, len, n.vel * .11, .35, .3, to)); osc("sawtooth", hz(n.midi) * .997, t, t + len + .4, f); osc("sawtooth", hz(n.midi) * 1.004, t, t + len + .4, f); },
    voice(t, n, to, len) {
      const g = hold(t, len * .9, n.vel * 1.7, .05, .08, to), mix = ctx.createGain();
      for (const [f, q, v] of [[700, 6, .5], [1150, 8, .35], [2700, 9, .14]]) { const a = ctx.createGain(); a.gain.value = v; a.connect(g); mix.connect(filter("bandpass", f, q, a)); }
      const o = osc("sawtooth", hz(n.midi), t, t + len + .15, mix), depth = ctx.createGain();
      depth.gain.value = hz(n.midi) * .009; depth.connect(o.frequency); osc("sine", 5.4, t + .12, t + len + .15, depth);
    },
  };

  // --- Estado -----------------------------------------------------------------------------
  let split = 4, profile = "all", view = 0, speed = 1, loop = null, playing = false;
  let position = 0; // en pasos
  let muted = new Set(), soloed = new Set();
  const volume = Object.fromEntries(SOURCES.map(s => [s, 1]));
  const audible = track => (soloed.size ? soloed.has(track) : !muted.has(track));
  const level = source => {
    const track = split === 4 && (source === "guitar" || source === "piano") ? "other" : source;
    return audible(track) ? volume[track] : 0;
  };

  // --- Reproducción: se agenda un poco por adelantado, paso a paso --------------------------
  let cursor = 0, cursorTime = 0, queue = [], timer;
  function schedule() {
    while (cursorTime < ctx.currentTime + .14) {
      if (loop && cursor >= loop[1]) cursor = loop[0];
      if (cursor >= STEPS) cursor = loop ? loop[0] : 0;
      const d = STEP / speed;
      for (const n of byStep[cursor]) PLAY[n.kind](cursorTime + (n.step - cursor) * d, n, gains[n.source], n.len * d);
      queue.push([cursorTime, cursor, d]);
      cursor++; cursorTime += d;
    }
  }
  function start() {
    newBus();
    cursor = Math.floor(position) % STEPS;
    if (loop && (cursor < loop[0] || cursor >= loop[1])) cursor = loop[0];
    cursorTime = ctx.currentTime + .06; queue = [];
    clearInterval(timer);
    schedule();
    timer = setInterval(schedule, 30);
  }
  async function toggle() {
    try {
      if (!ctx) openAudio();
      if (playing) { playing = false; clearInterval(timer); newBus(); }
      else { await ctx.resume(); playing = true; start(); requestAnimationFrame(frame); }
    } catch { playing = false; guide.textContent = T.noaudio; }
    showTransport();
  }
  function seek(step) {
    position = Math.max(0, Math.min(STEPS - 1, step));
    if (loop && (position < loop[0] || position >= loop[1])) loop = null;
    if (playing) start();
    showTransport(); drawAll();
  }
  function setLoop(a, b) {
    a = Math.max(0, Math.round(a)); b = Math.min(STEPS, Math.round(b));
    loop = b - a >= 4 ? [a, b] : null;
    if (loop && (position < a || position >= b)) { position = a; if (playing) start(); }
    showTransport(); drawAll();
  }
  function frame() {
    if (!playing) return;
    const now = ctx.currentTime;
    while (queue.length > 1 && queue[1][0] <= now) queue.shift();
    const [t, s, d] = queue[0];
    position = s + Math.max(0, Math.min(.99, (now - t) / d));
    showTime(); drawAll();
    requestAnimationFrame(frame);
  }
  const applyMix = () => { if (ctx) for (const s of SOURCES) gains[s].gain.setTargetAtTime(level(s), ctx.currentTime, .015); };

  // --- Ventana ----------------------------------------------------------------------------
  const el = (tag, props = {}, ...children) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...children);
    return e;
  };
  const clock = steps => { const s = Math.floor(steps * STEP); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
  const button = (text, onclick, className = "") => el("button", { type: "button", textContent: text, onclick, className });
  const press = (b, on) => b.setAttribute("aria-pressed", on);

  const playButton = button(T.play, toggle, "primary play");
  const time = el("span", { className: "time" });
  const seekbar = el("input", { type: "range", id: "demo-position", min: 0, max: STEPS - 1, step: 1, oninput: () => seek(+seekbar.value) });
  seekbar.setAttribute("aria-label", T.position);
  const speedText = el("output", { htmlFor: "demo-speed" });
  const speedbar = el("input", { type: "range", id: "demo-speed", min: 50, max: 100, step: 5, value: 100, oninput: () => { speed = speedbar.value / 100; showTransport(); } });
  const splitButtons = [4, 6].map(n => button(`${n} ${T.tracks}`, () => setSplit(n)));
  const profileRow = el("div", { className: "chips" });
  profileRow.setAttribute("role", "group"); profileRow.setAttribute("aria-label", T.profiles);
  const guide = el("p", { className: "guide" });
  guide.setAttribute("aria-live", "polite");
  const viewButtons = [T.solo_view, T.along].map((t, i) => button(t, () => setProfile(profile, i)));
  const viewRow = el("div", { className: "chips views" }, ...viewButtons);
  const rowsBox = el("div", { className: "rows" });
  const loopText = el("span", { className: "looptext" });
  const unloop = button(T.unloop, () => setLoop(0, 0));
  let rows = {};

  const demo = document.getElementById("demo");
  const splitBox = el("div", { className: "chips split" }, el("span", { textContent: T.split }), ...splitButtons);
  demo.replaceChildren(
    el("div", { className: "bar" }, el("strong", { textContent: T.song }), splitBox),
    el("div", { className: "bar transport" }, playButton, time, seekbar,
      el("label", { className: "speed", htmlFor: "demo-speed" }, el("span", { textContent: T.speed }), speedbar, speedText)),
    el("div", { className: "panel" }, profileRow, el("div", { className: "advice" }, guide, viewRow)),
    rowsBox,
    el("div", { className: "bar loop" }, loopText, el("div", { className: "chips" },
      button(T.from, () => setLoop(position, loop && loop[1] > position + 4 ? loop[1] : STEPS)),
      button(T.to, () => setLoop(loop && loop[0] < position - 4 ? loop[0] : 0, position)), unloop)),
  );
  demo.classList.add("live");

  const byHand = () => { profile = null; showMix(); };
  const flip = (set, track) => { set.has(track) ? set.delete(track) : set.add(track); };

  function buildRow(track) {
    const wave = el("canvas");
    wave.setAttribute("aria-hidden", "true");
    const mute = button(T.mute, () => { flip(muted, track); byHand(); });
    const solo = button(T.solo, () => { flip(soloed, track); byHand(); });
    const vol = el("input", { type: "range", id: `demo-vol-${track}`, min: 0, max: 100, step: 5, value: volume[track] * 100, oninput: () => { volume[track] = vol.value / 100; showVolume(); applyMix(); } });
    const showVolume = () => vol.style.setProperty("--fill", `${vol.value}%`);
    showVolume();
    vol.setAttribute("aria-label", `${T.volume}: ${T[track]}`);
    mute.setAttribute("aria-label", `${T.mute}: ${T[track]}`);
    solo.setAttribute("aria-label", `${T.solo}: ${T[track]}`);
    let from = null;
    const stepAt = e => { const r = wave.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * STEPS; };
    wave.onpointerdown = e => { if (e.button) return; from = stepAt(e); wave.setPointerCapture(e.pointerId); };
    wave.onpointermove = e => { if (from !== null && Math.abs(stepAt(e) - from) >= 4) setLoop(Math.min(from, stepAt(e)), Math.max(from, stepAt(e))); };
    wave.onpointerup = e => { if (from !== null && Math.abs(stepAt(e) - from) < 4) seek(stepAt(e)); from = null; };
    wave.onpointercancel = () => { from = null; };
    rows[track] = { wave, mute, solo };
    return el("div", { className: "row" }, el("span", { className: "name", textContent: T[track] }), wave, mute, solo, vol);
  }

  // El dibujo sale de las mismas notas que suenan.
  const DECAY = { kick: 1.6, snare: 1, hat: .5, conga: 1.6, guitar: 2.2, piano: 3 };
  const LOUD = { kick: 1, snare: .7, hat: .35, conga: .7, bass: .7, guitar: .4, piano: .5, pad: .16, voice: .75 };
  function envelope(track, bins) {
    const h = new Float32Array(bins), own = sourcesOf(track);
    for (const n of notes) if (own.includes(n.source)) {
      const first = Math.ceil(n.step / STEPS * bins), last = Math.min(bins, (n.step + n.len + 3) / STEPS * bins);
      for (let i = first; i < last; i++) {
        const x = i / bins * STEPS - n.step, k = DECAY[n.kind];
        const v = k ? Math.exp(-x / k) : Math.min(1, x / .6 + .3) * (x < n.len ? 1 - .25 * x / n.len : Math.max(0, .7 - (x - n.len)));
        const grain = .72 + .28 * Math.abs(Math.sin(i * 12.9898 + n.midi) * 43758.5453 % 1);
        h[i] = Math.max(h[i], v * n.vel * LOUD[n.kind] * grain);
      }
    }
    return h;
  }
  function draw(track) {
    const { wave } = rows[track], w = wave.clientWidth, h = wave.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w) return;
    if (wave.width !== Math.round(w * dpr) || !rows[track].heights) {
      wave.width = Math.round(w * dpr); wave.height = Math.round(h * dpr);
      rows[track].heights = envelope(track, Math.floor(w / 3));
    }
    const c = wave.getContext("2d"), on = audible(track), x = p => p / STEPS * w;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (loop) { c.fillStyle = "#ececec"; c.fillRect(x(loop[0]), 0, x(loop[1]) - x(loop[0]), h); }
    rows[track].heights.forEach((v, i) => {
      const size = Math.max(2, v * (h - 6));
      c.fillStyle = !on ? "#d0d0d0" : i * 3 < x(position) ? "#000" : "#999";
      c.fillRect(i * 3, (h - size) / 2, 2, size);
    });
    c.fillStyle = "#000";
    if (loop) for (const p of loop) c.fillRect(Math.min(w - 2, x(p)), 0, 2, h);
    c.fillRect(Math.min(w - 2, x(position)), 0, 2, h);
  }
  const drawAll = () => { for (const t in rows) draw(t); };

  function showTime() {
    time.textContent = `${clock(position)} / ${clock(STEPS)}`;
    seekbar.value = Math.floor(position);
    seekbar.setAttribute("aria-valuetext", clock(position));
    seekbar.style.setProperty("--fill", `${position / (STEPS - 1) * 100}%`);
  }
  function showTransport() {
    playButton.textContent = playing ? T.pause : T.play;
    speedText.textContent = `${Math.round(speed * 100)} %`;
    speedbar.style.setProperty("--fill", `${(speed - .5) * 200}%`);
    loopText.textContent = loop ? T.looping(clock(loop[0]), clock(loop[1])) : T.hint;
    unloop.disabled = !loop;
    showTime();
  }
  function showMix() {
    for (const b of profileRow.children) press(b, b.dataset.id === profile);
    guide.textContent = profile ? G[profile][view] : T.free;
    viewRow.hidden = !profile || !(G[profile][0] && G[profile][1]);
    viewButtons.forEach((b, i) => press(b, i === view));
    for (const t in rows) { press(rows[t].mute, muted.has(t)); press(rows[t].solo, soloed.has(t)); }
    applyMix(); drawAll();
  }
  function setProfile(id, v = 0) {
    profile = id; view = G[id][v] ? v : 1 - v;
    soloed = new Set(id !== "all" && view === 0 ? PROFILES[id] : []);
    muted = new Set(view === 1 ? PROFILES[id] : []);
    showMix();
  }
  function setSplit(n) {
    split = n; rows = {};
    rowsBox.replaceChildren(...SPLITS[n].map(buildRow));
    splitButtons.forEach((b, i) => press(b, [4, 6][i] === n));
    profileRow.replaceChildren(...Object.keys(PROFILES).filter(id => PROFILES[id].every(s => SPLITS[n].includes(s))).map(id => {
      const b = button(T[id], () => setProfile(id));
      b.dataset.id = id;
      return b;
    }));
    setProfile(profile && PROFILES[profile].every(s => SPLITS[n].includes(s)) ? profile : "all", view);
  }
  setSplit(4);
  showTransport();
  const resized = new ResizeObserver(drawAll);
  resized.observe(rowsBox);
}
