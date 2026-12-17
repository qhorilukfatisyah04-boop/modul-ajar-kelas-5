const questions = [
  {
    q: "Apa yang menjadi pusat tata surya kita?",
    a: ["Bumi", "Bulan", "Matahari", "Mars"],
    correct: 2,
    explain: "Matahari merupakan pusat tata surya. Planet-planet bergerak mengelilinginya."
  },
  {
    q: "Berapa jumlah planet dalam tata surya kita?",
    a: ["6 planet", "7 planet", "8 planet", "9 planet"],
    correct: 2,
    explain: "Tata surya kita memiliki 8 planet, dari Merkurius hingga Neptunus."
  },
  {
    q: "Planet yang paling dekat dengan Matahari adalah ...",
    a: ["Venus", "Merkurius", "Bumi", "Mars"],
    correct: 1,
    explain: "Merkurius merupakan planet terdekat dengan Matahari."
  },
  {
    q: "Planet yang kita tinggali adalah ...",
    a: ["Jupiter", "Saturnus", "Bumi", "Uranus"],
    correct: 2,
    explain: "Bumi adalah tempat tinggal manusia dan berbagai makhluk hidup."
  },
  {
    q: "Planet yang terkenal dengan cincin indahnya adalah ...",
    a: ["Mars", "Saturnus", "Merkurius", "Venus"],
    correct: 1,
    explain: "Saturnus terkenal karena memiliki sistem cincin yang sangat jelas terlihat."
  },
  {
    q: "Planet terbesar dalam tata surya adalah ...",
    a: ["Bumi", "Mars", "Neptunus", "Jupiter"],
    correct: 3,
    explain: "Jupiter adalah planet terbesar dalam tata surya."
  },
  {
    q: "Planet yang dikenal sebagai planet merah adalah ...",
    a: ["Mars", "Venus", "Uranus", "Saturnus"],
    correct: 0,
    explain: "Mars disebut planet merah karena permukaannya mengandung banyak oksida besi."
  },
  {
    q: "Apa nama satelit alami Bumi?",
    a: ["Matahari", "Bulan", "Mars", "Komet"],
    correct: 1,
    explain: "Bulan adalah satelit alami Bumi yang mengelilingi Bumi."
  },
  {
    q: "Gerakan Bumi berputar pada porosnya disebut ...",
    a: ["Revolusi", "Rotasi", "Gravitasi", "Orbit"],
    correct: 1,
    explain: "Rotasi Bumi menyebabkan terjadinya pergantian siang dan malam."
  },
  {
    q: "Gerakan Bumi mengelilingi Matahari disebut ...",
    a: ["Rotasi", "Gerhana", "Revolusi", "Gravitasi"],
    correct: 2,
    explain: "Revolusi Bumi mengelilingi Matahari berlangsung sekitar 365¼ hari."
  }
];

let current = 0;
let score = 0;
let correctTotal = 0;
let answered = false;

const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next");
const progressEl = document.getElementById("progress");
const progressContainer = document.querySelector(".progress");

function showQuestion() {
  answered = false;
  const question = questions[current];

  document.getElementById("question-count").textContent =
    `Soal ${current + 1} dari ${questions.length}`;
  document.getElementById("number").textContent =
    `PERTANYAAN ${current + 1}`;
  document.getElementById("score").textContent = `⭐ Skor: ${score}`;
  questionEl.textContent = question.q;

  const progress = (current / questions.length) * 100;
  progressEl.style.width = `${progress}%`;
  progressContainer.setAttribute("aria-valuenow", String(progress));

  answersEl.replaceChildren();

  question.a.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    button.addEventListener("click", () => checkAnswer(index, button));
    answersEl.appendChild(button);
  });

  feedbackEl.className = "feedback";
  feedbackEl.textContent = "";
  nextBtn.hidden = true;
  nextBtn.textContent = current === questions.length - 1
    ? "Lihat Hasil Kuis 🏆"
    : "Soal Berikutnya ➜";
}

function checkAnswer(index, selectedButton) {
  if (answered) return;
  answered = true;

  const question = questions[current];
  const buttons = answersEl.querySelectorAll(".answer-btn");
  buttons.forEach(button => { button.disabled = true; });

  if (index === question.correct) {
    score += 10;
    correctTotal += 1;
    selectedButton.classList.add("correct");
    feedbackEl.className = "feedback show good";
    feedbackEl.textContent = `🎉 Hebat! Jawaban kamu benar! ${question.explain}`;
  } else {
    selectedButton.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    feedbackEl.className = "feedback show bad";
    feedbackEl.textContent =
      `😊 Belum tepat. Jawaban yang benar adalah ${question.a[question.correct]}. ${question.explain}`;
  }

  document.getElementById("score").textContent = `⭐ Skor: ${score}`;
  nextBtn.hidden = false;
}

function nextQuestion() {
  if (!answered) return;
  current += 1;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizEl.hidden = true;
  resultEl.hidden = false;

  progressEl.style.width = "100%";
  progressContainer.setAttribute("aria-valuenow", "100");
  document.getElementById("final-score").textContent = `${score} / 100`;
  document.getElementById("correct-count").textContent =
    `Jawaban benar: ${correctTotal} dari 10 soal.`;

  let message;
  let trophy;

  if (score >= 90) {
    message = "Luar biasa! Kamu adalah ahli tata surya! 🌟";
    trophy = "🏆";
  } else if (score >= 70) {
    message = "Bagus sekali! Pengetahuanmu tentang tata surya hebat! 🚀";
    trophy = "🥇";
  } else if (score >= 50) {
    message = "Bagus! Ayo belajar lagi agar semakin pintar! 😊";
    trophy = "🥈";
  } else {
    message = "Jangan menyerah! Terus belajar dan coba lagi! 💪";
    trophy = "🌈";
  }

  document.getElementById("message").textContent = message;
  document.getElementById("trophy").textContent = trophy;
}

function restartQuiz() {
  current = 0;
  score = 0;
  correctTotal = 0;
  answered = false;
  resultEl.hidden = true;
  quizEl.hidden = false;
  showQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
document.getElementById("restart").addEventListener("click", restartQuiz);

showQuestion();
