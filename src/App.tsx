/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center py-12 px-4 font-sans selection:bg-fuchsia-500/30 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <header className="mb-12 text-center z-10">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.5)] animate-pulse" style={{ animationDuration: '3s' }}>
          NEON SNAKE
        </h1>
        <div className="mt-4 relative inline-block">
          <p 
            className="text-zinc-400 tracking-[0.15em] uppercase text-xl md:text-2xl font-digital glitch"
            data-text="CYBERNETIC ENTERTAINMENT SYSTEM"
          >
            CYBERNETIC ENTERTAINMENT SYSTEM
          </p>
        </div>
      </header>

      <main className="flex flex-col xl:flex-row gap-8 items-center xl:items-start justify-center w-full max-w-6xl z-10">
        <div className="flex-1 flex justify-center xl:justify-end w-full">
          <SnakeGame />
        </div>
        <div className="flex-1 flex justify-center xl:justify-start w-full">
          <div className="w-full max-w-md flex flex-col gap-6">
            <MusicPlayer />
            
            {/* Decorative Panel */}
            <div className="p-6 bg-zinc-900/50 rounded-2xl border border-zinc-800 shadow-[0_0_20px_rgba(0,0,0,0.5)] backdrop-blur-sm">
              <h3 className="text-cyan-400 uppercase tracking-widest text-xs font-bold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                System Status
              </h3>
              <div className="space-y-3 font-mono text-xs text-zinc-500">
                <div className="flex justify-between">
                  <span>AUDIO_SUBSYSTEM</span>
                  <span className="text-emerald-400">ONLINE</span>
                </div>
                <div className="flex justify-between">
                  <span>GAME_ENGINE</span>
                  <span className="text-emerald-400">ONLINE</span>
                </div>
                <div className="flex justify-between">
                  <span>NEON_RENDERER</span>
                  <span className="text-emerald-400">ACTIVE</span>
                </div>
                <div className="w-full h-[1px] bg-zinc-800 my-2"></div>
                <p className="text-zinc-600">
                  Welcome to the retro-future. Play the classic snake game while listening to AI-generated synthwave tracks. Use W,A,S,D or Arrow Keys to navigate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
