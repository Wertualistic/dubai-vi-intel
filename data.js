/* Dubai Virtual Influencer competitive dataset */
const INFLUENCERS = [
  {
    id: 'jjood',
    name: 'Jjood (جود)',
    handle: '@jjoodofficiall',
    initials: 'J',
    agency: 'Neo AI Studio, Dubai',
    year: 2024,
    followers: 40000,
    followersLabel: '~40K',
    er: 4.0,
    erLabel: '~4%',
    avgLikes: 1500,
    avgComments: 75,
    content: ['Fashion', 'Luxury', 'Beauty', 'Dubai travel', 'Arab culture'],
    contentTypes: { fashion: 35, lifestyle: 25, travel: 20, culture: 15, other: 5 },
    brands: ['Brands for Less', 'Gucci'],
    growth: { 2022: 0, 2023: 0, 2024: 36000, 2025: 44000, 2026: 40000 },
    growthLabel: '36K → 44K → 40K',
    target: 'GCC/MENA youth, fashion + luxury fans, Arab demographics',
    language: 'Arabic + English',
    tier: 'leader',
    swot: {
      s: ['Араб маданий идентитети', 'Юқори сифатли AI визуал', 'Йирик бренд ҳамкорликлари (Gucci, BFL)', 'Минтақавий етакчи мавқеи'],
      w: ['Engagement rate тахминий', 'Юқори фолловерлар учун паст ER кутилмоқда', 'Контент турлари торроқ'],
      o: ['Vision 2030 доирасида Саудия бозори', 'Араб тилида брендлар сони ўсиши', 'Жонли AI шахсиятга айлантириш'],
      t: ['Реал инфлюенсерлар билан рақобат', 'AI этик муаммолари', 'Бренд ҳамкорликлар тажрибаси чекланган']
    },
    sources: [
      ['Instagram', 'https://www.instagram.com/jjoodofficiall/'],
      ['Visionary Mag', 'https://www.vsnrymag.com/post/exclusive-interview-with-the-region-s-first-fully-ai-generated-influencer-jood'],
      ['Campaign ME', 'https://campaignme.com/ai-influencers-drive-likeability-awareness-in-brands-for-less-campaign/']
    ]
  },
  {
    id: 'alin',
    name: 'Alin',
    handle: '@virtualalin',
    initials: 'A',
    agency: 'Туркия (VML Türkiye эҳтимоли)',
    year: 2023,
    followers: 20300,
    followersLabel: '20.3K',
    er: 6.5,
    erLabel: '6.5%',
    avgLikes: 150,
    avgComments: 3,
    content: ['Fashion', 'Lifestyle', 'Travel', 'Automotive', 'Tech'],
    contentTypes: { fashion: 30, lifestyle: 25, automotive: 25, tech: 15, other: 5 },
    brands: ['Ford Türkiye', 'Sudi Etuz'],
    growth: { 2022: 0, 2023: 5000, 2024: 18000, 2025: 20000, 2026: 20300 },
    growthLabel: '18K → 20.3K',
    target: 'Туркия/MENA Gen Z, fashion + tech ихлосмандлари',
    language: 'Turkish',
    tier: 'leader',
    swot: {
      s: ['Категория энг юқори ER (6.5%)', 'Гўзал CGI дизайн', 'Автомобил нишида бренд лидерлиги (Ford)', 'Юқори post-per-follower самаралилик'],
      w: ['Секин ўсиш', 'Туркия бозорига боғлиқ', 'TikTok йўқ', 'Followers сони чекланган'],
      o: ['MENA арабча контентга ўтиш', 'EV/гибрид brand амбассадорлиги', 'TikTok очиш — катта потенциал'],
      t: ['Engagement пасайиши хавфи', 'Янги Турк/Дубай рақобатчилари']
    },
    sources: [
      ['Grynow', 'https://www.grynow.ae/blog/top-virtual-influencers-in-middle-east.html'],
      ['Imginn', 'https://imginn.com/virtualalin/'],
      ['Instagram', 'https://www.instagram.com/virtualalin/']
    ]
  },
  {
    id: 'misslala',
    name: 'Miss Lala',
    handle: '@misslalaverse',
    initials: 'M',
    agency: 'LaLaVerse (Fairouz Daoud)',
    year: 2023,
    followers: 20100,
    followersLabel: '20.1K',
    er: 0.05,
    erLabel: '0.05%',
    avgLikes: 10,
    avgComments: 0,
    content: ['AI/VR tech', 'Metaverse', 'Culture', 'Creativity'],
    contentTypes: { tech: 35, metaverse: 30, culture: 20, fashion: 10, other: 5 },
    brands: ['ThinkSmart (LaLaVerse)'],
    growth: { 2022: 0, 2023: 8000, 2024: 18000, 2025: 20000, 2026: 20100 },
    growthLabel: '18K → 20.1K',
    target: 'GCC tech ва metaverse ихлосмандлари, B2B аудитория',
    language: 'English',
    tier: 'leader',
    swot: {
      s: ['GCC virtual host пионери', 'Маданият + AI комбинацияси', 'Корпоратив тадбирлар учун қулай', 'Метаверс гилдияси билан алоқалар'],
      w: ['Engagement ҳалокатли паст (0.05%)', 'Чекланган бренд ҳамкорликлари', 'Контент ўзига хослиги паст', 'Аудитория узилгандай'],
      o: ['B2B/event hosting монетизацияси', 'Vision 2030 tech кампаниялари', 'AR/VR тажрибаларга кенгайиш'],
      t: ['ER пасайиши давом этса аккаунт сўнади', 'Янги ракобатчилар тезроқ ўсмоқда']
    },
    sources: [
      ['Grynow', 'https://www.grynow.ae/blog/top-virtual-influencers-in-middle-east.html'],
      ['Zawya', 'https://www.zawya.com/en/press-release/companies-news/lalaverse-introduces-miss-lala-depicting-tech-forward-confluence-of-ai-and-vr-y54l4co0'],
      ['Instagram', 'https://www.instagram.com/misslalaverse/']
    ]
  },
  {
    id: 'metakira',
    name: 'MetaKira',
    handle: '@meta.kira',
    initials: 'K',
    agency: 'Yunna Albegova (one-woman)',
    year: 2022,
    followers: 3800,
    followersLabel: '3.8K',
    er: 1.5,
    erLabel: '~1.5%',
    avgLikes: 50,
    avgComments: 3,
    content: ['Fashion', 'Lifestyle', 'Web3', 'Digital art', 'Dubai'],
    contentTypes: { fashion: 25, lifestyle: 25, web3: 25, art: 15, travel: 10 },
    brands: ['NFT projects (OpenSea)', 'Independent designers'],
    growth: { 2022: 500, 2023: 3000, 2024: 3500, 2025: 3700, 2026: 3800 },
    growthLabel: '3K → 3.8K',
    target: 'Dubai/UAE digital-savvy youth, web3 инсайдерлар',
    language: 'English',
    tier: 'niche',
    swot: {
      s: ['Чин маданий backstory', 'Web3/NFT ниш бошлиғи', 'Эгаси (Yunna) — танилган тиғиз ҳамжамият', 'Брендлар учун аутентик'],
      w: ['Жуда кичик аудитория (3.8K)', 'Монетизация йўқ (бepaid bio)', 'Бир кишилик продукция — кенгайтириш қийин', 'Йирик кампаниялар учун кам ROI'],
      o: ['Web3 брендлари ҳамкорликлари', 'AR/Spatial computing ниш', 'Дубай tech фестивалларда ҳозирлик'],
      t: ['Web3 қизиқиши пасайиши', 'Бренд ҳамкорликнинг бошланиши кеч']
    },
    sources: [
      ['Decential', 'https://www.decential.io/articles/behind-the-one-woman-production-of-meta-kira-dubais-most-popular-virtual-influencer'],
      ['Instagram', 'https://www.instagram.com/meta.kira/'],
      ['LinkedIn', 'https://www.linkedin.com/in/meta-kira']
    ]
  },
  {
    id: 'lailablue',
    name: 'Laila Blue',
    handle: '@chasing.laila',
    initials: 'L',
    agency: 'Аноним дизайнер (UAE)',
    year: 2018,
    followers: 907,
    followersLabel: '907',
    er: 0.8,
    erLabel: '<1%',
    avgLikes: 25,
    avgComments: 1,
    content: ['Fashion', 'Lifestyle', 'Arts', 'Dubai poses'],
    contentTypes: { fashion: 40, lifestyle: 30, art: 20, travel: 10 },
    brands: ['Fendi (early)', 'No major active partnerships'],
    growth: { 2022: 700, 2023: 800, 2024: 850, 2025: 880, 2026: 907 },
    growthLabel: 'Бир текис, секин',
    target: 'UAE/GCC fashion ихлосмандлари, AI/CGI tech savvy',
    language: 'English',
    tier: 'niche',
    swot: {
      s: ['Минтақанинг 1-virtual influencer (2018)', 'Ноёб CGI стили', 'Brand history (Fendi кеппи)', 'Pioneer status — PR қиймат'],
      w: ['907 followers — категория энг кичкина', 'Жами 17 пост, фаоллик паст', 'Бренд ҳамкорликлари йўқ', 'Аккаунт деярли ўлмиш'],
      o: ['Re-launch — пионер сифатида қайта брендинг', 'Nostalgic кампания (Vision 2030 ёки UAE 50)', 'Юқори сифатли AI билан реабилитация'],
      t: ['Янги рақобатчилар follower улушни эгаллаётир', 'Эгаси ноаниқ — стратегик чекловлар']
    },
    sources: [
      ['Gulf News', 'https://gulfnews.com/uae/meet-the-uaes-first-virtual-influencer-1.59680441'],
      ['ITP Live', 'https://itp.live/news/4143-chasing-laila'],
      ['Instagram', 'https://www.instagram.com/chasing.laila/']
    ]
  }
];

const TOTAL_FOLLOWERS = INFLUENCERS.reduce((s, i) => s + i.followers, 0);
INFLUENCERS.forEach(i => { i.share = (i.followers / TOTAL_FOLLOWERS) * 100; });
