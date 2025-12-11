import { decode, encode } from "html-entities"
import Answer from "./Answer.jsx"

export default function QuizzLine({question, changeCurrentAnswerId, currentAnswerId}) {

    const decodedQuestion = decode(question.question)

    const answerList = question.allAnswers.map((answer, index) => 
        <li className="answer" key={index}>
            <Answer key={index} index={index} currentAnswerId={currentAnswerId} changeCurrentAnswerId={changeCurrentAnswerId} answer={answer} />
        </li>
    ) 
    
    console.log(question)

    return(
        <article className="question-container">
            <span className="question">
                {decodedQuestion}
            </span>
            <div className="question-chips-container">
                <span className="chip-container category">
                    <span className="material-symbols-outlined icon-category">category</span>
                    <span className="text-category">{question.category}</span>
                </span>
                <span className="chip-container type">
                    <span className="material-symbols-outlined icon-category">quiz</span>
                    <span className="text-category">{question.type === "multiple" ? "Multiple choice" : "True or False ?"}</span>
                </span>
                
            </div>
            <ul className="answers-container">
                {answerList}
            </ul>
        </article>
    )
}