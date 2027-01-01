export const DESIGN_WIDTH = 1920;
export const DESIGN_HEIGHT = 1080;

/** Total audio duration ends at 114.855s; add ~1.55s fade-to-black tail. */
export const AUDIO_END_SEC = 114.855;
export const TOTAL_DURATION_SEC = 116.4;

/**
 * Shared 2D coordinate contract per location (single source of truth for
 * floor grounding, chair seating, table clearance, and camera safe framing).
 * All characters and key actions sit inside the upper 80% (y < 864) so bottom
 * captions (bottom 4%-9%, y ~ 950..1037) never overlap faces, hands, or props.
 */
export interface LocationDimensions {
  FLOOR_Y: number;
  CHAIR_SEAT_Y: number;
  CHAIR_BACK_HEIGHT: number;
  TABLE_TOP_Y: number;
  TABLE_LEFT_X: number;
  TABLE_RIGHT_X: number;
  COUNTER_TOP_Y: number;
  CHAR_WIDTH: number;
  CHAR_HIP_OFFSET: number;
}

export const LOCATIONS: Record<
  'airport' | 'sidewalk' | 'hallway' | 'diner' | 'kitchen' | 'park' | 'studio' | 'valet' | 'arena',
  LocationDimensions
> = {
  airport: {
    FLOOR_Y: 855,
    CHAIR_SEAT_Y: 690,
    CHAIR_BACK_HEIGHT: 150,
    TABLE_TOP_Y: 660,
    TABLE_LEFT_X: 600,
    TABLE_RIGHT_X: 1320,
    COUNTER_TOP_Y: 615,
    CHAR_WIDTH: 118,
    CHAR_HIP_OFFSET: 145,
  },
  sidewalk: {
    FLOOR_Y: 860,
    CHAIR_SEAT_Y: 700,
    CHAIR_BACK_HEIGHT: 140,
    TABLE_TOP_Y: 675,
    TABLE_LEFT_X: 650,
    TABLE_RIGHT_X: 1270,
    COUNTER_TOP_Y: 620,
    CHAR_WIDTH: 116,
    CHAR_HIP_OFFSET: 145,
  },
  hallway: {
    FLOOR_Y: 865,
    CHAIR_SEAT_Y: 705,
    CHAIR_BACK_HEIGHT: 140,
    TABLE_TOP_Y: 680,
    TABLE_LEFT_X: 700,
    TABLE_RIGHT_X: 1220,
    COUNTER_TOP_Y: 620,
    CHAR_WIDTH: 118,
    CHAR_HIP_OFFSET: 145,
  },
  diner: {
    FLOOR_Y: 860,
    CHAIR_SEAT_Y: 685,
    CHAIR_BACK_HEIGHT: 205,
    TABLE_TOP_Y: 642,
    TABLE_LEFT_X: 640,
    TABLE_RIGHT_X: 1280,
    COUNTER_TOP_Y: 625,
    CHAR_WIDTH: 122,
    CHAR_HIP_OFFSET: 145,
  },
  kitchen: {
    FLOOR_Y: 860,
    CHAIR_SEAT_Y: 690,
    CHAIR_BACK_HEIGHT: 175,
    TABLE_TOP_Y: 648,
    TABLE_LEFT_X: 620,
    TABLE_RIGHT_X: 1300,
    COUNTER_TOP_Y: 610,
    CHAR_WIDTH: 120,
    CHAR_HIP_OFFSET: 145,
  },
  park: {
    FLOOR_Y: 855,
    CHAIR_SEAT_Y: 695,
    CHAIR_BACK_HEIGHT: 145,
    TABLE_TOP_Y: 680,
    TABLE_LEFT_X: 680,
    TABLE_RIGHT_X: 1240,
    COUNTER_TOP_Y: 620,
    CHAR_WIDTH: 116,
    CHAR_HIP_OFFSET: 145,
  },
  studio: {
    FLOOR_Y: 855,
    CHAIR_SEAT_Y: 680,
    CHAIR_BACK_HEIGHT: 155,
    TABLE_TOP_Y: 642,
    TABLE_LEFT_X: 520,
    TABLE_RIGHT_X: 1400,
    COUNTER_TOP_Y: 635,
    CHAR_WIDTH: 120,
    CHAR_HIP_OFFSET: 145,
  },
  valet: {
    FLOOR_Y: 858,
    CHAIR_SEAT_Y: 700,
    CHAIR_BACK_HEIGHT: 140,
    TABLE_TOP_Y: 680,
    TABLE_LEFT_X: 700,
    TABLE_RIGHT_X: 1220,
    COUNTER_TOP_Y: 615,
    CHAR_WIDTH: 116,
    CHAR_HIP_OFFSET: 145,
  },
  arena: {
    FLOOR_Y: 865,
    CHAIR_SEAT_Y: 700,
    CHAIR_BACK_HEIGHT: 145,
    TABLE_TOP_Y: 680,
    TABLE_LEFT_X: 700,
    TABLE_RIGHT_X: 1220,
    COUNTER_TOP_Y: 620,
    CHAR_WIDTH: 116,
    CHAR_HIP_OFFSET: 145,
  },
};

export const CAPTION_SAFE_BOTTOM_PCT = 5.5;
export const KEY_ACTION_MAX_Y = 860;
