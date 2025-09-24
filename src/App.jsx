import { useState } from 'react'
import './App.css'

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [showResults, setShowResults] = useState(false)
  
  // Quiz questions data
  const questions = [
    {
      question: "¿Cuál es el río más largo del mundo?",
      options: ["Nilo", "Amazonas", "Yangtsé", "Misisipi"],
      correctAnswer: 1
    },
    {
      question: "¿En qué año terminó la Segunda Guerra Mundial?",
      options: ["1944", "1945", "1946", "1947"],
      correctAnswer: 1
    },
    {
      question: "¿Cuál es el elemento químico más abundante en el universo?",
      options: ["Oxígeno", "Carbono", "Helio", "Hidrógeno"],
      correctAnswer: 3
    },
    {
      question: "¿Quién pintó La Mona Lisa?",
      options: ["Miguel Ángel", "Leonardo da Vinci", "Rafael", "Botticelli"],
      correctAnswer: 1
    },
    {
      question: "¿Cuál es el planeta más grande del sistema solar?",
      options: ["Saturno", "Júpiter", "Neptuno", "Urano"],
      correctAnswer: 1
    },
    {
      question: "¿En qué año se descubrió América?",
      options: ["1490", "1491", "1492", "1493"],
      correctAnswer: 2
    },
    {
      question: "¿Cuál es el hueso más largo del cuerpo humano?",
      options: ["Húmero", "Fémur", "Tibia", "Radio"],
      correctAnswer: 1
    },
    {
      question: "¿Quién escribió 'Don Quijote de la Mancha'?",
      options: ["Lope de Vega", "Miguel de Cervantes", "Francisco de Quevedo", "García Lorca"],
      correctAnswer: 1
    },
    {
      question: "¿Cuál es el océano más grande?",
      options: ["Atlántico", "Índico", "Pacífico", "Ártico"],
      correctAnswer: 2
    },
    {
      question: "¿Cuál es el metal más precioso?",
      options: ["Oro", "Platino", "Plata", "Rodio"],
      correctAnswer: 3
    }
  ]

  const handleAnswerClick = (selectedAnswer) => {
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const restartQuiz = () => {
    setCurrentQuestion(0)
    setScore(0)
    setShowResults(false)
  }

  return (
    <div className="quiz-container">
      <h1>Quiz de Cultura General</h1>
      
      {!showResults ? (
        <>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
          
          <div className="question-container">
            <h2>Pregunta {currentQuestion + 1} de {questions.length}</h2>
            <p>{questions[currentQuestion].question}</p>
            
            <div className="options-container">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className="option-button"
                  onClick={() => handleAnswerClick(index)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="results-container">
          <h2>Resultados</h2>
          <p>Has acertado {score} de {questions.length} preguntas</p>
          <p>Porcentaje de aciertos: {((score / questions.length) * 100).toFixed(1)}%</p>
          <p>Porcentaje de errores: {(((questions.length - score) / questions.length) * 100).toFixed(1)}%</p>
          <button className="option-button" onClick={restartQuiz}>
            Reiniciar Quiz
          </button>
        </div>
      )}
    </div>
  )
}

export default App
