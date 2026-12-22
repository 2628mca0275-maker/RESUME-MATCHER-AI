import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../../lib/utils';

function CountUp({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const target = Number(value) || 0;
    let raf = 0;
    const start = performance.now();
    const duration = 700;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <>
      {display}
      {suffix}
    </>
  );
}

function SegmentedDial({ percentage, coveragePct, fitLabel }) {
  const totalTicks = 44;
  const activeTicks = Math.round((percentage / 100) * totalTicks);
  const cx = 128;
  const cy = 128;
  const outerR = 104;
  const innerR = 89;
  const startDeg = 135;
  const sweepDeg = 270;

  const indicatorAngle = ((startDeg + (percentage / 100) * sweepDeg) * Math.PI) / 180;
  const dotR = 77;
  const dotX = cx + Math.cos(indicatorAngle) * dotR;
  const dotY = cy + Math.sin(indicatorAngle) * dotR;

  const ticks = useMemo(
    () =>
      Array.from({ length: totalTicks }, (_, i) => {
        const deg = startDeg + (i / (totalTicks - 1)) * sweepDeg;
        const rad = (deg * Math.PI) / 180;
        const isMajor = i % 11 === 0;
        const rIn = isMajor ? innerR - 4 : innerR;
        return {
          i,
          x1: cx + Math.cos(rad) * rIn,
          y1: cy + Math.sin(rad) * rIn,
          x2: cx + Math.cos(rad) * outerR,
          y2: cy + Math.sin(rad) * outerR,
          isMajor,
        };
      }),
    []
  );

  return (
    <div className="relative mx-auto flex w-full max-w-[248px] items-center justify-center">
      <svg
        viewBox="0 0 256 226"
        className="h-auto w-full"
        role="img"
        aria-label={`Overall match score ${percentage} percent`}
      >
        <path
          d={`M ${cx + Math.cos((135 * Math.PI) / 180) * dotR} ${cy + Math.sin((135 * Math.PI) / 180) * dotR} A ${dotR} ${dotR} 0 1 1 ${cx + Math.cos((405 * Math.PI) / 180) * dotR} ${cy + Math.sin((405 * Math.PI) / 180) * dotR}`}
          fill="none"
          stroke="#e6e8ec"
          strokeWidth="1.25"
          strokeDasharray="2 4"
        />

        {ticks.map((t) => {
          const active = t.i < activeTicks;
          const color = !active ? '#e6e8ec' : t.i > totalTicks * 0.72 ? '#0a0d14' : '#2563eb';
          return (
            <motion.line
              key={t.i}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={color}
              strokeWidth={t.isMajor ? 2.8 : 2}
              strokeLinecap="round"
              initial={{ opacity: 0.15 }}
              animate={{ opacity: active ? 1 : 0.75 }}
              transition={{ duration: 0.22, delay: active ? t.i * 0.012 : 0 }}
            />
          );
        })}

        <motion.g
          initial={{ opacity: 0, scale: 0.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.3 }}
        >
          <circle cx={dotX} cy={dotY} r="6.5" fill="#dbeafe" />
          <circle cx={dotX} cy={dotY} r="3.2" fill="#2563eb" />
        </motion.g>
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-1">
        <span className="text-[48px] font-semibold leading-none tracking-[-0.04em] tabular-nums text-[#0a0d14]">
          <CountUp value={percentage} suffix="%" />
        </span>
        <span className="mt-2 text-[12px] font-medium text-blue-600">{fitLabel}</span>
        <span className="mt-0.5 font-mono text-[10px] text-[#8a92a2]">
          {coveragePct}% req. covered
        </span>
      </div>
    </div>
  );
}

function DonutTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="rounded-lg border border-[#e6e8ec] bg-white px-3 py-2 shadow-md">
      <div className="text-[11px] font-medium text-[#687082]">{row.name}</div>
      <div className="mt-0.5 font-mono text-[13px] font-semibold text-[#0a0d14]">
        {row.count} skills · {row.share}%
      </div>
    </div>
  );
}

export function ScoreOverview({
  result,
  matched = [],
  missing = [],
  extra = [],
  strengths = [],
  improvements = [],
}) {
  const [activeSlice, setActiveSlice] = useState(null);

  const pct = Math.min(Math.max(Number(result?.overall_match_percentage) || 0, 0), 100);
  const totalReq = Math.max(matched.length + missing.length, 1);
  const totalAll = Math.max(matched.length + missing.length + extra.length, 1);
  const coveragePct = Math.round((matched.length / totalReq) * 100);

  const fitLabel =
    pct >= 80 ? 'Strong Match' : pct >= 60 ? 'Moderate Match' : 'Needs Work';
  const fitSummary =
    pct >= 80
      ? 'Strong alignment across required qualifications. Quantify outcomes and prepare deep technical stories.'
      : pct >= 60
        ? 'Solid foundation with a few target gaps. Closing the missing skills can lift your interview odds quickly.'
        : 'Key gaps detected against the target role. Start with the recommended playlists and learning plan.';

  const matchedShare = Math.round((matched.length / totalAll) * 100);
  const missingShare = Math.round((missing.length / totalAll) * 100);
  const extraShare = Math.max(0, 100 - matchedShare - missingShare);

  const distRows = useMemo(
    () => [
      { name: 'Matched', desc: 'Confirmed in resume', count: matched.length, share: matchedShare, hex: '#2563eb', dot: 'bg-blue-600' },
      { name: 'Missing', desc: 'Priority gaps', count: missing.length, share: missingShare, hex: '#0a0d14', dot: 'bg-[#0a0d14]' },
      { name: 'Bonus', desc: 'Transferable edge', count: extra.length, share: extraShare, hex: '#cbd5e1', dot: 'bg-[#cbd5e1]' },
    ],
    [matched.length, missing.length, extra.length, matchedShare, missingShare, extraShare]
  );

  const activeData = distRows.filter((r) => r.count > 0);

  const assessmentRows = [
    { label: 'Selection Odds', value: result?.selection_probability || 'Not specified' },
    { label: 'Experience', value: result?.experience_match || 'Aligned with expectations' },
    { label: 'Education', value: result?.education_match || 'Meets listed criteria' },
    ...(result?.salary_competitiveness
      ? [{ label: 'Compensation', value: result.salary_competitiveness }]
      : []),
  ];

  return (
    <div className="space-y-10">
      {/* 1. Open Editorial Verdict + Single Hairline KPI Strip */}
      <div className="space-y-6">
        <div className="border-l-2 border-blue-600 pl-5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-blue-600">
            Executive Verdict · {fitLabel}
          </p>
          <p className="mt-1.5 max-w-3xl text-[15px] leading-[1.65] text-[#3d4454]">
            {fitSummary}
          </p>
        </div>

        {/* Single unified hairline-divided KPI strip (zero box soup!) */}
        <div className="grid grid-cols-2 divide-x divide-y divide-[#e6e8ec] overflow-hidden rounded-xl border border-[#e6e8ec] bg-white lg:grid-cols-4 lg:divide-y-0">
          {[
            { label: 'Overall Match', value: pct, suffix: '%', sub: fitLabel },
            { label: 'Matched Skills', value: matched.length, suffix: '', sub: `${coveragePct}% of required` },
            { label: 'Missing Gaps', value: missing.length, suffix: '', sub: 'priority to close' },
            { label: 'Bonus Skills', value: extra.length, suffix: '', sub: 'transferable' },
          ].map((item) => (
            <div key={item.label} className="px-6 py-5">
              <div className="text-[12px] font-medium text-[#687082]">{item.label}</div>
              <div className="mt-2 text-[34px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0a0d14]">
                <CountUp value={item.value} suffix={item.suffix} />
              </div>
              <div className="mt-2 text-[12px] text-[#8a92a2]">{item.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Side-by-side Precision Dial + Single Clean Donut */}
      <div className="grid grid-cols-1 gap-8 border-t border-[#e6e8ec] pt-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
            Alignment Dial
          </h3>
          <p className="mt-1 text-[13px] text-[#687082]">
            Radial readiness readout across required skills.
          </p>
          <div className="mt-6">
            <SegmentedDial
              percentage={pct}
              coveragePct={coveragePct}
              fitLabel={fitLabel}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
            Skill Breakdown
          </h3>
          <p className="mt-1 text-[13px] text-[#687082]">
            Exact count and proportion across matched, missing, and bonus skills.
          </p>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
            <div className="relative mx-auto h-[220px] w-full max-w-[220px] sm:col-span-5">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={
                      activeData.length
                        ? activeData
                        : [{ name: 'None', count: 1, share: 0, hex: '#e6e8ec' }]
                    }
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="69%"
                    outerRadius="92%"
                    paddingAngle={activeData.length > 1 ? 3 : 0}
                    cornerRadius={5}
                    stroke="none"
                    onMouseEnter={(_, idx) => setActiveSlice(idx)}
                    onMouseLeave={() => setActiveSlice(null)}
                  >
                    {(activeData.length ? activeData : [{ name: 'None', hex: '#e6e8ec' }]).map(
                      (entry, idx) => (
                        <Cell
                          key={entry.name}
                          fill={entry.hex}
                          opacity={activeSlice === null || activeSlice === idx ? 1 : 0.4}
                          style={{ transition: 'opacity 180ms ease' }}
                        />
                      )
                    )}
                  </Pie>
                  {activeData.length > 0 && <Tooltip content={<DonutTooltip />} />}
                </PieChart>
              </ResponsiveContainer>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[30px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-[#0a0d14]">
                  {activeSlice !== null && activeData[activeSlice]
                    ? `${activeData[activeSlice].share}%`
                    : matched.length + missing.length + extra.length}
                </span>
                <span className="mt-1.5 font-mono text-[10px] uppercase tracking-wider text-[#8a92a2]">
                  {activeSlice !== null && activeData[activeSlice]
                    ? activeData[activeSlice].name
                    : 'Total'}
                </span>
              </div>
            </div>

            {/* Clean hairline legend rows — zero inner boxes */}
            <div className="divide-y divide-[#e6e8ec] border-y border-[#e6e8ec] sm:col-span-7">
              {distRows.map((row) => (
                <div
                  key={row.name}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className={cn('h-2.5 w-2.5 rounded-full', row.dot)} />
                    <div>
                      <div className="text-[13.5px] font-medium text-[#0a0d14]">
                        {row.name}
                      </div>
                      <div className="text-[12px] text-[#8a92a2]">{row.desc}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono text-[15px] font-semibold tabular-nums text-[#0a0d14]">
                      {row.count}
                    </span>
                    <span className="ml-2 font-mono text-[12px] text-[#8a92a2]">
                      {row.share}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Open Role Assessment Row */}
      <div className="border-t border-[#e6e8ec] pt-10">
        <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
          Role Assessment
        </h3>
        <div
          className={cn(
            'mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2',
            assessmentRows.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
          )}
        >
          {assessmentRows.map((row, idx) => (
            <div key={row.label} className="border-t border-[#e6e8ec] pt-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-[#687082]">
                  {row.label}
                </span>
                <span className="font-mono text-[11px] text-[#b0b7c3]">
                  0{idx + 1}
                </span>
              </div>
              <p className="mt-2 text-[14px] font-medium leading-[1.55] text-[#0a0d14]">
                {row.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Editorial Key Strengths & Improvement Areas (No box soup!) */}
      {(strengths.length > 0 || improvements.length > 0) && (
        <div className="grid grid-cols-1 gap-10 border-t border-[#e6e8ec] pt-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
                Key Strengths
              </h3>
              <span className="font-mono text-[11px] text-[#8a92a2]">
                {String(strengths.length).padStart(2, '0')}
              </span>
            </div>
            <ol className="mt-4 divide-y divide-[#e6e8ec] border-y border-[#e6e8ec]">
              {strengths.map((item, i) => (
                <li key={i} className="flex gap-4 py-4 text-[13.5px] leading-[1.6] text-[#3d4454]">
                  <span className="shrink-0 font-mono text-[11px] font-medium text-blue-600">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-baseline justify-between">
              <h3 className="text-[15px] font-semibold tracking-[-0.015em] text-[#0a0d14]">
                Improvement Areas
              </h3>
              <span className="font-mono text-[11px] text-[#8a92a2]">
                {String(improvements.length).padStart(2, '0')}
              </span>
            </div>
            <ol className="mt-4 divide-y divide-[#e6e8ec] border-y border-[#e6e8ec]">
              {improvements.map((item, i) => (
                <li key={i} className="flex gap-4 py-4 text-[13.5px] leading-[1.6] text-[#3d4454]">
                  <span className="shrink-0 font-mono text-[11px] font-medium text-[#0a0d14]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}
