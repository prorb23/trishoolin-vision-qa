export type VisionTrackId = 'opencv-defect-inspect' | 'ocr-doc-deskew' | 'pytest-visual-qa';

export interface VisionPipelineLevers {
  confidenceThresholdPct: number; // 50 to 96
  cannyBlurSigma: number; // 1 to 7
  nmsIouPct: number; // 30 to 80
  claheContrastEnabled: boolean;
  gpuBatchInferenceEnabled: boolean;
}

export interface VisionTrack {
  id: VisionTrackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  baseMapAccuracyPct: number;
  baseFps: number;
  baseFalseAlarmPct: number;
  dailyFramesProcessed: number;
  defaultLevers: VisionPipelineLevers;
}

export interface PipelineStageMetric {
  stage: string;
  latencyMs: number;
  precisionPct: number;
}

export interface VisionEvalSummary {
  mAP50Pct: number;
  fpsThroughput: number;
  falseAlarmPct: number;
  qaPassRatePct: number;
  pipelineLatencyMs: number;
  stages: PipelineStageMetric[];
}
