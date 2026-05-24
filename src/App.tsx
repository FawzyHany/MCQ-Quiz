import { useState } from "react";
import { QuizForm } from "./components/QuizForm"
import WelcomePage from "./components/WelcomePage"
import ResultsPage from "./components/ResultPage";


function App() {
  const quizData = [
    {
      questionNumber: 1,
      question: "Which HTML tag is used to create a hyperlink?",
      mcq: ["<a>", "<link>", "<href>", "<url>"],
      rightAnswer: "<a>",
      step:1
    },
  
    {
      questionNumber: 2,
      question: "Which CSS property changes the text color?",
      mcq: ["font-style", "text-color", "color", "background-color"],
      rightAnswer: "color",
      step:2
    },
  
    {
      questionNumber: 3,
      question: "Which JavaScript keyword is used to declare a variable?",
      mcq: ["style", "var", "define", "tag"],
      rightAnswer: "var",
      step:3
    },
  
    {
      questionNumber: 4,
      question: "Which HTML tag is used for the largest heading?",
      mcq: ["<heading>", "<h6>", "<head>", "<h1>"],
      rightAnswer: "<h1>",
      step:4
    },
  
    {
      questionNumber: 5,
      question: "Which CSS property controls the background color?",
      mcq: ["bgcolor", "background-color", "color", "background-style"],
      rightAnswer: "background-color",
      step:5
    },
  
    {
      questionNumber: 6,
      question: "Which JavaScript method writes output in the browser console?",
      mcq: [
        "console.log()",
        "print()",
        "document.write()",
        "alert()",
      ],
      rightAnswer: "console.log()",
      step:6
    },
  
    {
      questionNumber: 7,
      question: "Which HTML tag is used to insert an image?",
      mcq: ["<picture>", "<src>", "<img>", "<image>"],
      rightAnswer: "<img>",
      step:7
    },
  
    {
      questionNumber: 8,
      question: "Which CSS property makes text bold?",
      mcq: ["font-weight", "text-style", "bold", "font-style"],
      rightAnswer: "font-weight",
      step:8
    },
  
    {
      questionNumber: 9,
      question: "How do you write a JavaScript comment?",
      mcq: [
        "// comment",
        "<!-- comment -->",
        "** comment **",
        "## comment",
      ],
      rightAnswer: "// comment",
      step:9
    },
  
    {
      questionNumber: 10,
      question: "Which JavaScript event occurs when a button is clicked?",
      mcq: ["onhover", "onchange", "onclick", "onmouse"],
      rightAnswer: "onclick",
      step:10
    },
  ];

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  return (
    <>
      {step === 0 && (
        <WelcomePage onNext={() => setStep(1)} />
      )}
  
      {quizData.map((obj) =>
        step === obj.questionNumber ? (
          <QuizForm
            key={obj.questionNumber}
            questionNumber={obj.questionNumber}
            question={obj.question}
            mcq={obj.mcq}
            rightAnswer={obj.rightAnswer}
            onNext={() => setStep(obj.questionNumber + 1)}
            correctAnswer={()=>setScore(score+1)}
          />
        ) : null
      )}
       {step === 11 && (
       <ResultsPage finalScore={score} onRestart={()=>setScore(0)} onNext={()=>setStep(0)}/>
      )}
    </>
  );
}

export default App
