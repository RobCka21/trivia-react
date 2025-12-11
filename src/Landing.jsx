import { useState } from "react"

export default function Landing({startStopGame, difficulty, setIsModalVisible}) {

    function showModal() {
        setIsModalVisible(true)
    }

    console.log(difficulty)
    const tags = [{
        text:"5 questions",
        icon:"quiz"
    },
    {
        text:`${difficulty}`,
        icon:"equalizer" 
    }]

    const chipList = tags.map((chip, index) => 
        <div key={index} className='chip-container'>
            <span className="material-symbols-outlined chip-icon">{chip.icon}</span>
            <span className="chip-text">{chip.text}</span>
        </div>
    )

    return(
        <section className="landing">
            <h1>Quizz de culture générale</h1>
            <p>Prêt à te lancer dans ce quizz qui me sert à m'entrainer à coder en React?</p>
            <p>Tu vas avoir <span className="text-green">5 questions</span> qui te seront proposées. Dès que tu valides ta réponse, impossible de revenir en arrière. <span className="text-green">Ton objectif : faire un 5/5 !</span> Bonne chance.</p>
            <div className="settings">
                <div className="chips-container">{chipList}</div>
                <span onClick={showModal} className="change-settings">Change settings</span>
            </div>
            <button onClick={startStopGame}>C'est parti !</button>
        </section>
    )
}