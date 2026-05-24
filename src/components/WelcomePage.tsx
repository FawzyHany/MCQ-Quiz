import { useState } from "react";

type WelcomePageProps = {
  onNext: () => void;
};

export default function WelcomePage({onNext}:WelcomePageProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    
    if (name.trim().length > 0) {
      sessionStorage.setItem("user-name", name.trim());
      onNext();
    } else {
      alert("Please enter a valid name! 🤔");
    }
  
  };

  return (
    <div className="min-h-screen bg-[#FFFDF0] flex flex-col items-center justify-center p-4 selection:bg-yellow-200">

      <div className="w-full max-w-md bg-white border-4 border-black rounded-3xl p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-center transform transition-all">
        
     
        <div className="inline-block bg-[#FFDE4D] text-4xl p-4 rounded-2xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-bounce mb-6">
          🚀
        </div>

        <h1 className="text-4xl font-extrabold text-black tracking-wide mb-2">
          Future Coder Quiz!
        </h1>
        
        <p className="text-gray-700 font-medium text-lg mb-8">
          Ready for a programming adventure? Let's get started!
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="text-left">
            <label 
              htmlFor="usernameID" 
              className="block text-black font-bold text-lg mb-2 ml-1"
            >
              Write your avatar name:
            </label>
            <input
              type="text"
              name="username"
              id="usernameID"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., CodeWarrior 👑"
              className="w-full px-5 py-4 text-lg font-bold border-4 border-black rounded-2xl bg-slate-50 text-black placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-4 focus:ring-[#615EFC] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              maxLength={20}
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 text-xl font-black text-white bg-[#615EFC] border-4 border-black rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all cursor-pointer tracking-wider"
          >
            START ADVENTURE 🎮
          </button>
        </form>


        <div className="mt-8 text-xs font-bold text-gray-400 uppercase tracking-widest">
          Level 1: Novice Coder
        </div>
      </div>
    </div>
  );
}