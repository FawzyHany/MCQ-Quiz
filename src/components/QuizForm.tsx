import { useState } from "react";

interface QuizFormProps {
  questionNumber:number;
  question: string; 
  mcq: string[];       
  rightAnswer: string;  
  onNext: () => void;
  correctAnswer?:()=>void;
}

export const QuizForm = ({ question, mcq, rightAnswer, onNext, correctAnswer }: QuizFormProps) => {
  const [userAnswer, setUserAnswer] = useState<string>("");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!userAnswer) return; 
    setIsSubmitted(true);
  };

  const handleNextClick = () => {
   
    setUserAnswer("");
    setIsSubmitted(false);
    onNext(); 
    if (userAnswer === rightAnswer) {
      correctAnswer?.();
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF0] flex flex-col items-center justify-center p-4 selection:bg-yellow-200">
    <div className="w-full max-w-xl bg-white border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      

      <h2 className="text-2xl font-black text-black mb-6 tracking-wide">
        {question}
      </h2>


      <form onSubmit={handleSubmit} className="space-y-4">
        {mcq.map((answer, index) => {
          const isCurrentAnswer = userAnswer === answer;
       

          let dynamicStyle = "bg-slate-50 border-black hover:bg-yellow-100";
          
          if (isCurrentAnswer) {
            dynamicStyle = "bg-yellow-200 border-black ring-4 ring-black";
          }
          
          if (isSubmitted) {
            if (answer === rightAnswer) {
       
              dynamicStyle = "bg-green-300 border-black text-black font-black";
            } else if (isCurrentAnswer && userAnswer !== rightAnswer) {
       
              dynamicStyle = "bg-red-300 border-black opacity-70 line-through text-gray-700";
            } else {
          
              dynamicStyle = "bg-slate-100 border-gray-400 opacity-50 cursor-not-allowed";
            }
          }

          return (
            <label
              key={index}
              htmlFor={`answer-${index}`}
              className={`flex items-center gap-4 px-5 py-4 text-lg font-bold border-4 rounded-2xl cursor-pointer transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${dynamicStyle}`}
            >
              <input
                type="radio"
                id={`answer-${index}`}
                name="quiz-choice"
                value={answer}
                checked={isCurrentAnswer}
                disabled={isSubmitted}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-5 h-5 accent-[#615EFC] cursor-pointer"
              />
              <span>{answer}</span>
            </label>
          );
        })}


        {!isSubmitted && (
          <button
            type="submit"
            disabled={!userAnswer}
            className="w-full mt-4 py-4 text-xl font-black text-white bg-[#615EFC] border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            Check Answer! 🔍
          </button>
        )}
      </form>


      {isSubmitted && (
        <div className="mt-6 pt-4 border-t-4 border-dashed border-black flex items-center justify-between">
          <p className="text-xl font-extrabold">
            {userAnswer === rightAnswer ? "🎉 Awesome Job!" : "💡 Nice Try!"}
          </p>
          <button
            onClick={handleNextClick}
            className="px-8 py-3 text-lg font-black text-white bg-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(100,100,100,0.5)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
          >
            Next Question ➡️
          </button>
        </div>
      )}
    </div>
    </div>
  );
};