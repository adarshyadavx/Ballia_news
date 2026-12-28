// Search-facing names and descriptions for categories and Ballia's tehsils.
// Hindi first (readers search in Hindi), with the English name for "Ballia ... news" searches.

// `towns`: main places of each tehsil. Shown on the area page and used by the automatic news
// (pipeline/ai.ts) to file a story under the right tehsil.
export const AREAS = [
  { slug: "ballia-sadar", name: "बलिया सदर", en: "Ballia Sadar", towns: "बलिया शहर, फेफना, नरही और चितबड़ागांव", townsEn: "Ballia city, Phephna, Narahi and Chitbaragaon" },
  { slug: "bansdih", name: "बांसडीह", en: "Bansdih", towns: "बांसडीह, रेवती, सहतवार और मनियर", townsEn: "Bansdih, Reoti, Sahatwar and Maniyar" },
  { slug: "rasra", name: "रसड़ा", en: "Rasra", towns: "रसड़ा नगर और आसपास के गांवों", townsEn: "Rasra town and nearby villages" },
  { slug: "belthara-road", name: "बेल्थरा रोड", en: "Belthara Road", towns: "बेल्थरा रोड, उभांव और सीयर", townsEn: "Belthara Road, Ubhaon and Siyar" },
  { slug: "sikandarpur", name: "सिकंदरपुर", en: "Sikandarpur", towns: "सिकंदरपुर, नवानगर, पंदह और खेजुरी", townsEn: "Sikandarpur, Nawanagar, Pandah and Khejuri" },
  { slug: "bairia", name: "बैरिया", en: "Bairia", towns: "बैरिया, दोकटी, लालगंज और सुरेमनपुर", townsEn: "Bairia, Dokati, Lalganj and Suremanpur" },
] as const;

export type Area = (typeof AREAS)[number];
export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);
export const areaByName = (name?: string | null) => AREAS.find((a) => a.name === name);

const CATEGORY_EN: Record<string, string> = {
  "ballia-city": "Ballia City", tehsil: "Tehsils", crime: "Crime", politics: "Politics", education: "Education",
  sports: "Sports", agriculture: "Agriculture", culture: "Religion & Culture", jobs: "Jobs", "uttar-pradesh": "Uttar Pradesh",
};

// Text of an area page, also used as its description in search results.
export const areaText = (a: Area) => ({
  hi: `${a.towns} की ताज़ा खबरें। ${a.name} तहसील, बलिया में अपराध, हादसे, राजनीति, शिक्षा, किसान और प्रशासन से जुड़ी हिंदी न्यूज़।`,
  en: `The latest news from ${a.townsEn} in ${a.en} tehsil, Ballia: crime, accidents, politics, education, farming and administration.`,
});

export const categoryEn = (slug: string) => CATEGORY_EN[slug] ?? null;

const CATEGORY_SEO: Record<string, { title: string; description: string }> = {
  "ballia-city": { title: "बलिया शहर की ताज़ा खबरें (Ballia City News)", description: "बलिया शहर की ताज़ा खबरें: नगर पालिका, प्रशासन, सड़क, बिजली, पानी और शहर की हर बड़ी-छोटी हिंदी न्यूज़। Ballia city news in Hindi." },
  tehsil: { title: "बलिया की तहसीलों की खबरें (Ballia Tehsil News)", description: "बांसडीह, रसड़ा, बेल्थरा रोड, सिकंदरपुर, बैरिया और बलिया सदर तहसील की ताज़ा खबरें। Ballia tehsil and village news in Hindi." },
  crime: { title: "बलिया क्राइम न्यूज़ - अपराध की ताज़ा खबरें (Ballia Crime News)", description: "बलिया जिले में अपराध, पुलिस कार्रवाई, गिरफ्तारी, हादसे और अदालत की ताज़ा हिंदी खबरें। Ballia crime news today." },
  politics: { title: "बलिया राजनीति समाचार (Ballia Politics News)", description: "बलिया की राजनीति: विधायक, सांसद, चुनाव, पार्टियों और जिला पंचायत की ताज़ा हिंदी खबरें। Ballia political news." },
  education: { title: "बलिया शिक्षा समाचार (Ballia Education News)", description: "बलिया के स्कूल, कॉलेज, परीक्षा, रिजल्ट और शिक्षा विभाग की ताज़ा हिंदी खबरें। Ballia education news." },
  sports: { title: "बलिया खेल समाचार (Ballia Sports News)", description: "बलिया के खिलाड़ियों, क्रिकेट, वॉलीबॉल, कबड्डी और खेल प्रतियोगिताओं की ताज़ा खबरें। Ballia sports news." },
  agriculture: { title: "बलिया कृषि समाचार - किसान और खेती (Ballia Agriculture News)", description: "बलिया के किसानों, फसल, खाद, बीज, मंडी भाव और कृषि योजनाओं की ताज़ा हिंदी खबरें। Ballia farming news." },
  culture: { title: "बलिया धर्म-संस्कृति समाचार, ददरी मेला (Ballia Culture News)", description: "ददरी मेला, गंगा स्नान, मंदिर, त्योहार और बलिया की संस्कृति व साहित्य की ताज़ा खबरें। Ballia religious and cultural news." },
  jobs: { title: "बलिया नौकरी समाचार - रोजगार मेला और भर्ती (Ballia Jobs News)", description: "बलिया में नौकरी, रोजगार मेला, भर्ती और नियुक्ति की ताज़ा जानकारी। Ballia jobs and employment news." },
  "uttar-pradesh": { title: "उत्तर प्रदेश समाचार - बलिया से जुड़ी खबरें (UP News)", description: "उत्तर प्रदेश की वे खबरें जिनका असर बलिया पर पड़ता है: सरकार, योजनाएं, मौसम और प्रशासन। UP news in Hindi." },
};

export const categorySeo = (slug: string, name: string) =>
  CATEGORY_SEO[slug] ?? { title: `बलिया ${name} समाचार`, description: `बलिया न्यूज़ पर ${name} की ताज़ा हिंदी खबरें।` };
