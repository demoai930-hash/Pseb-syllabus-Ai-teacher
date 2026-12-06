import { PsebChapter, PsebClassConfig, PsebSubject, StreamId } from '../types/pseb';

export const ACADEMIC_SESSIONS = ['2026-27 (Latest PSEB)', '2025-26'];

export const PSEB_CLASSES: PsebClassConfig[] = [
  { level: 1, stage: 'primary', streams: ['general'] },
  { level: 2, stage: 'primary', streams: ['general'] },
  { level: 3, stage: 'primary', streams: ['general'] },
  { level: 4, stage: 'primary', streams: ['general'] },
  { level: 5, stage: 'primary', streams: ['general'] },
  { level: 6, stage: 'middle', streams: ['general'] },
  { level: 7, stage: 'middle', streams: ['general'] },
  { level: 8, stage: 'middle', streams: ['general'] },
  { level: 9, stage: 'secondary', streams: ['general'] },
  { level: 10, stage: 'secondary', streams: ['general'] },
  {
    level: 11,
    stage: 'senior_secondary',
    streams: ['science_non_med', 'science_med', 'commerce', 'arts'],
  },
  {
    level: 12,
    stage: 'senior_secondary',
    streams: ['science_non_med', 'science_med', 'commerce', 'arts'],
  },
];

function makeChapters(
  list: Array<{ en: string; pa: string; hi: string; ex?: string[] }>
): PsebChapter[] {
  return list.map((item, idx) => ({
    id: `ch-${idx + 1}`,
    number: idx + 1,
    title: { en: item.en, pa: item.pa, hi: item.hi },
    exercises: item.ex ?? ['Exercise 1 (Textbook Practice)', 'Additional Review Questions'],
  }));
}

const SUBJECT_CATALOG: Record<string, PsebSubject> = {
  // Primary (1-5)
  primary_punjabi: {
    id: 'primary_punjabi',
    name: { en: 'Punjabi (First Language)', pa: 'ਪੰਜਾਬੀ (ਪਹਿਲੀ ਭਾਸ਼ਾ)', hi: 'पंजाबी (प्रथम भाषा)' },
    textbook: { en: 'Punjabi Pustak (PSEB)', pa: 'ਪੰਜਾਬੀ ਪੁਸਤਕ (PSEB)', hi: 'पंजाबी पुस्तक (PSEB)' },
    chapters: makeChapters([
      { en: 'Gurmukhi Varnmala & Akhar Bodh', pa: 'ਗੁਰਮੁਖੀ ਵਰਨਮਾਲਾ ਅਤੇ ਅੱਖਰ ਬੋਧ', hi: 'गुरुमुखी वर्णमाला और अक्षर बोध' },
      { en: 'Laga-Matra & Shabad Rachna', pa: 'ਲਗਾਂ-ਮਾਤਰਾਵਾਂ ਅਤੇ ਸ਼ਬਦ ਰਚਨਾ', hi: 'मात्राएँ और शब्द रचना' },
      { en: 'Poetry, Stories & Moral Lessons', pa: 'ਕਵਿਤਾਵਾਂ, ਕਹਾਣੀਆਂ ਅਤੇ ਨੈਤਿਕ ਪਾਠ', hi: 'कविताएँ, कहानियाँ और नैतिक पाठ' },
      { en: 'Basic Punjabi Grammar & Vocabulary', pa: 'ਮੁੱਢਲਾ ਪੰਜਾਬੀ ਵਿਆਕਰਣ ਅਤੇ ਸ਼ਬਦਾਵਲੀ', hi: 'प्रारंभिक पंजाबी व्याकरण और शब्दावली' },
    ]),
  },
  primary_hindi: {
    id: 'primary_hindi',
    name: { en: 'Hindi', pa: 'ਹਿੰਦੀ', hi: 'हिन्दी' },
    textbook: { en: 'Hindi Pustak (PSEB)', pa: 'ਹਿੰਦੀ ਪੁਸਤਕ (PSEB)', hi: 'हिन्दी पुस्तक (PSEB)' },
    chapters: makeChapters([
      { en: 'Swar, Vyanjan & Matra Gyan', pa: 'ਸਵਰ, ਵਿਅੰਜਨ ਅਤੇ ਮਾਤਰਾ ਗਿਆਨ', hi: 'स्वर, व्यंजन और मात्रा ज्ञान' },
      { en: 'Stories, Poems & Reading Comprehension', pa: 'ਕਹਾਣੀਆਂ, ਕਵਿਤਾਵਾਂ ਅਤੇ ਪੜ੍ਹਨ ਸਮਝ', hi: 'कहानियाँ, कविताएँ और पठन बोध' },
      { en: 'Basic Hindi Vyakaran', pa: 'ਮੁੱਢਲਾ ਹਿੰਦੀ ਵਿਆਕਰਣ', hi: 'प्रारंभिक हिन्दी व्याकरण' },
    ]),
  },
  primary_english: {
    id: 'primary_english',
    name: { en: 'English', pa: 'ਅੰਗਰੇਜ਼ੀ', hi: 'अंग्रेज़ी' },
    textbook: { en: 'Rainbow / My English Book (PSEB)', pa: 'ਰੇਨਬੋ / ਮਾਈ ਇੰਗਲਿਸ਼ ਬੁੱਕ (PSEB)', hi: 'रेनबो / माई इंग्लिश बुक (PSEB)' },
    chapters: makeChapters([
      { en: 'Alphabet, Phonics & Word Building', pa: 'ਵਰਨਮਾਲਾ, ਧੁਨੀਆਂ ਅਤੇ ਸ਼ਬਦ ਨਿਰਮਾਣ', hi: 'वर्णमाला, ध्वनि और शब्द निर्माण' },
      { en: 'Short Stories & Rhymes', pa: 'ਛੋਟੀਆਂ ਕਹਾਣੀਆਂ ਅਤੇ ਕਵਿਤਾਵਾਂ', hi: 'लघु कथाएँ और कविताएँ' },
      { en: 'Everyday English & Simple Grammar', pa: 'ਰੋਜ਼ਾਨਾ ਅੰਗਰੇਜ਼ੀ ਅਤੇ ਸਰਲ ਵਿਆਕਰਣ', hi: 'दैनिक अंग्रेज़ी और सरल व्याकरण' },
    ]),
  },
  primary_math: {
    id: 'primary_math',
    name: { en: 'Mathematics', pa: 'ਗਣਿਤ', hi: 'गणित' },
    textbook: { en: 'Ganit / Mathematics (PSEB)', pa: 'ਗਣਿਤ (PSEB)', hi: 'गणित (PSEB)' },
    chapters: makeChapters([
      { en: 'Numbers & Place Value', pa: 'ਸੰਖਿਆਵਾਂ ਅਤੇ ਸਥਾਨਕ ਮੁੱਲ', hi: 'संख्याएँ और स्थानीय मान' },
      { en: 'Addition, Subtraction, Multiplication & Division', pa: 'ਜੋੜ, ਘਟਾਓ, ਗੁਣਾ ਅਤੇ ਭਾਗ', hi: 'जोड़, घटाव, गुणा और भाग' },
      { en: 'Fractions, Measurement & Time', pa: 'ਭਿੰਨਾਂ, ਮਾਪ ਅਤੇ ਸਮਾਂ', hi: 'भिन्न, मापन और समय' },
      { en: 'Shapes, Patterns & Money', pa: 'ਆਕਾਰ, ਪੈਟਰਨ ਅਤੇ ਮੁਦਰਾ', hi: 'आकृतियाँ, पैटर्न और मुद्रा' },
    ]),
  },
  primary_evs: {
    id: 'primary_evs',
    name: { en: 'Environmental Studies (EVS)', pa: 'ਵਾਤਾਵਰਣ ਸਿੱਖਿਆ (EVS)', hi: 'पर्यावरण अध्ययन (EVS)' },
    textbook: { en: 'Aas-Paas / Mera Chogirda (PSEB)', pa: 'ਆਸ-ਪਾਸ / ਮੇਰਾ ਚੌਗਿਰਦਾ (PSEB)', hi: 'आस-पास / हमारा परिवेश (PSEB)' },
    chapters: makeChapters([
      { en: 'Our Family, Community & Neighbourhood', pa: 'ਸਾਡਾ ਪਰਿਵਾਰ, ਭਾਈਚਾਰਾ ਅਤੇ ਆਂਢ-ਗੁਆਂਢ', hi: 'हमारा परिवार, समुदाय और पड़ोस' },
      { en: 'Plants, Animals & Food', pa: 'ਪੌਦੇ, ਜਾਨਵਰ ਅਤੇ ਭੋਜਨ', hi: 'पौधे, जीव-जंतु और भोजन' },
      { en: 'Water, Air & Clean Environment', pa: 'ਪਾਣੀ, ਹਵਾ ਅਤੇ ਸਾਫ਼ ਵਾਤਾਵਰਣ', hi: 'जल, वायु और स्वच्छ पर्यावरण' },
    ]),
  },

  // Middle (6-8)
  middle_punjabi: {
    id: 'middle_punjabi',
    name: { en: 'Punjabi', pa: 'ਪੰਜਾਬੀ', hi: 'पंजाबी' },
    textbook: { en: 'Punjabi Pustak (Class 6–8 PSEB)', pa: 'ਪੰਜਾਬੀ ਪੁਸਤਕ (PSEB)', hi: 'पंजाबी पुस्तक (PSEB)' },
    chapters: makeChapters([
      { en: 'Prose Lessons & Biographies', pa: 'ਵਾਰਤਕ ਪਾਠ ਅਤੇ ਜੀਵਨੀਆਂ', hi: 'गद्य पाठ और जीवनियाँ' },
      { en: 'Punjabi Poetry & Lok Geet', pa: 'ਪੰਜਾਬੀ ਕਵਿਤਾ ਅਤੇ ਲੋਕ ਗੀਤ', hi: 'पंजाबी कविता और लोक गीत' },
      { en: 'Punjabi Vyakaran (Naav, Parnaav, Muhavare)', pa: 'ਪੰਜਾਬੀ ਵਿਆਕਰਣ (ਨਾਂਵ, ਪੜਨਾਂਵ, ਮੁਹਾਵਰੇ)', hi: 'पंजाबी व्याकरण (संज्ञा, सर्वनाम, मुहावरे)' },
    ]),
  },
  middle_hindi: {
    id: 'middle_hindi',
    name: { en: 'Hindi', pa: 'ਹਿੰਦੀ', hi: 'हिन्दी' },
    textbook: { en: 'Hindi Pustak (PSEB)', pa: 'ਹਿੰਦੀ ਪੁਸਤਕ (PSEB)', hi: 'हिन्दी पुस्तक (PSEB)' },
    chapters: makeChapters([
      { en: 'Gadya (Stories & Essays)', pa: 'ਗੱਦ (ਕਹਾਣੀਆਂ ਅਤੇ ਲੇਖ)', hi: 'गद्य (कहानियाँ और निबंध)' },
      { en: 'Padya (Poems & Doha)', pa: 'ਪੱਦ (ਕਵਿਤਾਵਾਂ ਅਤੇ ਦੋਹੇ)', hi: 'पद्य (कविताएँ और दोहे)' },
      { en: 'Hindi Vyakaran, Patra & Anuchhed', pa: 'ਹਿੰਦੀ ਵਿਆਕਰਣ, ਪੱਤਰ ਅਤੇ ਅਨੁਛੇਦ', hi: 'हिन्दी व्याकरण, पत्र और अनुच्छेद' },
    ]),
  },
  middle_english: {
    id: 'middle_english',
    name: { en: 'English', pa: 'ਅੰਗਰੇਜ਼ੀ', hi: 'अंग्रेज़ी' },
    textbook: { en: 'My English Companion (PSEB)', pa: 'ਮਾਈ ਇੰਗਲਿਸ਼ ਕੰਪੈਨੀਅਨ (PSEB)', hi: 'माई इंग्लिश कम्पेनियन (PSEB)' },
    chapters: makeChapters([
      { en: 'Prose & Comprehension Passages', pa: 'ਵਾਰਤਕ ਅਤੇ ਪੈਰਾ ਪੜ੍ਹਨ ਅਭਿਆਸ', hi: 'गद्य और अपठित गद्यांश' },
      { en: 'Poems & Literary Appreciation', pa: 'ਕਵਿਤਾਵਾਂ ਅਤੇ ਭਾਵ-ਅਰਥ', hi: 'कविताएँ और भावार्थ' },
      { en: 'Tenses, Parts of Speech & Letter Writing', pa: 'ਕਾਲ, ਸ਼ਬਦ ਭੇਦ ਅਤੇ ਪੱਤਰ ਲੇਖਣ', hi: 'काल, शब्द भेद और पत्र लेखन' },
    ]),
  },
  middle_math: {
    id: 'middle_math',
    name: { en: 'Mathematics', pa: 'ਗਣਿਤ', hi: 'गणित' },
    textbook: { en: 'Mathematics (PSEB)', pa: 'ਗਣਿਤ (PSEB)', hi: 'गणित (PSEB)' },
    chapters: makeChapters([
      { en: 'Knowing Numbers, Integers & Rational Numbers', pa: 'ਸੰਖਿਆਵਾਂ, ਸੰਪੂਰਨ ਸੰਖਿਆਵਾਂ ਅਤੇ ਪਰਿਮੇਯ ਸੰਖਿਆਵਾਂ', hi: 'संख्याएँ, पूर्णांक और परिमेय संख्याएँ' },
      { en: 'Fractions, Decimals & Percentages', pa: 'ਭਿੰਨਾਂ, ਦਸ਼ਮਲਵ ਅਤੇ ਪ੍ਰਤੀਸ਼ਤ', hi: 'भिन्न, दशमलव और प्रतिशत' },
      { en: 'Algebraic Expressions & Linear Equations', pa: 'ਬੀਜਗਣਿਤਿਕ ਵਿਅੰਜਕ ਅਤੇ ਰੇਖੀ ਸਮੀਕਰਨਾਂ', hi: 'बीजीय व्यंजक और रैखिक समीकरण' },
      { en: 'Geometry: Lines, Angles, Triangles & Mensuration', pa: 'ਰੇਖਾ-ਗਣਿਤ: ਰੇਖਾਵਾਂ, ਕੋਣ, ਤ੍ਰਿਭੁਜ ਅਤੇ ਖੇਤਰਮਿਤੀ', hi: 'ज्यामिति: रेखाएँ, कोण, त्रिभुज और क्षेत्रमिति' },
      { en: 'Data Handling & Exponents', pa: 'ਅੰਕੜਾ ਪ੍ਰਬੰਧਨ ਅਤੇ ਘਾਤ-ਅੰਕ', hi: 'आँकड़ों का प्रबंधन और घातांक' },
    ]),
  },
  middle_science: {
    id: 'middle_science',
    name: { en: 'Science', pa: 'ਵਿਗਿਆਨ', hi: 'विज्ञान' },
    textbook: { en: 'Vigyan / Science (PSEB)', pa: 'ਵਿਗਿਆਨ (PSEB)', hi: 'विज्ञान (PSEB)' },
    chapters: makeChapters([
      { en: 'Food, Nutrition & Microorganisms', pa: 'ਭੋਜਨ, ਪੋਸ਼ਣ ਅਤੇ ਸੂਖਮਜੀਵ', hi: 'भोजन, पोषण और सूक्ष्मजीव' },
      { en: 'Materials, Metals, Non-Metals & Acids-Bases', pa: 'ਪਦਾਰਥ, ਧਾਤਾਂ, ਅਧਾਤਾਂ ਅਤੇ ਤੇਜ਼ਾਬ-ਖ਼ਾਰ', hi: 'पदार्थ, धातु, अधातु और अम्ल-क्षार' },
      { en: 'Motion, Force, Pressure & Friction', pa: 'ਗਤੀ, ਬਲ, ਦਬਾਅ ਅਤੇ ਰਗੜ', hi: 'गति, बल, दाब और घर्षण' },
      { en: 'Light, Sound & Electric Current', pa: 'ਪ੍ਰਕਾਸ਼, ਧੁਨੀ ਅਤੇ ਬਿਜਲੀ ਧਾਰਾ', hi: 'प्रकाश, ध्वनि और विद्युत धारा' },
      { en: 'Cell Structure, Conservation & Environment', pa: 'ਸੈੱਲ ਦੀ ਬਣਤਰ, ਸੰਭਾਲ ਅਤੇ ਵਾਤਾਵਰਣ', hi: 'कोशिका संरचना, संरक्षण और पर्यावरण' },
    ]),
  },
  middle_sst: {
    id: 'middle_sst',
    name: { en: 'Social Science', pa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ', hi: 'सामाजिक विज्ञान' },
    textbook: { en: 'Samajik Vigyan (PSEB)', pa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ (PSEB)', hi: 'सामाजिक विज्ञान (PSEB)' },
    chapters: makeChapters([
      { en: 'Geography: Earth, Resources & Agriculture', pa: 'ਭੂਗੋਲ: ਧਰਤੀ, ਸਾਧਨ ਅਤੇ ਖੇਤੀਬਾੜੀ', hi: 'भूगोल: पृथ्वी, संसाधन और कृषि' },
      { en: 'History: Ancient, Medieval & Modern India / Punjab', pa: 'ਇਤਿਹਾਸ: ਪ੍ਰਾਚੀਨ, ਮੱਧਕਾਲੀਨ ਅਤੇ ਆਧੁਨਿਕ ਭਾਰਤ / ਪੰਜਾਬ', hi: 'इतिहास: प्राचीन, मध्यकालीन और आधुनिक भारत / पंजाब' },
      { en: 'Civics: Indian Constitution, Democracy & Local Governance', pa: 'ਨਾਗਰਿਕ ਸ਼ਾਸਤਰ: ਭਾਰਤੀ ਸੰਵਿਧਾਨ, ਲੋਕਤੰਤਰ ਅਤੇ ਸਥਾਨਕ ਸਰਕਾਰ', hi: 'नागरिक शास्त्र: भारतीय संविधान, लोकतंत्र और स्थानीय शासन' },
    ]),
  },
  middle_computer: {
    id: 'middle_computer',
    name: { en: 'Computer Science', pa: 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ', hi: 'कंप्यूटर विज्ञान' },
    textbook: { en: 'Computer Science (PSEB)', pa: 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ (PSEB)', hi: 'कंप्यूटर विज्ञान (PSEB)' },
    chapters: makeChapters([
      { en: 'Computer Fundamentals, Hardware & Software', pa: 'ਕੰਪਿਊਟਰ ਮੂਲ ਗੱਲਾਂ, ਹਾਰਡਵੇਅਰ ਅਤੇ ਸਾਫ਼ਟਵੇਅਰ', hi: 'कंप्यूटर मूल बातें, हार्डवेयर और सॉफ्टवेयर' },
      { en: 'Word Processing, Spreadsheets & Presentations', pa: 'ਵਰਡ ਪ੍ਰੋਸੈਸਿੰਗ, ਸਪ੍ਰੈਡਸ਼ੀਟ ਅਤੇ ਪ੍ਰੈਜ਼ੈਂਟੇਸ਼ਨ', hi: 'वर्ड प्रोसेसिंग, स्प्रेडशीट और प्रेजेंटेशन' },
      { en: 'Internet, Cyber Safety & HTML Basics', pa: 'ਇੰਟਰਨੈੱਟ, ਸਾਈਬਰ ਸੁਰੱਖਿਆ ਅਤੇ HTML', hi: 'इंटरनेट, साइबर सुरक्षा और HTML' },
    ]),
  },

  // Secondary (9-10)
  sec_punjabi: {
    id: 'sec_punjabi',
    name: { en: 'Punjabi (A & B)', pa: 'ਪੰਜਾਬੀ (A ਅਤੇ B)', hi: 'पंजाबी (A और B)' },
    textbook: { en: 'Sahit Mala, Vangi & Punjabi Vyakaran (PSEB)', pa: 'ਸਾਹਿਤ ਮਾਲਾ, ਵੰਨਗੀ ਅਤੇ ਪੰਜਾਬੀ ਵਿਆਕਰਣ (PSEB)', hi: 'साहित्य माला, वन्नगी और पंजाबी व्याकरण (PSEB)' },
    chapters: makeChapters([
      { en: 'Gurmat Kav & Sufi Kav (Sahit Mala)', pa: 'ਗੁਰਮਤਿ ਕਾਵਿ ਅਤੇ ਸੂਫ਼ੀ ਕਾਵਿ (ਸਾਹਿਤ ਮਾਲਾ)', hi: 'गुरमत काव्य और सूफी काव्य (साहित्य माला)' },
      { en: 'Qissa Kav, Veer Kav & Adhunik Kavita', pa: 'ਕਿੱਸਾ ਕਾਵਿ, ਵੀਰ ਕਾਵਿ ਅਤੇ ਆਧੁਨਿਕ ਕਵਿਤਾ', hi: 'किस्सा काव्य, वीर काव्य और आधुनिक कविता' },
      { en: 'Vangi: Kahaniyan & Ekangi (Plays)', pa: 'ਵੰਨਗੀ: ਕਹਾਣੀਆਂ ਅਤੇ ਇਕਾਂਗੀ', hi: 'वन्नगी: कहानियाँ और एकांकी' },
      { en: 'Punjabi Vyakaran: Ling, Vachan, Kaal, Muhavare, Lekh & Patra', pa: 'ਪੰਜਾਬੀ ਵਿਆਕਰਣ: ਲਿੰਗ, ਵਚਨ, ਕਾਲ, ਮੁਹਾਵਰੇ, ਲੇਖ ਅਤੇ ਪੱਤਰ', hi: 'पंजाबी व्याकरण: लिंग, वचन, काल, मुहावरे, लेख और पत्र' },
    ]),
  },
  sec_hindi: {
    id: 'sec_hindi',
    name: { en: 'Hindi', pa: 'ਹਿੰਦੀ', hi: 'हिन्दी' },
    textbook: { en: 'Hindi Pustak (PSEB Class 9–10)', pa: 'ਹਿੰਦੀ ਪੁਸਤਕ (PSEB)', hi: 'हिन्दी पुस्तक (PSEB कक्षा 9–10)' },
    chapters: makeChapters([
      { en: 'Padya Khand (Kabir, Surdas, Tulsidas, Modern Poets)', pa: 'ਪੱਦ ਖੰਡ (ਕਬੀਰ, ਸੂਰਦਾਸ, ਤੁਲਸੀਦਾਸ)', hi: 'पद्य खंड (कबीर, सूरदास, तुलसीदास, आधुनिक कवि)' },
      { en: 'Gadya Khand (Stories, Essays & Ekanki)', pa: 'ਗੱਦ ਖੰਡ (ਕਹਾਣੀਆਂ, ਨਿਬੰਧ ਅਤੇ ਇਕਾਂਗੀ)', hi: 'गद्य खंड (कहानियाँ, निबंध और एकांकी)' },
      { en: 'Vyakaran: Samas, Sandhi, Paryayvachi, Muhavare & Rachna', pa: 'ਵਿਆਕਰਣ: ਸਮਾਸ, ਸੰਧੀ, ਪਰਿਆਇਵਾਚੀ, ਮੁਹਾਵਰੇ ਅਤੇ ਰਚਨਾ', hi: 'व्याकरण: समास, संधि, पर्यायवाची, मुहावरे और रचना' },
    ]),
  },
  sec_english: {
    id: 'sec_english',
    name: { en: 'English', pa: 'ਅੰਗਰੇਜ਼ੀ', hi: 'अंग्रेज़ी' },
    textbook: { en: 'English Main Course Book, Literature & Grammar (PSEB)', pa: 'ਇੰਗਲਿਸ਼ ਮੇਨ ਕੋਰਸ ਬੁੱਕ, ਲਿਟਰੇਚਰ ਅਤੇ ਗ੍ਰਾਮਰ (PSEB)', hi: 'इंग्लिश मेन कोर्स बुक, लिटरेचर और ग्रामर (PSEB)' },
    chapters: makeChapters([
      { en: 'Main Course Book: Prose Chapters', pa: 'ਮੇਨ ਕੋਰਸ ਬੁੱਕ: ਵਾਰਤਕ ਅਧਿਆਇ', hi: 'मेन कोर्स बुक: गद्य अध्याय' },
      { en: 'Poetry & Supplementary Reader Stories', pa: 'ਕਵਿਤਾਵਾਂ ਅਤੇ ਸਪਲੀਮੈਂਟਰੀ ਕਹਾਣੀਆਂ', hi: 'कविताएँ और पूरक कहानियाँ' },
      { en: 'Grammar: Determiners, Modals, Tenses, Voice & Narration', pa: 'ਵਿਆਕਰਣ: Tenses, Voice, Narration, Modals', hi: 'व्याकरण: Tenses, Voice, Narration, Modals' },
      { en: 'Reading Comprehension, Notice, Letter & Paragraph Writing', pa: 'ਪੈਰਾ ਪੜ੍ਹਨ, ਨੋਟਿਸ, ਪੱਤਰ ਅਤੇ ਪੈਰਾ ਲੇਖਣ', hi: 'अपठित गद्यांश, नोटिस, पत्र और अनुच्छेद लेखन' },
    ]),
  },
  sec_math: {
    id: 'sec_math',
    name: { en: 'Mathematics', pa: 'ਗਣਿਤ', hi: 'गणित' },
    textbook: { en: 'Mathematics (PSEB Class 9–10)', pa: 'ਗਣਿਤ (PSEB ਜਮਾਤ 9–10)', hi: 'गणित (PSEB कक्षा 9–10)' },
    chapters: makeChapters([
      { en: 'Real Numbers & Number Systems', pa: 'ਵਾਸਤਵਿਕ ਸੰਖਿਆਵਾਂ ਅਤੇ ਸੰਖਿਆ ਪ੍ਰਣਾਲੀ', hi: 'वास्तविक संख्याएँ और संख्या पद्धति', ex: ['Ex 1.1', 'Ex 1.2', 'Ex 1.3', 'Ex 1.4'] },
      { en: 'Polynomials', pa: 'ਬਹੁਪਦ', hi: 'बहुपद', ex: ['Ex 2.1', 'Ex 2.2', 'Ex 2.3'] },
      { en: 'Pair of Linear Equations in Two Variables', pa: 'ਦੋ ਚਲਾਂ ਵਿੱਚ ਰੇਖੀ ਸਮੀਕਰਨਾਂ ਦੇ ਜੋੜੇ', hi: 'दो चर वाले रैखिक समीकरण युग्म', ex: ['Ex 3.1', 'Ex 3.2', 'Ex 3.3'] },
      { en: 'Quadratic Equations & Arithmetic Progressions', pa: 'ਦੋ-ਘਾਤੀ ਸਮੀਕਰਨਾਂ ਅਤੇ ਅੰਕਗਣਿਤਿਕ ਲੜੀਆਂ', hi: 'द्विघात समीकरण और समांतर श्रेढियाँ', ex: ['Ex 4.1–4.3', 'Ex 5.1–5.3'] },
      { en: 'Triangles, Circles & Coordinate Geometry', pa: 'ਤ੍ਰਿਭੁਜ, ਚੱਕਰ ਅਤੇ ਨਿਰਦੇਸ਼-ਅੰਕ ਜਿਆਮਿਤੀ', hi: 'त्रिभुज, वृत्त और निर्देशांक ज्यामिति', ex: ['Ex 6.1–6.3', 'Ex 7.1–7.2', 'Ex 10.1–10.2'] },
      { en: 'Introduction to Trigonometry & Applications', pa: 'ਤ੍ਰਿਕੋਣਮਿਤੀ ਦੀ ਜਾਣ-ਪਛਾਣ ਅਤੇ ਉਪਯੋਗ', hi: 'त्रिकोणमिति का परिचय और अनुप्रयोग', ex: ['Ex 8.1–8.4', 'Ex 9.1'] },
      { en: 'Surface Areas, Volumes, Statistics & Probability', pa: 'ਸਤ੍ਹਾ ਦਾ ਖੇਤਰਫਲ, ਆਇਤਨ, ਅੰਕੜਾ ਵਿਗਿਆਨ ਅਤੇ ਸੰਭਾਵਨਾ', hi: 'पृष्ठीय क्षेत्रफल, आयतन, सांख्यिकी और प्रायिकता', ex: ['Ex 12.1–12.2', 'Ex 13.1–13.3', 'Ex 14.1'] },
    ]),
  },
  sec_science: {
    id: 'sec_science',
    name: { en: 'Science', pa: 'ਵਿਗਿਆਨ', hi: 'विज्ञान' },
    textbook: { en: 'Science (PSEB Class 9–10)', pa: 'ਵਿਗਿਆਨ (PSEB ਜਮਾਤ 9–10)', hi: 'विज्ञान (PSEB कक्षा 9–10)' },
    chapters: makeChapters([
      { en: 'Chemical Reactions, Equations, Acids, Bases & Salts', pa: 'ਰਸਾਇਣਕ ਕਿਰਿਆਵਾਂ, ਸਮੀਕਰਨਾਂ, ਤੇਜ਼ਾਬ, ਖ਼ਾਰ ਅਤੇ ਲੂਣ', hi: 'रासायनिक अभिक्रियाएँ, समीकरण, अम्ल, क्षारक एवं लवण' },
      { en: 'Metals, Non-Metals & Carbon Compounds', pa: 'ਧਾਤਾਂ, ਅਧਾਤਾਂ ਅਤੇ ਕਾਰਬਨ ਦੇ ਯੋਗਿਕ', hi: 'धातु एवं अधातु तथा कार्बन और उसके यौगिक' },
      { en: 'Life Processes, Control, Coordination & Heredity', pa: 'ਜੀਵ ਪ੍ਰਕਿਰਿਆਵਾਂ, ਨਿਯੰਤਰਣ, ਤਾਲਮੇਲ ਅਤੇ ਅਨੁਵੰਸ਼ਿਕਤਾ', hi: 'जैव प्रक्रम, नियंत्रण एवं समन्वय तथा आनुवंशिकता' },
      { en: 'Light: Reflection, Refraction & The Human Eye', pa: 'ਪ੍ਰਕਾਸ਼: ਪਰਾਵਰਤਨ, ਅਪਵਰਤਨ ਅਤੇ ਮਨੁੱਖੀ ਅੱਖ', hi: 'प्रकाश: परावर्तन, अपवर्तन और मानव नेत्र' },
      { en: 'Electricity, Magnetic Effects & Our Environment', pa: 'ਬਿਜਲੀ, ਚੁੰਬਕੀ ਪ੍ਰਭਾਵ ਅਤੇ ਸਾਡਾ ਵਾਤਾਵਰਣ', hi: 'विद्युत, विद्युत धारा के चुंबकीय प्रभाव और हमारा पर्यावरण' },
    ]),
  },
  sec_sst: {
    id: 'sec_sst',
    name: { en: 'Social Science', pa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ', hi: 'सामाजिक विज्ञान' },
    textbook: { en: 'Social Science — Punjab & India (PSEB)', pa: 'ਸਮਾਜਿਕ ਵਿਗਿਆਨ — ਪੰਜਾਬ ਅਤੇ ਭਾਰਤ (PSEB)', hi: 'सामाजिक विज्ञान — पंजाब और भारत (PSEB)' },
    chapters: makeChapters([
      { en: 'History of Punjab & Guru Sahiban / Freedom Struggle', pa: 'ਪੰਜਾਬ ਦਾ ਇਤਿਹਾਸ, ਗੁਰੂ ਸਾਹਿਬਾਨ ਅਤੇ ਆਜ਼ਾਦੀ ਸੰਘਰਸ਼', hi: 'पंजाब का इतिहास, गुरु साहिबान और स्वतंत्रता संग्राम' },
      { en: 'Geography: India — Resources, Climate, Agriculture & Industries', pa: 'ਭੂਗੋਲ: ਭਾਰਤ — ਸਾਧਨ, ਜਲਵਾਯੂ, ਖੇਤੀਬਾੜੀ ਅਤੇ ਉਦਯੋਗ', hi: 'भूगोल: भारत — संसाधन, जलवायु, कृषि और उद्योग' },
      { en: 'Political Science: Democracy, Federalism & Foreign Policy', pa: 'ਰਾਜਨੀਤੀ ਸ਼ਾਸਤਰ: ਲੋਕਤੰਤਰ, ਸੰਘਵਾਦ ਅਤੇ ਵਿਦੇਸ਼ ਨੀਤੀ', hi: 'राजनीति विज्ञान: लोकतंत्र, संघवाद और विदेश नीति' },
      { en: 'Economics: Development, Money, Credit & Consumer Rights', pa: 'ਅਰਥ-ਸ਼ਾਸਤਰ: ਵਿਕਾਸ, ਮੁਦਰਾ, ਕਰਜ਼ਾ ਅਤੇ ਖਪਤਕਾਰ ਅਧਿਕਾਰ', hi: 'अर्थशास्त्र: विकास, मुद्रा, साख और उपभोक्ता अधिकार' },
    ]),
  },
  sec_computer: {
    id: 'sec_computer',
    name: { en: 'Computer Science', pa: 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ', hi: 'कंप्यूटर विज्ञान' },
    textbook: { en: 'Computer Science (PSEB Class 9–10)', pa: 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ (PSEB)', hi: 'कंप्यूटर विज्ञान (PSEB)' },
    chapters: makeChapters([
      { en: 'Office Automation, Networking & E-Governance', pa: 'ਆਫ਼ਿਸ ਆਟੋਮੇਸ਼ਨ, ਨੈੱਟਵਰਕਿੰਗ ਅਤੇ ਈ-ਗਵਰਨੈਂਸ', hi: 'ऑफिस ऑटोमेशन, नेटवर्किंग और ई-गवर्नेंस' },
      { en: 'HTML Web Designing, CSS & C Programming Basics', pa: 'HTML ਵੈੱਬ ਡਿਜ਼ਾਈਨਿੰਗ ਅਤੇ C ਪ੍ਰੋਗਰਾਮਿੰਗ', hi: 'HTML वेब डिज़ाइनिंग और C प्रोग्रामिंग' },
    ]),
  },

  // Senior Secondary (11-12)
  sr_punjabi: {
    id: 'sr_punjabi',
    name: { en: 'General Punjabi', pa: 'ਲਾਜ਼ਮੀ ਪੰਜਾਬੀ', hi: 'अनिवार्य पंजाबी' },
    textbook: { en: 'Lazmi Punjabi (PSEB Class 11–12)', pa: 'ਲਾਜ਼ਮੀ ਪੰਜਾਬੀ (PSEB ਜਮਾਤ 11–12)', hi: 'अनिवार्य पंजाबी (PSEB कक्षा 11–12)' },
    chapters: makeChapters([
      { en: 'Punjab Lok Sahit, Sabhyachar & Rasma-Rivaj', pa: 'ਪੰਜਾਬ ਦਾ ਲੋਕ ਸਾਹਿਤ, ਸੱਭਿਆਚਾਰ ਅਤੇ ਰਸਮਾਂ-ਰਿਵਾਜ', hi: 'पंजाब का लोक साहित्य, संस्कृति और रीति-रिवाज' },
      { en: 'Adhunik Punjabi Kavita & Kahaniyan', pa: 'ਆਧੁਨਿਕ ਪੰਜਾਬੀ ਕਵਿਤਾ ਅਤੇ ਕਹਾਣੀਆਂ', hi: 'आधुनिक पंजाबी कविता और कहानियाँ' },
      { en: 'Vyakaran, Akhauta, Kar-Vihar & Samkhep Rachna', pa: 'ਵਿਆਕਰਣ, ਅਖੌਤਾਂ, ਕਾਰ-ਵਿਹਾਰ ਦੇ ਪੱਤਰ ਅਤੇ ਸੰਖੇਪ ਰਚਨਾ', hi: 'व्याकरण, लोकोक्तियाँ, कार्यालयी पत्र और संक्षेपण' },
    ]),
  },
  sr_english: {
    id: 'sr_english',
    name: { en: 'General English', pa: 'ਜਨਰਲ ਅੰਗਰੇਜ਼ੀ', hi: 'सामान्य अंग्रेज़ी' },
    textbook: { en: 'A Panorama of Life / Rainbow of English (PSEB)', pa: 'ਏ ਪੈਨੋਰਮਾ ਆਫ਼ ਲਾਈਫ਼ / ਰੇਨਬੋ ਆਫ਼ ਇੰਗਲਿਸ਼ (PSEB)', hi: 'ए पैनोरमा ऑफ़ लाइफ / रेनबो ऑफ़ इंग्लिश (PSEB)' },
    chapters: makeChapters([
      { en: 'Intensive Study: Prose Chapters', pa: 'ਇੰਟੈਂਸਿਵ ਸਟੱਡੀ: ਵਾਰਤਕ ਅਧਿਆਇ', hi: 'इंटेन्सिव स्टडी: गद्य अध्याय' },
      { en: 'Poetry & Extensive Study Stories', pa: 'ਕਵਿਤਾਵਾਂ ਅਤੇ ਐਕਸਟੈਂਸਿਵ ਸਟੱਡੀ ਕਹਾਣੀਆਂ', hi: 'कविताएँ और विस्तृत अध्ययन कहानियाँ' },
      { en: 'Grammar, Precis Writing, Letters & Official Correspondence', pa: 'ਗ੍ਰਾਮਰ, ਸੰਖੇਪ ਲੇਖਣ, ਪੱਤਰ ਅਤੇ ਅਧਿਕਾਰਤ ਪੱਤਰ ਵਿਹਾਰ', hi: 'व्याकरण, संक्षेपण, पत्र और आधिकारिक पत्राचार' },
    ]),
  },
  sr_physics: {
    id: 'sr_physics',
    name: { en: 'Physics', pa: 'ਭੌਤਿਕ ਵਿਗਿਆਨ (Physics)', hi: 'भौतिक विज्ञान (Physics)' },
    textbook: { en: 'Physics (PSEB / NCERT Aligned Class 11–12)', pa: 'ਭੌਤਿਕ ਵਿਗਿਆਨ (PSEB ਜਮਾਤ 11–12)', hi: 'भौतिक विज्ञान (PSEB कक्षा 11–12)' },
    chapters: makeChapters([
      { en: 'Units, Kinematics & Laws of Motion', pa: 'ਇਕਾਈਆਂ, ਗਤੀ ਵਿਗਿਆਨ ਅਤੇ ਗਤੀ ਦੇ ਨਿਯਮ', hi: 'मात्रक, गतिकी और गति के नियम' },
      { en: 'Work, Energy, Power, Gravitation & Thermodynamics', pa: 'ਕਾਰਜ, ਊਰਜਾ, ਸ਼ਕਤੀ, ਗੁਰੂਤਾ ਅਤੇ ਥਰਮੋਡਾਇਨਾਮਿਕਸ', hi: 'कार्य, ऊर्जा, शक्ति, गुरुत्वाकर्षण और ऊष्मागतिकी' },
      { en: 'Electrostatics, Current Electricity & Magnetism', pa: 'ਸਥਿਰ ਬਿਜਲੀ, ਬਿਜਲੀ ਧਾਰਾ ਅਤੇ ਚੁੰਬਕਤਾ', hi: 'स्थिरवैद्युतिकी, विद्युत धारा और चुंबकत्व' },
      { en: 'Electromagnetic Induction, Alternating Current & Optics', pa: 'ਬਿਜਲਈ-ਚੁੰਬਕੀ ਪ੍ਰੇਰਣ, ਪ੍ਰਤਿਆਵਰਤੀ ਧਾਰਾ ਅਤੇ ਪ੍ਰਕਾਸ਼ਿਕੀ', hi: 'विद्युतचुंबकीय प्रेरण, प्रत्यावर्ती धारा और प्रकाशिकी' },
      { en: 'Dual Nature, Atoms, Nuclei & Semiconductor Electronics', pa: 'ਦੋਹਰੀ ਪ੍ਰਕਿਰਤੀ, ਪਰਮਾਣੂ, ਨਾਭਿਕ ਅਤੇ ਸੈਮੀਕੰਡਕਟਰ', hi: 'द्वैत प्रकृति, परमाणु, नाभिक और अर्धचालक इलेक्ट्रॉनिकी' },
    ]),
  },
  sr_chemistry: {
    id: 'sr_chemistry',
    name: { en: 'Chemistry', pa: 'ਰਸਾਇਣ ਵਿਗਿਆਨ (Chemistry)', hi: 'रसायन विज्ञान (Chemistry)' },
    textbook: { en: 'Chemistry (PSEB / NCERT Aligned Class 11–12)', pa: 'ਰਸਾਇਣ ਵਿਗਿਆਨ (PSEB ਜਮਾਤ 11–12)', hi: 'रसायन विज्ञान (PSEB कक्षा 11–12)' },
    chapters: makeChapters([
      { en: 'Atomic Structure, Chemical Bonding & Thermodynamics', pa: 'ਪਰਮਾਣੂ ਬਣਤਰ, ਰਸਾਇਣਕ ਬੰਧਨ ਅਤੇ ਥਰਮੋਡਾਇਨਾਮਿਕਸ', hi: 'परमाणु संरचना, रासायनिक आबंधन और ऊष्मागतिकी' },
      { en: 'Solutions, Electrochemistry & Chemical Kinetics', pa: 'ਘੋਲ, ਬਿਜਲੀ-ਰਸਾਇਣ ਅਤੇ ਰਸਾਇਣਕ ਗਤੀ ਵਿਗਿਆਨ', hi: 'विलयन, वैद्युतरसायन और रासायनिक बलगतिकी' },
      { en: 'd- and f-Block Elements & Coordination Compounds', pa: 'd ਅਤੇ f ਬਲਾਕ ਤੱਤ ਅਤੇ ਤਾਲਮੇਲ ਯੋਗਿਕ', hi: 'd और f ब्लॉक के तत्व एवं उपसहसंयोजन यौगिक' },
      { en: 'Organic Chemistry: Haloalkanes, Alcohols, Aldehydes & Amines', pa: 'ਆਰਗੈਨਿਕ ਕੈਮਿਸਟਰੀ: ਹੈਲੋਐਲਕੇਨ, ਅਲਕੋਹਲ, ਐਲਡੀਹਾਈਡ ਅਤੇ ਐਮੀਨ', hi: 'कार्बनिक रसायन: हैलोऐल्केन, ऐल्कोहॉल, ऐल्डिहाइड और ऐमीन' },
      { en: 'Biomolecules & Equilibrium', pa: 'ਬਾਇਓਮੋਲੀਕਿਊਲ ਅਤੇ ਸੰਤੁਲਨ', hi: 'जैव-अणु और साम्यावस्था' },
    ]),
  },
  sr_math: {
    id: 'sr_math',
    name: { en: 'Mathematics', pa: 'ਗਣਿਤ', hi: 'गणित' },
    textbook: { en: 'Mathematics (PSEB Class 11–12)', pa: 'ਗਣਿਤ (PSEB ਜਮਾਤ 11–12)', hi: 'गणित (PSEB कक्षा 11–12)' },
    chapters: makeChapters([
      { en: 'Sets, Relations, Functions & Inverse Trigonometry', pa: 'ਸੈੱਟ, ਸੰਬੰਧ, ਫਲਨ ਅਤੇ ਉਲਟ ਤ੍ਰਿਕੋਣਮਿਤੀ', hi: 'समुच्चय, संबंध, फलन और प्रतिलोम त्रिकोणमिति' },
      { en: 'Matrices, Determinants & Complex Numbers', pa: 'ਮੈਟ੍ਰਿਕਸ, ਡਿਟਰਮੀਨੈਂਟਸ ਅਤੇ ਕੰਪਲੈਕਸ ਨੰਬਰ', hi: 'आव्यूह, सारणिक और सम्मिश्र संख्याएँ' },
      { en: 'Limits, Continuity, Differentiation & Applications', pa: 'ਸੀਮਾਵਾਂ, ਨਿਰੰਤਰਤਾ, ਅਵਕਲਨ ਅਤੇ ਉਪਯੋਗ', hi: 'सीमा, सांतत्य, अवकलन और अनुप्रयोग' },
      { en: 'Integrals & Differential Equations', pa: 'ਸਮਾਕਲਨ ਅਤੇ ਅਵਕਲ ਸਮੀਕਰਨਾਂ', hi: 'समाकलन और अवकल समीकरण' },
      { en: 'Vectors, 3D Geometry, Linear Programming & Probability', pa: 'ਵੈਕਟਰ, 3D ਜਿਆਮਿਤੀ, ਰੇਖੀ ਪ੍ਰੋਗਰਾਮਿੰਗ ਅਤੇ ਸੰਭਾਵਨਾ', hi: 'सदिश, त्रिविमीय ज्यामिति, रैखिक प्रोग्रामन और प्रायिकता' },
    ]),
  },
  sr_biology: {
    id: 'sr_biology',
    name: { en: 'Biology', pa: 'ਜੀਵ ਵਿਗਿਆਨ (Biology)', hi: 'जीव विज्ञान (Biology)' },
    textbook: { en: 'Biology (PSEB / NCERT Aligned Class 11–12)', pa: 'ਜੀਵ ਵਿਗਿਆਨ (PSEB ਜਮਾਤ 11–12)', hi: 'जीव विज्ञान (PSEB कक्षा 11–12)' },
    chapters: makeChapters([
      { en: 'Diversity of Living Organisms & Structural Organisation', pa: 'ਜੀਵਾਂ ਦੀ ਵਿਭਿੰਨਤਾ ਅਤੇ ਸੰਰਚਨਾਤਮਕ ਸੰਗਠਨ', hi: 'जीव जगत की विविधता और संरचनात्मक संगठन' },
      { en: 'Cell Biology, Biomolecules & Plant Physiology', pa: 'ਸੈੱਲ ਜੀਵ ਵਿਗਿਆਨ ਅਤੇ ਪੌਦਾ ਸਰੀਰ ਵਿਗਿਆਨ', hi: 'कोशिका विज्ञान और पादप कार्यिकी' },
      { en: 'Human Physiology & Reproduction', pa: 'ਮਨੁੱਖੀ ਸਰੀਰ ਵਿਗਿਆਨ ਅਤੇ ਪ੍ਰਜਨਨ', hi: 'मानव कार्यिकी और जनन' },
      { en: 'Genetics, Molecular Inheritance & Evolution', pa: 'ਅਨੁਵੰਸ਼ਿਕੀ, ਅਣੂ ਵੰਸ਼ਾਗਤੀ ਅਤੇ ਵਿਕਾਸ', hi: 'आनुवंशिकी, वंशागति के आण्विक आधार और विकास' },
      { en: 'Biotechnology, Human Welfare & Ecology', pa: 'ਬਾਇਓਟੈਕਨਾਲੋਜੀ, ਮਨੁੱਖੀ ਭਲਾਈ ਅਤੇ ਵਾਤਾਵਰਣ ਵਿਗਿਆਨ', hi: 'जैव प्रौद्योगिकी, मानव कल्याण और पारिस्थितिकी' },
    ]),
  },
  sr_accountancy: {
    id: 'sr_accountancy',
    name: { en: 'Accountancy', pa: 'ਲੇਖਾ-ਸ਼ਾਸਤਰ (Accountancy)', hi: 'लेखाशास्त्र (Accountancy)' },
    textbook: { en: 'Accountancy (PSEB Class 11–12)', pa: 'ਲੇਖਾ-ਸ਼ਾਸਤਰ (PSEB ਜਮਾਤ 11–12)', hi: 'लेखाशास्त्र (PSEB कक्षा 11–12)' },
    chapters: makeChapters([
      { en: 'Accounting Principles, Journal, Ledger & Trial Balance', pa: 'ਲੇਖਾ ਸਿਧਾਂਤ, ਜਰਨਲ, ਖਾਤਾ-ਬਹੀ ਅਤੇ ਟਰਾਇਲ ਬੈਲੈਂਸ', hi: 'लेखांकन सिद्धांत, जर्नल, खाता-बही और तलपट' },
      { en: 'Depreciation, BRS & Financial Statements', pa: 'ਘਿਸਾਵਟ, ਬੈਂਕ ਮੇਲ ਵਿਵਰਣ ਅਤੇ ਵਿੱਤੀ ਬਿਆਨ', hi: 'मूल्यह्रास, बैंक समाधान विवरण और वित्तीय विवरण' },
      { en: 'Accounting for Partnership Firms (Admission, Retirement, Dissolution)', pa: 'ਭਾਈਵਾਲੀ ਫ਼ਰਮਾਂ ਦਾ ਲੇਖਾ (ਦਾਖ਼ਲਾ, ਸੇਵਾ-ਮੁਕਤੀ, ਸਮਾਪਤੀ)', hi: 'साझेदारी फर्मों का लेखांकन (प्रवेश, अवकाश, विघटन)' },
      { en: 'Company Accounts: Shares, Debentures & Cash Flow Statement', pa: 'ਕੰਪਨੀ ਖਾਤੇ: ਸ਼ੇਅਰ, ਡਿਬੈਂਚਰ ਅਤੇ ਨਕਦ ਪ੍ਰਵਾਹ ਵਿਵਰਣ', hi: 'कंपनी खाते: अंश, ऋणपत्र और रोकड़ प्रवाह विवरण' },
    ]),
  },
  sr_business: {
    id: 'sr_business',
    name: { en: 'Business Studies', pa: 'ਬਿਜ਼ਨੈੱਸ ਸਟੱਡੀਜ਼', hi: 'व्यवसाय अध्ययन' },
    textbook: { en: 'Business Studies (PSEB Class 11–12)', pa: 'ਬਿਜ਼ਨੈੱਸ ਸਟੱਡੀਜ਼ (PSEB)', hi: 'व्यवसाय अध्ययन (PSEB)' },
    chapters: makeChapters([
      { en: 'Nature of Business, Forms of Organisation & Public Enterprises', pa: 'ਕਾਰੋਬਾਰ ਦੀ ਪ੍ਰਕਿਰਤੀ, ਸੰਗਠਨ ਦੇ ਰੂਪ ਅਤੇ ਜਨਤਕ ਉੱਦਮ', hi: 'व्यवसाय की प्रकृति, संगठन के रूप और सार्वजनिक उपक्रम' },
      { en: 'Principles of Management & Business Environment', pa: 'ਪ੍ਰਬੰਧਨ ਦੇ ਸਿਧਾਂਤ ਅਤੇ ਕਾਰੋਬਾਰੀ ਵਾਤਾਵਰਣ', hi: 'प्रबंध के सिद्धांत और व्यावसायिक पर्यावरण' },
      { en: 'Planning, Organising, Staffing, Directing & Controlling', pa: 'ਯੋਜਨਾਬੰਦੀ, ਸੰਗਠਨ, ਸਟਾਫ਼ਿੰਗ, ਨਿਰਦੇਸ਼ਨ ਅਤੇ ਨਿਯੰਤਰਣ', hi: 'नियोजन, संगठन, नियुक्तिकरण, निर्देशन और नियंत्रण' },
      { en: 'Financial Management, Marketing & Consumer Protection', pa: 'ਵਿੱਤੀ ਪ੍ਰਬੰਧਨ, ਮਾਰਕੀਟਿੰਗ ਅਤੇ ਖਪਤਕਾਰ ਸੁਰੱਖਿਆ', hi: 'वित्तीय प्रबंध, विपणन और उपभोक्ता संरक्षण' },
    ]),
  },
  sr_economics: {
    id: 'sr_economics',
    name: { en: 'Economics', pa: 'ਅਰਥ-ਸ਼ਾਸਤਰ (Economics)', hi: 'अर्थशास्त्र (Economics)' },
    textbook: { en: 'Economics & Statistics (PSEB Class 11–12)', pa: 'ਅਰਥ-ਸ਼ਾਸਤਰ ਅਤੇ ਅੰਕੜਾ ਵਿਗਿਆਨ (PSEB)', hi: 'अर्थशास्त्र एवं सांख्यिकी (PSEB)' },
    chapters: makeChapters([
      { en: 'Statistics for Economics & Central Tendency', pa: 'ਅਰਥ-ਸ਼ਾਸਤਰ ਲਈ ਅੰਕੜਾ ਵਿਗਿਆਨ ਅਤੇ ਕੇਂਦਰੀ ਪ੍ਰਵਿਰਤੀ', hi: 'अर्थशास्त्र में सांख्यिकी और केंद्रीय प्रवृत्ति के माप' },
      { en: 'Microeconomics: Consumer Behaviour, Demand & Supply', pa: 'ਸੂਖਮ ਅਰਥ-ਸ਼ਾਸਤਰ: ਮੰਗ, ਪੂਰਤੀ ਅਤੇ ਉਪਭੋਗਤਾ ਵਿਵਹਾਰ', hi: 'व्यष्टि अर्थशास्त्र: उपभोक्ता व्यवहार, माँग और पूर्ति' },
      { en: 'Macroeconomics: National Income, Money, Banking & Budget', pa: 'ਸਮਸ਼ਟੀ ਅਰਥ-ਸ਼ਾਸਤਰ: ਰਾਸ਼ਟਰੀ ਆਮਦਨ, ਮੁਦਰਾ, ਬੈਂਕਿੰਗ ਅਤੇ ਬਜਟ', hi: 'समष्टि अर्थशास्त्र: राष्ट्रीय आय, मुद्रा, बैंकिंग और बजट' },
      { en: 'Indian Economic Development & Punjab Economy', pa: 'ਭਾਰਤੀ ਆਰਥਿਕ ਵਿਕਾਸ ਅਤੇ ਪੰਜਾਬ ਦੀ ਅਰਥ-ਵਿਵਸਥਾ', hi: 'भारतीय आर्थिक विकास और पंजाब की अर्थव्यवस्था' },
    ]),
  },
  sr_history: {
    id: 'sr_history',
    name: { en: 'History', pa: 'ਇਤਿਹਾਸ', hi: 'इतिहास' },
    textbook: { en: 'History of Punjab & World History (PSEB)', pa: 'ਪੰਜਾਬ ਦਾ ਇਤਿਹਾਸ ਅਤੇ ਵਿਸ਼ਵ ਇਤਿਹਾਸ (PSEB)', hi: 'पंजाब का इतिहास और विश्व इतिहास (PSEB)' },
    chapters: makeChapters([
      { en: 'Physical Features of Punjab & Sources of History', pa: 'ਪੰਜਾਬ ਦੀਆਂ ਭੂਗੋਲਿਕ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਅਤੇ ਇਤਿਹਾਸ ਦੇ ਸਰੋਤ', hi: 'पंजाब की भौगोलिक विशेषताएँ और इतिहास के स्रोत' },
      { en: 'Sri Guru Nanak Dev Ji to Sri Guru Gobind Singh Ji', pa: 'ਸ਼੍ਰੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਤੋਂ ਸ਼੍ਰੀ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਤੱਕ', hi: 'श्री गुरु नानक देव जी से श्री गुरु गोबिंद सिंह जी तक' },
      { en: 'Banda Singh Bahadur, Sikh Misls & Maharaja Ranjit Singh', pa: 'ਬੰਦਾ ਸਿੰਘ ਬਹਾਦਰ, ਸਿੱਖ ਮਿਸਲਾਂ ਅਤੇ ਮਹਾਰਾਜਾ ਰਣਜੀਤ ਸਿੰਘ', hi: 'बंदा सिंह बहादुर, सिख मिसलें और महाराजा रणजीत सिंह' },
      { en: 'Anglo-Sikh Wars & Punjab in Freedom Struggle', pa: 'ਐਂਗਲੋ-ਸਿੱਖ ਯੁੱਧ ਅਤੇ ਆਜ਼ਾਦੀ ਸੰਘਰਸ਼ ਵਿੱਚ ਪੰਜਾਬ', hi: 'आंग्ल-सिख युद्ध और स्वतंत्रता संग्राम में पंजाब' },
    ]),
  },
  sr_polsci: {
    id: 'sr_polsci',
    name: { en: 'Political Science', pa: 'ਰਾਜਨੀਤੀ ਸ਼ਾਸਤਰ', hi: 'राजनीति विज्ञान' },
    textbook: { en: 'Political Science (PSEB Class 11–12)', pa: 'ਰਾਜਨੀਤੀ ਸ਼ਾਸਤਰ (PSEB)', hi: 'राजनीति विज्ञान (PSEB)' },
    chapters: makeChapters([
      { en: 'Political Theory: Liberty, Equality, Justice & Rights', pa: 'ਰਾਜਨੀਤਿਕ ਸਿਧਾਂਤ: ਸੁਤੰਤਰਤਾ, ਸਮਾਨਤਾ, ਨਿਆਂ ਅਤੇ ਅਧਿਕਾਰ', hi: 'राजनीतिक सिद्धांत: स्वतंत्रता, समानता, न्याय और अधिकार' },
      { en: 'Indian Constitution, Parliament, Judiciary & Federalism', pa: 'ਭਾਰਤੀ ਸੰਵਿਧਾਨ, ਸੰਸਦ, ਨਿਆਂਪਾਲਿਕਾ ਅਤੇ ਸੰਘਵਾਦ', hi: 'भारतीय संविधान, संसद, न्यायपालिका और संघवाद' },
      { en: 'Party System, Global Politics & India’s Foreign Policy', pa: 'ਪਾਰਟੀ ਪ੍ਰਣਾਲੀ, ਵਿਸ਼ਵ ਰਾਜਨੀਤੀ ਅਤੇ ਭਾਰਤ ਦੀ ਵਿਦੇਸ਼ ਨੀਤੀ', hi: 'दलीय व्यवस्था, विश्व राजनीति और भारत की विदेश नीति' },
    ]),
  },
  sr_computer: {
    id: 'sr_computer',
    name: { en: 'Computer Science', pa: 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ', hi: 'कंप्यूटर विज्ञान' },
    textbook: { en: 'Computer Science (PSEB Class 11–12)', pa: 'ਕੰਪਿਊਟਰ ਸਾਇੰਸ (PSEB)', hi: 'कंप्यूटर विज्ञान (PSEB)' },
    chapters: makeChapters([
      { en: 'C / C++ Programming, Loops, Arrays & Functions', pa: 'C / C++ ਪ੍ਰੋਗਰਾਮਿੰਗ, ਲੂਪਸ, ਐਰੇ ਅਤੇ ਫੰਕਸ਼ਨ', hi: 'C / C++ प्रोग्रामिंग, लूप्स, ऐरे और फंक्शन' },
      { en: 'Web Development, Database (SQL) & Networking', pa: 'ਵੈੱਬ ਡਿਵੈਲਪਮੈਂਟ, ਡਾਟਾਬੇਸ (SQL) ਅਤੇ ਨੈੱਟਵਰਕਿੰਗ', hi: 'वेब डेवलपमेंट, डेटाबेस (SQL) और नेटवर्किंग' },
      { en: 'Artificial Intelligence, E-Commerce & Cyber Ethics', pa: 'ਆਰਟੀਫਿਸ਼ੀਅਲ ਇੰਟੈਲੀਜੈਂਸ, ਈ-ਕਾਮਰਸ ਅਤੇ ਸਾਈਬਰ ਨੈਤਿਕਤਾ', hi: 'आर्टिफिशियल इंटेलिजेंस, ई-कॉमर्स और साइबर नैतिकता' },
    ]),
  },
};

export function getSubjectsForClassAndStream(
  classLevel: number,
  stream: StreamId
): PsebSubject[] {
  if (classLevel >= 1 && classLevel <= 5) {
    const base = [
      SUBJECT_CATALOG.primary_punjabi,
      SUBJECT_CATALOG.primary_hindi,
      SUBJECT_CATALOG.primary_english,
      SUBJECT_CATALOG.primary_math,
    ];
    if (classLevel >= 3) {
      base.push(SUBJECT_CATALOG.primary_evs);
    }
    return base;
  }

  if (classLevel >= 6 && classLevel <= 8) {
    return [
      SUBJECT_CATALOG.middle_punjabi,
      SUBJECT_CATALOG.middle_hindi,
      SUBJECT_CATALOG.middle_english,
      SUBJECT_CATALOG.middle_math,
      SUBJECT_CATALOG.middle_science,
      SUBJECT_CATALOG.middle_sst,
      SUBJECT_CATALOG.middle_computer,
    ];
  }

  if (classLevel === 9 || classLevel === 10) {
    return [
      SUBJECT_CATALOG.sec_punjabi,
      SUBJECT_CATALOG.sec_hindi,
      SUBJECT_CATALOG.sec_english,
      SUBJECT_CATALOG.sec_math,
      SUBJECT_CATALOG.sec_science,
      SUBJECT_CATALOG.sec_sst,
      SUBJECT_CATALOG.sec_computer,
    ];
  }

  // Senior Secondary 11-12
  const compulsory = [SUBJECT_CATALOG.sr_punjabi, SUBJECT_CATALOG.sr_english];
  if (stream === 'science_non_med') {
    return [
      ...compulsory,
      SUBJECT_CATALOG.sr_physics,
      SUBJECT_CATALOG.sr_chemistry,
      SUBJECT_CATALOG.sr_math,
      SUBJECT_CATALOG.sr_computer,
    ];
  }
  if (stream === 'science_med') {
    return [
      ...compulsory,
      SUBJECT_CATALOG.sr_physics,
      SUBJECT_CATALOG.sr_chemistry,
      SUBJECT_CATALOG.sr_biology,
      SUBJECT_CATALOG.sr_computer,
    ];
  }
  if (stream === 'commerce') {
    return [
      ...compulsory,
      SUBJECT_CATALOG.sr_accountancy,
      SUBJECT_CATALOG.sr_business,
      SUBJECT_CATALOG.sr_economics,
      SUBJECT_CATALOG.sr_math,
      SUBJECT_CATALOG.sr_computer,
    ];
  }
  // arts
  return [
    ...compulsory,
    SUBJECT_CATALOG.sr_history,
    SUBJECT_CATALOG.sr_polsci,
    SUBJECT_CATALOG.sr_economics,
    SUBJECT_CATALOG.sr_computer,
  ];
}
