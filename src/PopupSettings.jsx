import { useState } from "react"

export default function PopupSettings({difficulty, numberOfQuestions, setNumberOfQuestion, setDifficulty, setIsModalVisible, setPartyCount}) {
    const [selectedDifficulty, setSelectedDifficulty] = useState(difficulty)
    const [selectednumberOfQuestions, setSelectednumberOfQuestions] = useState(numberOfQuestions)

    function hideModal() {
        setIsModalVisible(false)
    }

    function changeDifficulty(choice) {
        setSelectedDifficulty(choice)
    }

    function changeNumberOfQuestions(choice) {
        setSelectednumberOfQuestions(choice)
    }

    function validateChoices(){
        setNumberOfQuestion(selectednumberOfQuestions)
        setDifficulty(selectedDifficulty)
        setIsModalVisible(false)
        setPartyCount(prev => prev + 1)
    }

    const numberOfQuestionPossible = [3, 5, 7, 10]
    const diffcultyPossible = ["Easy","Medium", "Hard"]

    const listOfNumbers = numberOfQuestionPossible.map((item, index) => 
        <span key={index} className={`settings-list ${selectednumberOfQuestions === item && `selected`}`} onClick={() => changeNumberOfQuestions(item)}>
            {item}
        </span>)

        const listOfDifficulty = diffcultyPossible.map((item, index) => 
    <span key={index} className={`settings-list ${selectedDifficulty === item && `selected`}`} onClick={() => changeDifficulty(item)}>
        {item}
    </span>)

    return(
       <div className="modal-overlay">
  <div className="modal">
    
    <div className="modal-header">
      <h2>Settings</h2>
      <button className="modal-close">
        <span className="material-symbols-outlined" onClick={hideModal}>close</span>
      </button>
    </div>

    <div className="all-settings">
        <div className="modal-content">
            <span>How many questions ?</span>
            <div className="set-li">{listOfNumbers}</div>
        </div>
        <div className="modal-content">
            <span>Of what difficulty ?</span>
            <div className="set-li">{listOfDifficulty}</div>
        </div>
        
    </div>
    <div className="modal-footer">
      <button onClick={() => validateChoices()} className="modal-confirm">Save</button>
    </div>
        </div>
  </div>
    )
}