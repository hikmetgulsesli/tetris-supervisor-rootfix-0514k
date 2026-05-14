// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pause Overlay
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Settings } from "lucide-react";


export type PauseOverlayActionId = "button-1-1" | "button-2-2" | "resume-3" | "restart-4" | "main-menu-5";

export interface PauseOverlayProps {
  actions?: Partial<Record<PauseOverlayActionId, () => void>>;
}

export function PauseOverlay({ actions }: PauseOverlayProps) {
  return (
    <>
      {/* Top App Bar */}
      <header className="bg-surface border-b border-outline-variant flex justify-between items-center w-full px-lg py-md z-10 relative flex-shrink-0">
      <div className="font-headline-md text-headline-md font-bold text-primary">Tetris Supervisor</div>
      <div className="flex items-center gap-sm">
      <button className="p-sm text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded" type="button" data-action-id="button-1-1" onClick={actions?.["button-1-1"]}>
      <Settings aria-hidden={true} focusable="false" />
      </button>
      <button className="p-sm text-on-surface-variant hover:bg-surface-container-highest transition-colors rounded" type="button" data-action-id="button-2-2" onClick={actions?.["button-2-2"]}>
      <Circle aria-hidden={true} focusable="false" />
      </button>
      </div>
      </header>
      <div className="flex flex-1 h-full overflow-hidden relative">
      {/* Side Nav */}
      <nav className="bg-surface-container border-r border-outline-variant hidden md:flex flex-col h-full w-[280px] z-10 flex-shrink-0">
      <div className="p-md border-b border-outline-variant">
      <div className="font-headline-md text-headline-md text-primary">Supervisor Console</div>
      <div className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Precision Monitoring</div>
      </div>
      <ul className="flex-1 py-md flex flex-col gap-xs">
      <li>
      <a className="flex items-center px-md py-sm mx-sm bg-secondary-container text-on-secondary-container font-bold border-l-2 border-primary rounded-r transition-colors duration-150 ease-in-out" href="#">
      <Circle className="mr-md" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Dashboard</span>
      </a>
      </li>
      <li>
      <a className="flex items-center px-md py-sm mx-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded transition-colors duration-150 ease-in-out" href="#">
      <Circle className="mr-md" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Telemetry</span>
      </a>
      </li>
      <li>
      <a className="flex items-center px-md py-sm mx-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded transition-colors duration-150 ease-in-out" href="#">
      <Circle className="mr-md" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Match History</span>
      </a>
      </li>
      <li>
      <a className="flex items-center px-md py-sm mx-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest rounded transition-colors duration-150 ease-in-out" href="#">
      <Circle className="mr-md" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Leaderboard</span>
      </a>
      </li>
      </ul>
      </nav>
      {/* Main Content Area (Game Board Context) */}
      <main className="flex-1 relative flex items-center justify-center bg-surface-dim p-lg h-full overflow-hidden">
      {/* Dimmed Background Context (Simulated Game Board) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none filter blur-[2px]">
      {/* Game Layout Grid (Placeholder) */}
      <div className="grid grid-cols-12 gap-grid-gutter w-full max-w-7xl h-full p-container-margin">
      {/* Left Sidebar (Stats) */}
      <div className="col-span-3 flex flex-col gap-md">
      <div className="bg-surface-container border border-outline-variant p-md">
      <div className="font-label-caps text-label-caps text-on-surface-variant border-b border-outline-variant pb-xs mb-sm">SCORE</div>
      <div className="font-data-lg text-data-lg text-primary text-center">048,290</div>
      </div>
      <div className="bg-surface-container border border-outline-variant p-md">
      <div className="font-label-caps text-label-caps text-on-surface-variant border-b border-outline-variant pb-xs mb-sm">LEVEL</div>
      <div className="font-data-lg text-data-lg text-primary text-center">12</div>
      </div>
      </div>
      {/* Main Game Viewport */}
      <div className="col-span-6 bg-surface-container-lowest border border-outline-variant relative flex items-center justify-center overflow-hidden">
      {/* Grid lines */}
      <div className="absolute inset-0 opacity-10" style={{backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "24px 24px"}}></div>
      {/* Ghost Piece */}
      <div className="absolute bottom-0 w-24 h-24 border border-outline-variant opacity-50"></div>
      {/* Active Piece */}
      <div className="absolute top-1/3 w-24 h-24 bg-primary border border-surface shadow-[inset_0_0_10px_rgba(255,255,255,0.5)]"></div>
      </div>
      {/* Right Sidebar (Next/Hold) */}
      <div className="col-span-3 flex flex-col gap-md">
      <div className="bg-surface-container border border-outline-variant p-md">
      <div className="font-label-caps text-label-caps text-on-surface-variant border-b border-outline-variant pb-xs mb-sm">NEXT</div>
      <div className="h-32 flex items-center justify-center">
      <div className="w-16 h-16 bg-secondary-container"></div>
      </div>
      </div>
      </div>
      </div>
      </div>
      {/* PAUSE OVERLAY */}
      <div className="relative z-50 flex flex-col items-center justify-center w-full max-w-md bg-surface-container/90 backdrop-blur-md border border-outline-variant p-xl shadow-2xl rounded">
      {/* Status Chip */}
      <div className="bg-error/10 border-l border-error px-sm py-xs mb-lg flex items-center gap-xs">
      <Circle  data-weight="fill" className="text-[14px] text-error" aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps text-error">SYSTEM HALTED</span>
      </div>
      <h1 className="font-headline-lg text-headline-lg text-primary text-center mb-xl tracking-widest uppercase">
                          GAME PAUSED
                      </h1>
      <div className="flex flex-col gap-md w-full max-w-xs">
      <button className="w-full py-md px-lg bg-surface border border-primary text-primary font-label-caps text-label-caps uppercase tracking-wider hover:bg-primary hover:text-surface transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface" type="button" data-action-id="resume-3" onClick={actions?.["resume-3"]}>
                              Resume
                          </button>
      <button className="w-full py-md px-lg bg-surface border border-outline-variant text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-surface-container-highest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface" type="button" data-action-id="restart-4" onClick={actions?.["restart-4"]}>
                              Restart
                          </button>
      <button className="w-full py-md px-lg bg-surface border border-outline-variant text-on-surface font-label-caps text-label-caps uppercase tracking-wider hover:bg-surface-container-highest transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-surface" type="button" data-action-id="main-menu-5" onClick={actions?.["main-menu-5"]}>
                              Main Menu
                          </button>
      </div>
      </div>
      </main>
      </div>
      {/* Footer */}
      <footer className="bg-surface-dim border-t border-outline-variant flex justify-between items-center w-full px-lg py-sm z-10 flex-shrink-0">
      <div className="font-label-caps text-label-caps text-on-surface-variant">© 2024 TETRIS SUPERVISOR. MISSION CRITICAL PERFORMANCE.</div>
      <div className="flex gap-md">
      <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors" href="#">Documentation</a>
      <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors" href="#">System Status</a>
      <a className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Protocol</a>
      </div>
      </footer>
    </>
  );
}
