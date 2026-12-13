import { describe, expect, it } from 'vitest';
import { TRISHOOLIN_VISION_TRACKS } from '../../data/visionTracks';
import { evaluateVisionPipeline } from '../visionEngine';

describe('evaluateVisionPipeline', () => {
  const track = TRISHOOLIN_VISION_TRACKS[0];

  it('produces 6 OpenCV/QA pipeline stages and valid mAP/FPS metrics', () => {
    const summary = evaluateVisionPipeline(track, track.defaultLevers);
    expect(summary.stages).toHaveLength(6);
    expect(summary.mAP50Pct).toBeGreaterThan(80);
    expect(summary.fpsThroughput).toBeGreaterThan(20);
    expect(summary.pipelineLatencyMs).toBeGreaterThan(5);
  });

  it('boosts FPS throughput when GPU batch inference is enabled', () => {
    const cpu = evaluateVisionPipeline(track, {
      ...track.defaultLevers,
      gpuBatchInferenceEnabled: false,
    });
    const gpu = evaluateVisionPipeline(track, {
      ...track.defaultLevers,
      gpuBatchInferenceEnabled: true,
    });

    expect(gpu.fpsThroughput).toBeGreaterThan(cpu.fpsThroughput);
    expect(gpu.pipelineLatencyMs).toBeLessThan(cpu.pipelineLatencyMs);
  });
});
