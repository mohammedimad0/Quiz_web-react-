import React, { useRef, useState } from "react";
import { psychologyQuiz } from "../assets/data";

function QuizApp() {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  let option0 = useRef(null);
  let option1 = useRef(null);
  let option2 = useRef(null);
  let option3 = useRef(null);
  let option_array = [option0, option1, option2, option3];

  const checkAns = (e, ans) => {
    if (lock) return;
    if (psychologyQuiz[index].correctIndex === ans  ) {
      e.target.classList.add("correct");
      setScore(score + 1);
    } else {
      e.target.classList.add("wrong");
      option_array[psychologyQuiz[index].correctIndex].current.classList.add("correct");
    }
    setLock(true);
  };

  const onNext = () => {
    if (!lock) return;
    if (index === psychologyQuiz.length - 1) {
      setShowResult(true);
      return;
    }
    option_array.forEach((opt) => opt.current.classList.remove("correct", "wrong"));
    setIndex(index + 1);
    setLock(false);
  };

  const onRestart = () => {
   
    setIndex(0);
    setScore(0);
    setLock(false);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="container">
        <h1>Quiz App</h1>
        <h2>You scored {score} out of {psychologyQuiz.length}</h2>
        <button onClick={onRestart}>Restart</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <h3>{index + 1}. {psychologyQuiz[index].question}</h3>
      <ul>
        <li ref={option0} onClick={(e) => checkAns(e, 0)}>{psychologyQuiz[index].options[0]}</li>
        <li ref={option1} onClick={(e) => checkAns(e, 1)}>{psychologyQuiz[index].options[1]}</li>
        <li ref={option2} onClick={(e) => checkAns(e, 2)}>{psychologyQuiz[index].options[2]}</li>
        <li ref={option3} onClick={(e) => checkAns(e, 3)}>{psychologyQuiz[index].options[3]}</li>
      </ul>
      <button onClick={onNext}>
        {index === psychologyQuiz.length - 1 ? "Finish" : "Next"}
      </button>
      <p>Question {index + 1} of {psychologyQuiz.length}</p>
    </div>
  );
}

export default QuizApp;