import ProgressBarResult from "./ProgressBarResult"
import CorrectionAnswers from "./CorrectionAnswers"

export default function Result({questions, chosenAnswers, startStopGame, resetSelectedQuestions}) {

    let score = 0

    for (let i = 0; i < questions.length; i++) {
    chosenAnswers[i] === questions[i].goodAnswerIndex && score++
    }

    const answerList = questions.map((question, index) => <CorrectionAnswers chosenAnswer={chosenAnswers[index]} question={questions[index]} key={index}  />)

    function handleClick(){
        resetSelectedQuestions()
    }

    return(
        <div className="result">
            <ProgressBarResult scorePercent={Math.round((score / questions.length) * 100)} />
            <section className="correction-container" >
                <div className="header-review">
                    <h3>Question review</h3>
                    <button onClick={handleClick} className="quiz-button">Try again !</button>
                </div>
                {answerList}
            </section>
        </div>
    )
}