export type PhoneBrand =
  | 'iPhone'
  | 'Samsung'
  | 'Xiaomi / Redmi'
  | 'Honor'
  | 'Google Pixel'
  | 'Aksessuar';

export type CaseStyle =
  | 'Shaffof'
  | 'Silikon Soft-touch'
  | 'Zarbaga chidamli'
  | 'Charm / Karbon'
  | 'MagSafe'
  | 'Aksessuar';

export interface Product {
  id: string;
  name: string;
  brand: PhoneBrand;
  supportedModels: string[];
  style: CaseStyle;
  category: 'case' | 'accessory';
  price: number;
  image: string;
  shortDesc: string;
  highlights: [string, string, string];
  colors: string[];
  tag?: string;
}

export interface StoreConfig {
  storeName: string;
  promoText: string;
  address: string;
  hours: string;
  delivery: string;
  payments: string;
  contact: string;
}

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  storeName: "G'ilof Studio",
  promoText: "2 ta chexol xarid qilsangiz, 9D himoya oynasi BEPUL (yoki 3-chexolga 50% chegirma)",
  address: "Toshkent sh., Malika savdo majmuasi, A-blok, 14-do'kon",
  hours: "Har kuni 10:00 dan 21:00 gacha",
  delivery: "Toshkent bo'ylab 1–2 soatda (Yandex kuryer), viloyatlarga BTS/Fargo orqali 1–2 kunda",
  payments: "Naqd, Click, Payme, Uzum",
  contact: "+998 90 123 45 67 · @gilof_studio_uz",
};

export const POPULAR_PHONE_MODELS: string[] = [
  'iPhone 16 Pro Max',
  'iPhone 16 Pro',
  'iPhone 16',
  'iPhone 15 Pro Max',
  'iPhone 15 Pro',
  'iPhone 15',
  'iPhone 14 Pro',
  'iPhone 13',
  'Samsung S24 Ultra',
  'Samsung S24+',
  'Samsung S24',
  'Samsung S23 Ultra',
  'Samsung A55',
  'Xiaomi 14 Ultra',
  'Xiaomi 14',
  'Redmi Note 13 Pro',
  'Honor 200 Pro',
  'Honor 200',
  'Honor Magic 6 Pro',
  'Google Pixel 9 Pro',
  'Google Pixel 9',
  'Google Pixel 8 Pro',
];

export const HERO_IMAGE = '/src/assets/images/hero_phone_cases_1797090406338.jpg';

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'crystal-magsafe-iphone',
    name: 'Crystal MagSafe Anti-Yellowing',
    brand: 'iPhone',
    supportedModels: [
      'iPhone 16 Pro Max',
      'iPhone 16 Pro',
      'iPhone 16',
      'iPhone 15 Pro Max',
      'iPhone 15 Pro',
      'iPhone 15',
      'iPhone 14 Pro',
      'iPhone 13',
    ],
    style: 'Shaffof',
    category: 'case',
    price: 165000,
    image: '/src/assets/images/case_clear_magsafe_1797090406634.jpg',
    shortDesc:
      "Telefonning asl rangini to'liq ochib beradigan, vaqt o'tishi bilan sarg'aymaydigan qattiq akril va kuchli N52 MagSafe magnitli g'ilof.",
    highlights: [
      'Kamera linzalari va ekran chetidan 1.2 mm balandroq himoya ramkasi',
      "Tugmalari yumshoq bosiladi, qattiq akril orqasi sarg'aymaydi",
      'Burchaklarida zarba yutuvchi havo yostiqchalari va qulay ushlash',
    ],
    colors: ['Shaffof (Kristall)', 'Tutunli shaffof'],
    tag: 'Ommabop',
  },
  {
    id: 'velvet-silicone-iphone',
    name: 'Soft-Touch Zamshli Silikon MagSafe',
    brand: 'iPhone',
    supportedModels: [
      'iPhone 16 Pro Max',
      'iPhone 16 Pro',
      'iPhone 16',
      'iPhone 15 Pro Max',
      'iPhone 15 Pro',
      'iPhone 15',
      'iPhone 14 Pro',
      'iPhone 13',
    ],
    style: 'Silikon Soft-touch',
    category: 'case',
    price: 145000,
    image: '/src/assets/images/case_silicone_soft_1797090407124.jpg',
    shortDesc:
      "Qo'lda ipakdek mayin turadigan, ichki qismi telefon korpusini tirnalishdan asrovchi yumshoq zamsh (mikrofibra) qoplamali silikon g'ilof.",
    highlights: [
      'Kamera bloki va ekran atrofida ko‘tarilgan yumshoq himoya borti',
      "Rangi o'chmaydigan suyuq silikon, tugmalari yengil va aniq bosiladi",
      "Qo'lda sirpanmaydi, ichki zamsh qatlami changdan qirilishni oldini oladi",
    ],
    colors: ['To‘q ko‘k (Slate)', 'Qora mat', 'Zaytun yashil', 'Qumrang'],
    tag: 'Eng ko‘p sotilgan',
  },
  {
    id: 'executive-carbon-iphone',
    name: 'Aramid Karbon & Charm MagSafe',
    brand: 'iPhone',
    supportedModels: [
      'iPhone 16 Pro Max',
      'iPhone 16 Pro',
      'iPhone 15 Pro Max',
      'iPhone 15 Pro',
      'iPhone 15',
      'iPhone 14 Pro',
    ],
    style: 'Charm / Karbon',
    category: 'case',
    price: 245000,
    image: '/src/assets/images/case_leather_carbon_1797090408215.jpg',
    shortDesc:
      "Klassik va biznes uslubini xush ko'ruvchilar uchun o'ta yupqa charm va to'qilgan karbon kombinatsiyasi, anodlangan metall tugmalar bilan.",
    highlights: [
      'Metall kamera halqasi va ekran qirrasidan baland himoya',
      'Alyuminiy tugmalar bosilishi aniq va mustahkam',
      "Qo'lda qalinlashmaydi, MagSafe hamyon va quvvatlagichni mahkam ushlaydi",
    ],
    colors: ['Qora karbon-charm', 'To‘q jigarrang'],
    tag: 'Biznes uslub',
  },
  {
    id: 'armor-shield-samsung',
    name: 'Brone Armor Pro — Samsung Flagman',
    brand: 'Samsung',
    supportedModels: [
      'Samsung S24 Ultra',
      'Samsung S24+',
      'Samsung S24',
      'Samsung S23 Ultra',
      'Samsung A55',
    ],
    style: 'Zarbaga chidamli',
    category: 'case',
    price: 175000,
    image: '/src/assets/images/case_armor_rugged_1797090407891.jpg',
    shortDesc:
      "Ekstremal sharoit va kundalik tushib ketishlardan maksimal himoya qiluvchi burchaklari kuchaytirilgan ikki qavatli brone g'ilof.",
    highlights: [
      'S24 Ultra kameralari uchun chuqurlashtirilgan 1.5 mm zarba borti',
      'Taktil relefli tugmalar va chizilishga chidamli mat tekstura',
      "Yon qirralarida sirpanishga qarshi maxsus grip chiziqlari",
    ],
    colors: ['Grafit qora', 'Titan kulrang'],
    tag: 'Maksimal himoya',
  },
  {
    id: 'magsafe-silicone-samsung',
    name: 'Samsung Soft-Touch MagSafe Silikon',
    brand: 'Samsung',
    supportedModels: [
      'Samsung S24 Ultra',
      'Samsung S24+',
      'Samsung S24',
      'Samsung S23 Ultra',
      'Samsung A55',
    ],
    style: 'MagSafe',
    category: 'case',
    price: 155000,
    image: '/src/assets/images/case_silicone_soft_1797090407124.jpg',
    shortDesc:
      "Samsung Galaxy modellari uchun o'rnatilgan MagSafe magnit halqasi va ichki zamshli qoplamaga ega nafis kundalik chexol.",
    highlights: [
      'S-Pen va ekran egri chetlariga xalaqit bermaydigan ko‘tarilgan bort',
      'Yumshoq bosiladigan tugmalar va dog‘ qolmaydigan mat yuza',
      'Simsiz quvvatlash va magnitli avtomobil ushlagichlarga to‘liq mos',
    ],
    colors: ['To‘q ko‘k', 'Qora', 'Kumushrang kulrang'],
  },
  {
    id: 'clear-acrylic-xiaomi',
    name: 'Xiaomi & Redmi Crystal Anti-Shock',
    brand: 'Xiaomi / Redmi',
    supportedModels: ['Xiaomi 14 Ultra', 'Xiaomi 14', 'Redmi Note 13 Pro'],
    style: 'Shaffof',
    category: 'case',
    price: 120000,
    image: '/src/assets/images/case_clear_magsafe_1797090406634.jpg',
    shortDesc:
      "Xiaomi va Redmi kameralarining katta modulini to'liq o'rab turuvchi tiniq shaffof akril chexol — telefon dizaynini yashirmaydi.",
    highlights: [
      'Leica kamera bloki uchun alohida ko‘tarilgan himoya cheti',
      "Sarg'ayishga qarshi UV-qoplama va yengil bosiladigan tugmalar",
      'Yupqa profiliga qaramay burchaklari zarbani yumshatadi',
    ],
    colors: ['Shaffof'],
  },
  {
    id: 'honor-carbon-executive',
    name: 'Honor Karbon Slim & MagSafe',
    brand: 'Honor',
    supportedModels: ['Honor 200 Pro', 'Honor 200', 'Honor Magic 6 Pro'],
    style: 'Charm / Karbon',
    category: 'case',
    price: 160000,
    image: '/src/assets/images/case_leather_carbon_1797090408215.jpg',
    shortDesc:
      "Honor flagmanlari uchun yengil, barmoq izi qoldirmaydigan teksturaga ega va kamera oroli atrofini mustahkam himoyalovchi g'ilof.",
    highlights: [
      'Honor kamera oynasi va displey chetidan balandroq himoya',
      "Yillar davomida rangi o'chmaydigan aramid tekstura",
      "Qo'lda qulay joylashadi va cho'ntakdan chiqarishda sirpanmaydi",
    ],
    colors: ['Qora karbon', 'Mat ko‘k'],
  },
  {
    id: 'pixel-armor-magsafe',
    name: 'Google Pixel Armor MagSafe',
    brand: 'Google Pixel',
    supportedModels: ['Google Pixel 9 Pro', 'Google Pixel 9', 'Google Pixel 8 Pro'],
    style: 'Zarbaga chidamli',
    category: 'case',
    price: 170000,
    image: '/src/assets/images/case_armor_rugged_1797090407891.jpg',
    shortDesc:
      "Pixel'ning o'ziga xos kamera panelini to'liq himoya qiluvchi, MagSafe magnitli va zarbaga chidamli zamonaviy chexol.",
    highlights: [
      'Pixel kamera panelini to‘liq qoplovchi baland himoya ramkasi',
      'Qarsillamay yumshoq bosiladigan aniq yon tugmalar',
      'Sirpanmas mat yonbosh va burchaklarda zarba yutuvchi himoya',
    ],
    colors: ['Obsidian qora', 'Tutunli kulrang'],
  },
  {
    id: 'privacy-glass-9d',
    name: '9D Antishpion (Privacy) Himoya Oynasi',
    brand: 'Aksessuar',
    supportedModels: POPULAR_PHONE_MODELS,
    style: 'Aksessuar',
    category: 'accessory',
    price: 75000,
    image: '/src/assets/images/accessories_bundle_kit_1797090407752.jpg',
    shortDesc:
      "Yon tarafdan qaraganda ekranni qoraytirib maxfiylikni saqlovchi, 9H qattiqlikdagi to'liq qoplamali temperli himoya oynasi.",
    highlights: [
      '28° burchakdan yon tomondagi begona nigohlarni to‘sadi',
      'Oleofob qoplama — barmoq izi va yog‘ dog‘larini kamaytiradi',
      'Chexollar bilan mos keladi, chetlaridan ko‘chib ketmaydi',
    ],
    colors: ['Antishpion (Qora ramka)', 'Tiniq 9D (Shaffof)'],
    tag: 'To‘plam uchun zarur',
  },
  {
    id: 'camera-lens-rings',
    name: 'Kamera Linzalari Himoya Halqalari (Sapphire)',
    brand: 'Aksessuar',
    supportedModels: [
      'iPhone 16 Pro Max',
      'iPhone 16 Pro',
      'iPhone 16',
      'iPhone 15 Pro Max',
      'iPhone 15 Pro',
      'iPhone 15',
      'Samsung S24 Ultra',
      'Samsung S23 Ultra',
    ],
    style: 'Aksessuar',
    category: 'accessory',
    price: 65000,
    image: '/src/assets/images/accessories_bundle_kit_1797090407752.jpg',
    shortDesc:
      "Har bir kamera obyektivini alohida qoplaydigan safir qoplamali alyuminiy halqalar — surat sifatini pasaytirmaydi.",
    highlights: [
      '99.9% yorug‘lik o‘tkazuvchanlik, tungi suratda chaqmoq (flash) bermaydi',
      'Alyuminiy qirra zarbadan linza shishasini saqlaydi',
      'Telefonning asl rangiga mos titan va qora tuslar',
    ],
    colors: ['Titan rang', 'Qora', 'Kumush'],
  },
  {
    id: 'magsafe-powerbank-5000',
    name: 'MagSafe Slim Poverbank 5000 mAh',
    brand: 'Aksessuar',
    supportedModels: POPULAR_PHONE_MODELS,
    style: 'MagSafe',
    category: 'accessory',
    price: 320000,
    image: '/src/assets/images/accessories_bundle_kit_1797090407752.jpg',
    shortDesc:
      "MagSafe'li chexol ustidan mahkam yopishadigan, simsiz 15W va USB-C 20W tez quvvat beruvchi ixcham poverbank.",
    highlights: [
      'Qalinligi atigi 9 mm — telefon orqasida noqulaylik tug‘dirmaydi',
      'Kuchli N52 magnitlari harakat paytida ham tushib ketmaydi',
      'Qizib ketishdan himoyalovchi aqlli kontroller',
    ],
    colors: ['Oq mat', 'Titan kulrang'],
  },
  {
    id: 'fast-charger-35w-kit',
    name: 'Original 35W GaN Tez Zaryadlovchi + Kabel',
    brand: 'Aksessuar',
    supportedModels: POPULAR_PHONE_MODELS,
    style: 'Aksessuar',
    category: 'accessory',
    price: 210000,
    image: '/src/assets/images/accessories_bundle_kit_1797090407752.jpg',
    shortDesc:
      "30 daqiqada 55% gacha quvvatlaydigan ixcham 35W GaN adapter va uzilib ketmaydigan to'qilgan USB-C kabel to'plami.",
    highlights: [
      'Batareya sog‘lig‘ini (Battery Health) saqlovchi kuchlanish nazorati',
      'iPhone 15/16, Samsung Super Fast Charging va Xiaomi modellarga mos',
      'To‘qilgan neylon kabel bukilishga chidamli',
    ],
    colors: ['Oq (1.5 m kabel)'],
  },
];

export function formatUzs(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} so'm`;
}
