import { useState } from 'react'
import './App.css'

const questions = [{
  id: 0,
  question: 'Test question?',
  correctAnswer: 'second'
}, {
  id: 1,
  question: 'Next thingy?',
  correctAnswer: 'third'
}];

const answers = [{
  id: 0,
  answer: [
    'first',
    'second',
    'third',
    'fourth'
  ]
}, {
  id: 1,
  answer: [
    'second',
    'fourth',
    'first',
    'third'
  ]
}];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [transition, setTransition] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [points, setPoints] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [selectedCorrectAnswer, setSelectedCorrectAnswer] = useState(null);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);

  const currentQuestionObject = questions.find(obj => obj.id===currentQuestion);
  const currentAnswersObject = answers.find(obj => obj.id===currentQuestion).answer;

  function handleSelectedAnswer(item) {
    setSelectedAnswer(item);
    setTimeout(() => {
      if (item === currentQuestionObject.correctAnswer) {
        console.log('This is correct');
        setSelectedCorrectAnswer(true);
        setPoints(prev => prev+1);
      } else {
        console.log('This is incorrect');
        setSelectedCorrectAnswer(false);
      }
      setTimeout(() => {
        setShowCorrectAnswer(true);
      }, 1000);
      setTimeout(() => {
        setCurrentQuestion(prev => {
          if (prev+1 === questions.length) {
            console.log('end');
            setQuizStarted(false);
            setTransition(false);
            setCurrentQuestion(0);
            setPoints(0);
            setSelectedAnswer(null);
            setSelectedCorrectAnswer(null);
          } else {
            return prev+1;
          }
          return prev;
        });
        setSelectedAnswer(null);
        setSelectedCorrectAnswer(null);
        setShowCorrectAnswer(false);
      }, 3000);
    }, 5000);
  }

  return (
    <div className={quizStarted ? 'app dark-theme' : 'app'}>
      <div className='quiz-container'>
        <div className='question-container'>
          {transition && (<div>
            <div className='question-tracker'>Question: {currentQuestion+1}/10</div>
            <div className='point-tracker'>Points: {points}</div>
          </div>)}
          {!transition ? (<div style={{ opacity: quizStarted ? '0' : '1'}}>Welcome to the Coding Quiz!</div>) : (<div>{currentQuestionObject.question}</div>)}
        </div>
        <div className='buttons-container'>
          {!transition ? (<button className='start-button' onClick={() => {
            setQuizStarted(true);
            setTimeout(() => {
              setTransition(true);
          }, 500)}} style={{ opacity: quizStarted ? '0' : '1', pointerEvents: quizStarted ? 'none': ''}}>Start</button>) : (
            <div className='answer-button-container'>
              {currentAnswersObject.map((item, i) => 
              <button 
              className='answer-button' 
              style={{'borderRight': i===3 ? '' : '1px solid grey',
                      'backgroundColor': showCorrectAnswer ? (item === currentQuestionObject.correctAnswer ? 'green' : 'red') : (selectedAnswer === item && (selectedCorrectAnswer !== null ? (selectedCorrectAnswer ? 'green' : 'red') : 'orange')),
                      'pointerEvents': selectedAnswer && 'none'}}
              key={i} 
              onClick={() => {handleSelectedAnswer(item)}}>
                {item}
              </button>)}
            </div>)}
        </div>
      </div>
    </div>
  )
}

export default App
