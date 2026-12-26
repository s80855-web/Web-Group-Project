"use strict";

// Open the modal named by each button's data-dialog attribute.
document.querySelectorAll("[data-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.dialog);
    if (dialog && !dialog.open) dialog.showModal();
  });
});

// The quiz is local. It scores three questions and never sends any answers.
const quiz = document.getElementById("quiz-form");
if (quiz) {
  const questions = [
    {
      prompt: "Which action can help reduce ocean plastic?",
      choices: ["Use a refillable bottle", "Leave litter on the beach", "Throw rubbish into rivers"],
      answer: 0,
      explanation: "A refillable bottle replaces disposable ones."
    },
    {
      prompt: "Which zone has enough sunlight for photosynthesis?",
      choices: ["Hadal Zone", "Sunlight Zone", "Midnight Zone"],
      answer: 1,
      explanation: "The Sunlight Zone receives enough light for photosynthesis."
    },
    {
      prompt: "What is marine snow?",
      choices: ["Frozen seawater", "Bubbles from a submersible", "Organic particles that sink through the ocean"],
      answer: 2,
      explanation: "Marine snow carries organic matter to deeper water."
    }
  ];
  const counter = quiz.querySelector(".quiz-counter");
  const question = document.getElementById("quiz-question");
  const choices = document.getElementById("quiz-choices");
  const feedback = document.getElementById("quiz-feedback");
  const check = document.getElementById("quiz-check");
  const next = document.getElementById("quiz-next");
  let current = 0;
  let score = 0;
  let graded = false;

  function showQuestion() {
    const item = questions[current];
    graded = false;
    counter.textContent = "Question " + (current + 1) + " of " + questions.length;
    question.textContent = item.prompt;
    choices.replaceChildren();
    item.choices.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "quiz-option";
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "answer";
      radio.value = index;
      const letter = document.createElement("span");
      letter.className = "letter";
      letter.setAttribute("aria-hidden", "true");
      letter.textContent = String.fromCharCode(65 + index);
      label.append(radio, letter, document.createTextNode(option));
      choices.append(label);
    });
    feedback.textContent = "";
    check.hidden = false;
    next.hidden = true;
  }

  quiz.addEventListener("submit", (event) => {
    event.preventDefault();
    if (graded) return;
    const selected = choices.querySelector("input:checked");
    if (!selected) {
      feedback.textContent = "Choose an answer first.";
      return;
    }
    graded = true;
    const item = questions[current];
    const correct = Number(selected.value) === item.answer;
    if (correct) score++;
    const last = current === questions.length - 1;
    feedback.textContent = (correct ? "Correct! " : "Not quite. ") + item.explanation +
      (last ? " Final score: " + score + " / " + questions.length + "." : "");
    choices.querySelectorAll("input").forEach((input) => { input.disabled = true; });
    check.hidden = true;
    next.textContent = last ? "Try Again" : "Next Question";
    next.hidden = false;
    next.focus();
  });

  next.addEventListener("click", () => {
    if (current === questions.length - 1) {
      current = 0;
      score = 0;
    } else {
      current++;
    }
    showQuestion();
    choices.querySelector("input").focus();
  });
  showQuestion();
}

// Validate the demo form in the browser without sending or storing personal data.
const feedbackForm = document.getElementById("feedback-form");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    feedbackForm.querySelector(".form-status").textContent =
      "The form is valid. This demo does not send your feedback.";
  });
}
