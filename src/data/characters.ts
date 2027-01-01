export type CharacterId =
  | 'you'
  | 'goldWatch'
  | 'cardiganWoman'
  | 'landlord'
  | 'waitress'
  | 'mom'
  | 'maya'
  | 'charityFounder'
  | 'host'
  | 'sportsDriver'
  | 'valet'
  | 'stagehand'
  | 'extra1'
  | 'extra2'
  | 'extra3';

export type HairStyle =
  | 'short_swept'
  | 'gelled_slick'
  | 'elder_bun_tufts'
  | 'balding_comb'
  | 'tired_bob'
  | 'soft_wavy_grey'
  | 'high_ponytail'
  | 'slick_part'
  | 'sharp_broadcast_bob'
  | 'spiky_crown'
  | 'cap_visored'
  | 'beanie'
  | 'plain_short';

export interface CharacterSpec {
  id: CharacterId;
  name: string;
  heightScale: number;
  widthScale: number;
  torsoColor: string;
  torsoAccent: string;
  pantsColor: string;
  shoeColor: string;
  garmentType: 'hoodie' | 'blazer' | 'cardigan' | 'apron' | 'sweater' | 'denim_jacket' | 'suit' | 'jacket' | 'vest' | 'tee';
  hairStyle: HairStyle;
  hairColor: string;
  glasses?: 'none' | 'round_gold' | 'rect_low' | 'sunglasses';
  accessory?:
    | 'none'
    | 'gold_watch'
    | 'crossbody_tote'
    | 'clipboard'
    | 'order_pad'
    | 'lapel_pin'
    | 'mic_handheld'
    | 'headset'
    | 'hoodie_strings'
    | 'car_keys'
    | 'scarf';
  defaultBalance?: string;
  balanceTone?: 'neutral' | 'gold' | 'low';
  isExtra?: boolean;
}

/**
 * Character Visual Distinction Matrix:
 * Every named character differs across at least 4 simultaneous axes:
 * height/build, outfit hue & garment, hair/headwear silhouette, and signature prop.
 */
export const CHARACTERS: Record<CharacterId, CharacterSpec> = {
  you: {
    id: 'you',
    name: 'You (Protagonist)',
    heightScale: 1.0,
    widthScale: 0.96,
    torsoColor: '#4A5A70',
    torsoAccent: '#364354',
    pantsColor: '#252B36',
    shoeColor: '#DCE2EB',
    garmentType: 'hoodie',
    hairStyle: 'short_swept',
    hairColor: '#1B1E26',
    glasses: 'none',
    accessory: 'hoodie_strings',
  },
  goldWatch: {
    id: 'goldWatch',
    name: 'Gold Watch Guy',
    heightScale: 1.06,
    widthScale: 1.08,
    torsoColor: '#3A3E46',
    torsoAccent: '#E7EDF5',
    pantsColor: '#23262E',
    shoeColor: '#17181C',
    garmentType: 'blazer',
    hairStyle: 'gelled_slick',
    hairColor: '#151821',
    glasses: 'none',
    accessory: 'gold_watch',
    defaultBalance: '$14.37',
    balanceTone: 'low',
  },
  cardiganWoman: {
    id: 'cardiganWoman',
    name: 'Cardigan Woman',
    heightScale: 0.88,
    widthScale: 1.02,
    torsoColor: '#7C9478',
    torsoAccent: '#EDE6D8',
    pantsColor: '#4D4B47',
    shoeColor: '#5B4639',
    garmentType: 'cardigan',
    hairStyle: 'elder_bun_tufts',
    hairColor: '#C5C8CE',
    glasses: 'round_gold',
    accessory: 'crossbody_tote',
    defaultBalance: '$2,400,000',
    balanceTone: 'gold',
  },
  landlord: {
    id: 'landlord',
    name: 'Shady Landlord',
    heightScale: 1.02,
    widthScale: 1.16,
    torsoColor: '#6D4A3A',
    torsoAccent: '#E2D4BE',
    pantsColor: '#33312E',
    shoeColor: '#231D1A',
    garmentType: 'jacket',
    hairStyle: 'balding_comb',
    hairColor: '#483E38',
    glasses: 'none',
    accessory: 'clipboard',
    defaultBalance: '$1,105',
    balanceTone: 'neutral',
  },
  waitress: {
    id: 'waitress',
    name: 'Exhausted Waitress',
    heightScale: 0.94,
    widthScale: 0.92,
    torsoColor: '#4E7B8C',
    torsoAccent: '#EFECE4',
    pantsColor: '#262C34',
    shoeColor: '#1C1F26',
    garmentType: 'apron',
    hairStyle: 'tired_bob',
    hairColor: '#4E372D',
    glasses: 'none',
    accessory: 'order_pad',
    defaultBalance: '$38.50',
    balanceTone: 'low',
  },
  mom: {
    id: 'mom',
    name: 'Mom',
    heightScale: 0.91,
    widthScale: 1.0,
    torsoColor: '#E5D8C1',
    torsoAccent: '#C9B79B',
    pantsColor: '#4D5A6B',
    shoeColor: '#6E5A4C',
    garmentType: 'sweater',
    hairStyle: 'soft_wavy_grey',
    hairColor: '#A9AEB8',
    glasses: 'rect_low',
    accessory: 'none',
    defaultBalance: '$42.00',
    balanceTone: 'low',
  },
  maya: {
    id: 'maya',
    name: 'Maya',
    heightScale: 0.95,
    widthScale: 0.9,
    torsoColor: '#3A5B82',
    torsoAccent: '#E0A92D',
    pantsColor: '#2B303A',
    shoeColor: '#D95A4E',
    garmentType: 'denim_jacket',
    hairStyle: 'high_ponytail',
    hairColor: '#271E1B',
    glasses: 'none',
    accessory: 'none',
    defaultBalance: '$6.12',
    balanceTone: 'low',
  },
  charityFounder: {
    id: 'charityFounder',
    name: 'Charity Founder',
    heightScale: 1.07,
    widthScale: 1.05,
    torsoColor: '#1F365B',
    torsoAccent: '#F1F4F8',
    pantsColor: '#182844',
    shoeColor: '#111622',
    garmentType: 'suit',
    hairStyle: 'slick_part',
    hairColor: '#22242C',
    glasses: 'none',
    accessory: 'lapel_pin',
    defaultBalance: '$0.84',
    balanceTone: 'low',
  },
  host: {
    id: 'host',
    name: 'Studio Host',
    heightScale: 1.01,
    widthScale: 0.95,
    torsoColor: '#8B2F3F',
    torsoAccent: '#F0ECEA',
    pantsColor: '#20222A',
    shoeColor: '#16171C',
    garmentType: 'blazer',
    hairStyle: 'sharp_broadcast_bob',
    hairColor: '#1F1B1D',
    glasses: 'none',
    accessory: 'mic_handheld',
  },
  sportsDriver: {
    id: 'sportsDriver',
    name: 'Sports-Car Driver',
    heightScale: 1.03,
    widthScale: 1.0,
    torsoColor: '#C95B2B',
    torsoAccent: '#25262B',
    pantsColor: '#262B35',
    shoeColor: '#E5E6EA',
    garmentType: 'jacket',
    hairStyle: 'spiky_crown',
    hairColor: '#242022',
    glasses: 'sunglasses',
    accessory: 'car_keys',
    defaultBalance: '$62.10',
    balanceTone: 'low',
  },
  valet: {
    id: 'valet',
    name: 'Valet Attendant',
    heightScale: 0.96,
    widthScale: 0.94,
    torsoColor: '#283244',
    torsoAccent: '#B5383E',
    pantsColor: '#1D222B',
    shoeColor: '#15181F',
    garmentType: 'vest',
    hairStyle: 'cap_visored',
    hairColor: '#1D222B',
    glasses: 'none',
    accessory: 'none',
  },
  stagehand: {
    id: 'stagehand',
    name: 'Stagehand',
    heightScale: 0.98,
    widthScale: 0.98,
    torsoColor: '#2C2E36',
    torsoAccent: '#484C59',
    pantsColor: '#1D1F25',
    shoeColor: '#14161B',
    garmentType: 'tee',
    hairStyle: 'beanie',
    hairColor: '#3B4252',
    glasses: 'none',
    accessory: 'headset',
  },
  extra1: {
    id: 'extra1',
    name: 'Commuter A',
    heightScale: 0.96,
    widthScale: 0.95,
    torsoColor: '#566070',
    torsoAccent: '#454E5C',
    pantsColor: '#303642',
    shoeColor: '#232831',
    garmentType: 'jacket',
    hairStyle: 'plain_short',
    hairColor: '#20242C',
    isExtra: true,
  },
  extra2: {
    id: 'extra2',
    name: 'Commuter B',
    heightScale: 0.92,
    widthScale: 0.92,
    torsoColor: '#666E78',
    torsoAccent: '#525A63',
    pantsColor: '#363C47',
    shoeColor: '#252930',
    garmentType: 'sweater',
    hairStyle: 'tired_bob',
    hairColor: '#292C33',
    isExtra: true,
  },
  extra3: {
    id: 'extra3',
    name: 'Commuter C',
    heightScale: 1.03,
    widthScale: 1.0,
    torsoColor: '#4D5563',
    torsoAccent: '#3C4450',
    pantsColor: '#2C313A',
    shoeColor: '#1E2228',
    garmentType: 'blazer',
    hairStyle: 'beanie',
    hairColor: '#383E4A',
    isExtra: true,
  },
};
