// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Game Board - Play State
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowDown, ArrowLeft, ArrowRight, Circle, Info, RotateCw, Settings } from "lucide-react";


export type GameBoardPlayStateActionId = "button-1-1" | "button-2-2" | "button-3-3" | "button-4-4" | "button-5-5" | "button-6-6" | "button-7-7";

export interface GameBoardPlayStateProps {
  actions?: Partial<Record<GameBoardPlayStateActionId, () => void>>;
}

export function GameBoardPlayState({ actions }: GameBoardPlayStateProps) {
  return (
    <>
      {/* SideNavBar (Desktop Only) */}
      <nav className="hidden md:flex flex-col fixed left-0 top-0 h-full w-[280px] bg-surface-container border-r border-outline-variant z-20 transition-colors duration-150 ease-in-out">
      <div className="p-lg border-b border-outline-variant">
      <h1 className="font-headline-md text-headline-md text-primary font-bold tracking-tight">Supervisor Console</h1>
      <p className="font-label-caps text-label-caps text-on-surface-variant mt-sm">Precision Monitoring</p>
      </div>
      <div className="flex-1 overflow-y-auto py-md">
      <ul className="flex flex-col space-y-1 px-sm">
      <li>
      <a className="flex items-center px-4 py-3 bg-secondary-container text-on-secondary-container font-bold border-l-2 border-primary group" href="#">
      <Circle  data-weight="fill" style={{fontVariationSettings: "'FILL' 1"}} className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Dashboard</span>
      </a>
      </li>
      <li>
      <a className="flex items-center px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors group" href="#">
      <Circle className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Telemetry</span>
      </a>
      </li>
      <li>
      <a className="flex items-center px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors group" href="#">
      <Circle className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Match History</span>
      </a>
      </li>
      <li>
      <a className="flex items-center px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-colors group" href="#">
      <Circle className="mr-3" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Leaderboard</span>
      </a>
      </li>
      </ul>
      </div>
      </nav>
      {/* Main Content Wrapper */}
      <main className="flex-1 flex flex-col min-w-0 ml-0 md:ml-[280px] h-full relative">
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-lg py-md bg-surface border-b border-outline-variant z-10 sticky top-0">
      <div className="flex items-center gap-md">
      <h2 className="font-headline-md text-headline-md font-extrabold text-primary tracking-tight uppercase">Tetris Supervisor</h2>
      {/* Status Chip */}
      <div className="bg-error-container/20 border-l-2 border-error px-2 py-1 flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-error animate-pulse"></div>
      <span className="font-label-caps text-label-caps text-error">LIVE</span>
      </div>
      </div>
      <div className="flex items-center gap-4">
      <button className="text-on-surface-variant hover:bg-surface-container-highest p-2 rounded-DEFAULT transition-colors opacity-80 hover:opacity-100 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:bg-surface-container-highest p-2 rounded-DEFAULT transition-colors opacity-80 hover:opacity-100 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      {/* Game Area Canvas */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col items-center justify-center p-4 md:p-8 bg-background pb-24 md:pb-8">
      <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-stretch justify-center w-full max-w-5xl">
      {/* Left Sidebar: Controls (Desktop Only) */}
      <aside className="hidden md:flex flex-col w-56 gap-md shrink-0">
      <div className="bg-surface-container border border-outline-variant rounded-DEFAULT overflow-hidden">
      <div className="border-b border-outline-variant p-sm bg-surface-container-high text-center">
      <span className="font-label-caps text-label-caps text-on-surface-variant">KEYBOARD UPLINK</span>
      </div>
      <ul className="flex flex-col">
      <li className="flex justify-between items-center px-4 py-3 border-b border-outline-variant hover:bg-surface-bright transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Move Left</span>
      <kbd className="font-data-md text-data-md text-primary bg-surface-dim border border-outline-variant px-2 py-1 rounded-sm">←</kbd>
      </li>
      <li className="flex justify-between items-center px-4 py-3 border-b border-outline-variant hover:bg-surface-bright transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Move Right</span>
      <kbd className="font-data-md text-data-md text-primary bg-surface-dim border border-outline-variant px-2 py-1 rounded-sm">→</kbd>
      </li>
      <li className="flex justify-between items-center px-4 py-3 border-b border-outline-variant hover:bg-surface-bright transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Rotate</span>
      <kbd className="font-data-md text-data-md text-primary bg-surface-dim border border-outline-variant px-2 py-1 rounded-sm">↑</kbd>
      </li>
      <li className="flex justify-between items-center px-4 py-3 border-b border-outline-variant hover:bg-surface-bright transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Soft Drop</span>
      <kbd className="font-data-md text-data-md text-primary bg-surface-dim border border-outline-variant px-2 py-1 rounded-sm">↓</kbd>
      </li>
      <li className="flex justify-between items-center px-4 py-3 border-b border-outline-variant hover:bg-surface-bright transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Hard Drop</span>
      <kbd className="font-data-md text-data-md text-primary bg-surface-dim border border-outline-variant px-2 py-1 rounded-sm">SPACE</kbd>
      </li>
      <li className="flex justify-between items-center px-4 py-3 hover:bg-surface-bright transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Pause Auth</span>
      <kbd className="font-data-md text-data-md text-primary bg-surface-dim border border-outline-variant px-2 py-1 rounded-sm">P</kbd>
      </li>
      </ul>
      </div>
      <div className="bg-surface-container border border-outline-variant rounded-DEFAULT overflow-hidden mt-auto">
      <div className="p-sm flex items-center gap-2">
      <Info className="text-primary text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-body-sm text-on-surface-variant">System Nominal. Maintaining 60 UPS.</span>
      </div>
      </div>
      </aside>
      {/* Center: Playfield */}
      <div className="flex flex-col items-center shrink-0">
      <div className="relative bg-surface-container-lowest border-2 border-outline shadow-[0_0_15px_rgba(0,0,0,0.5)]">
      {/* Matrix 10x20. Assuming 24px blocks for visual scale: 240px x 480px */}
      <div className="w-[240px] h-[480px] playfield-grid relative overflow-hidden">
      {/* Simulated active piece (T-shape falling) */}
      <div className="absolute top-[96px] left-[96px] w-[24px] h-[24px] bg-secondary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      <div className="absolute top-[120px] left-[72px] w-[24px] h-[24px] bg-secondary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      <div className="absolute top-[120px] left-[96px] w-[24px] h-[24px] bg-secondary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      <div className="absolute top-[120px] left-[120px] w-[24px] h-[24px] bg-secondary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.4)]"></div>
      {/* Simulated Ghost piece at bottom */}
      <div className="absolute bottom-[24px] left-[96px] w-[24px] h-[24px] border-2 border-secondary-fixed/50 bg-transparent"></div>
      <div className="absolute bottom-[0px] left-[72px] w-[24px] h-[24px] border-2 border-secondary-fixed/50 bg-transparent"></div>
      <div className="absolute bottom-[0px] left-[96px] w-[24px] h-[24px] border-2 border-secondary-fixed/50 bg-transparent"></div>
      <div className="absolute bottom-[0px] left-[120px] w-[24px] h-[24px] border-2 border-secondary-fixed/50 bg-transparent"></div>
      {/* Settled Blocks (Garbage/Stack) */}
      {/* Row 19 (bottom) */}
      <div className="absolute bottom-0 left-[0px] w-[24px] h-[24px] bg-primary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-0 left-[24px] w-[24px] h-[24px] bg-primary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-0 left-[168px] w-[24px] h-[24px] bg-error shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-0 left-[192px] w-[24px] h-[24px] bg-error shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-0 left-[216px] w-[24px] h-[24px] bg-error shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      {/* Row 18 */}
      <div className="absolute bottom-[24px] left-[0px] w-[24px] h-[24px] bg-primary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-[24px] left-[24px] w-[24px] h-[24px] bg-primary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-[24px] left-[192px] w-[24px] h-[24px] bg-tertiary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      <div className="absolute bottom-[24px] left-[216px] w-[24px] h-[24px] bg-tertiary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.2)] border border-outline-variant/30"></div>
      </div>
      </div>
      </div>
      {/* Right Sidebar: Data Modules */}
      <aside className="flex flex-col w-56 gap-md shrink-0">
      {/* Next Piece Preview */}
      <div className="bg-surface-container border border-outline-variant rounded-DEFAULT overflow-hidden">
      <div className="border-b border-outline-variant p-sm flex items-center justify-center bg-surface-container-high">
      <span className="font-label-caps text-label-caps text-on-surface-variant">NEXT ENTITY</span>
      </div>
      <div className="p-lg flex items-center justify-center bg-surface-dim min-h-[120px]">
      {/* O piece preview */}
      <div className="relative w-[48px] h-[48px]">
      <div className="absolute top-0 left-0 w-[24px] h-[24px] bg-tertiary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.5)]"></div>
      <div className="absolute top-0 left-[24px] w-[24px] h-[24px] bg-tertiary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.5)]"></div>
      <div className="absolute top-[24px] left-0 w-[24px] h-[24px] bg-tertiary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.5)]"></div>
      <div className="absolute top-[24px] left-[24px] w-[24px] h-[24px] bg-tertiary-fixed shadow-[inset_0_0_10px_rgba(255,255,255,0.5)]"></div>
      </div>
      </div>
      </div>
      {/* Score */}
      <div className="bg-surface-container border border-outline-variant rounded-DEFAULT overflow-hidden">
      <div className="border-b border-outline-variant p-sm flex items-center justify-center bg-surface-container-high">
      <span className="font-label-caps text-label-caps text-on-surface-variant">CURRENT SCORE</span>
      </div>
      <div className="p-md flex flex-col items-center justify-center">
      <span className="font-data-lg text-data-lg text-primary tracking-widest">024,590</span>
      </div>
      </div>
      {/* Level & Lines Grid */}
      <div className="grid grid-cols-2 gap-md">
      <div className="bg-surface-container border border-outline-variant rounded-DEFAULT overflow-hidden flex flex-col">
      <div className="border-b border-outline-variant p-xs flex items-center justify-center bg-surface-container-high">
      <span className="font-label-caps text-label-caps text-on-surface-variant text-[10px]">LEVEL</span>
      </div>
      <div className="p-sm flex flex-col items-center justify-center flex-1">
      <span className="font-data-lg text-data-lg text-secondary-fixed">08</span>
      </div>
      </div>
      <div className="bg-surface-container border border-outline-variant rounded-DEFAULT overflow-hidden flex flex-col">
      <div className="border-b border-outline-variant p-xs flex items-center justify-center bg-surface-container-high">
      <span className="font-label-caps text-label-caps text-on-surface-variant text-[10px]">LINES</span>
      </div>
      <div className="p-sm flex flex-col items-center justify-center flex-1">
      <span className="font-data-lg text-data-lg text-secondary-fixed">084</span>
      </div>
      </div>
      </div>
      </aside>
      </div>
      </div>
      {/* Bottom Touch Controls (Mobile Only) */}
      <div className="flex md:hidden fixed bottom-0 left-0 w-full bg-surface-container border-t border-outline-variant p-2 pb-6 z-30 justify-between gap-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="flex gap-2 flex-1">
      <button className="flex-1 h-16 flex items-center justify-center border border-primary/50 text-primary bg-surface hover:bg-surface-bright active:bg-primary active:text-background rounded-DEFAULT transition-colors select-none touch-manipulation" type="button" data-action-id="button-3-3" onClick={actions?.["button-3-3"]}>
      <ArrowLeft className="text-[32px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="flex-1 h-16 flex items-center justify-center border border-primary/50 text-primary bg-surface hover:bg-surface-bright active:bg-primary active:text-background rounded-DEFAULT transition-colors select-none touch-manipulation" type="button" data-action-id="button-4-4" onClick={actions?.["button-4-4"]}>
      <ArrowDown className="text-[32px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="flex-1 h-16 flex items-center justify-center border border-primary/50 text-primary bg-surface hover:bg-surface-bright active:bg-primary active:text-background rounded-DEFAULT transition-colors select-none touch-manipulation" type="button" data-action-id="button-5-5" onClick={actions?.["button-5-5"]}>
      <ArrowRight className="text-[32px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="flex gap-2 flex-1">
      <button className="flex-1 h-16 flex items-center justify-center border border-primary text-primary bg-surface hover:bg-surface-bright active:bg-primary active:text-background rounded-DEFAULT transition-colors select-none touch-manipulation" type="button" data-action-id="button-6-6" onClick={actions?.["button-6-6"]}>
      <RotateCw className="text-[32px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="flex-1 h-16 flex items-center justify-center border-2 border-error text-error bg-error/10 hover:bg-error/20 active:bg-error active:text-background rounded-DEFAULT transition-colors select-none touch-manipulation" type="button" data-action-id="button-7-7" onClick={actions?.["button-7-7"]}>
      <Circle className="text-[32px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </main>
    </>
  );
}
