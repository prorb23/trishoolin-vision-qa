import type { VisionTrack } from '../engine/types';

export const TRISHOOLIN_VISION_TRACKS: VisionTrack[] = [
  {
    id: 'opencv-defect-inspect',
    name: 'OpenCV Industrial & PCB Defect Vision',
    shortLabel: 'OpenCV Defect',
    stackBadge: 'Python · OpenCV · PyTorch · ONNX',
    description:
      'Real-time surface scratch, solder-bridge, and contour anomaly detection with CLAHE normalization.',
    baseMapAccuracyPct: 88.6,
    baseFps: 38,
    baseFalseAlarmPct: 4.8,
    dailyFramesProcessed: 185000,
    defaultLevers: {
      confidenceThresholdPct: 78,
      cannyBlurSigma: 3,
      nmsIouPct: 45,
      claheContrastEnabled: true,
      gpuBatchInferenceEnabled: true,
    },
  },
  {
    id: 'ocr-doc-deskew',
    name: 'OpenCV Document Deskew & OCR Preprocessor',
    shortLabel: 'Doc Deskew OCR',
    stackBadge: 'Python · OpenCV · Tesseract · FastAPI',
    description:
      'Hough-transform skew correction, adaptive thresholding, and table-grid extraction for noisy scans.',
    baseMapAccuracyPct: 90.2,
    baseFps: 44,
    baseFalseAlarmPct: 3.9,
    dailyFramesProcessed: 92000,
    defaultLevers: {
      confidenceThresholdPct: 82,
      cannyBlurSigma: 2,
      nmsIouPct: 50,
      claheContrastEnabled: true,
      gpuBatchInferenceEnabled: false,
    },
  },
  {
    id: 'pytest-visual-qa',
    name: 'Automated Visual Regression & Pytest QA',
    shortLabel: 'Visual QA Suite',
    stackBadge: 'Python · Pytest · OpenCV SSIM · CI/CD',
    description:
      'Structural similarity (SSIM) diffing and automated bounding-box assertions for web/desktop QA.',
    baseMapAccuracyPct: 91.4,
    baseFps: 52,
    baseFalseAlarmPct: 3.1,
    dailyFramesProcessed: 64000,
    defaultLevers: {
      confidenceThresholdPct: 85,
      cannyBlurSigma: 2,
      nmsIouPct: 55,
      claheContrastEnabled: false,
      gpuBatchInferenceEnabled: true,
    },
  },
];
