const quizContainer = document.getElementById("quiz-container");

const questions = [
  {
    question: "What is one of the main roles of a House Committee member?",
    options: [
      "Planning social events for residents",
      "Collecting rent from residents", 
      "Teaching academic subjects",
      "Cleaning common areas"
    ],
    correct: 0,
    explanation: "House Committee members organize social events and activities to build community spirit!"
  },
  {
    question: "What does 'Reith Hall sisterhood' mean?",
    options: [
      "Only for sisters who live together",
      "A supportive community where women uplift each other",
      "A competitive environment",
      "A formal academic group"
    ],
    correct: 1,
    explanation: "Reith Hall sisterhood is about creating a supportive environment where every woman feels valued and empowered!"
  },
  {
    question: "Which quality is most important for a House Committee member?",
    options: [
      "Being the loudest person in meetings",
      "Having previous leadership experience only",
      "Being approachable and a good listener",
      "Living in the residence the longest"
    ],
    correct: 2,
    explanation: "Being approachable and listening to residents' needs is crucial for effective representation!"
  },
  {
    question: "What's a key challenge residents might face in university accommodation?",
    options: [
      "Having too much free time",
      "Balancing social life with academic responsibilities", 
      "Too many entertainment options",
      "Excessive room space"
    ],
    correct: 1,
    explanation: "Finding balance between social connections and academic success is a common challenge that House Committee can help address!"
  },
  {
    question: "How can a House Committee promote inclusivity?",
    options: [
      "Only organizing events for certain groups",
      "Making decisions without consulting residents",
      "Creating multiple ways for all residents to share feedback",
      "Limiting participation in activities"
    ],
    correct: 2,
    explanation: "True inclusivity means ensuring every resident has opportunities to participate and be heard!"
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let showResult = false;

function renderQuiz() {
  const q = questions[currentQuestion];

  quizContainer.innerHTML = `
    <div class="mb-8">
      <div class="flex justify-between text-sm text-muted-foreground mb-2">
        <span>Question ${currentQuestion + 1} of ${questions.length}</span>
        <span>Score: ${score}/${currentQuestion}</span>
      </div>
      <div class="bg-muted rounded-full h-3">
        <div class="bg-gradient-accent h-3 rounded-full transition-all duration-500" style="width:${(currentQuestion / questions.length)*100}%;"></div>
      </div>
    </div>

    <div class="rounded-lg text-card-foreground shadow-sm bg-gradient-card shadow-card border-2 border-white/30">
      <div class="flex flex-col space-y-1.5 p-6">
        <h3 class="font-semibold tracking-tight text-2xl text-foreground text-center">${q.question}</h3>
      </div>
      <div class="p-6">
        <div class="space-y-4">
          ${q.options.map((opt, idx) => `
            <button class="option-btn w-full text-left justify-start h-auto p-4 transition-all duration-300 border border-input bg-background hover:bg-accent">
              <span class="text-sm leading-relaxed">${opt}</span>
            </button>
          `).join("")}
        </div>
        <div id="explanation" class="mt-6 p-4 bg-gradient-accent rounded-lg border-2 border-primary/20 hidden">
          <p class="text-foreground font-medium"></p>
        </div>
        <div class="flex justify-center mt-6">
          <button id="submit-btn" class="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-2 curved-btn" disabled>Submit Answer</button>
        </div>
      </div>
    </div>
  `;

  // Add option listeners
  document.querySelectorAll(".option-btn").forEach((btn, index) => {
    btn.addEventListener("click", () => {
      selectedAnswer = index;
      document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("bg-primary/10","border-primary","text-primary"));
      btn.classList.add("bg-primary/10","border-primary","text-primary");
      document.getElementById("submit-btn").disabled = false;
    });
  });

  // Submit button
  const submitBtn = document.getElementById("submit-btn");
  submitBtn.disabled = false;

  // Remove previous listeners and attach new one
  submitBtn.replaceWith(submitBtn.cloneNode(true));
  const newSubmitBtn = document.getElementById("submit-btn");

  newSubmitBtn.addEventListener("click", () => {
    const explanationDiv = document.getElementById("explanation");
    explanationDiv.querySelector("p").textContent = `💡 ${q.explanation}`;
    explanationDiv.classList.remove("hidden");

    if (!showResult) { // increment score only once
      showResult = true;
      if (selectedAnswer === q.correct) score++;
    }

    // Highlight correct/wrong
    document.querySelectorAll(".option-btn").forEach((btn, idx) => {
      if (idx === q.correct) {
        btn.classList.add("bg-green-100","border-green-500","text-green-700");
      } else if (idx === selectedAnswer) {
        btn.classList.add("bg-red-100","border-red-500","text-red-700");
      }
      btn.disabled = true;
    });

    newSubmitBtn.textContent = currentQuestion < questions.length - 1 ? "Next Question →" : "See Results! 🎉";
    newSubmitBtn.disabled = false;
    newSubmitBtn.addEventListener("click", nextQuestion, { once: true });
  });
}

function nextQuestion() {
  currentQuestion++;
  selectedAnswer = null;
  showResult = false;

  if (currentQuestion < questions.length) {
    renderQuiz();
  } else {
    quizContainer.innerHTML = `
      <div class="max-w-2xl mx-auto p-8 bg-gradient-accent rounded-lg border-2 border-primary/20 text-center shadow-lg">
        <div class="mb-6">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trophy h-16 w-16 text-white mx-auto animate-bounce-gentle">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
            <path d="M4 22h16"></path>
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-white mb-4">Quiz Complete! 🎉</h2>
        <p class="text-2xl text-white mb-4">Your Score: ${score}/${questions.length}</p>
        <p class="text-white/90 text-lg mb-6">
          ${score/questions.length*100 >= 80 ? "Outstanding! 🌟" : score/questions.length*100 >=60 ? "Great job! 💜" : score/questions.length*100 >=40 ? "Good effort! 💖" : "Thanks for trying! 🌸"}
        </p>
        <button id="restart-btn" class="bg-white/20 hover:bg-white/30 text-white border-2 border-white/30 px-8 py-2 rounded-full">
          Try Again
        </button>
      </div>
    `;

    document.getElementById("restart-btn").addEventListener("click", () => {
      currentQuestion = 0;
      score = 0;
      selectedAnswer = null;
      renderQuiz();
    });
  }
}

// Initial render
renderQuiz();
