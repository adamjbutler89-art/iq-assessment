import { useState, useEffect, useRef } from "react";

// ── EmailJS config ──────────────────────────────────────────────
const EMAILJS_SERVICE_ID  = "service_fipxcf7";
const EMAILJS_TEMPLATE_ID = "template_mwolk6p";
const EMAILJS_PUBLIC_KEY  = "9hXOZnnew2Met7Yk9";
const RESULTS_EMAIL       = "adamjbutler89@gmail.com";
const TOTAL_TIME          = 15 * 60; // 15 minutes
// ───────────────────────────────────────────────────────────────

const QUESTIONS = [
  // ── PATTERN RECOGNITION ──
  {
    id: "p1", category: "Pattern Recognition",
    text: "What number comes next in the sequence?\n2,  4,  8,  16,  ___",
    options: ["24", "32", "30", "18"], answer: 1,
    explanation: "Each number is doubled: 16 × 2 = 32"
  },
  {
    id: "p2", category: "Pattern Recognition",
    text: "What number comes next in the sequence?\n1,  4,  9,  16,  25,  ___",
    options: ["30", "35", "36", "32"], answer: 2,
    explanation: "These are perfect squares: 1², 2², 3², 4², 5², 6² = 36"
  },
  {
    id: "p3", category: "Pattern Recognition",
    text: "What number comes next in the sequence?\n3,  6,  11,  18,  27,  ___",
    options: ["36", "38", "40", "38"], answer: 1,
    explanation: "Differences increase by 2: +3, +5, +7, +9, +11 → 27+11=38"
  },
  {
    id: "p4", category: "Pattern Recognition",
    text: "What letter comes next in the sequence?\nA,  C,  F,  J,  ___",
    options: ["M", "N", "O", "P"], answer: 2,
    explanation: "Skip 1, skip 2, skip 3, skip 4: A→C(+2), C→F(+3), F→J(+4), J→O(+5)"
  },
  {
    id: "p5", category: "Pattern Recognition",
    text: "What number comes next?\n100,  50,  25,  12.5,  ___",
    options: ["6", "6.25", "5", "7.5"], answer: 1,
    explanation: "Each number is halved: 12.5 ÷ 2 = 6.25"
  },

  // ── VERBAL REASONING ──
  {
    id: "v1", category: "Verbal Reasoning",
    text: "Complete the analogy:\nBook is to Library as Painting is to ___",
    options: ["Artist", "Canvas", "Gallery", "Museum"], answer: 2,
    explanation: "A book is stored/displayed in a library; a painting is stored/displayed in a gallery"
  },
  {
    id: "v2", category: "Verbal Reasoning",
    text: "Which word is the odd one out?",
    options: ["Crimson", "Scarlet", "Cobalt", "Ruby"], answer: 2,
    explanation: "Crimson, Scarlet, and Ruby are all shades of red. Cobalt is blue."
  },
  {
    id: "v3", category: "Verbal Reasoning",
    text: "Complete the analogy:\nDoctor is to Hospital as Teacher is to ___",
    options: ["Student", "Classroom", "School", "Lesson"], answer: 2,
    explanation: "A doctor works in a hospital; a teacher works in a school"
  },
  {
    id: "v4", category: "Verbal Reasoning",
    text: "If some Blips are Blops, and all Blops are Blurps, which statement must be true?",
    options: [
      "All Blips are Blurps",
      "Some Blips are Blurps",
      "No Blips are Blurps",
      "All Blurps are Blips"
    ], answer: 1,
    explanation: "Some Blips are Blops, and all Blops are Blurps — so those Blips that are Blops must also be Blurps"
  },
  {
    id: "v5", category: "Verbal Reasoning",
    text: "Which word does NOT belong with the others?",
    options: ["Ignite", "Kindle", "Extinguish", "Inflame"], answer: 2,
    explanation: "Ignite, Kindle and Inflame all mean to start a fire. Extinguish means to put one out."
  },

  // ── NUMERICAL REASONING ──
  {
    id: "n1", category: "Numerical Reasoning",
    text: "If a product costs $80 and the price increases by 15%, what is the new price?",
    options: ["$90", "$92", "$95", "$88"], answer: 1,
    explanation: "$80 × 1.15 = $92"
  },
  {
    id: "n2", category: "Numerical Reasoning",
    text: "A train travels 240km in 3 hours. At the same speed, how far will it travel in 5 hours?",
    options: ["350km", "380km", "400km", "420km"], answer: 2,
    explanation: "Speed = 240/3 = 80km/h. Distance = 80 × 5 = 400km"
  },
  {
    id: "n3", category: "Numerical Reasoning",
    text: "If X + Y = 20 and X - Y = 6, what is the value of X?",
    options: ["11", "12", "13", "14"], answer: 2,
    explanation: "Adding the equations: 2X = 26, so X = 13"
  },
  {
    id: "n4", category: "Numerical Reasoning",
    text: "What is 35% of 240?",
    options: ["78", "82", "84", "86"], answer: 2,
    explanation: "240 × 0.35 = 84"
  },
  {
    id: "n5", category: "Numerical Reasoning",
    text: "A team of 6 completes a job in 8 days. How many days would it take a team of 4?",
    options: ["10", "11", "12", "14"], answer: 2,
    explanation: "Total work = 6 × 8 = 48 person-days. 48 ÷ 4 = 12 days"
  },

  // ── LOGICAL REASONING ──
  {
    id: "lg1", category: "Logical Reasoning",
    text: "All managers attend Monday meetings.\nSarah does not attend Monday meetings.\nWhat can we conclude?",
    options: [
      "Sarah is a bad employee",
      "Sarah is not a manager",
      "Sarah works part-time",
      "Sarah attends other meetings"
    ], answer: 1,
    explanation: "If all managers attend, and Sarah doesn't attend, Sarah cannot be a manager"
  },
  {
    id: "lg2", category: "Logical Reasoning",
    text: "If it rains, the ground gets wet.\nThe ground is wet.\nWhat can we conclude?",
    options: [
      "It definitely rained",
      "It definitely did not rain",
      "It may or may not have rained",
      "The sprinklers are on"
    ], answer: 2,
    explanation: "Wet ground has multiple causes (rain, sprinklers, etc.) — we cannot conclude rain was the cause"
  },
  {
    id: "lg3", category: "Logical Reasoning",
    text: "In a race, Anna finished before Ben. Ben finished before Cara. Dana finished after Cara.\n\nWho finished last?",
    options: ["Anna", "Ben", "Cara", "Dana"], answer: 3,
    explanation: "Order: Anna → Ben → Cara → Dana. Dana finished last."
  },
  {
    id: "lg4", category: "Logical Reasoning",
    text: "Three boxes contain apples, oranges, and a mix of both. All labels are wrong.\nThe box labelled 'Mixed' contains only apples.\nWhat does the box labelled 'Oranges' contain?",
    options: ["Apples", "Oranges", "Mixed", "Cannot determine"], answer: 2,
    explanation: "Mixed→Apples. Since labels are all wrong: Oranges→Mixed, Apples→Oranges"
  },
  {
    id: "lg5", category: "Logical Reasoning",
    text: "Five people sit in a row: Alex, Beth, Carl, Dana, and Eve.\nAlex sits next to Beth. Carl sits at one end. Dana sits next to Carl.\nEve does not sit next to Beth.\n\nWho sits in the middle?",
    options: ["Alex", "Beth", "Dana", "Eve"], answer: 1,
    explanation: "Carl-Dana at one end. Alex-Beth together. Eve away from Beth → order: Carl, Dana, Beth, Alex, Eve — Beth in middle"
  },

  // ── ABSTRACT REASONING ──
  {
    id: "a1", category: "Abstract Reasoning",
    text: "Which number does NOT follow the same rule as the others?\n\n16,  25,  36,  48,  49",
    options: ["16", "25", "48", "49"], answer: 2,
    explanation: "16=4², 25=5², 36=6², 49=7² are all perfect squares. 48 is not."
  },
  {
    id: "a2", category: "Abstract Reasoning",
    text: "If you rearrange the letters CIFAIPC, you get the name of a:\n(Hint: think geography)",
    options: ["Country", "City", "Ocean", "Mountain"], answer: 2,
    explanation: "CIFAIPC rearranged = PACIFIC (as in the Pacific Ocean)"
  },
  {
    id: "a3", category: "Abstract Reasoning",
    text: "A clock shows 3:15. What is the angle between the hour and minute hands?",
    options: ["0°", "7.5°", "15°", "22.5°"], answer: 1,
    explanation: "At 3:00, angle = 90°. By 3:15, minute hand = 90°, hour hand = 97.5° (moves 0.5°/min × 15 = 7.5° past 90°). Difference = 7.5°"
  },
  {
    id: "a4", category: "Abstract Reasoning",
    text: "How many squares of ANY size are in a 3×3 grid?",
    options: ["9", "12", "14", "16"], answer: 2,
    explanation: "Nine 1×1 squares + four 2×2 squares + one 3×3 square = 14 total"
  },
  {
    id: "a5", category: "Abstract Reasoning",
    text: "A snail climbs 3 metres up a wall each day but slides back 1 metre each night. The wall is 10 metres tall.\n\nHow many days does it take to reach the top?",
    options: ["4 days", "5 days", "6 days", "7 days"], answer: 1,
    explanation: "Net gain = 2m/day. After 4 days = 8m. On day 5, climbs 3m to reach 11m → reaches top on day 5"
  },
];

const CATEGORIES = [...new Set(QUESTIONS.map(q => q.category))];

function formatTime(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function formatDuration(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  if (m === 0) return `${sec}s`;
  return `${m}m ${sec}s`;
}

function getScoreLabel(pct) {
  if (pct >= 92) return { label: "Exceptional", color: "#00d4aa", desc: "Top 5% — highly recommended" };
  if (pct >= 80) return { label: "Superior", color: "#2ecc71", desc: "Top 20% — strong candidate" };
  if (pct >= 68) return { label: "Above Average", color: "#3498db", desc: "Top 35% — good candidate" };
  if (pct >= 52) return { label: "Average", color: "#f39c12", desc: "Typical range — consider other factors" };
  return { label: "Below Average", color: "#e74c3c", desc: "Bottom 40% — review carefully" };
}

function buildEmailBody(name, role, completedAt, timeTaken, answers, score) {
  const pct = Math.round((score / QUESTIONS.length) * 100);
  const rating = getScoreLabel(pct);
  let body = `COGNITIVE APTITUDE TEST RESULTS\n${"=".repeat(40)}\nCandidate:   ${name}\nRole:        ${role}\nCompleted:   ${completedAt}\nTime Taken:  ${formatDuration(timeTaken)}\n\nSCORE: ${score}/${QUESTIONS.length} (${pct}%)\nRATING: ${rating.label}\nASSESSMENT: ${rating.desc}\n\n${"=".repeat(40)}\nCATEGORY BREAKDOWN\n${"=".repeat(40)}\n`;

  CATEGORIES.forEach(cat => {
    const qs = QUESTIONS.filter(q => q.category === cat);
    const correct = qs.filter(q => answers[q.id] === q.answer).length;
    body += `\n${cat}: ${correct}/${qs.length} (${Math.round(correct/qs.length*100)}%)\n`;
  });

  body += `\n${"=".repeat(40)}\nDETAILED ANSWERS\n${"=".repeat(40)}\n`;

  QUESTIONS.forEach((q, i) => {
    const isCorrect = answers[q.id] === q.answer;
    const candidateAns = answers[q.id] !== undefined ? q.options[answers[q.id]] : "(not answered)";
    body += `\nQ${i+1}. [${q.category}]\n${q.text}\n`;
    body += `Their answer: ${isCorrect ? "[CORRECT]" : "[WRONG]"} ${candidateAns}\n`;
    if (!isCorrect) body += `Correct answer: ${q.options[q.answer]}\nExplanation: ${q.explanation}\n`;
  });

  return body;
}

export default function IQTest() {
  const [screen, setScreen] = useState("intro"); // intro | test | results
  const [questionIdx, setQuestionIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [candidateName, setCandidateName] = useState("");
  const [candidateRole, setCandidateRole] = useState("");
  const [testStartTime, setTestStartTime] = useState(null);
  const [timeTaken, setTimeTaken] = useState(0);
  const [emailStatus, setEmailStatus] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const timerRef = useRef(null);

  const question = QUESTIONS[questionIdx];
  const score = QUESTIONS.filter(q => answers[q.id] === q.answer).length;
  const pct = screen === "results" ? Math.round((score / QUESTIONS.length) * 100) : 0;
  const rating = screen === "results" ? getScoreLabel(pct) : null;

  useEffect(() => {
    if (screen === "test") {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) { clearInterval(timerRef.current); finishTest(true); return 0; }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [screen]);

  function startTest() {
    if (!candidateName.trim() || !candidateRole) return;
    setTestStartTime(Date.now());
    setScreen("test");
  }

  function handleAnswer(i) {
    setAnswers(prev => ({ ...prev, [question.id]: i }));
  }

  function handleNext() {
    setShowExplanation(false);
    if (questionIdx < QUESTIONS.length - 1) {
      setQuestionIdx(questionIdx + 1);
    } else {
      finishTest(false);
    }
  }

  function finishTest(timedOut) {
    clearInterval(timerRef.current);
    const taken = Math.round((Date.now() - testStartTime) / 1000);
    setTimeTaken(taken);
    setScreen("results");
  }

  // Send email on results
  useEffect(() => {
    if (screen === "results" && emailStatus === null) {
      setEmailStatus("sending");
      const completedAt = new Date().toLocaleString("en-AU", { timeZone: "Asia/Dubai" });
      const body = buildEmailBody(candidateName, candidateRole, completedAt, timeTaken, answers, score);
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
      script.onload = () => {
        window.emailjs.init(EMAILJS_PUBLIC_KEY);
        window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
          to_email: RESULTS_EMAIL,
          candidate_name: candidateName,
          candidate_role: candidateRole,
          completed_at: completedAt,
          total_time: formatDuration(timeTaken),
          overall_score: `${score}/${QUESTIONS.length} (${pct}%) — ${rating.label}`,
          full_results: body,
        }).then(() => setEmailStatus("sent")).catch(() => setEmailStatus("failed"));
      };
      script.onerror = () => setEmailStatus("failed");
      document.head.appendChild(script);
    }
  }, [screen]);

  const progress = ((questionIdx + 1) / QUESTIONS.length) * 100;
  const urgent = timeLeft < 120;

  // ── INTRO ──
  if (screen === "intro") return (
    <div style={S.page}>
      <div style={S.card}>
        <div style={S.topAccent} />
        <div style={S.logoRow}>
          <div style={S.logoIcon}>◈</div>
          <div>
            <h1 style={S.title}>Cognitive Aptitude Test</h1>
            <p style={S.sub}>Stage 2 Assessment — Reasoning & Intelligence</p>
          </div>
        </div>

        <div style={S.infoGrid}>
          {[
            { icon: "◷", label: "15 minutes", sub: "strictly timed" },
            { icon: "◎", label: "25 questions", sub: "6 categories" },
            { icon: "◈", label: "No going back", sub: "one attempt only" },
          ].map((item, i) => (
            <div key={i} style={S.infoBox}>
              <div style={S.infoIcon}>{item.icon}</div>
              <div style={S.infoLabel}>{item.label}</div>
              <div style={S.infoSub}>{item.sub}</div>
            </div>
          ))}
        </div>

        <div style={S.categoryList}>
          <div style={S.categoryTitle}>CATEGORIES TESTED</div>
          <div style={S.categoryGrid}>
            {CATEGORIES.map((cat, i) => (
              <div key={i} style={S.categoryTag}>
                <span style={{ color: CATEGORY_COLORS[cat], marginRight: 6 }}>▸</span>{cat}
              </div>
            ))}
          </div>
        </div>

        <div style={S.fieldGroup}>
          <input style={S.input} placeholder="Full Name" value={candidateName} onChange={e => setCandidateName(e.target.value)} />
          <select style={S.input} value={candidateRole} onChange={e => setCandidateRole(e.target.value)}>
            <option value="">Select the role you're applying for</option>
            <option>Customer Support Agent</option>
            <option>E-Commerce Manager</option>
            <option>Sales/Account Manager</option>
            <option>Operations/Fulfillment</option>
          </select>
        </div>

        <div style={S.warningBox}>
          <b>⚠ Important:</b> Work quickly but carefully. The timer begins the moment you click Start. You cannot pause or go back to previous questions.
        </div>

        <button
          style={{ ...S.btn, opacity: candidateName && candidateRole ? 1 : 0.4 }}
          onClick={startTest}
          disabled={!candidateName || !candidateRole}
        >
          Start Test — 15:00 ▶
        </button>
      </div>
    </div>
  );

  // ── TEST ──
  if (screen === "test") return (
    <div style={S.testPage}>
      {/* Header */}
      <div style={S.testHeader}>
        <div style={S.headerLeft}>
          <span style={{ ...S.catBadge, borderColor: CATEGORY_COLORS[question.category], color: CATEGORY_COLORS[question.category] }}>
            {question.category}
          </span>
          <span style={S.qCounter}>{questionIdx + 1} / {QUESTIONS.length}</span>
        </div>
        <div style={{ ...S.timerDisplay, color: urgent ? "#ff4757" : "#fff", animation: urgent ? "urgentPulse 1s infinite" : "none" }}>
          {urgent && <span style={{ marginRight: 6, fontSize: 14 }}>⚠</span>}
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress */}
      <div style={S.progressTrack}>
        <div style={{ ...S.progressBar, width: `${progress}%` }} />
      </div>

      {/* Question dots */}
      <div style={S.dotRow}>
        {QUESTIONS.map((q, i) => (
          <div key={i} style={{
            ...S.qDot,
            background: i < questionIdx
              ? (answers[QUESTIONS[i].id] !== undefined ? "#2ecc71" : "#555")
              : i === questionIdx ? "#fff" : "#2a2a3a",
            transform: i === questionIdx ? "scale(1.4)" : "scale(1)",
          }} />
        ))}
      </div>

      {/* Main question */}
      <div style={S.questionArea}>
        <div style={S.questionCard}>
          <div style={S.qText}>{question.text}</div>
          <div style={S.optionList}>
            {question.options.map((opt, i) => {
              const selected = answers[question.id] === i;
              return (
                <button
                  key={i}
                  style={{
                    ...S.optionBtn,
                    background: selected ? "#1a2a4a" : "#0d0d1a",
                    borderColor: selected ? "#4a9eff" : "#2a2a3a",
                    transform: selected ? "translateX(4px)" : "translateX(0)",
                  }}
                  onClick={() => handleAnswer(i)}
                >
                  <span style={{ ...S.optLetter, background: selected ? "#4a9eff" : "#1e1e30", color: selected ? "#fff" : "#666" }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span style={{ flex: 1, textAlign: "left" }}>{opt}</span>
                  {selected && <span style={{ color: "#4a9eff", fontSize: 16 }}>●</span>}
                </button>
              );
            })}
          </div>

          <div style={S.navRow}>
            <div style={{ fontSize: 12, color: "#444" }}>
              {answers[question.id] === undefined ? "No answer selected" : "Answer selected"}
            </div>
            <button
              style={{ ...S.nextBtn, opacity: 1 }}
              onClick={handleNext}
            >
              {questionIdx < QUESTIONS.length - 1 ? "Next →" : "Submit →"}
            </button>
          </div>
        </div>
      </div>
      <style>{`@keyframes urgentPulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  );

  // ── RESULTS ──
  if (screen === "results") {
    const categoryScores = CATEGORIES.map(cat => {
      const qs = QUESTIONS.filter(q => q.category === cat);
      const correct = qs.filter(q => answers[q.id] === q.answer).length;
      return { cat, correct, total: qs.length, pct: Math.round(correct / qs.length * 100) };
    });

    return (
      <div style={S.page}>
        <div style={{ ...S.card, maxWidth: 780 }}>
          <div style={S.topAccent} />

          {/* Email status */}
          <div style={{ border: "1px solid", borderRadius: 6, padding: "8px 14px", fontSize: 12, marginBottom: 24, textAlign: "center", background: emailStatus === "sent" ? "#0a2a1a" : emailStatus === "failed" ? "#2a0a0a" : "#1a1a2e", borderColor: emailStatus === "sent" ? "#2ecc71" : emailStatus === "failed" ? "#e74c3c" : "#333", color: emailStatus === "sent" ? "#2ecc71" : emailStatus === "failed" ? "#e74c3c" : "#888" }}>
            {emailStatus === "sending" && "📧 Sending results..."}
            {emailStatus === "sent" && "✅ Results sent to adamjbutler89@gmail.com"}
            {emailStatus === "failed" && "⚠️ Email failed — screenshot this page"}
          </div>

          {/* Score hero */}
          <div style={S.scoreHero}>
            <div style={S.heroName}>{candidateName}</div>
            <div style={S.heroRole}>{candidateRole}</div>
            <div style={{ ...S.heroScore, color: rating.color }}>{score}<span style={{ fontSize: 28, color: "#444" }}>/{QUESTIONS.length}</span></div>
            <div style={{ ...S.heroPct, color: rating.color }}>{pct}%</div>
            <div style={{ ...S.heroLabel, color: rating.color, borderColor: rating.color }}>{rating.label}</div>
            <div style={S.heroDesc}>{rating.desc}</div>
            <div style={S.heroTime}>Completed in {formatDuration(timeTaken)}</div>
          </div>

          {/* Category breakdown */}
          <div style={S.sectionTitle}>CATEGORY BREAKDOWN</div>
          <div style={S.categoryBreakdown}>
            {categoryScores.map(({ cat, correct, total, pct: cpct }) => (
              <div key={cat} style={S.catRow}>
                <div style={{ ...S.catName, color: CATEGORY_COLORS[cat] }}>{cat}</div>
                <div style={S.catBar}>
                  <div style={{ ...S.catFill, width: `${cpct}%`, background: CATEGORY_COLORS[cat] }} />
                </div>
                <div style={S.catScore}>{correct}/{total}</div>
                <div style={{ ...S.catPct, color: cpct >= 60 ? "#2ecc71" : "#e74c3c" }}>{cpct}%</div>
              </div>
            ))}
          </div>

          {/* Detailed answers */}
          <div style={S.sectionTitle}>DETAILED ANSWERS</div>
          {QUESTIONS.map((q, i) => {
            const isCorrect = answers[q.id] === q.answer;
            const candidateAns = answers[q.id] !== undefined ? q.options[answers[q.id]] : "(not answered)";
            return (
              <div key={q.id} style={{ ...S.answerCard, borderColor: isCorrect ? "#1a3a2a" : "#3a1a1a" }}>
                <div style={S.answerHeader}>
                  <span style={{ ...S.answerNum, background: isCorrect ? "#1a3a2a" : "#3a1a1a", color: isCorrect ? "#2ecc71" : "#e74c3c" }}>{isCorrect ? "✓" : "✗"}</span>
                  <span style={{ ...S.answerCat, color: CATEGORY_COLORS[q.category] }}>{q.category}</span>
                  <span style={{ fontSize: 11, color: "#444", marginLeft: "auto" }}>Q{i + 1}</span>
                </div>
                <div style={S.answerQ}>{q.text}</div>
                <div style={S.answerRow}>
                  <div style={{ ...S.answerTag, background: isCorrect ? "#0a2a1a" : "#2a0a0a", borderColor: isCorrect ? "#2ecc71" : "#e74c3c", color: isCorrect ? "#2ecc71" : "#e74c3c" }}>
                    {isCorrect ? "✓" : "✗"} Their answer: {candidateAns}
                  </div>
                  {!isCorrect && (
                    <div style={{ ...S.answerTag, background: "#0a2a1a", borderColor: "#2ecc71", color: "#2ecc71" }}>
                      ✓ Correct: {q.options[q.answer]}
                    </div>
                  )}
                </div>
                {!isCorrect && (
                  <div style={S.explanation}>💡 {q.explanation}</div>
                )}
              </div>
            );
          })}

          <button style={{ ...S.btn, marginTop: 24 }} onClick={() => window.print()}>🖨 Print / Save Results</button>
        </div>
      </div>
    );
  }
}

const CATEGORY_COLORS = {
  "Pattern Recognition": "#e94560",
  "Verbal Reasoning":    "#f5a623",
  "Numerical Reasoning": "#2ecc71",
  "Logical Reasoning":   "#4a9eff",
  "Abstract Reasoning":  "#9b59b6",
};

const S = {
  page: { minHeight: "100vh", background: "#07070f", display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 16px", fontFamily: "'Courier New', monospace", color: "#fff" },
  card: { background: "#0d0d1a", border: "1px solid #1a1a2e", borderRadius: 12, padding: "0 0 40px", maxWidth: 620, width: "100%", overflow: "hidden" },
  topAccent: { height: 4, background: "linear-gradient(90deg, #e94560, #f5a623, #2ecc71, #4a9eff, #9b59b6)", marginBottom: 32 },
  logoRow: { display: "flex", alignItems: "center", gap: 16, padding: "0 36px", marginBottom: 28 },
  logoIcon: { fontSize: 32, color: "#4a9eff" },
  title: { fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.5px" },
  sub: { color: "#555", fontSize: 12, margin: "4px 0 0", letterSpacing: 1 },
  infoGrid: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, padding: "0 36px", marginBottom: 24 },
  infoBox: { background: "#111122", border: "1px solid #1a1a2e", borderRadius: 8, padding: "14px 12px", textAlign: "center" },
  infoIcon: { fontSize: 20, color: "#4a9eff", marginBottom: 6 },
  infoLabel: { fontSize: 13, fontWeight: 700, marginBottom: 2 },
  infoSub: { fontSize: 10, color: "#555", letterSpacing: 0.5 },
  categoryList: { padding: "0 36px", marginBottom: 24 },
  categoryTitle: { fontSize: 10, color: "#444", letterSpacing: 2, marginBottom: 10 },
  categoryGrid: { display: "flex", flexWrap: "wrap", gap: 8 },
  categoryTag: { fontSize: 12, background: "#111122", border: "1px solid #1a1a2e", borderRadius: 4, padding: "5px 10px", color: "#aaa" },
  fieldGroup: { display: "flex", flexDirection: "column", gap: 10, padding: "0 36px", marginBottom: 16 },
  input: { background: "#111122", border: "1px solid #1a1a2e", borderRadius: 6, padding: "11px 14px", color: "#fff", fontSize: 13, fontFamily: "'Courier New', monospace", outline: "none", width: "100%", boxSizing: "border-box" },
  warningBox: { margin: "0 36px 20px", background: "#1a1500", border: "1px solid #3a3000", borderRadius: 6, padding: "10px 14px", fontSize: 12, color: "#aaa", lineHeight: 1.6 },
  btn: { display: "block", width: "calc(100% - 72px)", margin: "0 36px", padding: "13px", background: "#4a9eff", color: "#000", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "'Courier New', monospace", letterSpacing: 1 },
  testPage: { minHeight: "100vh", background: "#07070f", fontFamily: "'Courier New', monospace", color: "#fff", display: "flex", flexDirection: "column" },
  testHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 24px", background: "#0d0d1a", borderBottom: "1px solid #1a1a2e", position: "sticky", top: 0, zIndex: 10 },
  headerLeft: { display: "flex", alignItems: "center", gap: 12 },
  catBadge: { fontSize: 10, border: "1px solid", borderRadius: 3, padding: "3px 8px", letterSpacing: 1, textTransform: "uppercase" },
  qCounter: { fontSize: 12, color: "#555" },
  timerDisplay: { fontSize: 22, fontWeight: 700, letterSpacing: 2 },
  progressTrack: { height: 2, background: "#1a1a2e" },
  progressBar: { height: "100%", background: "#4a9eff", transition: "width 0.3s" },
  dotRow: { display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 4, padding: "12px 24px", background: "#0a0a14" },
  qDot: { width: 6, height: 6, borderRadius: "50%", transition: "all 0.2s" },
  questionArea: { flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "32px 16px" },
  questionCard: { background: "#0d0d1a", border: "1px solid #1a1a2e", borderRadius: 10, padding: "32px", maxWidth: 640, width: "100%" },
  qText: { fontSize: 17, lineHeight: 1.8, marginBottom: 28, whiteSpace: "pre-line", color: "#e8e8f0" },
  optionList: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 },
  optionBtn: { display: "flex", alignItems: "center", gap: 14, padding: "13px 16px", border: "1px solid", borderRadius: 8, color: "#ccc", fontSize: 14, cursor: "pointer", fontFamily: "'Courier New', monospace", transition: "all 0.15s", width: "100%" },
  optLetter: { width: 26, height: 26, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, transition: "all 0.15s" },
  navRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  nextBtn: { padding: "10px 24px", background: "#4a9eff", color: "#000", border: "none", borderRadius: 6, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "'Courier New', monospace" },
  scoreHero: { textAlign: "center", padding: "0 36px 28px", borderBottom: "1px solid #1a1a2e", marginBottom: 28 },
  heroName: { fontSize: 20, fontWeight: 700, marginBottom: 4 },
  heroRole: { fontSize: 12, color: "#555", marginBottom: 20, letterSpacing: 1 },
  heroScore: { fontSize: 64, fontWeight: 700, lineHeight: 1 },
  heroPct: { fontSize: 22, fontWeight: 700, marginBottom: 12 },
  heroLabel: { display: "inline-block", border: "1px solid", borderRadius: 4, padding: "4px 16px", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 },
  heroDesc: { fontSize: 13, color: "#888", marginBottom: 8 },
  heroTime: { fontSize: 11, color: "#444", letterSpacing: 1 },
  sectionTitle: { fontSize: 10, color: "#444", letterSpacing: 2, padding: "0 36px", marginBottom: 14 },
  categoryBreakdown: { padding: "0 36px", marginBottom: 28 },
  catRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 10 },
  catName: { fontSize: 11, width: 160, flexShrink: 0, letterSpacing: 0.5 },
  catBar: { flex: 1, height: 6, background: "#1a1a2e", borderRadius: 3, overflow: "hidden" },
  catFill: { height: "100%", borderRadius: 3, transition: "width 0.5s ease" },
  catScore: { fontSize: 11, color: "#555", width: 32, textAlign: "right" },
  catPct: { fontSize: 11, width: 36, textAlign: "right", fontWeight: 700 },
  answerCard: { margin: "0 36px 10px", background: "#0a0a14", border: "1px solid", borderRadius: 8, padding: "14px" },
  answerHeader: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 },
  answerNum: { width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 },
  answerCat: { fontSize: 10, letterSpacing: 1, textTransform: "uppercase" },
  answerQ: { fontSize: 12, color: "#888", marginBottom: 10, lineHeight: 1.6, whiteSpace: "pre-line" },
  answerRow: { display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 8 },
  answerTag: { fontSize: 11, padding: "3px 10px", borderRadius: 4, border: "1px solid" },
  explanation: { fontSize: 11, color: "#666", background: "#111122", borderRadius: 4, padding: "6px 10px", lineHeight: 1.6 },
};
