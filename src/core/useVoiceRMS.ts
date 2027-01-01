import {
  useWindowedAudioData,
  visualizeAudioWaveform,
} from '@remotion/media-utils';
import { staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export type MouthShape = 'rest' | 'M' | 'E' | 'O' | 'A';

interface VoiceRMSOptions {
  audioFile: string;
  startOffsetFrames?: number;
  gain?: number;
  enabled?: boolean;
}

export function useVoiceRMS({
  audioFile,
  startOffsetFrames = 0,
  gain = 2.4,
  enabled = true,
}: VoiceRMSOptions): { rms: number; mouthShape: MouthShape } {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const audioFrame = frame - startOffsetFrames;

  const { audioData, dataOffsetInSeconds } = useWindowedAudioData({
    src: staticFile(audioFile),
    frame: Math.max(0, audioFrame),
    fps,
    windowInSeconds: 10,
  });

  if (!enabled || !audioData || audioFrame < 0) {
    return { rms: 0, mouthShape: 'rest' };
  }

  const sampleRMS = (f: number) => {
    const wave = visualizeAudioWaveform({
      fps,
      frame: Math.max(0, f),
      audioData,
      numberOfSamples: 16,
      windowInSeconds: 1 / fps,
      dataOffsetInSeconds,
    });
    const sumSq = wave.reduce((acc, v) => acc + v * v, 0);
    return Math.sqrt(sumSq / wave.length);
  };

  const rawRms =
    (sampleRMS(audioFrame - 1) +
      sampleRMS(audioFrame) * 2 +
      sampleRMS(audioFrame + 1)) /
    4;
  const rms = Math.min(1, rawRms * gain);

  let mouthShape: MouthShape = 'rest';
  if (rms >= 0.5) mouthShape = 'A';
  else if (rms >= 0.3) mouthShape = 'O';
  else if (rms >= 0.15) mouthShape = 'E';
  else if (rms >= 0.05) mouthShape = 'M';

  return { rms, mouthShape };
}
