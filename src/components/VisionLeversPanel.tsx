import { RotateCcw, Sliders } from 'lucide-react';
import type { VisionPipelineLevers } from '../engine/types';

interface VisionLeversPanelProps {
  levers: VisionPipelineLevers;
  onChange: (next: VisionPipelineLevers) => void;
  onReset: () => void;
}

export function VisionLeversPanel({ levers, onChange, onReset }: VisionLeversPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            OpenCV &amp; QA Hyperparameters
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="conf-thresh" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Detection Confidence Cut-Off
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.confidenceThresholdPct}%
            </span>
          </div>
          <input
            id="conf-thresh"
            type="range"
            min={50}
            max={96}
            step={1}
            value={levers.confidenceThresholdPct}
            onChange={(e) =>
              onChange({ ...levers, confidenceThresholdPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="blur-sigma" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Gaussian / Canny Kernel Sigma
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              sigma {levers.cannyBlurSigma}
            </span>
          </div>
          <input
            id="blur-sigma"
            type="range"
            min={1}
            max={7}
            step={1}
            value={levers.cannyBlurSigma}
            onChange={(e) =>
              onChange({ ...levers, cannyBlurSigma: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="nms-iou" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              NMS IoU Threshold
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {(levers.nmsIouPct / 100).toFixed(2)}
            </span>
          </div>
          <input
            id="nms-iou"
            type="range"
            min={30}
            max={80}
            step={1}
            value={levers.nmsIouPct}
            onChange={(e) =>
              onChange({ ...levers, nmsIouPct: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                CLAHE Adaptive Contrast
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Normalizes low-light glare (+2.1% mAP)
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.claheContrastEnabled}
              onChange={(e) =>
                onChange({ ...levers, claheContrastEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                ONNX GPU Batch Inference
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                1.65x FPS boost via TensorRT/CUDA execution
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.gpuBatchInferenceEnabled}
              onChange={(e) =>
                onChange({ ...levers, gpuBatchInferenceEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
