export default function Home() {
  return (
    <div className="flex-1 overflow-y-auto p-4 lg:p-gutter-desktop custom-scrollbar w-full max-w-[1600px] mx-auto">
      {/* Search Module */}
      <div className="glass-panel rounded-xl p-6 mb-stack-gap-md relative z-10 animate-fade-up">
        <div className="flex flex-col gap-4">
          {/* Inputs Row */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                flight_takeoff
              </span>
              <input
                className="w-full bg-surface-container/50 border border-white/10 rounded-full py-3 pl-12 pr-4 text-on-surface focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-fixed-dim transition-all outline-none font-body-base"
                placeholder="From"
                type="text"
                defaultValue="New York (JFK)"
              />
            </div>
            <div className="hidden md:flex items-center justify-center px-2">
              <span className="material-symbols-outlined text-primary-fixed-dim">arrow_right_alt</span>
            </div>
            <div className="flex-1 relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                flight_land
              </span>
              <input
                className="w-full bg-surface-container/50 border border-white/10 rounded-full py-3 pl-12 pr-4 text-on-surface focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-fixed-dim transition-all outline-none font-body-base"
                placeholder="To"
                type="text"
                defaultValue="Tokyo (HND)"
              />
            </div>
          </div>

          {/* Date & Modes Row */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mt-2">
            <div className="w-full md:w-auto relative">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
                calendar_month
              </span>
              <input
                className="w-full md:w-64 bg-surface-container/50 border border-white/10 rounded-full py-3 pl-12 pr-4 text-on-surface focus:border-primary-fixed-dim focus:ring-1 focus:ring-primary-fixed-dim transition-all outline-none font-body-base cursor-pointer"
                type="text"
                defaultValue="Oct 24 - Nov 02"
              />
            </div>
            <div className="flex items-center gap-2 bg-surface-container/30 p-1 rounded-full border border-white/5">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary-fixed-dim/10 text-primary-fixed-dim border border-primary-fixed-dim/30 shadow-[0_4px_12px_rgba(0,219,233,0.1)] transition-all active:scale-95" data-sfx="toggle">
                <span className="material-symbols-outlined text-[18px]">flight</span>
              </button>
<button className="flex items-center gap-2 px-4 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all active:scale-95" data-sfx="toggle">
                  <span className="material-symbols-outlined text-[18px]">train</span>
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-full text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all active:scale-95" data-sfx="toggle">
                <span className="material-symbols-outlined text-[18px]">directions_car</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Results List */}
      <div className="flex flex-col gap-3">
        {/* Card 1 */}
        <div className="glass-panel hover:border-white/20 transition-all rounded-lg p-4 group cursor-pointer relative overflow-hidden animate-fade-up hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]" style={{ animationDelay: "120ms" }}>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:animate-shimmer"></div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 flex-1">
              <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center border border-white/10">
                <span className="material-symbols-outlined text-primary-fixed-dim">airlines</span>
              </div>
              <div className="flex-1 flex items-center justify-between max-w-md">
                <div className="text-center">
                  <div className="font-body-base text-on-surface font-semibold">10:30 AM</div>
                  <div className="font-body-sm text-on-surface-variant text-sm">JFK</div>
                </div>
                <div className="flex-1 flex flex-col items-center px-4 relative">
                  <div className="font-label-caps text-[10px] text-on-surface-variant mb-1">14h 20m • Direct</div>
                  <div className="w-full h-[1px] bg-white/20 relative">
                    <div className="absolute w-2 h-2 rounded-full bg-primary-fixed-dim left-0 top-1/2 -translate-y-1/2 shadow-[0_0_8px_#00dbe9]"></div>
                    <div className="absolute w-2 h-2 rounded-full border border-white/50 bg-background right-0 top-1/2 -translate-y-1/2"></div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-body-base text-on-surface font-semibold">
                    01:50 PM<sup className="text-[10px] ml-0.5 text-on-surface-variant">+1</sup>
                  </div>
                  <div className="font-body-sm text-on-surface-variant text-sm">HND</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 ml-4 border-l border-white/10 pl-6">
              <div className="font-headline-lg text-2xl text-on-surface tracking-tight">$1,240</div>
              <button className="px-4 py-1.5 rounded bg-primary-fixed-dim text-[#050505] font-label-caps text-[11px] uppercase hover:brightness-110 transition-all font-medium active:scale-95" data-sfx="click">
                Select
              </button>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="glass-panel hover:border-white/20 transition-all rounded-lg p-4 group cursor-pointer relative overflow-hidden animate-fade-up hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4)]" style={{ animationDelay: "220ms" }}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6 flex-1">
              <div className="w-12 h-12 rounded bg-white/5 flex items-center justify-center border border-white/10">
                <span className="material-symbols-outlined text-on-surface">airlines</span>
              </div>
              <div className="flex-1 flex items-center justify-between max-w-md">
                <div className="text-center">
                  <div className="font-body-base text-on-surface font-semibold">08:00 AM</div>
                  <div className="font-body-sm text-on-surface-variant text-sm">JFK</div>
                </div>
                <div className="flex-1 flex flex-col items-center px-4 relative">
                  <div className="font-label-caps text-[10px] text-on-surface-variant mb-1">16h 45m • 1 Stop</div>
                  <div className="w-full h-[1px] bg-white/20 relative">
                    <div className="absolute w-2 h-2 rounded-full bg-white/50 left-0 top-1/2 -translate-y-1/2"></div>
                    <div className="absolute w-1.5 h-1.5 rounded-full bg-white/30 left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2"></div>
                    <div className="absolute w-2 h-2 rounded-full border border-white/50 bg-background right-0 top-1/2 -translate-y-1/2"></div>
                  </div>
                </div>
                <div className="text-center">
                  <div className="font-body-base text-on-surface font-semibold">
                    01:45 PM<sup className="text-[10px] ml-0.5 text-on-surface-variant">+1</sup>
                  </div>
                  <div className="font-body-sm text-on-surface-variant text-sm">HND</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 ml-4 border-l border-white/10 pl-6">
              <div className="font-headline-lg text-2xl text-on-surface tracking-tight">$985</div>
              <button className="px-4 py-1.5 rounded bg-white/10 text-on-surface border border-white/10 font-label-caps text-[11px] uppercase hover:bg-white/20 transition-all font-medium active:scale-95" data-sfx="click">
                Select
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}