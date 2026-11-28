// Wspólny silnik quizów dla Ys (Krzysia) — krzys/quizy/engine.js
const qNumEl = document.getElementById("qNum");
const qTotalEl = document.getElementById("qTotal");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const plHintEl = document.getElementById("plHint");
const enSentenceEl = document.getElementById("enSentence");
const optionsGrid = document.getElementById("optionsGrid");
const feedbackBox = document.getElementById("feedbackBox");
const nextBtn = document.getElementById("nextBtn");

const cfg = window.QUIZ_CONFIG || {
  storageKey: "ys_quiz_default_best",
  summaryTitle: "🎉 Audyt zakończony!",
  summaryHigh: "🏆 Świetna robota, Junior QA Testerze!",
  summaryLow: "⭐ Dobry trening! Zagraj jeszcze raz, żeby wbić komplet punktów!"
};

let bestScore = parseInt(localStorage.getItem(cfg.storageKey) || "0", 10);
bestEl.textContent = bestScore;
qTotalEl.textContent = questions.length;

let currentIdx = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  answered = false;
  feedbackBox.className = "feedback";
  feedbackBox.textContent = "";
  nextBtn.className = "btn-next";

  if (currentIdx >= questions.length) {
    showSummary();
    return;
  }

  const q = questions[currentIdx];
  qNumEl.textContent = currentIdx + 1;
  plHintEl.textContent = q.pl ? `🇵🇱 ${q.pl}` : "";
  enSentenceEl.textContent = q.en ? `🇬🇧 ${q.en}` : q.question || "";

  optionsGrid.innerHTML = "";
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = `${["A", "B", "C", "D"][idx]}. ${opt}`;
    btn.addEventListener("click", () => handleAnswer(idx, btn));
    optionsGrid.appendChild(btn);
  });
}

function handleAnswer(selectedIdx, clickedBtn) {
  if (answered) return;
  answered = true;

  const q = questions[currentIdx];
  const allBtns = optionsGrid.querySelectorAll(".option-btn");
  allBtns.forEach(b => (b.disabled = true));

  if (selectedIdx === q.correct) {
    score += 10;
    scoreEl.textContent = score;
    clickedBtn.classList.add("correct");
    feedbackBox.className = "feedback show ok";
    feedbackBox.textContent = `✅ Super, Ys! (+10 pkt) — ${q.tip}`;

    if (score > bestScore) {
      bestScore = score;
      bestEl.textContent = bestScore;
      localStorage.setItem(cfg.storageKey, bestScore);
    }
  } else {
    clickedBtn.classList.add("wrong");
    allBtns[q.correct].classList.add("correct");
    feedbackBox.className = "feedback show err";
    feedbackBox.textContent = `❌ Prawie! Poprawnie: "${q.options[q.correct]}". ${q.tip}`;
  }

  nextBtn.textContent =
    currentIdx + 1 < questions.length ? "Następne pytanie →" : "🏆 Zobacz wynik końcowy!";
  nextBtn.className = "btn-next show";
}

function showSummary() {
  const maxScore = questions.length * 10;
  plHintEl.textContent = cfg.summaryTitle;
  enSentenceEl.textContent = `Twój wynik: ${score} / ${maxScore} pkt (+100 XP)`;
  optionsGrid.innerHTML = "";
  feedbackBox.className = "feedback show ok";
  feedbackBox.textContent =
    score >= Math.round(maxScore * 0.8) ? cfg.summaryHigh : cfg.summaryLow;

  nextBtn.textContent = "🔄 Zagraj jeszcze raz";
  nextBtn.className = "btn-next show";
  nextBtn.onclick = () => {
    currentIdx = 0;
    score = 0;
    scoreEl.textContent = 0;
    nextBtn.onclick = nextStep;
    renderQuestion();
  };
}

function nextStep() {
  currentIdx++;
  renderQuestion();
}

nextBtn.addEventListener("click", nextStep);
renderQuestion();
