export interface WeddingEventConfig {
  id: 'thirumanam' | 'varaverpu';
  tamilTitle: string;
  title: string;
  subtitle: string;
  dateDisplay: string;
  dayDisplay: string;
  timeDisplay: string;
  venueLines: string[];
  fullAddress: string;
  googleMapsUrl: string;
  /** ISO-8601 timestamp with +05:30 offset for calendar export */
  startIso: string;
  endIso: string;
  calendarDescription: string;
  themeVariant: 'maroon' | 'green';
}

export interface RitualHighlight {
  id: string;
  tamilTitle: string;
  title: string;
  description: string;
  icon: 'kappu' | 'thaali' | 'saptapadi';
}

export interface WeddingConfig {
  couple: {
    bride: string;
    groom: string;
    ampersand: string;
    tamilTitle: string;
    transliterationTitle: string;
    englishTitle: string;
    blessingsLine: string;
    heroLeadLine: string;
    weddingDateDisplay: string;
    weddingDayDisplay: string;
    heroBackgroundImage: string;
  };
  intro: {
    tamilWelcome: string;
    englishSubtitle: string;
    openButtonLabel: string;
    skipButtonLabel: string;
  };
  sacredUnion: {
    tamilHeading: string;
    heading: string;
    subtitle: string;
    joinedBadgeTamil: string;
    joinedBadgeEnglish: string;
    imageUrl: string;
    imageAlt: string;
  };
  countdown: {
    targetStartIso: string;
    targetEndIso: string;
    preWeddingHeading: string;
    tamilPreWeddingHeading: string;
    liveCeremonyMessage: string;
    postWeddingMessage: string;
  };
  invitation: {
    tamilHeading: string;
    englishHeading: string;
    greeting: string;
    paragraphs: string[];
  };
  rituals: RitualHighlight[];
  events: WeddingEventConfig[];
  audio: {
    youtubeVideoId: string;
    youtubeUrl: string;
    fallbackSrc: string;
    trackTitle: string;
    defaultVolume: number;
  };
  footer: {
    tamilBlessing: string;
    transliterationBlessing: string;
    closingMessage: string;
    secondaryMessage: string;
    copyrightOwner: string;
    copyrightEmail: string;
    copyrightPhone: string;
  };
  share: {
    title: string;
    text: string;
  };
}

export const WEDDING_CONFIG: WeddingConfig = {
  couple: {
    bride: 'Manjupriya',
    groom: 'Jayaprakassh',
    ampersand: '&',
    tamilTitle: 'திருமண அழைப்பிதழ்',
    transliterationTitle: 'Thirumana Azhaippithazh',
    englishTitle: 'Wedding Invitation',
    blessingsLine: 'With the blessings of God and our elders',
    heroLeadLine: 'With joyful hearts, we invite you to celebrate the wedding of',
    weddingDateDisplay: '20 January 2027',
    weddingDayDisplay: 'Wednesday',
    heroBackgroundImage: 'images/vadapalani-temple.jpg',
  },
  intro: {
    tamilWelcome: 'அன்புடன் வரவேற்கிறோம்',
    englishSubtitle: 'A Royal Tamil Wedding Celebration',
    openButtonLabel: 'Open Wedding Invitation',
    skipButtonLabel: 'Skip Intro',
  },
  sacredUnion: {
    tamilHeading: 'இரு மனமும் இணையும் நன்னாள்',
    heading: 'Sacred Union of Two Hearts',
    subtitle: 'Scroll gently below to watch two hands join together in lifelong love and blessing',
    joinedBadgeTamil: 'இரு கரமும் இணைந்து ஒரே இல்லறமாக',
    joinedBadgeEnglish: 'Two Hands Joined Forever',
    imageUrl: 'images/sacred-hands.jpg',
    imageAlt: 'Bride and groom hands joining together with ceremonial flowers and sacred thread',
  },
  countdown: {
    targetStartIso: '2027-01-20T09:00:00+05:30',
    targetEndIso: '2027-01-20T10:30:00+05:30',
    tamilPreWeddingHeading: 'மங்கல முகூர்த்தத்திற்கு',
    preWeddingHeading: 'Counting Down to the Muhurtham',
    liveCeremonyMessage: 'The wedding ceremony is happening now — Mangalam Bhavatu!',
    postWeddingMessage: 'Thank you for your love and blessings!',
  },
  invitation: {
    tamilHeading: 'மங்கல நிகழ்விற்கு அன்புடன் அழைக்கிறோம்',
    englishHeading: 'Our Humble Invitation',
    greeting: 'Vanakkam!',
    paragraphs: [
      'With the grace of the Almighty, we warmly invite you and your family to celebrate the wedding of Jayaprakassh and Manjupriya.',
      'Please join us, bless the couple and share our happiness on this special occasion.',
    ],
  },
  rituals: [
    {
      id: 'kappu',
      tamilTitle: 'மங்கல ஆரம்பம்',
      title: 'Kappu & Prayers',
      description: 'Invoking divine grace and ancestral blessings to sanctify the wedding morning.',
      icon: 'kappu',
    },
    {
      id: 'thaali',
      tamilTitle: 'மாங்கல்ய தாரணம்',
      title: 'Mangalya Dharanam',
      description: 'Tying the sacred Thaali amidst Mangala Isai melodies and showered floral blessings.',
      icon: 'thaali',
    },
    {
      id: 'saptapadi',
      tamilTitle: 'சப்தபதி & விருந்து',
      title: 'Saptapadi & Feast',
      description: 'Seven sacred vows around the holy flame, followed by a traditional banana-leaf feast.',
      icon: 'saptapadi',
    },
  ],
  events: [
    {
      id: 'thirumanam',
      tamilTitle: 'திருமணம்',
      title: 'Thirumanam',
      subtitle: 'The Wedding Ceremony',
      dateDisplay: '20 January 2027',
      dayDisplay: 'Wednesday',
      timeDisplay: '9:00 AM to 10:30 AM',
      venueLines: ['Arulmigu Vadapalani Andavar Thirukovil Community Hall'],
      fullAddress: 'Arulmigu Vadapalani Andavar Thirukovil Community Hall, Chennai',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Arulmigu%20Vadapalani%20Andavar%20Thirukovil%20Community%20Hall%2C%20Chennai',
      startIso: '2027-01-20T09:00:00+05:30',
      endIso: '2027-01-20T10:30:00+05:30',
      calendarDescription:
        'Thirumanam — The Wedding Ceremony of Jayaprakassh & Manjupriya at Arulmigu Vadapalani Andavar Thirukovil Community Hall.',
      themeVariant: 'maroon',
    },
    {
      id: 'varaverpu',
      tamilTitle: 'வரவேற்பு',
      title: 'Varaverpu',
      subtitle: 'The Wedding Reception',
      dateDisplay: '21 January 2027',
      dayDisplay: 'Thursday',
      timeDisplay: '6:00 PM onwards',
      venueLines: ['Lakshmi Mahal, Purasawakam,', 'Chennai - 600007'],
      fullAddress: 'Lakshmi Mahal, Purasawakam, Chennai - 600007',
      googleMapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Lakshmi%20Mahal%2C%20Purasawakam%2C%20Chennai%20600007',
      startIso: '2027-01-21T18:00:00+05:30',
      endIso: '2027-01-21T22:00:00+05:30',
      calendarDescription:
        'Varaverpu — The Wedding Reception of Jayaprakassh & Manjupriya at Lakshmi Mahal, Purasawakam, Chennai - 600007.',
      themeVariant: 'green',
    },
  ],
  audio: {
    youtubeVideoId: 'FHatUps0Tck',
    youtubeUrl: 'https://youtu.be/FHatUps0Tck?si=Aj9dKA1WUqNX_GQl',
    fallbackSrc: 'audio/mangala-isai.wav',
    trackTitle: 'Wedding Song — Mangala Isai',
    defaultVolume: 0.65,
  },
  footer: {
    tamilBlessing: 'நன்றி! வருக! வாழ்த்துக!',
    transliterationBlessing: 'Nandri! Vanga! Vazhthunga!',
    closingMessage: 'We look forward to celebrating this beautiful occasion with you.',
    secondaryMessage: 'Your presence and blessings will make our celebration complete.',
    copyrightOwner: 'M. Manikandan MCA',
    copyrightEmail: 'mmanikandanmca2023@gmail.com',
    copyrightPhone: '6385501361',
  },
  share: {
    title: 'Jayaprakassh & Manjupriya — Wedding Invitation',
    text: 'Vanakkam! You are warmly invited to the wedding of Jayaprakassh & Manjupriya on Wednesday, 20 January 2027 (Thirumanam: 9:00 AM - 10:30 AM, Varaverpu: 21 Jan 2027, 6:00 PM onwards).',
  },
};
