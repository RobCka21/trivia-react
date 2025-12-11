import { decode } from "html-entities"


export default function Answer({answer, index, changeCurrentAnswerId, currentAnswerId}) {
    
    const decodedAnswer= decode(answer)

    const isSelected = currentAnswerId === index

    function indexToLetter(index) {
  return String.fromCharCode(65 + index); 
}

    return(
            <div
  className={`quiz-option-body ${isSelected ? "is-selected" : ""}`}
  onClick={() => changeCurrentAnswerId(index)}
>
  <div className="quiz-option-circle">
    <span className="material-symbols-outlined quiz-option-check">
      check
    </span>
  </div>

  <p className="quiz-option-text">
    {decodedAnswer}
  </p>

  <span className="quiz-option-letter">
    {indexToLetter(index)}
  </span>
</div>
    )

}