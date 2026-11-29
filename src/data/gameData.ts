import {
  CharacterAppearance,
  ClothingItem,
  ClothingSlot,
  FishSpecies,
  GearCategory,
  GearInventory,
  GearItemDefinition,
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
    difficultyMultiplier: 1.0,
    difficultyLabel: 'Zorluk: Sakin',
    subtitle: 'Nilüferler ve sazlıkların arasında huzurlu sular',
    description:
      'Güneşin sazlıkların arasından süzüldüğü, nilüfer yapraklarıyla kaplı durgun bir göl. Yeni başlayan balıkçılar için eşsiz bir başlangıç noktası.',
    themeColor: '#3f8a7c',
  },
  {
    id: 'river',
    name: 'Kristal Nehir',
    unlockLevel: 3,
    difficultyMultiplier: 1.22,
    difficultyLabel: 'Zorluk: Orta',
    subtitle: 'Çam ormanlarının içinden akan berrak akıntı',
    description:
      'Yosunlu kayaların etrafından köpürerek akan serin dağ suları. Çevik alabalıklar ve nadir nehir devleri burada saklanır.',
    themeColor: '#3b7fa8',
  },
  {
    id: 'coral',
    name: 'Mercan Koyu',
    unlockLevel: 6,
    difficultyMultiplier: 1.42,
    difficultyLabel: 'Zorluk: Zor',
    subtitle: 'Turkuaz sular ve rengârenk tropikal resifler',
    description:
      'Sıcak güneş ışığının su altındaki mercanları aydınlattığı egzotik bir koy. Renkli resif balıkları gün batımında büyüleyici görünür.',
    themeColor: '#1f9aa3',
  },
  {
    id: 'deepsea',
    name: 'Sisli Açık Deniz',
    unlockLevel: 10,
    difficultyMultiplier: 1.62,
    difficultyLabel: 'Zorluk: Usta',
    subtitle: 'Deniz fenerinin ışığında derin okyanus gizemleri',
    description:
      'Uzaklardaki deniz fenerinin sisleri yardığı, geceleri yakamozların parladığı derin sular. Yalnızca en sabırlı kaptanlar efsaneleri yakalayabilir.',
    themeColor: '#2c4170',
  },
  {
    id: 'swamp',
    name: 'Gizemli Bataklık',
    unlockLevel: 14,
    difficultyMultiplier: 1.78,
    difficultyLabel: 'Zorluk: Çok Zor',
    subtitle: 'Salkım söğütlerin gölgesinde parlayan yosunlu sular',
    description:
      'Sarkan yosunlar, ışıldayan bataklık mantarları ve yeşil-altın ateş böcekleriyle dolu puslu bir bataklık. Kadim ve gizemli canlılar burada gizlenir.',
    themeColor: '#346957',
  },
  {
    id: 'fjord',
    name: 'Buzul Fiyordu',
    unlockLevel: 18,
    difficultyMultiplier: 1.94,
    difficultyLabel: 'Zorluk: Efsane',
    subtitle: 'Kuzey ışıklarının altında buz kütleleriyle dolu fiyort',
    description:
      'Karlı dağların çevrelediği berrak buz suları ve geceleri gökyüzünde dans eden Kuzey Işıkları. Soğuk suların çevik efsaneleri burada yaşar.',
    themeColor: '#4c98b8',
  },
  {
    id: 'volcano',
    name: 'Volkanik Lagün',
    unlockLevel: 22,
    difficultyMultiplier: 2.12,
    difficultyLabel: 'Zorluk: Zirve',
    subtitle: 'Obsidyen kayalıklar ve parlayan lav damarlarının sıcak suları',
    description:
      'Sönmeyen volkanik uçurumların lav ışığını yansıtan derin obsidyen lagün. Yalnızca en usta balıkçılar ateşin içindeki efsaneleri alt edebilir.',
    themeColor: '#b84426',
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

  // ============ 5. GİZEMLİ BATAKLIK (Lv. 14) ============
  {
    id: 'bataklik_yayin',
    name: 'Bataklık Yayın Balığı',
    locationId: 'swamp',
    rarity: 'common',
    minSize: 45,
    maxSize: 110,
    baseGold: 105,
    baseXp: 82,
    behavior: 'sinker',
    difficulty: 0.62,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Yosunlu köklerin arasında ağırbaşlıca gezinen kalın bıyıklı bir bataklık sakini. Çamurlu dipleri pek sever.',
    hint: 'Gizemli Bataklık’ta günün her saatinde oltaya gelir.',
    colors: { primary: '#495c48', secondary: '#28362a', accent: '#8ca870', belly: '#b3bfa1' },
    shape: 'catfish',
  },
  {
    id: 'benekli_kurbaga_baligi',
    name: 'Benekli Kurbağa Balığı',
    locationId: 'swamp',
    rarity: 'common',
    minSize: 16,
    maxSize: 38,
    baseGold: 118,
    baseXp: 90,
    behavior: 'steady',
    difficulty: 0.66,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Zümrüt benekli tombul gövdesiyle su altı yosunlarının arasında kusursuzca kamufle olur.',
    hint: 'Gizemli Bataklık’ta her hava koşulunda bulunabilir.',
    colors: { primary: '#568049', secondary: '#2e4a2b', accent: '#d6e36b', belly: '#c9d99a' },
    shape: 'frogfish',
  },
  {
    id: 'zumrut_yilan_baligi',
    name: 'Zümrüt Yılan Balığı',
    locationId: 'swamp',
    rarity: 'rare',
    minSize: 75,
    maxSize: 170,
    baseGold: 185,
    baseXp: 132,
    behavior: 'darting',
    difficulty: 0.74,
    timePreference: ['sunset', 'night'],
    weatherPreference: 'any',
    lore: 'Salkım söğüt köklerinin arasında zümrüt bir kurdele gibi kıvrılarak yüzen çevik avcı.',
    hint: 'Gizemli Bataklık’ta Gün Batımı ve Gece vakti daha sık görülür.',
    colors: { primary: '#2d8f68', secondary: '#164d3b', accent: '#8cf5b8', belly: '#9ee0ba' },
    shape: 'eel',
  },
  {
    id: 'hayalet_kedi_baligi',
    name: 'Hayalet Kedi Balığı',
    locationId: 'swamp',
    rarity: 'epic',
    minSize: 55,
    maxSize: 130,
    baseGold: 310,
    baseXp: 215,
    behavior: 'floater',
    difficulty: 0.82,
    timePreference: ['night'],
    weatherPreference: 'rain',
    lore: 'Ay ışığında neredeyse şeffaf görünen solgun silüetiyle bataklık sislerinin içinden süzülür.',
    hint: 'Gizemli Bataklık’ta Gece veya Yağmurlu havalarda ortaya çıkar.',
    colors: { primary: '#95d6cf', secondary: '#457a7c', accent: '#e6fffb', belly: '#c9f2ee' },
    shape: 'ghostcat',
  },
  {
    id: 'kadim_bataklik_ejderi',
    name: 'Kadim Bataklık Ejderi',
    locationId: 'swamp',
    rarity: 'legendary',
    minSize: 210,
    maxSize: 420,
    baseGold: 680,
    baseXp: 420,
    behavior: 'chaotic',
    difficulty: 0.92,
    timePreference: ['night', 'sunset'],
    weatherPreference: 'rain',
    lore: 'Sırtı ışıldayan yosunlarla kaplı, bataklığın bin yıllık koruyucusu. Onu görmek büyük bir onur sayılır.',
    hint: 'Gizemli Bataklık’ta Gün Batımı, Gece veya Yağmur altında görünür.',
    colors: { primary: '#2e6e58', secondary: '#14382f', accent: '#a8ff6e', belly: '#75b58d' },
    shape: 'swampdragon',
  },

  // ============ 6. BUZUL FİYORDU (Lv. 18) ============
  {
    id: 'kutup_morinasi',
    name: 'Kutup Morinası',
    locationId: 'fjord',
    rarity: 'common',
    minSize: 30,
    maxSize: 72,
    baseGold: 145,
    baseXp: 112,
    behavior: 'sinker',
    difficulty: 0.68,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Buz kütlelerinin altındaki soğuk akıntılara meydan okuyan dayanıklı kuzey morinası.',
    hint: 'Buzul Fiyordu’nda her saatte oltaya gelir.',
    colors: { primary: '#698fa8', secondary: '#355066', accent: '#b8e0f5', belly: '#ddeef7' },
    shape: 'cod',
  },
  {
    id: 'buzul_ringasi',
    name: 'Buzul Ringası',
    locationId: 'fjord',
    rarity: 'common',
    minSize: 18,
    maxSize: 40,
    baseGold: 160,
    baseXp: 122,
    behavior: 'darting',
    difficulty: 0.72,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Gümüşi mavi pulları buz kristalleri gibi ışıldayan, sürüler hâlinde hızla yüzen zarif fiyort balığı.',
    hint: 'Buzul Fiyordu’nda günün her saatinde bulunabilir.',
    colors: { primary: '#7ebad9', secondary: '#3e6e94', accent: '#e3f8ff', belly: '#f0fbff' },
    shape: 'herring',
  },
  {
    id: 'gumus_kuzey_somonu',
    name: 'Gümüş Kuzey Somonu',
    locationId: 'fjord',
    rarity: 'rare',
    minSize: 55,
    maxSize: 118,
    baseGold: 245,
    baseXp: 175,
    behavior: 'floater',
    difficulty: 0.78,
    timePreference: ['morning', 'sunset'],
    weatherPreference: 'any',
    lore: 'Kuzey denizlerinin buzlu sularında güçlenen, parlak gümüşi zırhlı asil bir somon türü.',
    hint: 'Buzul Fiyordu’nda Sabah ve Gün Batımı saatlerinde sık rastlanır.',
    colors: { primary: '#a8c8db', secondary: '#54738a', accent: '#e89ba8', belly: '#e8f4fa' },
    shape: 'salmon',
  },
  {
    id: 'kristal_buz_vatozu',
    name: 'Kristal Buz Vatozu',
    locationId: 'fjord',
    rarity: 'epic',
    minSize: 95,
    maxSize: 205,
    baseGold: 395,
    baseXp: 270,
    behavior: 'floater',
    difficulty: 0.85,
    timePreference: ['night'],
    weatherPreference: 'any',
    lore: 'Buzdan yontulmuş gibi görünen yarı saydam kanatlarıyla gece sularında sessizce süzülür.',
    hint: 'Buzul Fiyordu’nda yalnızca Gece vakti yüzeye yaklaşır.',
    colors: { primary: '#80e2f7', secondary: '#377ea8', accent: '#f0feff', belly: '#ccf7ff' },
    shape: 'iceray',
  },
  {
    id: 'aurora_leviathani',
    name: 'Aurora Leviathanı',
    locationId: 'fjord',
    rarity: 'legendary',
    minSize: 340,
    maxSize: 640,
    baseGold: 860,
    baseXp: 540,
    behavior: 'chaotic',
    difficulty: 0.94,
    timePreference: ['night'],
    weatherPreference: 'any',
    lore: 'Kuzey Işıklarının tüm renklerini pullarında taşıyan efsanevi buz ejderi. Yüzeye çıktığında gökyüzü parlar.',
    hint: 'Buzul Fiyordu’nda Gece vakti Kuzey Işıkları altında ortaya çıkar.',
    colors: { primary: '#49a8c9', secondary: '#363b8a', accent: '#75ffbd', belly: '#c4f8ff' },
    shape: 'auroraleviathan',
  },

  // ============ 7. VOLKANİK LAGÜN (Lv. 22) ============
  {
    id: 'kul_levregi',
    name: 'Kül Levreği',
    locationId: 'volcano',
    rarity: 'common',
    minSize: 28,
    maxSize: 64,
    baseGold: 195,
    baseXp: 150,
    behavior: 'steady',
    difficulty: 0.74,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Sıcak volkanik akıntılara uyum sağlamış, duman grisi sırtı hafif kor renginde parlayan çevik levrek.',
    hint: 'Volkanik Lagün’de günün her saatinde yakalanabilir.',
    colors: { primary: '#5e565c', secondary: '#2e292e', accent: '#e3773b', belly: '#9e9296' },
    shape: 'bass',
  },
  {
    id: 'kor_pullu_sazan',
    name: 'Kor Pullu Sazan',
    locationId: 'volcano',
    rarity: 'common',
    minSize: 36,
    maxSize: 84,
    baseGold: 220,
    baseXp: 165,
    behavior: 'sinker',
    difficulty: 0.78,
    timePreference: 'any',
    weatherPreference: 'any',
    lore: 'Pulları sönmekte olan közler gibi sıcak turuncu parıltılar saçan iri bir lagün sazanı.',
    hint: 'Volkanik Lagün’de her koşulda oltaya vurabilir.',
    colors: { primary: '#c94c24', secondary: '#5e1f14', accent: '#ffba42', belly: '#f29f61' },
    shape: 'carp',
  },
  {
    id: 'obsidyen_muren',
    name: 'Obsidyen Müren',
    locationId: 'volcano',
    rarity: 'rare',
    minSize: 90,
    maxSize: 210,
    baseGold: 330,
    baseXp: 235,
    behavior: 'darting',
    difficulty: 0.84,
    timePreference: ['sunset', 'night'],
    weatherPreference: 'any',
    lore: 'Volkanik cam kadar parlak siyah derisinde incecik magma çizgileri parıldayan hızlı bir avcı.',
    hint: 'Volkanik Lagün’de Gün Batımı ve Gece saatlerinde daha aktiftir.',
    colors: { primary: '#2d2633', secondary: '#14101a', accent: '#ff5d2e', belly: '#4d3a45' },
    shape: 'eel',
  },
  {
    id: 'magma_fener_baligi',
    name: 'Magma Fener Balığı',
    locationId: 'volcano',
    rarity: 'epic',
    minSize: 42,
    maxSize: 96,
    baseGold: 520,
    baseXp: 350,
    behavior: 'sinker',
    difficulty: 0.88,
    timePreference: ['night'],
    weatherPreference: 'any',
    lore: 'Başındaki erimiş lav damlası gibi parlayan feneriyle gece karanlığında obsidyen suları aydınlatır.',
    hint: 'Volkanik Lagün’de özellikle Gece saatlerinde derinlerden yükselir.',
    colors: { primary: '#522222', secondary: '#260d10', accent: '#ffae33', belly: '#873626' },
    shape: 'angler',
  },
  {
    id: 'anka_ates_baligi',
    name: 'Anka Ateş Balığı',
    locationId: 'volcano',
    rarity: 'legendary',
    minSize: 135,
    maxSize: 290,
    baseGold: 1150,
    baseXp: 720,
    behavior: 'chaotic',
    difficulty: 0.96,
    timePreference: ['sunset', 'night'],
    weatherPreference: 'any',
    lore: 'Alevden kanatlı yüzgeçleri ve altın kor kuyruğuyla efsanelerde anlatılan ölümsüz ateş balığı.',
    hint: 'Volkanik Lagün’de Gün Batımı ve Gece vakti lav ışığında ortaya çıkar.',
    colors: { primary: '#e8431e', secondary: '#821414', accent: '#fff066', belly: '#ff9e38' },
    shape: 'phoenix',
  },
];

export const GEAR_CATEGORY_LABELS: Record<GearCategory, string> = {
  rod: 'Oltalar',
  hook: 'Kancalar',
  bait: 'Yemler',
};

export const GEAR_ITEMS: GearItemDefinition[] = [
  // ============ OLTALAR (RODS) ============
  {
    id: 'rod_wooden',
    category: 'rod',
    name: 'Ahşap Olta',
    description: 'Sakin göl suları için hafif ve dengeli başlangıç oltası.',
    tier: 1,
    buyPrice: 0,
    maxLevel: 5,
    upgradeBasePrice: 35,
    upgradePriceStep: 30,
    starter: true,
    color: '#a8733e',
    accentColor: '#d9a466',
    stats: {
      baseBarHeight: 0.25,
      barHeightPerLevel: 0.02,
      baseStability: 0.0,
      stabilityPerLevel: 0.04,
    },
  },
  {
    id: 'rod_carbon',
    category: 'rod',
    name: 'Karbon Olta',
    description: 'Esnek karbon gövdesiyle hızlı nehir akıntılarında rahat kontrol sunar.',
    tier: 2,
    buyPrice: 140,
    maxLevel: 5,
    upgradeBasePrice: 65,
    upgradePriceStep: 50,
    color: '#4f5d70',
    accentColor: '#9eb2c7',
    stats: {
      baseBarHeight: 0.32,
      barHeightPerLevel: 0.022,
      baseStability: 0.14,
      stabilityPerLevel: 0.05,
    },
  },
  {
    id: 'rod_coral',
    category: 'rod',
    name: 'Mercan Kamışı',
    description: 'Resif balıklarının ani kaçışlarını yumuşatan geniş yakalama alanı.',
    tier: 3,
    buyPrice: 340,
    maxLevel: 5,
    upgradeBasePrice: 110,
    upgradePriceStep: 80,
    color: '#e07263',
    accentColor: '#ffba9e',
    stats: {
      baseBarHeight: 0.38,
      barHeightPerLevel: 0.024,
      baseStability: 0.28,
      stabilityPerLevel: 0.055,
    },
  },
  {
    id: 'rod_deepsea',
    category: 'rod',
    name: 'Derin Deniz Oltası',
    description: 'Açık deniz devleri için üretilmiş ultra dengeli ve geniş profesyonel kamış.',
    tier: 4,
    buyPrice: 720,
    maxLevel: 5,
    upgradeBasePrice: 180,
    upgradePriceStep: 130,
    color: '#57cfe6',
    accentColor: '#c7faff',
    stats: {
      baseBarHeight: 0.45,
      barHeightPerLevel: 0.025,
      baseStability: 0.42,
      stabilityPerLevel: 0.06,
    },
  },
  {
    id: 'rod_willow',
    category: 'rod',
    name: 'Söğüt Kamışı',
    description: 'Gizemli Bataklık sularında üstün esneklik ve sarsılmaz denge sağlar.',
    tier: 5,
    buyPrice: 1250,
    maxLevel: 5,
    upgradeBasePrice: 260,
    upgradePriceStep: 180,
    color: '#639c5b',
    accentColor: '#c2f09c',
    stats: {
      baseBarHeight: 0.5,
      barHeightPerLevel: 0.02,
      baseStability: 0.54,
      stabilityPerLevel: 0.05,
    },
  },
  {
    id: 'rod_glacial',
    category: 'rod',
    name: 'Buzul Kristal Oltası',
    description: 'Geniş yakalama barı ve buz gibi keskin tepkisiyle fiyort efsanelerine hazır.',
    tier: 6,
    buyPrice: 2200,
    maxLevel: 5,
    upgradeBasePrice: 420,
    upgradePriceStep: 280,
    color: '#80e1ff',
    accentColor: '#f0fdff',
    stats: {
      baseBarHeight: 0.55,
      barHeightPerLevel: 0.02,
      baseStability: 0.64,
      stabilityPerLevel: 0.05,
    },
  },
  {
    id: 'rod_obsidian',
    category: 'rod',
    name: 'Obsidyen Usta Oltası',
    description: 'Volkanik camdan dövülmüş, en geniş alan ve kusursuz denge sunan zirve kamış.',
    tier: 7,
    buyPrice: 3800,
    maxLevel: 5,
    upgradeBasePrice: 680,
    upgradePriceStep: 420,
    color: '#42303d',
    accentColor: '#ff7d3b',
    stats: {
      baseBarHeight: 0.6,
      barHeightPerLevel: 0.02,
      baseStability: 0.74,
      stabilityPerLevel: 0.05,
    },
  },

  // ============ KANCALAR (HOOKS) ============
  {
    id: 'hook_bronze',
    category: 'hook',
    name: 'Bronz Kanca',
    description: 'Güvenilir el yapımı klasik başlangıç kancası.',
    tier: 1,
    buyPrice: 0,
    maxLevel: 5,
    upgradeBasePrice: 30,
    upgradePriceStep: 25,
    starter: true,
    color: '#b87a42',
    accentColor: '#e6b27a',
    stats: {
      baseFishCalm: 0.0,
      fishCalmPerLevel: 0.025,
      baseDecayReduction: 0.0,
      decayReductionPerLevel: 0.04,
      baseFillBoost: 0.0,
      fillBoostPerLevel: 0.03,
    },
  },
  {
    id: 'hook_steel',
    category: 'hook',
    name: 'Çelik Kanca',
    description: 'Balığın hırçın hamlelerini sakinleştirir, bar kaybını yavaşlatır.',
    tier: 2,
    buyPrice: 120,
    maxLevel: 5,
    upgradeBasePrice: 55,
    upgradePriceStep: 45,
    color: '#95abba',
    accentColor: '#dce8f2',
    stats: {
      baseFishCalm: 0.1,
      fishCalmPerLevel: 0.03,
      baseDecayReduction: 0.16,
      decayReductionPerLevel: 0.045,
      baseFillBoost: 0.1,
      fillBoostPerLevel: 0.035,
    },
  },
  {
    id: 'hook_gold',
    category: 'hook',
    name: 'Altın Kanca',
    description: 'Zorlu resif ve nehir balıklarında güçlü kavrama ve hızlı dolum.',
    tier: 3,
    buyPrice: 300,
    maxLevel: 5,
    upgradeBasePrice: 95,
    upgradePriceStep: 70,
    color: '#e8b338',
    accentColor: '#fff0a6',
    stats: {
      baseFishCalm: 0.2,
      fishCalmPerLevel: 0.035,
      baseDecayReduction: 0.3,
      decayReductionPerLevel: 0.05,
      baseFillBoost: 0.2,
      fillBoostPerLevel: 0.04,
    },
  },
  {
    id: 'hook_master',
    category: 'hook',
    name: 'Usta Kancası',
    description: 'En çevik efsaneleri bile sakinleştiren kadim usta kancası.',
    tier: 4,
    buyPrice: 650,
    maxLevel: 5,
    upgradeBasePrice: 160,
    upgradePriceStep: 115,
    color: '#63e3f2',
    accentColor: '#ffffff',
    stats: {
      baseFishCalm: 0.3,
      fishCalmPerLevel: 0.04,
      baseDecayReduction: 0.44,
      decayReductionPerLevel: 0.055,
      baseFillBoost: 0.3,
      fillBoostPerLevel: 0.05,
    },
  },
  {
    id: 'hook_emerald',
    category: 'hook',
    name: 'Zümrüt Kanca',
    description: 'Bataklık devlerinin ani çekişlerini yumuşatan zümrüt işli kanca.',
    tier: 5,
    buyPrice: 1150,
    maxLevel: 5,
    upgradeBasePrice: 240,
    upgradePriceStep: 165,
    color: '#3ca86e',
    accentColor: '#b3ffd8',
    stats: {
      baseFishCalm: 0.38,
      fishCalmPerLevel: 0.035,
      baseDecayReduction: 0.54,
      decayReductionPerLevel: 0.045,
      baseFillBoost: 0.38,
      fillBoostPerLevel: 0.045,
    },
  },
  {
    id: 'hook_arctic',
    category: 'hook',
    name: 'Kutup Çeliği Kancası',
    description: 'Dondurucu fiyort sularında balığı hızla yoran keskin kuzey çeliği.',
    tier: 6,
    buyPrice: 2050,
    maxLevel: 5,
    upgradeBasePrice: 390,
    upgradePriceStep: 260,
    color: '#8fcce0',
    accentColor: '#ffffff',
    stats: {
      baseFishCalm: 0.46,
      fishCalmPerLevel: 0.035,
      baseDecayReduction: 0.62,
      decayReductionPerLevel: 0.045,
      baseFillBoost: 0.48,
      fillBoostPerLevel: 0.045,
    },
  },
  {
    id: 'hook_magma',
    category: 'hook',
    name: 'Magma Dövme Kanca',
    description: 'Volkanik ateşle dövülmüş, en hırçın efsaneleri bile dizginleyen kanca.',
    tier: 7,
    buyPrice: 3500,
    maxLevel: 5,
    upgradeBasePrice: 620,
    upgradePriceStep: 390,
    color: '#d94b27',
    accentColor: '#ffd466',
    stats: {
      baseFishCalm: 0.54,
      fishCalmPerLevel: 0.035,
      baseDecayReduction: 0.7,
      decayReductionPerLevel: 0.045,
      baseFillBoost: 0.58,
      fillBoostPerLevel: 0.05,
    },
  },

  // ============ YEMLER (BAITS) ============
  {
    id: 'bait_worm',
    category: 'bait',
    name: 'Solucan Yemi',
    description: 'Tatlı ve tuzlu su balıklarının sevdiği klasik doğal yem.',
    tier: 1,
    buyPrice: 0,
    maxLevel: 5,
    upgradeBasePrice: 30,
    upgradePriceStep: 25,
    starter: true,
    color: '#d97c6c',
    accentColor: '#f5b3a6',
    stats: {
      baseRarityBonus: 0.0,
      rarityBonusPerLevel: 0.08,
      baseBiteSpeed: 0.0,
      biteSpeedPerLevel: 0.04,
    },
  },
  {
    id: 'bait_spoon',
    category: 'bait',
    name: 'Parlak Kaşık Yem',
    description: 'Su altında parıldayarak balıkları daha çabuk oltaya çeker.',
    tier: 2,
    buyPrice: 115,
    maxLevel: 5,
    upgradeBasePrice: 55,
    upgradePriceStep: 45,
    color: '#b8ccd9',
    accentColor: '#ffffff',
    stats: {
      baseRarityBonus: 0.3,
      rarityBonusPerLevel: 0.1,
      baseBiteSpeed: 0.14,
      biteSpeedPerLevel: 0.045,
    },
  },
  {
    id: 'bait_shrimp',
    category: 'bait',
    name: 'Karides Yemi',
    description: 'Nadir ve epik türlerin karşı koyamadığı iştah açıcı yem.',
    tier: 3,
    buyPrice: 290,
    maxLevel: 5,
    upgradeBasePrice: 95,
    upgradePriceStep: 70,
    color: '#f0824a',
    accentColor: '#ffd4a3',
    stats: {
      baseRarityBonus: 0.65,
      rarityBonusPerLevel: 0.12,
      baseBiteSpeed: 0.26,
      biteSpeedPerLevel: 0.05,
    },
  },
  {
    id: 'bait_crystal',
    category: 'bait',
    name: 'Efsanevi Kristal Yem',
    description: 'Büyüleyici parıltısıyla efsanevi balıkları hızla yüzeye çağırır.',
    tier: 4,
    buyPrice: 640,
    maxLevel: 5,
    upgradeBasePrice: 155,
    upgradePriceStep: 110,
    color: '#75e8ff',
    accentColor: '#f2fcff',
    stats: {
      baseRarityBonus: 1.1,
      rarityBonusPerLevel: 0.16,
      baseBiteSpeed: 0.38,
      biteSpeedPerLevel: 0.05,
    },
  },
  {
    id: 'bait_firefly',
    category: 'bait',
    name: 'Ateş Böceği Yemi',
    description: 'Bataklık karanlığında altın-yeşil parıldayarak nadir türleri çeker.',
    tier: 5,
    buyPrice: 1100,
    maxLevel: 5,
    upgradeBasePrice: 230,
    upgradePriceStep: 160,
    color: '#cde854',
    accentColor: '#ffffc2',
    stats: {
      baseRarityBonus: 1.55,
      rarityBonusPerLevel: 0.18,
      baseBiteSpeed: 0.45,
      biteSpeedPerLevel: 0.04,
    },
  },
  {
    id: 'bait_krill',
    category: 'bait',
    name: 'Buzul Karidesi',
    description: 'Soğuk fiyort sularının efsanelerini anında oltaya çağıran özel yem.',
    tier: 6,
    buyPrice: 1980,
    maxLevel: 5,
    upgradeBasePrice: 370,
    upgradePriceStep: 250,
    color: '#f090a8',
    accentColor: '#d9f8ff',
    stats: {
      baseRarityBonus: 2.05,
      rarityBonusPerLevel: 0.22,
      baseBiteSpeed: 0.52,
      biteSpeedPerLevel: 0.04,
    },
  },
  {
    id: 'bait_phoenix',
    category: 'bait',
    name: 'Anka Özü Yemi',
    description: 'Sönmeyen ateş özüyle efsanevi balık şansını ve vuruş hızını zirveye taşır.',
    tier: 7,
    buyPrice: 3400,
    maxLevel: 5,
    upgradeBasePrice: 600,
    upgradePriceStep: 380,
    color: '#ff6a2b',
    accentColor: '#fff082',
    stats: {
      baseRarityBonus: 2.65,
      rarityBonusPerLevel: 0.26,
      baseBiteSpeed: 0.58,
      biteSpeedPerLevel: 0.04,
    },
  },
];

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
    id: 'top_blouse',
    name: 'Pembe Bluz',
    slot: 'top',
    price: 0,
    description: 'Krem yakalı, yumuşak pastel pembe yazlık bluz.',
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
    id: 'bottom_skirt_starter',
    name: 'Kırmızı Pileli Etek',
    slot: 'bottom',
    price: 0,
    description: 'Göl esintisiyle salınan sevimli kırmızı pileli etek.',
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
    name: 'Lacivert Pileli Etek',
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
    id: 'shoes_flats',
    name: 'Kırmızı Babet',
    slot: 'shoes',
    price: 0,
    description: 'Bantlı ve zarif kırmızı günlük babet ayakkabı.',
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

export const MALE_STARTER_OUTFIT = {
  top: 'top_striped',
  bottom: 'bottom_jeans',
  shoes: 'shoes_sneakers',
} as const;

export const FEMALE_STARTER_OUTFIT = {
  top: 'top_blouse',
  bottom: 'bottom_skirt_starter',
  shoes: 'shoes_flats',
} as const;

export function getXpForNextLevel(level: number): number {
  return Math.floor(45 + (level - 1) * 38 + Math.pow(level - 1, 1.55) * 14);
}

export function getGearItemById(id: string): GearItemDefinition {
  return GEAR_ITEMS.find((item) => item.id === id) ?? GEAR_ITEMS[0];
}

export function getGearUpgradePrice(item: GearItemDefinition, currentLevel: number): number {
  const stepIdx = Math.max(0, currentLevel - 1);
  return item.upgradeBasePrice + stepIdx * item.upgradePriceStep;
}

export function getRodStatsForItem(item: GearItemDefinition, level: number) {
  const lvOffset = Math.max(0, Math.min(item.maxLevel, level) - 1);
  const barHeight = Math.min(
    0.7,
    (item.stats.baseBarHeight ?? 0.25) + lvOffset * (item.stats.barHeightPerLevel ?? 0.02)
  );
  const stability = Math.min(
    0.95,
    (item.stats.baseStability ?? 0) + lvOffset * (item.stats.stabilityPerLevel ?? 0.04)
  );
  return { barHeight, stability };
}

export function getHookStatsForItem(item: GearItemDefinition, level: number) {
  const lvOffset = Math.max(0, Math.min(item.maxLevel, level) - 1);
  const fishCalm = Math.min(
    0.7,
    (item.stats.baseFishCalm ?? 0) + lvOffset * (item.stats.fishCalmPerLevel ?? 0.025)
  );
  const decayReduction = Math.min(
    0.88,
    (item.stats.baseDecayReduction ?? 0) + lvOffset * (item.stats.decayReductionPerLevel ?? 0.04)
  );
  const fillBoost = Math.min(
    0.85,
    (item.stats.baseFillBoost ?? 0) + lvOffset * (item.stats.fillBoostPerLevel ?? 0.03)
  );
  return {
    fishCalm,
    fishAgilityMultiplier: 1 - fishCalm,
    decayReduction,
    decayMultiplier: 1 - decayReduction,
    fillBoost,
    fillMultiplier: 1 + fillBoost,
  };
}

export function getBaitStatsForItem(item: GearItemDefinition, level: number) {
  const lvOffset = Math.max(0, Math.min(item.maxLevel, level) - 1);
  const rarityBonus =
    (item.stats.baseRarityBonus ?? 0) + lvOffset * (item.stats.rarityBonusPerLevel ?? 0.08);
  const biteSpeed = Math.min(
    0.75,
    (item.stats.baseBiteSpeed ?? 0) + lvOffset * (item.stats.biteSpeedPerLevel ?? 0.04)
  );
  return {
    rarityBonus,
    biteSpeed,
    waitMultiplier: 1 - biteSpeed,
  };
}

export function getGearStatSummary(item: GearItemDefinition, level: number): string {
  if (item.category === 'rod') {
    const s = getRodStatsForItem(item, level);
    return `Alan: %${Math.round(s.barHeight * 100)} · Denge: +%${Math.round(s.stability * 100)}`;
  }
  if (item.category === 'hook') {
    const s = getHookStatsForItem(item, level);
    return `Yavaşlatma: -%${Math.round(s.fishCalm * 100)} · Koruma: +%${Math.round(s.decayReduction * 100)}`;
  }
  const s = getBaitStatsForItem(item, level);
  return `Nadir: +%${Math.round(s.rarityBonus * 100)} · Hız: +%${Math.round(s.biteSpeed * 100)}`;
}

export function getEquippedRodStats(inv: GearInventory) {
  const item =
    GEAR_ITEMS.find((g) => g.category === 'rod' && g.id === inv.equipped.rod) ??
    GEAR_ITEMS.find((g) => g.id === 'rod_wooden')!;
  const level = Math.max(1, Math.min(item.maxLevel, inv.ownedLevels[item.id] ?? 1));
  return { item, level, ...getRodStatsForItem(item, level) };
}

export function getEquippedHookStats(inv: GearInventory) {
  const item =
    GEAR_ITEMS.find((g) => g.category === 'hook' && g.id === inv.equipped.hook) ??
    GEAR_ITEMS.find((g) => g.id === 'hook_bronze')!;
  const level = Math.max(1, Math.min(item.maxLevel, inv.ownedLevels[item.id] ?? 1));
  return { item, level, ...getHookStatsForItem(item, level) };
}

export function getEquippedBaitStats(inv: GearInventory) {
  const item =
    GEAR_ITEMS.find((g) => g.category === 'bait' && g.id === inv.equipped.bait) ??
    GEAR_ITEMS.find((g) => g.id === 'bait_worm')!;
  const level = Math.max(1, Math.min(item.maxLevel, inv.ownedLevels[item.id] ?? 1));
  return { item, level, ...getBaitStatsForItem(item, level) };
}

export function createInitialGearInventory(): GearInventory {
  return {
    equipped: {
      rod: 'rod_wooden',
      hook: 'hook_bronze',
      bait: 'bait_worm',
    },
    ownedLevels: {
      rod_wooden: 1,
      hook_bronze: 1,
      bait_worm: 1,
    },
  };
}

/**
 * Seamlessly migrates legacy single-track `gear: { rod, reel, bait }` saves
 * into the new per-item `gearInventory` structure without losing progress.
 */
export function migrateGearInventory(parsed: Partial<SaveData>): GearInventory {
  const base = createInitialGearInventory();

  if (parsed.gearInventory && parsed.gearInventory.equipped && parsed.gearInventory.ownedLevels) {
    const ownedLevels: Record<string, number> = {
      ...base.ownedLevels,
      ...parsed.gearInventory.ownedLevels,
    };
    const rodId = ownedLevels[parsed.gearInventory.equipped.rod]
      ? parsed.gearInventory.equipped.rod
      : base.equipped.rod;
    const hookId = ownedLevels[parsed.gearInventory.equipped.hook]
      ? parsed.gearInventory.equipped.hook
      : base.equipped.hook;
    const baitId = ownedLevels[parsed.gearInventory.equipped.bait]
      ? parsed.gearInventory.equipped.bait
      : base.equipped.bait;

    return {
      equipped: { rod: rodId, hook: hookId, bait: baitId },
      ownedLevels,
    };
  }

  // Legacy migration path
  if (parsed.gear) {
    const rodLv = Math.max(1, Math.min(6, parsed.gear.rod ?? 1));
    const hookLv = Math.max(1, Math.min(6, parsed.gear.reel ?? 1));
    const baitLv = Math.max(1, Math.min(6, parsed.gear.bait ?? 1));

    const rodIds = ['rod_wooden', 'rod_carbon', 'rod_coral', 'rod_deepsea'];
    const hookIds = ['hook_bronze', 'hook_steel', 'hook_gold', 'hook_master'];
    const baitIds = ['bait_worm', 'bait_spoon', 'bait_shrimp', 'bait_crystal'];

    const applyLegacyTrack = (
      legacyLv: number,
      ids: string[],
      slot: 'rod' | 'hook' | 'bait'
    ) => {
      const unlockedTier = Math.min(4, legacyLv);
      for (let i = 0; i < unlockedTier; i++) {
        base.ownedLevels[ids[i]] = 1;
      }
      const topId = ids[unlockedTier - 1];
      if (legacyLv === 5) base.ownedLevels[topId] = 3;
      if (legacyLv >= 6) base.ownedLevels[topId] = 5;
      base.equipped[slot] = topId;
    };

    applyLegacyTrack(rodLv, rodIds, 'rod');
    applyLegacyTrack(hookLv, hookIds, 'hook');
    applyLegacyTrack(baitLv, baitIds, 'bait');
  }

  return base;
}

export function selectFishForCatch(
  locationId: LocationId,
  timeOfDay: TimeOfDay,
  weather: WeatherType,
  baitRarityBonus: number
): FishSpecies {
  const pool = FISH_SPECIES.filter((f) => f.locationId === locationId);
  const bonus = Math.max(0, baitRarityBonus);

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
    ownedClothing: [
      'top_striped',
      'top_blouse',
      'bottom_jeans',
      'bottom_skirt_starter',
      'shoes_sneakers',
      'shoes_flats',
    ],
    equippedWardrobe: {
      hat: null,
      top: 'top_striped',
      bottom: 'bottom_jeans',
      shoes: 'shoes_sneakers',
    },
    gearInventory: createInitialGearInventory(),
    encyclopedia: {},
    totalCaught: 0,
    muted: false,
  };
}
