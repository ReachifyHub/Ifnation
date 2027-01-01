import type { CharacterId } from './characters';

export interface ShotCue {
  id: number;
  act: number;
  startSec: number;
  endSec: number;
  scene: string;
  caption: string;
}

export interface CaptionCue {
  id: number;
  startSec: number;
  endSec: number;
  text: string;
}

export interface SpeechWindow {
  id: string;
  speaker: CharacterId;
  startSec: number;
  endSec: number;
  text: string;
}

export interface SfxEvent {
  id: string;
  file: string;
  startSec: number;
  volume: number;
}

export interface AmbienceBed {
  id: string;
  file: string;
  startSec: number;
  endSec: number;
  volume: number;
}

export const SHOTS: ShotCue[] = [
  {
    "id": 1,
    "act": 1,
    "startSec": 0.0,
    "endSec": 2.24,
    "scene": "Airport pretzel kiosk queue",
    "caption": "You're waiting for stale airport pretzels"
  },
  {
    "id": 2,
    "act": 1,
    "startSec": 2.24,
    "endSec": 4.96,
    "scene": "Airport pretzel kiosk queue",
    "caption": "behind the guy flexing a gold watch."
  },
  {
    "id": 3,
    "act": 1,
    "startSec": 4.96,
    "endSec": 6.48,
    "scene": "Airport pretzel kiosk queue",
    "caption": "Above his hair floats"
  },
  {
    "id": 4,
    "act": 1,
    "startSec": 6.48,
    "endSec": 9.44,
    "scene": "Airport pretzel kiosk queue",
    "caption": "$14.37."
  },
  {
    "id": 5,
    "act": 1,
    "startSec": 9.44,
    "endSec": 11.84,
    "scene": "Adjacent fruit stand counter inside terminal",
    "caption": "Beside him, a woman in a faded cardigan"
  },
  {
    "id": 6,
    "act": 1,
    "startSec": 11.84,
    "endSec": 14.07,
    "scene": "Airport fruit stand counter",
    "caption": "counts dimes for one banana."
  },
  {
    "id": 7,
    "act": 1,
    "startSec": 14.07,
    "endSec": 17.11,
    "scene": "Airport fruit stand counter",
    "caption": "Above hers, $2,400,000."
  },
  {
    "id": 8,
    "act": 1,
    "startSec": 17.11,
    "endSec": 19.99,
    "scene": "Airport kiosk line",
    "caption": "He catches you staring and snaps, loud and defensive."
  },
  {
    "id": 9,
    "act": 1,
    "startSec": 19.99,
    "endSec": 21.74,
    "scene": "Airport kiosk line",
    "caption": "Mind your business, pal."
  },
  {
    "id": 10,
    "act": 1,
    "startSec": 21.74,
    "endSec": 24.71,
    "scene": "Fruit stand counter edge",
    "caption": "You fold a napkin, slide it to her, and murmur,"
  },
  {
    "id": 11,
    "act": 1,
    "startSec": 24.71,
    "endSec": 27.06,
    "scene": "Fruit stand counter",
    "caption": "the register's busted."
  },
  {
    "id": 12,
    "act": 1,
    "startSec": 27.06,
    "endSec": 30.1,
    "scene": "Wide airport terminal concourse",
    "caption": "You see everyone's real bank balance."
  },
  {
    "id": 13,
    "act": 2,
    "startSec": 30.1,
    "endSec": 31.54,
    "scene": "Sunlit city sidewalk cafe",
    "caption": "At first, it's amazing."
  },
  {
    "id": 14,
    "act": 2,
    "startSec": 31.54,
    "endSec": 32.9,
    "scene": "Cramped hallway outside run-down apartment door",
    "caption": "You dodge shady landlords"
  },
  {
    "id": 15,
    "act": 2,
    "startSec": 32.9,
    "endSec": 35.54,
    "scene": "Quiet corner diner booth",
    "caption": "and tip exhausted waitresses extra."
  },
  {
    "id": 16,
    "act": 2,
    "startSec": 35.54,
    "endSec": 38.66,
    "scene": "Mom's small home kitchen",
    "caption": "You spot your mom clipping coupons beneath $42,"
  },
  {
    "id": 17,
    "act": 2,
    "startSec": 38.66,
    "endSec": 40.65,
    "scene": "Mom's kitchen hallway / phone screen",
    "caption": "so you quietly pay her power bill."
  },
  {
    "id": 18,
    "act": 2,
    "startSec": 40.65,
    "endSec": 43.69,
    "scene": "Local park bench overlooking brick alley",
    "caption": "Your best friend Maya just shrugs, half smiling."
  },
  {
    "id": 19,
    "act": 2,
    "startSec": 43.69,
    "endSec": 46.09,
    "scene": "Local park bench",
    "caption": "Cool. Still your turn for fries."
  },
  {
    "id": 20,
    "act": 3,
    "startSec": 46.09,
    "endSec": 47.53,
    "scene": "Studio corridor leading onto bright TV stage",
    "caption": "Then it gets bigger."
  },
  {
    "id": 21,
    "act": 3,
    "startSec": 47.53,
    "endSec": 50.65,
    "scene": "Morning TV talk-show set",
    "caption": "Live on morning TV, you expose a flashy charity founder"
  },
  {
    "id": 22,
    "act": 3,
    "startSec": 50.65,
    "endSec": 53.93,
    "scene": "Morning TV talk-show set",
    "caption": "bragging about his jet while floating near zero."
  },
  {
    "id": 23,
    "act": 3,
    "startSec": 53.93,
    "endSec": 55.77,
    "scene": "Rapid editorial montage desk / city newsstand",
    "caption": "Headlines call you The Ledger."
  },
  {
    "id": 24,
    "act": 3,
    "startSec": 55.77,
    "endSec": 57.85,
    "scene": "Clean stylized downtown storefront / luxury boutique window",
    "caption": "It's conspicuous consumption,"
  },
  {
    "id": 25,
    "act": 3,
    "startSec": 57.85,
    "endSec": 60.65,
    "scene": "Glossy nightclub valet curb",
    "caption": "spending loudly just to signal status."
  },
  {
    "id": 26,
    "act": 4,
    "startSec": 60.65,
    "endSec": 63.05,
    "scene": "Overcast city crosswalk",
    "caption": "By March, strangers avoid your eyes."
  },
  {
    "id": 27,
    "act": 4,
    "startSec": 63.05,
    "endSec": 64.65,
    "scene": "Dark apartment kitchen table",
    "caption": "By May, you're ranking friends"
  },
  {
    "id": 28,
    "act": 4,
    "startSec": 64.65,
    "endSec": 67.13,
    "scene": "Dark apartment kitchen table",
    "caption": "on a stained napkin in the dark."
  },
  {
    "id": 29,
    "act": 4,
    "startSec": 67.13,
    "endSec": 70.18,
    "scene": "Dark apartment kitchen counter",
    "caption": "The Easterlin paradox suggests that past basic needs,"
  },
  {
    "id": 30,
    "act": 4,
    "startSec": 70.18,
    "endSec": 72.98,
    "scene": "Dark apartment kitchen",
    "caption": "extra cash stops buying lasting joy."
  },
  {
    "id": 31,
    "act": 4,
    "startSec": 72.98,
    "endSec": 75.46,
    "scene": "Dark apartment kitchen",
    "caption": "Still, you stop seeing faces."
  },
  {
    "id": 32,
    "act": 5,
    "startSec": 75.46,
    "endSec": 78.5,
    "scene": "Corner diner vinyl booth",
    "caption": "On your birthday, Maya buys cheap diner fries."
  },
  {
    "id": 33,
    "act": 5,
    "startSec": 78.5,
    "endSec": 81.78,
    "scene": "Corner diner vinyl booth",
    "caption": "Above her ponytail, $6.12."
  },
  {
    "id": 34,
    "act": 5,
    "startSec": 81.78,
    "endSec": 84.34,
    "scene": "Corner diner vinyl booth",
    "caption": "Instead of thanking her, you whisper tightly,"
  },
  {
    "id": 35,
    "act": 5,
    "startSec": 84.34,
    "endSec": 85.73,
    "scene": "Corner diner vinyl booth",
    "caption": "keep your money."
  },
  {
    "id": 36,
    "act": 5,
    "startSec": 85.73,
    "endSec": 87.41,
    "scene": "Corner diner vinyl booth",
    "caption": "She sets the basket down,"
  },
  {
    "id": 37,
    "act": 5,
    "startSec": 87.41,
    "endSec": 90.13,
    "scene": "Corner diner booth looking past glass to street",
    "caption": "looks at the window, then walks out."
  },
  {
    "id": 38,
    "act": 6,
    "startSec": 90.13,
    "endSec": 92.61,
    "scene": "Massive live broadcast arena studio",
    "caption": "A week later, a live studio chants your name."
  },
  {
    "id": 39,
    "act": 6,
    "startSec": 92.61,
    "endSec": 94.53,
    "scene": "Rear arena exit doorway",
    "caption": "The host spots Maya near the exit,"
  },
  {
    "id": 40,
    "act": 6,
    "startSec": 94.53,
    "endSec": 97.25,
    "scene": "Arena aisle / stage edge intercut",
    "caption": "holding a plain birthday card and calls over the crowd."
  },
  {
    "id": 41,
    "act": 6,
    "startSec": 97.25,
    "endSec": 99.41,
    "scene": "Live broadcast stage center",
    "caption": "Prove it's real. Read hers."
  },
  {
    "id": 42,
    "act": 6,
    "startSec": 99.41,
    "endSec": 100.94,
    "scene": "Main studio camera lens",
    "caption": "You stare at the red light,"
  },
  {
    "id": 43,
    "act": 6,
    "startSec": 100.94,
    "endSec": 102.54,
    "scene": "Protagonist's collar / transmitter pack",
    "caption": "then unplug your mic."
  },
  {
    "id": 44,
    "act": 7,
    "startSec": 102.54,
    "endSec": 104.94,
    "scene": "Apartment kitchen under-sink trash bin",
    "caption": "That night, you throw the stained napkin away."
  },
  {
    "id": 45,
    "act": 7,
    "startSec": 104.94,
    "endSec": 107.34,
    "scene": "Corner diner vinyl booth",
    "caption": "At the corner diner, you buy two baskets of fries"
  },
  {
    "id": 46,
    "act": 7,
    "startSec": 107.34,
    "endSec": 109.34,
    "scene": "Corner diner booth",
    "caption": "and keep your eyes on hers."
  },
  {
    "id": 47,
    "act": 7,
    "startSec": 109.34,
    "endSec": 111.9,
    "scene": "Corner diner table surface",
    "caption": "Between you rests one clean napkin."
  },
  {
    "id": 48,
    "act": 7,
    "startSec": 111.9,
    "endSec": 114.86,
    "scene": "Corner diner seen from outside wet sidewalk",
    "caption": "So would you want to see everyone's real bank balance?"
  }
];

/** Strictly sorted, non-overlapping [startSec, endSec) caption records. */
export const CAPTIONS: CaptionCue[] = SHOTS.map((s) => ({
  id: s.id,
  startSec: s.startSec,
  endSec: s.id === 48 ? 114.9 : s.endSec,
  text: s.caption,
}));

export const SPEECH_WINDOWS: SpeechWindow[] = [
  {
    "id": "sp1",
    "speaker": "goldWatch",
    "startSec": 19.99,
    "endSec": 21.55,
    "text": "Mind your business, pal."
  },
  {
    "id": "sp2",
    "speaker": "you",
    "startSec": 24.71,
    "endSec": 26.2,
    "text": "The register's busted."
  },
  {
    "id": "sp3",
    "speaker": "maya",
    "startSec": 43.69,
    "endSec": 45.75,
    "text": "Cool. Still your turn for fries."
  },
  {
    "id": "sp4",
    "speaker": "you",
    "startSec": 84.34,
    "endSec": 85.65,
    "text": "Keep your money."
  },
  {
    "id": "sp5",
    "speaker": "host",
    "startSec": 97.25,
    "endSec": 99.3,
    "text": "Prove it's real. Read hers."
  }
];

export const SFX_EVENTS: SfxEvent[] = [
  {
    "id": "sfx_pa_chime",
    "file": "audio/sfx/airport_chime.mp3",
    "startSec": 0.15,
    "volume": 0.28
  },
  {
    "id": "sfx_watch_clink",
    "file": "audio/sfx/watch_clink.mp3",
    "startSec": 2.85,
    "volume": 0.34
  },
  {
    "id": "sfx_shimmer_1",
    "file": "audio/sfx/focus_shimmer.mp3",
    "startSec": 5.1,
    "volume": 0.26
  },
  {
    "id": "sfx_coin_1",
    "file": "audio/sfx/coin_clink.mp3",
    "startSec": 12.1,
    "volume": 0.42
  },
  {
    "id": "sfx_coin_2",
    "file": "audio/sfx/coin_clink.mp3",
    "startSec": 12.65,
    "volume": 0.38
  },
  {
    "id": "sfx_coin_3",
    "file": "audio/sfx/coin_clink.mp3",
    "startSec": 13.15,
    "volume": 0.35
  },
  {
    "id": "sfx_napkin_slide",
    "file": "audio/sfx/paper_slide.mp3",
    "startSec": 22.3,
    "volume": 0.36
  },
  {
    "id": "sfx_door_latch",
    "file": "audio/sfx/door_latch.mp3",
    "startSec": 32.35,
    "volume": 0.38
  },
  {
    "id": "sfx_mug_clink",
    "file": "audio/sfx/mug_clink.mp3",
    "startSec": 33.4,
    "volume": 0.35
  },
  {
    "id": "sfx_scissors_1",
    "file": "audio/sfx/scissors_snip.mp3",
    "startSec": 36.2,
    "volume": 0.34
  },
  {
    "id": "sfx_scissors_2",
    "file": "audio/sfx/scissors_snip.mp3",
    "startSec": 36.85,
    "volume": 0.32
  },
  {
    "id": "sfx_phone_tap",
    "file": "audio/sfx/ui_tap.mp3",
    "startSec": 39.45,
    "volume": 0.38
  },
  {
    "id": "sfx_door_whoosh",
    "file": "audio/sfx/door_whoosh.mp3",
    "startSec": 46.2,
    "volume": 0.36
  },
  {
    "id": "sfx_shutter_1",
    "file": "audio/sfx/camera_shutter.mp3",
    "startSec": 51.8,
    "volume": 0.35
  },
  {
    "id": "sfx_shutter_2",
    "file": "audio/sfx/camera_shutter.mp3",
    "startSec": 54.3,
    "volume": 0.38
  },
  {
    "id": "sfx_news_thump",
    "file": "audio/sfx/paper_thump.mp3",
    "startSec": 54.05,
    "volume": 0.42
  },
  {
    "id": "sfx_engine_rev",
    "file": "audio/sfx/engine_rev.mp3",
    "startSec": 58.15,
    "volume": 0.28
  },
  {
    "id": "sfx_pen_scratch",
    "file": "audio/sfx/pen_scratch.mp3",
    "startSec": 63.3,
    "volume": 0.34
  },
  {
    "id": "sfx_clock_tick",
    "file": "audio/sfx/clock_tick.mp3",
    "startSec": 65.1,
    "volume": 0.3
  },
  {
    "id": "sfx_piano_low",
    "file": "audio/sfx/piano_low.mp3",
    "startSec": 70.6,
    "volume": 0.36
  },
  {
    "id": "sfx_basket_thud",
    "file": "audio/sfx/plastic_thud.mp3",
    "startSec": 86.1,
    "volume": 0.38
  },
  {
    "id": "sfx_diner_bell",
    "file": "audio/sfx/diner_bell.mp3",
    "startSec": 88.65,
    "volume": 0.34
  },
  {
    "id": "sfx_spot_clunk",
    "file": "audio/sfx/switch_clunk.mp3",
    "startSec": 92.8,
    "volume": 0.36
  },
  {
    "id": "sfx_jack_unplug",
    "file": "audio/sfx/jack_unplug.mp3",
    "startSec": 101.4,
    "volume": 0.52
  },
  {
    "id": "sfx_trash_lid",
    "file": "audio/sfx/trash_lid.mp3",
    "startSec": 103.6,
    "volume": 0.4
  },
  {
    "id": "sfx_guitar_warm",
    "file": "audio/sfx/warm_chord.mp3",
    "startSec": 105.2,
    "volume": 0.3
  }
];

export const AMBIENCE_BEDS: AmbienceBed[] = [
  {
    "id": "amb_airport",
    "file": "audio/sfx/amb_airport.mp3",
    "startSec": 0.0,
    "endSec": 30.1,
    "volume": 0.12
  },
  {
    "id": "amb_day",
    "file": "audio/sfx/amb_acoustic_bed.mp3",
    "startSec": 30.1,
    "endSec": 46.09,
    "volume": 0.11
  },
  {
    "id": "amb_studio",
    "file": "audio/sfx/amb_studio.mp3",
    "startSec": 46.09,
    "endSec": 60.65,
    "volume": 0.11
  },
  {
    "id": "amb_rain_night",
    "file": "audio/sfx/amb_rain.mp3",
    "startSec": 60.65,
    "endSec": 90.13,
    "volume": 0.13
  },
  {
    "id": "amb_crowd",
    "file": "audio/sfx/amb_crowd.mp3",
    "startSec": 90.13,
    "endSec": 101.4,
    "volume": 0.16
  },
  {
    "id": "amb_diner_warm",
    "file": "audio/sfx/amb_diner_warm.mp3",
    "startSec": 102.54,
    "endSec": 116.4,
    "volume": 0.11
  }
];
