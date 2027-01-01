import React from 'react';
import { Audio } from '@remotion/media';
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionsOverlay } from './components/CaptionsOverlay';
import { useFontsReady } from './core/useFonts';
import { useVoiceRMS } from './core/useVoiceRMS';
import { AMBIENCE_BEDS, SFX_EVENTS, SHOTS, SPEECH_WINDOWS } from './data/cues';
import { DESIGN_HEIGHT, DESIGN_WIDTH } from './data/dimensions';
import { ShotRenderer } from './scenes/ShotRenderer';

export interface MainCompositionProps {
  hasVoiceover?: boolean;
}

export const MainComposition: React.FC<MainCompositionProps> = ({ hasVoiceover = true }) => {
  useFontsReady();
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const t = frame / fps;

  // Locate active shot purely from frame / fps
  const activeShot = SHOTS.find((s) => t >= s.startSec && t < s.endSec) ?? SHOTS[SHOTS.length - 1];

  // Lip-sync enabled ONLY during active character dialogue windows
  const activeSpeech = SPEECH_WINDOWS.find((w) => t >= w.startSec && t < w.endSec) ?? null;
  const { mouthShape } = useVoiceRMS({
    audioFile: 'audio/voiceover.mp3',
    enabled: Boolean(hasVoiceover && activeSpeech),
  });

  const scaleX = width / DESIGN_WIDTH;
  const scaleY = height / DESIGN_HEIGHT;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0D14', overflow: 'hidden' }}>
      {/* Master 1920x1080 logical stage scaled cleanly for URC 0.5x draft preview */}
      <div
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scaleX}, ${scaleY})`,
          transformOrigin: 'top left',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <ShotRenderer
          shot={activeShot}
          mouthShape={mouthShape}
          activeSpeaker={activeSpeech?.speaker ?? null}
        />

        {/* Clean non-overlapping bottom safe-band captions ONLY */}
        <CaptionsOverlay />
      </div>

      {/* Layer 1: Voiceover (1.0) */}
      {hasVoiceover && <Audio src={staticFile('audio/voiceover.mp3')} volume={1.0} />}

      {/* Layer 2: Continuous Scene Ambience Beds (0.08 - 0.16) */}
      {AMBIENCE_BEDS.map((bed) => {
        const from = Math.round(bed.startSec * fps);
        const durFrames = Math.max(1, Math.round((bed.endSec - bed.startSec) * fps));
        return (
          <Sequence key={bed.id} from={from} durationInFrames={durFrames} layout="none">
            <Audio src={staticFile(bed.file)} volume={bed.volume} loop />
          </Sequence>
        );
      })}

      {/* Layer 3: Action-Synced Foley Spot SFX (0.25 - 0.55) */}
      {SFX_EVENTS.map((ev) => (
        <Sequence key={ev.id} from={Math.round(ev.startSec * fps)} layout="none">
          <Audio src={staticFile(ev.file)} volume={ev.volume} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
