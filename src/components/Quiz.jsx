import { useCallback, useRef, useState } from "react";
import question from "../../question";
import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";
import Question from "./Question";
export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);
  const [answerState, setAnswerState] = useState("");

  const activeQuestionIndex =
    answerState === "" ? userAnswers.length : userAnswers.length - 1;
  const quizIsComplete = activeQuestionIndex === question.length;

  const handleSelectedAnswer = useCallback(
    function handleSelectedAnswer(selectedAnswer) {
      setAnswerState("answered");
      setUserAnswers((prevAnswer) => {
        return [...prevAnswer, selectedAnswer];
      });
      setTimeout(() => {
        if (selectedAnswer === question[activeQuestionIndex].answers[0]) {
          setAnswerState("correct");
        } else {
          setAnswerState("wrong");
        }

        setTimeout(() => {
          setAnswerState("");
        }, 2000);
      }, 1000);
    },
    [activeQuestionIndex]
  );

  const handleSkipAnswer = useCallback(
    () => handleSelectedAnswer(null),
    [handleSelectedAnswer]
  );

  if (quizIsComplete) {
    console.log("asdd");
    return (
      <div id="summary">
        <h1>quiz is completed</h1>
      </div>
    );
  }
  
  return (
    <Question 
    key={activeQuestionIndex}
    questionText={question[activeQuestionIndex].text}
    answers={question[activeQuestionIndex].answers}
    selectedAnswer={userAnswers[userAnswers.length -1]}
    answerState={answerState}
    onSelectAnswer={handleSelectedAnswer}
    />
  );
}
