import { useState } from 'react'
import './App.css'

const questions = [{
  id: 0,
  question: 'Test question?',
  correctAnswer: 'second'
}];

const answers = [{
  id: 0,
  answer: [
    'first',
    'second',
    'third',
    'fourth'
  ]
}];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [transition, setTransition] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  return (
    <div className={quizStarted ? 'app dark-theme' : 'app'}>
      <div className='quiz-container'>
        <div className='question-container'>
          {transition && (<div>
            <div className='question-tracker'>Question: {currentQuestion}/10</div>
            <div className='timer'>00:00:00</div>
            <div className='point-tracker'>Points: 0</div>
          </div>)}
          {!transition ? (<div style={{ opacity: quizStarted ? '0' : '1'}}>Welcome to the Coding Quiz!</div>) : (<div>{questions.find(obj => obj.id===currentQuestion).question}</div>)}
        </div>
        <div className='buttons-container'>
          {!transition ? (<button className='start-button' onClick={() => {
            setQuizStarted(true);
            setTimeout(() => {
              setTransition(true);
          }, 500)}} style={{ opacity: quizStarted ? '0' : '1', pointerEvents: quizStarted ? 'none': ''}}>Start</button>) : (
            <div className='answer-button-container'>
              {answers.find(obj => obj.id===currentQuestion).answer.map((item, i) => <button className='answer-button' style={{'borderRight': i===3 ? '' : '1px solid grey'}} key={i}>{item}</button>)}
            </div>)}
        </div>
      </div>
    </div>
  )
}

export default App
