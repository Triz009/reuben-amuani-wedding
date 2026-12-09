export type PhotoCategory = string;

export interface ProgrammeItem {
  step: number;
  title: string;
  speaker?: string;
}

export interface ProgrammeTab {
  id: 'inneih' | 'molawi';
  label: string;
  time: string;
  venue: string;
  items: ProgrammeItem[];
}

export interface PhotoOrderGroup {
  order: number;
  name: string;
  categories: PhotoCategory[];
}

export const WEDDING_INFO = {
  monogram: 'R & A',
  subtitle: 'INNEIH SAWMNA',
  kicker: 'BY THE GRACE OF GOD · INNEIH SAWMNA',
  groomFull: 'Reuben Laldinthara',
  brideFull: 'K. Lalmuanawmi',
  coupleDisplay: 'Reubena & Amuani',
  dateFormatted: '22 · 12 · 2026',
  dateLong: 'Ni 22 December, 2026 (Thawhlehni) · Dar 01:00 PM',
  ceremonyTargetIso: '2026-12-22T13:00:00+05:30',
  venueName: 'Armed Veng South Presbyterian Kohhran Centenary Hall',
  venueCity: 'Aizawl, Mizoram',
  mapsUrl:
    'https://www.google.com/maps/place/Armed+Veng+South+Presbyterian+Church/@23.7330421,92.7274505,18z/data=!3m1!4b1!4m6!3m5!1s0x374d94cee4575d:0x45a203f94ece65b0!8m2!3d23.7330421!4d92.7274505!16s%2Fg%2F11c5_7f3q_?entry=ttu',
  bestMan: 'PC Vanlalpeka',
  maidOfHonor: 'Zoremsiami Chhakchhuak',
  gratitudeHeading: 'LAWMTHU SAWINA',
  gratitudeBody:
    'Vawiina kan fate inneihna min lawmpuia, hun hlu tak senga min tawiawm tu zawng zawng te chungah lawmthu kan sawi a, in lama mo lawmna ruai kan buatsaihte min kilsak theuh turin kan sawm che u.',
  gratitudeSignature: '— H. Thanghnuna leh Lalthakimi te nupa',
  invitationPdfPath: './Reubena-Amuani-Invitation.pdf',
} as const;

export interface WeddingPartyMember {
  id: string;
  role: string;
  name: string;
  photo?: string;
}

export const WEDDING_PARTY: WeddingPartyMember[] = [
  {
    id: 'groom',
    role: 'Groom',
    name: 'Reuben Laldinthara',
    photo: './couple-hero.jpg',
  },
  {
    id: 'bride',
    role: 'Bride',
    name: 'K. Lalmuanawmi',
    photo: './couple-2.jpg',
  },
  {
    id: 'best-man',
    role: 'Best Man',
    name: 'PC Vanlalpeka',
    photo: './best-man-1.jpg',
  },
  {
    id: 'maid-of-honor',
    role: 'Maid of Honor',
    name: 'Zoremsiami Chhakchhuak',
    photo: './maid-of-honor-1.jpg',
  },
];

export const PROGRAMME_TABS: ProgrammeTab[] = [
  {
    id: 'inneih',
    label: 'Inneih Programme',
    time: 'Dar 01:00 PM',
    venue: 'Centenary Hall',
    items: [
      { step: 1, title: 'Tanna' },
      { step: 2, title: 'Bible chhiar leh tawngtai' },
      { step: 3, title: 'Inneihna' },
      { step: 4, title: 'Thuchah', speaker: 'Pro Pastor H. Lalremsiama' },
      { step: 5, title: 'Tawngtaisakna', speaker: 'Upa F. Lalruatfela, Bialtu Upa' },
      { step: 6, title: 'Malsawmna' },
    ],
  },
  {
    id: 'molawi',
    label: 'Mo Lawi & Lawm Programme',
    time: 'Dar 03:30 PM',
    venue: 'Pu H. Thanghnuna In',
    items: [
      { step: 1, title: 'Hruaitu', speaker: 'Upa F. Lalruatfela, Bialtu Upa' },
      { step: 2, title: 'Cake Zai', speaker: 'Host: Pi Laldintluangi' },
      { step: 3, title: 'Thusawi', speaker: 'Mo chhungte & Mo neitu chhungte' },
    ],
  },
];

export const PHOTO_ORDER_GROUPS: PhotoOrderGroup[] = [
  { order: 1, name: 'Inneih tirtu', categories: ['Thiante & Welfare'] },
  { order: 2, name: 'Kohhran Committee', categories: ['AVS'] },
  { order: 3, name: 'Palai -te.', categories: ['Chhungkua'] },
  { order: 4, name: 'Mo neitu nu leh pa.', categories: ['Chhungkua'] },
  { order: 5, name: 'Mo neitu chenpuite.', categories: ['Chhungkua'] },
  { order: 6, name: 'Mo neitu pianpui unaute.', categories: ['Chhungkua'] },
  { order: 7, name: 'Mo nu leh pa.', categories: ['Chhungkua'] },
  { order: 8, name: 'Mo Pi leh Pu te.', categories: ['Chhungkua'] },
  { order: 9, name: 'Mo chenpuite.', categories: ['Chhungkua'] },
  { order: 10, name: 'Mo pianpui unaute.', categories: ['Chhungkua'] },
  { order: 11, name: 'Pu Zothangpuia te chhungkua (Farkawn)', categories: ['Chhungkua'] },
  { order: 12, name: 'Pi Zawnpuii(Reubena Ni) te chhungkua (Farkawn)', categories: ['Chhungkua'] },
  { order: 13, name: 'Pi Lalchhuanmawii te chhungkua (Chaltlang)', categories: ['Chhungkua'] },
  { order: 14, name: 'Mo Pa (Pu Rka) Unaute.', categories: ['Chhungkua'] },
  { order: 15, name: 'Mo Nu(Pi Ni-i) Unaute.', categories: ['Chhungkua'] },
  { order: 16, name: 'Mo Nu(Pi Ni-i) Unaute leh an kawppuite.', categories: ['Chhungkua'] },
  { order: 17, name: 'Pu Rinliana tu leh fa te zawng zawng.', categories: ['Chhungkua'] },
  { order: 18, name: 'Pu Thasiama te chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 19, name: 'Pu Thasiama te tu leh fa te zawng zawng', categories: ['Chhungkua', 'AVS'] },
  { order: 20, name: 'Pu Thuamliana te chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 21, name: 'Pu Zachhinga tu leh fa te zawng zawng.', categories: ['Chhungkua'] },
  { order: 22, name: 'Pu Kapchhunga tu leh fa te zawng zawng.', categories: ['Chhungkua'] },
  { order: 23, name: 'Pi Lalengkimi te chhungkua (Kolasib)', categories: ['Chhungkua'] },
  { order: 24, name: 'Pi Lalramthari te chhungkua (Zuangtui)', categories: ['Chhungkua'] },
  { order: 25, name: 'Pu H. Zothansanga te chhungkua (Chhinga Veng)', categories: ['Chhungkua'] },
  { order: 26, name: 'Mo Unau(Cousin) te zawng zawng.', categories: ['Chhungkua'] },
  { order: 27, name: 'Mo Pa (Pu Rka) thiante zawng zawng.', categories: ['Thiante & Welfare'] },
  { order: 28, name: 'Pu Laltlansanga te chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 29, name: 'Pu R. Muanvela te chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 30, name: 'Pu Lalnuntluanga chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 31, name: 'Pu Ch. Lalfela te chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 32, name: 'Pu Kapthanga Parte te chhungkua (AVS)', categories: ['Chhungkua', 'AVS'] },
  { order: 33, name: 'Man eitu te zawng zawng.', categories: ['Chhungkua'] },
  { order: 34, name: 'Pu Lenghmunga thlahte.', categories: ['Chhungkua'] },
  { order: 35, name: 'Pu R. Thankhuma tu leh fa te zawng zawng', categories: ['Chhungkua'] },
  { order: 36, name: 'Mo neitu Unaua(Cousin) te zawng zawng.', categories: ['Chhungkua'] },
  { order: 37, name: 'Mo neitu thiante zawng zawng.', categories: ['Thiante & Welfare'] },
  { order: 38, name: 'Mo thiante zawng zawng.', categories: ['Thiante & Welfare'] },
  { order: 39, name: 'Mo neitu Nu (Pi Tha-i) thiante zawng zawng.', categories: ['Thiante & Welfare'] },
  { order: 40, name: 'Mo neitu Pa (Pu Hnuna) thiante zawng zawng.', categories: ['Thiante & Welfare'] },
  { order: 41, name: 'Man eitute zawng zawng.', categories: ['Chhungkua'] },
  { order: 42, name: 'Mo Nu (Pi Ni-i) thiante zawng zawng.', categories: ['Thiante & Welfare'] },
  { order: 43, name: 'Mo neitu Greenland-a a kalpui thin te.', categories: ['Thiante & Welfare'] },
  { order: 44, name: 'Vengsang Welfare.', categories: ['Thiante & Welfare'] },
  { order: 45, name: 'KTP Member te', categories: ['AVS', 'Thiante & Welfare'] },
  { order: 46, name: 'Mo neitu PUC-a kalpui thin te.', categories: ['Thiante & Welfare'] },
  { order: 47, name: 'Mo neitu LKS-a kalpui te', categories: ['Thiante & Welfare'] },
  { order: 48, name: 'Mo neitu chhungte zawng zawng.', categories: ['Chhungkua'] },
  { order: 49, name: 'Khual khua atanga lokal te (Amuani tawiawmtu)', categories: ['Chhungkua', 'Thiante & Welfare'] },
  { order: 50, name: 'Kolasib atanga lokal te', categories: ['Chhungkua', 'Thiante & Welfare'] },
];
