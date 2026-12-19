import type { ProjectVisualTheme } from '../../types/portfolio';

type ProjectIllustrationProps = {
  theme: ProjectVisualTheme;
};

export function ProjectIllustration({ theme }: ProjectIllustrationProps) {
  if (theme === 'signal') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#070d1f] via-[#0c142c] to-[#111936] border-b border-slate-800/80 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300/80">
          <span>RX // SIGNAL_LOST</span>
          <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20">
            CIPHER_ACTIVE
          </span>
        </div>
        <div className="my-auto space-y-2">
          <div className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
            <span className="text-purple-400">&gt;</span>
            <span className="tracking-widest text-slate-200">0x4A 0x7F 0x19 0xE2</span>
          </div>
          <div className="flex items-end gap-1.5 h-10 pt-1" aria-hidden="true">
            {[40, 75, 50, 95, 60, 85, 45, 70, 90, 55, 80, 65].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-t bg-gradient-to-t from-blue-500/40 to-cyan-400/80"
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>STREAK: VERIFIED</span>
          <span>LEADERBOARD SYNC</span>
        </div>
      </div>
    );
  }

  if (theme === 'pipeline') {
    const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#080d1e] via-[#0d152d] to-[#131b3a] border-b border-slate-800/80 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-blue-300/90">
          <span>MIPS // 5-STAGE PIPELINE</span>
          <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-400/20">
            FWD_ENABLED
          </span>
        </div>
        <div className="grid grid-cols-5 gap-2 my-auto" aria-hidden="true">
          {stages.map((stage, i) => (
            <div
              key={stage}
              className={`rounded-lg border p-2 text-center font-mono ${
                i === 2
                  ? 'bg-purple-500/20 border-purple-400/50 text-purple-200'
                  : 'bg-slate-900/80 border-slate-700/70 text-slate-300'
              }`}
            >
              <div className="text-xs font-semibold">{stage}</div>
              <div className="mt-1 h-1 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400 opacity-75" />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>HAZARD: RAW DETECTED</span>
          <span>CPI TELEMETRY</span>
        </div>
      </div>
    );
  }

  if (theme === 'orbit') {
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#0a0c1d] via-[#13122b] to-[#1a1438] border-b border-slate-800/80 p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-purple-300/90">
          <span>AI // ORBIT_SCAN</span>
          <span className="px-2 py-0.5 rounded bg-purple-500/10 border border-purple-400/20">
            GEMINI_AI
          </span>
        </div>
        <div className="space-y-2.5 my-auto" aria-hidden="true">
          {[
            { label: 'Itinerary & Cost Breakdown', width: '90%', color: 'from-purple-500 to-blue-400' },
            { label: 'Local Safety & Customs', width: '78%', color: 'from-blue-500 to-cyan-400' },
            { label: 'Regional Voice Translator', width: '68%', color: 'from-indigo-500 to-purple-400' },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>{row.label}</span>
                <span>active</span>
              </div>
              <div className="h-2 rounded-full bg-slate-900/90 overflow-hidden">
                <div
                  style={{ width: row.width }}
                  className={`h-full rounded-full bg-gradient-to-r ${row.color}`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>@GOOGLE/GENAI</span>
          <span>GLOBAL PLANNER</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-48 w-full overflow-hidden rounded-t-2xl bg-gradient-to-br from-[#060f1c] via-[#0a182b] to-[#0e2038] border-b border-slate-800/80 p-5 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[11px] font-mono text-cyan-300/90">
        <span>OS // AQAS_SCHEDULER</span>
        <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-400/20">
          MULTI-CPU
        </span>
      </div>
      <div className="space-y-2 my-auto" aria-hidden="true">
        <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
          <span className="w-10">CPU 0</span>
          <div className="flex-1 flex gap-1 h-4">
            <div className="w-1/4 rounded bg-blue-500/70" />
            <div className="w-2/5 rounded bg-cyan-400/70" />
            <div className="w-1/4 rounded bg-purple-500/70" />
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400">
          <span className="w-10">CPU 1</span>
          <div className="flex-1 flex gap-1 h-4">
            <div className="w-1/3 rounded bg-purple-500/70" />
            <div className="w-1/4 rounded bg-blue-500/70" />
            <div className="w-1/3 rounded bg-emerald-400/60" />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>GANTT TIMELINE</span>
        <span>CSV I/O READY</span>
      </div>
    </div>
  );
}
