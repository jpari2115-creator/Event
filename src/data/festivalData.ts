export type EventCategory = 'dance' | 'music' | 'theatre' | 'arts' | 'fashion' | 'photography';

export type EntryBadge = 'Solo' | 'Team' | 'Band';

export interface FestivalEvent {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: EventCategory;
  badge: EntryBadge;
  dateShort: string;
  dateFull: string;
  venue: string;
  format: string;
  defaultEntryType: 'individual' | 'team';
  image: string;
  heroImage?: string;
  imagePosition?: 'top' | 'center';
  about: string;
  rules: string[];
  featuredSubtitle?: string;
  featuredOrder?: number;
}

export interface CategoryTile {
  id: EventCategory;
  label: string;
  eventCount: number;
  image: string;
  imagePosition?: 'top' | 'center';
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  eventId?: string;
}

export interface ScheduleDay {
  id: '21' | '22' | '23';
  dateLabel: string;
  dayShort: string;
  items: ScheduleItem[];
}

export interface RegistrationRecord {
  id: string;
  eventId: string;
  eventTitle: string;
  dateLabel: string;
  venue: string;
  image: string;
  imagePosition?: 'top' | 'center';
  entryType: 'individual' | 'team';
  participantName: string;
  college: string;
  email: string;
  phone: string;
  teamCount?: number;
  teamMembers?: string;
  participationId: string;
  status?: 'confirmed' | 'cancelled';
  createdAt: string;
}

export interface UserProfile {
  name: string;
  college: string;
  course: string;
  email: string;
  phone: string;
  passId: string;
  avatarUrl?: string;
}

export interface FestivalAnnouncement {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface AudioUpload {
  fileName: string;
  fileSizeLabel: string;
  uploadedAt: string;
}

export const IMAGES = {
  splashStage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCobPhgFApyhLQtsLQqyXJXiRpDW-hvoTkW03N2dCT85-6mHtOValBZO3hZ26AMKUSaE_1FdoeAolXVKwojnD_dnwG8MxHg1dqZPHRyrLsXHWdlhANYVRBCbBi59G9ntT4JsGTdLIjON9eF_ynsWjzFXMsQ6Onb6xvq7aFSLV0KFIDEA6jFVBGmWR5Fy94U3fF-W2eo6YSclblaJQaVm9HwLRurcxgShBOH9N4fIMH3-9_MiCCH',
  heroDancer:
    'https://lh3.googleusercontent.com/aida/ALJJyrCsVEqMIScGtAff9D32HeD578Og372-YYyIM96Dkle5ewj7Vji5z8fpuISGh1DISLQxYVCIkNKsU5wqgdY6BmzO9BZ-DvfyW7IWUoP7vOtGWhEknclfghNAyYkkAvfBGatbhww7fMuAp2TOHZhYVC6khxLur7pAvKlOFvgd9xr_HufjFiUmPC5IVE2GoCWlmAShdCqW5jYYzSC1wV8vu4EzvRR38-gSQ3qdYgqIHQYK-UVoDmM',
  catDance:
    'https://lh3.googleusercontent.com/aida/ALJJyrD7MhXYN9URD-1y8y03NwiyTGKmlpaAZnECMx1qErbNKcrKrZPHmkIfz_E5yGu5rQiOdAryvZq75lQWDu__S5bI8sT1nJ7Ku8LXT16ibPbZSJzhD2u7mR1ly2oJXRZ3ih9CnbW1ppHHpO7nVofeicJpRayYEa4GfHOlSfTdRYBS5arlD3Z_3S9WThoqLlK7WDxjIr-smqliEg254fbc7AtIDi2fu5yvW8rzQi7xgjNEqBMg',
  catMusic:
    'https://lh3.googleusercontent.com/aida/ALJJyrAeUnSWYNpbqAjjPsSnTx-vJqI8pi7xvaPXLHNQ_SOq29sNsDbczQldcZqesZjXinNSlefLwqw_JQ5U_doCgHNymP3sPkG3nrT42t5VzMjftkfMBCJD2g5xP7B74HfHfOsoQiWhF2iK1C98Zc4goxVDcfnPcwahTki1RYi-_R2mZNX9DDDcgTT6BtbHHdipJDj9JCaAqKtdZGb1XOOv-mCPkJFX0G5udI7TSwC-SKnfQ8yR',
  catTheatre:
    'https://lh3.googleusercontent.com/aida/ALJJyrB5EahAx3x3Sd1DD5URxjviQMo8P7IzYpTMQgZtfhRj46-0oYAcRNYrp6iIDcDGsLmUUmuLQCmhSJgaRQ2ONoFNagwvY50_9xBvxiUU-5dy9OZmFrg8kaWQcb4WTIZ0-RNBacszRgDolKM3BDvP-6IY_qx9T_LTYW7p9ISye8qNtEdF8DQNsO-CO-d8AKlq8Q2WHWem1-obuSH2k9fOsU-OYl1_IaRJAlyC-cdw1Xbc7viw3Q',
  catFineArts:
    'https://lh3.googleusercontent.com/aida/ALJJyrAPApl24NQJ7tGsoCVva00-MqA_EsKi_frySB4TBvZSL0pccbSYPHmt7epTxdAPk-Wqv_7goccTgkNO2AYdNLNGX2EKQvxqNSzY8ENA4XlMqMpQY6Sb9jVkcryttx0iR8MjpN9p1z9E92zups-FfgfkEmJJjHuPt8VahZUzbopNcVZ1HmHgZfKIJnqyKOigl33rHM_uWd2PJcUrksCXS7L11esHgYNRHTDy0XYHxXCTw4zgEGaJ-w',
  catFashion:
    'https://lh3.googleusercontent.com/aida/ALJJyrCRYaS6jK6U1-DHZ5UtawA-PTkUbmVQ7yAmsZyUGw1DhSvOV-gH91ioLhGATrLNo_Tdc7EuoHvGEOpQVv0BxDun2fk1qlWe8X_43Ftar2w60P5vD6ZdDeAlzdQ1qJSoGvTx1NM4ejgv-wLrOytSIqHSDT489aKVfvJlgII4EYG_CByuVlIUj4IJWv8kRj-fR6u3Cr6AHZQLufcqglSyaGSZ_UdR2C54OzzrBMMWFV8VcCMhRyg',
  catPhotography:
    'https://lh3.googleusercontent.com/aida/ALJJyrDlQ6tbIfX377OUAsVqJ9W_gclt7AGObKPhpdoTdPFchZZXjPzLiiJ2wndqkMfhXKR2zzMMG02TzCAK6Vxt7fRcZSMQ8KES3IbgKIfbrs5Gxm_EvFWJxZYW3VNX3OUFmWVUWMVvpL47kLmGZaxNDmn1MflBw_CfLbsVQr8PAvgkRFWt855EyxypEop7OaE9rZA27FUdth4Np2P3c8yudkHwnxaf2EycoD98ctvgT17ynEdAREeEsRrW',
  eventVocals:
    'https://lh3.googleusercontent.com/aida/ALJJyrCabXcHQFgZDOJ476Inml4hFAxMOH6qlXHfiMAMq3mePTWYuyF7FltHtbtvvDkg_ewRMcJJ0mELCshoUF6DEv2-6dxfc-miLMRUuGzTD86QPAlwh0NH35ED1F3VbNYc_g9l4q42IjJ74Kmdxg5VNyp75ikeUCpHkKbdwAqLlIUlS7yzPJJ2eQaLWwy19XeAZ6TqFPoBhhddBpHSSCpb_t3cABTjTtWY-KxmpKN0bvZdq57vxAXi',
  eventNukkad:
    'https://lh3.googleusercontent.com/aida/ALJJyrAhWB0_5oRVuiSV6kwLiCIa9XwqEglax7Ros4Vl4huh9OKt5DPjOzG7nOQnYv0wtPEWIDthH6iQQNbQARvJpqJ4n1Vz074iSuH9evLYo2KzNMgqfmao_wOBKa9LDJqy6kbqpyUvk4di6rXufISGb6elPYBuBR8r03WoLG_NHLX2yAc6zUN8KJ47zWsgk-fNSFYFhzgG7TT0m_q48mNz1uXUWbioxm9FEzU7bNJv9ZvOqmaUsoQBKTeUOVN0lQ',
  eventLiveArt:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2snVUTR636EYeXQQUKRM_KStp0MHAB6Jgp_ou5f6Il4KNPxbCd8JL1hK7ZTRreLgFR9OmDOMwi0CFR_TFcJ0vaUpc1tFR-ViHddc9mH4hJW6LAtS6eMtUk57_CKRWPOFyUkcjtnthGYOvLy86bbE9OyeP3OsZAKyIzK56loCsSnS_4rROp7jS_VemPyLlb21YaF3Av28m2Pm54eAWw2BL6PC72AzPuTGowFwtvbveI0dv_TrZViDR',
  eventGroupDance:
    'https://lh3.googleusercontent.com/aida/ALJJyrDd3-sEygSHV5mtl6SKQNZKqQNcJKf_bzphiD52GJ54UzmiZtJotCGpl576toTDo57qO7_rEXhx6Ydrsf8oSFJDhHH7zVqlN-RCjqr7-skt7IYRTzsqPpl_jtHA3cvCn4sfQLwFOveby_jTlVLDAR865Ijer7yoSaWIdEJ32h774e5xOaxU4eLAycxTD-3gIReQjLb--Xc-FdDPL6R2upUyzh3ai-S8Pbc8qOBXMacXIygQutiF0KrExaNO',
  eventAcousticBand:
    'https://lh3.googleusercontent.com/aida/ALJJyrDEOLZGPH-2Aa4tpTlupLW98qpu3u2WWK9TZXVD-KWL3lusE4xptXOqcXv_8DX4HHgZh5-uKEcRKzMwyV182E_YddFoc39HoIsWx4OY_86NJPLHH_K3Yq7y1jCO4BI7Iit5sAciHOO5iMl9M0r4E2KsU0qHbfDpvJxszj5zT5_WX1DAM9792fbTFRlbC-cC0mmK_EgYbuea4MqOtyMfly7OPJCha23MKwvLV6a3ZLX-OqBvEsfWScXRoiWe8w0',
};

export const CATEGORIES: CategoryTile[] = [
  { id: 'dance', label: 'Dance', eventCount: 4, image: IMAGES.catDance },
  { id: 'music', label: 'Music', eventCount: 5, image: IMAGES.catMusic },
  { id: 'theatre', label: 'Theatre', eventCount: 3, image: IMAGES.catTheatre },
  { id: 'arts', label: 'Fine Arts', eventCount: 4, image: IMAGES.catFineArts },
  { id: 'fashion', label: 'Fashion', eventCount: 2, image: IMAGES.catFashion, imagePosition: 'top' },
  { id: 'photography', label: 'Photography', eventCount: 3, image: IMAGES.catPhotography },
];

export const EVENTS: Record<string, FestivalEvent> = {
  singing: {
    id: 'singing',
    title: 'Singing Competition',
    shortTitle: 'Singing',
    featuredSubtitle: 'Solo · Duet · Band',
    featuredOrder: 1,
    subtitle: 'Solo | Duet | Band',
    category: 'music',
    badge: 'Solo',
    dateShort: '23 Mar · 11:00 AM · Main Stage',
    dateFull: '23rd March, 2025 · 11:00 AM',
    venue: 'Main Stage',
    format: 'Solo / Duet / Band',
    defaultEntryType: 'individual',
    image: IMAGES.eventVocals,
    imagePosition: 'top',
    about:
      'Celebrate vocal artistry across Hindustani classical, semi-classical, indie, and western acoustic genres on the Prawaah Main Stage.',
    rules: [
      'Maximum 1 accompanist allowed for solo vocalists.',
      'Time limit: 4 minutes for solo, 6 minutes for duet/band.',
      'Pre-recorded vocal backing tracks are not permitted.',
    ],
  },
  dance: {
    id: 'dance',
    title: 'Dance Competition',
    shortTitle: 'Dance',
    featuredSubtitle: 'Classical · Folk · Western',
    featuredOrder: 2,
    subtitle: 'Classical | Folk | Western',
    category: 'dance',
    badge: 'Solo',
    dateShort: '22 Mar · 2:00 PM · Main Auditorium',
    dateFull: '22nd March, 2025 · 2:00 PM',
    venue: 'Main Auditorium',
    format: 'Solo / Group',
    defaultEntryType: 'individual',
    image: IMAGES.catDance,
    heroImage: IMAGES.heroDancer,
    imagePosition: 'top',
    about:
      'Showcase your rhythm, grace and creativity in our flagship Dance Competition at Miranda House. Open to soloists and college troupes across classical, folk, and western styles.',
    rules: [
      'Carry a valid college ID card at the reporting desk 45 minutes prior.',
      'Time limit: 4 mins for solo and 8 mins for group choreography.',
      'Upload backing audio tracks in MP3 format via My Events before 18th March.',
    ],
  },
  'nukkad-natak': {
    id: 'nukkad-natak',
    title: 'Awaaz · Nukkad Natak',
    shortTitle: 'Theatre & Nukkad',
    featuredSubtitle: 'Street Play · Mono-Act · Stage',
    featuredOrder: 3,
    subtitle: 'Street Play | Social Theatre',
    category: 'theatre',
    badge: 'Team',
    dateShort: '21 Mar · 3:00 PM · NCWEB Amphitheatre',
    dateFull: '21st March, 2025 · 3:00 PM',
    venue: 'NCWEB Amphitheatre',
    format: 'Team (8–20 members)',
    defaultEntryType: 'team',
    image: IMAGES.eventNukkad,
    about:
      'Bold, expressive street theatre tackling contemporary social themes with live dholak, vocals, and ensemble choreography.',
    rules: [
      'No microphones or pre-recorded audio allowed.',
      'Performance duration: 15 to 20 minutes.',
      'Teams must clear the amphitheatre circle immediately after their slot.',
    ],
  },
  'live-art': {
    id: 'live-art',
    title: 'Canvas & Ink · Live Art',
    shortTitle: 'Fine Arts',
    featuredSubtitle: 'Canvas · Sketching · Rangoli',
    featuredOrder: 4,
    subtitle: 'Painting | Sketching | Mixed Media',
    category: 'arts',
    badge: 'Solo',
    dateShort: '21 Mar · 11:00 AM · Front Lawns',
    dateFull: '21st March, 2025 · 11:00 AM',
    venue: 'Front Lawns',
    format: 'Solo',
    defaultEntryType: 'individual',
    image: IMAGES.eventLiveArt,
    about:
      'Create an original artwork live on the Miranda House Front Lawns inspired by the festival theme unveiled on the spot.',
    rules: [
      'A3 sheets and basic easels will be provided at the venue.',
      'Participants must bring their own brushes, paints, and inks.',
      'Duration: 2 hours 30 minutes.',
    ],
  },
  fashion: {
    id: 'fashion',
    title: 'Vastra · Couture Walk',
    shortTitle: 'Fashion Walk',
    featuredSubtitle: 'Couture · Ethnic · Fusion',
    featuredOrder: 5,
    subtitle: 'Couture | Ethnic | Fusion',
    category: 'fashion',
    badge: 'Team',
    dateShort: '23 Mar · 6:00 PM · Main Stage',
    dateFull: '23rd March, 2025 · 6:00 PM',
    venue: 'Main Stage',
    format: 'Team (8–14 models)',
    defaultEntryType: 'team',
    image: IMAGES.catFashion,
    imagePosition: 'top',
    about:
      "Prawaah's signature evening runway showcasing student-designed sustainable, heritage, and avant-garde collections.",
    rules: [
      'Submit theme brief and soundtrack 48 hours before the show.',
      '8 to 14 models per team; 10 minutes maximum stage time.',
      'Props must be handheld and safe for stage lighting.',
    ],
  },
  photography: {
    id: 'photography',
    title: 'Shutter Story · Photo Essay',
    shortTitle: 'Photography',
    featuredSubtitle: 'On-Spot · Photo Essay',
    featuredOrder: 6,
    subtitle: 'On-Spot | Documentary | Street',
    category: 'photography',
    badge: 'Solo',
    dateShort: '21–23 Mar · Campus Wide',
    dateFull: '21st–23rd March · Campus Wide',
    venue: 'Campus Wide',
    format: 'Solo',
    defaultEntryType: 'individual',
    image: IMAGES.catPhotography,
    about:
      'Capture the energy, backstage moments, and cultural spirit of Prawaah 2025 in a curated 5-photo visual story.',
    rules: [
      'DSLR, mirrorless, or smartphone cameras are permitted.',
      'Only basic color correction allowed; no AI edits or composites.',
      'Submit 5 RAW/JPEG frames by 23rd March, 4:00 PM.',
    ],
  },
  'group-dance': {
    id: 'group-dance',
    title: 'Footloose · Group Dance',
    shortTitle: 'Footloose · Group Dance',
    subtitle: 'Western | Street | Contemporary',
    category: 'dance',
    badge: 'Team',
    dateShort: '22 Mar · 4:30 PM · Main Stage',
    dateFull: '22nd March, 2025 · 4:30 PM',
    venue: 'Main Stage',
    format: 'Team (6–16 members)',
    defaultEntryType: 'team',
    image: IMAGES.eventGroupDance,
    about:
      'High-energy synchronized group choreography bringing together college dance societies from across Delhi University and NCWEB.',
    rules: [
      'Team size must be between 6 and 16 performers on stage.',
      'Props are allowed; fire, water, or sharp objects are strictly prohibited.',
      'Total stage time including setup is 9 minutes.',
    ],
  },
  vocals: {
    id: 'vocals',
    title: 'Raga & Echoes · Vocals',
    shortTitle: 'Raga & Echoes · Vocals',
    subtitle: 'Classical | Semi-Classical | Indie',
    category: 'music',
    badge: 'Solo',
    dateShort: '23 Mar · 11:00 AM · Main Stage',
    dateFull: '23rd March, 2025 · 11:00 AM',
    venue: 'Main Stage',
    format: 'Solo',
    defaultEntryType: 'individual',
    image: IMAGES.eventVocals,
    imagePosition: 'top',
    about:
      'An intimate vocal showcase celebrating classical ragas, ghazals, and soulful contemporary compositions.',
    rules: [
      'Time limit is 4 minutes including soundcheck.',
      'Live tanpura or single acoustic accompaniment permitted.',
      'Carry valid Miranda House / DU / NCWEB student ID.',
    ],
  },
  'acoustic-band': {
    id: 'acoustic-band',
    title: 'Resonance · Acoustic Band',
    shortTitle: 'Resonance · Acoustic Band',
    subtitle: 'Acoustic | Indie | Fusion',
    category: 'music',
    badge: 'Band',
    dateShort: '22 Mar · 5:00 PM · Main Auditorium',
    dateFull: '22nd March, 2025 · 5:00 PM',
    venue: 'Main Auditorium',
    format: 'Band (3–7 members)',
    defaultEntryType: 'team',
    image: IMAGES.eventAcousticBand,
    about:
      'Unplugged college bands compete with original compositions and acoustic arrangements in the Main Auditorium.',
    rules: [
      '3 to 7 members per band; drum kit and amps provided on stage.',
      '10 minutes total including line-check and performance.',
      'Original compositions earn bonus points from the jury.',
    ],
  },
};

export const FEATURED_EVENTS: FestivalEvent[] = Object.values(EVENTS)
  .filter((e) => e.featuredOrder !== undefined)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

export const EXPLORE_EVENTS: FestivalEvent[] = [
  EVENTS['dance'],
  EVENTS['group-dance'],
  EVENTS['vocals'],
  EVENTS['acoustic-band'],
  EVENTS['nukkad-natak'],
  EVENTS['live-art'],
  EVENTS['fashion'],
  EVENTS['photography'],
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: '21',
    dateLabel: '21 Mar',
    dayShort: 'Fri',
    items: [
      {
        id: 'd21-1',
        time: '11:00 AM',
        title: 'Fine Arts & Rangoli',
        subtitle: 'Front Lawns · On-the-spot Sketching',
        eventId: 'live-art',
      },
      {
        id: 'd21-2',
        time: '3:00 PM',
        title: 'Street Play Preliminaries',
        subtitle: 'NCWEB Amphitheatre · Nukkad Natak',
        eventId: 'nukkad-natak',
      },
    ],
  },
  {
    id: '22',
    dateLabel: '22 Mar',
    dayShort: 'Sat',
    items: [
      {
        id: 'd22-1',
        time: '10:00 AM',
        title: 'Inauguration Ceremony',
        subtitle: 'Main Stage · Lamp Lighting & Prawaah Welcome',
      },
      {
        id: 'd22-2',
        time: '2:00 PM',
        title: 'Dance Competition',
        subtitle: 'Main Auditorium · Classical, Folk & Western',
        eventId: 'dance',
      },
      {
        id: 'd22-3',
        time: '5:00 PM',
        title: 'Music Competitions',
        subtitle: 'Main Auditorium · Indian & Western Vocals',
        eventId: 'acoustic-band',
      },
    ],
  },
  {
    id: '23',
    dateLabel: '23 Mar',
    dayShort: 'Sun',
    items: [
      {
        id: 'd23-1',
        time: '11:00 AM',
        title: 'Singing Finals',
        subtitle: 'Main Stage · Solo & Acoustic Bands',
        eventId: 'singing',
      },
      {
        id: 'd23-2',
        time: '6:00 PM',
        title: 'Fashion Walk & Valedictory',
        subtitle: 'Main Stage · Couture & Prize Distribution',
        eventId: 'fashion',
      },
    ],
  },
];

export const INITIAL_REGISTRATIONS: RegistrationRecord[] = [
  {
    id: 'reg-dance',
    eventId: 'dance',
    eventTitle: 'Dance Competition',
    dateLabel: '22nd March, 2025 · 2:00 PM',
    venue: 'Main Auditorium',
    image: IMAGES.catDance,
    entryType: 'individual',
    participantName: 'Aanya Sharma',
    college: 'Miranda House, University of Delhi',
    email: 'aanya.sharma@gmail.com',
    phone: '+91 98765 43210',
    participationId: 'MH2025-0427',
    createdAt: '2025-03-08T10:15:00.000Z',
  },
  {
    id: 'reg-singing',
    eventId: 'singing',
    eventTitle: 'Singing Competition',
    dateLabel: '23rd March, 2025 · 11:00 AM',
    venue: 'Main Stage',
    image: IMAGES.eventVocals,
    imagePosition: 'top',
    entryType: 'individual',
    participantName: 'Aanya Sharma',
    college: 'Miranda House, University of Delhi',
    email: 'aanya.sharma@gmail.com',
    phone: '+91 98765 43210',
    participationId: 'MH2025-0427',
    createdAt: '2025-03-09T12:30:00.000Z',
  },
  {
    id: 'reg-nukkad',
    eventId: 'nukkad-natak',
    eventTitle: 'Awaaz · Nukkad Natak',
    dateLabel: '21st March, 2025 · 3:00 PM',
    venue: 'Amphitheatre',
    image: IMAGES.eventNukkad,
    entryType: 'team',
    participantName: 'Aanya Sharma',
    college: 'Miranda House, University of Delhi',
    email: 'aanya.sharma@gmail.com',
    phone: '+91 98765 43210',
    teamCount: 12,
    teamMembers: 'Aanya Sharma (Lead), Riya Verma, Kabir Mehta, Zara Khan',
    participationId: 'MH2025-0427',
    createdAt: '2025-03-10T09:00:00.000Z',
  },
];

export const INITIAL_ANNOUNCEMENTS: FestivalAnnouncement[] = [
  {
    id: 'ann-1',
    title: 'Audio Track Submission Open',
    message: 'Classical Solo Dance participants must upload MP3 backing tracks via My Events before 18th March.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'ann-2',
    title: 'Reporting Desk Updated',
    message: 'All Main Auditorium competitions will check in at Green Room B, 45 minutes prior to slot time.',
    time: '5h ago',
    read: false,
  },
  {
    id: 'ann-3',
    title: 'Welcome to Prawaah 2025',
    message: 'Miranda House × NCWEB festival schedule for 21–23 March is now live.',
    time: '1d ago',
    read: true,
  },
];

export const INITIAL_PROFILE: UserProfile = {
  name: 'Aanya Sharma',
  college: 'Miranda House',
  course: 'B.A. (Hons) English',
  email: 'aanya.sharma@gmail.com',
  phone: '+91 98765 43210',
  passId: 'MH2025-0427',
};

export const WELCOME_SLIDES = [
  {
    title: 'Experience. Perform. Celebrate.',
    caption: 'Three days of classical, contemporary, and street artistry at Miranda House.',
    activePanel: 0,
  },
  {
    title: 'Find Your Stage.',
    caption: 'Compete across Dance, Music, Theatre, Fine Arts, Fashion, and Photography.',
    activePanel: 1,
  },
  {
    title: 'Solo or With Your Troupe.',
    caption: 'Register individually or enroll your entire college society in seconds.',
    activePanel: 2,
  },
  {
    title: 'One Digital Entry Pass.',
    caption: 'Track reporting slots, upload backing tracks, and check in seamlessly.',
    activePanel: 3,
  },
];
