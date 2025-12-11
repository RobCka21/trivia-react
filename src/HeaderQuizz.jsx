import ProgressBar from "./ProgressBar"


export default function({currentIndex, numberOfQuestions}) {
    const percentage = ((currentIndex + 1) / numberOfQuestions) * 100

    return(
        <header>
        <span className="quiz-progress-label">IN PROGRESS</span>
        <div className="header-row">
            <span className="quiz-progress-title">Question {currentIndex + 1} of {numberOfQuestions}</span>
            <span className="percentage">{percentage}%</span>
        </div>
        <ProgressBar percentage={percentage}/>
        </header>)
}

