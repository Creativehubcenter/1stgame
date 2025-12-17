let score = 0;
let level = 1;
let currentQuestion = 0;

const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Tech Machine Language", "Home Tool Markup Language"],
    answer: 0
  },
  {
    question: "Which one is used for styling web pages?",
    options: ["HTML", "CSS", "Java"],
    answer: 1
  },
  {
    question: "Which language makes web pages interactive?",
    options: ["CSS", "HTML", "JavaScript"],
    answer: 2
  }
];

function loadQuestion() {
  document.getElementById("question").innerText = questions[currentQuestion].question;
  const buttons = document.querySelectorAll(".options button");
  buttons.forEach((btn, index) => {
    btn.innerText = questions[currentQuestion].options[index];
  });
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score += 10;
    document.getElementById("message").innerText = "✅ Correct! +10 points";
  } else {
    document.getElementById("message").innerText = "❌ Try again!";
  }

  document.getElementById("score").innerText = score;

  if (score % 20 === 0) {
    level++;
    document.getElementById("level").innerText = level;
    document.getElementById("message").innerText += " 🎉 Level Up!";
  }

  currentQuestion = (currentQuestion + 1) % questions.length;
  loadQuestion();
}

loadQuestion();
