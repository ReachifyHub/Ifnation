import React from 'react';
import { Composition } from 'remotion';
import { MainComposition } from './MainComposition';
import { TOTAL_DURATION_SEC, DESIGN_HEIGHT, DESIGN_WIDTH } from './data/dimensions';

export const RemotionRoot: React.FC = () => {
  const defaultFps = 30;
  return (
    <>
      <Composition
        id="Main"
        component={MainComposition}
        durationInFrames={Math.round(TOTAL_DURATION_SEC * defaultFps)}
        fps={defaultFps}
        width={DESIGN_WIDTH}
        height={DESIGN_HEIGHT}
        defaultProps={{
          hasVoiceover: true,
        }}
      />
    </>
  );
};
