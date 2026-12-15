// Quantum Quest AI — interactive educational website
const $ = (id) => document.getElementById(id);

// Mobile navigation
const menuToggle = $("menuToggle");
const nav = $("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Water conservation calculator (illustrative flow rates)
const shower = $("shower"), tap = $("tap");
function updateSavings() {
  const showerMinutes = Number(shower.value);
  const tapMinutes = Number(tap.value);
  $("showerValue").textContent = `${showerMinutes} min`;
  $("tapValue").textContent = `${tapMinutes} min`;
  const weeklyLitres = Math.round((showerMinutes * 9 + tapMinutes * 6) * 7);
  $("savings").textContent = `${weeklyLitres.toLocaleString()} L`;
}
shower.addEventListener("input", updateSavings);
tap.addEventListener("input", updateSavings);
updateSavings();

// Educational water sample interpreter. This is transparent rule-based guidance,
// not a trained AI model, laboratory test, or drinking-water safety certification.
const ph = $("ph"), turbidity = $("turbidity"), tds = $("tds");
function syncLabValues() {
  $("phValue").textContent = Number(ph.value).toFixed(1);
  $("turbidityValue").textContent = `${Number(turbidity.value).toFixed(1)} NTU`;
  $("tdsValue").textContent = `${Number(tds.value).toLocaleString()} mg/L`;
}
[ph, turbidity, tds].forEach(el => el.addEventListener("input", syncLabValues));
syncLabValues();

$("analyzeBtn").addEventListener("click", () => {
  const p = Number(ph.value), t = Number(turbidity.value), d = Number(tds.value);
  const observations = [];
  let flags = 0;
  if (p < 6.5 || p > 8.5) {
    observations.push(`The pH value (${p.toFixed(1)}) is outside the commonly used 6.5–8.5 operational guideline range. pH alone does not determine safety.`);
    flags++;
  } else observations.push(`The pH value (${p.toFixed(1)}) is within the commonly used 6.5–8.5 range.`);
  if (t > 5) {
    observations.push(`Turbidity (${t.toFixed(1)} NTU) is elevated in this example. Cloudiness can interfere with disinfection and may indicate suspended material.`);
    flags++;
  } else observations.push(`Turbidity (${t.toFixed(1)} NTU) is relatively low in this example. Low turbidity does not rule out germs or dissolved contaminants.`);
  if (d > 500) {
    observations.push(`Total dissolved solids (${d.toLocaleString()} mg/L) are high compared with a commonly referenced 500 mg/L acceptability value. TDS does not identify which substances are present.`);
    flags++;
  } else observations.push(`Total dissolved solids (${d.toLocaleString()} mg/L) are below 500 mg/L. This measurement alone cannot establish that water is safe.`);
  const title = flags === 0 ? "No obvious indicator flags" : flags === 1 ? "One indicator needs attention" : "Multiple indicators need attention";
  $("resultState").innerHTML = `<span class="result-icon">${flags === 0 ? "◉" : "!"}</span><div><strong>${title}</strong><small>Educational interpretation of the values entered</small></div>`;
  $("resultDetails").innerHTML = `<p><strong>What the indicators suggest:</strong></p><ul>${observations.map(x => `<li>${x}</li>`).join("")}</ul><p><strong>Next step:</strong> Use a certified laboratory and follow local drinking-water standards before deciding whether a source is safe.</p>`;
});

// Short knowledge quiz
const questions = [
  {q:"Can water that looks clear still contain harmful germs?",a:["Yes, harmful microorganisms may be invisible","No, clear water is always safe","Only river water can contain germs"],correct:0,why:"Correct. Many microorganisms and some chemical contaminants cannot be seen with the naked eye."},
  {q:"Which process turns liquid water into water vapour?",a:["Condensation","Evaporation","Precipitation"],correct:1,why:"Evaporation happens when liquid water gains energy and changes into water vapour."},
  {q:"Which action can help reduce water wastage at home?",a:["Leaving taps running","Ignoring leaking pipes","Repairing leaks promptly"],correct:2,why:"Fixing leaks prevents treated water from being lost unnecessarily."},
  {q:"What does turbidity describe?",a:["How cloudy water is","How salty water is","How hot water is"],correct:0,why:"Turbidity is a measure of water cloudiness caused by suspended particles. It is not a complete safety test."}
];
let questionIndex = 0, score = 0, selected = null, answered = false;
function renderQuestion() {
  const q = questions[questionIndex];
  $("quizProgress").textContent = `QUESTION ${questionIndex + 1} / ${questions.length}`;
  $("quizProgressBar").style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  $("questionText").textContent = q.q;
  $("quizFeedback").textContent = "Choose an answer to continue.";
  $("nextQuestion").disabled = true;
  $("nextQuestion").textContent = questionIndex === questions.length - 1 ? "See my score →" : "Next question →";
  const list = $("answerList");
  list.innerHTML = "";
  selected = null; answered = false;
  q.a.forEach((answer, i) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.type = "button";
    button.textContent = answer;
    button.addEventListener("click", () => chooseAnswer(i));
    list.appendChild(button);
  });
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true; selected = index;
  const q = questions[questionIndex];
  const buttons = [...$("answerList").children];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === q.correct) button.classList.add("correct");
    if (i === index && index !== q.correct) button.classList.add("incorrect");
    if (i === index) button.classList.add("selected");
  });
  const correct = index === q.correct;
  if (correct) score++;
  $("quizFeedback").textContent = `${correct ? "That's right! " : "Not quite. "}${q.why}`;
  $("nextQuestion").disabled = false;
}
$("nextQuestion").addEventListener("click", () => {
  if (!answered) return;
  if (questionIndex < questions.length - 1) {
    questionIndex++;
    renderQuestion();
  } else {
    $("quizProgress").textContent = "QUIZ COMPLETE";
    $("questionText").textContent = `You scored ${score} out of ${questions.length}!`;
    $("answerList").innerHTML = `<p class="quiz-complete">${score === questions.length ? "Excellent work — you're a Water Guardian!" : "Great effort! Keep exploring the learning sections to build your water knowledge."}</p><button class="answer-option" id="restartQuiz">↻ Try the quiz again</button>`;
    $("restartQuiz").addEventListener("click", () => { questionIndex = 0; score = 0; renderQuestion(); });
    $("quizFeedback").textContent = "Every new fact can inspire a better habit.";
    $("nextQuestion").disabled = true;
    $("nextQuestion").textContent = "Completed ✓";
  }
});
renderQuestion();

$("year").textContent = new Date().getFullYear();
