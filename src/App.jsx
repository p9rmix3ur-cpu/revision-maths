import React, { useState, useEffect, useCallback, useMemo } from "react";

// ─── Données : 43 cartes du programme de spé maths Première ───────────────
const CARDS = [
  ["Définition d'une suite", "Une suite numérique (uₙ) est une fonction définie sur ℕ (ou une partie de ℕ) qui à chaque entier naturel n associe un réel noté uₙ.", "Suites"],
  ["Suite arithmétique : définition", "Une suite (uₙ) est arithmétique s'il existe un réel r (la raison) tel que pour tout n : u₍ₙ₊₁₎ = uₙ + r.", "Suites"],
  ["Suite arithmétique : terme général", "Si (uₙ) est arithmétique de raison r et de premier terme u₀ : uₙ = u₀ + n·r. Plus généralement : uₙ = uₚ + (n−p)·r.", "Suites"],
  ["Suite géométrique : définition", "Une suite (uₙ) est géométrique s'il existe un réel q (la raison) tel que pour tout n : u₍ₙ₊₁₎ = q · uₙ.", "Suites"],
  ["Suite géométrique : terme général", "Si (uₙ) est géométrique de raison q et de premier terme u₀ : uₙ = u₀ · qⁿ. Plus généralement : uₙ = uₚ · q⁽ⁿ⁻ᵖ⁾.", "Suites"],
  ["Somme d'une suite arithmétique", "Somme = (nombre de termes) × (premier terme + dernier terme) / 2.", "Suites"],
  ["Somme géométrique (q ≠ 1)", "1 + q + q² + … + qⁿ = (1 − q⁽ⁿ⁺¹⁾) / (1 − q).", "Suites"],
  ["Suite croissante / décroissante", "(uₙ) est croissante si pour tout n, u₍ₙ₊₁₎ ≥ uₙ ; décroissante si pour tout n, u₍ₙ₊₁₎ ≤ uₙ.", "Suites"],
  ["Forme canonique d'un trinôme", "Pour f(x) = ax² + bx + c (a ≠ 0) : f(x) = a(x − α)² + β, avec α = −b/(2a) et β = f(α).", "Second degré"],
  ["Discriminant : définition", "Pour ax² + bx + c (a ≠ 0), le discriminant est Δ = b² − 4ac.", "Second degré"],
  ["Racines selon le discriminant", "Si Δ > 0 : deux racines x = (−b ± √Δ)/(2a). Si Δ = 0 : racine double x = −b/(2a). Si Δ < 0 : aucune racine réelle.", "Second degré"],
  ["Factorisation d'un trinôme", "Si Δ ≥ 0 et x₁, x₂ sont les racines : ax² + bx + c = a(x − x₁)(x − x₂).", "Second degré"],
  ["Signe d'un trinôme", "ax² + bx + c est du signe de a à l'extérieur des racines, et du signe de −a entre les racines (si Δ > 0).", "Second degré"],
  ["Somme et produit des racines", "Si x₁ et x₂ sont les racines : x₁ + x₂ = −b/a et x₁ · x₂ = c/a.", "Second degré"],
  ["Nombre dérivé : définition", "Le nombre dérivé de f en a est la limite, si elle existe, de [f(a+h) − f(a)] / h quand h tend vers 0. On le note f'(a).", "Dérivation"],
  ["Tangente : équation", "La tangente à la courbe de f au point d'abscisse a a pour équation : y = f'(a)(x − a) + f(a).", "Dérivation"],
  ["Dérivée de xⁿ", "La dérivée de f(x) = xⁿ est f'(x) = n·x⁽ⁿ⁻¹⁾ (n entier).", "Dérivation"],
  ["Dérivée de 1/x", "La dérivée de f(x) = 1/x est f'(x) = −1/x² (sur ℝ*).", "Dérivation"],
  ["Dérivée de √x", "La dérivée de f(x) = √x est f'(x) = 1/(2√x) (sur ]0 ; +∞[).", "Dérivation"],
  ["Dérivée d'une somme", "(u + v)' = u' + v'.", "Dérivation"],
  ["Dérivée d'un produit", "(u · v)' = u'·v + u·v'.", "Dérivation"],
  ["Dérivée d'un quotient", "(u/v)' = (u'·v − u·v') / v².", "Dérivation"],
  ["Dérivée de uⁿ", "(uⁿ)' = n·u'·u⁽ⁿ⁻¹⁾.", "Dérivation"],
  ["Lien dérivée / variations", "Sur un intervalle : si f' > 0 alors f croissante ; si f' < 0 alors f décroissante ; si f' = 0 alors f constante.", "Dérivation"],
  ["Extremum local et dérivée", "Si f admet un extremum local en a (a non aux bornes) et f dérivable, alors f'(a) = 0. La réciproque est fausse (ex. x³ en 0).", "Dérivation"],
  ["Définition de exp", "La fonction exponentielle est l'unique fonction f dérivable sur ℝ telle que f' = f et f(0) = 1.", "Exponentielle"],
  ["Propriété fondamentale de exp", "Pour tous réels a et b : exp(a + b) = exp(a) · exp(b).", "Exponentielle"],
  ["Relations algébriques de exp", "exp(−a) = 1/exp(a) ; exp(a − b) = exp(a)/exp(b) ; exp(na) = (exp(a))ⁿ.", "Exponentielle"],
  ["Signe et dérivée de exp", "Pour tout x, exp(x) > 0, et (exp)' = exp. Donc exp est strictement croissante sur ℝ.", "Exponentielle"],
  ["Notation eˣ", "On note exp(x) = eˣ, avec e = exp(1) ≈ 2,718.", "Exponentielle"],
  ["Produit scalaire : projection", "u · v = ‖u‖ × ‖v‖ × cos(θ), où θ est l'angle entre u et v.", "Produit scalaire"],
  ["Produit scalaire : analytique", "Dans un repère orthonormé, si u(x ; y) et v(x' ; y') : u · v = x·x' + y·y'.", "Produit scalaire"],
  ["Produit scalaire et norme", "u · u = ‖u‖². Donc ‖u‖ = √(x² + y²) dans un repère orthonormé.", "Produit scalaire"],
  ["Orthogonalité", "Deux vecteurs non nuls u et v sont orthogonaux si et seulement si u · v = 0.", "Produit scalaire"],
  ["Identités de polarisation", "u · v = ½(‖u + v‖² − ‖u‖² − ‖v‖²). Et : ‖u + v‖² = ‖u‖² + 2 u·v + ‖v‖².", "Produit scalaire"],
  ["Probabilité conditionnelle", "La probabilité de A sachant B (P(B) ≠ 0) est P_B(A) = P(A ∩ B) / P(B).", "Probabilités cond."],
  ["Probabilités totales", "Si B₁, …, Bₙ forment une partition de l'univers : P(A) = Σ P(A ∩ Bᵢ) = Σ P₍Bᵢ₎(A) · P(Bᵢ).", "Probabilités cond."],
  ["Indépendance d'événements", "A et B sont indépendants si P(A ∩ B) = P(A) · P(B), ce qui équivaut à P_B(A) = P(A).", "Probabilités cond."],
  ["Variable aléatoire : définition", "Une variable aléatoire X est une fonction qui à chaque issue de l'univers associe un réel.", "Variables aléatoires"],
  ["Espérance", "E(X) = Σ xᵢ · P(X = xᵢ). C'est la « moyenne » des valeurs pondérées par leurs probabilités.", "Variables aléatoires"],
  ["Variance et écart-type", "V(X) = Σ P(X = xᵢ)·(xᵢ − E(X))² = E(X²) − (E(X))². Écart-type : σ(X) = √V(X).", "Variables aléatoires"],
  ["Linéarité de l'espérance", "Pour tous réels a et b : E(aX + b) = a·E(X) + b.", "Variables aléatoires"],
  ["Transformation de la variance", "V(aX + b) = a²·V(X) (le +b ne change pas la variance).", "Variables aléatoires"],
];

const CHAPTERS = [...new Set(CARDS.map((c) => c[2]))];
const STORAGE_KEY = "revision-maths-progress-v1";

// ─── Moteur de répétition espacée (SM-2 simplifié) ────────────────────────
// grade 0 = raté, 1 = difficile, 2 = correct, 3 = facile
function schedule(card, grade) {
  let { ease = 2.5, interval = 0, reps = 0 } = card;
  if (grade === 0) {
    reps = 0;
    interval = 0;
    ease = Math.max(1.3, ease - 0.2);
  } else {
    reps += 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 3;
    else interval = Math.round(interval * ease);
    if (grade === 1) ease = Math.max(1.3, ease - 0.15);
    else if (grade === 3) ease = ease + 0.15;
  }
  const due = Date.now() + interval * 24 * 60 * 60 * 1000;
  return { ...card, ease, interval, reps, due, lastGrade: grade };
}

export default function App() {
  const [progress, setProgress] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [activeChapter, setActiveChapter] = useState("Tous");
  const [view, setView] = useState("home"); // home | study | done
  const [queue, setQueue] = useState([]);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionCount, setSessionCount] = useState(0);

  // Chargement depuis localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setProgress(JSON.parse(raw));
    } catch (e) {
      // première utilisation ou données corrompues
    }
    setLoaded(true);
  }, []);

  const save = useCallback((next) => {
    setProgress(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error("Sauvegarde impossible", e);
    }
  }, []);

  // Cartes d'un chapitre, fusionnées avec la progression
  const cardsFor = useCallback(
    (chapter) =>
      CARDS.map((c, i) => ({ id: i, recto: c[0], verso: c[1], chap: c[2] }))
        .filter((c) => chapter === "Tous" || c.chap === chapter)
        .map((c) => ({ ...c, ...(progress[c.id] || {}) })),
    [progress]
  );

  const stats = useMemo(() => {
    const now = Date.now();
    return CHAPTERS.map((ch) => {
      const cs = cardsFor(ch);
      const seen = cs.filter((c) => c.reps > 0).length;
      const due = cs.filter((c) => !c.due || c.due <= now).length;
      const mastered = cs.filter((c) => (c.reps || 0) >= 3).length;
      return { ch, total: cs.length, seen, due, mastered };
    });
  }, [cardsFor]);

  const globalMastered = useMemo(
    () => CARDS.filter((_, i) => (progress[i]?.reps || 0) >= 3).length,
    [progress]
  );

  function startSession(chapter) {
    const now = Date.now();
    const due = cardsFor(chapter)
      .filter((c) => !c.due || c.due <= now)
      .sort((a, b) => (a.due || 0) - (b.due || 0));
    const pool = due.length ? due : cardsFor(chapter);
    setQueue(pool);
    setPos(0);
    setRevealed(false);
    setSessionCount(0);
    setActiveChapter(chapter);
    setView("study");
  }

  function grade(g) {
    const card = queue[pos];
    const updated = schedule(
      { ease: card.ease, interval: card.interval, reps: card.reps },
      g
    );
    const next = { ...progress, [card.id]: updated };
    save(next);
    setSessionCount((n) => n + 1);

    let newQueue = queue;
    if (g === 0) {
      newQueue = [...queue];
      const [c] = newQueue.splice(pos, 1);
      const insertAt = Math.min(pos + 4, newQueue.length);
      newQueue.splice(insertAt, 0, c);
      setQueue(newQueue);
      setRevealed(false);
      return;
    }

    if (pos + 1 >= queue.length) {
      setView("done");
    } else {
      setPos(pos + 1);
      setRevealed(false);
    }
  }

  // Raccourcis clavier
  useEffect(() => {
    if (view !== "study") return;
    const h = (e) => {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        if (!revealed) setRevealed(true);
      } else if (revealed) {
        if (e.key === "1") grade(0);
        if (e.key === "2") grade(1);
        if (e.key === "3") grade(2);
        if (e.key === "4") grade(3);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [view, revealed, pos, queue]);

  if (!loaded)
    return (
      <div style={S.shell}>
        <div style={{ ...S.muted, padding: 40 }}>Chargement…</div>
      </div>
    );

  // ─── Vue : accueil ──────────────────────────────────────────────────────
  if (view === "home") {
    const totalDue = stats.reduce((s, x) => s + x.due, 0);
    return (
      <div style={S.shell}>
        <header style={S.header}>
          <div>
            <div style={S.eyebrow}>SPÉ MATHS · PREMIÈRE</div>
            <h1 style={S.h1}>Définitions &amp; théorèmes</h1>
          </div>
          <div style={S.scoreBox}>
            <div style={S.scoreNum}>{globalMastered}<span style={S.scoreDen}>/{CARDS.length}</span></div>
            <div style={S.scoreLbl}>maîtrisées</div>
          </div>
        </header>

        <button
          style={{ ...S.bigBtn, opacity: totalDue ? 1 : 0.5 }}
          onClick={() => startSession("Tous")}
        >
          <span>Réviser ce qui est dû</span>
          <span style={S.bigBtnCount}>{totalDue} carte{totalDue > 1 ? "s" : ""}</span>
        </button>

        <div style={S.sectionLbl}>Par chapitre</div>
        <div style={S.chapList}>
          {stats.map((s) => (
            <button key={s.ch} style={S.chapRow} onClick={() => startSession(s.ch)}>
              <div style={S.chapMain}>
                <span style={S.chapName}>{s.ch}</span>
                <span style={S.chapMeta}>{s.mastered}/{s.total} maîtrisées</span>
              </div>
              <div style={S.bar}>
                <div style={{ ...S.barFill, width: `${(s.mastered / s.total) * 100}%` }} />
              </div>
              {s.due > 0 && <span style={S.dueDot}>{s.due}</span>}
            </button>
          ))}
        </div>

        <p style={S.tip}>
          Astuce : à chaque carte, <strong style={{ color: "#e8e6df" }}>récite la définition exacte</strong> à voix haute
          avant de retourner — avec les conditions (« a ≠ 0 », « si Δ &gt; 0 »). C'est la précision qui rapporte les points.
        </p>
      </div>
    );
  }

  // ─── Vue : fin de session ───────────────────────────────────────────────
  if (view === "done") {
    return (
      <div style={S.shell}>
        <div style={S.doneWrap}>
          <div style={S.doneCheck}>✓</div>
          <h2 style={S.h2}>Session terminée</h2>
          <p style={S.muted}>{sessionCount} révision{sessionCount > 1 ? "s" : ""} effectuée{sessionCount > 1 ? "s" : ""}.</p>
          <button style={S.bigBtn} onClick={() => setView("home")}>Retour à l'accueil</button>
        </div>
      </div>
    );
  }

  // ─── Vue : étude ────────────────────────────────────────────────────────
  const card = queue[pos];
  const done = sessionCount;
  return (
    <div style={S.shell}>
      <div style={S.studyTop}>
        <button style={S.backBtn} onClick={() => setView("home")}>← Quitter</button>
        <div style={S.studyChap}>{activeChapter === "Tous" ? "Toutes les cartes" : activeChapter}</div>
        <div style={S.counter}>{done} révisée{done > 1 ? "s" : ""}</div>
      </div>

      <div style={S.card}>
        <div style={S.cardChap}>{card.chap}</div>
        <div style={S.recto}>{card.recto}</div>

        {revealed ? (
          <>
            <div style={S.divider} />
            <div style={S.verso}>{card.verso}</div>
          </>
        ) : (
          <div style={S.prompt}>Récite la définition, puis révèle.</div>
        )}
      </div>

      {!revealed ? (
        <button style={S.revealBtn} onClick={() => setRevealed(true)}>
          Révéler <span style={S.kbd}>Espace</span>
        </button>
      ) : (
        <div style={S.gradeRow}>
          <button style={{ ...S.gradeBtn, ...S.g1 }} onClick={() => grade(0)}>
            Raté <span style={S.kbd}>1</span>
          </button>
          <button style={{ ...S.gradeBtn, ...S.g2 }} onClick={() => grade(1)}>
            Difficile <span style={S.kbd}>2</span>
          </button>
          <button style={{ ...S.gradeBtn, ...S.g3 }} onClick={() => grade(2)}>
            Correct <span style={S.kbd}>3</span>
          </button>
          <button style={{ ...S.gradeBtn, ...S.g4 }} onClick={() => grade(3)}>
            Facile <span style={S.kbd}>4</span>
          </button>
        </div>
      )}
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────
const ACCENT = "#d4a24e";
const S = {
  shell: {
    minHeight: "100vh", background: "#13150f", color: "#e8e6df",
    fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, serif",
    maxWidth: 720, margin: "0 auto", padding: "32px 24px 64px", boxSizing: "border-box",
  },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 },
  eyebrow: { fontFamily: "ui-monospace, monospace", fontSize: 11, letterSpacing: "0.18em", color: ACCENT, marginBottom: 8 },
  h1: { fontSize: 34, fontWeight: 600, margin: 0, lineHeight: 1.1, letterSpacing: "-0.01em" },
  h2: { fontSize: 26, fontWeight: 600, margin: "0 0 6px" },
  scoreBox: { textAlign: "right", flexShrink: 0, paddingLeft: 16 },
  scoreNum: { fontSize: 32, fontWeight: 700, color: ACCENT, lineHeight: 1 },
  scoreDen: { fontSize: 18, color: "#6b6d63", fontWeight: 400 },
  scoreLbl: { fontFamily: "ui-monospace, monospace", fontSize: 10, letterSpacing: "0.12em", color: "#6b6d63", textTransform: "uppercase", marginTop: 4 },
  bigBtn: {
    width: "100%", background: ACCENT, color: "#13150f", border: "none", borderRadius: 2,
    padding: "18px 22px", fontSize: 17, fontWeight: 600, cursor: "pointer",
    display: "flex", justifyContent: "space-between", alignItems: "center",
    fontFamily: "inherit", marginBottom: 36,
  },
  bigBtnCount: { fontFamily: "ui-monospace, monospace", fontSize: 13, opacity: 0.7 },
  sectionLbl: { fontFamily: "ui-monospace, monospace", fontSize: 11, letterSpacing: "0.15em", color: "#6b6d63", textTransform: "uppercase", marginBottom: 14 },
  chapList: { display: "flex", flexDirection: "column", gap: 2 },
  chapRow: {
    position: "relative", background: "#1b1d15", border: "none", borderLeft: "2px solid #2c2f22",
    padding: "16px 18px", cursor: "pointer", textAlign: "left", fontFamily: "inherit",
    display: "flex", flexDirection: "column", gap: 10, transition: "border-color .15s",
  },
  chapMain: { display: "flex", justifyContent: "space-between", alignItems: "baseline" },
  chapName: { fontSize: 17, color: "#e8e6df", fontWeight: 500 },
  chapMeta: { fontFamily: "ui-monospace, monospace", fontSize: 11, color: "#6b6d63" },
  bar: { height: 3, background: "#2c2f22", borderRadius: 2, overflow: "hidden" },
  barFill: { height: "100%", background: ACCENT, transition: "width .4s" },
  dueDot: {
    position: "absolute", top: 14, right: 16, background: ACCENT, color: "#13150f",
    fontFamily: "ui-monospace, monospace", fontSize: 11, fontWeight: 700,
    minWidth: 18, height: 18, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px",
  },
  tip: { fontSize: 14, color: "#8a8c80", lineHeight: 1.6, marginTop: 32, paddingTop: 20, borderTop: "1px solid #2c2f22" },
  studyTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 },
  backBtn: { background: "none", border: "none", color: "#8a8c80", fontSize: 14, cursor: "pointer", fontFamily: "inherit", padding: 0 },
  studyChap: { fontFamily: "ui-monospace, monospace", fontSize: 11, letterSpacing: "0.12em", color: ACCENT, textTransform: "uppercase" },
  counter: { fontFamily: "ui-monospace, monospace", fontSize: 12, color: "#6b6d63" },
  card: {
    background: "#1b1d15", borderTop: `2px solid ${ACCENT}`, borderRadius: 2,
    padding: "32px 28px", minHeight: 280, display: "flex", flexDirection: "column",
    justifyContent: "center", marginBottom: 20,
  },
  cardChap: { fontFamily: "ui-monospace, monospace", fontSize: 10, letterSpacing: "0.12em", color: "#6b6d63", textTransform: "uppercase", marginBottom: 20, textAlign: "center" },
  recto: { fontSize: 24, fontWeight: 600, textAlign: "center", lineHeight: 1.3, color: "#f4f2ea" },
  prompt: { fontSize: 14, color: "#6b6d63", textAlign: "center", marginTop: 28, fontStyle: "italic" },
  divider: { height: 1, background: "#2c2f22", margin: "26px 0" },
  verso: { fontSize: 18, lineHeight: 1.65, textAlign: "center", color: "#d6d4ca" },
  revealBtn: {
    width: "100%", background: "transparent", color: "#e8e6df", border: "1px solid #3a3d2d",
    borderRadius: 2, padding: "16px", fontSize: 16, cursor: "pointer", fontFamily: "inherit",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
  },
  gradeRow: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 },
  gradeBtn: {
    border: "none", borderRadius: 2, padding: "14px 8px", fontSize: 14, fontWeight: 600,
    cursor: "pointer", fontFamily: "inherit", display: "flex", flexDirection: "column",
    alignItems: "center", gap: 6, color: "#13150f",
  },
  g1: { background: "#b5563f" },
  g2: { background: "#c08a3e" },
  g3: { background: "#7a9a5c" },
  g4: { background: "#5c8a7a" },
  kbd: {
    fontFamily: "ui-monospace, monospace", fontSize: 10, opacity: 0.65,
    border: "1px solid currentColor", borderRadius: 3, padding: "1px 5px",
  },
  muted: { color: "#8a8c80", fontSize: 15 },
  doneWrap: { textAlign: "center", paddingTop: 80 },
  doneCheck: {
    width: 64, height: 64, borderRadius: "50%", background: ACCENT, color: "#13150f",
    fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center",
    margin: "0 auto 24px", fontWeight: 700,
  },
};
