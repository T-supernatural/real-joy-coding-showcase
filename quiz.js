// === QUIZ.JS ===

// ✅ Get selected subject
const subject = localStorage.getItem('subject');
document.getElementById('subjectTitle').innerText = `Subject: ${subject}`;

// === QUESTION BANK ===
// You can edit these or add more questions later
const questionsData = {
  Math: [
    { question: "What is 5 + 3?", options: ["6", "8", "9", "7"], answer: 1 },
    { question: "What is 10 ÷ 2?", options: ["3", "4", "5", "6"], answer: 2 },
    { question: "What is 7 × 6?", options: ["42", "36", "48", "40"], answer: 0 },
    { question: "What is 9 - 4?", options: ["3", "4", "5", "6"], answer: 2 },
    { question: "What is 12 ÷ 3?", options: ["2", "3", "4", "5"], answer: 2 },
    { question: "What is 15 + 10?", options: ["25", "20", "30", "15"], answer: 0 },
    { question: "What is 8 × 8?", options: ["64", "56", "72", "48"], answer: 0 },
    { question: "What is 20 - 8?", options: ["12", "10", "14", "8"], answer: 0 },
    { question: "What is 9 × 3?", options: ["18", "27", "21", "24"], answer: 1 },
    { question: "What is 100 ÷ 5?", options: ["15", "20", "25", "30"], answer: 1 },
  ],

  English: [
    { question: "Choose the correct spelling:", options: ["Recieve", "Receive", "Receeve", "Receve"], answer: 1 },
    { question: "A group of lions is called a:", options: ["Pack", "Pride", "Herd", "Swarm"], answer: 1 },
    { question: "Opposite of 'Hot' is:", options: ["Cold", "Cool", "Freeze", "Chill"], answer: 0 },
    { question: "Which is a noun?", options: ["Run", "Quickly", "Boy", "Blue"], answer: 2 },
    { question: "Which word is an adjective?", options: ["Dance", "Happy", "Eat", "Walk"], answer: 1 },
    { question: "Past tense of 'Go' is:", options: ["Gone", "Went", "Goed", "Going"], answer: 1 },
    { question: "A baby cat is called a:", options: ["Kitten", "Cub", "Puppy", "Chick"], answer: 0 },
    { question: "The plural of 'Leaf' is:", options: ["Leafs", "Leaves", "Leafes", "Leavs"], answer: 1 },
    { question: "Which is a pronoun?", options: ["He", "Book", "Apple", "Run"], answer: 0 },
    { question: "Fill in the blank: I ___ going to school.", options: ["is", "am", "are", "be"], answer: 1 },
  ],

  Science: [
    { question: "What part of the plant makes food?", options: ["Root", "Leaf", "Stem", "Flower"], answer: 1 },
    { question: "Which gas do humans need to breathe?", options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], answer: 0 },
    { question: "What is H2O commonly known as?", options: ["Salt", "Water", "Sugar", "Air"], answer: 1 },
    { question: "The sun is a ___?", options: ["Planet", "Star", "Comet", "Moon"], answer: 1 },
    { question: "Which organ pumps blood in the human body?", options: ["Brain", "Heart", "Lungs", "Kidney"], answer: 1 },
    { question: "Plants absorb water through their ___?", options: ["Leaves", "Roots", "Stem", "Flower"], answer: 1 },
    { question: "What do bees collect from flowers?", options: ["Nectar", "Water", "Dust", "Seeds"], answer: 0 },
    { question: "Which sense organ helps us see?", options: ["Nose", "Eyes", "Ears", "Skin"], answer: 1 },
    { question: "Earth revolves around the ___?", options: ["Moon", "Sun", "Stars", "Clouds"], answer: 1 },
    { question: "Which gas do plants release during photosynthesis?", options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"], answer: 1 },
  ],

  ICT: [
    { question: "What does ICT stand for?", options: ["Internet Computer Technology", "Information and Communication Technology", "Information Computer Tools", "Internet and Coding Techniques"], answer: 1 },
    { question: "Which device is used to enter data into a computer?", options: ["Monitor", "Printer", "Keyboard", "Speaker"], answer: 2 },
    { question: "Which part of the computer shows the output?", options: ["CPU", "Keyboard", "Monitor", "Mouse"], answer: 2 },
    { question: "The brain of the computer is the ___?", options: ["Mouse", "Monitor", "CPU", "Keyboard"], answer: 2 },
    { question: "What is the full meaning of CPU?", options: ["Central Processing Unit", "Computer Power Unit", "Central Program Unit", "Control Processing Unit"], answer: 0 },
    { question: "Which of these is an input device?", options: ["Mouse", "Speaker", "Monitor", "Projector"], answer: 0 },
    { question: "What type of software is MS Word?", options: ["System Software", "Application Software", "Utility Software", "Game Software"], answer: 1 },
    { question: "Which one stores permanent data?", options: ["RAM", "ROM", "Cache", "Register"], answer: 1 },
    { question: "Which device prints paper documents?", options: ["Scanner", "Printer", "Projector", "Speaker"], answer: 1 },
    { question: "What does www stand for?", options: ["World Wide Web", "Web Wide World", "Wide World Web", "World Web Wide"], answer: 0 },
  ],

  "General Knowledge": [
    { question: "Which is the largest continent?", options: ["Africa", "Asia", "Europe", "Australia"], answer: 1 },
    { question: "Who is the current President of Nigeria (2025)?", options: ["Goodluck Jonathan", "Bola Ahmed Tinubu", "Muhammadu Buhari", "Atiku Abubakar"], answer: 1 },
    { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: 1 },
    { question: "How many colors are there in a rainbow?", options: ["5", "6", "7", "8"], answer: 2 },
    { question: "Who wrote 'Things Fall Apart'?", options: ["Chimamanda Adichie", "Chinua Achebe", "Wole Soyinka", "Ngugi wa Thiong’o"], answer: 1 },
    { question: "Which ocean is the largest?", options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], answer: 2 },
    { question: "What is the capital of Nigeria?", options: ["Lagos", "Abuja", "Kano", "Port Harcourt"], answer: 1 },
    { question: "What currency is used in Nigeria?", options: ["Dollar", "Euro", "Pound", "Naira"], answer: 3 },
    { question: "Which animal is known as the King of the Jungle?", options: ["Tiger", "Lion", "Elephant", "Bear"], answer: 1 },
    { question: "What is the national flower of Nigeria?", options: ["Sunflower", "Tridax Daisy", "Costus Spectabilis", "Rose"], answer: 2 },
  ]
};


// === VARIABLES ===
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

// === INITIALIZE QUIZ ===
function startQuiz() {
  const allQuestions = questionsData[subject];
  // Randomize and pick 5 questions
  selectedQuestions = allQuestions.sort(() => 0.5 - Math.random()).slice(0, 5);
  showQuestion();
}

function showQuestion() {
  const questionData = selectedQuestions[currentQuestionIndex];
  document.getElementById('questionText').innerText = questionData.question;
  
  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach((btn, index) => {
    btn.innerText = questionData.options[index];
    btn.style.backgroundColor = "#fff";
    btn.disabled = false;
  });
}

function selectOption(selectedIndex) {
  const questionData = selectedQuestions[currentQuestionIndex];
  const buttons = document.querySelectorAll('.option-btn');

  buttons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === questionData.answer) {
      btn.style.backgroundColor = "green";
      btn.style.color = "white";
    } else if (index === selectedIndex && index !== questionData.answer) {
      btn.style.backgroundColor = "red";
      btn.style.color = "white";
    } else {
      btn.style.color = "#185a9d";
    }
  });

  if (selectedIndex === questionData.answer) {
    score++;
    document.getElementById('scoreDisplay').innerText = `Score: ${score}`;
  }
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < selectedQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const container = document.querySelector('.quiz-container');
  container.innerHTML = `
    <h2>Quiz Completed!</h2>
    <p>You scored ${score} out of ${selectedQuestions.length}</p>
    <p>${getMessage(score)}</p>
    <button onclick="goHome()">Go Home</button>
  `;
}

function getMessage(score) {
  if (score >= 4) return "🎉 Excellent! You’re a star!";
  if (score === 3) return "👍 Good job! Try again to improve.";
  return "💪 Keep learning! You’ll get there!";
}

function goHome() {
  window.location.href = "index.html";
}

// Start the quiz
startQuiz();
