

import React, { useRef, useState, useEffect } from "react";
import "./Quiz.css";
import { data } from "../../assets/data";

const Quiz = () => {
  const [index, setIndex] = useState(0);
  const [quetions, setQuetion] = useState(data[0]);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [result, setResult] = useState(false);

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);
  const option_array = [option1, option2, option3, option4];


  useEffect(() => {
    setQuetion(data[index]);
    option_array.forEach((opt) => {
      if (opt.current) {
        opt.current.classList.remove("wrong");
        opt.current.classList.remove("correct");
      }
    });
  }, [index, result]); 

  const checkAns = (e, ans) => {
    if (lock === false) {
      if (quetions.ans === ans) {
        e.target.classList.add("correct");
        setLock(true);
        setScore((pre) => pre + 1);
      } else {
        e.target.classList.add("wrong");
        setLock(true);
        const correctOpt = option_array[quetions.ans - 1];
        if (correctOpt && correctOpt.current) {
          correctOpt.current.classList.add("correct");
        }
      }
    }
  };

  const next = () => {
    if (lock === true) {
      if (index === data.length - 1) {
        setResult(true);
        return;
      }
      setIndex((prev) => prev + 1);
      setLock(false);
    }
  };

  const restart = () => {
    setIndex(0);
    setScore(0);
    setLock(false); // important: unlock so options work again
    setResult(false);
    // no need to manually clear classes here because the useEffect above will run
    // after the re-render and clear classes when index/result changes
  };

  return (
    <div className="container">
      <h1>Quiz App</h1>
      <hr />
      {result ? (
        <div className="result">
          <h2>Quiz Completed!</h2>
          <p>
            Your Score: {score} / {data.length}
          </p>
          <button onClick={restart}>Restart Quiz</button>
        </div>
      ) : (
        <>
          <h2>
            {index + 1}. {quetions.question}
          </h2>
          <ul>
            <li ref={option1} onClick={(e) => checkAns(e, 1)}>
              {quetions.option1}
            </li>
            <li ref={option2} onClick={(e) => checkAns(e, 2)}>
              {quetions.option2}
            </li>
            <li ref={option3} onClick={(e) => checkAns(e, 3)}>
              {quetions.option3}
            </li>
            <li ref={option4} onClick={(e) => checkAns(e, 4)}>
              {quetions.option4}
            </li>
          </ul>
          <button onClick={next} disabled={!lock}>
            Next
          </button>
          <div className="index">
            {index + 1} of {data.length} questions
          </div>
        </>
      )}
    </div>
  );
};

export default Quiz;
