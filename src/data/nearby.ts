import guideDetails from './nearby-details.json';
import entries from './nearby-places.json';

export const groups = {
  olive: {
    name: 'הר הזיתים',
    arrival: 'לסיור במורד התחילו באזור פסגת הר הזיתים והמשיכו ברגל לכיוון גת שמנים. לתחנה בתחתית המדרון הגיעו ישירות מאזור נחל קדרון.',
    stay: 'ליציאה מוקדמת אל ההר חפשו לינה באזור א־טור או במזרח ירושלים, ובררו מראש את הדרך מהמלון לנקודת ההתחלה.',
    note: 'המדרון תלול בחלקו. במקומות תפילה שמרו על שקט ועל לבוש המכסה כתפיים וברכיים.',
  },
  kidron: {
    name: 'נחל קדרון ועיר דוד',
    arrival: 'הגישה הרגלית לעמק היא מכיוון גת שמנים בצפון או מסביבת עיר דוד בדרום. לכניסה לעיר דוד הגיעו למרכז המבקרים מכיוון שער האשפות.',
    stay: 'מאזור הרובע היהודי והר ציון אפשר להתחיל את הביקור בצד הדרומי; תכננו מראש גם את העלייה בחזרה מן העמק.',
    note: 'הישארו על השבילים ובנקודות הצפייה המסומנות. בקדרון ובשלוחה יש מדרגות ושינויי גובה.',
  },
  old: {
    name: 'העיר העתיקה',
    arrival: 'היכנסו ברגל דרך שער העיר הקרוב ביותר ליעד. ממרכז העיר אפשר להתחיל בשער יפו; לבאים מגת שמנים שער האריות מחבר אל הרובע המוסלמי.',
    stay: 'לינה ליד שער יפו נוחה לכניסה לעיר העתיקה ברגל. אם הגעתם עם מזוודות, בקשו ממקום הלינה לתאר את הדרך מהמקום שבו יורדים מהרכב.',
    note: 'השאירו מעבר פנוי בסמטאות. באזורי פולחן פעלו לפי הוראות המקום לגבי לבוש וצילום.',
  },
  zion: {
    name: 'הר ציון',
    arrival: 'מן העיר העתיקה צאו דרך שער ציון. אם מגיעים מחוץ לחומות, כוונו תחילה לרחבת הר ציון ומשם המשיכו אל היעד לפי המפה.',
    stay: 'לינה באזור שער יפו או הרובע הארמני מאפשרת לשלב את הר ציון בסיור רגלי בעיר העתיקה.',
    note: 'שלבו הפסקה בין אתרי ההר לפני הירידה למדרון המזרחי. בכנסיות ובאולמות תפילה שמרו על שקט.',
  },
};

export const sources = {
  cic: { url: 'https://www.cicts.org/our-services/', name: 'מרכז המידע הנוצרי · שעות ביקור' },
  tour: { url: 'https://www.cicts.org/jerusalem-tour/', name: 'מרכז המידע הנוצרי · מדריך ירושלים' },
  parks: { url: 'https://en.parks.org.il/reserve-park/jerusalem-walls-city-of-david-national-park', name: 'רשות הטבע והגנים · גן לאומי סובב חומות ירושלים' },
  david: { url: 'https://cityofdavid.org.il/en/sites/city-of-david-national-park-eng/', name: 'עיר דוד · מסלולים וכרטיסים' },
  siloam: { url: 'https://cityofdavid.org.il/en/product/entrance-to-siloam-pool/', name: 'עיר דוד · שעות וכרטיסים לבריכת השילוח' },
  walls: { url: 'https://whc.unesco.org/en/list/148/', name: 'אונסק״ו · העיר העתיקה וחומות ירושלים' },
  tower: { url: 'https://www.tod.org.il/en/faqs/', name: 'מוזיאון מגדל דוד · שעות וכרטיסים' },
  quarter: { url: 'https://www.rova-yehudi.org.il/', name: 'הרובע היהודי · מידע למבקרים' },
  wall: { url: 'https://thekotel.org/he/', name: 'הקרן למורשת הכותל המערבי · מידע למבקרים' },
};

type Photo = {
  src: string;
  width: number;
  height: number;
  source: string;
  credit: string;
  license: string;
  licenseUrl: string;
};

type Place = {
  slug: string;
  name: string;
  mapName: string;
  group: keyof typeof groups;
  reference: string;
  source: keyof typeof sources;
  operator: string;
  hours: string;
  admission: string;
  history: string;
  route: string;
  photoTip: string;
  photo: Photo | null;
  rating: { value: number; count: number; url: string; source: string } | null;
};

type VisitDetails = {
  entry: string;
  mapArea: string;
  architecture: string;
  background: string;
  kind: string;
  tagline: string;
  tip: string;
  arrival: string;
  photoSpot: string;
  questions: { question: string; answer: string }[];
};

const detailsBySlug: Record<string, VisitDetails | undefined> = guideDetails;
export const places = (entries as Place[]).map((place) => {
  const details = detailsBySlug[place.slug];
  if (!details) throw new Error('Missing visitor details for ' + place.slug);
  return { ...place, details };
});
export const placePath = (slug: string) => '/nearby/' + slug + '/';
export const placeMap = (place: (typeof places)[number]) => {
  const name = place.mapName.replace(/,? Jerusalem\b/i, '').split(',')[0];
  const query = [name, place.details.mapArea, 'Jerusalem'].join(', ');
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
};
