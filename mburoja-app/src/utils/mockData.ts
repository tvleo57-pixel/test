export type Category = {
  id: string;
  title: string;
  slug: string;
  order: number;
  icon: string;
};

export type Dua = {
  id: string;
  category_id: string;
  title: string;
  arabic_text: string;
  translation: string;
  transliteration: string;
  audio_url: string;
  reference: string;
  order: number;
};

export const categories: Category[] = [
  { id: '1', title: 'Morning & Evening', slug: 'morning-evening', order: 1, icon: '🌅' },
  { id: '2', title: 'Daily Life', slug: 'daily-life', order: 2, icon: '🕊️' },
  { id: '3', title: 'Travel', slug: 'travel', order: 3, icon: '🧳' },
];

export const duas: Dua[] = [
  {
    id: 'dua-1',
    category_id: '1',
    title: 'Protection in the Morning',
    arabic_text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا',
    translation: 'O Allah, by You we enter the morning and by You we enter the evening.',
    transliteration: 'Allahumma bika asbahna wa bika amsayna.',
    audio_url: 'https://example.com/audio/dua-1.mp3',
    reference: 'Tirmidhi',
    order: 1,
  },
  {
    id: 'dua-2',
    category_id: '2',
    title: 'Before Eating',
    arabic_text: 'بِسْمِ اللَّهِ',
    translation: 'In the name of Allah.',
    transliteration: 'Bismillah.',
    audio_url: 'https://example.com/audio/dua-2.mp3',
    reference: 'Abu Dawood',
    order: 1,
  },
  {
    id: 'dua-3',
    category_id: '3',
    title: 'Travel Dua',
    arabic_text: 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا',
    translation: 'Glory to Him who has subjected this to us.',
    transliteration: 'Subhanal-ladhi sakh-khara lana hadha.',
    audio_url: 'https://example.com/audio/dua-3.mp3',
    reference: 'Muslim',
    order: 1,
  },
];
