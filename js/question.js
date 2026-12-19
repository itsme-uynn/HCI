// Stub: returns dummy questions. API WILL BE IMPLEMENTED
const questions = [
  { text: "Question 1: Who painted this artwork?",
    options: ["Answer option", "Answer option", "Answer option", "Answer option"] },
  { text: "Question 2: When was it painted?",
    options: ["Answer option", "Answer option", "Answer option", "Answer option"] },
];

let current = 0;
const chosen = [];   // selected answer for each question

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

function render() {
  const q = questions[current];
  questionEl.textContent = q.text;
  answersEl.innerHTML = "";

  q.options.forEach((option, i) => {
    const button = document.createElement("button");
    button.className = "answer" + (chosen[current] === i ? " selected" : "");
    button.textContent = "ABCD"[i] + " - " + option;
    button.onclick = () => { chosen[current] = i; render(); };
    answersEl.appendChild(button);
  });

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === questions.length - 1;
}

prevBtn.onclick = () => { current--; render(); };
nextBtn.onclick = () => { current++; render(); };
render();
