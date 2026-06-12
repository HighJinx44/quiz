import { useState } from 'react'
import './App.css'

const answers = [{
  id: 0,
  A1: 'first',
  A2: 'second',
  A3: 'third',
  A4: 'fourth' 
}];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [transition, setTransition] = useState(false);

  return (
    <div className={quizStarted ? 'app dark-theme' : 'app'}>
      <div className='quiz-container'>
        <div className='question-container'>Welcome to the Coding Quiz!</div>
        <div className='buttons-container'>
          {!transition && (<button className='start-button' onClick={() => {
            setQuizStarted(true);
            setTimeout(() => {
              setTransition(true);
          }, 500)}} style={{ opacity: quizStarted ? '0' : '1', pointerEvents: quizStarted ? 'none': ''}}>Start</button>)}
          {transition && (
            <div className='answer-button-container'>
              <button className='answer-button' style={{'borderRight': '1px solid grey'}}>{answers[0].A1}</button>
              <button className='answer-button' style={{'borderRight': '1px solid grey'}}>{answers[0].A2}</button>
              <button className='answer-button' style={{'borderRight': '1px solid grey'}}>{answers[0].A3}</button>
              <button className='answer-button'>{answers[0].A4}</button>
            </div>)}
        </div>
      </div>
    </div>
  )
}

export default App
