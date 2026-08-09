"use client";

import { useState, type ReactNode } from "react";
import ChatPanel from "./chat-panel";

export default function AppShell({ children }: { children: ReactNode }) {
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);

  return (
    <>
      {/* SideNavBar (Desktop) — collapsible */}
      <section
        className={`hidden lg:flex flex-col h-screen fixed left-0 top-0 p-stack-gap-md bg-surface-container-low/95 backdrop-blur-lg border-r border-white/5 shadow-2xl z-40 animate-fade-up overflow-hidden whitespace-nowrap transition-[width] duration-300 ease-out ${
          leftOpen ? "w-64" : "w-0"
        }`}
      >
        <div className="flex items-center justify-between gap-2 mb-stack-gap-lg px-2">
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
        </div>
        <div className="flex-1 flex flex-col gap-2">
          <a className="flex items-center gap-3 px-4 py-3 bg-primary-container text-on-primary-container rounded-lg shadow-[0_0_15px_rgba(0,219,233,0.15)] scale-102 transition-transform duration-300 font-body-sm text-body-sm" href="#">
            <span className="material-symbols-outlined nav-icon active text-[20px]" data-icon="search">search</span>
            <span>Search</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg hover:backdrop-brightness-125 transition-all font-body-sm text-body-sm active:scale-[0.97]" href="#" data-sfx="click">
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="flight">flight</span>
            <span>Flights</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg hover:backdrop-brightness-125 transition-all font-body-sm text-body-sm active:scale-[0.97]" href="#" data-sfx="click">
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="train">train</span>
            <span>Trains</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg hover:backdrop-brightness-125 transition-all font-body-sm text-body-sm active:scale-[0.97]" href="#" data-sfx="click">
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="directions_car">directions_car</span>
            <span>Cars</span>
          </a>
        </div>
        <div className="mt-auto flex flex-col gap-4">
          <button className="w-full bg-primary-fixed-dim text-[#050505] font-label-caps text-label-caps uppercase py-3 rounded-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 active:scale-[0.97]" data-sfx="toggle">
            Book New Trip
          </button>
          <div className="flex items-center gap-3 px-2 py-3 border-t border-white/5 mt-2">
<div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden flex items-center justify-center">
              <span className="font-label-caps text-label-caps text-primary-fixed-dim">VO</span>
            </div>
            <div>
              <p className="font-body-sm text-body-sm text-on-surface">Voyager One</p>
              <p className="font-label-caps text-label-caps text-on-surface-variant opacity-70">Elite Status</p>
            </div>
          </div>
          <a className="flex items-center gap-3 px-4 py-2 text-on-surface-variant hover:text-on-surface hover:bg-white/5 rounded-lg transition-all font-body-sm text-body-sm active:scale-[0.97]" href="#" data-sfx="click">
            <span className="material-symbols-outlined nav-icon text-[20px]" data-icon="logout">logout</span>
            <span>Logout</span>
          </a>
        </div>
      </section>

      {/* Floating reopen button for SideNavBar */}
      {!leftOpen && (
        <button
          className="hidden lg:flex fixed left-3 top-3 z-40 glass-panel rounded-lg p-2.5 text-on-surface-variant hover:text-on-surface hover:border-white/20 transition-all active:scale-90"
          data-sfx="toggle"
          onClick={() => setLeftOpen(true)}
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>
      )}

      {/* Main Content Canvas */}
      <main
        className={`flex-1 flex flex-col h-screen relative transition-[margin-left] duration-300 ease-out ${
          leftOpen ? "lg:ml-64" : "lg:ml-0"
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

      {/* AI Chat right sidebar (Desktop) — collapsible */}
      <aside
        className={`hidden lg:flex flex-col bg-surface-container-low/30 backdrop-blur-sm relative z-20 shadow-[-20px_0_40px_rgba(0,0,0,0.3)] overflow-hidden transition-[width] duration-300 ease-out border-l border-white/5 ${
          rightOpen ? "w-[400px]" : "w-[70px]"
        }`}
      >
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
      </aside>

      {/* Floating reopen button for AI chat */}
      {!rightOpen && (
        <button
          className="hidden lg:flex fixed right-3 top-3 z-40 glass-panel rounded-lg p-2.5 text-primary-fixed-dim hover:border-white/20 hover:text-on-surface transition-all active:scale-90"
          data-sfx="toggle"
          onClick={() => setRightOpen(true)}
        >
          <span className="material-symbols-outlined text-[22px]">forum</span>
        </button>
      )}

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