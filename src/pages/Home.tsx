// src/pages/Home.tsx
import { useState, FormEvent } from "react";
import { useAI } from "../hooks/useAI";
import Canvas from "../components/Canvas";
import Sidebar from "../components/Sidebar";
import { Wand2, Loader2 } from "lucide-react";

const Home = () => {
  const { state, generateSimulation } = useAI();
  const [idea, setIdea] = useState("");
  const [collapsed, setCollapsed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = idea.trim();
    if (!trimmed || state.isGenerating) return;
    generateSimulation(trimmed);
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-[#fff7ed] via-[#fffaf4] to-[#fefcf7] text-slate-900">
      <Sidebar
        collapsed={collapsed}
        onToggle={() => setCollapsed((prev) => !prev)}
      />

      {/* Main app area */}
      <main className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-orange-100 bg-white/80 backdrop-blur">
          <div className="space-y-1">
            <h1 className="text-sm sm:text-base md:text-lg font-semibold tracking-tight text-slate-900">
              Virtual Vision
            </h1>
            <p className="text-[11px] sm:text-xs text-slate-500">
              Describe your app idea on the left. Preview the generated mobile screen on the right.
            </p>
          </div>
          <span className="text-[11px] sm:text-xs text-orange-600">
            Prototype · v0.1
          </span>
        </header>

        {/* Two-column workspace */}
        <div className="flex-1 flex flex-col lg:flex-row gap-5 px-4 sm:px-6 md:px-8 py-5">
          {/* Left: prompt panel */}
          <section className="w-full lg:w-[52%] flex flex-col gap-3">
            <div className="rounded-2xl border border-orange-100 bg-white/90 p-4 sm:p-5 shadow-lg shadow-orange-100">
              <div className="mb-3 space-y-1">
                <h2 className="text-sm font-semibold text-slate-900">
                  Describe your app idea
                </h2>
                <p className="text-xs text-slate-500">
                  Mention layout, theme, and key components. Think of it like chatting with an AI designer.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <textarea
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  rows={7}
                  className="w-full rounded-xl border border-orange-200 bg-[#fffaf4] px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 resize-none"
                  placeholder="Example: A bank app with a clean header, login/register buttons, balance card in the center, and recent transactions list below."
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2 text-[11px] text-slate-500">
                    <span className="px-2 py-1 rounded-full border border-orange-100 bg-[#fff7ed]">
                      Layout & navigation
                    </span>
                    <span className="px-2 py-1 rounded-full border border-orange-100 bg-[#fff7ed]">
                      Colors & mood
                    </span>
                    <span className="px-2 py-1 rounded-full border border-orange-100 bg-[#fff7ed]">
                      Key actions
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={state.isGenerating}
                    className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-md shadow-orange-300/80 hover:bg-orange-400 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                  >
                    {state.isGenerating ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Generating…
                      </>
                    ) : (
                      <>
                        <Wand2 className="h-4 w-4" />
                        Generate UI Simulation
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-white/80 p-3 sm:p-4 text-[11px] sm:text-xs text-slate-500 space-y-1.5">
              <p className="font-medium text-slate-800">
                Tips for better layouts
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Mention approximate positions: “header at top”, “buttons in a row”.</li>
                <li>Describe spacing: “comfortable gap between cards”, “small margin at edges”.</li>
                <li>Call out sections: “balance card”, “recent list”, “bottom bar”.</li>
              </ul>
            </div>
          </section>

          {/* Right: phone simulation */}
          <section className="flex-1 flex items-center justify-center">
            {/* IMPORTANT: no inner padding here so Canvas gets full width */}
            <div className="w-full max-w-sm mx-auto">
              <div className="rounded-[32px] border border-orange-100 bg-gradient-to-b from-white to-[#fff7ed] shadow-[0_24px_60px_rgba(248,113,22,0.25)]">
                {/* top notch bar */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="h-5 w-40 rounded-full bg-orange-100" />
                </div>

                {/* Canvas takes exact inner width */}
                <div className="relative px-0 pb-4">
                  <Canvas simulation={state.simulation} />
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;
