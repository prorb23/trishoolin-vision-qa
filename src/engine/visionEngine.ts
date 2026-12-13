import type {
  PipelineStageMetric,
  VisionEvalSummary,
  VisionPipelineLevers,
  VisionTrack,
} from './types';

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundTo(v: number, decimals: number): number {
  const f = 10 ** decimals;
  return Math.round(v * f) / f;
}

/**
 * Evaluates OpenCV + Python computer vision mAP@50, FPS throughput,
 * false-alarm rate, and automated QA pass rate.
 */
export function evaluateVisionPipeline(
  track: VisionTrack,
  levers: VisionPipelineLevers,
): VisionEvalSummary {
  const conf = clamp(levers.confidenceThresholdPct, 50, 96);
  const blur = clamp(levers.cannyBlurSigma, 1, 7);
  const iou = clamp(levers.nmsIouPct, 30, 80);

  const mAP50Pct = roundTo(
    clamp(
      track.baseMapAccuracyPct +
        (conf - 75) * 0.14 -
        Math.abs(3 - blur) * 0.65 +
        (levers.claheContrastEnabled ? 2.1 : 0) -
        Math.abs(50 - iou) * 0.04,
      72,
      99.2,
    ),
    1,
  );

  const falseAlarmPct = roundTo(
    clamp(
      track.baseFalseAlarmPct -
        (conf - 65) * 0.12 -
        (levers.claheContrastEnabled ? 0.6 : 0) +
        (iou > 65 ? 0.8 : 0),
      0.4,
      11.0,
    ),
    2,
  );

  const fpsThroughput = Math.round(
    clamp(
      track.baseFps *
        (levers.gpuBatchInferenceEnabled ? 1.65 : 1.0) *
        (levers.claheContrastEnabled ? 0.92 : 1.0) -
        blur * 1.1,
      12,
      120,
    ),
  );

  const pipelineLatencyMs = roundTo(1000 / Math.max(1, fpsThroughput), 1);
  const qaPassRatePct = roundTo(clamp(mAP50Pct - falseAlarmPct * 0.85, 65, 99), 1);

  const stageNames = ['Capture', 'CLAHE/Blur', 'Edge/ROI', 'ONNX Infer', 'NMS Filter', 'QA Assert'];
  const stageShares = [0.1, 0.16, 0.18, 0.36, 0.12, 0.08];

  const stages: PipelineStageMetric[] = stageNames.map((stage, idx) => ({
    stage,
    latencyMs: roundTo(pipelineLatencyMs * stageShares[idx], 1),
    precisionPct: roundTo(clamp(82 + (mAP50Pct - 82) * ((idx + 1) / stageNames.length), 74, 99.5), 1),
  }));

  return {
    mAP50Pct,
    fpsThroughput,
    falseAlarmPct,
    qaPassRatePct,
    pipelineLatencyMs,
    stages,
  };
}
