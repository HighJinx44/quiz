import { useState } from 'react'
import './App.css'

const questions = [
  {
    id: 0,
    category: 'Coding',
    question: 'What does HTML stand for?',
    answers: [
      'HighText Machine Language',
      'Home Tool Markup Language',
      'Hyper Transfer Language',
      'HyperText Markup Language'
    ],
    correctAnswer: 'HyperText Markup Language'
  },
  {
    id: 1,
    category: 'Coding',
    question: 'Which language is primarily used for styling web pages?',
    answers: [
      'JavaScript',
      'Python',
      'CSS',
      'Java'
    ],
    correctAnswer: 'CSS'
  },
  {
    id: 2,
    category: 'Coding',
    question: 'Which React hook stores component state?',
    answers: [
      'useRef',
      'useEffect',
      'useState',
      'useMemo'
    ],
    correctAnswer: 'useState'
  },
  {
    id: 3,
    category: 'Coding',
    question: 'What symbol is commonly used for comments in JavaScript?',
    answers: [
      '//',
      '##',
      '--',
      '<!--'
    ],
    correctAnswer: '//'
  },
  {
    id: 4,
    category: 'Coding',
    question: 'What does CSS stand for?',
    answers: [
      'Creative Style Sheets',
      'Computer Style Syntax',
      'Cascading Style Sheets',
      'Colour Style System'
    ],
    correctAnswer: 'Cascading Style Sheets'
  },
  {
    id: 5,
    category: 'Coding',
    question: 'Which keyword creates a constant in JavaScript?',
    answers: [
      'var',
      'let',
      'static',
      'const'
    ],
    correctAnswer: 'const'
  },
  {
    id: 6,
    category: 'Coding',
    question: 'What file extension is used for JavaScript files?',
    answers: [
      '.java',
      '.js',
      '.script',
      '.jsx'
    ],
    correctAnswer: '.js'
  },
  {
    id: 7,
    category: 'Coding',
    question: 'Which company created React?',
    answers: [
      'Facebook',
      'Microsoft',
      'Google',
      'Apple'
    ],
    correctAnswer: 'Facebook'
  },
  {
    id: 8,
    category: 'Coding',
    question: 'Which operator checks strict equality in JavaScript?',
    answers: [
      '=',
      '==',
      '!=',
      '==='
    ],
    correctAnswer: '==='
  },
  {
    id: 9,
    category: 'Coding',
    question: 'What HTML tag creates a hyperlink?',
    answers: [
      '<link>',
      '<url>',
      '<a>',
      '<href>'
    ],
    correctAnswer: '<a>'
  },
  {
    id: 0,
    category: 'Animals',
    question: 'What is the largest land animal?',
    answers: [
      'Hippo',
      'Elephant',
      'Giraffe',
      'Rhino'
    ],
    correctAnswer: 'Elephant'
  },
  {
    id: 1,
    category: 'Animals',
    question: 'Which mammal can fly?',
    answers: [
      'Bat',
      'Flying Squirrel',
      'Penguin',
      'Ostrich'
    ],
    correctAnswer: 'Bat'
  },
  {
    id: 2,
    category: 'Animals',
    question: 'What is a baby kangaroo called?',
    answers: [
      'Cub',
      'Joey',
      'Pup',
      'Kid'
    ],
    correctAnswer: 'Joey'
  },
  {
    id: 3,
    category: 'Animals',
    question: 'Which animal is known as the King of the Jungle?',
    answers: [
      'Lion',
      'Tiger',
      'Leopard',
      'Jaguar'
    ],
    correctAnswer: 'Lion'
  },
  {
    id: 4,
    category: 'Animals',
    question: 'What is the fastest land animal?',
    answers: [
      'Leopard',
      'Gazelle',
      'Horse',
      'Cheetah'
    ],
    correctAnswer: 'Cheetah'
  },
  {
    id: 5,
    category: 'Animals',
    question: 'Which bird cannot fly?',
    answers: [
      'Eagle',
      'Falcon',
      'Sparrow',
      'Penguin'
    ],
    correctAnswer: 'Penguin'
  },
  {
    id: 6,
    category: 'Animals',
    question: 'What animal has black and white stripes?',
    answers: [
      'Tiger',
      'Zebra',
      'Horse',
      'Panda'
    ],
    correctAnswer: 'Zebra'
  },
  {
    id: 7,
    category: 'Animals',
    question: 'Which sea creature has eight arms?',
    answers: [
      'Octopus',
      'Squid',
      'Starfish',
      'Jellyfish'
    ],
    correctAnswer: 'Octopus'
  },
  {
    id: 8,
    category: 'Animals',
    question: 'What is the largest shark species?',
    answers: [
      'Hammerhead',
      'Whale Shark',
      'Great White',
      'Tiger Shark'
    ],
    correctAnswer: 'Whale Shark'
  },
  {
    id: 9,
    category: 'Animals',
    question: 'Which animal is famous for carrying its home on its back?',
    answers: [
      'Snail',
      'Turtle',
      'Lobster',
      'Crab'
    ],
    correctAnswer: 'Snail'
  },
  {
    id: 0,
    category: 'Wildcard',
    question: 'What planet is known as the Red Planet?',
    answers: [
      'Venus',
      'Mars',
      'Jupiter',
      'Mercury'
    ],
    correctAnswer: 'Mars'
  },
  {
    id: 1,
    category: 'Wildcard',
    question: 'How many days are in a leap year?',
    answers: [
      '364',
      '365',
      '366',
      '367'
    ],
    correctAnswer: '366'
  },
  {
    id: 2,
    category: 'Wildcard',
    question: 'What is the capital of France?',
    answers: [
      'Berlin',
      'Madrid',
      'Paris',
      'Rome'
    ],
    correctAnswer: 'Paris'
  },
  {
    id: 3,
    category: 'Wildcard',
    question: 'Which metal has the chemical symbol Au?',
    answers: [
      'Silver',
      'Gold',
      'Copper',
      'Iron'
    ],
    correctAnswer: 'Gold'
  },
  {
    id: 4,
    category: 'Wildcard',
    question: 'How many sides does a hexagon have?',
    answers: [
      'Six',
      'Five',
      'Seven',
      'Eight'
    ],
    correctAnswer: 'Six'
  },
  {
    id: 5,
    category: 'Wildcard',
    question: 'What gas do plants absorb from the atmosphere?',
    answers: [
      'Carbon Dioxide',
      'Nitrogen',
      'Oxygen',
      'Hydrogen'
    ],
    correctAnswer: 'Carbon Dioxide'
  },
  {
    id: 6,
    category: 'Wildcard',
    question: 'Which ocean is the largest?',
    answers: [
      'Atlantic',
      'Pacific',
      'Arctic',
      'Indian'
    ],
    correctAnswer: 'Pacific'
  },
  {
    id: 7,
    category: 'Wildcard',
    question: 'What is the hardest natural substance?',
    answers: [
      'Gold',
      'Diamond',
      'Quartz',
      'Iron'
    ],
    correctAnswer: 'Diamond'
  },
  {
    id: 8,
    category: 'Wildcard',
    question: 'Which country invented pizza?',
    answers: [
      'Italy',
      'Spain',
      'France',
      'Greece'
    ],
    correctAnswer: 'Italy'
  },
  {
    id: 9,
    category: 'Wildcard',
    question: 'How many continents are there?',
    answers: [
      'Five',
      'Six',
      'Eight',
      'Seven'
    ],
    correctAnswer: 'Seven'
  }
];

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [transition, setTransition] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [points, setPoints] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [selectedCorrectAnswer, setSelectedCorrectAnswer] = useState(null);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);
  const [showFinalScreen, setShowFinalScreen] = useState(false);

  const currentQuestionObject = questions.find(obj => obj.category===selectedCategory && obj.id===currentQuestion);

  function handleStarted(cat) {
    setSelectedCategory(cat);
    setQuizStarted(true);
    setShowFinalScreen(false);
    setPoints(0);
    setTimeout(() => {
      setTransition(true);
    }, 500)
  }
  function handleSelectedAnswer(item) {
    setSelectedAnswer(item);
    setTimeout(() => {
      if (item === currentQuestionObject.correctAnswer) {
        setSelectedCorrectAnswer(true);
        setPoints(prev => prev+1);
      } else {
        setSelectedCorrectAnswer(false);
      }
      setTimeout(() => {
        setShowCorrectAnswer(true);
      }, 1000);
      setTimeout(() => {
        setCurrentQuestion(prev => {
          if (prev+1 === 10) {
            setShowFinalScreen(true);
            setQuizStarted(false);
            setTransition(false);
            setCurrentQuestion(0);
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
    }, 3000);
  }

  return (
    <div className={quizStarted ? 'app dark-theme' : 'app'}>
      <div className='quiz-container'>
        <div className='question-container'>
          { !showFinalScreen ? 
          (<>
            {transition && (<div>
              <div className='question-tracker'>Question: {currentQuestion+1}/10</div>
              <div className='point-tracker'>Points: {points}</div>
            </div>)}
            {!transition ? (<div style={{ opacity: quizStarted ? '0' : '1'}}>Welcome to the Coding Quiz!<br/>Select one of the quizzes below.</div>) : (<div>{currentQuestionObject.question}</div>)}
          </>) : <div>You scored <strong>{points}</strong> out of <strong>10</strong> on the <strong>{selectedCategory}</strong> category!</div>
          }
        </div>
        <div className='buttons-container'>
          {!transition ? (
            <>
              <button className='start-button' onClick={() => {handleStarted('Coding')}} style={{ opacity: quizStarted ? '0' : '1', pointerEvents: quizStarted ? 'none': ''}}>Coding</button>
              <button className='start-button' onClick={() => {handleStarted('Animals')}} style={{ opacity: quizStarted ? '0' : '1', pointerEvents: quizStarted ? 'none': ''}}>Animals</button>
              <button className='start-button' onClick={() => {handleStarted('Wildcard')}} style={{ opacity: quizStarted ? '0' : '1', pointerEvents: quizStarted ? 'none': ''}}>Wildcard</button>
            </>) : (
            <div className='answer-button-container'>
              {currentQuestionObject.answers.map((item, i) => 
              <button 
              className='answer-button' 
              style={{'borderRight': i===3 ? '' : '1px solid grey',
                      'backgroundColor': showCorrectAnswer ? (item === currentQuestionObject.correctAnswer ? 'green' : 'darkred') : (selectedAnswer === item && (selectedCorrectAnswer !== null ? (selectedCorrectAnswer ? 'green' : 'darkred') : 'orange')),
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
