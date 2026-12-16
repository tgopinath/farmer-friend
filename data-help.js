// Help: government schemes, where to see market prices, free expert helplines, official places to buy
// inputs, and the Crop doctor's symptom text. English and Tamil sit side by side ({ en, ta }), and
// tools/check-help.mjs checks both languages carry the same numbers.
// Every scheme fact was checked against the official or government page listed in its `refs` on
// HELP_CHECKED. Schemes change: the app always tells farmers to confirm on the official site.
const HELP_CHECKED = '2026-12-15';

const SCHEMES = [
  {
    id: 'pm-kisan', level: 'central',
    name: { en: 'PM-KISAN income support', ta: 'பிஎம்-கிசான் வருமான உதவி' },
    gives: {
      en: '₹6,000 a year, paid in three instalments of ₹2,000 straight into your Aadhaar-linked bank account.',
      ta: 'ஆண்டுக்கு ₹6,000; ₹2,000 வீதம் மூன்று தவணைகளாக, ஆதார் இணைத்த உங்கள் வங்கிக் கணக்கில் நேரடியாக வரும்.',
    },
    who: {
      en: 'Farmer families (husband, wife and minor children) who own cultivable land. Not for: land held by institutions, families where anyone paid income tax in the last assessment year, pensioners getting ₹10,000 or more a month, and practising doctors, engineers, lawyers, chartered accountants and architects. The site lists a few more.',
      ta: 'சாகுபடி நிலம் சொந்தமாக உள்ள விவசாயக் குடும்பங்கள் (கணவர், மனைவி, சிறு வயதுக் குழந்தைகள்). கிடைக்காது: நிறுவனங்களின் பெயரில் உள்ள நிலம், கடந்த மதிப்பீட்டு ஆண்டில் குடும்பத்தில் யாராவது வருமான வரி கட்டியிருந்தால், மாதம் ₹10,000 அல்லது அதற்கு மேல் ஓய்வூதியம் பெறுவோர், தொழில் செய்யும் மருத்துவர், பொறியாளர், வழக்கறிஞர், பட்டயக் கணக்காளர், கட்டடக் கலைஞர். இன்னும் சில விலக்குகள் தளத்தில் உள்ளன.',
    },
    how: {
      en: 'Register on pmkisan.gov.in (Farmers Corner) or at a Common Service Centre (CSC) with Aadhaar, bank account and land records. Finish e-KYC (OTP on the site, or fingerprint at a CSC): without it the instalments stop.',
      ta: 'pmkisan.gov.in தளத்தில் (Farmers Corner) அல்லது பொது சேவை மையத்தில் (CSC) ஆதார், வங்கிக் கணக்கு, நில ஆவணங்களுடன் பதிவு செய்யுங்கள். e-KYC முடியுங்கள் (தளத்தில் OTP, அல்லது CSC-யில் கைரேகை): இல்லையென்றால் தவணை நின்றுவிடும்.',
    },
    phone: '155261',
    link: 'https://pmkisan.gov.in/',
    refs: [
      ['PM-KISAN 21st instalment backgrounder (PIB, 19 Nov 2025)', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251120700401.pdf'],
      ['PM-KISAN FAQ (Ministry of Agriculture)', 'https://pmkisan.gov.in/Documents/FAQPMKISAN.pdf'],
      ['PM-KISAN revised operational guidelines', 'https://fw.pmkisan.gov.in/Documents/Revised%20Operational%20Guidelines%20-%20PM-Kisan%20Scheme.pdf'],
    ],
  },
  {
    id: 'pmfby', level: 'central',
    name: { en: 'PMFBY crop insurance', ta: 'பிரதமர் பயிர்க் காப்பீடு (PMFBY)' },
    gives: {
      en: 'Pays for crop loss from drought, flood, cyclone, hail, pests and disease, failed sowing, local calamities and some losses after harvest. You pay at most 2% of the sum insured for Kharif crops, 1.5% for Rabi food grain and oilseed crops, and 5% for commercial and horticultural crops. The government pays the rest.',
      ta: 'வறட்சி, வெள்ளம், புயல், ஆலங்கட்டி மழை, பூச்சி, நோய், விதைக்க முடியாமல் போனது, உள்ளூர்ப் பேரிடர், அறுவடைக்குப் பின் சில இழப்புகள் ஆகியவற்றுக்கு இழப்பீடு. நீங்கள் கட்டும் பிரீமியம் அதிகபட்சம்: காரீஃப் பயிருக்குக் காப்புத் தொகையில் 2%, ராபி உணவு தானியம், எண்ணெய்வித்துப் பயிருக்கு 1.5%, வணிக, தோட்டக்கலைப் பயிருக்கு 5%. மீதியை அரசு கட்டும்.',
    },
    who: {
      en: 'Farmers with or without a crop loan, including tenant farmers and sharecroppers, with land records, a tenancy agreement or a sowing certificate as your state asks. Farmers without a crop loan join on their own.',
      ta: 'பயிர்க் கடன் உள்ளவர், இல்லாதவர் இருவரும்; குத்தகை விவசாயிகளும் பங்கு விவசாயிகளும் சேரலாம். மாநிலம் கேட்கும் நில ஆவணம், குத்தகை ஒப்பந்தம் அல்லது விதைப்புச் சான்று வேண்டும். பயிர்க் கடன் இல்லாதவர்கள் தாங்களாகவே சேர வேண்டும்.',
    },
    how: {
      en: 'Enrol before the season\'s last date through your bank, a Common Service Centre or pmfby.gov.in. Report crop loss quickly on the Krishi Rakshak helpline 14447.',
      ta: 'பருவத்தின் கடைசி தேதிக்கு முன் உங்கள் வங்கி, பொது சேவை மையம் அல்லது pmfby.gov.in மூலம் சேருங்கள். பயிர் இழப்பை உடனே கிருஷி ரக்ஷக் உதவி எண் 14447-இல் தெரிவியுங்கள்.',
    },
    phone: '14447',
    link: 'https://pmfby.gov.in/',
    refs: [['PMFBY: affordable crop insurance for every farmer (PIB, 29 Aug 2026)', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc_9735_20260829_18493301.pdf']],
  },
  {
    id: 'kcc', level: 'central',
    name: { en: 'Kisan Credit Card (KCC)', ta: 'கிசான் கடன் அட்டை (KCC)' },
    gives: {
      en: 'Short-term bank loans for crop costs and for animal husbandry, dairy and fisheries at 7% interest. Repay on time and you get 3% back, so you pay 4%. This is for loans up to ₹3 lakh a year (up to ₹2 lakh if you only do animal husbandry, dairy, fisheries or similar work).',
      ta: 'பயிர்ச் செலவு, கால்நடை, பால், மீன் வளர்ப்புக்கான குறுகிய காலக் கடன், 7% வட்டியில். சரியான நேரத்தில் திருப்பிக் கட்டினால் 3% திரும்பக் கிடைக்கும்; அப்போது வட்டி 4% தான். ஆண்டுக்கு ₹3 லட்சம் வரையிலான கடனுக்கு இது பொருந்தும் (கால்நடை, பால், மீன் வளர்ப்பு போன்றவை மட்டும் செய்பவர்களுக்கு ₹2 லட்சம் வரை).',
    },
    who: {
      en: 'Farmers who grow crops, and people who keep animals, dairy or fish. Ask your bank about tenant farmers and farmer groups.',
      ta: 'பயிர் சாகுபடி செய்யும் விவசாயிகள், கால்நடை, பால், மீன் வளர்ப்போர். குத்தகை விவசாயிகள், விவசாயக் குழுக்கள் பற்றி உங்கள் வங்கியில் கேளுங்கள்.',
    },
    how: {
      en: 'Apply at a bank branch (commercial, regional rural or cooperative bank) with your ID and land or lease papers. The Reserve Bank set these rates for 2025-26; the bank will tell you this year\'s rate.',
      ta: 'வணிக வங்கி, மண்டல ஊரக வங்கி அல்லது கூட்டுறவு வங்கிக் கிளையில் உங்கள் அடையாள அட்டை, நில அல்லது குத்தகை ஆவணங்களுடன் விண்ணப்பியுங்கள். இந்த வட்டி விகிதங்கள் 2025-26 ஆண்டுக்கு ரிசர்வ் வங்கி அறிவித்தவை; இந்த ஆண்டின் விகிதத்தை வங்கி சொல்லும்.',
    },
    link: 'https://www.myscheme.gov.in/schemes/kcc',
    refs: [['Modified Interest Subvention Scheme for KCC loans, 2025-26 (RBI circular, 13 Jan 2026)', 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=13270']],
  },
  {
    id: 'soil-health', level: 'central',
    name: { en: 'Soil Health Card', ta: 'மண் வள அட்டை' },
    gives: {
      en: 'A free test of your field\'s soil, and a card showing its nutrients and how much fertiliser and manure to give each crop.',
      ta: 'உங்கள் வயல் மண்ணை இலவசமாகப் பரிசோதித்து, அதன் சத்து நிலையும் ஒவ்வொரு பயிருக்கும் எவ்வளவு உரம், எரு இட வேண்டும் என்பதும் காட்டும் அட்டை.',
    },
    who: { en: 'Every farmer.', ta: 'எல்லா விவசாயிகளும்.' },
    how: {
      en: 'Ask your block or district agriculture office to test your soil. Track the sample and print the card on soilhealth.dac.gov.in, which also lists soil testing labs.',
      ta: 'உங்கள் வட்டார அல்லது மாவட்ட வேளாண் அலுவலகத்தில் மண் பரிசோதனை கேளுங்கள். மாதிரியின் நிலையைப் பார்க்கவும் அட்டையை அச்சிடவும் soilhealth.dac.gov.in தளம் உதவும்; அதில் மண் பரிசோதனை நிலையங்களின் பட்டியலும் உண்டு.',
    },
    link: 'https://soilhealth.dac.gov.in/',
    refs: [['Soil Health Card (National Portal of India)', 'https://www.india.gov.in/spotlight/soil-health-card'], ['Soil Health Card factsheet (PIB)', 'https://pib.gov.in/FactsheetDetails.aspx?Id=148602']],
  },
  {
    id: 'micro-irrigation', level: 'tn',
    name: { en: 'Drip and sprinkler subsidy', ta: 'சொட்டு நீர், தெளிப்பு நீர்ப் பாசன மானியம்' },
    gives: {
      en: 'Tamil Nadu pays 100% of the cost of drip or sprinkler irrigation for small and marginal farmers and 75% for other farmers (Per Drop More Crop).',
      ta: 'சொட்டு நீர் அல்லது தெளிப்பு நீர்ப் பாசனச் செலவில் சிறு, குறு விவசாயிகளுக்கு 100%, மற்ற விவசாயிகளுக்கு 75% தமிழ்நாடு அரசு மானியம் தருகிறது (ஒவ்வொரு துளிக்கும் அதிக பயிர் திட்டம்).',
    },
    who: {
      en: 'Tamil Nadu farmers. For the 100% rate you need a small or marginal farmer certificate from the Tahsildar. There is a limit on the area per farmer.',
      ta: 'தமிழ்நாட்டு விவசாயிகள். 100% மானியத்துக்கு வட்டாட்சியரிடம் சிறு அல்லது குறு விவசாயி சான்று வேண்டும். ஒருவருக்கு அதிகபட்ச பரப்பளவு வரம்பு உண்டு.',
    },
    how: {
      en: 'Apply through the Horticulture department (TNHORTNET on its website), the Uzhavar app, or your block horticulture or agriculture office.',
      ta: 'தோட்டக்கலைத் துறை (அதன் இணையதளத்தில் TNHORTNET), உழவர் செயலி, அல்லது வட்டாரத் தோட்டக்கலை / வேளாண் அலுவலகம் மூலம் விண்ணப்பியுங்கள்.',
    },
    link: 'https://tnhorticulture.tn.gov.in/',
    refs: [['Micro irrigation subsidy order (TN Horticulture)', 'https://tnhorticulture.tn.gov.in/Migoscont'], ['Agriculture budget speech 2025-26 (Government of Tamil Nadu)', 'https://tnhorticulture.tn.gov.in/site_assets/site-pdfs/budget_speech/TN-Agri-Budget-Speech-2025-26-ENGLISH-Full-Book.pdf']],
  },
  {
    id: 'solar-pump', level: 'tn',
    name: { en: 'Solar pumpsets', ta: 'சூரிய சக்தி பம்புசெட்' },
    gives: {
      en: 'Under the Chief Minister\'s solar pumpset scheme, the Agricultural Engineering Department gives 70% subsidy for a solar pumpset that runs without the grid; you pay 30%. The central PM-KUSUM scheme closed its first phase to new targets on 31 Dec 2025; a second phase was announced but not open when we checked.',
      ta: 'முதலமைச்சரின் சூரிய சக்தி பம்புசெட் திட்டத்தில், மின் இணைப்பு இல்லாமல் இயங்கும் சூரிய பம்புசெட்டுக்கு வேளாண் பொறியியல் துறை 70% மானியம் தருகிறது; நீங்கள் 30% கட்ட வேண்டும். மத்திய அரசின் PM-KUSUM திட்டத்தின் முதல் கட்டம் 31 டிசம்பர் 2025 முதல் புதிய இலக்குகளை ஏற்கவில்லை; இரண்டாம் கட்டம் அறிவிக்கப்பட்டது, ஆனால் நாங்கள் பார்த்தபோது தொடங்கவில்லை.',
    },
    who: { en: 'Tamil Nadu farmers. Ask the department for this year\'s pump sizes and conditions.', ta: 'தமிழ்நாட்டு விவசாயிகள். இந்த ஆண்டின் பம்ப் அளவுகள், நிபந்தனைகளைத் துறையிடம் கேளுங்கள்.' },
    how: {
      en: 'Apply at your district Agricultural Engineering Department office or through the Uzhavar app.',
      ta: 'உங்கள் மாவட்ட வேளாண் பொறியியல் துறை அலுவலகத்தில் அல்லது உழவர் செயலி மூலம் விண்ணப்பியுங்கள்.',
    },
    link: 'https://aed.tn.gov.in/en/individual-based-subsidy-schemes',
    refs: [['Individual subsidy schemes (TN Agricultural Engineering Department)', 'https://aed.tn.gov.in/en/individual-based-subsidy-schemes'], ['PM-KUSUM (Ministry of New and Renewable Energy)', 'https://mnre.gov.in/en/pradhan-mantri-kisan-urja-suraksha-evam-utthaan-mahabhiyaan-pm-kusum/'], ['PM-KUSUM 1.0 closed from 31.12.2025 (PEDA, a state nodal agency)', 'https://www.peda.gov.in/pm-kusum']],
  },
  {
    id: 'machinery', level: 'tn',
    name: { en: 'Farm machinery subsidy (SMAM)', ta: 'பண்ணை இயந்திர மானியம் (SMAM)' },
    gives: {
      en: '50% subsidy on farm machines for SC/ST, small, marginal and women farmers, through the Agricultural Engineering Department.',
      ta: 'ஆதிதிராவிடர்/பழங்குடியினர், சிறு, குறு, பெண் விவசாயிகளுக்குப் பண்ணை இயந்திரங்களுக்கு 50% மானியம், வேளாண் பொறியியல் துறை மூலம்.',
    },
    who: { en: 'SC/ST, small, marginal and women farmers get the 50% rate; ask about other farmers.', ta: 'ஆதிதிராவிடர்/பழங்குடியினர், சிறு, குறு, பெண் விவசாயிகளுக்கு 50%; மற்றவர்களுக்கான விகிதத்தைக் கேளுங்கள்.' },
    how: {
      en: 'Apply at your district Agricultural Engineering Department office or through the Uzhavar app.',
      ta: 'உங்கள் மாவட்ட வேளாண் பொறியியல் துறை அலுவலகத்தில் அல்லது உழவர் செயலி மூலம் விண்ணப்பியுங்கள்.',
    },
    link: 'https://aed.tn.gov.in/en/individual-based-subsidy-schemes',
    refs: [['Individual subsidy schemes (TN Agricultural Engineering Department)', 'https://aed.tn.gov.in/en/individual-based-subsidy-schemes']],
  },
  {
    id: 'uzhavar-sandhai', level: 'tn',
    name: { en: 'Uzhavar Sandhai farmers\' markets', ta: 'உழவர் சந்தை' },
    gives: {
      en: 'Sell your vegetables and fruits yourself, straight to buyers, in markets run by the government: no middlemen and no commission. Each market\'s prices are on agrimark.tn.gov.in.',
      ta: 'அரசு நடத்தும் சந்தைகளில் உங்கள் காய்கறி, பழங்களை நீங்களே நேரடியாக வாங்குவோருக்கு விற்கலாம்: இடைத்தரகர் இல்லை, கமிஷன் இல்லை. ஒவ்வொரு சந்தையின் விலையும் agrimark.tn.gov.in தளத்தில் உள்ளது.',
    },
    who: {
      en: 'Tamil Nadu farmers who grow vegetables and fruits and hold the farmer identity card for the market. A family member may sell with the card when the farmer cannot come.',
      ta: 'காய்கறி, பழங்கள் விளைவிக்கும், சந்தைக்கான விவசாயி அடையாள அட்டை உள்ள தமிழ்நாட்டு விவசாயிகள். விவசாயி வர முடியாதபோது குடும்பத்தினர் அந்த அட்டையுடன் விற்கலாம்.',
    },
    how: {
      en: 'Ask at your nearest Uzhavar Sandhai or the district agricultural marketing office how to get the identity card.',
      ta: 'அடையாள அட்டை பெறுவது எப்படி என்று அருகிலுள்ள உழவர் சந்தையில் அல்லது மாவட்ட வேளாண் விற்பனை அலுவலகத்தில் கேளுங்கள்.',
    },
    link: 'https://agrimark.tn.gov.in/',
    refs: [['Uzhavar Sandhai (TNAU Agritech, agricultural marketing)', 'https://agritech.tnau.ac.in/agricultural_marketing/agrimark_Farmers%20market.html'], ['Agricultural Marketing and Agri Business Department, Tamil Nadu', 'https://agrimark.tn.gov.in/']],
  },
  {
    id: 'uzhavar-app', level: 'tn',
    name: { en: 'Uzhavar app (TN Agriculture Department)', ta: 'உழவர் செயலி (தமிழ்நாடு வேளாண் துறை)' },
    gives: {
      en: 'One free app for Tamil Nadu farm services: apply for subsidies, book seeds and inputs, see seed and fertiliser stock near you, hire machines, market prices, weather, and your local agriculture officer\'s contact.',
      ta: 'தமிழ்நாட்டு விவசாய சேவைகள் ஒரே இலவசச் செயலியில்: மானியத்துக்கு விண்ணப்பம், விதை, இடுபொருள் முன்பதிவு, அருகிலுள்ள விதை, உர இருப்பு, இயந்திர வாடகை, சந்தை விலை, வானிலை, உங்கள் பகுதி வேளாண் அலுவலரின் தொடர்பு.',
    },
    who: { en: 'Tamil Nadu farmers.', ta: 'தமிழ்நாட்டு விவசாயிகள்.' },
    how: {
      en: 'Install "UZHAVAR - உழவர்" by Agriculture Department, Tamil Nadu from Google Play. The same services are on tnagrisnet.tn.gov.in.',
      ta: 'Google Play-இல் Agriculture Department, Tamil Nadu வெளியிட்ட "UZHAVAR - உழவர்" செயலியை நிறுவுங்கள். இதே சேவைகள் tnagrisnet.tn.gov.in தளத்திலும் உள்ளன.',
    },
    link: 'https://play.google.com/store/apps/details?id=agri.tnagri',
    refs: [['Uzhavan app backgrounder (PIB)', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1622680'], ['TN Agrisnet, Department of Agriculture - Farmers Welfare', 'https://www.tnagrisnet.tn.gov.in/']],
  },
];

// Market prices: FarmerFriend links out instead of showing prices (see the note in the README).
const PRICE_LINKS = [
  { id: 'sandhai', url: 'https://agrimark.tn.gov.in/',
    name: { en: 'Uzhavar Sandhai and regulated market prices', ta: 'உழவர் சந்தை, ஒழுங்குமுறை விற்பனைக்கூட விலைகள்' },
    how: { en: 'Tamil Nadu Agricultural Marketing. Choose your district and Uzhavar Sandhai, or search by crop.', ta: 'தமிழ்நாடு வேளாண் விற்பனைத் துறை. உங்கள் மாவட்டம், உழவர் சந்தையைத் தேர்வு செய்யுங்கள், அல்லது பயிர் வாரியாகத் தேடுங்கள்.' } },
  { id: 'agmarknet', url: 'https://agmarknet.gov.in/',
    name: { en: 'Agmarknet mandi prices', ta: 'அக்மார்க்நெட் மண்டி விலைகள்' },
    how: { en: 'Prices from markets across India. Choose Tamil Nadu, your district, the market and the crop.', ta: 'இந்தியா முழுவதும் உள்ள சந்தைகளின் விலைகள். தமிழ்நாடு, உங்கள் மாவட்டம், சந்தை, பயிரைத் தேர்வு செய்யுங்கள்.' } },
  { id: 'enam', url: 'https://enam.gov.in/web/dashboard/trade-data',
    name: { en: 'e-NAM trade prices', ta: 'e-NAM வர்த்தக விலைகள்' },
    how: { en: 'Prices traded today on the national online market. Choose the state, market and crop.', ta: 'தேசிய இணையச் சந்தையில் இன்று நடந்த வர்த்தக விலைகள். மாநிலம், சந்தை, பயிரைத் தேர்வு செய்யுங்கள்.' } },
  { id: 'msp', url: 'https://www.tnagrisnet.tn.gov.in/',
    name: { en: 'Minimum Support Price and procurement centres', ta: 'குறைந்தபட்ச ஆதார விலை, நேரடி கொள்முதல் நிலையங்கள்' },
    how: { en: 'TN Agrisnet, Farmers Corner: Minimum Support Price and Direct Procurement Centres.', ta: 'TN அக்ரிஸ்நெட், விவசாயிகள் பகுதி: குறைந்தபட்ச ஆதார விலை, நேரடி கொள்முதல் நிலையங்கள்.' } },
];

// Ask an expert: free, official people to talk to. No AI chat: advice for your field needs someone who can see it.
const EXPERTS = [
  { id: 'kcc', phone: '18001801551', show: '1800-180-1551', refs: [['About Kisan Call Centre (mKisan, Ministry of Agriculture)', 'https://mkisan.gov.in/Home/AboutKCC'], ['Kisan Call Centre (TNAU Agritech)', 'https://agritech.tnau.ac.in/kisan/kisan.html']],
    name: { en: 'Kisan Call Centre', ta: 'கிசான் அழைப்பு மையம்' },
    what: { en: 'Free call from any mobile or landline, every day from 6 am to 10 pm, in Tamil and other languages. Farm experts answer at once; harder questions go to specialists.', ta: 'எந்த மொபைல், தரைவழி போனிலிருந்தும் இலவச அழைப்பு; தினமும் காலை 6 முதல் இரவு 10 மணி வரை, தமிழிலும் பிற மொழிகளிலும். வேளாண் வல்லுநர்கள் உடனே பதில் தருவர்; கடினமான கேள்விகள் நிபுணர்களுக்கு அனுப்பப்படும்.' } },
  { id: 'kvk', url: 'https://kvk.icar.gov.in/', refs: [['Krishi Vigyan Kendras (ICAR)', 'https://www.icar.org.in/en/krishi-vigyan-kendras-kvks'], ['KVK portal guide (ICAR, Indian Farming)', 'https://epubs.icar.org.in/index.php/IndFarm/article/view/149846']],
    name: { en: 'Your district KVK (Krishi Vigyan Kendra)', ta: 'உங்கள் மாவட்ட வேளாண் அறிவியல் நிலையம் (KVK)' },
    what: { en: 'Farm science centres run with ICAR: field advice, diagnosis, training and quality seed. Take a sample of the sick plant there. Find yours by state and district on the KVK portal.', ta: 'ICAR உடன் இயங்கும் வேளாண் அறிவியல் நிலையங்கள்: வயல் ஆலோசனை, நோய் கண்டறிதல், பயிற்சி, தரமான விதை. நோயுற்ற செடியின் மாதிரியை அங்கே எடுத்துச் செல்லுங்கள். KVK தளத்தில் மாநிலம், மாவட்டம் தேர்வு செய்து உங்கள் நிலையத்தைக் கண்டறியுங்கள்.' } },
  { id: 'tnau', url: 'https://agritech.tnau.ac.in/', refs: [['TNAU Agritech Portal', 'https://agritech.tnau.ac.in/']],
    name: { en: 'TNAU Agritech Portal', ta: 'TNAU அக்ரிடெக் தளம்' },
    what: { en: 'Tamil Nadu Agricultural University\'s guides for crops, pests and diseases, in Tamil and English.', ta: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகத்தின் பயிர், பூச்சி, நோய் வழிகாட்டிகள், தமிழிலும் ஆங்கிலத்திலும்.' } },
  { id: 'officer', url: 'https://www.tnagrisnet.tn.gov.in/', refs: [['TN Agrisnet: Uzhavar Aluvalar Thodarbu Thittam', 'https://www.tnagrisnet.tn.gov.in/']],
    name: { en: 'Your village agriculture officer', ta: 'உங்கள் பகுதி வேளாண் அலுவலர்' },
    what: { en: 'The Uzhavar app and TN Agrisnet (Uzhavar Aluvalar Thodarbu Thittam) list the officer for your village and how to reach them.', ta: 'உழவர் செயலியிலும் TN அக்ரிஸ்நெட்டிலும் (உழவர் அலுவலர் தொடர்புத் திட்டம்) உங்கள் கிராமத்துக்கான அலுவலரும் அவரைத் தொடர்புகொள்ளும் வழியும் உள்ளன.' } },
  { id: 'pmkisan', phone: '155261', show: '155261', refs: [['PM-KISAN', 'https://pmkisan.gov.in/']],
    name: { en: 'PM-KISAN helpline', ta: 'பிஎம்-கிசான் உதவி எண்' },
    what: { en: 'Questions about PM-KISAN payments and e-KYC.', ta: 'பிஎம்-கிசான் தவணை, e-KYC பற்றிய கேள்விகள்.' } },
  { id: 'krph', phone: '14447', show: '14447', refs: [['PMFBY (PIB, 29 Aug 2026)', 'https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/aug/doc_9735_20260829_18493301.pdf']],
    name: { en: 'Crop insurance helpline (Krishi Rakshak)', ta: 'பயிர்க் காப்பீட்டு உதவி எண் (கிருஷி ரக்ஷக்)' },
    what: { en: 'Report crop loss and complaints about crop insurance, and follow them up.', ta: 'பயிர் இழப்பு, பயிர்க் காப்பீடு பற்றிய புகார்களைப் பதிவு செய்து பின்தொடர.' } },
];

// Buy inputs: official and government sources only. No ads, no affiliate links.
const BUY_LINKS = [
  { id: 'agrisnet', url: 'https://www.tnagrisnet.tn.gov.in/', refs: [['TN Agrisnet, Farmers Corner', 'https://www.tnagrisnet.tn.gov.in/']],
    name: { en: 'TN Agriculture Department: book inputs', ta: 'தமிழ்நாடு வேளாண் துறை: இடுபொருள் முன்பதிவு' },
    what: { en: 'On TN Agrisnet, Farmers Corner: Benefit Registration to book seeds and inputs from the department, Seed Availability, Fertilizer Availability and Fertilizer Price for your area.', ta: 'TN அக்ரிஸ்நெட், விவசாயிகள் பகுதி: துறையிடமிருந்து விதை, இடுபொருள் பெற "இடுபொருள் முன்பதிவு", உங்கள் பகுதியின் விதை இருப்பு, உர இருப்பு, உர விலை நிலவரம்.' } },
  { id: 'uzhavar', url: 'https://play.google.com/store/apps/details?id=agri.tnagri', refs: [['Uzhavan app backgrounder (PIB)', 'https://pib.gov.in/PressReleasePage.aspx?PRID=1622680']],
    name: { en: 'Uzhavar app', ta: 'உழவர் செயலி' },
    what: { en: 'Seed and fertiliser stock in government and private shops near you, input booking and machine hire.', ta: 'அருகிலுள்ள அரசு, தனியார் கடைகளில் விதை, உர இருப்பு, இடுபொருள் முன்பதிவு, இயந்திர வாடகை.' } },
  { id: 'kvk', url: 'https://kvk.icar.gov.in/', refs: [['Krishi Vigyan Kendras (ICAR)', 'https://www.icar.org.in/en/krishi-vigyan-kendras-kvks']],
    name: { en: 'Krishi Vigyan Kendra (KVK)', ta: 'வேளாண் அறிவியல் நிலையம் (KVK)' },
    what: { en: 'KVKs produce quality seed, planting material and other inputs. Ask your district KVK what is available this season.', ta: 'KVK-கள் தரமான விதை, நடவுப் பொருள், பிற இடுபொருட்களை உற்பத்தி செய்கின்றன. இந்தப் பருவத்தில் என்ன கிடைக்கும் என்று உங்கள் மாவட்ட KVK-இல் கேளுங்கள்.' } },
  { id: 'iffco', url: 'https://www.iffco.in/en', refs: [['IFFCO', 'https://www.iffco.in/en']],
    name: { en: 'IFFCO fertilisers', ta: 'இஃப்கோ (IFFCO) உரங்கள்' },
    what: { en: 'The farmers\' cooperative. Buy through cooperative societies and outlets listed on its official site; IFFCO says it has not allowed online marketplaces to sell its products.', ta: 'விவசாயிகளின் கூட்டுறவு நிறுவனம். கூட்டுறவுச் சங்கங்களிலும் அதன் அதிகாரப்பூர்வ தளத்தில் உள்ள விற்பனை நிலையங்களிலும் வாங்குங்கள்; இணையச் சந்தைகளில் தன் பொருட்களை விற்க அனுமதி தரவில்லை என்று இஃப்கோ கூறுகிறது.' } },
];

// Crop doctor: what each symptom looks like in the field (the causes and actions come from each crop's own sourced entries).
const DOCTOR_GROUPS = {
  holes: { icon: 'bug', name: { en: 'Holes or bites in leaves', ta: 'இலைகளில் ஓட்டை, கடித்த தடம்' },
    look: { en: 'Eaten leaf edges, holes, rolled or webbed leaves, or pale winding lines inside the leaf. Usually caterpillars, beetles or leaf miners.', ta: 'இலை ஓரம் கடிக்கப்பட்டிருக்கும், ஓட்டைகள், சுருட்டிய அல்லது வலை பின்னிய இலைகள், இலைக்குள் வெளிர் வளைந்த கோடுகள். பெரும்பாலும் புழுக்கள், வண்டுகள் அல்லது இலைத் துளைப்பான்.' } },
  stem: { icon: 'alert', name: { en: 'Holes in stem or shoot, dead centre shoot', ta: 'தண்டு, குருத்தில் துளை; நடுக்குருத்து காய்தல்' },
    look: { en: 'The centre shoot dries and pulls out easily, or there are holes with sawdust-like waste on the stem or trunk. Usually a borer or weevil inside.', ta: 'நடுக்குருத்து காய்ந்து எளிதில் பிடுங்கி வரும், அல்லது தண்டு, மரத்தில் மரத்தூள் போன்ற கழிவுடன் துளைகள் இருக்கும். பெரும்பாலும் உள்ளே துளைப்பான் அல்லது கூன்வண்டு.' } },
  fruit: { icon: 'leaf', name: { en: 'Damaged fruits, pods or grain heads', ta: 'காய், கனி, கதிர் சேதம்' },
    look: { en: 'Holes in fruits or pods, maggots inside, fruits rotting or dropping, or black powder in the grain head.', ta: 'காய், கனிகளில் துளை, உள்ளே புழுக்கள், அழுகும் அல்லது உதிரும் காய்கள், அல்லது கதிரில் கருப்புத் தூள்.' } },
  sucking: { icon: 'bug', name: { en: 'Tiny insects; curled, yellow or sticky leaves', ta: 'சிறு பூச்சிகள்; சுருண்ட, மஞ்சளான, பிசுபிசுப்பான இலைகள்' },
    look: { en: 'Small insects under the leaves or on tender shoots, leaves curling or turning yellow, sticky honeydew and black sooty mould. These are sap-sucking pests: aphids, whitefly, thrips, mites, hoppers, mealybugs and scales.', ta: 'இலையின் அடியிலும் இளம் தளிர்களிலும் சிறு பூச்சிகள், சுருளும் அல்லது மஞ்சளாகும் இலைகள், பிசுபிசுப்பான தேன் துளி, கருப்புப் பூசணம். இவை சாறு உறிஞ்சும் பூச்சிகள்: அசுவினி, வெள்ளை ஈ, இலைப்பேன், சிலந்திப் பேன், தத்துப்பூச்சி, மாவுப்பூச்சி, செதில் பூச்சி.' } },
  virus: { icon: 'alert', name: { en: 'Crinkled, curled or mottled leaves', ta: 'சுருங்கிய, சுருண்ட, திட்டுத் திட்டான இலைகள்' },
    look: { en: 'Leaves with a yellow and green mosaic, crinkled or curled leaves, very small leaves, or a stunted, bushy plant. Often a virus carried by sap-sucking insects.', ta: 'மஞ்சள், பச்சைத் திட்டுகள் உள்ள இலைகள், சுருங்கிய அல்லது சுருண்ட இலைகள், மிகச் சிறிய இலைகள், அல்லது வளர்ச்சி குன்றிய புதர் போன்ற செடி. பெரும்பாலும் சாறு உறிஞ்சும் பூச்சிகள் பரப்பும் வைரஸ்.' } },
  spots: { icon: 'alert', name: { en: 'Spots, patches or rust on leaves', ta: 'இலைகளில் புள்ளி, கருகல், துரு' },
    look: { en: 'Brown, black or yellow spots or rings, large dry patches (blight) or rusty powder on the leaves. Usually a fungus or bacteria; it spreads in wet, humid weather.', ta: 'பழுப்பு, கருப்பு அல்லது மஞ்சள் புள்ளிகள், வளையங்கள், பெரிய காய்ந்த திட்டுகள் (கருகல்), அல்லது இலையில் துருப் போன்ற தூள். பெரும்பாலும் பூஞ்சை அல்லது பாக்டீரியா; ஈரமான, புழுக்கமான வானிலையில் பரவும்.' } },
  powder: { icon: 'cloud', name: { en: 'White or grey powder on leaves', ta: 'இலைகளில் வெள்ளை, சாம்பல் தூள்' },
    look: { en: 'White powdery patches on top of the leaves (powdery mildew), grey or purple fuzz underneath (downy mildew), or white blisters (white rust).', ta: 'இலையின் மேல் வெள்ளைத் தூள் திட்டுகள் (சாம்பல் நோய்), அடியில் சாம்பல் அல்லது ஊதா நிறப் பூஞ்சை (அடிச்சாம்பல் நோய்), அல்லது வெள்ளைக் கொப்புளங்கள் (வெண்துரு).' } },
  wilt: { icon: 'drop', name: { en: 'Plant wilts or rots at the base', ta: 'செடி வாடுதல், அடியில் அழுகல்' },
    look: { en: 'The plant droops even when the soil is moist, or the base of the stem or the roots rot. Often a fungus or bacteria in the soil.', ta: 'மண் ஈரமாக இருந்தும் செடி வாடும், அல்லது தண்டின் அடிப்பகுதி அல்லது வேர் அழுகும். பெரும்பாலும் மண்ணில் உள்ள பூஞ்சை அல்லது பாக்டீரியா.' } },
  roots: { icon: 'layers', name: { en: 'Damage in roots, tubers or bulbs', ta: 'வேர், கிழங்கு, குமிழில் சேதம்' },
    look: { en: 'Stunted, yellowing plants with knots on the roots (nematodes), tunnels or rot in tubers, bulbs or rhizomes, or termites at the roots.', ta: 'வேரில் முடிச்சுகளுடன் (நூற்புழு) வளர்ச்சி குன்றி மஞ்சளாகும் செடிகள், கிழங்கு, குமிழ், மட்டத்தண்டில் துளை அல்லது அழுகல், அல்லது வேரில் கரையான்.' } },
  animals: { icon: 'alert', name: { en: 'Birds or animals', ta: 'பறவைகள், விலங்குகள்' },
    look: { en: 'Grain heads, fruits or seedlings eaten or pecked.', ta: 'கதிர், பழம் அல்லது நாற்றுகள் தின்னப்பட்டோ கொத்தப்பட்டோ இருக்கும்.' } },
  other: { icon: 'alert', name: { en: 'Something else', ta: 'வேறு பிரச்சினை' },
    look: { en: 'Other problems listed for this crop.', ta: 'இந்தப் பயிருக்குப் பட்டியலிட்ட மற்ற பிரச்சினைகள்.' } },
};
const DOCTOR_REFS = [
  ['Insect pests of field crops and their management (TNAU)', 'https://agritech.tnau.ac.in/pdf/6.pdf'],
  ['TNAU Agritech Portal: crop protection', 'https://agritech.tnau.ac.in/'],
];
