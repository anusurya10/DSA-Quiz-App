document.addEventListener("DOMContentLoaded", () => {
  const questions = [
    {
      question: "Which data structure uses FIFO (First In First Out)?",
      options: ["Stack", "Queue", "Tree", "Graph"],
      answer: "Queue"
    },
    {
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
      answer: "O(log n)"
    },
    {
      question: "Which of these is NOT a linear data structure?",
      options: ["Array", "Linked List", "Tree", "Stack"],
      answer: "Tree"
    },
    {
      question: "Bubble sort has a worst-case time complexity of:",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"],
      answer: "O(n²)"
    },
    {
      question: "Which data structure uses LIFO (Last In First Out)?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      answer: "Stack"
    }
  ];
  let currentIndex = 0;
  let score = 0;
  let selectedOption = null; 
  const questionCounter = document.getElementById("question-counter");
  const questionText = document.getElementById("question-text");
  const optionsContainer = document.getElementById("options-container");
  const quizBox = document.getElementById("quiz-box");
  const resultBox = document.getElementById("result-box");
  const scoreText = document.getElementById("score-text");
  const restartBtn = document.getElementById("restart-btn");
  const lockBtn = document.getElementById("lock-btn");
  const progressFill = document.getElementById("progress-fill");
  function shuffle(array) {
    const copy = [...array];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  loadQuestion();
  function loadQuestion() {
    selectedOption = null;
    lockBtn.disabled = true;
    lockBtn.textContent = "Lock Answer";
    const current = questions[currentIndex];
    questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    questionText.textContent = current.question;
    updateProgressBar();
    const shuffledOptions = shuffle(current.options);
    optionsContainer.innerHTML = "";
    shuffledOptions.forEach((option) => {
      const btn = document.createElement("button");
      btn.textContent = option;
      btn.classList.add("option-btn");
      btn.addEventListener("click", () => chooseOption(option, btn));
      optionsContainer.appendChild(btn);
    });
  }
  function updateProgressBar() {
    const percent = (currentIndex / questions.length) * 100;
    progressFill.style.width = `${percent}%`;
  }
  function chooseOption(selected, btnEl) {
    selectedOption = selected;
    document.querySelectorAll(".option-btn").forEach((btn) => btn.classList.remove("selected"));
    btnEl.classList.add("selected");
    lockBtn.disabled = false; 
  }
  lockBtn.addEventListener("click", () => {
    if (selectedOption === null) return;

    const current = questions[currentIndex];
    const allButtons = document.querySelectorAll(".option-btn");
    allButtons.forEach((btn) => (btn.disabled = true));
    lockBtn.disabled = true;

    allButtons.forEach((btn) => {
      if (btn.textContent === selectedOption && selectedOption === current.answer) {
        btn.classList.add("correct");
      } else if (btn.textContent === selectedOption) {
        btn.classList.add("incorrect");
      }
      if (btn.textContent === current.answer) {
        btn.classList.add("correct");
      }
    });

    if (selectedOption === current.answer) score++;

    setTimeout(() => {
      currentIndex++;
      if (currentIndex < questions.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }, 900);
  });

  function showResult() {
    progressFill.style.width = "100%";
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreText.textContent = `You scored ${score} out of ${questions.length}`;
  }

  restartBtn.addEventListener("click", () => {
    currentIndex = 0;
    score = 0;
    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");
    loadQuestion();
  });
});
