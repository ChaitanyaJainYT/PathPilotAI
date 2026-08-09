"use client";

import { useState, type ReactNode } from "react";
import ChatPanel from "./chat-panel";

export default function AppShell({ children }: { children: ReactNode }) {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  return (
    <>
      {/* SideNavBar (Desktop) — collapsible to icon rail */}
      <section
        className={`hidden lg:flex flex-col h-screen fixed left-0 top-0 bg-surface-container-low/95 backdrop-blur-lg border-r border-white/5 shadow-2xl z-40 animate-fade-up overflow-hidden whitespace-nowrap transition-[width] duration-300 ease-out @container ${
          leftOpen ? "w-64" : "w-20"
        }`}
      >
        <div className="flex flex-col flex-1 p-stack-gap-md">
        <div className="flex items-center justify-between gap-2 mb-stack-gap-lg px-2">
          {leftOpen ? (
            <>
              <h1 className="font-headline-lg text-headline-lg text-primary-fixed-dim tracking-tight">
                PathPilotAI
              </h1>
              <button
                className="lg:flex rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all active:scale-90"
                data-sfx="toggle"
                onClick={() => setLeftOpen(false)}
              >
                <span className="material-symbols-outlined text-[20px]">chevron_left</span>
              </button>
            </>
          ) : (
            <button
              className="lg:flex w-full items-center justify-center py-1 text-primary-fixed-dim hover:text-on-surface transition-colors"
              data-sfx="toggle"
              onClick={() => setLeftOpen(true)}
            >
              <span className="material-symbols-outlined text-[28px]">auto_awesome</span>
            </button>
          )}
        </div>

        <div className="flex-1 flex flex-col gap-2">
          <a
            className="flex items-center gap-3 py-3 bg-primary-container text-on-primary-container rounded-lg shadow-[0_0_15px_rgba(0,219,233,0.15)] scale-102 transition-transform duration-300 font-body-sm text-body-sm px-0 justify-center @min-[5rem]:px-4 @min-[5rem]:justify-start"
            href="#"
          >
            <span className="material-symbols-outlined nav-icon active text-[20px]" data-icon="search">search</span>
            <span className="hidden @min-[5rem]:inline">Search</span>
          </a>
          <a
            className="flex items-center gap-3 py-3 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg hover:backdrop-brightness-125 transition-all font-body-sm text-body-sm active:scale-[0.97] px-0 justify-center @min-[5rem]:px-4 @min-[5rem]:justify-start"
            href="#"
            data-sfx="click"
          >
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="flight">flight</span>
            <span className="hidden @min-[5rem]:inline">Flights</span>
          </a>
          <a
            className="flex items-center gap-3 py-3 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg hover:backdrop-brightness-125 transition-all font-body-sm text-body-sm active:scale-[0.97] px-0 justify-center @min-[5rem]:px-4 @min-[5rem]:justify-start"
            href="#"
            data-sfx="click"
          >
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="train">train</span>
            <span className="hidden @min-[5rem]:inline">Trains</span>
          </a>
          <a
            className="flex items-center gap-3 py-3 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg hover:backdrop-brightness-125 transition-all font-body-sm text-body-sm active:scale-[0.97] px-0 justify-center @min-[5rem]:px-4 @min-[5rem]:justify-start"
            href="#"
            data-sfx="click"
          >
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="directions_car">directions_car</span>
            <span className="hidden @min-[5rem]:inline">Cars</span>
          </a>
        </div>

        <div className="mt-auto flex flex-col gap-4">
          {leftOpen ? (
            <button className="w-full bg-primary-fixed-dim text-[#050505] font-label-caps text-label-caps uppercase py-3 rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 active:scale-[0.97]" data-sfx="toggle">
              Book New Trip
            </button>
          ) : (
            <button className="w-full bg-primary-fixed-dim text-[#050505] rounded-lg hover:brightness-110 transition-all flex items-center justify-center py-2 active:scale-90" data-sfx="toggle">
              <span className="material-symbols-outlined text-[22px]">add</span>
            </button>
          )}

          <div className={`flex items-center gap-3 px-2 py-3 border-t border-white/5 mt-2 ${leftOpen ? "" : "justify-center"}`}>
            <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex items-center justify-center shrink-0">
              <span className="font-label-caps text-label-caps text-primary-fixed-dim">VO</span>
            </div>
            {leftOpen && (
              <div>
                <p className="font-body-sm text-body-sm text-on-surface">Voyager One</p>
                <p className="font-label-caps text-label-caps text-on-surface-variant opacity-70">Elite Status</p>
              </div>
            )}
          </div>

          <a
            className={`flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg transition-all font-body-sm text-body-sm active:scale-[0.97] ${
              leftOpen ? "" : "justify-center"
            }`}
            href="#"
            data-sfx="click"
          >
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="logout">logout</span>
            {leftOpen && <span>Logout</span>}
          </a>
        </div>
      </div>
      </section>

      {/* Main Content Canvas (margin tracks the sidebar rail) */}
      <main
        className={`flex-1 flex flex-col h-screen relative transition-[margin-left] duration-300 ease-out ${
          leftOpen ? "lg:ml-64" : "lg:ml-20"
        }`}
      >
        {/* Mobile TopAppBar */}
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-white/5 glass-panel z-50">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary-fixed-dim">PathPilotAI</h1>
          <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden flex items-center justify-center">
            <span className="font-label-caps text-label-caps text-primary-fixed-dim">VO</span>
          </div>
        </header>

        {/* PAGE CONTENT INJECTED HERE */}
        {children}
      </main>

      {/* AI Chat right sidebar (Desktop) — collapsible to clickable rail */}
      <aside
        className={`hidden lg:flex flex-col bg-surface-container-low/30 backdrop-blur-sm relative z-20 shadow-[-20px_0_40px_rgba(0,0,0,0.3)] border-l border-white/5 overflow-hidden transition-[width] duration-300 ease-out ${
          rightOpen ? "w-[400px]" : "w-[70px] cursor-pointer"
        }`}
        onClick={() => {
          if (!rightOpen) setRightOpen(true);
        }}
        data-sfx={rightOpen ? undefined : "toggle"}
      >
        {rightOpen ? (
          <>
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-background/50 backdrop-blur-md whitespace-nowrap">
              <div className="flex items-center gap-2">
                <button
              className="lg:flex rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-all active:scale-90"
                  data-sfx="toggle"
                  onClick={() => setRightOpen(false)}
                >
                  <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                </button>
                <span className="material-symbols-outlined text-primary-fixed-dim" data-icon="auto_awesome">auto_awesome</span>
                <h2 className="font-body-base font-semibold text-on-surface">PathPilotAI Assistant</h2>
              </div>
          <button className="lg:flex text-on-surface-variant hover:text-on-surface transition-colors" data-sfx="click">
            <span className="material-symbols-outlined text-[2px]">more_horiz</span>
              </button>
            </div>

            <ChatPanel />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <span className="material-symbols-outlined text-primary-fixed-dim text-[24px]">auto_awesome</span>
          </div>
        )}
      </aside>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="lg:hidden fixed bottom-0 w-full z-50 flex justify-around items-center h-16 px-4 bg-background/90 backdrop-blur-md rounded-t-xl border-t border-white/10 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] pb-safe">
        <a className="flex flex-col items-center justify-center text-primary-fixed-dim tap-highlight-none active:scale-90 transition-all active:bg-white/10 w-full h-full" href="#">
          <span className="material-symbols-outlined text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>search</span>
          <span className="font-label-caps text-[10px] mt-1">Search</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant tap-highlight-none active:scale-90 transition-all active:bg-white/10 w-full h-full" href="#" data-sfx="click">
          <span className="material-symbols-outlined text-[24px]">travel_explore</span>
          <span className="font-label-caps text-[10px] mt-1">Trips</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant tap-highlight-none active:scale-90 transition-all active:bg-white/10 w-full h-full" href="#" data-sfx="click">
          <span className="material-symbols-outlined text-[24px]">forum</span>
          <span className="font-label-caps text-[10px] mt-1">AI Chat</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant tap-highlight-none active:scale-90 transition-all active:bg-white/10 w-full h-full" href="#" data-sfx="click">
          <span className="material-symbols-outlined text-[24px]">account_circle</span>
          <span className="font-label-caps text-[10px] mt-1">Account</span>
        </a>
      </nav>
    </>
  );
}