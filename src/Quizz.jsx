import QuizzLine from "./QuizzLine"
import { useState } from "react"
import ProgressBar from "./ProgressBar"
import HeaderQuizz from "./HeaderQuizz"
import Result from "./Result"

export default function Quizz({questions, startStopGame, restartGame}) {
    // States
    const [currentIndex, setCurrentIndex] = useState(0)
    const [chosenAnswers, setChosenAnswers] = useState([])
    const [currentAnswerId, setCurrentAnswerId] = useState(null)

    // Derived from State
    const currentQuestion = questions[currentIndex]
    const isGameOver = currentIndex + 1 > questions.length

    // SideEffect


    // Augmenter l'index du quizz de 1
    function nextQuestion() {
    setCurrentIndex(prev => prev + 1)
    }

    // Reset l'index à 0
    function resetQuiz() {
    setCurrentIndex(0)
    }

    function validateAnswer(currentAnswer) {
        setChosenAnswers(prev => [...prev, currentAnswer])
        setCurrentAnswerId(null)
        nextQuestion()
    }

    function changeCurrentAnswerId(clickedAnswerId) {
        setCurrentAnswerId(clickedAnswerId)
    }

        function resetSelectedQuestions(){
            setChosenAnswers([])
            setCurrentAnswerId(null)
            setCurrentIndex(0)
            startStopGame()
            restartGame()
        }

    return(
        <main>
            {!isGameOver && <>
            <HeaderQuizz currentIndex={currentIndex} numberOfQuestions={questions.length} />
            <QuizzLine changeCurrentAnswerId={changeCurrentAnswerId} currentAnswerId={currentAnswerId} question={currentQuestion}/>
            <div className="button-container">
                <button onClick={resetSelectedQuestions} className="restart-button">Restart</button>
                <button disabled={currentAnswerId== null} onClick={() => validateAnswer(currentAnswerId)} className="quiz-button">{currentIndex + 1 === questions.length ? "Continue to Result" : "Next Question"}</button>
            </div>
            </>}
            {isGameOver && <Result resetSelectedQuestions={resetSelectedQuestions} questions={questions} chosenAnswers={chosenAnswers} />}

        </main>
    )
}