import { decode } from "html-entities"


export default function CorrectionAnswers({chosenAnswer, question}) {
    
    const isCorrect = chosenAnswer === question.goodAnswerIndex
    const correctAnswer = decode(question.correct_answer)
    const userAnswer = decode(question.allAnswers[chosenAnswer])
    const currentQuestion = decode(question.question)

    return(
    <div
      className={`review-item ${isCorrect ? "is-correct" : "is-wrong"}`}
    >
      <div className="review-top">
        <div className={`review-icon ${isCorrect ? "icon-correct" : "icon-wrong"}`}>
          <span className="material-symbols-outlined">
            {isCorrect ? "check" : "close"}
          </span>
        </div>

        <div className="review-content">
          <h3 className="review-question">{currentQuestion}</h3>

          {isCorrect ? (
            <p className="review-answer">
              Your Answer:{" "}
              <span className="text-correct">
                {userAnswer}
              </span>
            </p>
          ) : (
            <div className="review-answers">
              <p className="review-answer">
                Your Answer:{" "}
                <span className="text-wrong line-through">
                  {userAnswer}
                </span>
              </p>
              <p className="review-correct">
                Correct Answer:{" "}
                <span className="text-correct">{correctAnswer}</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}