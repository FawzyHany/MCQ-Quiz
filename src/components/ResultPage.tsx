interface ResultsPageProps {
  onRestart: () => void;
  finalScore:number;
  onNext:()=>void
}

export default function ResultsPage({ onRestart, finalScore, onNext }: ResultsPageProps) {
  // Grab data from sessionStorage, or use cool gaming placeholders if empty
  const playerName = sessionStorage.getItem("user-name");
  const totalQuestions = 10;

  // Calculate dynamic badge titles and emojis based on their score performance
  let badgeTitle = "Rising Star Coder 🎓";
  let badgeColor = "bg-blue-400";
  let feedbackMessage = "Keep practice hacking and you'll be a master in no time!";

  if (finalScore >= 9) {
    badgeTitle = "Senior Code Wizard 🧙‍♂️";
    badgeColor = "bg-green-400";
    feedbackMessage = "Absolutely legendary! You cracked the system framework!";
  } else if (finalScore >= 6) {
    badgeTitle = "Algorithm Expert 🤖";
    badgeColor = "bg-[#FFDE4D]";
    feedbackMessage = "Fantastic job! Your programming logic is super sharp!";
  }

  const handlePlayAgain = () => {
    onRestart(); 
    onNext();
  };

  return (
    <div className="min-h-screen bg-[#FFFDF0] flex flex-col items-center justify-center p-4 selection:bg-yellow-200">
 
      <div className="w-full max-w-md bg-white border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center">
        
  
        <div className="inline-block bg-[#FFDE4D] text-5xl p-5 rounded-full border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 animate-bounce">
          🏆
        </div>

        <h1 className="text-4xl font-black text-black tracking-wide mb-2">
          Mission Complete!
        </h1>
        
        <p className="text-gray-700 font-medium text-lg mb-6">
          Congratulations, <span className="font-black text-[#615EFC]">{playerName}</span>!
        </p>


        <div className="bg-slate-50 border-4 border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6">
          <span className="block text-xs uppercase font-black text-gray-400 tracking-widest mb-1">
            Your Final Score
          </span>
          <span className="text-6xl font-black text-black">
            {finalScore} <span className="text-2xl text-gray-400">/ {totalQuestions}</span>
          </span>
        </div>

       
        <div className={`inline-block w-full border-4 border-black rounded-xl py-3 px-4 font-black text-xl text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6 ${badgeColor}`}>
          🎖️ {badgeTitle}
        </div>

     
        <p className="text-gray-600 font-bold mb-8 px-2 text-md leading-relaxed">
          "{feedbackMessage}"
        </p>

      
        <button
          onClick={handlePlayAgain}
          className="w-full py-4 text-xl font-black text-white bg-black border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(100,100,100,0.3)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] active:scale-95 transition-all cursor-pointer tracking-wider uppercase"
        >
          Play Again 🔄
        </button>
        
      </div>
    </div>
  );
}