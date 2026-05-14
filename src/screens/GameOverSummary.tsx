// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Over Summary
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Menu } from "lucide-react";


export type GameOverSummaryActionId = "play-again-1" | "return-to-menu-2";

export interface GameOverSummaryProps {
  actions?: Partial<Record<GameOverSummaryActionId, () => void>>;
}

export function GameOverSummary({ actions }: GameOverSummaryProps) {
  return (
    <>
      {/* Frozen Game Background with Red Tint */}
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-multiply bg-error-container" data-alt="A macro shot of a retro tetris-style game board frozen in time, with colorful geometric blocks stacked chaotically. The entire scene is bathed in a deep, intense crimson red light, creating a dramatic, high-stakes 'game over' atmosphere. The aesthetic matches a high-contrast, modern professional dashboard with a dark mode background and subtle grid lines visible in the shadows. The lighting is harsh and direct, emphasizing the stark angles of the blocks." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCntm6oxIAv1nyWtKJcQ_g-MPc0jbh-N3qjkdNr5yEPrYSV2jEKzCIlvBEmPpsN34gGaN7UGnYgKAlg30NUtHLJAf1p1fx_hJHm_wDh9kvwj5aKZSKXZkOpzbkb8y9nEHKAcPlZ2Cmsu3WN7hYXyYraa6xEY3pDy8vr1rJ-mhKFDhyVJ5YWic9zkXxCzXkCpaUHJmb44kpg9eBCz0qgrbwWizN9QEQN6m6MAXGV1r8Vl_Wfq_yMANwC0Gk0X0OyL9AyUje9ToEqilc')", backgroundSize: "cover", backgroundPosition: "center"}}>
      </div>
      <div className="absolute inset-0 z-0 bg-background/80 backdrop-blur-sm"></div>
      {/* Main Content Canvas - No Navigation for Transactional Screen */}
      <main className="flex-1 flex flex-col items-center justify-center p-lg relative z-10 w-full max-w-4xl mx-auto">
      {/* Game Over Header */}
      <div className="text-center mb-xl">
      <h1 className="font-headline-lg text-headline-lg text-error mb-sm uppercase tracking-widest" style={{letterSpacing: "0.2em"}}>GAME OVER</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">System Failure. Sequence Terminated.</p>
      </div>
      {/* Stats Bento Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mb-xl">
      {/* Final Score */}
      <div className="bg-surface border border-outline-variant rounded p-md flex flex-col items-center justify-center col-span-2 md:col-span-2 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-surface-container-high/50 to-transparent"></div>
      <div className="border-b border-outline-variant w-full text-center pb-sm mb-md relative z-10">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Final Score</span>
      </div>
      <span className="font-data-lg text-[48px] leading-none text-primary font-bold relative z-10">42,850</span>
      </div>
      {/* High Score */}
      <div className="bg-surface border border-outline-variant rounded p-md flex flex-col items-center justify-center">
      <div className="border-b border-outline-variant w-full text-center pb-sm mb-sm">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">High Score</span>
      </div>
      <span className="font-data-lg text-data-lg text-secondary">89,200</span>
      </div>
      {/* Level Reached */}
      <div className="bg-surface border border-outline-variant rounded p-md flex flex-col items-center justify-center">
      <div className="border-b border-outline-variant w-full text-center pb-sm mb-sm">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Level Reached</span>
      </div>
      <span className="font-data-lg text-data-lg text-secondary">14</span>
      </div>
      {/* Total Lines */}
      <div className="bg-surface border border-outline-variant rounded p-md flex flex-col items-center justify-center col-span-2 md:col-span-4">
      <div className="border-b border-outline-variant w-full text-center pb-sm mb-sm">
      <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Total Lines Cleared</span>
      </div>
      <span className="font-data-lg text-data-lg text-secondary">112</span>
      </div>
      </div>
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-md w-full max-w-md">
      <button className="flex-1 bg-transparent border border-primary text-primary font-label-caps text-label-caps py-md px-lg rounded hover:bg-primary hover:text-surface transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background flex items-center justify-center gap-sm uppercase" type="button" data-action-id="play-again-1" onClick={actions?.["play-again-1"]}>
      <Circle aria-hidden={true} focusable="false" />
                      Play Again
                  </button>
      <button className="flex-1 bg-transparent border border-outline-variant text-on-surface font-label-caps text-label-caps py-md px-lg rounded hover:bg-surface-container-highest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background flex items-center justify-center gap-sm uppercase" type="button" data-action-id="return-to-menu-2" onClick={actions?.["return-to-menu-2"]}>
      <Menu aria-hidden={true} focusable="false" />
                      Return to Menu
                  </button>
      </div>
      </main>
    </>
  );
}
