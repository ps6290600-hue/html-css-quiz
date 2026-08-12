import React from "react";

function Result({ questions, answers }) {
  const score = answers.filter(
    (answer) => answer.isCorrect
  ).length;

  const total = questions.length;
  const percentage = (score / total) * 100;

  return (
    <div className="result">
      <h1>Quiz Result 🎉</h1>

      <h2>
        Marks: {score} / {total}
      </h2>

      <h2>
        Percentage: {percentage}%
      </h2>

      <hr />

      <h2>Answer Review</h2>

      {answers.map((item, index) => (
        <div
          key={index}
          className={item.isCorrect ? "correct" : "wrong"}
        >
          <h3>
            Question {index + 1}
          </h3>

          <p>
            <strong>{item.question}</strong>
          </p>

          <p>
            Your Answer: {item.yourAnswer}
          </p>

          <p>
            Correct Answer: {item.correctAnswer}
          </p>

          <p>
            {item.isCorrect
              ? "✅ Correct"
              : "❌ Wrong"}
          </p>
        </div>
      ))}

      <button onClick={() => window.location.reload()}>
        Try Again
      </button>
    </div>
  );
}

export default Result;