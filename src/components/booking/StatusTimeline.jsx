import Icon from '../ui/Icon';

const STAGES = [
  ['Request', 'Logged'],
  ['CAAB', 'Cleared'],
  ['Helicopter', 'Assigned'],
  ['Pre-Flight', 'Boarding'],
];

export default function StatusTimeline({ stage = 0, cancelled = false }) {
  const pct = (Math.min(stage, STAGES.length - 1) / (STAGES.length - 1)) * 100;
  return (
    <div className="relative flex items-start justify-between">
      <div className="absolute inset-x-4 top-4 h-1 rounded bg-surface-high" />
      <div
        className={`absolute left-4 top-4 h-1 rounded transition-all duration-500 ${cancelled ? 'bg-danger' : 'bg-mint'}`}
        style={{ width: `calc((100% - 2rem) * ${pct / 100})` }}
      />
      {STAGES.map(([a, b], i) => {
        const done = i < stage;
        const current = i === stage && !cancelled;
        return (
          <div key={a} className="relative z-10 flex w-16 flex-col items-center sm:w-20">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-white ${
                cancelled && i <= stage ? 'bg-danger' : done ? 'bg-mint' : current ? 'animate-pulse bg-brand' : 'bg-surface-high text-muted'
              }`}
            >
              <Icon
                name={cancelled && i === stage ? 'close' : done ? 'check' : current ? 'helicopter' : 'schedule'}
                className="text-[16px]"
              />
            </div>
            <span className={`mt-2 text-center text-xs ${done || current ? 'font-bold text-ink' : 'text-muted'}`}>
              {a}
              <br />
              {b}
            </span>
          </div>
        );
      })}
    </div>
  );
}
