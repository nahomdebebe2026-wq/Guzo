import { InspirationArticle, TravelCategory, TravelCollection } from '../types/travel';
import { PHOTO_ASSETS } from './destinations';

export const FEATURED_COLLECTIONS: TravelCollection[] = [
  {
    id: 'northern-heritage-circuit',
    title: 'Northern Ethiopia Heritage Circuit',
    titleAm: 'የሰሜን ኢትዮጵያ የቅርስ መስመር',
    subtitle: 'Lalibela · Gondar · Bahir Dar · Axum · Simien Mountains',
    subtitleAm: 'ላሊበላ · ጎንደር · ባህር ዳር · አክሱም · ስሜን ተራሮች',
    description:
      'Trace Ethiopia’s iconic northern highland arc—from Lalibela’s sunken basalt sanctuaries and Gondar’s castles to Axum’s stelae and Lake Tana’s island monasteries.',
    descriptionAm:
      'ከላሊበላ ውቅር አብያተ ክርስቲያናት እና ከጎንደር ግንቦች እስከ አክሱም ሐውልቶች እና ጣና ሐይቅ ድረስ ያለውን የሰሜን ኢትዮጵያ ጉዞ ይከተሉ።',
    curatedCountLabel: '5 Highland Destinations',
    curatedCountLabelAm: '5 የደጋ መዳረሻዎች',
    image: PHOTO_ASSETS.lalibela,
    destinationIds: ['lalibela', 'gondar', 'bahir-dar', 'axum', 'simien-mountains'],
  },
  {
    id: 'southern-rift-and-terraces',
    title: 'Rift Valley Lakes & Konso Terraces',
    titleAm: 'የስምጥ ሸለቆ ሐይቆች እና ኮንሶ',
    subtitle: 'Bishoftu · Batu · Hawassa · Arba Minch · Konso',
    subtitleAm: 'ቢሾፍቱ · ባቱ · ሀዋሳ · አርባ ምንጭ · ኮንሶ',
    description:
      'Follow Ethiopia’s shimmering chain of Rift lakes southward past volcanic craters, pelicans on Lake Chamo, and Konso’s UNESCO stone-terraced hills.',
    descriptionAm:
      'በቢሾፍቱ፣ በዝዋይ፣ በሀዋሳ እና በጫሞ ሐይቆች አልፈው ወደ ኮንሶ የድንጋይ እርከኖች የሚወስድ ደቡባዊ ጉዞ።',
    curatedCountLabel: '5 Southern Destinations',
    curatedCountLabelAm: '5 የደቡብ መዳረሻዎች',
    image: PHOTO_ASSETS.konso,
    destinationIds: ['bishoftu', 'ziway-batu', 'hawassa', 'arba-minch', 'konso'],
  },
  {
    id: 'eastern-walled-and-afar',
    title: 'Eastern Heritage & Afar Frontiers',
    titleAm: 'የምስራቅ ቅርሶች እና የአፋር ድንቆች',
    subtitle: 'Awash Park · Dire Dawa · Harar · Semera & Danakil',
    subtitleAm: 'አዋሽ ፓርክ · ድሬዳዋ · ሐረር · ሰመራ እና ዳናኪል',
    description:
      'Travel east from Awash savanna gorges through Dire Dawa’s Kezira boulevards and Harar Jugol’s walled alleys up to the Afar mineral basins.',
    descriptionAm:
      'ከአዋሽ ብሔራዊ ፓርክ ተነስተው በድሬዳዋ ከዚራ እና በሐረር ጀጎል አልፈው እስከ አፋር ዳሎል የሚደርስ ጉዞ።',
    curatedCountLabel: '4 Eastern Stops',
    curatedCountLabelAm: '4 የምስራቅ መዳረሻዎች',
    image: PHOTO_ASSETS.harar,
    destinationIds: ['awash-national-park', 'dire-dawa', 'harar', 'semera'],
  },
  {
    id: 'addis-and-highland-escapes',
    title: 'Addis Ababa & Highland Escapes',
    titleAm: 'አዲስ አበባ እና የአቅራቢያ መዳረሻዎች',
    subtitle: 'Addis Ababa · Wenchi · Debre Libanos · Tiya · Bale',
    subtitleAm: 'አዲስ አበባ · ወንጪ · ደብረ ሊባኖስ · ጢያ · ባሌ',
    description:
      'Pair Bole, Piassa, and Arat Kilo’s museums with nearby emerald crater lakes at Wenchi, Jemma Gorge overlooks, and Bale’s cloud forests.',
    descriptionAm:
      'በአዲስ አበባ ከቦሌ፣ ፒያሳ እና አራት ኪሎ ሙዚየሞች ጋር ወንጪ ሐይቅን፣ ጀማ ሸለቆን እና ባሌን ያጣምሩ።',
    curatedCountLabel: '5 Capital & Highland Stops',
    curatedCountLabelAm: '5 የመዲና እና የደጋ ቦታዎች',
    image: PHOTO_ASSETS.addis,
    destinationIds: ['addis-ababa', 'wenchi', 'debre-libanos', 'tiya', 'bale-mountains'],
  },
];

export const INSPIRATION_ARTICLES: InspirationArticle[] = [
  {
    id: 'art-addis-neighborhoods',
    title: 'A Neighborhood-by-Neighborhood Day in Addis Ababa',
    titleAm: 'አዲስ አበባን በየሰፈሮቿ የማሰስ የአንድ ቀን መመሪያ',
    kicker: 'City Dispatch · Addis Ababa',
    kickerAm: 'የከተማ መመሪያ · አዲስ አበባ',
    readTime: '5 min read',
    readTimeAm: 'የ5 ደቂቃ ንባብ',
    excerpt:
      'From crisp morning trails at Entoto Park and Arat Kilo’s Unity Park to Piassa roasteries, Kazanchis lounges, and Bole evenings.',
    excerptAm:
      'ከእንጦጦ ፓርክ የጠዋት እግር ጉዞ እና አራት ኪሎ አንድነት ፓርክ እስከ ፒያሳ ቡና ቤቶች፣ ካዛንቺስ እና ቦሌ።',
    destinationId: 'addis-ababa',
    image: PHOTO_ASSETS.addis,
  },
  {
    id: 'art-lalibela-dawn',
    title: 'Why Dawn Transforms Lalibela’s Sunken Stone Courtyards',
    titleAm: 'ንጋት በላሊበላ ውቅር አብያተ ክርስቲያናት ላይ የሚፈጥረው ውበት',
    kicker: 'Heritage · Amhara Region',
    kickerAm: 'ቅርስ · አማራ ክልል',
    readTime: '4 min read',
    readTimeAm: 'የ4 ደቂቃ ንባብ',
    excerpt:
      'Before midday light settles into the volcanic rock trenches, early sunlight turns rose-scoria monoliths into quiet open-air lanterns.',
    excerptAm:
      'ቀኑ ከመሞቁ በፊት የማለዳው ጸሐይ በቀይ አለት የተፈለፈሉትን አብያተ ክርስቲያናት በወርቃማ ብርሃን ያደምቃቸዋል።',
    destinationId: 'lalibela',
    image: PHOTO_ASSETS.lalibela,
  },
  {
    id: 'art-rift-lakes',
    title: 'Following the Rift Lakes South to Hawassa and Konso',
    titleAm: 'በስምጥ ሸለቆ ሐይቆች አድርጎ ወደ ሀዋሳ እና ኮንሶ መጓዝ',
    kicker: 'Southern Route · Rift Valley',
    kickerAm: 'ደቡባዊ መስመር · ስምጥ ሸለቆ',
    readTime: '6 min read',
    readTimeAm: 'የ6 ደቂቃ ንባብ',
    excerpt:
      'Pacing an unhurried overland journey from Bishoftu’s craters and Lake Hawassa to Lake Chamo and Konso’s ancient terraced hillsides.',
    excerptAm:
      'ከቢሾፍቱ ሐይቆች እና ሀዋሳ ተነስቶ እስከ ጫሞ ሐይቅ እና የኮንሶ የድንጋይ እርከኖች የሚደረግ ዘና ያለ ጉዞ።',
    destinationId: 'konso',
    image: PHOTO_ASSETS.riftLake,
  },
];

export const CATEGORY_SPOTLIGHTS: {
  category: TravelCategory;
  note: string;
  noteAm: string;
  image: string;
}[] = [
  {
    category: 'Historical locations',
    note: 'Lalibela monoliths, Fasil Ghebbi, Axum stelae, and Harar Jugol',
    noteAm: 'ላሊበላ፣ ፋሲል ግቢ፣ የአክሱም ሐውልቶች እና ሐረር ጀጎል',
    image: PHOTO_ASSETS.lalibela,
  },
  {
    category: 'Mountains',
    note: 'Simien escarpments, Bale plateaus, Gheralta cliffs, and Konso hills',
    noteAm: 'ስሜን ተራሮች፣ ባሌ፣ ገርዓልታ እና ኮንሶ',
    image: PHOTO_ASSETS.simien,
  },
  {
    category: 'Lakes & Rift Valley',
    note: 'Lake Tana, Lake Hawassa, Lake Chamo, Bishoftu, and Wenchi',
    noteAm: 'ጣና ሐይቅ፣ ሀዋሳ፣ ጫሞ፣ ቢሾፍቱ እና ወንጪ',
    image: PHOTO_ASSETS.riftLake,
  },
  {
    category: 'City experiences',
    note: 'Addis Ababa neighborhoods, Dire Dawa Kezira, Gondar, and Mekelle',
    noteAm: 'አዲስ አበባ፣ ድሬዳዋ ከዚራ፣ ጎንደር እና መቐለ',
    image: PHOTO_ASSETS.addis,
  },
  {
    category: 'Culture',
    note: 'Coffee ceremonies, walled quarters, weaving guilds, and markets',
    noteAm: 'የቡና ሥነ-ሥርዓት፣ ባህላዊ መንደሮች እና የሸማ ጥበብ',
    image: PHOTO_ASSETS.harar,
  },
  {
    category: 'Adventure',
    note: 'Danakil mineral basins, Sof Omar Caves, and Awash savanna',
    noteAm: 'ዳናኪል፣ ሶፍ ዑመር ዋሻ እና አዋሽ ብሔራዊ ፓርክ',
    image: PHOTO_ASSETS.danakil,
  },
  {
    category: 'Nature',
    note: 'Harenna cloud forest, Nechisar springs, and Rift bird sanctuaries',
    noteAm: 'የሀረና ደን፣ ነጭ ሳር እና የስምጥ ሸለቆ አእዋፋት',
    image: PHOTO_ASSETS.lakeTana,
  },
  {
    category: 'Family travel',
    note: 'Accessible city parks, crater lake shores, and gentle boat rides',
    noteAm: 'የከተማ ፓርኮች፣ የሐይቅ ዳርቻዎች እና የጀልባ ጉዞዎች',
    image: PHOTO_ASSETS.addis,
  },
];
