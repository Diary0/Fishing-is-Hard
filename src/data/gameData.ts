import {
  CharacterAppearance,
  ClothingItem,
  ClothingSlot,
  FishSpecies,
  GearUpgradeTier,
  LocationId,
  LocationInfo,
  Rarity,
  SaveData,
  TimeOfDay,
  WeatherType,
} from '../types/game';

export const SAVE_STORAGE_KEY = 'huzurlu_olta_save_v1';

export const RARITY_META: Record<
  Rarity,
  {
    label: string;
    color: string;
    bgClass: string;
    textClass: string;
    borderClass: string;
    starCount: number;
  }
> = {
  common: {
    label: 'Sıradan',
    color: '#6e7b74',
    bgClass: 'bg-[#e6ece8]',
    textClass: 'text-[#394a41]',
    borderClass: 'border-[#8fa396]',
    starCount: 1,
  },
  rare: {
    label: 'Nadir',
    color: '#2b6cb0',
    bgClass: 'bg-[#dcebfa]',
    textClass: 'text-[#1c4b7a]',
    borderClass: 'border-[#5a94cc]',
    starCount: 2,
  },
  epic: {
    label: 'Epik',
    color: '#7e3ea8',
    bgClass: 'bg-[#efe1fa]',
    textClass: 'text-[#5a2480]',
    borderClass: 'border-[#a56ad1]',
    starCount: 3,
  },
  legendary: {
    label: 'Efsanevi',
    color: '#b87414',
    bgClass: 'bg-[#fceec8]',
    textClass: 'text-[#7c4b07]',
    borderClass: 'border-[#d6962c]',
    starCount: 4,
  },
};

export const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: 'Sabah',
  sunset: 'Gün Batımı',
  night: 'Gece',
};

export const WEATHER_LABELS: Record<WeatherType, string> = {
  clear: 'Açık',
  rain: 'Yağmurlu',
};

export const SLOT_LABELS: Record<ClothingSlot, string> = {
  hat: 'Şapka',
  top: 'Üst',
  bottom: 'Alt',
  shoes: 'Ayakkabı',
};

export const SKIN_TONES = [
  { id: 'porcelain', name: 'Açık Buğday', hex: '#f7d5ba', shadow: '#dda985' },
  { id: 'peach', name: 'Sıcak Şeftali', hex: '#ecc09b', shadow: '#cc9267' },
  { id: 'honey', name: 'Bal Rengi', hex: '#d49b6a', shadow: '#ad7244' },
  { id: 'bronze', name: 'Bronz', hex: '#a86c43', shadow: '#804c29' },
  { id: 'espresso', name: 'Koyu Kahve', hex: '#6e4228', shadow: '#4d2b18' },
];

export const HAIR_STYLES = [
  { id: 0, name: 'Kısa Dalgalı' },
  { id: 1, name: 'Uzun Düz' },
  { id: 2, name: 'Sevimli Topuz' },
  { id: 3, name: 'Küt Bob' },
  { id: 4, name: 'Kıvırcık' },
  { id: 5, name: 'At Kuyruğu' },
  { id: 6, name: 'İkili Topuz' },
];

export const HAIR_COLORS = [
  { id: 'chestnut', name: 'Kestane', hex: '#5a3420', highlight: '#7a4b30' },
  { id: 'raven', name: 'Kuzguni', hex: '#26232a', highlight: '#45414d' },
  { id: 'honeyblonde', name: 'Altın Sarısı', hex: '#d8a448', highlight: '#efd181' },
  { id: 'auburn', name: 'Kızıl Bakır', hex: '#a84428', highlight: '#cf6444' },
  { id: 'silver', name: 'Gümüş Gri', hex: '#a5b0ba', highlight: '#d2dce4' },
  { id: 'moss', name: 'Yosun Yeşili', hex: '#436e55', highlight: '#659678' },
];

export const LOCATIONS: LocationInfo[] = [
  {
    id: 'lake',
    name: 'Sakin Göl',
    unlockLevel: 1,
    subtitle: 'Nilüferler ve sazlıkların arasında huzurlu sular',
    description:
      'Güneşin sazlıkların arasından süzüldüğü, nilüfer yapraklarıyla kaplı durgun bir göl. Yeni başlayan balıkçılar için eşsiz bir başlangıç noktası.',
    themeColor: '#3f8a7c',
  },
  {
    id: 'river',
    name: 'Kristal Nehir',
    unlockLevel: 3,
    subtitle: 'Çam ormanlarının içinden akan berrak akıntı',
    description:
      'Yosunlu kayaların etrafından köpürerek akan serin dağ suları. Çevik alabalıklar ve nadir nehir devleri burada saklanır.',
    themeColor: '#3b7fa8',
  },
  {
    id: 'coral',
    name: 'Mercan Koyu',
    unlockLevel: 6,
    subtitle: 'Turkuaz sular ve rengârenk tropikal resifler',
    description:
      'Sıcak güneş ışığının su altındaki mercanları aydınlattığı egzotik bir koy. Renkli resif balıkları gün batımında büyüleyici görünür.',
    themeColor: '#1f9aa3',
  },
  {
    id: 'deepsea',
    name: 'Sisli Açık Deniz',
    unlockLevel: 10,
    subtitle: 'Deniz fenerinin ışığında derin okyanus gizemleri',
    description:
      'Uzaklardaki deniz fenerinin sisleri yardığı, geceleri yakamozların parladığı derin sular. Yalnızca en sabırlı kaptanlar efsaneleri yakalayabilir.',
    themeColor: '#2c4170',
  },
];

export const FISH_SPECIES: FishSpecies[] = [
  // ============ 1. SAKİN GÖL ============
  {
    id: 'sazan',
    name: 'Sazan',
    locationId: 'lake',
    rarity: 'common',
    minSize: 22,
    maxSize: 55,
    baseGold: 16,
    baseXp: 14,
    behavior: 'steady',
    difficulty: 0.25,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Sakin göllerin sabırlı ve tombul sakini. Genellikle nilüferlerin gölgesinde ağır ağır dolaşır.',
    hint: 'Sakin Göl’de günün her saati oltaya gelir.',
    colors: { primary: '#b57b42', secondary: '#825229', accent: '#d9a462', belly: '#e8cfa6' },
    shape: 'carp',
  },
  {
    id: 'levrek',
    name: 'Levrek',
    locationId: 'lake',
    rarity: 'common',
    minSize: 18,
    maxSize: 46,
    baseGold: 22,
    baseXp: 18,
    behavior: 'steady',
    difficulty: 0.32,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Zeytin yeşili sırtı ve koyu çizgileriyle sazlıkların arasında pusuya yatan çevik bir göl balığı.',
    hint: 'Sakin Göl’de her hava koşulunda bulunabilir.',
    colors: { primary: '#5c7c48', secondary: '#364d2a', accent: '#8ca868', belly: '#dce3c5' },
    shape: 'bass',
  },
  {
    id: 'gunes_baligi',
    name: 'Güneş Balığı',
    locationId: 'lake',
    rarity: 'rare',
    minSize: 14,
    maxSize: 30,
    baseGold: 42,
    baseXp: 32,
    behavior: 'floater',
    difficulty: 0.44,
    timePreference: ['morning', 'sunset'],
    weatherPreference: 'any',
    lore: 'Pulları sabah güneşinde kehribar gibi parlar. Su yüzeyine yakın yüzmeyi pek sever.',
    hint: 'Sakin Göl’de Sabah ve Gün Batımı saatlerinde sık görülür.',
    colors: { primary: '#e38a2d', secondary: '#b8501c', accent: '#f7ca4f', belly: '#fce69c' },
    shape: 'sunfish',
  },
  {
    id: 'altin_sazan',
    name: 'Altın Sazan',
    locationId: 'lake',
    rarity: 'epic',
    minSize: 35,
    maxSize: 72,
    baseGold: 88,
    baseXp: 62,
    behavior: 'darting',
    difficulty: 0.62,
    timePreference: ['sunset', 'morning'],
    weatherPreference: 'any',
    lore: 'Köy hikâyelerinde şans getirdiğine inanılan parlak altın pullu sazan. Gün batımında gölü ışıldatır.',
    hint: 'Sakin Göl’de özellikle Gün Batımı saatlerinde şansını dene.',
    colors: { primary: '#f0b82e', secondary: '#c47b14', accent: '#fff08a', belly: '#fff6c4' },
    shape: 'carp',
  },
  {
    id: 'gol_canavari_yavrusu',
    name: 'Göl Canavarı Yavrusu',
    locationId: 'lake',
    rarity: 'legendary',
    minSize: 65,
    maxSize: 135,
    baseGold: 185,
    baseXp: 120,
    behavior: 'chaotic',
    difficulty: 0.78,
    timePreference: ['night'],
    weatherPreference: 'rain',
    lore: 'Sadece yağmurlu gecelerde yüzeye yaklaşan meraklı ve sevimli bir göl efsanesi. Oltayı kemirmeyi oyun sanır!',
    hint: 'Sakin Göl’de Gece veya Yağmurlu havada ortaya çıkar.',
    colors: { primary: '#39807c', secondary: '#215254', accent: '#7cd9c6', belly: '#bfe8d8' },
    shape: 'monster',
  },

  // ============ 2. KRİSTAL NEHİR ============
  {
    id: 'alabalik',
    name: 'Alabalık',
    locationId: 'river',
    rarity: 'common',
    minSize: 20,
    maxSize: 48,
    baseGold: 32,
    baseXp: 26,
    behavior: 'steady',
    difficulty: 0.36,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Berrak akıntıların benekli prensi. Soğuk ve temiz nehir sularından başka yerde yaşamaz.',
    hint: 'Kristal Nehir’de her zaman yakalanabilir.',
    colors: { primary: '#698f7c', secondary: '#3e5e50', accent: '#e07a6c', belly: '#e3e8df' },
    shape: 'trout',
  },
  {
    id: 'somon',
    name: 'Somon',
    locationId: 'river',
    rarity: 'common',
    minSize: 38,
    maxSize: 82,
    baseGold: 40,
    baseXp: 32,
    behavior: 'floater',
    difficulty: 0.42,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Akıntıya karşı yılmadan yüzen güçlü bir gezgin. Gümüşi pulları nehir ışığında parıldar.',
    hint: 'Kristal Nehir’de her saatte oltaya vurabilir.',
    colors: { primary: '#839eb0', secondary: '#4d6678', accent: '#e38074', belly: '#d8e2e8' },
    shape: 'salmon',
  },
  {
    id: 'yayin_baligi',
    name: 'Yayın Balığı',
    locationId: 'river',
    rarity: 'rare',
    minSize: 50,
    maxSize: 120,
    baseGold: 68,
    baseXp: 50,
    behavior: 'sinker',
    difficulty: 0.54,
    timePreference: ['night', 'sunset'],
    weatherPreference: 'any',
    lore: 'Uzun bıyıklarıyla nehrin dibindeki taşları yoklayan ağırbaşlı bir dev. Aşağı doğru güçlüce asılır.',
    hint: 'Kristal Nehir’de Gün Batımı, Gece veya Yağmurlu havalarda daha aktiftir.',
    colors: { primary: '#565c52', secondary: '#353a32', accent: '#8c9481', belly: '#b5baa8' },
    shape: 'catfish',
  },
  {
    id: 'gumus_turna',
    name: 'Gümüş Turna',
    locationId: 'river',
    rarity: 'epic',
    minSize: 48,
    maxSize: 105,
    baseGold: 125,
    baseXp: 85,
    behavior: 'darting',
    difficulty: 0.68,
    timePreference: ['morning'],
    weatherPreference: 'rain',
    lore: 'Ok gibi fırlayan gümüşi gövdesiyle nehrin en hızlı avcısı. Ani hamlelerine dikkat etmek gerekir.',
    hint: 'Kristal Nehir’de Sabah veya Yağmurlu havalarda ortaya çıkar.',
    colors: { primary: '#9db4bd', secondary: '#5e7680', accent: '#d9eef5', belly: '#eef7fa' },
    shape: 'pike',
  },
  {
    id: 'kristal_mersin',
    name: 'Kristal Mersin Balığı',
    locationId: 'river',
    rarity: 'legendary',
    minSize: 90,
    maxSize: 195,
    baseGold: 260,
    baseXp: 165,
    behavior: 'chaotic',
    difficulty: 0.84,
    timePreference: ['night'],
    weatherPreference: 'rain',
    lore: 'Sırtındaki zırh plakaları tıpkı nehir kristalleri gibi ışığı kırar. Kadim bir nehir koruyucusudur.',
    hint: 'Kristal Nehir’de Gece veya Yağmur altında görünür.',
    colors: { primary: '#63b8d6', secondary: '#2f6d8c', accent: '#c9f6ff', belly: '#e3f9ff' },
    shape: 'sturgeon',
  },

  // ============ 3. MERCAN KOYU ============
  {
    id: 'palyaco_baligi',
    name: 'Palyaço Balığı',
    locationId: 'coral',
    rarity: 'common',
    minSize: 8,
    maxSize: 18,
    baseGold: 48,
    baseXp: 40,
    behavior: 'floater',
    difficulty: 0.42,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Turuncu-beyaz çizgileriyle mercan anemonlarının arasında neşeyle saklambaç oynar.',
    hint: 'Mercan Koyu’nda günün her saatinde bulunur.',
    colors: { primary: '#f06b24', secondary: '#2b201c', accent: '#ffffff', belly: '#ff9c54' },
    shape: 'clownfish',
  },
  {
    id: 'kirpi_baligi',
    name: 'Kirpi Balığı',
    locationId: 'coral',
    rarity: 'common',
    minSize: 14,
    maxSize: 32,
    baseGold: 56,
    baseXp: 46,
    behavior: 'sinker',
    difficulty: 0.48,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Şaşırdığında minik bir balon gibi şişen sevimli bir resif sakini. Dikenlerine nazik davranmalı.',
    hint: 'Mercan Koyu’nda her koşulda oltaya takılabilir.',
    colors: { primary: '#d9b968', secondary: '#967432', accent: '#f7e49e', belly: '#fbf4d4' },
    shape: 'puffer',
  },
  {
    id: 'denizati',
    name: 'Denizatı',
    locationId: 'coral',
    rarity: 'rare',
    minSize: 10,
    maxSize: 24,
    baseGold: 95,
    baseXp: 72,
    behavior: 'floater',
    difficulty: 0.58,
    timePreference: ['morning', 'sunset'],
    weatherPreference: 'any',
    lore: 'Kuyruğunu yosunlara dolayıp dalgalarla dans eden zarif bir deniz mücevheri.',
    hint: 'Mercan Koyu’nda Sabah ve Gün Batımı ışığında ortaya çıkar.',
    colors: { primary: '#e8a238', secondary: '#b06417', accent: '#ffde7d', belly: '#fae0a2' },
    shape: 'seahorse',
  },
  {
    id: 'muren',
    name: 'Müren',
    locationId: 'coral',
    rarity: 'epic',
    minSize: 70,
    maxSize: 165,
    baseGold: 168,
    baseXp: 118,
    behavior: 'darting',
    difficulty: 0.74,
    timePreference: ['night'],
    weatherPreference: 'any',
    lore: 'Gündüzleri mercan kovuklarında uyuklar, gece olunca zümrüt yeşili gövdesiyle resifte süzülür.',
    hint: 'Mercan Koyu’nda özellikle Gece saatlerinde yakalanır.',
    colors: { primary: '#569c50', secondary: '#2f6331', accent: '#b7e35b', belly: '#92bf6f' },
    shape: 'eel',
  },
  {
    id: 'gokkusagi_vatozu',
    name: 'Gökkuşağı Vatozu',
    locationId: 'coral',
    rarity: 'legendary',
    minSize: 85,
    maxSize: 180,
    baseGold: 340,
    baseXp: 215,
    behavior: 'chaotic',
    difficulty: 0.88,
    timePreference: ['sunset'],
    weatherPreference: 'any',
    lore: 'Geniş kanatlarında gün batımının tüm renklerini taşıyan efsanevi vatoz. Suyun altında adeta uçar.',
    hint: 'Mercan Koyu’nda Gün Batımı vaktinde kendini gösterir.',
    colors: { primary: '#d15a9d', secondary: '#4d4196', accent: '#6be6d5', belly: '#fcd48b' },
    shape: 'ray',
  },

  // ============ 4. SİSLİ AÇIK DENİZ ============
  {
    id: 'fener_baligi',
    name: 'Fener Balığı',
    locationId: 'deepsea',
    rarity: 'common',
    minSize: 28,
    maxSize: 64,
    baseGold: 78,
    baseXp: 64,
    behavior: 'sinker',
    difficulty: 0.56,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Başındaki parlayan feneriyle karanlık sularda yolunu bulur. Sisli gecelerde ışığı uzaktan seçilir.',
    hint: 'Sisli Açık Deniz’de her zaman bulunur, geceleri daha parlaktır.',
    colors: { primary: '#49456b', secondary: '#292642', accent: '#ffe66d', belly: '#69658f' },
    shape: 'angler',
  },
  {
    id: 'kilic_baligi',
    name: 'Kılıç Balığı',
    locationId: 'deepsea',
    rarity: 'rare',
    minSize: 110,
    maxSize: 240,
    baseGold: 135,
    baseXp: 98,
    behavior: 'darting',
    difficulty: 0.7,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Açık denizlerin keskin burunlu şövalyesi. Oltaya takıldığında dalgaları yararak yarışır.',
    hint: 'Sisli Açık Deniz’de her saatte oltana gelebilir.',
    colors: { primary: '#396b9e', secondary: '#1f3f63', accent: '#9bcdf5', belly: '#d9ecfa' },
    shape: 'swordfish',
  },
  {
    id: 'dev_kalamar',
    name: 'Dev Kalamar',
    locationId: 'deepsea',
    rarity: 'epic',
    minSize: 150,
    maxSize: 340,
    baseGold: 225,
    baseXp: 155,
    behavior: 'sinker',
    difficulty: 0.8,
    timePreference: ['night'],
    weatherPreference: 'rain',
    lore: 'Derin okyanusun kızıl hayaleti. Uzun dokunaçlarıyla oltayı derinlere çekmeye çalışır.',
    hint: 'Sisli Açık Deniz’de Gece veya Yağmurlu havalarda yükselir.',
    colors: { primary: '#b53f4b', secondary: '#73212c', accent: '#f2949c', belly: '#f0bcc0' },
    shape: 'squid',
  },
  {
    id: 'ay_isigi_denizanasi',
    name: 'Ay Işığı Denizanası',
    locationId: 'deepsea',
    rarity: 'epic',
    minSize: 32,
    maxSize: 75,
    baseGold: 245,
    baseXp: 170,
    behavior: 'floater',
    difficulty: 0.78,
    timePreference: ['night'],
    weatherPreference: 'any',
    lore: 'Yakamozlarla aynı ritimde ışıldayan yarı saydam bir gece harikası. Sessizce dalgalara kapılır.',
    hint: 'Sisli Açık Deniz’de yalnızca Gece vakti ışıldar.',
    colors: { primary: '#7be3f5', secondary: '#3a8ab5', accent: '#e6fcff', belly: '#b5f3ff' },
    shape: 'jellyfish',
  },
  {
    id: 'kadim_leviathan',
    name: 'Kadim Leviathan',
    locationId: 'deepsea',
    rarity: 'legendary',
    minSize: 320,
    maxSize: 580,
    baseGold: 520,
    baseXp: 320,
    behavior: 'chaotic',
    difficulty: 0.94,
    timePreference: ['night'],
    weatherPreference: 'rain',
    lore: 'Deniz feneri bekçilerinin fısıltıyla andığı okyanusun kadim efendisi. Pullarında yıldız ışığı taşır.',
    hint: 'Sisli Açık Deniz’de Gece veya Yağmurlu fırtınalarda ortaya çıkar.',
    colors: { primary: '#2d638a', secondary: '#142c47', accent: '#75ffd6', belly: '#87c4db' },
    shape: 'leviathan',
  },
];

export const GEAR_UPGRADES: {
  rod: GearUpgradeTier[];
  reel: GearUpgradeTier[];
  bait: GearUpgradeTier[];
} = {
  rod: [
    {
      level: 1,
      name: 'Bambu Olta',
      description: 'Hafif ve güvenilir başlangıç oltası.',
      price: 0,
      statLabel: 'Yakalama Alanı: %26',
    },
    {
      level: 2,
      name: 'Meşe Olta',
      description: 'Esnek meşe gövde ile daha geniş kontrol.',
      price: 90,
      statLabel: 'Yakalama Alanı: %31',
    },
    {
      level: 3,
      name: 'Gümüş Olta',
      description: 'Dengeli ağırlığı sayesinde yeşil bar büyür.',
      price: 220,
      statLabel: 'Yakalama Alanı: %36',
    },
    {
      level: 4,
      name: 'Karbon Olta',
      description: 'Hızlı tepki veren profesyonel olta kamışı.',
      price: 440,
      statLabel: 'Yakalama Alanı: %41',
    },
    {
      level: 5,
      name: 'Mercan Olta',
      description: 'Deniz ustalığının simgesi, çok geniş yakalama alanı.',
      price: 780,
      statLabel: 'Yakalama Alanı: %46',
    },
    {
      level: 6,
      name: 'Yıldız Işığı Oltası',
      description: 'Efsanevi balıkları bile zahmetsizce takip eder.',
      price: 1350,
      statLabel: 'Yakalama Alanı: %52',
    },
  ],
  reel: [
    {
      level: 1,
      name: 'Ahşap Makara',
      description: 'Klasik el yapımı ahşap sarım makarası.',
      price: 0,
      statLabel: 'İlerleme Kaybı: Normal',
    },
    {
      level: 2,
      name: 'Pirinç Makara',
      description: 'Balık kaçarken ilerleme daha yavaş düşer.',
      price: 85,
      statLabel: 'Kayıp Azaltma: %16',
    },
    {
      level: 3,
      name: 'Çelik Makara',
      description: 'Güçlü dişlilerle misinayı gergin tutar.',
      price: 210,
      statLabel: 'Kayıp Azaltma: %30',
    },
    {
      level: 4,
      name: 'Hassas Makara',
      description: 'Hızlı sarım ve düşük ilerleme kaybı sağlar.',
      price: 420,
      statLabel: 'Kayıp Azaltma: %42',
    },
    {
      level: 5,
      name: 'Türbin Makara',
      description: 'Büyük balıklara karşı üstün direnç sunar.',
      price: 740,
      statLabel: 'Kayıp Azaltma: %54',
    },
    {
      level: 6,
      name: 'Kadim Makara',
      description: 'Misina neredeyse hiç gevşemez, efsanevi sarım.',
      price: 1280,
      statLabel: 'Kayıp Azaltma: %66',
    },
  ],
  bait: [
    {
      level: 1,
      name: 'Ekmek İçi',
      description: 'Göl balıklarının sevdiği sade yem.',
      price: 0,
      statLabel: 'Nadir Şansı: +0%',
    },
    {
      level: 2,
      name: 'Bahçe Solucanı',
      description: 'Nadir balıkların ilgisini çeker.',
      price: 80,
      statLabel: 'Nadir Şansı: +22%',
    },
    {
      level: 3,
      name: 'Parlak Böcek',
      description: 'Su altında ışıldayarak epik balıkları çağırır.',
      price: 200,
      statLabel: 'Nadir Şansı: +45%',
    },
    {
      level: 4,
      name: 'Gümüş Kaşık',
      description: 'Parıltısı güçlü ve nadir türleri cezbeder.',
      price: 410,
      statLabel: 'Nadir Şansı: +70%',
    },
    {
      level: 5,
      name: 'Mercan İncisi',
      description: 'Epik ve efsanevi balıkların karşı koyamadığı yem.',
      price: 720,
      statLabel: 'Nadir Şansı: +100%',
    },
    {
      level: 6,
      name: 'Ay Işığı Yemi',
      description: 'Efsanevi türleri bulma şansını zirveye taşır.',
      price: 1250,
      statLabel: 'Nadir Şansı: +140%',
    },
  ],
};

export const CLOTHING_ITEMS: ClothingItem[] = [
  // === ŞAPKALAR (Hats) ===
  {
    id: 'hat_straw',
    name: 'Hasır Şapka',
    slot: 'hat',
    price: 45,
    description: 'Güneşli göl sabahlarının vazgeçilmez hasır şapkası.',
  },
  {
    id: 'hat_beanie',
    name: 'Kırmızı Bere',
    slot: 'hat',
    price: 95,
    description: 'Serin nehir esintilerinde kulakları sımsıcak tutar.',
  },
  {
    id: 'hat_rain',
    name: 'Sarı Balıkçı Şapkası',
    slot: 'hat',
    price: 165,
    description: 'Yağmurlu havalarda su geçirmeyen klasik şapka.',
    requiredLevel: 2,
  },
  {
    id: 'hat_frog',
    name: 'Kurbağa Şapkası',
    slot: 'hat',
    price: 310,
    description: 'Üzerinde iki sevimli gözü olan şanslı kurbağa şapkası.',
    requiredSpeciesCount: 6,
  },
  {
    id: 'hat_captain',
    name: 'Kaptan Şapkası',
    slot: 'hat',
    price: 560,
    description: 'Altın çapalı, açık denizlere yakışan şık kaptan şapkası.',
    requiredLevel: 6,
  },
  {
    id: 'hat_star',
    name: 'Yıldızlı Büyücü Şapkası',
    slot: 'hat',
    price: 890,
    description: 'Usta koleksiyonculara özel gece göğü desenli şapka.',
    requiredSpeciesCount: 14,
  },

  // === ÜSTLER (Tops) ===
  {
    id: 'top_striped',
    name: 'Çizgili Tişört',
    slot: 'top',
    price: 0,
    description: 'Denizci ruhlu, rahat pamuklu çizgili tişört.',
    starter: true,
  },
  {
    id: 'top_sweater',
    name: 'Mavi Kazak',
    slot: 'top',
    price: 110,
    description: 'Yumuşacık örgü dokusuyla huzurlu akşamlar için.',
  },
  {
    id: 'top_flannel',
    name: 'Oduncu Gömleği',
    slot: 'top',
    price: 190,
    description: 'Kristal Nehir kıyısındaki çam ormanlarına pek yakışır.',
    requiredLevel: 2,
  },
  {
    id: 'top_raincoat',
    name: 'Sarı Yağmurluk',
    slot: 'top',
    price: 300,
    description: 'Düğmeli, su geçirmez neşeli sarı yağmurluk.',
    requiredLevel: 4,
  },
  {
    id: 'top_captain',
    name: 'Kaptan Ceketi',
    slot: 'top',
    price: 540,
    description: 'Altın düğmeli lacivert denizci kaptan ceketi.',
    requiredLevel: 7,
  },
  {
    id: 'top_cloak',
    name: 'Yakamoz Pelerini',
    slot: 'top',
    price: 840,
    description: 'Gece sularında hafifçe parıldayan denizci pelerini.',
    requiredSpeciesCount: 12,
  },

  // === ALTLAR (Bottoms) ===
  {
    id: 'bottom_jeans',
    name: 'Kot Pantolon',
    slot: 'bottom',
    price: 0,
    description: 'Her tekne yolculuğuna uygun dayanıklı kot pantolon.',
    starter: true,
  },
  {
    id: 'bottom_shorts',
    name: 'Kahverengi Şort',
    slot: 'bottom',
    price: 85,
    description: 'Sıcak yaz günleri ve Mercan Koyu için ferah şort.',
  },
  {
    id: 'bottom_skirt',
    name: 'Pileli Etek',
    slot: 'bottom',
    price: 160,
    description: 'Esintiyle hafifçe savrulan şık lacivert pileli etek.',
    requiredLevel: 2,
  },
  {
    id: 'bottom_overalls',
    name: 'Balıkçı Tulumu',
    slot: 'bottom',
    price: 340,
    description: 'Geniş cepli, askılı klasik göl balıkçısı tulumu.',
    requiredLevel: 5,
  },
  {
    id: 'bottom_sailor',
    name: 'Beyaz Denizci Pantolonu',
    slot: 'bottom',
    price: 500,
    description: 'Kaptan ceketiyle kusursuz uyum sağlayan beyaz pantolon.',
    requiredLevel: 8,
  },

  // === AYAKKABILAR (Shoes) ===
  {
    id: 'shoes_sneakers',
    name: 'Bez Ayakkabı',
    slot: 'shoes',
    price: 0,
    description: 'Hafif ve rahat günlük bez ayakkabı.',
    starter: true,
  },
  {
    id: 'shoes_sandals',
    name: 'Sandalet',
    slot: 'shoes',
    price: 75,
    description: 'Sıcak havalarda ayakları ferah tutan hasır sandalet.',
  },
  {
    id: 'shoes_leather',
    name: 'Deri Bot',
    slot: 'shoes',
    price: 195,
    description: 'Kaymaz tabanlı, sağlam kahverengi deri bot.',
    requiredLevel: 3,
  },
  {
    id: 'shoes_rainboots',
    name: 'Sarı Çizme',
    slot: 'shoes',
    price: 295,
    description: 'Su sıçramalarına karşı tam koruma sağlayan parlak çizme.',
    requiredLevel: 4,
  },
  {
    id: 'shoes_captain',
    name: 'Kaptan Çizmesi',
    slot: 'shoes',
    price: 470,
    description: 'Altın tokalı parlak siyah denizci çizmesi.',
    requiredLevel: 7,
  },
];

export function getXpForNextLevel(level: number): number {
  return Math.floor(45 + (level - 1) * 38 + Math.pow(level - 1, 1.55) * 14);
}

export function getRodBarHeight(rodLevel: number): number {
  // Returns fraction of minigame track (0.26 to 0.52)
  const heights = [0.26, 0.31, 0.36, 0.41, 0.46, 0.52];
  return heights[Math.max(0, Math.min(heights.length - 1, rodLevel - 1))];
}

export function getReelDecayMultiplier(reelLevel: number): number {
  const mults = [1.0, 0.84, 0.7, 0.58, 0.46, 0.34];
  return mults[Math.max(0, Math.min(mults.length - 1, reelLevel - 1))];
}

export function getBaitRarityBonus(baitLevel: number): number {
  const bonuses = [0, 0.22, 0.45, 0.7, 1.0, 1.4];
  return bonuses[Math.max(0, Math.min(bonuses.length - 1, baitLevel - 1))];
}

export function selectFishForCatch(
  locationId: LocationId,
  timeOfDay: TimeOfDay,
  weather: WeatherType,
  baitLevel: number
): FishSpecies {
  const pool = FISH_SPECIES.filter((f) => f.locationId === locationId);
  const bonus = getBaitRarityBonus(baitLevel);

  const weights = pool.map((fish) => {
    let baseWeight =
      fish.rarity === 'common'
        ? 54
        : fish.rarity === 'rare'
          ? 24 * (1 + bonus * 0.75)
          : fish.rarity === 'epic'
            ? 11 * (1 + bonus * 1.1)
            : 4.5 * (1 + bonus * 1.45);

    const timeMatches =
      fish.timePreference === 'any' || fish.timePreference.includes(timeOfDay);
    const weatherMatches =
      fish.weatherPreference === 'any' || fish.weatherPreference === weather;

    if (fish.rarity === 'legendary') {
      // Legendary spawns if either preferred time OR preferred weather matches (or very slim chance otherwise so players aren't hard-locked)
      if (timeMatches && weatherMatches) {
        baseWeight *= 1.85;
      } else if (timeMatches || (fish.weatherPreference === 'rain' && weather === 'rain')) {
        baseWeight *= 1.25;
      } else {
        baseWeight *= 0.08;
      }
    } else if (fish.rarity === 'epic') {
      if (timeMatches && weatherMatches) {
        baseWeight *= 1.45;
      } else if (timeMatches || (fish.weatherPreference === 'rain' && weather === 'rain')) {
        baseWeight *= 1.0;
      } else {
        baseWeight *= 0.22;
      }
    } else if (fish.rarity === 'rare') {
      if (timeMatches && weatherMatches) {
        baseWeight *= 1.3;
      } else {
        baseWeight *= 0.5;
      }
    }

    return Math.max(0.2, baseWeight);
  });

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let roll = Math.random() * totalWeight;
  for (let i = 0; i < pool.length; i++) {
    roll -= weights[i];
    if (roll <= 0) {
      return pool[i];
    }
  }
  return pool[0];
}

export const DEFAULT_APPEARANCE: CharacterAppearance = {
  gender: 'male',
  skinTone: SKIN_TONES[1].hex,
  hairStyle: 0,
  hairColor: HAIR_COLORS[0].hex,
};

export function createInitialSaveData(): SaveData {
  return {
    gold: 50,
    xp: 0,
    level: 1,
    currentLocation: 'lake',
    appearance: { ...DEFAULT_APPEARANCE },
    appearanceSet: false,
    ownedClothing: ['top_striped', 'bottom_jeans', 'shoes_sneakers'],
    equippedWardrobe: {
      hat: null,
      top: 'top_striped',
      bottom: 'bottom_jeans',
      shoes: 'shoes_sneakers',
    },
    gear: {
      rod: 1,
      reel: 1,
      bait: 1,
    },
    encyclopedia: {},
    totalCaught: 0,
    muted: false,
  };
}
