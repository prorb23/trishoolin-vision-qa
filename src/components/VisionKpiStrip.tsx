import { Activity, CheckCircle2, ShieldAlert, Zap } from 'lucide-react';
import type { VisionEvalSummary } from '../engine/types';

interface VisionKpiStripProps {
  summary: VisionEvalSummary;
}

export function VisionKpiStrip({ summary }: VisionKpiStripProps) {
  const cards = [
    {
      label: 'mAP@50 Accuracy',
      value: `${summary.mAP50Pct.toFixed(1)}%`,
      sub: `QA pass rate ${summary.qaPassRatePct.toFixed(1)}%`,
      icon: Activity,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'Throughput (FPS)',
      value: `${summary.fpsThroughput} fps`,
      sub: `${summary.pipelineLatencyMs.toFixed(1)} ms / frame`,
      icon: Zap,
      accent: summary.fpsThroughput >= 30 ? 'text-emerald-500' : 'text-[#0070F3]',
    },
    {
      label: 'False-Alarm Rate',
      value: `${summary.falseAlarmPct.toFixed(2)}%`,
      sub: 'NMS + confidence threshold',
      icon: ShieldAlert,
      accent: summary.falseAlarmPct <= 3.0 ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'Automated QA Pass',
      value: `${summary.qaPassRatePct.toFixed(1)}%`,
      sub: 'Pytest + OpenCV assertions',
      icon: CheckCircle2,
      accent: 'text-emerald-500',
    },
  ];

  return (
    <section aria-label="Vision KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888] tabular-nums">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
