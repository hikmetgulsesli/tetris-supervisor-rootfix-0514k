// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { Circle, Play, Settings } from "lucide-react";


export type MainMenuActionId = "start-game-1" | "settings-2" | "controls-help-3" | "leaderboard-4";

export interface MainMenuProps {
  actions?: Partial<Record<MainMenuActionId, () => void>>;
}

export function MainMenu({ actions }: MainMenuProps) {
  return (
    <>
      {/* Blurred Background Game Board */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-surface">
      <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-sm" data-alt="A blurred, abstract representation of a grid-based puzzle game. The background features dark blues and blacks with subtle, vibrant, high-contrast block shapes in cyan and magenta hinting at a paused or inactive game state. The overall aesthetic is dark mode, technical, and atmospheric, resembling a high-stakes mission control interface." style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCC7JoXd24VZ1s2_OuKgKyOsK_nchYP5DVgDK7hvcE0efdh16X1GekgSU2n0isXRaSX87TSWirOjiPsGkCN3A1nRblubywWbtf3eJ2Xse-9szn1Aba8v3wgfInvgBp-X0foy5mqnT-iYf8sWy-AotjW9Ys3Vv12rkz0EyVocFj9o9O_OBsyA3u7R_cIxcCa76F3L349ARb4tp7Z5ku3CzJOvWZN33ly_PJ0MzzItM_SAXksXET8dREQte73g99mfnc1qf7YbJV7uU8')"}}>
      </div>
      <div className="absolute inset-0 bg-background/60 backdrop-blur-md z-10"></div>
      {/* Subtle Grid Overlay */}
      <div className="absolute inset-0 z-10 opacity-10" style={{backgroundImage: "linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)", backgroundSize: "40px 40px"}}></div>
      </div>
      {/* Main Menu Modal */}
      <div className="relative z-20 bg-surface-container border border-outline-variant rounded p-xl flex flex-col items-center justify-center max-w-md w-full mx-container-margin shadow-2xl backdrop-blur-lg">
      {/* Header */}
      <div className="text-center mb-xl">
      <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight neon-glow uppercase mb-sm">
                      Tetris Supervisor
                  </h1>
      <p className="font-label-caps text-label-caps text-on-surface-variant flex items-center justify-center gap-2">
      <span className="w-2 h-2 rounded-full bg-secondary block"></span>
                      System Ready
                  </p>
      </div>
      {/* Options Container */}
      <div className="w-full flex flex-col gap-md">
      {/* Primary Action */}
      <button className="w-full flex items-center justify-center gap-md py-md px-lg border border-primary text-primary hover:bg-primary hover:text-surface-dim transition-colors group focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded" type="button" data-action-id="start-game-1" onClick={actions?.["start-game-1"]}>
      <Play  style={{fontVariationSettings: "'FILL' 1"}} aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Start Game</span>
      </button>
      {/* Secondary Actions */}
      <button className="w-full flex items-center justify-center gap-md py-md px-lg border border-outline-variant text-on-surface hover:bg-surface-variant hover:border-outline transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded" type="button" data-action-id="settings-2" onClick={actions?.["settings-2"]}>
      <Settings aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Settings</span>
      </button>
      <button className="w-full flex items-center justify-center gap-md py-md px-lg border border-outline-variant text-on-surface hover:bg-surface-variant hover:border-outline transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded" type="button" data-action-id="controls-help-3" onClick={actions?.["controls-help-3"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Controls Help</span>
      </button>
      <button className="w-full flex items-center justify-center gap-md py-md px-lg border border-outline-variant text-on-surface hover:bg-surface-variant hover:border-outline transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded" type="button" data-action-id="leaderboard-4" onClick={actions?.["leaderboard-4"]}>
      <Circle aria-hidden={true} focusable="false" />
      <span className="font-label-caps text-label-caps">Leaderboard</span>
      </button>
      </div>
      {/* Footer Meta */}
      <div className="mt-xl w-full border-t border-outline-variant pt-md flex justify-between items-center">
      <div className="font-data-md text-data-md text-on-surface-variant">
                      v2.4.1
                  </div>
      <div className="flex items-center gap-xs text-on-surface-variant">
      <Circle className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-data-md text-data-md">Online</span>
      </div>
      </div>
      </div>
    </>
  );
}
