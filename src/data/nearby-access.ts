const publicRealm = 'https://www.pami.co.il/en/maintenance-and-operation/';
const parks = 'https://en.parks.org.il/reserve-park/jerusalem-walls-city-of-david-national-park/';
const outdoorView = {
  hours: 'התצפית על המצבה היא באור יום משביל הקדרון. פעלו לפי סימון השביל ומחסומים במקום.',
  admission: 'הצפייה מהשביל הציבורי בעמק חופשית. מסלול ביקור בעיר דוד מוסדר בנפרד.',
  url: parks,
};
const cityGate = {
  hours: 'זהו מעבר ציבורי להולכי רגל בחומת העיר העתיקה. באירועים ובימי חג עברו לפי הכוונת השטח.',
  admission: 'המעבר הציבורי בשער חופשי.',
  url: publicRealm,
};

type VisitAccess = {
  hours?: string;
  admission?: string;
  admissionUrl?: string;
  url: string;
};

export const nearbyAccess: Record<string, VisitAccess | undefined> = {
  'dominus-flevit': {
    admission: 'הכניסה לכנסייה חופשית.',
    admissionUrl: 'https://www.elal.com/magazine/en/portfolio-items/travel/jerusalem/churches-in-jerusalem/',
    url: 'https://www.cicts.org/our-services/',
  },
  cenacle: {
    admission: 'הכניסה לחדר הסעודה האחרונה חופשית.',
    admissionUrl: 'https://visitpalestine.ps/destinations/jerusalem-2/jerusalem-religious-and-historical-sites/cenacle-2/',
    url: 'https://www.cicts.org/our-services/',
  },
  'saint-peter-gallicantu': {
    admission: 'רוכשים כרטיס בקופה שבכניסה למתחם.',
    url: 'https://www.stpeter-gallicantu.org/Prepare-your-visit.html?lang=en',
  },
  'mount-of-olives-lookout': {
    hours: 'הרחבה פתוחה לציבור ללא שער כניסה. לתצפית ולהליכה במדרון הגיעו באור יום.',
    admission: 'הכניסה לרחבת התצפית חופשית.',
    url: 'https://www.jerusalemlocal.com/directory/mount-of-olives-observation-point',
  },
  'absalom-tomb': outdoorView,
  'zechariah-tomb': outdoorView,
  'benei-hezir': outdoorView,
  'lions-gate': cityGate,
  'damascus-gate': cityGate,
  'herods-gate': cityGate,
  'new-gate': cityGate,
  'jaffa-gate': cityGate,
  'zion-gate': cityGate,
  'via-dolorosa': {
    hours: 'אפשר ללכת בסמטאות הציבוריות. לתחנות שבתוך כנסיות ומתחמים יש שעות ביקור נפרדות.',
    admission: 'ההליכה ברחוב חופשית. ביקורים במתחמים שבצד הדרך פועלים לפי תנאי הכניסה שלהם.',
    url: 'https://www.cicts.org/jerusalem-tour/',
  },
  'ecce-homo': {
    hours: 'את הקשת רואים מן הסמטה הציבורית. למתחם הליתוסטרוטוס הסמוך מפורסמות שעות 08:00–17:00 מדי יום, וביום שישי הטוב הוא מיועד לתפילה.',
    admission: 'הצפייה בקשת מהרחוב חופשית. לביקור בחללים שבתוך המנזר, פנו למרכז המבקרים של המתחם.',
    url: 'https://www.eccehomopilgrimhouse.com/litho',
  },
  'holy-sepulchre': {
    hours: 'לפי הקוסטודיה: אוקטובר–מרץ 04:00–19:00 מדי יום, אפריל–אוגוסט 05:00–21:00, ספטמבר 05:00–20:30. בחגים חל לוח מיוחד.',
    url: 'https://www.custodia.org/en/sanctuaries/basilica-of-the-holy-sepulchre/',
  },
  'redeemer-church': {
    hours: 'האולם והמגדל פתוחים שני–שבת 10:00–17:00. בראשון ובחגים המתוארים בלוח הקהילה, הכנסייה פתוחה לפולחן בלבד.',
    admission: 'לעלייה למגדל, פנו לקופה בכניסה ובחרו בכרטיס המתאים לביקור.',
    url: 'https://www.evangelisch-in-jerusalem.org/en/oeffnungszeiten/',
  },
  'tower-of-david': {
    hours: 'ראשון 12:00–17:00, שני ורביעי–חמישי 09:00–17:00, שלישי 09:00–20:00, שישי–שבת 09:00–15:00. כניסה אחרונה שעה לפני הסגירה.',
    url: 'https://www.tod.org.il/en/faqs/',
  },
  cardo: {
    hours: 'את העמודים אפשר לראות מן המקטע הציבורי. למעברים המסחריים ולסיורים הסמוכים יש שעות נפרדות.',
    admission: 'התצפית על העמודים מן הרחוב חופשית. סיור מודרך בכמה מאתרי הרובע מוזמן בנפרד.',
    url: 'https://travelrova.co.il/information/',
  },
  hurva: {
    hours: 'ראשון–חמישי 09:00–17:00, שישי בתיאום מראש. הכניסה האחרונה לאתרי החברה היא כ־40 דקות לפני הסגירה.',
    admission: 'ביקור עצמאי: 24 ש״ח למבוגר, 20 ש״ח לסטודנט ו־12 ש״ח לילד בגילי 5–18, לחייל או לגמלאי לפי מחירון המפעיל.',
    url: 'https://travelrova.co.il/information/',
  },
  'western-wall': {
    hours: 'רחבת התפילה פתוחה מדי יום, בכל שעות היממה. לסיור במנהרות מזמינים מועד נפרד.',
    url: 'https://thekotel.org/en/visitor_information/directions/',
  },
};
