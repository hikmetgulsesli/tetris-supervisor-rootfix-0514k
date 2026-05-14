// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Controls & Rules Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Circle } from "lucide-react";


export type ControlsRulesHelpActionId = "return-to-console-1";

export interface ControlsRulesHelpProps {
  actions?: Partial<Record<ControlsRulesHelpActionId, () => void>>;
}

export function ControlsRulesHelp({ actions }: ControlsRulesHelpProps) {
  return (
    <>
      {/* Suppressed TopAppBar & SideNavBar: This is a Task-Focused/Linear Screen */}
      <main className="flex-1 flex flex-col max-w-7xl mx-auto w-full p-container-margin md:py-xl gap-lg">
      {/* Header */}
      <header className="flex flex-col gap-sm border-b border-outline-variant pb-md">
      <div className="flex items-center gap-sm">
      <Circle  data-icon="book" className="text-headline-md text-primary" aria-hidden={true} focusable="false" />
      <h1 className="font-headline-lg text-headline-lg text-primary tracking-tight">OPERATOR MANUAL</h1>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant">System specifications, telemetry parsing rules, and hardware input matrices.</p>
      </header>
      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-grid-gutter flex-1">
      {/* Left Side: Controls Diagram */}
      <section className="bg-surface-container border border-outline-variant rounded flex flex-col">
      <div className="border-b border-outline-variant p-md bg-surface-container-low flex items-center justify-between">
      <h2 className="font-label-caps text-label-caps text-secondary">INPUT MAPPING</h2>
      <Circle  data-icon="keyboard" className="text-body-sm text-outline" aria-hidden={true} focusable="false" />
      </div>
      <div className="p-lg flex flex-col gap-xl flex-1">
      {/* Visual Arrow Keys Cluster */}
      <div className="flex flex-col items-center gap-sm">
      <div className="flex justify-center w-full">
      <div className="w-12 h-12 bg-surface border border-outline-variant rounded flex items-center justify-center text-primary relative">
      <ArrowUp aria-hidden={true} focusable="false" />
      <span className="absolute -top-6 font-label-caps text-label-caps text-outline text-[10px]">ROTATE</span>
      </div>
      </div>
      <div className="flex gap-sm justify-center w-full">
      <div className="w-12 h-12 bg-surface border border-outline-variant rounded flex items-center justify-center text-primary relative">
      <ArrowLeft aria-hidden={true} focusable="false" />
      <span className="absolute -left-12 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline text-[10px]">LEFT</span>
      </div>
      <div className="w-12 h-12 bg-surface border border-outline-variant rounded flex items-center justify-center text-primary relative">
      <ArrowDown aria-hidden={true} focusable="false" />
      <span className="absolute -bottom-6 font-label-caps text-label-caps text-outline text-[10px]">SOFT DROP</span>
      </div>
      <div className="w-12 h-12 bg-surface border border-outline-variant rounded flex items-center justify-center text-primary relative">
      <ArrowRight aria-hidden={true} focusable="false" />
      <span className="absolute -right-14 top-1/2 -translate-y-1/2 font-label-caps text-label-caps text-outline text-[10px]">RIGHT</span>
      </div>
      </div>
      </div>
      {/* Action Keys Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-lg gap-y-md">
      <div className="flex items-center gap-md p-sm border border-outline-variant bg-surface-container-low rounded hover:bg-surface-container-highest transition-colors">
      <div className="h-8 px-md bg-surface border border-outline-variant rounded flex items-center justify-center font-data-md text-data-md text-primary min-w-[80px]">
                                      SPACE
                                  </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-secondary">HARD DROP</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant text-[12px]">Instant lock sequence</span>
      </div>
      </div>
      <div className="flex items-center gap-md p-sm border border-outline-variant bg-surface-container-low rounded hover:bg-surface-container-highest transition-colors">
      <div className="h-8 px-md bg-surface border border-outline-variant rounded flex items-center justify-center font-data-md text-data-md text-primary min-w-[80px]">
                                      SHIFT
                                  </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-secondary">HOLD BLOCK</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant text-[12px]">Swap current payload</span>
      </div>
      </div>
      <div className="flex items-center gap-md p-sm border border-outline-variant bg-surface-container-low rounded hover:bg-surface-container-highest transition-colors">
      <div className="h-8 px-md bg-surface border border-outline-variant rounded flex items-center justify-center font-data-md text-data-md text-primary min-w-[80px]">
                                      P
                                  </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-secondary">PAUSE</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant text-[12px]">Halt telemetry stream</span>
      </div>
      </div>
      <div className="flex items-center gap-md p-sm border border-outline-variant bg-surface-container-low rounded hover:bg-surface-container-highest transition-colors">
      <div className="h-8 px-md bg-surface border border-outline-variant rounded flex items-center justify-center font-data-md text-data-md text-primary min-w-[80px]">
                                      ESC
                                  </div>
      <div className="flex flex-col">
      <span className="font-label-caps text-label-caps text-secondary">ABORT</span>
      <span className="font-body-sm text-body-sm text-on-surface-variant text-[12px]">Terminate session</span>
      </div>
      </div>
      </div>
      </div>
      </section>
      {/* Right Side: Rules & Logic */}
      <section className="bg-surface-container border border-outline-variant rounded flex flex-col">
      <div className="border-b border-outline-variant p-md bg-surface-container-low flex items-center justify-between">
      <h2 className="font-label-caps text-label-caps text-secondary">SYSTEM LOGIC &amp; SCORING</h2>
      <Circle  data-icon="functions" className="text-body-sm text-outline" aria-hidden={true} focusable="false" />
      </div>
      <div className="p-lg flex flex-col gap-lg flex-1 overflow-y-auto">
      {/* Block: Scoring */}
      <div className="flex flex-col">
      <h3 className="font-label-caps text-label-caps text-primary mb-sm flex items-center gap-sm">
      <Circle className="text-[16px]" aria-hidden={true} focusable="false" /> MULTIPLIER MATRIX
                              </h3>
      <div className="border border-outline-variant rounded bg-surface">
      <div className="flex justify-between items-center p-sm border-b border-outline-variant hover:bg-surface-container-highest transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Single Line</span>
      <span className="font-data-md text-data-md text-secondary">100 x Lvl</span>
      </div>
      <div className="flex justify-between items-center p-sm border-b border-outline-variant hover:bg-surface-container-highest transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Double Line</span>
      <span className="font-data-md text-data-md text-secondary">300 x Lvl</span>
      </div>
      <div className="flex justify-between items-center p-sm border-b border-outline-variant hover:bg-surface-container-highest transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">Triple Line</span>
      <span className="font-data-md text-data-md text-secondary">500 x Lvl</span>
      </div>
      <div className="flex justify-between items-center p-sm border-b border-outline-variant hover:bg-surface-container-highest transition-colors bg-surface-container-low">
      <span className="font-body-sm text-body-sm text-primary font-bold">TETRIS (4 Lines)</span>
      <span className="font-data-md text-data-md text-primary">800 x Lvl</span>
      </div>
      <div className="flex justify-between items-center p-sm hover:bg-surface-container-highest transition-colors">
      <span className="font-body-sm text-body-sm text-on-surface">T-Spin / Perfect Clear</span>
      <span className="font-data-md text-data-md text-secondary">Variable Bonus</span>
      </div>
      </div>
      </div>
      {/* Block: Leveling */}
      <div className="flex flex-col">
      <h3 className="font-label-caps text-label-caps text-primary mb-sm flex items-center gap-sm">
      <Circle className="text-[16px]" aria-hidden={true} focusable="false" /> VELOCITY ESCALATION
                              </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant bg-surface border border-outline-variant p-md rounded leading-relaxed">
                                  System processing speed (gravity) increases incrementally. Progression to the next operational tier occurs precisely every <span className="font-data-md text-data-md text-primary">10 lines</span> cleared. Structural integrity must be maintained as drop latency approaches zero at higher tiers.
                              </p>
      </div>
      {/* Block: Objective */}
      <div className="flex flex-col">
      <h3 className="font-label-caps text-label-caps text-primary mb-sm flex items-center gap-sm">
      <Circle className="text-[16px]" aria-hidden={true} focusable="false" /> DIRECTIVE
                              </h3>
      <div className="border-l-2 border-secondary pl-md py-xs">
      <p className="font-body-sm text-body-sm text-on-surface-variant">
                                      Prevent the matrix stack from breaching the uppermost boundary (Row 20). Manage the pseudorandom block generator sequence to form continuous horizontal lines, triggering dissolution protocols and maximizing point yield.
                                  </p>
      </div>
      </div>
      </div>
      </section>
      </div>
      {/* Footer Actions */}
      <footer className="mt-auto flex justify-between items-center pt-md border-t border-outline-variant">
      <span className="font-label-caps text-label-caps text-outline">AUTHORIZATION REQ: 0x8F9A</span>
      <button className="px-lg py-sm border border-outline-variant bg-surface hover:bg-primary hover:text-background transition-colors rounded font-label-caps text-label-caps text-primary flex items-center gap-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background" type="button" data-action-id="return-to-console-1" onClick={actions?.["return-to-console-1"]}>
      <Circle className="text-[18px]" aria-hidden={true} focusable="false" />
                      RETURN TO CONSOLE
                  </button>
      </footer>
      </main>
    </>
  );
}
