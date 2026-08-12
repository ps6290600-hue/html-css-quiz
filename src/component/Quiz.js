import React, { useState, useEffect } from "react";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks Text Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "Which HTML tag is used to create a paragraph?",
    options: ["<p>", "<h1>", "<br>", "<div>"],
    answer: "<p>"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "Which tag is used to insert an image?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: "<img>"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: "color"
  },
  {
    question: "Which CSS property changes the background color?",
    options: ["bgcolor", "background-color", "color", "background"],
    answer: "background-color"
  },
  {
    question: "Which CSS property is used to change the font size?",
    options: ["font-style", "text-size", "font-size", "size"],
    answer: "font-size"
  },
  {
    question: "Which symbol is used for an ID selector in CSS?",
    options: [".", "#", "*", "$"],
    answer: "#"
  },
  {
    question: "Which symbol is used for a class selector in CSS?",
    options: ["#", ".", "*", "&"],
    answer: "."
  }
];

function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showResult, setShowResult] = useState(false);

  // Timer
  useEffect(() => {
    if (showResult) return;

    if (timeLeft === 0) {
      handleNext();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((time) => time - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, showResult]);

  const handleAnswer = (answer) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    const current = questions[currentQuestion];

    const answerGiven = selectedAnswer || "Not Answered";

    setUserAnswers((prev) => [
      ...prev,
      {
        question: current.question,
        selected: answerGiven,
        correct: current.answer
      }
    ]);

    if (selectedAnswer === current.answer) {
      setScore((prev) => prev + 1);
    }

    if (currentQuestion === questions.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion((prev) => prev + 1);
      setSelectedAnswer("");
      setTimeLeft(30);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setUserAnswers([]);
    setScore(0);
    setTimeLeft(30);
    setShowResult(false);
  };

  if (showResult) {
    const finalScore = score;
    const percentage = (finalScore / questions.length) * 100;

    return (
      <div className="quiz-container result">
        <h1>🎉 Quiz Result</h1>

        <div className="score">
          Marks: {finalScore} / {questions.length}
        </div>

        <div className="percentage">
          Percentage: {percentage}%
        </div>

        <h2>Answer Review</h2>

        {userAnswers.map((item, index) => (
          <div
            key={index}
            className={
              item.selected === item.correct
                ? "answer correct"
                : "answer wrong"
            }
          >
            <p>
              <strong>
                {index + 1}. {item.question}
              </strong>
            </p>

            <p>
              Your answer: <strong>{item.selected}</strong>
            </p>

            <p>
              Correct answer: <strong>{item.correct}</strong>
            </p>

            <p>
              {item.selected === item.correct
                ? "✅ Correct"
                : "❌ Wrong"}
            </p>
          </div>
        ))}

        <button className="next-btn" onClick={restartQuiz}>
          🔄 Try Again
        </button>
      </div>
    );
  }

  const current = questions[currentQuestion];

  return (
    <div className="quiz-container">
      <h1>📝 HTML & CSS Quiz</h1>

      <div className="timer">
        ⏱️ Time Left: {timeLeft}s
      </div>

      <p>
        Question {currentQuestion + 1} of {questions.length}
      </p>

      <div className="question">
        <h2>{current.question}</h2>

        <div className="options">
          {current.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              style={{
                background:
                  selectedAnswer === option ? "#667eea" : "white",
                color:
                  selectedAnswer === option ? "white" : "#333"
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <button className="next-btn" onClick={handleNext}>
        {currentQuestion === questions.length - 1
          ? "Finish Quiz"
          : "Next →"}
      </button>
    </div>
  );
}

export default Quiz;