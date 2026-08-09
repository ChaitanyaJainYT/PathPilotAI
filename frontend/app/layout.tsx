import type { Metadata } from "next";
import "./globals.css";
import ChatPanel from "../components/chat-panel";
import SfxLayer from "../components/sfx-layer";

export const metadata: Metadata = {
  title: "PathPilotAI Travel - AI Booking",
  description: "AI Booking Assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body-base antialiased h-screen overflow-hidden flex">
        {/* SideNavBar */}
        <section className="hidden lg:flex flex-col h-screen fixed left-0 top-0 p-stack-gap-md bg-surface-container-low/30 backdrop-blur-lg border-r border-white/5 shadow-[10px_0_20px_rgba(0,0,0,0.2)] w-64 z-40 animate-slide-in-left">
          <div className="mb-stack-gap-lg px-2">
            <h1 className="font-headline-lg text-headline-lg text-primary-fixed-dim tracking-tight">
              PathPilotAI
            </h1>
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
              <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden">
                <img alt="Traveler Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBIyzLm_T_7WOQFZOyQBYxkT-D8OcsISLHviSnEysaKjLbj9_ncRNa9mEvg35ncJIRjeK3WFS5_Sw2JngKHNKC7Th52qX_r1JrJv8zErPQskjIqcla89YfNM6XC8h2E5rW70HdKWmNLnREz5UaBpRH4481PJ-DJBR2h-xOG-jQ-GVdPOYdWS_P3uraryX4iC0kkrwGUJNHWavPEk0NUkLno8TB84dkhzi9KqhiH61H0siLaBlEUL5Ncw" />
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

        {/* Main Content Canvas */}
        <main className="flex-1 lg:ml-64 flex flex-col h-screen relative">
          {/* Mobile TopAppBar */}
          <header className="lg:hidden flex items-center justify-between p-4 border-b border-white/5 glass-panel z-50">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary-fixed-dim">PathPilotAI</h1>
            <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden">
              <img alt="User profile avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3ahrz1DWbKdzaDnvkSmU8i8dEiPrWilcPJleCRbOZeNBpnHyTaxGTijKPlgp3dcqt-n2hTqlHYPxnf_NoOoo_GdWX3hUTiUBZuOfUaMLHd22k0nUqmkLryxqdqezih3EYvUVzV9qv4S_ZmcbMSDkPRUcI3HGe3Xt0D89w7VOwjK_7Q-pV5JT8t8r2DCbc8keGuQTtfMf219Uzs28Oy621E5P7FsP_aRy6MZCban8sLf4p52hwIN_r_A" />
            </div>
          </header>

          {/* PAGE CONTENT INJECTED HERE */}
          {children}
        </main>

        {/* AI Chat right sidebar (Desktop Only) */}
        <aside className="hidden lg:flex w-[400px] border-l border-white/5 bg-surface-container-low/30 backdrop-blur-sm flex-col relative z-20 shadow-[-10px_0_20px_rgba(0,0,0,0.2)] animate-slide-in-right">
          <div className="p-4 border-b border-white/5 flex items-center justify-between bg-background/50 backdrop-blur-md">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-fixed-dim" data-icon="auto_awesome">
                auto_awesome
              </span>
              <h2 className="font-body-base font-semibold text-on-surface">PathPilotAI Assistant</h2>
            </div>
            <button className="text-on-surface-variant hover:text-on-surface transition-colors" data-sfx="click">
              <span className="material-symbols-outlined text-[20px]">more_horiz</span>
            </button>
          </div>

          <ChatPanel />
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
        <SfxLayer />
      </body>
    </html>
  );
}