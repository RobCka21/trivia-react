import { useState, useEffect } from 'react'
import Landing from './Landing'
import Quizz from './Quizz'
import PopupSettings from './PopupSettings'

function App() {
  const [numberOfQuestions, setNumberOfQuestion] = useState(5)
  const [difficulty, setDifficulty] = useState("Easy")
  const [isStarted, setIsStarted] = useState(false)
  const [questions, setQuestions] = useState(null)
  const [partyCount, setPartyCount] = useState(0)
  const [isModalVisible, setIsModalVisible] = useState(false)



  const allDifficulties = ["Easy","Medium", "Hard"]
  const DifficultyUrl = difficulty === null ? "" : `&difficulty=${difficulty.toLowerCase()}`

  // Fetch la data et recréer l'objet question
  useEffect(() => {
    fetch(`https://opentdb.com/api.php?amount=${numberOfQuestions}${DifficultyUrl}`)
      .then((res) => res.json())
      .then((data) => {
        const formattedArray = data.results.map((result) => {

        // On génère un index aléatoire
        const randomIndex = Math.floor(Math.random() * (result.incorrect_answers.length + 1))
        // On copie les mauvaises réponses 
        const allAnswers = [...result.incorrect_answers]
        // On insère la bonne réponse dans cet array
        allAnswers.splice(randomIndex, 0, result.correct_answer)
        console.log(randomIndex) 

          return {
          ...result,
          allAnswers: allAnswers,
          goodAnswerIndex: randomIndex}
      });

        setQuestions(formattedArray)
        })
}, [partyCount])

  

  function mergeAnswer(arr1, answer) {
    const merged = [...arr1, answer]
    return merged
  }

  function startStopGame() {
    setIsStarted(prev => !prev)
  }

  function restartGame() {
    setPartyCount(prev => prev + 1)
  }

  return (
    <div className='app'>
    {isModalVisible && <PopupSettings setPartyCount={setPartyCount} difficulty={difficulty} setIsModalVisible={setIsModalVisible} setDifficulty={setDifficulty} setNumberOfQuestion={setNumberOfQuestion} numberOfQuestions={numberOfQuestions} />}
    {!isStarted && <Landing setIsModalVisible={setIsModalVisible} difficulty={difficulty} startStopGame={startStopGame} />}
    {isStarted && <Quizz startStopGame={startStopGame} restartGame={restartGame} questions={questions}/>}
    </div>
  )
}

export default App
