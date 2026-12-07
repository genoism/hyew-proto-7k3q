/* HYEW prototype sample data.
 * Topics: the first 10 are from the existing site outline.
 * The last 5 (tefillah, brachos, yom-tov, tzedakah, medical) are
 * PLACEHOLDER extras pending the author's full topic list. The final
 * list will be longer than 10. Topics themselves stay a flat list;
 * optional subtopics (children of a topic) are used by the prototype's
 * “Topic → Subtopics → Q&As” drilldown.
 * All Q&A answers are SAMPLE PLACEHOLDERS — not psak, no real citations.
 */
window.HYEW = window.HYEW || {};

/* Topic groups: display order on the homepage index. A topic belongs to
 * exactly one display group (for layout only). Q&As may tag any number of
 * topics — the list itself stays flat. Halacha sheets are not topic-tagged. */
HYEW.topicGroups = [
  { id: "year",        en: "The Jewish Year" },
  { id: "daily",       en: "Daily Life" },
  { id: "family",      en: "Family & Life Cycle" },
  { id: "people",      en: "Between People" },
  { id: "foundations", en: "Foundations" }
];

/* Topics, in display order within each group. "placeholder" marks the 5
 * extras pending the author's full list. */
HYEW.topics = [
  { id: "shabbos",         group: "year",          en: "Shabbos",                      he: "שבת" },
  { id: "yom-tov",         group: "year",          en: "Yom Tov",                      he: "יום טוב" },  /* placeholder */
  { id: "jewish-calendar", group: "year",          en: "Jewish Calendar",              he: "הלוח העברי" },
  { id: "daily-living",    group: "daily",         en: "Daily Living",                 he: "הלכות יום יום" },
  { id: "tefillah",        group: "daily",         en: "Tefillah",                     he: "תפילה" },  /* placeholder */
  { id: "brachos",         group: "daily",         en: "Brachos",                      he: "ברכות" },  /* placeholder */
  { id: "kashrus",         group: "daily",         en: "Kashrus",                      he: "כשרות" },
  { id: "life-cycle",      group: "family",        en: "Life Cycle Events",            he: "מעגל החיים" },
  { id: "marital-family",  group: "family",        en: "Marital & Family Laws",        he: "הלכות אישות וטהרת המשפחה" },
  { id: "mourning",        group: "family",        en: "Mourning & Burial",            he: "הלכות אבילות וקבורה" },
  { id: "medical",         group: "family",        en: "Medical Halacha",              he: "הלכות רפואה" },  /* placeholder */
  { id: "monetary",        group: "people",        en: "Monetary Laws",                he: "הלכות ממונות" },
  { id: "tzedakah",        group: "people",        en: "Tzedakah",                     he: "צדקה" },  /* placeholder */
  { id: "hashkafa",        group: "foundations",   en: "Hashkafa / Jewish Outlook",    he: "השקפה" },
  { id: "commandments",    group: "foundations",   en: "Commandments & Prohibitions",  he: "מצוות ואיסורים" }
];


/* Subtopics, in display order within each parent topic. Hebrew names
 * and the groupings themselves are PLACEHOLDERS pending the author. */
HYEW.subtopics = [
  /* shabbos */
  { id: "shabbos-melacha",  parent: "shabbos",         en: "Melacha",                     he: "מלאכה" },
  { id: "shabbos-kiddush",  parent: "shabbos",         en: "Kiddush & the Seudah",        he: "קידוש וסעודה" },
  { id: "shabbos-refuah",   parent: "shabbos",         en: "Medicine & Visiting",         he: "רפואה בשבת" },
  { id: "shabbos-zmanim",   parent: "shabbos",         en: "Times & Preparations",        he: "זמנים והכנות" },
  /* yom-tov */
  { id: "yom-tov-kiddush",  parent: "yom-tov",         en: "Kiddush",                     he: "קידוש" },
  { id: "yom-tov-cooking",  parent: "yom-tov",         en: "Cooking & Eruv Tavshilin",    he: "בישול ועירוב תבשילין" },
  { id: "yom-tov-sukkah",   parent: "yom-tov",         en: "Sukkah",                      he: "סוכה" },
  { id: "yom-tov-shofar",   parent: "yom-tov",         en: "Shofar",                      he: "שופר" },
  /* jewish-calendar */
  { id: "calendar-zmanim",  parent: "jewish-calendar", en: "Zmanim",                      he: "זמנים" },
  { id: "calendar-mitzvos", parent: "jewish-calendar", en: "Dates of Mitzvos",            he: "זמני מצוות" },
  { id: "calendar-seasons", parent: "jewish-calendar", en: "Seasons & Special Days",      he: "תקופות" },
  /* daily-living */
  { id: "daily-morning",    parent: "daily-living",    en: "Morning Routine",             he: "הלכות השכמה" },
  { id: "daily-kitchen",    parent: "daily-living",    en: "Kitchen & Food",              he: "המטבח" },
  { id: "daily-home",       parent: "daily-living",    en: "The Home",                    he: "דיני הבית" },
  /* tefillah */
  { id: "tefillah-shema",   parent: "tefillah",        en: "Shema",                       he: "קריאת שמע" },
  { id: "tefillah-times",   parent: "tefillah",        en: "Times of Tefillah",           he: "זמני תפילה" },
  { id: "tefillah-before",  parent: "tefillah",        en: "Before Davening",             he: "לפני התפילה" },
  /* brachos */
  { id: "brachos-food",     parent: "brachos",         en: "Brachos on Food",             he: "ברכות הנהנין" },
  { id: "brachos-reiyah",   parent: "brachos",         en: "Blessings on Seeing",         he: "ברכות הראייה" },
  /* kashrus */
  { id: "kashrus-basar-chalav", parent: "kashrus",     en: "Meat & Dairy",                he: "בשר בחלב" },
  { id: "kashrus-hechsher", parent: "kashrus",         en: "Hechsherim",                  he: "הכשרים" },
  { id: "kashrus-kelim",    parent: "kashrus",         en: "Kelim & Appliances",          he: "כלים" },
  /* life-cycle */
  { id: "lifecycle-wedding", parent: "life-cycle",     en: "Weddings",                    he: "נישואין" },
  { id: "lifecycle-bris",   parent: "life-cycle",      en: "Bris Milah",                  he: "ברית מילה" },
  { id: "lifecycle-yerusha", parent: "life-cycle",     en: "Inheritance",                 he: "ירושה" },
  /* marital-family */
  { id: "family-wedding",   parent: "marital-family",  en: "The Wedding",                 he: "הנישואין" },
  { id: "family-minhagim",  parent: "marital-family",  en: "Minhagim in Marriage",        he: "מנהגי אישות" },
  /* mourning */
  { id: "mourning-shivah",  parent: "mourning",        en: "Shivah & Shloshim",           he: "שבעה ושלושים" },
  { id: "mourning-kaddish", parent: "mourning",        en: "Kaddish",                     he: "קדיש" },
  /* medical */
  { id: "medical-shabbos",  parent: "medical",         en: "Treatment on Shabbos",        he: "רפואה בשבת" },
  { id: "medical-fasts",    parent: "medical",         en: "Illness & Fast Days",         he: "חולה בתענית" },
  /* monetary */
  { id: "monetary-maaser",  parent: "monetary",        en: "Maaser Kesafim",              he: "מעשר כספים" },
  { id: "monetary-yerusha", parent: "monetary",        en: "Inheritance & Wills",         he: "ירושה וצוואות" },
  /* tzedakah */
  { id: "tzedakah-maaser",  parent: "tzedakah",        en: "Maaser Kesafim",              he: "מעשר כספים" },
  { id: "tzedakah-giving",  parent: "tzedakah",        en: "How to Give",                 he: "נתינת צדקה" },
  /* hashkafa */
  { id: "hashkafa-minhagim", parent: "hashkafa",       en: "Reasons for Minhagim",        he: "טעמי המנהגים" },
  { id: "hashkafa-bitachon", parent: "hashkafa",       en: "Bitachon",                    he: "בטחון" },
  /* commandments */
  { id: "mitzvos-mezuzah",  parent: "commandments",    en: "Mezuzah",                     he: "מזוזה" },
  { id: "mitzvos-tzitzis",  parent: "commandments",    en: "Tzitzis & Tallis",            he: "ציצית" },
  { id: "mitzvos-shofar",   parent: "commandments",    en: "Shofar",                      he: "שופר" },
  { id: "mitzvos-fasts",    parent: "commandments",    en: "Fasts",                       he: "תעניות" }
];

HYEW.qa = [
  {
    id: "qa-01",
    slug: "if-i-only-tasted-meat-and-did-not-swallow",
    question: "If I only tasted meat and did not swallow, must I wait before eating dairy?",
    answer: "Sample answer (placeholder, not a psak): This is a commonly asked kashrus question. A full answer would distinguish between tasting, chewing, and swallowing, whether less than a kezayis makes a difference, and would note that family minhag and a rav’s guidance matter. Please ask your rav for a personal ruling.",
    topics: ["kashrus"],
    subtopics: ["kashrus-basar-chalav"]
  },
  {
    id: "qa-02",
    slug: "may-i-set-a-timer-before-shabbos",
    question: "May I set a timer before Shabbos to turn lights on or off?",
    answer: "Sample answer (placeholder, not a psak): Many households use pre-set timers for lights. A full answer would cover what may be set before Shabbos, what should not be adjusted on Shabbos itself, and common household cases. Please ask your rav for a personal ruling.",
    topics: ["shabbos"],
    subtopics: ["shabbos-melacha"]
  },
  {
    id: "qa-03",
    slug: "can-kiddush-be-recited-over-grape-juice",
    question: "Can Kiddush be recited over grape juice?",
    answer: "Sample answer (placeholder, not a psak): Grape juice is widely used for Kiddush. A full answer would address whether wine is preferred l’chatchilah, how much must be drunk (a revi’is or less), when juice is fully acceptable, and which berachah acharonah follows it. Please ask your rav for a personal ruling.",
    topics: ["shabbos", "yom-tov"],
    subtopics: ["shabbos-kiddush", "yom-tov-kiddush"]
  },
  {
    id: "qa-04",
    slug: "does-ordinary-bottled-water-need-a-hechsher",
    question: "Does ordinary bottled water need a hechsher?",
    answer: "Sample answer (placeholder, not a psak): Plain water is often treated differently from flavored or processed drinks. A full answer would distinguish unflavored water from seltzer and added-ingredient beverages, and note that local practice can vary. Please ask your rav for a personal ruling.",
    topics: ["kashrus", "daily-living"],
    subtopics: ["kashrus-hechsher", "daily-kitchen"]
  },
  {
    id: "qa-05",
    slug: "how-do-i-keep-shabbos-when-flying",
    question: "How do I keep Shabbos when flying across time zones?",
    answer: "Sample answer (placeholder, not a psak): Travel across time zones raises questions about when Shabbos begins and ends. A full answer would depend on the flight path, departure and arrival times, and when twilight is observed. This needs a rav who can work through the itinerary with you.",
    topics: ["shabbos", "jewish-calendar"],
    subtopics: ["shabbos-zmanim", "calendar-zmanim"]
  },
  {
    id: "qa-06",
    slug: "may-maaser-money-be-given-to-a-close-relative",
    question: "May maaser money be given to a close relative?",
    answer: "Sample answer (placeholder, not a psak): Supporting family and giving maaser can overlap, and poskim discuss when a relative is a fitting recipient. A full answer would consider the relative’s need and whether other tzedakah obligations have been met. Please ask your rav for a personal ruling.",
    topics: ["tzedakah", "monetary"],
    subtopics: ["tzedakah-maaser", "monetary-maaser"]
  },
  {
    id: "qa-07",
    slug: "when-may-a-mourner-return-to-work",
    question: "When may a mourner return to work after the burial?",
    answer: "Sample answer (placeholder, not a psak): The days of shivah, and work during that period, follow a set of well-known halachos, with limited exceptions for financial need. A full answer would depend on the mourner’s relationship to the deceased and the type of work. Please ask your rav for a personal ruling.",
    topics: ["mourning"],
    subtopics: ["mourning-shivah"]
  },
  {
    id: "qa-08",
    slug: "is-breaking-a-glass-under-the-chuppah-required",
    question: "Is breaking a glass under the chuppah required?",
    answer: "Sample answer (placeholder, not a psak): Breaking a glass is a widespread wedding custom recalling the destruction of the Beis Hamikdash. A full answer would describe the custom’s place in the ceremony and whether it is treated as obligatory practice. Please ask your rav for a personal ruling.",
    topics: ["life-cycle", "marital-family"],
    subtopics: ["lifecycle-wedding", "family-wedding"]
  },
  {
    id: "qa-09",
    slug: "may-i-take-medicine-on-shabbos",
    question: "May I take medicine on Shabbos for a mild headache?",
    answer: "Sample answer (placeholder, not a psak): Medicine on Shabbos depends on the severity of the condition and the form of the remedy. A full answer would distinguish serious illness from minor discomfort, and prepared liquid or pill forms from crushing or mixing. Please ask your rav for a personal ruling.",
    topics: ["shabbos", "medical"],
    subtopics: ["shabbos-refuah", "medical-shabbos"]
  },
  {
    id: "qa-10",
    slug: "what-bracha-is-said-on-granola",
    question: "What bracha is said on granola or a mixed cereal?",
    answer: "Sample answer (placeholder, not a psak): Mixed foods can take the blessing of the main ingredient, or more than one blessing, depending on how they are eaten. A full answer would consider oats, clusters, flakes, and added fruit. Please ask your rav for a personal ruling.",
    topics: ["brachos", "daily-living"],
    subtopics: ["brachos-food", "daily-kitchen"]
  },
  {
    id: "qa-11",
    slug: "can-mincha-still-be-davened-after-sunset",
    question: "Can mincha still be davened after sunset?",
    answer: "Sample answer (placeholder, not a psak): The close of the mincha window is debated, and some communities are more lenient in pressing circumstances between sunset and nightfall. A full answer would depend on the clock time, the season, and your community’s practice. Please ask your rav for a personal ruling.",
    topics: ["tefillah", "jewish-calendar"],
    subtopics: ["tefillah-times", "calendar-zmanim"]
  },
  {
    id: "qa-12",
    slug: "may-i-cook-on-yom-tov-for-shabbos",
    question: "May I cook on Yom Tov for Shabbos if I did not make an eruv tavshilin?",
    answer: "Sample answer (placeholder, not a psak): An eruv tavshilin is the usual way to cook on Yom Tov for Shabbos when the two days meet. A full answer would cover what to do if it was forgotten, who can make it, and until when. Please ask your rav for a personal ruling.",
    topics: ["yom-tov", "shabbos"],
    subtopics: ["yom-tov-cooking", "shabbos-zmanim"]
  },
  {
    id: "qa-13",
    slug: "does-a-sukkah-standing-under-a-tree-fulfill",
    question: "Does a sukkah standing under a tree fulfill the mitzvah?",
    answer: "Sample answer (placeholder, not a psak): Sechach generally must be open to the sky, and a tree overhead is a classic problem. A full answer would discuss how much of the sukkah is covered, the density of the branches, and whether the sukkah can be used. Please ask your rav for a personal ruling.",
    topics: ["yom-tov"],
    subtopics: ["yom-tov-sukkah"]
  },
  {
    id: "qa-14",
    slug: "why-do-we-cover-our-eyes-for-shema",
    question: "Why do we cover our eyes for the first verse of Shema?",
    answer: "Sample answer (placeholder, not a psak): Covering the eyes during the first pasuk is a widespread practice of kavanah, so that one accepts ol malchus Shamayim without distraction. A full answer would describe the custom and when it is done. This is a sample explanation only.",
    topics: ["tefillah", "hashkafa"],
    subtopics: ["tefillah-shema", "hashkafa-minhagim"]
  },
  {
    id: "qa-15",
    slug: "may-i-open-a-fold-up-umbrella-on-shabbos",
    question: "May I open a fold-up umbrella on Shabbos?",
    answer: "Sample answer (placeholder, not a psak): Opening a portable umbrella on Shabbos is commonly treated as a problem of making a tent-like covering. A full answer would address umbrellas, strollers, and similar cases. Please ask your rav for a personal ruling.",
    topics: ["shabbos"],
    subtopics: ["shabbos-melacha"]
  },
  {
    id: "qa-16",
    slug: "what-is-the-earliest-time-for-a-bris-milah",
    question: "What is the earliest time of day for a bris milah?",
    answer: "Sample answer (placeholder, not a psak): A bris is performed by day, and communities often prefer the morning. A full answer would cover the earliest clock time, delaying for a medical reason, and a bris on Shabbos. Please ask your rav for a personal ruling.",
    topics: ["life-cycle", "jewish-calendar"],
    subtopics: ["lifecycle-bris", "calendar-mitzvos"]
  },
  {
    id: "qa-17",
    slug: "must-i-wash-netilas-yadayim-upon-waking",
    question: "Must I wash netilas yadayim immediately upon waking?",
    answer: "Sample answer (placeholder, not a psak): Morning netilas yadayim is a well-established daily practice. A full answer would discuss washing before walking four amos, keeping water at the bedside, and what to do if water is not nearby. Please ask your rav for a personal ruling.",
    topics: ["daily-living", "tefillah"],
    subtopics: ["daily-morning", "tefillah-before"]
  },
  {
    id: "qa-18",
    slug: "may-the-same-microwave-be-used-for-milchig-and-fleishig",
    question: "May the same microwave be used for milchig and fleishig foods?",
    answer: "Sample answer (placeholder, not a psak): Shared appliances raise questions of residue, steam, and how food is covered. A full answer would consider dairy and meat use, waiting times, and whether a microwave can be kashered. Please ask your rav for a personal ruling.",
    topics: ["kashrus", "daily-living"],
    subtopics: ["kashrus-kelim", "daily-kitchen"]
  },
  {
    id: "qa-19",
    slug: "how-is-maaser-calculated-on-a-salary",
    question: "How is maaser calculated on a salary?",
    answer: "Sample answer (placeholder, not a psak): Maaser is commonly taken from net income, though some give from gross and some give a fifth. A full answer would address taxes, deductions, and household expenses. Please ask your rav for a personal ruling.",
    topics: ["tzedakah", "monetary"],
    subtopics: ["tzedakah-maaser", "monetary-maaser"]
  },
  {
    id: "qa-20",
    slug: "may-i-visit-the-sick-on-shabbos",
    question: "May I visit the sick on Shabbos?",
    answer: "Sample answer (placeholder, not a psak): Bikur cholim is a mitzvah, and visiting on Shabbos is often encouraged when it comforts the patient. A full answer would note what not to say, traveling to a hospital, and carrying. Please ask your rav for a personal ruling.",
    topics: ["medical", "shabbos"],
    subtopics: ["shabbos-refuah", "medical-shabbos"]
  },
  {
    id: "qa-21",
    slug: "may-a-will-assign-property-differently-than-din-torah",
    question: "May a will assign property differently than din Torah?",
    answer: "Sample answer (placeholder, not a psak): Inheritance in halacha follows a set order, and civil wills sometimes need additional halachic instruments to take effect. A full answer is highly individual and should be prepared with a rav and, where needed, a lawyer familiar with these documents.",
    topics: ["monetary", "life-cycle"],
    subtopics: ["monetary-yerusha", "lifecycle-yerusha"]
  },
  {
    id: "qa-22",
    slug: "why-is-the-challah-covered-during-kiddush",
    question: "Why is the challah covered during Kiddush?",
    answer: "Sample answer (placeholder, not a psak): Covering the challah during Kiddush is a familiar Shabbos practice, often explained as a matter of honor for the bread and the order of blessings. A full answer would present the usual reasons and when the cover is removed. This is a sample explanation only.",
    topics: ["shabbos", "hashkafa"],
    subtopics: ["shabbos-kiddush", "hashkafa-minhagim"]
  },
  {
    id: "qa-23",
    slug: "may-i-eat-or-drink-before-morning-davening",
    question: "May I eat or drink before morning davening?",
    answer: "Sample answer (placeholder, not a psak): Eating a meal before shacharis is generally avoided; drinking and cases of weakness are often treated more leniently. A full answer would distinguish water, coffee, and food, and address someone who is unwell. Please ask your rav for a personal ruling.",
    topics: ["tefillah", "daily-living"],
    subtopics: ["tefillah-before", "daily-morning"]
  },
  {
    id: "qa-24",
    slug: "does-a-hotel-room-require-a-mezuzah",
    question: "Does a hotel room require a mezuzah?",
    answer: "Sample answer (placeholder, not a psak): A mezuzah depends on the kind of dwelling and how long one stays. A full answer would distinguish a hotel room, a rented apartment, and a longer stay, and who is responsible for affixing it. Please ask your rav for a personal ruling.",
    topics: ["commandments", "daily-living"],
    subtopics: ["mitzvos-mezuzah", "daily-home"]
  },
  {
    id: "qa-25",
    slug: "what-bracha-is-recited-on-seeing-fruit-trees-in-bloom",
    question: "What bracha is recited on seeing fruit trees in bloom?",
    answer: "Sample answer (placeholder, not a psak): There is a seasonal blessing said on blossoming fruit trees in the spring, with conditions about when and how often it is said. A full answer would cover the time of year, whether the trees must be fruit-bearing, and if it can be said in a city. Please ask your rav for a personal ruling.",
    topics: ["brachos", "jewish-calendar"],
    subtopics: ["brachos-reiyah", "calendar-seasons"]
  },
  {
    id: "qa-26",
    slug: "what-bracha-is-said-on-chocolate",
    question: "What bracha is said on chocolate?",
    answer: "Sample answer (placeholder, not a psak): Chocolate can take different blessings depending on how it is made — whether it is mostly cocoa, has a filling, or is eaten as a candy. A full answer would distinguish a plain bar from nuts, wafers, and filled chocolates. Please ask your rav for a personal ruling.",
    topics: ["brachos"],
    subtopics: ["brachos-food"]
  },
  {
    id: "qa-27",
    slug: "may-a-married-couple-keep-different-family-minhagim",
    question: "May a married couple keep different family minhagim?",
    answer: "Sample answer (placeholder, not a psak): After marriage, couples often need to decide whose family customs to follow for waiting between meat and dairy, kitniyos, and similar practices. A full answer would depend on the couple’s communities and which customs are treated as binding. Please ask your rav for a personal ruling.",
    topics: ["marital-family"],
    subtopics: ["family-minhagim"]
  },
  {
    id: "qa-28",
    slug: "is-a-ketubah-required-at-every-jewish-wedding",
    question: "Is a ketubah required at every Jewish wedding?",
    answer: "Sample answer (placeholder, not a psak): A ketubah is a standard and required part of a Jewish wedding, and the wording and witnesses follow set rules. A full answer would cover when it is written, who may sign, and what to do if it is lost. Please ask your rav for a personal ruling.",
    topics: ["marital-family", "life-cycle"],
    subtopics: ["family-wedding", "lifecycle-wedding"]
  },
  {
    id: "qa-29",
    slug: "may-a-mourner-attend-a-wedding-during-shloshim",
    question: "May a mourner attend a wedding during shloshim?",
    answer: "Sample answer (placeholder, not a psak): A mourner’s attendance at a wedding is limited during shivah and shloshim, with some distinctions between close relatives and other simchos. A full answer would depend on the relationship to the deceased, the type of celebration, and whether the mourner has a role in the wedding. Please ask your rav for a personal ruling.",
    topics: ["mourning", "life-cycle"],
    subtopics: ["mourning-shivah", "lifecycle-wedding"]
  },
  {
    id: "qa-30",
    slug: "how-long-is-kaddish-recited-for-a-parent",
    question: "How long is kaddish recited for a parent?",
    answer: "Sample answer (placeholder, not a psak): Kaddish for a parent is commonly recited for eleven months, and the calendar counting has a few well-known details. A full answer would cover who recites it, when a leap year changes the count, and yahrzeit. Please ask your rav for a personal ruling.",
    topics: ["mourning"],
    subtopics: ["mourning-kaddish"]
  },
  {
    id: "qa-31",
    slug: "may-a-person-who-is-ill-eat-on-a-fast-day",
    question: "May a person who is ill eat on a fast day?",
    answer: "Sample answer (placeholder, not a psak): Fast days have different levels of obligation, and a person who is ill is often treated more leniently, especially if fasting would cause harm. A full answer would distinguish Yom Kippur, Tishah B’Av, and the minor fasts, and should be decided with a rav who knows the person’s condition. Please ask your rav for a personal ruling.",
    topics: ["medical", "commandments"],
    subtopics: ["medical-fasts", "mitzvos-fasts"]
  },
  {
    id: "qa-32",
    slug: "must-i-give-tzedakah-to-every-person-who-asks",
    question: "Must I give tzedakah to every person who asks?",
    answer: "Sample answer (placeholder, not a psak): There is a mitzvah to give to the poor, and also guidance about how much to give and when one may decline. A full answer would discuss giving in one’s city first, organized collections, and a person whose need is uncertain. Please ask your rav for a personal ruling.",
    topics: ["tzedakah"],
    subtopics: ["tzedakah-giving"]
  },
  {
    id: "qa-33",
    slug: "why-do-we-say-im-yirtzeh-hashem",
    question: "Why do we say im yirtzeh Hashem when speaking about the future?",
    answer: "Sample answer (placeholder, not a psak): Adding “im yirtzeh Hashem” when speaking of the future is a familiar expression of bitachon, that plans depend on Heaven. A full answer would describe the custom and when people are particular about it. This is a sample explanation only.",
    topics: ["hashkafa"],
    subtopics: ["hashkafa-bitachon"]
  },
  {
    id: "qa-34",
    slug: "does-a-borrowed-tallis-fulfill-the-mitzvah-of-tzitzis",
    question: "Does a borrowed tallis fulfill the mitzvah of tzitzis?",
    answer: "Sample answer (placeholder, not a psak): A man may often fulfill the mitzvah with a borrowed tallis, though some distinguish a synagogue tallis from one taken without permission, and a blessing may depend on the case. A full answer would also address a borrowed tallis gadol versus tzitzis worn all day. Please ask your rav for a personal ruling.",
    topics: ["commandments"],
    subtopics: ["mitzvos-tzitzis"]
  },
  {
    id: "qa-35",
    slug: "must-i-hear-the-shofar-myself",
    question: "Must I hear the shofar myself, or may someone else blow it for me?",
    answer: "Sample answer (placeholder, not a psak): The mitzvah is to hear the shofar, and one person commonly blows for many others. A full answer would cover intention, hearing through a hearing aid or a wall, and someone who cannot get to shul. Please ask your rav for a personal ruling.",
    topics: ["commandments", "yom-tov"],
    subtopics: ["mitzvos-shofar", "yom-tov-shofar"]
  }
];

/* Chumashim and parshiyos, in order (54). Combined parshiyos
 * (Vayakhel-Pekudei, Nitzavim-Vayeilech, etc.) are listed separately. */
HYEW.books = [
  { id: "bereishis", en: "Bereishis", he: "בראשית", parshiyos: [
    ["bereishis","Bereishis","בראשית"],["noach","Noach","נח"],["lech-lecha","Lech Lecha","לך לך"],
    ["vayeira","Vayeira","וירא"],["chayei-sarah","Chayei Sarah","חיי שרה"],["toldos","Toldos","תולדות"],
    ["vayeitzei","Vayeitzei","ויצא"],["vayishlach","Vayishlach","וישלח"],["vayeishev","Vayeishev","וישב"],
    ["mikeitz","Mikeitz","מקץ"],["vayigash","Vayigash","ויגש"],["vayechi","Vayechi","ויחי"] ] },
  { id: "shemos", en: "Shemos", he: "שמות", parshiyos: [
    ["shemos","Shemos","שמות"],["vaeira","Va’eira","וארא"],["bo","Bo","בא"],["beshalach","Beshalach","בשלח"],
    ["yisro","Yisro","יתרו"],["mishpatim","Mishpatim","משפטים"],["terumah","Terumah","תרומה"],
    ["tetzaveh","Tetzaveh","תצוה"],["ki-sisa","Ki Sisa","כי תשא"],["vayakhel","Vayakhel","ויקהל"],
    ["pekudei","Pekudei","פקודי"] ] },
  { id: "vayikra", en: "Vayikra", he: "ויקרא", parshiyos: [
    ["vayikra","Vayikra","ויקרא"],["tzav","Tzav","צו"],["shemini","Shemini","שמיני"],["tazria","Tazria","תזריע"],
    ["metzora","Metzora","מצורע"],["acharei-mos","Acharei Mos","אחרי מות"],["kedoshim","Kedoshim","קדושים"],
    ["emor","Emor","אמור"],["behar","Behar","בהר"],["bechukosai","Bechukosai","בחקתי"] ] },
  { id: "bamidbar", en: "Bamidbar", he: "במדבר", parshiyos: [
    ["bamidbar","Bamidbar","במדבר"],["nasso","Nasso","נשא"],["behaaloscha","Beha’aloscha","בהעלתך"],
    ["shelach","Shelach","שלח"],["korach","Korach","קרח"],["chukas","Chukas","חקת"],["balak","Balak","בלק"],
    ["pinchas","Pinchas","פינחס"],["matos","Matos","מטות"],["masei","Masei","מסעי"] ] },
  { id: "devarim", en: "Devarim", he: "דברים", parshiyos: [
    ["devarim","Devarim","דברים"],["vaeschanan","Va’eschanan","ואתחנן"],["eikev","Eikev","עקב"],
    ["reeh","Re’eh","ראה"],["shoftim","Shoftim","שופטים"],["ki-seitzei","Ki Seitzei","כי תצא"],
    ["ki-savo","Ki Savo","כי תבוא"],["nitzavim","Nitzavim","נצבים"],["vayeilech","Vayeilech","וילך"],
    ["haazinu","Ha’azinu","האזינו"],["vzos-haberachah","V’zos HaBerachah","וזאת הברכה"] ] }
];
HYEW.parshaBySlug = {};
HYEW.books.forEach(function (b) {
  b.parshiyos = b.parshiyos.map(function (p) {
    var o = { slug: p[0], en: p[1], he: p[2], book: b.id };
    HYEW.parshaBySlug[o.slug] = o;
    return o;
  });
});

/* Imported papers have a full `body`. Remaining entries without a body
 * are placeholders and get a clearly-labelled stand-in from site.js.
 * Each real import retires one placeholder (see tools/import_sheet/PROCESS.md). */
var SHEET_136_BODY = [
  '<p class="q">Q: If one finds himself taking care of guests when his <span lang="he" dir="rtl">סדר לימוד קבוע</span> / regular learning schedule or his only opportunity to daven <span lang="he" dir="rtl">תפילה בציבור</span> comes up, which takes precedence?</p>',
  '<p>A: The Meiri (<i>Shabbos</i> 127a) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">לעולם ישתדל אדם בהכנסת אורחים שאין לך מצוה גדולה מזו</p>',
  '<p>Always try to perform <i>hachnasas orchim</i>, for there is no <i>mitzvah</i> greater than it!</p>',
  '<p>Aside for being <span lang="he" dir="rtl">מקיים</span> the <i>mitzvah</i> of <span lang="he" dir="rtl">ואהבת לרעך כמוך</span>, to love your fellow as yourself (<i>Vayikro</i> 19:18 &amp; Rambam <i>Hilchos Aveilus</i> 14:1), <i>hachnasas orchim</i> is a way of fulfilling the <i>mitzvah</i> of <span lang="he" dir="rtl">והלכת בדרכיו</span>, emulating Hashem Himself (<i>Devarim</i> 13:5, <i>Sota</i> 14a).</p>',
  '<p>The <span lang="he" dir="rtl">שלה הקדוש</span> (<i>parshas Vayeira, Ner Mitzvah</i>) adds that just as Hashem provides for and sustains the entire world, so too should we emulate His ways by opening our homes and welcoming others.</p>',
  '<p>There are different <span lang="he" dir="rtl">מאמרי חז״ל</span> that discuss the centrality and great significance of the <i>mitzvah</i> of <span lang="he" dir="rtl">הכנסת אורחים</span>.</p>',
  '<p>The <i>Baalei Mussar</i> (see <i>Ahavas Chessed</i> 3:2) point out a striking contrast. When the Torah describes Avraham’s meticulous observance of all the <i>mitzvos</i>, it summarizes his devotion in a single <i>pasuk</i>: “Because Avraham obeyed My voice and observed My safeguards, My commandments, My decrees, and My Torahs” (<i>Bereishis</i> 26:5). Yet, when describing the <i>mitzvah</i> of <span lang="he" dir="rtl">הכנסת אורחים</span>, the Torah devotes numerous <span lang="he" dir="rtl">פסוקים</span> to detailing the extraordinary efforts of Avraham and Sarah to host three wayfarers who passed by their tent. This contrast speaks volumes about the <span lang="he" dir="rtl">חשיבות</span> of this <i>mitzvah</i> and a reminder to be <span lang="he" dir="rtl">נתחזק</span> in this <span lang="he" dir="rtl">ענין</span> our entire lives!</p>',
  '<p>Furthermore, the Gemara in <i>Meseches Chagiga</i> (27a) writes that a table around which guests are seated is comparable to a <span lang="he" dir="rtl">מזבח</span> in the <span lang="he" dir="rtl">בית המקדש</span>, and the food is akin to the <span lang="he" dir="rtl">קרבנות</span> that are offered to Hashem.</p>',
  '<p>In <i>Shabbos</i> (127a) the Gemara notes that:</p>',
  '<p class="he-quote" lang="he" dir="rtl">גדולה הכנסת אורחים כהשכמת בית המדרש</p>',
  '<p>“Welcoming guests is as great as rising early to go to the <i>Beis Midrash</i>.”</p>',
  '<p>The Gemara (ibid.) continues:</p>',
  '<p class="he-quote" lang="he" dir="rtl">גדולה הכנסת אורחים מקבלת פני השכינה</p>',
  '<p>“Welcoming guests is greater than greeting the Divine Presence.”</p>',
  '<p>This statement is derived from the behavior of <span lang="he" dir="rtl">אברהם אבינו</span>, who was standing before Hashem when he noticed guests approaching. The Gemara writes that upon seeing his guests Avraham said (<i>Bereishis</i> 18:3):</p>',
  '<p class="he-quote" lang="he" dir="rtl">אִם־נָא מָצָאתִי חֵן בְּעֵינֶיךָ אַל־נָא תַעֲבֹר מֵעַל עַבְדֶּךָ (בראשית י״ח:ג)</p>',
  '<p>“If I have found favor in your eyes, please do not pass by your servant.”</p>',
  '<p>As <span lang="he" dir="rtl">רש״י</span> explains, <span lang="he" dir="rtl">אברהם</span> was asking <span lang="he" dir="rtl">הקב״ה</span> to wait while he went to take care of his guests. This is the source for the principle that <span lang="he" dir="rtl">גדולה הכנסת אורחים מקבלת פני השכינה</span>, welcoming guests is greater than receiving the <span lang="he" dir="rtl">שכינה</span>.</p>',
  '<p>For someone who is already in the midst of taking care of his guests, the standard <span lang="he" dir="rtl">עוסק במצוה פטור מן המצוה</span>, that is, one who is occupied with one <i>mitzvah</i> is exempt from another <i>mitzvah</i> (<i>Succah</i> 25a), applies. However, if one has not begun yet and is faced with a dilemma which <i>mitzvah</i> to prioritize, the <span lang="he" dir="rtl">חפץ חיים זצ״ל</span> in his <i>sefer Ahavas Chessed</i> (3:1) rules, based on the above, that taking care of the guests supersedes praying with a <i>minyen</i> and one’s fixed Torah learning sessions, provided that other household members are not around or capable to attend to the guest’s needs.</p>',
  '<p>In the footnote of <i>sefer Tefillah K’hilchaso</i> (8:23) they quote Rav S Z Auerbach, <i>zt”l</i>, as saying that “if leaving to <i>daven</i> will not cause the guests to feel slighted, one may go to shul and attend to the guests afterward. However, if doing so risks offending the guests or making them feel unwelcome, <i>hachnasas orchim</i> takes precedence.”</p>',
  '<p>The <i>Shulchan Aruch Harav</i> (<i>Talmud Torah</i> 4:4) rules that when no one else is available, even a <span lang="he" dir="rtl">מגיד שיעור</span> / someone who is scheduled to be delivering a Torah class to others, must interrupt his learning to fulfill the <span lang="he" dir="rtl">מצוה</span>.</p>',
  '<p>Though the Rama (<i>OC</i> 333:1) writes that having your good friends with whom you enjoy socializing over for a meal does not necessarily qualify as the <span lang="he" dir="rtl">מצוה</span> of <i>hachnasas orchim</i>, for sure if they can use the meal, respect, warmth, <i>chizuk</i>, or the spiritual nourishment that you provide, it would meet the criteria of this great <i>mitzvah</i>!</p>',
  '<p>Perhaps most remarkable is the personal example of the Chofetz Chaim himself. In <i>Sefer Hanhagos HaChofetz Chaim</i> (p. 30), his son records that despite his meticulous use of time for Torah, he would devote whatever time was needed to care for his guests, even at the expense of his own learning.</p>',
  '<p>People knew that they could always count on finding a hot meal in the home of the great Rav Yehoshua Leib Diskin, <i>zt”l</i>. While his guests ate, the Rav would sit nearby and continue learning. On one occasion, the Rav sat beside a poor man who had no teeth. He carefully cut the man’s bread into small pieces so that he could eat it without difficulty. Later, one of his students asked him, “How did the Rav notice that the man had no teeth while he was so deeply engrossed in his learning?” Rav Yehoshua Leib replied, “Why don’t you ask the same question about <span lang="he" dir="rtl">אברהם אבינו</span>? While speaking with Hashem, he noticed three travelers approaching in the distance. If Avraham was so deeply immersed in his encounter with the <span lang="he" dir="rtl">רבונו של עולם</span>, how did he notice them?” The Rav concluded, “The answer is that when a person truly wants to perform <i>chessed</i>, he makes sure to notice!”</p>',
  '<p>Rav Shlomo Wolbe once overheard a group of students excluding a new student from an activity. He gently rebuked them, reminding them of the importance of caring for others. “The Gemara (<i>Shabbos</i> 127a) teaches that <span lang="he" dir="rtl">הכנסת אורחים</span> is so great that it is comparable to receiving the <span lang="he" dir="rtl">פני השכינה</span>. If welcoming a guest is so great, imagine how severe it is to exclude someone and make him feel unwanted. It is almost as though you are driving away the <span lang="he" dir="rtl">שכינה</span>!”</p>',
  '<p>The <i>Gadol Hador</i>, Rav Elazar Shach, <i>zt”l</i>, once shared a taxi from Bnei Brak to Yerushalayim with several bochurim who were traveling to attend a wedding of a fellow <span lang="he" dir="rtl">תלמיד הישיבה</span>. During the ride, an American student who had recently joined the yeshivah mentioned that he had never been to Jerusalem before. Rav Shach immediately began pointing out notable landmarks along the way. “There is that settlement… and that is where the Arabs attacked in 1948,” he explained.</p>',
  '<p>The other students felt uncomfortable watching the Rosh Yeshivah, a man who never wasted a moment, serve as a tour guide. At one point, a student asked Rav Shach a question about the Gemara they were learning in yeshivah. Rav Shach gently stopped him and replied, “You can ask me questions about the Gemara whenever I am in yeshivah. Right now, my <i>mitzvah</i> is <span lang="he" dir="rtl">הכנסת אורחים</span>, to make this student feel welcome and comfortable!”</p>',
  '<p>My Rosh Yeshivah, Rav Dovid Soloveitchik, <i>zt”l</i>, used to say over jokingly that there was a <i>shayla</i> whether one can carry on <span lang="he" dir="rtl">שבת</span> in Rav Chaim Brisker\'s house since it was <span lang="he" dir="rtl">ממש</span> a <span lang="he" dir="rtl">רשות הרבים</span>. Anybody who wanted to enter or needed a place to stay just walked right through the open door!</p>',
  '<p>My Rosh Yeshivah, Rav Shmuel Kamenetsky, <i>shlit”a</i>, is renowned for the warmth and graciousness with which he greets everyone. In fact, even in the heat of summer, he turns on the air conditioning in his home only when guests arrive, ensuring their comfort! Yet, I will never forget my visit to him on July 7, 2023, while he was recovering from a stroke in a rehabilitation center.</p>',
  '<p>Although I was staying an hour away, I arose before daybreak to arrive first thing in the morning. I entered his room as he was about to begin <i>Shemoneh Esrei</i> and had the <i>zechus</i> of helping him with his <i>siddur</i>, <i>tallis</i>, and <i>tefillin</i>. Afterwards, despite his physical suffering, he warmly asked about me, my family, and the kollel. When I mentioned a recent <i>chaburah</i> I had delivered, he prompted me to share the entire discussion, recalling the relevant sources along the way. His mind remained remarkably sharp.</p>',
  '<p>Just then, the <i>gabai</i> brought him a bowl of applesauce. Reb Shmuel took a spoonful and then turned to me.</p>',
  '<p>“Did you eat anything today?”</p>',
  '<p>Here was a Rosh Yeshivah, nearly 100 years old, struggling with his own health and mobility, yet concerned about whether his much younger <i>talmid</i> had eaten breakfast! I quickly assured him that I had eaten a banana in the car, knowing he would ask.</p>',
  '<p>Years earlier, I had heard a similar story from Rav Noach Orlowick, <i>shlit”a</i>. When he once visited the Kamenetsky home, Reb Shmuel immediately asked whether he had eaten breakfast and insisted on learning exactly how he liked his eggs. The Rosh Yeshivah, who had taught thousands of <i>talmidim</i>, proceeded to prepare scrambled eggs for his guest himself. “Do you like salt or pepper with your eggs?” asked Rav Shmuel!</p>',
  '<p>Decades later, nothing had changed. Even while facing his own challenges, Rav Shmuel’s instinct remained the same: to think about someone else.</p>',
  '<p>He has plenty of needs of his own, but somehow, the needs of another person remain uppermost in his mind.</p>'
].join("");

var SHEET_137_BODY = [
  '<p class="q">Q: How many candles should one light for <span lang="he" dir="rtl">נר שבת</span>?</p>',
  '<p>A: <span lang="he" dir="rtl">מעיקר הדין</span>, one fulfills the obligation of <span lang="he" dir="rtl">נר שבת</span> by lighting a single candle <span lang="he" dir="rtl">לכבוד שבת</span>, and may even recite a <span lang="he" dir="rtl">ברכה</span> over that one candle (<i>Mishnah Berurah</i> 263:9).</p>',
  '<p>The <i>Shulchan Aruch</i> (<i>O.C.</i> 263:1) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">יהי זהיר לעשות נר יפה. ויש מכוונים לעשות ב׳ פתילות, אחד כנגד זכור<br>ואחד כנגד שמור. הגה, ויכולין להוסיף ולהדליק ג׳ או ד׳ נרות.</p>',
  '<p>Nevertheless, the universally accepted custom is to light at least two candles, corresponding to the two aspects of Shabbos: <span lang="he" dir="rtl">זכור</span> / remember and <span lang="he" dir="rtl">שמור</span> / guard (<i>O.C.</i> 263:1).</p>',
  '<p>The <i>Levushei Mordechai</i> (<i>O.C.</i> 109) cites a Midrash, brought in the <i>Da’as Zekeinim</i> (<i>Bamidbar</i> 28:9), which explains that many aspects of Shabbos are associated with the concept of <span lang="he" dir="rtl">כפול</span> / double. We have two <i>korbanos</i>, <i>lechem mishneh</i>, two souls, etc. Accordingly, we light two candles as well.</p>',
  '<p>Our Sages teach (<i>Shabbos</i> 23b) that the <i>mitzvah</i> of lighting Shabbos candles is rooted in the importance of bringing peace and harmony into the home. The <i>Elya Rabbah</i> (263:2) suggests that this is also why we light two candles: to symbolize husband and wife. He offers a beautiful additional insight: The Hebrew word <span lang="he" dir="rtl">נר</span>, meaning “candle,” has a numerical value of 250. Two <span lang="he" dir="rtl">נרות</span> therefore have a combined numerical value of 500. <i>Chazal</i> teach that a man has 248 limbs and a woman has 252, for a combined total of 500. The two Shabbos candles thus symbolize the union of husband and wife, reminding us that <span lang="he" dir="rtl">שלום בית</span>, the harmony between them, is at the very heart of the <i>mitzvah</i>.</p>',
  '<p>The <i>Kitzur Shulchan Aruch</i> (75:2; see also <i>Mishnah Berurah</i> 263:6) mentions additional customs: some light seven candles, corresponding to the seven days of the week, while others light ten, alluding to the <span lang="he" dir="rtl">עשרת הדברות</span>.</p>',
  '<p>Although the <i>Kitzur</i> (ibid.) writes that, in general, <span lang="he" dir="rtl">מצוה להרבות בנרות לכבוד שבת</span>, the <i>Poskim</i> explain that nowadays, when our homes are illuminated by electric lights, there is no particular <span lang="he" dir="rtl">ענין</span> in adding candles throughout the house simply to increase the light.</p>',
  '<p>A widespread custom among women today is to light an additional candle for each child in the family. Interestingly, the origin of this <i>minhag</i> is not readily apparent, as it is not mentioned in many of the classical <i>halachic seforim</i>. One of the sources for this custom appears to be the sefer <i>Likkutei Maharich</i> [Rabbi Yisrael Chaim Friedman (1852–1922), Rabbi of Rachov (in present-day Ukraine), <i>Seder Hanhagas Erev Shabbos, s.v. Ve’iyun B’Shulchan Aruch</i>], who writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">והנה מנהג הנשים כאשר יולד להם בן או בת מוסיפין נר אחד. וסמך לדבר<br>משום דאמרינן בפרק במה מדליקין דבשכר שמרבין בנרות שבת הוי ליה<br>בנין ובנין רבנן עיי”ש.</p>',
  '<p>He explains that women have the custom to add another candle upon the birth of each child. The basis for this practice is the Gemara’s teaching in <i>Maseches Shabbos</i> that, as a reward for increasing the number of Shabbos candles, one merits children who are <span lang="he" dir="rtl">תלמידי חכמים</span>.</p>',
  '<p>Rabbi Menashe Klein, <i>zt”l</i> (1924–2011) later offered a possible explanation for this practice (<i>Mishneh Halachos</i> 7:35; see also <i>Shemiras Shabbos Kehilchaso</i> 43, n. 51). Since a woman who had recently given birth would often be unable to light Shabbos candles on the first Shabbos after childbirth, the additional candle may have been instituted to compensate for that missed lighting and now has become common custom by many.</p>',
  '<p>Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט״א</span>, shared with me a different <span lang="he" dir="rtl">פשט</span> in this <i>minhag</i>, based on a Gemara in <i>Shabbos</i> 31b:</p>',
  '<p class="he-quote" lang="he" dir="rtl">על שלש עבירות נשים מתות בשעת לידתן, על שאינן זהירות בנדה,<br>ובחלה, ובהדלקת הנר.</p>',
  '<p>The Gemara teaches that there are three <i>mitzvos</i> in particular that women must be especially careful to observe: <span lang="he" dir="rtl">נדה</span>, <span lang="he" dir="rtl">חלה</span>, and <span lang="he" dir="rtl">הדלקת הנר</span>. The Gemara associates these three <i>mitzvos</i> with the danger of childbirth.</p>',
  '<p>Rav Heinemann explained that, historically, childbirth was a particularly dangerous time for women. During labor, when a woman’s life was potentially in danger, she would accept upon herself that, should she and the baby emerge safely from the birth, she would add another candle each week in honor of Shabbos.</p>',
  '<p>This explanation is especially meaningful when viewed against the historical realities of childbirth. Maternal mortality rates were dramatically higher in previous generations than they are today. For example, in 1918, during the height of the Spanish flu pandemic, approximately 916 mothers died per 100,000 live births in the United States. Infant mortality was also exceptionally high, with roughly 10% of babies not surviving their first year. The risk skyrocketed specifically for those pregnant women who caught the influenza virus and developed complications like pneumonia, pushing their individual mortality rate to as high as 50%.</p>',
  '<p>It is therefore understandable that women would make such a commitment during the particularly vulnerable period of childbirth, accepting upon themselves an additional candle each week as a way of expressing gratitude for being spared.</p>',
  '<p>See <i>Teshuvos V’hanhagos</i> 2:157:10 s.v. <i>Umnom and Kovetz Halachos</i> pg 198 note 15 for additional potential sources to this widespread custom.</p>',
  '<p>There are those who maintain this <i>minhag</i> even when they are guests in someone else’s home, continuing to light the number of candles corresponding to the number of children (see <i>Orchos Rabeinu</i> 1:35; <i>Kovetz M’Beis Levi</i> 11:7). However, Rav Shmuel Kamenetsky, <span lang="he" dir="rtl">שליט״א</span> (<i>Kovetz Halachos, Shabbos</i> I, 7:9) and Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט״א</span> (<i>Ma N’daber</i> 1:31, p. 22) write that <span lang="he" dir="rtl">אין נוהגים כן אלא בביתה</span>, the custom of adding candles is practiced in one’s own home, but not when one is a guest or traveling.</p>',
  '<p>Rav Heinemann (ibid., p. 22) points out that a light is not added in a case of miscarriage or a baby that <span lang="he" dir="rtl">רח״ל</span> doesn’t make it 30 days. Similarly, Rav Kamenetsky (ibid., p. 199) limits the additional <span lang="he" dir="rtl">נרות</span> to instances in which the <span lang="he" dir="rtl">אשה</span> herself is lighting. If, for example, a husband is home alone and lights <span lang="he" dir="rtl">נר שבת</span>, his wife’s <span lang="he" dir="rtl">נדר</span> does not obligate him to add candles, and he lights the standard two.</p>',
  '<p>Ultimately, there are different <i>minhagim</i> regarding the number of Shabbos candles one should light. There is no single custom that everyone must follow; all of these practices have a legitimate <i>halachic</i> basis, provided one remains consistent with the <i>minhag</i> one has accepted upon oneself (<i>Biur Halacha</i> 263:1, s.v. <i>She’achah</i>).</p>',
  '<p>I still remember, as a <i>bochur</i>, walking into someone’s small apartment in Eretz Yisroel for a Shabbos <i>seudah</i> and seeing an enormous number of candles lit on a shelf high up close to the ceiling. My immediate thought was: Either they have 25 children, or they’ve forgotten to light candles quite a few times!</p>',
  '<p>Of course, sometimes the display gets so elaborate that it looks less like Shabbos candle lighting and more like a fire hazard requiring its own municipal zoning permit and a dedicated fire truck on standby!</p>',
  '<p class="q">Q: Whose <span lang="he" dir="rtl">מנהגים</span> are followed in regard to how many candles a woman should light <span lang="he" dir="rtl">ליל שבת</span> when there is a conflict between his family custom and her own?</p>',
  '<p>A: Typically, a married woman follows her husband’s <i>minhagim</i>, both the <span lang="he" dir="rtl">קולות</span> and the <span lang="he" dir="rtl">חומרות</span>. Marriage signifies a wife’s entrance into her husband’s domain, and that transition obligates her to adopt his customs (Rav Moshe Feinstein, <span lang="he" dir="rtl">זצ״ל</span>, <i>Igros Moshe, O.C.</i> 1:158 and <i>E.H.</i> 1:59; Rav Shlomo Zalman Auerbach, <i>Yom Tov Sheini K’Hilchaso</i>, p. 187). Accordingly, a wife should generally follow her husband’s <span lang="he" dir="rtl">מנהג</span> regarding <span lang="he" dir="rtl">נר שבת</span>.</p>',
  '<p>There are, however, those who suggest that <i>mitzvos</i> specifically associated with women, such as <span lang="he" dir="rtl">נדה</span>, <span lang="he" dir="rtl">טבילה במקוה</span>, and <span lang="he" dir="rtl">הדלקת הנרות</span>, may be treated differently. Since <span lang="he" dir="rtl">חז״ל</span> specifically entrusted these <i>mitzvos</i> to women, one might argue that they are considered “her” <i>mitzvos</i>, and she should therefore continue following her own family’s customs.</p>',
  '<p>This approach is indeed reflected in the opinions of Rav Shlomo Zalman Auerbach (<i>Halichos Shlomo, Sukkos</i> 9:37) and the <i>Shevet Halevi</i> (7:10:2), who similarly maintain that she may follow her own <i>minhag</i>, provided she pays for the candles or oil herself.</p>',
  '<p>I personally faced this very dilemma when I got married. I grew up watching my mother light just two candles while my mother-in-law lights one for each child. Both Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט״א</span>, and Rav Shmuel Kamenetsky, <span lang="he" dir="rtl">שליט״א</span>, told me that, strictly speaking, the husband’s <i>minhagim</i> take precedence and prevail. In fact, Rav Yaakov Forchheimer, <span lang="he" dir="rtl">שליט״א</span>, relates in a footnote at the end of <i>Kovetz Halachos</i> (p. 199) that he himself posed this very question to Rav Yaakov Kamenetsky, <span lang="he" dir="rtl">זצ״ל</span>, many years ago and received the same response. They both added though that, practically speaking, this may not be a battle worth fighting, particularly if following her mother’s <i>minhag</i> is especially meaningful and important to one’s wife.</p>',
  '<p>Furthermore, one of the primary reasons <span lang="he" dir="rtl">חז״ל</span> instituted the <i>mitzvah</i> of <span lang="he" dir="rtl">הדלקת נרות</span> was to promote and increase <span lang="he" dir="rtl">שלום בית</span>. How ironic would it be if a <i>mitzvah</i> intended to bring peace into the home were to become a source of <span lang="he" dir="rtl">מחלוקת</span>!</p>'
].join("");

var SHEET_138_BODY = [
  '<p class="q">Q: Why are <span lang="he" dir="rtl">מזוזות</span> placed on a slant rather than being fastened straight up and down?</p>',
  '<p>A: The <i>Shulchan Aruch</i> {{sefaria:Shulchan_Arukh,_Yoreh_De\'ah.289.6|(<i>Y.D.</i> 289:6)}} writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">צריכה להיות <b>זקופה</b>, ארכה לאורך מזוזות הפתח……</p>',
  '<p class="he-quote" lang="he" dir="rtl">הגה וכן נהגו (ב״י) אבל י״א שפסולה <b>בזקופה</b> אלא צריכה להיות <b>שכובה</b>, ארכה לרוחב מזוזות הפתח (טור והפוסקים בשם ר״ת) <b>והמדקדקים יוצאים ידי שניהם ומניחים אותה בשפוע ובאלכסון</b> (טור והגהות מיימוני ומהרי״ל ות״ה סי׳ נ״ב) וכן ראוי לנהוג <b>וכן נוהגין במדינות אלו.</b></p>',
  '<p>There is a fundamental <span lang="he" dir="rtl">מחלוקת</span> between <span lang="he" dir="rtl">רש״י</span> and <span lang="he" dir="rtl">רבינו תם</span> (brought in <i>Menachos</i> 33a) regarding the proper orientation of a <i>Mezuzah</i>. <span lang="he" dir="rtl">רש״י</span> holds that it should be placed vertically, standing upright, while <span lang="he" dir="rtl">רבינו תם</span> maintains that it should be placed horizontally, lying on its side.</p>',
  '<p>As a compromise, and in an effort to accommodate both opinions, the <span lang="he" dir="rtl">רמ״א</span> quotes the <span lang="he" dir="rtl">טור</span>, who recommends placing the <span lang="he" dir="rtl">מזוזה</span> at a slant, with its top leaning inward toward the room. In this way, the <span lang="he" dir="rtl">מזוזה</span> is neither completely vertical nor completely horizontal, thereby accommodating both <span lang="he" dir="rtl">שיטות</span>.</p>',
  '<p><span lang="he" dir="rtl">הגאון רב יעקב בלוי זצ״ל</span> explains this beautifully in <i>Chovas HaDor</i> (9, note 20):</p>',
  '<p class="he-quote" lang="he" dir="rtl">ונראה לפרש דבאלכסון יוצא באמת גם דעת רש״י וגם דעת ר״ת, שהרי בגמרא שם לא אמרו אלא נעשה כמין נגר פסולה, ונחלקו רש״י ור״ת בפירוש כמין נגר, דלרש״י הוי בשכיבה ולר״ת בעמידה, ומעתה כל שהוא באלכסון אינו כמין נגר לשום דיעה, ואע״פ שכתב רש״י שם דמצוה להניחה מעומד, אפשר דהיינו למצוה לכתחלה, ויש הרבה קהילות שקובעים בזקיפה, וכ״כ במעשה רב (אות צז).</p>',
  '<p>Rav Bloy explains that placing the <span lang="he" dir="rtl">מזוזה</span> diagonally actually accommodates both opinions. The Gemara only states that a <span lang="he" dir="rtl">מזוזה</span> placed like a <span lang="he" dir="rtl">נגר</span> (a bolt) is invalid. The disagreement between <span lang="he" dir="rtl">רש״י</span> and <span lang="he" dir="rtl">רבינו תם</span> is how to interpret this description: according to <span lang="he" dir="rtl">רש״י</span>, it refers to a horizontal placement, while according to <span lang="he" dir="rtl">רבינו תם</span>, it refers to a vertical placement. Consequently, when the <span lang="he" dir="rtl">מזוזה</span> is placed diagonally, it does not resemble a <span lang="he" dir="rtl">נגר</span> according to either opinion, thereby satisfying both <span lang="he" dir="rtl">שיטות</span>.</p>',
  '<p>Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט״א</span>, points out that, ideally, the best <span lang="he" dir="rtl">פשרה</span> would be to place the <span lang="he" dir="rtl">מזוזה</span> at an exact 45-degree angle. However, there is no need to be <span lang="he" dir="rtl">מדקדק</span> about the precise angle. As long as the <span lang="he" dir="rtl">מזוזה</span> is placed on a slant, rather than completely upright or completely horizontal, one has fulfilled the preferred practice.</p>',
  '<p>This same <span lang="he" dir="rtl">מחלוקת</span> applies to the <span lang="he" dir="rtl">בימה</span> from which we read the <span lang="he" dir="rtl">תורה</span>. According to Rashi, the Sefer Torah is supposed to be positioned standing upright, which is indeed the <span lang="he" dir="rtl">מנהג הספרדים</span>. According to Rabbeinu Tam, however, the Sefer Torah should be lying flat. This is why the <span lang="he" dir="rtl">אשכנזים</span> position the <span lang="he" dir="rtl">בימה</span> at an angle, in an attempt to accommodate both <span lang="he" dir="rtl">שיטות</span>.</p>',
  '<p>It is important to note that the Poskim (<i>Biur HaGra, Y.D.</i> 289:14; <i>Aruch Hashulchan</i>) point out that although Ashkenazim attempt to compromise and accommodate both opinions, <span lang="he" dir="rtl">לענין דינא</span>, we follow the <span lang="he" dir="rtl">שיטה</span> of Rosh, and Rambam, who concur with Rashi!</p>',
  '<p>In fact Sefardim (see <i>Ben Ish Chai, Ki Savo</i> 2:7 &amp; <i>Yalkut Yosef</i> 285:70) typically are <span lang="he" dir="rtl">קובע</span> their <i>Mezuzos</i> <span lang="he" dir="rtl">בזקופה</span> / standing up, and that is how it is brought in <i>Maseh Rav</i> (97) from the Vilna Gaon as well.</p>',
  '<p>We find several practical applications of this principle:</p>',
  '<p>-A narrow doorframe: The <i>Pischei Teshuvah</i> (<i>Y.D.</i> 289:9) quotes the Yad Ketana, who writes that when a doorframe is very narrow and there is insufficient room to place the <span lang="he" dir="rtl">מזוזה</span> at an angle, the <i>Mezuzah</i> should be placed completely vertically, rather than outside the doorframe, behind the door, where many Poskim consider it <span lang="he" dir="rtl">פסול</span>.</p>',
  '<p>-The Chazon Ish’s practice: The <i>Orchos Rabeinu</i> (Vol. 3, p. 176, no. 37) relates that the <span lang="he" dir="rtl">חזון איש</span> would tilt the <span lang="he" dir="rtl">מזוזה</span> just a <span lang="he" dir="rtl">משהו</span>, making only a slight angle. He did so in order not to deviate entirely from the <span lang="he" dir="rtl">מנהג העולם</span>, while still maintaining the <span lang="he" dir="rtl">עיקר הדין</span>, which follows the Vilna Gaon and Rashi.</p>',
  '<p>-We do not place two <i>Mezuzos</i>: We do not find a <span lang="he" dir="rtl">מנהג</span> to affix two <span lang="he" dir="rtl">מזוזות</span>, one vertically and one horizontally, in order to satisfy both opinions. This is unlike the practice of wearing both Rashi and Rabbeinu Tam Tefillin (<i>Shu”t Lehoros Nosson</i> 3:2:6).</p>',
  '<p>-The arrangement of the <span lang="he" dir="rtl">פרשיות</span> in <i>Tefillin</i>: When it comes to the positioning of the <span lang="he" dir="rtl">פרשיות</span> inside the <span lang="he" dir="rtl">בתים</span> of <i>Tefillin</i>, there is not sufficient room to lay them horizontally. Consequently, everyone, including those who wear Rabbeinu Tam <i>Tefillin</i>, whose <span lang="he" dir="rtl">פרשיות</span> are arranged in a different order, places the <span lang="he" dir="rtl">פרשיות</span> vertically. This is because, <span lang="he" dir="rtl">למעשה</span>, we follow Rashi’s <span lang="he" dir="rtl">שיטה</span> that they should be positioned upright.</p>',
  '<p>Why is it that specifically by <span lang="he" dir="rtl">מזוזה</span> do we go to such lengths to accommodate both <span lang="he" dir="rtl">שיטות</span>, making an effort to compromise between the two opinions?</p>',
  '<p>Perhaps there is a beautiful lesson embedded in the very positioning of the <span lang="he" dir="rtl">מזוזה</span>.</p>',
  '<p>Beyond resolving a halachic debate, the slanted position of the <span lang="he" dir="rtl">מזוזה</span> teaches everyone who crosses the threshold a fundamental lesson in <span lang="he" dir="rtl">שלום בית</span>. In order to live harmoniously with others, we must sometimes be willing to bend, meet one another halfway, and compromise. We must learn to leave our rigid positions and arguments at the door.</p>',
  '<p>This idea is beautifully reflected in another familiar practice. At the conclusion of <i>Shemoneh Esrei</i>, when reciting <span lang="he" dir="rtl">עשה שלום</span>, we take three steps backward and bow first to the left and then to the right. Perhaps this, too, conveys the same message: If we truly want <span lang="he" dir="rtl">שלום</span>, we cannot afford to be territorial or insist on always standing our ground. Sometimes, achieving peace means taking a step back, bending to the sides, and making room for someone else.</p>',
  '<p>Perhaps this is one of the messages the <span lang="he" dir="rtl">מזוזה</span> is meant to convey each time we enter our homes: A home built on <span lang="he" dir="rtl">שלום</span> is not one in which everyone insists on standing straight and holding their ground, but one in which everyone is willing to bend a little for one another.</p>'
].join("");

var SHEET_139_BODY = [
  '<p class="q">Q: If the principle of <span lang="he" dir="rtl">זריזין מקדימין למצוות</span> dictates that a <span lang="he" dir="rtl">ברית מילה</span> should be performed first thing in the morning, why is it customary to hold a <i>Pidyon Haben</i> later in the day and not perform a <span lang="he" dir="rtl">פדיון הבן</span> at the earliest possible opportunity? Furthermore, why wait until the daytime? Why not perform the <span lang="he" dir="rtl">פדיון הבן</span> the preceding night, as soon as the 31st day begins?</p>',
  '<p>A: The basic source for <i>Pidyon Haben</i> is the <i>pasuk</i> in Bamidbar (18:16):</p>',
  '<p class="he-quote" lang="he" dir="rtl">וּפְדוּיָו מִבֶּן חֹדֶשׁ תִּפְדֶּה בְּעֶרְכְּךָ כֶּסֶף חֲמֵשֶׁת שְׁקָלִים בְּשֶׁקֶל הַקֹּדֶשׁ<br>עֶשְׂרִים גֵּרָה הוּא.</p>',
  '<p>“And its redemption, from the age of one month you shall redeem, according to your valuation, five silver shekels, according to the holy shekel, which is twenty gera.”</p>',
  '<p>As I once heard someone comment, “The firstborn gets 30 days of free room and board, and then comes the bill!”</p>',
  '<p>There are at least two approaches discussed by the <span lang="he" dir="rtl">פוסקים</span> regarding when the obligation of <span lang="he" dir="rtl">פדיון הבן</span> begins:</p>',
  '<p><b>1. Thirty complete days</b> (<span lang="he" dir="rtl">ל׳ יום שלמים</span>)</p>',
  '<p>According to this approach, the obligation begins once the child has completed 30 full days from the moment of birth. Therefore, depending on the time of birth, the obligation may begin during the night of the 31st day (<span lang="he" dir="rtl">מגן אברהם, או״ח סימן של״ט ס״ק ח</span>).</p>',
  '<p><b>2. 29 days, 12 hours, and 793 <i>chalakim</i></b> (<span lang="he" dir="rtl">כ״ט יום, י״ב שעות ותשצ״ג חלקים</span>)</p>',
  '<p>According to the calculation of a lunar month, a month consists of 29 days, 12 hours and 793 <i>chalakim</i>, which is approximately 29½ days. According to this opinion, once this precise amount of time has elapsed from birth, the child is eligible for <span lang="he" dir="rtl">פדיון הבן</span>, even if it is still the 30th calendar day (<span lang="he" dir="rtl">שיטת הב״ח שם</span>).</p>',
  '<p><i>Shulchan Aruch</i> (Y.D. 305:11) rules that:</p>',
  '<p class="he-quote" lang="he" dir="rtl">אין הבכור ראוי לפדיון עד שיעברו עליו שלשים יום ואחר שלשים יום יפדנו מיד שלא ישהה המצוה.</p>',
  '<p>A firstborn son is not eligible for <i>Pidyon Haben</i> until thirty days have passed from his birth. Once thirty days have passed, he should be redeemed immediately, so that one does not delay the <i>mitzvah</i>.</p>',
  '<p>The <i>Shach</i> (Y.D. 305:12) however writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">נראה דפודין נמי בלילה וכן משמע בפ״ק דקדושין דף כ״ט סוף ע״א וברש״י ותוספות שם מיהו נוהגין לפדות ביום.</p>',
  '<p><i>Pidyon Haben</i> strictly speaking may be performed at night. However, the accepted Ashkenazic custom is to perform it during the daytime. Sephardic <i>minhag</i> is to generally perform it at the first opportunity, including the preceding night.</p>',
  '<p>None of the <span lang="he" dir="rtl">נושא כלים</span> seem to have explained the reason behind this <span lang="he" dir="rtl">מנהג</span> of waiting.</p>',
  '<p>-The <i>Noda B’Yehuda</i> (<span lang="he" dir="rtl">תניינא, יו״ד סימן קפ״ז</span>) quoted by Rav Akiva Eiger suggests that there is a concern that one must wait until a complete lunar month has passed, 29 days, 12 hours, and 793 <i>chalakim</i>.</p>',
  '<p>Although the 31st day begins at nightfall, the complete lunar month may not yet have elapsed, especially for a baby that was born right before <span lang="he" dir="rtl">שקיעה</span> during the long summer days. Waiting until daytime helps satisfy this opinion.</p>',
  '<p>-The <i>Shaarei Teshuvah</i> (<span lang="he" dir="rtl">או״ח סימן תקס״ח ס״ק ח׳</span>) explains that the reason for performing the <i>Pidyon</i> during the daytime is to allow for greater <span lang="he" dir="rtl">פרסום המצוה</span>.</p>',
  '<p>A daytime celebration makes it easier for more people to participate. Often people wait until supper time (after work) or <span lang="he" dir="rtl">בין הסדרים</span> (after first <i>seder</i>) in order for more people to share in the <span lang="he" dir="rtl">מצוה</span>.</p>',
  '<p>The <i>Sdei Chemed</i> (<span lang="he" dir="rtl">מערכת פדיון הבן, כלל ל״ט</span>) seems to be unsatisfied with this last answer. He wonders why <span lang="he" dir="rtl">זריזין מקדימין</span> does not take precedence over <span lang="he" dir="rtl">ברוב עם הדרת מלך</span>, which is common practice by <i>Bris Milah</i> (Y.D. 262:1).</p>',
  '<p>The <i>Maharsham</i> offers an explanation based on the wording of the <i>pasuk</i>:</p>',
  '<p class="he-quote he-quote-mix" dir="ltr">“<span lang="he" dir="rtl">ביום הכותי כל בכור</span>” (<span lang="he" dir="rtl">במדבר ג:יג</span>).</p>',
  '<p>Although <span lang="he" dir="rtl">מכת בכורות</span> began at <span lang="he" dir="rtl">חצות הלילה</span>, the actual deaths were not completed until the morning. The <i>Maharsham</i> explains that since the miracle of saving the Jewish firstborn was completed during the daytime, we commemorate that miracle by performing <span lang="he" dir="rtl">פדיון הבן</span> during the daytime rather than the preceding night.</p>',
  '<p>A <span lang="he" dir="rtl">נפקא מינא</span> between the various <span lang="he" dir="rtl">פשטים</span> would be if day 31 falls out on <span lang="he" dir="rtl">שבת</span> and the <i>Pidyon Haben</i> needs to be postponed to day 32. In this situation, some would do the <span lang="he" dir="rtl">פדיון</span> on <span lang="he" dir="rtl">מוציא שבת</span> (<i>Kitzur Shulchan Aruch</i> 164:3) while others would still prefer to wait for the next morning (<i>Maharsham</i> 2:43).</p>',
  '<p>This came up at least twice in my life that I can remember. In Eretz Yisroel they performed the <i>mitzvah</i> right after Shabbos, and in Cincinnati it was scheduled for Sunday morning. I asked Rav Moshe Heinemann, shlit”a, at that time and he said that either option is fine.</p>',
  '<p>When dealing with families who are less affiliated, I often try to determine whether a <i>Pidyon Haben</i> is applicable, particularly since it is a much less familiar <i>mitzvah</i> than <i>Bris Milah</i>. The challenge is that determining whether a family is obligated in <i>Pidyon Haben</i> often requires asking some rather personal questions. These may include the circumstances surrounding the birth, whether there were any previous miscarriages, and whether either parent has any known Kohen or Levi lineage in the family, all assuming, of course, that they are even familiar with these terms to begin with.</p>',
  '<p>Talking about doing a <i>Pidyon Haben</i> <span lang="he" dir="rtl">שלא בזמנו</span>, Rabbi Aryeh Lebowitz relates (<i>Daf Hayomi Bechoros</i> 49) a fascinating story about a <span lang="he" dir="rtl">שאלה</span> that was brought to him by someone who was learning <i>Chumash</i> with a <span lang="he" dir="rtl">בעלת תשובה</span>. As they were learning, they reached the <span lang="he" dir="rtl">פסוקים</span> discussing the <i>mitzvah</i> of <span lang="he" dir="rtl">פדיון הבן</span>. The woman suddenly exclaimed, “I’m expecting our first child! I had no idea there was such a <i>mitzvah</i>. I’m so excited that we’ll be able to make a <span lang="he" dir="rtl">פדיון הבן</span> for our baby!”</p>',
  '<p>She went home and enthusiastically shared what she had learned with her husband. His response was unexpected: “You know, I’m also a <span lang="he" dir="rtl">בכור</span>. I wonder if my father ever made a <span lang="he" dir="rtl">פדיון הבן</span> for me!”</p>',
  '<p>He went to ask his father, who confirmed that he had never redeemed him. But then the grandfather suddenly realized something else: “Come to think of it, I’m also a <span lang="he" dir="rtl">בכור</span>! And I don’t believe my father ever made a <span lang="he" dir="rtl">פדיון הבן</span> for me either!”</p>',
  '<p>And so, in a most remarkable turn of events, three generations gathered for one extraordinary occasion: the grandfather, the father, and the newborn grandson all had their <span lang="he" dir="rtl">פדיון הבן</span>!</p>',
  '<p>Baruch Hashem, the Gemara’s entire discussion (ibid.) regarding who takes precedence, the grandfather, father, or son, when there isn’t enough money to redeem all three, was fortunately not relevant in this case. There was plenty to go around, and all three were able to be redeemed!</p>'
].join("");

var SHEET_141_BODY = [
  '<p class="q">Q: When traveling on a cruise that lasts several days, how often is one required to recite <span lang="he" dir="rtl">תפילת הדרך</span>? Is it sufficient to recite it once at the beginning of the cruise, or must it be recited each day?</p>',
  '<p>A: The <i>Shulchan Aruch</i> (<i>OC</i> 110:5) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">אין לומר אותה אלא פעם אחת ביום, אפילו אם ינוח בעיר באמצע היום.</p>',
  '<p><i>Tefillas Haderech</i> is to be recited only once a day, even if one stops to rest in a city in the middle of the day.</p>',
  '<p>The <i>Mishna Berurah</i> (110:26) elaborates:</p>',
  '<p class="he-quote" lang="he" dir="rtl">דהוי היסח הדעת, וכ״ש אם לן בדרך באושפיזא בלילה דצריך לברך בבוקר, אך אם הוא נוסע כל הלילה, דהיינו שאינו לן בקביעות באושפיזא, רק ינוח איזה מעט זמן באושפיזא ואח״כ חוזר לנסוע, יש לברך תה״ד בבוקר בלי חתימה.</p>',
  '<p>If one travels continuously throughout the day and night, without a significant interruption in one’s journey, one should recite <span lang="he" dir="rtl">תפילת הדרך</span> again the following morning, but without the concluding <span lang="he" dir="rtl">ברכה</span>.</p>',
  '<p>Rav Moshe Heinemann, <i>shlit”a</i>, is likewise of the opinion that one does not recite a new <span lang="he" dir="rtl">תפילת הדרך</span> with a <span lang="he" dir="rtl">ברכה</span> on the second day of continuous travel. However, in order to satisfy all opinions, he recommends incorporating <span lang="he" dir="rtl">תפילת הדרך</span> into the <span lang="he" dir="rtl">ברכה</span> of <span lang="he" dir="rtl">שמע קולנו</span> during <i>Shacharis Shemoneh Esrei</i>.</p>',
  '<p>In general, when reciting <span lang="he" dir="rtl">תפילת הדרך</span> on the road would be difficult, there is a concern that one may forget to recite it, or there is a <span lang="he" dir="rtl">ספק</span> regarding one’s obligation, one may incorporate it into <span lang="he" dir="rtl">שמע קולנו</span> during <i>Shemoneh Esrei</i>. (See <span lang="he" dir="rtl">אשי ישראל פרק נ׳ סעיף ב׳</span> and <span lang="he" dir="rtl">תפילה כהלכתה פרק כ״ז הערה פ׳</span>.)</p>',
  '<p>When I was learning in the Philadelphia Yeshivah, Rav Shmuel Kamenetsky, <i>shlit”a</i>, instructed the yungerleit who commuted from Lakewood to serve as <span lang="he" dir="rtl">שואלים ומשיבים</span> to incorporate <span lang="he" dir="rtl">תפילת הדרך</span> into <span lang="he" dir="rtl">שמע קולנו</span> each morning. By making it part of their daily davening, they established a simple and consistent routine and avoided potential <i>shaylos</i>.</p>',
  '<p>Rav Shlomo Zalman Auerbach, <i>zt”l</i> (<i>Minchas Shlomo</i>, <span lang="he" dir="rtl">חלק ב׳ סימן ס׳ אות ד׳</span>) specifically addresses the question of traveling aboard a ship. Rav Shlomo Zalman is <span lang="he" dir="rtl">מסופק</span> whether sleeping in a proper bed aboard a ship constitutes a <span lang="he" dir="rtl">הפסק</span> in one’s journey. On the one hand, the passenger has had a <span lang="he" dir="rtl">שנת קבע</span>, which would ordinarily constitute an interruption in one’s journey. On the other hand, the ship continues traveling throughout the night, and the journey itself has never been interrupted. He therefore recommends incorporating <span lang="he" dir="rtl">תפילת הדרך</span> into the <span lang="he" dir="rtl">ברכה</span> of <span lang="he" dir="rtl">שומע תפילה</span> during <i>Shacharis</i>, thereby satisfying both sides of the <span lang="he" dir="rtl">ספק</span> without encountering a concern of <span lang="he" dir="rtl">ברכה לבטלה</span>.</p>',
  '<p>Bottom line, on the first day of the cruise, one should recite <span lang="he" dir="rtl">תפילת הדרך</span> with the concluding <span lang="he" dir="rtl">ברכה</span>. On subsequent days, while the ship continues its journey, one should either recite <span lang="he" dir="rtl">תפילת הדרך</span> without the concluding <span lang="he" dir="rtl">ברכה</span> or, preferably, incorporate it into <span lang="he" dir="rtl">שמע קולנו</span> during <i>Shacharis Shemoneh Esrei</i>.</p>',
  '<p class="q">Q: What if the cruise makes several stops at different ports, and the passengers disembark for a few hours of sightseeing? Would this constitute a <span lang="he" dir="rtl">הפסק</span> requiring a new <span lang="he" dir="rtl">תפילת הדרך</span>?</p>',
  '<p>A: The <i>Mishna Berurah</i> (110:25) explains that even if one stops in a city for several hours, as long as one’s intention is to continue traveling, the stop does not constitute a <span lang="he" dir="rtl">הפסק</span> requiring a new <span lang="he" dir="rtl">ברכה</span>.</p>',
  '<p>Accordingly, when a cruise ship docks at a port for several hours and the passengers disembark for sightseeing, shopping, or other activities, with the intention of returning to the ship and continuing their journey, this would ordinarily be considered a temporary interruption rather than the conclusion of their journey.</p>',
  '<p>However, if the ship docks at a port overnight, and the passengers disembark and sleep elsewhere for the night, that would constitute a definitive <span lang="he" dir="rtl">הפסק</span> in the journey.</p>',
  '<p>What remains unclear to me, however, is whether a new <span lang="he" dir="rtl">תפילת הדרך</span> with the concluding <span lang="he" dir="rtl">ברכה</span> may be recited when the ship docks at a port overnight and the passengers remain aboard and sleep in their cabins. Perhaps, since the ship itself has ceased traveling for the night, this would constitute a sufficient <span lang="he" dir="rtl">הפסק</span> in the journey to warrant a new <span lang="he" dir="rtl">ברכה</span> upon resuming travel the following day?</p>',
  '<p>A friend of mine said it best:</p>',
  '<p>“A cruise is essentially a floating hotel where the scenery changes, the food never stops, and the <i>halachic shaylos</i> keep coming.”</p>',
  '<p class="q">Q: What is the significance of having a <span lang="he" dir="rtl">שמש</span>, and how important is it to have one on each <span lang="he" dir="rtl">מנורה</span>?</p>',
  '<p>A: The <i>Shulchan Aruch</i> (<i>OC</i> 671:5) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ובשעת הסכנה מניח על שולחן ודיו. וצריך נר אחר להשתמש באור, ואם יש מדורה אין צריך נר אחר וכו׳.</p>',
  '<p>In a time of danger, one may place his Chanukah Menorah on his table, and that is sufficient. One must have an additional candle whose light may be used. However, if there is a torch providing illumination, an additional candle is not necessary.</p>',
  '<p>The <i>Mishna Berurah</i> (671:14) quotes the Pri Chadash, who explains:</p>',
  '<p class="he-quote" lang="he" dir="rtl">דנוהגים להדביק נר נוסף מלבד הנר שמניחים על השולחן, חוששים כיוון שמדליקים בפנים אולי ישתמשו בנרות של חנוכה ולאו אדעתייהו, אבל מעיקר הדין כיון שיש לו נר על שולחנו אין צריך להדליק נר נוסף.</p>',
  '<p>The <span lang="he" dir="rtl">מנהג</span> is to attach an additional candle (a <i>shamash</i>), aside from the candle already placed on the table. Since we light the Chanukah candles indoors, there is a concern that one might inadvertently make use of their light. However, <span lang="he" dir="rtl">מעיקר הדין</span>, if one already has a different source of light on his table, there is no need to light an additional candle.</p>',
  '<p>Rav Shmuel Kamenetsky, <i>shlit”a</i>, writes (<i>Kovetz Halachos, Chanukah</i>, pg. 211) that although our electric lighting is comparable to a <span lang="he" dir="rtl">מדורה</span>, since it sufficiently illuminates the entire room, nevertheless, <span lang="he" dir="rtl">נוהגים העולם</span>, the accepted custom is to light a <i>shamash</i> regardless.</p>',
  '<p>Rav Moshe Heinemann, <i>shlit”a</i>, adds that this <span lang="he" dir="rtl">מנהג</span> is alluded to in the <span lang="he" dir="rtl">פסוק</span> in <i>Yeshaya</i> (6:2):</p>',
  '<p class="he-quote" lang="he" dir="rtl">שרפים עומדים ממעל לו.</p>',
  '<p>“<i>Seraphim</i> (fiery angels) were standing above Him.”</p>',
  '<p>The thirty-six candles that we light over the course of Chanukah are alluded to in the word <span lang="he" dir="rtl">לו</span>, which has a numerical value of 36. Therefore, although one may not be obligated <span lang="he" dir="rtl">מצד הדין</span> to light a <i>shamash</i> nowadays, there is still an <span lang="he" dir="rtl">ענין</span> to have a <span lang="he" dir="rtl">שמש</span> that is <span lang="he" dir="rtl">ממעל לו</span> positioned above the thirty-six <span lang="he" dir="rtl">נרות חנוכה</span>.</p>',
  '<p>However, Rav Heinemann adds that if the candles last longer than the <i>shamash</i>, you don’t need to light another <span lang="he" dir="rtl">שמש</span>.</p>',
  '<p>Additionally, if one has only two candles available on the second night of <span lang="he" dir="rtl">חנוכה</span>, he is better off fulfilling the <span lang="he" dir="rtl">מצוה</span> of <span lang="he" dir="rtl">מהדרין</span> by lighting both Chanukah candles and dispensing with the <i>shamash</i> altogether, assuming there is adequate electric lighting.</p>',
  '<p>Even in a situation where there are many Menoros positioned next to one another on a single table, Rav Shmuel (ibid., pg. 211), based on the <i>Mishna Berurah</i> (671:18), in the name of the <i>Magen Avraham</i> (673:5), rules that a separate <span lang="he" dir="rtl">שמש</span> should be lit for each person. (See, however, <i>Aruch Hashulchan OC</i> 673:13, who writes that the general <span lang="he" dir="rtl">מנהג</span> does not follow the <i>Magen Avraham</i>.)</p>',
  '<p>Rav Heinemann explains that the <i>shamash</i> derives its name from the fact that it serves the other candles and is used to kindle the Menorah. (It would actually make more sense, and be more practical, to use a wax candle for this purpose rather than an oil light.) Therefore, if a single candle was used to kindle all the <span lang="he" dir="rtl">מנורות</span>, it is sufficient to leave that one candle as a <i>shamash</i> for all of them.</p>',
  '<p>A few more interesting <span lang="he" dir="rtl">הלכות</span> that pertain to the <i>shamash</i>:</p>',
  '<p>There would not be an issue with kindling one’s <span lang="he" dir="rtl">שמש</span> from someone else’s <i>shamash</i>, since we generally apply the principle of <span lang="he" dir="rtl">ניחא ליה לאיניש לקיומי מצוה בממוניה</span>, a person is pleased to have a <i>mitzvah</i> performed with his property. This is especially true in our scenario, which is a case of <span lang="he" dir="rtl">זה נהנה וזה לא חסר</span>, one person benefits while the other suffers no loss through the use of his flame.</p>',
  '<p>If one kindled the <i>shamash</i> first, immediately after reciting the <span lang="he" dir="rtl">ברכה</span>, he is still <span lang="he" dir="rtl">יוצא</span>, since it is <span lang="he" dir="rtl">לצורך הדלקה</span>. This is similar to asking for salt or attending to something necessary for the meal after reciting <span lang="he" dir="rtl">ברכת המוציא</span>, which does not constitute a <span lang="he" dir="rtl">הפסק</span>.</p>',
  '<p>Nevertheless, it is preferable not to be <span lang="he" dir="rtl">מפסיק</span> unnecessarily, since the <i>shamash</i> can be lit either before the <span lang="he" dir="rtl">ברכה</span> or after kindling the <span lang="he" dir="rtl">נרות חנוכה</span>.</p>',
  '<p>Even when a <i>shamash</i> is lit, and its purpose is to safeguard against inadvertently benefiting from the <span lang="he" dir="rtl">נרות חנוכה</span>, the <i>Mishna Berurah</i> (673:15) writes that it is preferable not to intentionally be <span lang="he" dir="rtl">משתמש לאורן לכתחילה</span> — to make use of their light, even for reading or learning Torah. The concern is that doing so gives the impression that the candles were kindled for personal illumination rather than <span lang="he" dir="rtl">לשם מצוה</span>. Furthermore, one is benefiting from the additional illumination provided by the Chanukah flames.</p>',
  '<p>However, if the electric lights or other lamps are already sufficiently illuminating the room, one may certainly sit and read near the Menorah, since he is not dependent upon the light of the <span lang="he" dir="rtl">נרות חנוכה</span>.</p>',
  '<p>Additionally, the <i>Shulchan Aruch</i> (<i>OC</i> 672:2) rules that once the requisite <span lang="he" dir="rtl">זמן המצוה</span> has elapsed, one may benefit from the light of the Chanukah candles. The <i>Mishna Berurah</i> (ibid., <span lang="he" dir="rtl">ס״ק ז׳–ח׳</span>), however, cites reasons to remain stringent even after this time, including the designation of the oil for the <i>mitzvah</i> and the concern of <span lang="he" dir="rtl">מראית עין</span>.</p>',
  '<p>“The <span lang="he" dir="rtl">שמש</span> is arguably the most underappreciated member of the Chanukah menorah. It does all the work, receives none of the recognition, and the moment it goes out, everyone starts asking <i>halachic shaylos</i>!”</p>',
  '<p>I will never forget one Friday night in an unnamed shul in Ramat Eshkol, when the electricity (or generator) unexpectedly went out during <span lang="he" dir="rtl">קבלת שבת</span> on Shabbos Chanukah. I stood quietly in the back row, watching as pandemonium broke out.</p>',
  '<p>There were those who continued davening from their <i>siddurim</i>, relying on the presence of a <i>shamash</i>. Others immediately glanced at their watches to determine whether half an hour had already elapsed since nightfall. Another group closed their eyes and continued davening by heart, careful not to derive any benefit from the light of the Chanukah candles. Still others quickly made a beeline for the exits, not wanting to risk being <span lang="he" dir="rtl">נכשל</span> in any <span lang="he" dir="rtl">איסורים</span>. Not to mention the <span lang="he" dir="rtl">חברה</span> who waited to hear what the Rav would say, only to suggest otherwise!</p>',
  '<p>And then there was I, still standing quietly in the back row, observing the chaos and making a mental <span lang="he" dir="rtl">חשבון</span> of all the possible <span lang="he" dir="rtl">צדדים</span> and <span lang="he" dir="rtl">צירופים להקל</span>, as to why, considering the <span lang="he" dir="rtl">שעת הדחק</span>, the <span lang="he" dir="rtl">ציבור</span> could perhaps simply continue davening!</p>',
  '<p>Among the potential <span lang="he" dir="rtl">צירופים</span> were the following:</p>',
  '<p>- The opinion of the <span lang="he" dir="rtl">בעל העיטור</span>: Only <span lang="he" dir="rtl">תשמיש של חול</span> is prohibited, whereas <span lang="he" dir="rtl">תשמיש של קדושה</span>, use for a sacred purpose, such as learning Torah or davening, is permitted (<span lang="he" dir="rtl">עי׳ שו״ע סי׳ תרע״ג סעיף א׳</span>).</p>',
  '<p>- The possibility raised by the <i>Biur Halacha</i> (ibid., <span lang="he" dir="rtl">ד״ה ויש מי שמתיר בתשמיש של קדושה</span>): even the stringent opinion (<span lang="he" dir="rtl">ראש</span>) permits <span lang="he" dir="rtl">שימוש בדרך עראי</span>, incidental or temporary use, as opposed to regular or sustained use.</p>',
  '<p>- The presence of a <i>shamash</i>: The <i>Biur Halacha</i> (ibid., <span lang="he" dir="rtl">ד״ה יהיה לאור הנוסף</span>) discusses benefiting from the combined light of the <i>shamash</i> and the Chanukah candles. If the <span lang="he" dir="rtl">שמש</span> itself provided sufficient illumination to read from a <i>siddur</i>, this <span lang="he" dir="rtl">צירוף</span> would be considerably stronger.</p>',
  '<p>- The possibility exists that the requisite half-hour of the <i>mitzvah</i> had already elapsed (see <i>MB</i> 673:13).</p>',
  '<p>Of course, each of these <span lang="he" dir="rtl">צירופים</span> has its own limitations, and there is also the separate Shabbos consideration of reading by candlelight (<span lang="he" dir="rtl">עי׳ שו״ע או״ח סי׳ ער״ה</span>). Nevertheless, it certainly made for a fascinating, impromptu <i>halacha shiur</i>, all in the middle of <span lang="he" dir="rtl">קבלת שבת</span>!</p>',
].join("");

var SHEET_140_BODY = [
  '<p class="q">Q: In a situation where <span lang="he" dir="rtl">איסור</span> fell into a pot and there is <span lang="he" dir="rtl">ביטול בשישים</span>, is there any benefit or <span lang="he" dir="rtl">ענין</span> not to rely on the bitul and be <span lang="he" dir="rtl">מחמיר</span> to discard the soup?</p>',
  '<p>A: The Rama (<i>YD</i> 116) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">בהמה שהורה בה חכם מסברא, ולא נמצא הדין בפירוש שהיא מותרת, בעל נפש<br>לא יאכל ממנה.</p>',
  '<p>“If a halachic authority ruled that an animal is permitted based on his own reasoning (<span lang="he" dir="rtl">סברא</span>), and the ruling is not explicitly found in the sources, a <span lang="he" dir="rtl">בעל נפש</span> (a particularly conscientious individual) should refrain from eating it.”</p>',
  '<p>The <i>Pischei Teshuvah</i> (116:10) brings from the <i>Issur V’heter</i> (end of <span lang="he" dir="rtl">כלל נ״ז</span>) who writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">וכן אם נפל איסור בכלי שני או בכלי ראשון ויש שישים, ומכל כה״ג, ולהרחיק<br>עצמו מכל דבר כיעור מצוה היא עכ״ל..…היינו, שאין החיוב על בעל נפש<br>להחמיר, אבל מכל מקום אם רוצה להחמיר גם בזה, מצוה היא</p>',
  '<p>“Similarly, if a prohibited substance fell into a <span lang="he" dir="rtl">כלי ראשון</span> or <span lang="he" dir="rtl">כלי שני</span>, <b>and there was sixty times</b> the amount of permitted substance to nullify it, nevertheless, keeping oneself distant from anything questionable is a <i>mitzvah</i>.”</p>',
  '<p>He then qualifies, “This means that there is no actual obligation for a <span lang="he" dir="rtl">בעל נפש</span> to be stringent. However, if one has the opportunity to be stringent, even in this situation, it is a <i>mitzvah</i> to do so.”</p>',
  '<p>The <span lang="he" dir="rtl">תורת האשם</span> (ibid.) strongly disagrees and writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">דמי שרוצה להחמיר לנהוג איסור בדבר שלא מצינו שהחמירו אמוראי, כגון מה<br>שנתבטל בס׳ או בכל״ש, הוי כמו מינות, ויצא שכרו בהפסדו. ודלא כמ״ש<br>באו״ה</p>',
  '<p>“Someone who wishes to adopt stringencies and treat as forbidden something regarding which we do not find that the Amoraim were stringent, for example, something that was nullified in sixty….is <b>acting in a manner akin to heresy</b>, and his loss outweighs his gain.”</p>',
  '<p>In short, the same <span lang="he" dir="rtl">תורה</span> that teaches us to eat only <span lang="he" dir="rtl">כשר</span> foods, tells us that when it is nullified by 60x, it is permitted!</p>',
  '<p>In practice, the Poskim, including Rav Moshe Feinstein, <span lang="he" dir="rtl">זצ״ל</span> (<i>Igros Moshe</i>, Y.D. 4:14) and Rav Moshe Sternbuch, <span lang="he" dir="rtl">שליט״א</span> (<i>Teshuvos V’hanhagos</i> 2:375), distinguish between <span lang="he" dir="rtl">מין במינו</span> <span lang="he" dir="rtl">יבש ביבש</span>, which is <span lang="he" dir="rtl">בטל ברוב</span>, and <span lang="he" dir="rtl">מין בשאינו מינו</span>, which is <span lang="he" dir="rtl">נתבטל בשישים</span>.</p>',
  '<p>The distinction is that in a case of <span lang="he" dir="rtl">ביטול ברוב</span> (follow the majority), although the mixture is permitted, the actual <span lang="he" dir="rtl">איסור</span> still remains <span lang="he" dir="rtl">בעין</span> / in existence.</p>',
  '<p>Therefore, one might argue that there is room for a <span lang="he" dir="rtl">בעל נפש</span> to be <span lang="he" dir="rtl">מחמיר</span>.</p>',
  '<p>However, when it comes to <span lang="he" dir="rtl">מין בשאינו מינו</span> that was <span lang="he" dir="rtl">בטל בשישים</span> (the infused forbidden flavor was nullified by 60x), the <span lang="he" dir="rtl">איסור</span> is considered completely <span lang="he" dir="rtl">בטל</span>, and its taste is no longer discernible. In such a case, there is no justification for adopting additional stringencies.</p>',
  '<p>The Bnei Yissaschar (<span lang="he" dir="rtl">חודש אדר מאמר ב׳ דרוש ז׳</span>) takes a completely different (Chasidishe) approach:</p>',
  '<p class="he-quote" lang="he" dir="rtl">אבל תדע שהוא ממחשבות צור תם הוא ית״ש יודע אשר הניצוץ הטמון באותה<br>חתיכה האסורה ביחוד יכול להתברר על ידינו. הנה ית״ש מזמין שתיפול החתיכה<br>האסורה כזאת לתוך ההיתר ותתבטל ואכול ואכלו אותן ע״פ התורה תורה<br>ותתברר הניצוץ הזה …… וא״כ מצוה היא בדוקא שיאכל ישראל החתיכה ההוא<br>ולא יחמיר..… כי אדרבא מצוה הוא, יאכלו ענוים וישבעו, כי הוא נסיבה מאת<br>השי״ת שישוב האיסור להיתר ויתברר ע״י אכילת ישראל!</p>',
  '<p>“Who knows that the <span lang="he" dir="rtl">ניצוץ</span> (i.e., Divine spark of holiness embedded inside the physical world) concealed within that prohibited piece can be elevated and refined through us? Hashem therefore orchestrates that such a prohibited piece should fall into permitted food and become nullified. The food is then eaten in accordance with the Torah, and through this eating, that <span lang="he" dir="rtl">ניצוץ</span> is refined and elevated.</p>',
  '<p>“Accordingly, it is specifically a <i>mitzvah</i> for a Jew to eat that permitted food and not to adopt additional stringencies. On the contrary, it is a <i>mitzvah</i> to eat and be satisfied, <span lang="he" dir="rtl">כי הוא נסיבה מאת השי״ת</span>, for this is an opportunity arranged by Hashem for the <span lang="he" dir="rtl">איסור</span> to become <span lang="he" dir="rtl">היתר</span> and for its <span lang="he" dir="rtl">ניצוץ</span> to be elevated through the eating of a Jew!”</p>',
  '<p>According to the Bnei Yissaschar, eating something that has become permitted through <span lang="he" dir="rtl">ביטול</span> is not merely a license granted by <span lang="he" dir="rtl">הלכה</span>. It is an opportunity to fulfill a spiritual purpose. Hashem arranged for the <span lang="he" dir="rtl">איסור</span> to become <span lang="he" dir="rtl">בטל בתוך ההיתר</span> precisely so that the <span lang="he" dir="rtl">ניצוץ</span> contained within it can be elevated through a Jew’s permitted eating.</p>',
  '<p>Thus, adopting an unnecessary stringency may mean missing the very purpose for which Hashem arranged this <span lang="he" dir="rtl">ביטול</span>!</p>',
  '<p class="q">Q: Is a Chanukah mesiba / party considered a <span lang="he" dir="rtl">סעודת מצוה</span> or not?</p>',
  '<p>A: The <i>Shulchan Aruch</i> (<i>OC</i> 670:2) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ריבוי הסעודות שמרבים בהם הם סעודות הרשות, שלא קבעום למשתה</p>',
  '<p>The meals eaten on Chanukah are considered optional or discretionary meals, since Chanukah was not established as a time of obligatory feasting and rejoicing.</p>',
  '<p>The Rama (ibid.) adds:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ויש אומרים שיש קצת מצוה בריבוי הסעודות, משום דבאותן הימים היה חנוכת<br>המזבח. ונוהגין לומר זמירות ושבחות בסעודות שמרבים בהם, ואז הוי סעודת<br>מצוה.</p>',
  '<p>There is somewhat of a <i>mitzvah</i> to increase one’s meals on Chanukah on account of the <span lang="he" dir="rtl">חנוכת המזבח</span> — both the dedication of the <i>Mizbeach</i> in the <i>Mishkan</i>, whose construction was completed in the <i>Midbar</i> during these days, and the rededication of the <i>Mizbeach</i> in the <i>Beis HaMikdash</i> by the <i>Chashmonaim</i> after reclaiming and purifying it from the Greeks.</p>',
  '<p>The <i>minhag</i> is to say <i>zemiros</i> and <i>tishbachos</i> (songs of praise and gratitude) at these meals, in which case they become <i>Seudos Mitzvah</i>.</p>',
  '<p>In fact, later on the <i>Shulchan Aruch</i> (<i>OC</i> 697:2) rules that someone who experiences a life-saving miracle and makes a feast each year on the anniversary of that event, is also called a <span lang="he" dir="rtl">סעודת מצוה</span> since it is <span lang="he" dir="rtl">לזכר נפלאות השם</span>, to praise and publicize the miracle that Hashem performed for him.</p>',
  '<p>It has become accepted and the norm for <span lang="he" dir="rtl">ישיבות</span> and <span lang="he" dir="rtl">משפחות</span> to come together and have <span lang="he" dir="rtl">מסיבות</span> over <span lang="he" dir="rtl">חנוכה</span>.</p>',
  '<p>Rabbi Shmuel Kamenetzky, shlit”a (<i>Kovetz Halachos</i>, Chanukah pg 248) points out that:</p>',
  '<p class="he-quote" lang="he" dir="rtl">דמה שאנו מזמרין זמירות בעלמא בסעודות בחנוכה אינו פשוט כ״כ שמחשיבו<br>כסעודות מצוה, שלכן יש להזהר לומר דברי תורה, שבזה ברור שיש לו שם<br>סעודת מצוה, עכ״ד.</p>',
  '<p>It is not so clear that merely singing <i>zemiros</i> at Chanukah meals is sufficient to classify them as <i>Seudos Mitzvah</i>. Therefore, one should be careful to say <i>divrei Torah</i>, through which the meal clearly attains the status of a <i>Seudas Mitzvah</i>.</p>',
  '<p>Aside from elevating the “party” to a <span lang="he" dir="rtl">סעודת מצוה</span>, it is always worthwhile to tap into and connect with the Yom Tov. Whether you are sitting with children, talmidim, or friends, it is a great opportunity to share something inspirational about these special and auspicious days.</p>',
  '<p>As the saying goes, “Don’t just go through it but grow through it.”</p>',
  '<p>Rav Yitzchak Hutner, zt״l, used to express his displeasure when he heard talmidim ask one another after Yom Tov, “<span lang="he" dir="rtl">איך עבר החג</span>?” – “How did the Yom Tov pass?” The implication of the question is that Yom Tov is something that has passed and is now behind us. But a Yom Tov is not meant to simply pass; it is meant to leave a lasting impression on us.</p>',
  '<p>The question we should be asking is: What did you gain from the Yom Tov? How have you grown? How has it changed you? What are you taking with you?</p>',
  '<p>When Rav Noam Kohnensberg (<i>Ra”m</i> at Yeshivas Sha’alvim) came to town some years ago, he shared the following story.</p>',
  '<p>Many years ago, there was a railroad bridge that crossed a river in New York. In order to allow large ships to pass through, the bridge was designed as a drawbridge, which could be raised and lowered. A <i>shomer</i>, a guard, was stationed near the bridge. Whenever the bridge was raised, his responsibility was to wave a torch, warning oncoming trains from a distance that they needed to stop. One night, a train was traveling at full speed toward the bridge. The bridge was open, and the train plunged into the water. It was a horrible tragedy, and many lives were lost.</p>',
  '<p>Naturally, the first person suspected of negligence was the guard. Had he fallen asleep on the job? Had he failed to warn the approaching train? After weeks of court proceedings, the prosecutor finally turned to the guard and asked him point-blank:</p>',
  '<p>“On that fateful night, were you standing there waving the torch or were you not?”</p>',
  '<p>The guard began to stammer and hesitate.</p>',
  '<p>“Yes…um….um… yes… I was.”</p>',
  '<p>Everyone in the courtroom sensed his hesitation. Ultimately, he was found guilty and sentenced to many years in prison.</p>',
  '<p>Afterward, his lawyer approached him in frustration.</p>',
  '<p>“What happened? How many times did we discuss this? Why couldn’t you answer with confidence? Tell me, did you or did you not wave the torch that night?”</p>',
  '<p>“I did,” the guard replied. “I waved the torch. But it wasn’t lit!”</p>',
  '<p>We all understand how utterly meaningless it was to wave a torch that gave off no light. He went through the motions, but he missed the entire purpose of what he was doing.</p>',
  '<p>Chazal instituted the <i>mitzvah</i> of lighting the Chanukah menorah. They gave us very specific instructions: how to light, when to light, where to light, and how many candles to light. But ultimately, the lighting is meant to inspire us. It is meant to cause us to reflect upon who the <i>Yevanim</i> were, what they stood for, and how they attempted to Hellenize and secularize <i>Klal Yisrael</i>.</p>',
  '<p>And then we need to turn those questions upon ourselves. Where do we stand today? To what extent have foreign values infiltrated our lives? How can we strengthen our <span lang="he" dir="rtl">רוחניות</span> and deepen our connection to Hashem?</p>',
  '<p>A person can fulfill all the technical requirements of lighting the menorah and yet miss its deeper purpose.</p>',
  '<p>I once heard from Rav Osher Druk, shlit”a, that just as there is a concept of an <span lang="he" dir="rtl">אתרוג היבש</span>, a dried-out esrog, there can be, figuratively speaking, a <span lang="he" dir="rtl">מנורה יבשה</span>, a dried-out menorah. The <span lang="he" dir="rtl">נרות</span> were lit, the <span lang="he" dir="rtl">ברכות</span> were recited, and all the <span lang="he" dir="rtl">מנהגים</span> were observed. But there was no thought, no introspection, no contemplation. The person walks away exactly the same person he was before.</p>',
  '<p>The goal and objective is not merely to light the menorah, but to allow the menorah to light something within us.</p>',
].join("");

var SHEET_135_BODY = [
  '<p class="q">Q: A two-year-old toddler was vigorously shaking her bottle in the kitchen, causing a few drops of milk to fly across the room and land in a pot of chicken soup. What is the status of the pot and its contents?</p>',
  '<p>A: The laws of <span lang="he" dir="rtl">ביטול בשישים</span> / nullifying the milk in 60 times the soup are from the most detailed, complex, and lengthy issues in all of <span lang="he" dir="rtl">שולחן ערוך</span>. In fact, the criteria and syllabus to receive <span lang="he" dir="rtl">סמיכה</span> / ordination has constantly changed over the years. <i>Hilchos Taaruvos</i>, which the Kollel happens to be learning currently, has always consistently remained an important and often required area of study.</p>',
  '<p>Rabbi Avrohom Weinrib (Rav of Cong. Zichron Eliezer in Cincinnati) shared with me that when he took his <i>Semicha Bechina</i> from Harav Hagoan R’ Nissim Karelitz, <i>zt”l</i>, he was asked one simple <span lang="he" dir="rtl">שאלה</span>, “What is <i>batel</i> and what isn’t?” That gave him enough material to talk about <i>Yoreh Deah</i> <span lang="he" dir="rtl">סימן צ״ח</span> thru <span lang="he" dir="rtl">סימן ק״י</span> for a long time.</p>',
  '<p>Since there are so many variables and exceptions, it is recommended to ask a competent Rabbi when these <i>shaylos</i> come up.</p>',
  '<p>But on the most basic level, the Gemara in <i>Chullin</i> 96a teaches us that not just is the actual non- kosher food forbidden but also the <span lang="he" dir="rtl">טעם</span>, noticeable taste that remains after the <span lang="he" dir="rtl">איסור</span> is removed, cannot be eaten. This principle, known as <span lang="he" dir="rtl">טעם כעיקר</span>, is discussed at length in <i>Shulchan Aruch Yoreh Deah</i> <span lang="he" dir="rtl">סימן צ״ח</span>.</p>',
  '<p>Back in the day, one would have an option to turn to an <span lang="he" dir="rtl">עכום</span> to taste and ascertain whether the non-kosher taste is discernible or not. The Rama (ibid.) rules that Ashkenazim can no longer rely on this test. Instead, based on the Gemara <i>Chullin</i> 98a we always go with whether there is 60 times more kosher than the <span lang="he" dir="rtl">איסור</span> or not. When this ratio is met, we can then assume that the <span lang="he" dir="rtl">איסור</span> will no longer be detectable and the mixture can be eaten.</p>',
  '<p>The more accurate way to assess the ratio is not through <span lang="he" dir="rtl">משקול</span> / weight, since heavier doesn’t necessarily mean more <i>ta’am</i> / stronger taste, but through <span lang="he" dir="rtl">מידה</span> / volume (see <i>Pischei Teshuvah YD</i> 98:2 and <i>Chochmas Adam</i> 52:3).</p>',
  '<p>Often, the proportions are obvious and can be estimated by eye. The Tur (<i>Orach Chaim</i> 456) offers a practical method for certain situations: fill a container to the top with a measured amount of water, immerse the solid in it, and then measure the displaced water to determine its volume.</p>',
  '<p>Rav Moshe Heinemann, <i>shlit”a</i>, shared with me that this is the method he used to determine the volume of a <span lang="he" dir="rtl">כזית</span> and <span lang="he" dir="rtl">כביצה</span>, relevant to <span lang="he" dir="rtl">ברכה אחרונה</span> and the minimum <i>shiur</i> required to fulfill the <i>mitzvah</i> of <span lang="he" dir="rtl">אכילת מצה</span>.</p>',
  '<p>He cautioned, however, that some foods absorb liquid, which can distort the measurement. Such foods must therefore be coated and sealed beforehand to ensure an accurate result.</p>',
  '<p>In our case, since none of the following concerns apply, <span lang="he" dir="rtl">דבר המעמיד, דבר שיש לו מתירין, בריה, חמץ, דבר שבמנין, חתיכה הראויה להתכבד, חזותא, עבודה זרה,</span> or <span lang="he" dir="rtl">ביטול איסור לכתחילה</span> (just to give you a “taste” of how many factors must be considered!), if the contents of the pot are at least <span lang="he" dir="rtl">פי שישים</span> the amount of milk that fell in, you can eat and enjoy your chicken soup!</p>',
  '<p>Rav Moshe Heinemann shared with me that though he cannot talk for other kashrus agencies, the Star-K does not rely on <span lang="he" dir="rtl">ביטול</span>. Accordingly, the Vaad’s policy requires that all ingredients used in certified products be 100% kosher. Even if there is a 60:1 ration, which means that the non-kosher ingredient is less than 1.7% of the total, they will not give the product a Hechsher</p>',
  '<p>There are a few reasons for this:</p>',
  '<p>-There can potentially be an issue of <span lang="he" dir="rtl">מבטלים איסור לכתחילה</span> / one cannot deliberately nullify a forbidden substance (YD 99:5). One could raise the question of whether the additional production and inventory generated by expanded sales under kosher certification might also fall under this prohibition. See <i>Rabbi Akiva Eiger</i> 99:4 &amp; <i>Badei HaShulchan s.v. Shenisbatel)</i></p>',
  '<p>-Consumers rely on the kashrus agency and reasonably assume that all ingredients in a certified product are kosher. Permitting a product containing a non-kosher ingredient, even when halachically <span lang="he" dir="rtl">בטל</span>, could raise concerns in <span lang="he" dir="rtl">חושן משפט</span> regarding the agency’s responsibility to those relying on its certification.</p>',
  '<p>-If word gets out that a certified product contains a non-kosher ingredient, the agency may find itself on the defensive, having to explain its policy. Maintaining a clear, consistent standard avoids such complications and preserves public confidence in the certification.</p>',
  '<p>There is a famous story that took place over a century ago, where the women of <span lang="he" dir="rtl">ירושלים</span> were preparing a feast for <span lang="he" dir="rtl">ז׳ אדר</span>, the day of Moshe Rabbeinu’s Yahrtzeit, traditionally marked by some <i>Chevra Kadishas</i> with fasting followed by a <span lang="he" dir="rtl">סעודה</span>. Suddenly, a gust of wind knocked over a container of milk that spilled into a large pot of meat stew. The women knew that unless the stew contained sixty times the volume of the milk, the entire pot would be <span lang="he" dir="rtl">טרף</span>.</p>',
  '<p>Realizing that the feast might have to be canceled, they brought the <span lang="he" dir="rtl">שאלה</span> to the Rav Shmuel Salant, <i>zt”l</i> (1816–1909). To their surprise, the Rav asked them to return in an hour. When they did, he ruled that the stew was unquestionably kosher, but refused to explain why. To demonstrate his confidence in the <span lang="he" dir="rtl">פסק</span>, he attended the feast and ate the stew himself, allowing the celebration to proceed.</p>',
  '<p>Years later, the mystery was finally solved.</p>',
  '<p>After Rav Shmuel Salant’s passing, Yerushalayim’s elderly milkman revealed that Rav Shmuel Salant had once asked him whether he ever diluted his milk with water. The milkman admitted that he had done so, including that very morning. The Rav agreed to keep the matter confidential, on condition that he stop the practice.</p>',
  '<p>Now the secret was clear: knowing that the milk contained a significant amount of water, Rav Shmuel Salant calculated that the remaining milk was less than one-sixtieth of the stew. The mixture was therefore kosher. The women finally understood both the Rav’s ruling and why he had kept his reasoning to himself.</p>'
].join("");

var SHEET_134_BODY = [
  '<p class="q">Q: If I see a rainbow, can I tell my friend about it so he, too, can make a <i>brocha</i>?</p>',
  '<p>A: It says in <i>Breishsis</i> (9:15-16):</p>',
  '<p class="he-quote" lang="he" dir="rtl">זָכַרְתִּי אֶת־בְּרִיתִי אֲשֶׁר בֵּינִי וּבֵינֵיכֶם וּבֵין כָּל־נֶפֶשׁ חַיָּה בְּכָל־בָּשָׂר וְלֹא־<br>יִהְיֶה עוֹד הַמַּיִם לְמַבּוּל לְשַׁחֵת כָּל־בָּשָׂר</p>',
  '<p class="he-quote" lang="he" dir="rtl">וְהָיְתָה הַקֶּשֶׁת בֶּעָנָן וּרְאִיתִיהָ לִזְכֹּר בְּרִית עוֹלָם בֵּין אֱלֹהִים וּבֵין כָּל־נֶפֶשׁ<br>חַיָּה בְּכָל־בָּשָׂר אֲשֶׁר עַל־הָאָרֶץ</p>',
  '<p>“And I will remember My covenant, which is between Me and you and every living creature of all flesh; and the waters shall never again become a flood to destroy all flesh.”</p>',
  '<p>“And the rainbow shall be in the cloud, and I will see it, to remember the everlasting covenant between G-d and every living creature of all flesh that is upon the earth.”</p>',
  '<p>The <i>Shulchan Aruch</i> (<i>OC</i> 229:1) writes that upon seeing a rainbow in the sky, one recites:</p>',
  '<p class="he-quote" lang="he" dir="rtl">בָּרוּךְ אַתָּה ה׳ אֱלֹקֵינוּ מֶלֶךְ הָעוֹלָם זוֹכֵר הַבְּרִית, נֶאֱמָן בִּבְרִיתוֹ וְקַיָּם בְּמַאֲמָרוֹ.</p>',
  '<p>It is worthwhile to note that, unlike other similar <span lang="he" dir="rtl">ברכות</span> (e.g., upon seeing a cemetery, mountains, or rivers), where the blessing is generally recited only once every thirty days, the <span lang="he" dir="rtl">ברכה</span> on a rainbow is different. If one sees a new rainbow, another <i>brocha</i> is made, even if the clouds have not dispersed in between the appearance of each one (<i>MB</i> 229:2 in the name of the <i>Birkei Yosef</i>).</p>',
  '<p>The <i>Gemara</i> (<i>Kesubos</i> 77b) teaches that the appearance of a rainbow indicates that the generation lacks sufficient <span lang="he" dir="rtl">זכותים</span> and serves as a reminder of Hashem’s anger and His desire to destroy the world. Nevertheless, Hashem remembers His <span lang="he" dir="rtl">ברית</span> with humanity, and in His infinite kindness continues to sustain the world, even when we may not be worthy of it.</p>',
  '<p>We are also taught (ibid.) that a rainbow never appeared during the lifetime of a completely righteous generation, as such individuals had no need for a reminder of the <span lang="he" dir="rtl">מבול</span>, the destruction of the world, and the sins that brought it about. The <span lang="he" dir="rtl">דור</span> of <span lang="he" dir="rtl">רבי שמעון בר יוחאי</span> was one such generation, in which a rainbow was never seen.</p>',
  '<p>Based on the above, the <i>Chayei Adam</i> (63:4) rules that one should not inform others upon seeing a rainbow. Doing so is akin to spreading bad news, similar to the principle found in <i>Hilchos Aveilus</i> (<i>YD</i> 402:12), that whenever possible, one should avoid being the bearer of bad tidings.</p>',
  '<p>The <i>Mishnah Berurah</i> (229:1) as well writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ואין כדאי להגיד לחברו שיש קשת, מטעם מוציא דיבה, הוא כסיל.</p>',
  '<p>Rav Moshe Kohen of Gerba, Tunisia, in his <i>sefer Bris Kehuna,</i> 20:3 pg. 153, makes a powerful argument and writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">וז״ל הברית כהונה</p>',
  '<p class="he-quote" lang="he" dir="rtl">המנהג פשוט פה דכל מי שרואה הקשת אומר לחבירו או לחביריו<br>לברך על זה.</p>',
  '<p class="he-quote" lang="he" dir="rtl">ומה שכתב הכף החיים ז״ל סי׳ רכ״ט אות א׳ בשם החיי אדם דאין להגיד לחבירו שיש קשת משום מוציא דבה, לע״ד אינו נראה, דאדרבא אנחנו שמחים ונותנים תודה וברכה לה׳ אשר בחסדו כרת הברית הזאת שלא להשחית את עולמו עוד. וכן דעת רבותינו בגמרא ובפוסקים ודעת הראשונים שתיקנו ברכה זו. ועוד, דאדרבא טפי עדיף להגיד לזולתו כדי שכל אחד הרואה ואחד השומע ישימו לב לשוב אל ה׳. כי בראותם כזאת יכירו וידעו כי העולם כולו במצב קשה ונורא לולי רחמיו וחסדיו ברוך הוא. ולכן לע״ד יפה נהגו פה להגיד עכ״ל</p>',
  '<p>In short, the <span lang="he" dir="rtl">מנהג</span> is to publicize since you are giving your friend the opportunity to thank Hashem for His kindness in promising not to destroy the world again. After all, our sages instituted a blessing over this. Furthermore, it will give people reason to pause, contemplate and figure out ways to repent.</p>',
  '<p>This is the opinion of the <i>Yalkut Yosef</i> (3 pg. 626), <i>Sefer Chassidim</i> (807), and likely the <i>Aruch HaShulchan</i> who chose to omit this <i>halacha</i>.</p>',
  '<p>Rav Moshe Heinemann, <i>shlit”a</i>, holds as well, “If you think the other person will be happy that he will be able to make a <i>brocha</i>, you may tell him.”</p>',
  '<p>Some <span lang="he" dir="rtl">פוסקים</span>, take a middle-ground approach, permitting one to gently hint at or draw someone’s attention to the phenomenon outside, provided it is not presented as gloomy news. Rav Yitzchok Zilberstein, <i>shlit”a</i> (<i>Chashukei Chemed</i>, <i>Brachos</i> 59a) suggests asking the person sitting next to you what the words of the <span lang="he" dir="rtl">ברכה</span> are.</p>',
  '<p class="q">Q: What should one do if one finds an / <span lang="he" dir="rtl">אבידה</span> lost object in an area frequented mostly by <span lang="he" dir="rtl">אינו יהודים</span>?</p>',
  '<p>A: The <span lang="he" dir="rtl">הלכות</span> of <span lang="he" dir="rtl">השבת אבידה</span> in general are fairly complex. There are many variables that need to be taken into consideration and each one on its own can potentially change the <i>halachic</i> outcome.</p>',
  '<p>In the above case, it can be assumed that the object was lost by a <span lang="he" dir="rtl">עכו״ם</span>. Therefore, the following guidelines are given by Rav Moshe Heinemann, <i>shlit”a</i>.</p>',
  '<p>-If an object is found in a <span lang="he" dir="rtl">מקום שאינו משתמר כלל</span> / unsecured location (i.e., a place where a person would never purposely leave an object because he assumes that it would be taken, such as as a busy sidewalk or train station) or even a <span lang="he" dir="rtl">מקום משתמר קצת</span> / relatively unsecure location (i.e., a place where one would temporarily leave an object because he assumes that it would not be taken, such as behind a tree or not so busy street), one need not attempt to return it to its owner and may keep it (<i>CM</i> 266:1).</p>',
  '<p>However, if one believes that keeping the object rather than returning it would cause a <span lang="he" dir="rtl">חילול השם</span>, one should make an effort to return it. Similarly, if returning the object would result in a <span lang="he" dir="rtl">קידוש השם</span>, it is praiseworthy to do so (ibid.).</p>',
  '<p>-If the object belongs to a <span lang="he" dir="rtl">יהודי</span> (e.g., it bears the name of a <span lang="he" dir="rtl">איד</span>), one may keep it only if it is an item that the owner would notice was missing immediately (<i>CM</i> 266:3), such as money, a wallet, a watch, jewelry, or a suitcase, or if it is clear that the object has been left there for an extended period of time. In the latter case, we assume that the owner has been <span lang="he" dir="rtl">מייאש</span> / given up hope of retrieving it.</p>',
  '<p>- If the object is a religious item with a <span lang="he" dir="rtl">סימן</span> / identifying features that would ordinarily be purchased only by a <span lang="he" dir="rtl">יהודי</span> (e.g., <span lang="he" dir="rtl">תפילין</span>), one should return it to its rightful owner (<i>CM</i> 259:3). In this case, the owner would not give up hope of recovering the item, since he would assume that even if a non-Jew found it, he would sell it to a <span lang="he" dir="rtl">יהודי</span>, who would then make an effort to return it to its rightful owner and, of course, be reimbursed for the expense (<i>CM</i> 356:2).</p>',
  '<p>On the return from a recent trip with my family, we had a stopover in Boston. With very little time to catch our connecting flight and being the last ones off the plane, we found ourselves running from one terminal to another, carrying our little ones and all our luggage. When we finally arrived at the gate, we discovered that the airplane door had been closed five minutes earlier and the jet bridge had already been pulled away.</p>',
  '<p>Just then, my wife received a text from her brother, Shua, with a simple question: “Is this yours?” Attached was a picture of a blanket with pictures of our entire family printed on it, which was gifted to one of my children by a grandparent.</p>',
  '<p>My wife was taken aback. Had we lost the blanket somewhere along the way? And how in the world did Shua have a picture of it?</p>',
  '<p>It turned out that in the mad rush, the blanket had slipped out from under our stroller and landed behind a magazine rack in the busy airport. A frum person noticed it and, seeing the family pictures printed on it, realized that it likely belonged to another Jewish family. Without wasting a moment, she posted a picture of the blanket in several group chats.</p>',
  '<p>Someone recognized Shua’s picture and quickly forwarded it to him, asking whether he knew the family. Shua immediately sent the picture to us. Thanks to the unmistakable identifying sign, the pictures of our own family printed on the blanket, we were able to identify it and ultimately get it back, via a ride from Monsey, where the family lived.</p>',
  '<p>I remember thinking how remarkable it was that a handful of people had gone above and beyond, using technology in such a positive and productive way to fulfill the <span lang="he" dir="rtl">מצוה</span> of <span lang="he" dir="rtl">השבת אבידה</span> / to return lost property. Before we had even realized that the blanket was missing, these individuals had already set the process in motion to return it to its rightful owners, someone they have never met. <span lang="he" dir="rtl">מי כעמך ישראל!</span></p>'
].join("");

var SHEET_133_BODY = [
  '<p class="q">Q: Are there special days on which one does not tear <span lang="he" dir="rtl">קריעה</span> when visiting the Kosel?</p>',
  '<p>A: The Gemara (<i>Moed Kattan</i> 26a) and <i>Shulchan Aruch</i> (<i>OC</i> 561:2) rule that one who sees the site of the <span lang="he" dir="rtl">בית המקדש</span> should recite:</p>',
  '<p class="he-quote" lang="he" dir="rtl">בית קדשנו ותפארתנו אשר הללוך בו אבותינו היה לשריפת אש וכל מחמדינו<br>היה לחרבה</p>',
  '<p>and then perform <span lang="he" dir="rtl">קריעה</span>.</p>',
  '<p>It seems from the Poskim <span lang="he" dir="rtl">(פאת השולחן, הלכות ארץ ישראל סי׳ ג סע׳ ב; אגרות משה או״ח ח״ד סי׳ ע אות א)</span> that it is not necessary to actually see the <span lang="he" dir="rtl">רצפת / העזרה</span>, the actual ground. Rather, seeing the Dome of the Rock, which is located on the <span lang="he" dir="rtl">מקום המקדש</span>, or seeing the <i>Kosel HaMaaravi</i> is sufficient, whichever one sees first.</p>',
  '<p>One who has seen the <span lang="he" dir="rtl">מקום המקדש</span> within the previous thirty days does not tear <span lang="he" dir="rtl">קריעה</span> again.</p>',
  '<p>It is said that when Rav Elyashiv, <i>zt”l,</i> was younger, he made a point of climbing to the roof of one of the tall buildings in <span lang="he" dir="rtl">מאה שערים</span> every thirty days, where the Dome of the Rock on <span lang="he" dir="rtl">הר הבית</span> could be seen. Those who live in the Mount Scopus area have numerous vantage points from which they can simply look in that direction and fulfill this requirement.</p>',
  '<p>The <span lang="he" dir="rtl">מנהג</span> is that <span lang="he" dir="rtl">בני ירושלים</span> / Jerusalemites do not need to rip even if they haven’t been there for thirty days and this custom is followed by many (<i>Sharei Teshuvah</i> 561: 2, quoting the <i>Birkei Yosef</i> 561:2, <i>Halichos Shlomo, Tefilla,</i> 23:16, <i>Ashrei Ha’ish</i> 73:12).</p>',
  '<p>On <span lang="he" dir="rtl">שבת</span>, <span lang="he" dir="rtl">יום טוב</span> and <span lang="he" dir="rtl">חול המועד</span>, one does not tear <span lang="he" dir="rtl">קריעה</span>. This is true even if he sees the <span lang="he" dir="rtl">מקום המקדש</span> again after thirty days have passed (<i>Ashrei Ha’ish</i> ibid., <i>Shulchan Shlomo</i> 1:73). See <i>Igros Moshe</i> <span lang="he" dir="rtl">(יו״ד ח״ג סי׳ נב סע׳ ד)</span> who appears to disagree and required tearing on the next visit.</p>',
  '<p>The reasoning is that the <span lang="he" dir="rtl">צער</span> of seeing the <span lang="he" dir="rtl">בית המקדש בחורבנו</span> does not continue after Shabbos or Yom Tov. This differs from hearing about the passing of a close relative on Shabbos, where the pain and <span lang="he" dir="rtl">אבילות</span> remains very much present afterward, and therefore <span lang="he" dir="rtl">קריעה</span> is still required.</p>',
  '<p>On <span lang="he" dir="rtl">ראש חודש</span> and Chanukah, however, one does tear <span lang="he" dir="rtl">(ארחות רבינו, pg. 149; אשרי האיש 71:37)</span>.</p>',
  '<p>There are those who are under the impression that one who visits the Kosel on <span lang="he" dir="rtl">ערב שבת</span> after <span lang="he" dir="rtl">חצות</span> does not tear. However, Rav Moshe Feinstein, <i>zt”l</i> (ibid.) and Rav Elyashiv <span lang="he" dir="rtl">(אשרי האיש 61:37)</span> write that one should not rely on this and should tear even at that time. I heard the same from Rav Moshe Heinemann, <i>shlit”a,</i> as well.</p>',
  '<p>One explanation given for the origin of this <span lang="he" dir="rtl">מנהג</span> is that many Yerushalmi Yidden would begin preparing for Shabbos early and would already be wearing their <span lang="he" dir="rtl">בגדי שבת</span> by midday Friday. Since tearing a Shabbos garment would be particularly problematic, the custom developed not to tear at that time. This reasoning, however, is not necessarily applicable to most people today.</p>',
  '<p>Some have suggested that one can transfer ownership of the garment to another person through a valid <span lang="he" dir="rtl">קנין</span> before seeing the Kosel. Since the clothing would then no longer belong to him, he would not be obligated to tear it.</p>',
  '<p>However, most Poskim (<i>Ohr L’Tzion</i> 3:30:5 and Rav Elyashiv, <i>Ha’aros Moed Kattan</i> 20:2) are uncomfortable with doing this simply to avoid the <span lang="he" dir="rtl">קריעה</span>, since the entire purpose of the tearing is to express <span lang="he" dir="rtl">אבילות</span> over the <span lang="he" dir="rtl">חורבן בית המקדש</span>. Rav Shlomo Zalman Auerbach, <i>zt”l</i> <span lang="he" dir="rtl">(מעדני שלמה, pg. 60)</span> even questions whether this method works altogether.</p>',
  '<p>Therefore, the simplest and best approach is to wear an inexpensive or old shirt that is designated for the <span lang="he" dir="rtl">קריעה</span>. This ripped shirt can even be reused multiple times, providing that there is a space of at least three finger breadths between each <i>kriah</i> (<i>MB</i> 561:8).</p>',
  '<p>We are incredibly privileged to have, in our generation, access once again to the Kosel, a place about which Chazal say <span lang="he" dir="rtl">(מדרש רבה, שמות 2:2)</span>:</p>',
  '<p class="he-quote" lang="he" dir="rtl">מֵעוֹלָם אֵין הַשְּׁכִינָה זָזָה מִכּוֹתֶל מַעֲרָב</p>',
  '<p>“The <span lang="he" dir="rtl">שכינה</span> never departs from the <i>Kosel HaMaaravi</i>.”</p>',
  '<p>The Kosel is not merely a historic site. It is a place where <span lang="he" dir="rtl">תפילות</span> from all over the world ascend to <span lang="he" dir="rtl">שמים</span>, the closest accessible site to the <span lang="he" dir="rtl">קודש הקדשים</span>, a place where generations of Jews have poured out their hearts, and the <span lang="he" dir="rtl">שכינה</span> continues to rest.</p>',
  '<p>Rav Chaim Pinchas Scheinberg, <i>zt”l,</i> was a massive <span lang="he" dir="rtl">מתמיד</span> who was very careful not to waste anytime in life. In fact, his son, R’ Simcha, the current Rosh Yehshivah of Torah Ohr, shared with me last week that his father at the age of fourteen learned 18 hours a day. When he became a yungerman, he cut back to 17 hours! Yet, Rav Chaim Pinchas is quoted as saying that a person who lives nearby, has the ability to go to the Kosel, and nevertheless allows thirty days to pass without going, should have enough pain over his own <span lang="he" dir="rtl">מצב</span> to “tear his clothes” over the fact that he has allowed himself to become so disconnected from such a <span lang="he" dir="rtl">מקום קדוש</span>.</p>'
].join("");

/* Sheets: id, issue number, Hebrew year, date (ISO).
 * Only real imported papers belong here (no placeholders).
 * Imported papers use the Kollel listing date and have no parsha (PDFs do not name one)
 * and no topic tags. */
var SHEET_132_BODY = [
  '<p class="q">Q: Is one required to stand for the entire long <span lang="he" dir="rtl">חזרת הש”ץ</span> on <span lang="he" dir="rtl">ראש השנה</span> and <span lang="he" dir="rtl">יום כיפור</span>?</p>',
  '<p>A: The Rama (<i>OC</i> 124:4) brings from the <span lang="he" dir="rtl">הגהות מנהגים</span>:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ויש אומרים, שכל העם יעמדו כשחוזר הש״ץ התפילה,</p>',
  '<p>He cites the opinion that everybody should stand during the Chazan’s repetition.</p>',
  '<p>The <i>Mishna Berurah</i> (124:20) explains:</p>',
  '<p class="he-quote" lang="he" dir="rtl">כיון שמכוונים ושומעים מש״ץ, <b>ושומע כעונה, וכאילו מתפללים בעצמם דמיא</b><br>וכן היה מנהג הקדמונים ועכשיו בעו״ה כל אחד עושה כפי דעתו ומהם יושבים<br>ומשיחים.</p>',
  '<p>By listening, it is as if one said the words himself.</p>',
  '<p>It seems like many of the <span lang="he" dir="rtl">גדולי אחרונים</span> were not <i>noheg</i> to be <span lang="he" dir="rtl">מקפיד</span> on this and understood this Rama as not binding, but rather a <span lang="he" dir="rtl">חומרא בעלמא</span> (see <i>Piskei Teshuvos</i> 124:10 pg. 916 for many names and opinions on both sides of this).</p>',
  '<p>Bottom line, the <i>Aruch Hashulchan</i> (124:9) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">וכן יש לנהוג, אלא אם כן אינו בבריאתו, דאז מותר לו, וכן נוהגים כל ירא שמים</p>',
  '<p>The practice of G-d-fearing Jews is to stand if they are healthy.</p>',
  '<p>The <i>Kitzur Shulchan Aruch</i> (20:1) similarly rules that:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ומי שנקל לו, יש לו לעמוד כמו שהוא בעצמו מתפלל שמונה עשרה</p>',
  '<p>Only those who can easily do so, should stand.</p>',
  '<p>This seems to be the standard <i>minhag</i> Ashkenaz followed by many.</p>',
  '<p>Taking this one step further, it seems like Rav Y B Soloveitchik, <i>zt”l</i>, would make a point to stand throughout the entire <span lang="he" dir="rtl">חזרת הש״ץ</span> with his feet together. He would explain that <span lang="he" dir="rtl">תפילת הצובור</span> is the prayer of the congregants, which is fulfilled through the repetition of the <span lang="he" dir="rtl">שמונה עשרה</span>, with the <span lang="he" dir="rtl">חזן</span> offering that <span lang="he" dir="rtl">תפילה</span> on everyone’s behalf just like a <span lang="he" dir="rtl">כהן</span> offering a <span lang="he" dir="rtl">קרבן</span> on behalf of the masses. Since it is essentially a second <i>Amida</i>, a person’s posture should reflect that. This <span lang="he" dir="rtl">הנהגה</span> is followed by some of his <span lang="he" dir="rtl">תלמידים</span> until today.</p>',
  '<p>On the other side, Chacham Ovadia Yosef, <i>zt”l</i>, writes (<i>Shu”t Yechave Daas</i> 5:11) that the common practice among <span lang="he" dir="rtl">ספרדים</span> is to sit (aside for <span lang="he" dir="rtl">קדושה</span> and <span lang="he" dir="rtl">מודים דרבנן</span>) and that this <i>hanhaga</i> has what to rely on. Nevertheless, one who chooses to be stringent and stand, <span lang="he" dir="rtl">המחמיר תבוא עליו ברכה</span>.</p>',
  '<p>I once heard someone say humorously that it is no wonder why Sefardishe Shules typically have these very comfortable and soft cushioned chairs / benches; after all, their <span lang="he" dir="rtl">מנהג</span> is to sit for so much of davening (<i>Kaddish</i>, <i>Chazaras Hashatz,</i> etc.).</p>',
  '<p>Rav Shmuel Kamenetzky, <i>shlit”a</i>, points out (<i>Kovetz Halachos</i>, <i>Rosh Hashana</i>, pg. 95) that on the <span lang="he" dir="rtl">ימים נוראים</span> when we say many <span lang="he" dir="rtl">פיוטים</span> during <i>Chazaras Hashatz</i>, one can <span lang="he" dir="rtl">לכתחילה</span> sit during those inserts/additions.</p>',
  '<p>Rav Shmuel brings an interesting <span lang="he" dir="rtl">ראיה</span> to this from a Gemara (<i>Meseches Yoma</i> 87b brought in the <span lang="he" dir="rtl">רשש שם ד״ה והיה</span>) that Shmuel would be sitting, but stood up special for the words <span lang="he" dir="rtl">אבל אנחנו ואבותינו חטאנו</span> , since that is the <span lang="he" dir="rtl">עיקר</span> <i>Vidui</i>. Even though the <span lang="he" dir="rtl">ווידוי</span> is recited during <i>Chazaras Hashatz</i>, it must be that we view it as a <span lang="he" dir="rtl">פיוט</span> and not as a <span lang="he" dir="rtl">חלק</span> of the <span lang="he" dir="rtl">עצם</span> <i>Shmone Esrei</i>.</p>',
  '<p>I think everybody would agree that one should not differ from the custom of the people (see <i>Meseches Derech Eretz Zuta, Perek</i> 5). As they say, when in Rome do like the Romans! If everybody is standing or sitting, one should probably do the same!</p>',
  '<p>Furthermore, if the Rav/Rabbi of the congregation is sitting, one should not be <span lang="he" dir="rtl">מחמיר</span> and stand in front of his Rebbi. (However, if he is sitting for health reasons or because he is feeling weak then perhaps he would want you to stand and it would be permitted.)</p>',
  '<p>I would add that if someone is very tired of standing, which is not unusual on <span lang="he" dir="rtl">ר״ה</span> and <span lang="he" dir="rtl">יו״כ</span>, to the extent that one is constantly glancing at the clock and compromising his ability to focus on his davening, then <span lang="he" dir="rtl">יצא שכרו בהפסדו</span> and he is likely better off sitting down.</p>',
  '<p>I myself davened one year together with Rav Y S Elyashiv, <i>zt”l</i>, on Rosh Hashana and he sat down during all the additions that are recited/sung during <span lang="he" dir="rtl">חזרת השץ</span> (even when the <span lang="he" dir="rtl">ארון הקודש</span> was opened). Then when the <span lang="he" dir="rtl">פיוט</span> came to an end, the Chazan paused for a moment allowing <span lang="he" dir="rtl">מרן זצ״ל</span> to stand back up!</p>',
  '<p>I will never forget watching Rav Elyashiv serve as the <span lang="he" dir="rtl">מקריא</span> at the age of 98. The <span lang="he" dir="rtl">בעל תוקע</span> himself, his brother-in-law Rabbi Levine, was also in his upper 90s and arrived at shul in a wheelchair. In fact I asked him after davening if he has been blowing for a long time at this Minyen for the <span lang="he" dir="rtl">גדול הדור</span>, to which he responded, “Na, <span lang="he" dir="rtl">עס איז א פרישע מעשה</span>, it’s a fairly new development, maybe 55 years or something in that vicinity”! Yet Rav Elyashiv stood at the <span lang="he" dir="rtl">בימה</span> for the entire second half of <i>Mussaf</i>, perfectly straight, without leaning or shifting his feet even once.</p>',
  '<p>Suffice to say I did not have the <span lang="he" dir="rtl">חוצפא</span> to sit down myself! It got me thinking: Why were my feet tired, while these two <span lang="he" dir="rtl">חשובים</span>, who were many decades my senior (close to eight times my age), seemed not to feel any weariness at all? Perhaps it has something to do with the mind and how focused we are. If I were playing tennis or standing at a concert for a few hours, I probably wouldn’t even notice the fatigue in my feet. When we are truly focused and invested in what we are doing, we often don’t feel the strain in the same way.</p>'
].join("");

var SHEET_131_BODY = [
  '<p class="q">Q: Why do we blow the <span lang="he" dir="rtl">שופר</span> the entire <span lang="he" dir="rtl">חודש אלול</span> but not on <span lang="he" dir="rtl">ערב ראש השנה</span>? Does anything change when the first day of Rosh Hashanah is Shabbos?</p>',
  '<p>A: <i>Shulchan Aruch</i> (<i>OC</i> 581:3) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ואין תוקעין בערב ראש השנה</p>',
  '<p>There are two reasons brought down in the Poskim for this:</p>',
  '<p class="he-quote" lang="he" dir="rtl">להפסיק בין תקיעות דרשות לתקיעות דחיוב (מגן אברהם <span lang="en" dir="ltr"><i>OC</i> 581:14</span>).</p>',
  '<p>The Elul Separation: Blow the shofar every morning during Elul as a <span lang="he" dir="rtl">מנהג</span> to wake people up for <span lang="he" dir="rtl">תשובה.</span> Stopping on the final day shows that the daily blasts were custom, while the upcoming Rosh Hashanah blasts are obligated <span lang="he" dir="rtl">מן התורה</span>!</p>',
  '<p class="he-quote" lang="he" dir="rtl">לערבב את השטן (מהריל, ימים נוראים ס׳ ה)</p>',
  '<p>Confuse the Accuser: Another traditional reason is to confuse the / <span lang="he" dir="rtl">שטן</span> spiritual prosecutor. By pausing the sound before Rosh Hashanah, the sudden blasts on the <span lang="he" dir="rtl">יום טוב</span> itself have a stronger, surprising impact in court. (Exactly how that works and why the <span lang="he" dir="rtl">שטן</span> gets confused and doesn’t remember from last year, we will leave for now.)</p>',
  '<p>Rav Shmuel Kamenetsky (<i>Kovetz Halochos</i>, <i>Yomim Noraim</i> pg. 46) rules that if a <span lang="he" dir="rtl">בעל תוקע</span> feels that he could still use some practice, he can blow in private, even though it can potentially mess with the <span lang="he" dir="rtl">טעם</span> of the Satan being confused. (See <i>Mishna Berurah</i> 581:24, who follows the opinion of the <i>Elya Rabbah</i> 581:4.)</p>',
  '<p>It would seem that when Rosh Hashanah falls out on Shabbos, meaning that we will not blow shofar the first day of Yom Tov, according to the first reason above, we have a built-in spacer already and shofar could be blown on Friday.</p>',
  '<p>The Chofetz Chaim answers (<i>MB</i> ibid. and <i>Shar HaTziyon</i> 35), that</p>',
  '<p class="he-quote" lang="he" dir="rtl">כיון שאומרים ״זכרון תרועה״ הוי כמו תקיעה</p>',
  '<p>Since we say “a remembrance of the shofar blast / <span lang="he" dir="rtl">זכרון תרועה</span>”, it is considered like an actual shofar blast and the rationale to create a <span lang="he" dir="rtl">מפסיק</span> still applies.</p>',
  '<p>I recently heard from Rabbi Dovid Heber, <i>shlit”a</i>, a nice <span lang="he" dir="rtl">פשט</span> based on <i>drush</i>, which only Rabbi Heber would be able to figure out!</p>',
  '<p>The <span lang="he" dir="rtl">שופר</span> is blown on 24 days throughout the month of Elul. The reason is as follows: <span lang="he" dir="rtl">אלול</span> always has 29 days. There are always four Shabbosos during Elul (the 29th of Elul never falls on Shabbos), and we do not blow shofar on Erev Rosh Hashanah. Therefore, 29 minus 5 equals 24.</p>',
  '<p>The prevailing <span lang="he" dir="rtl">מנהג אשכנז</span> is to blow four <i>kolos</i> each day: <span lang="he" dir="rtl">תקיעה, שברים , תרועה, תקיעה</span>. Thus, over the course of Elul, we blow a total of 96 blasts.</p>',
  '<p>We mentioned earlier that we do not blow shofar on Erev Rosh Hashanah. One reason given is <span lang="he" dir="rtl">להפסיק בין תקיעות דרשות לתקיעות דחובה</span>, the “off day” on Erev Rosh Hashanah serves as a separation between the <span lang="he" dir="rtl">תקיעות</span> of Elul, which are <span lang="he" dir="rtl">רשות</span>, and the <i>tekios</i> of <span lang="he" dir="rtl">ראש השנה</span>, which are <span lang="he" dir="rtl">חובה</span>.</p>',
  '<p>There is an interesting point regarding the number of blasts. If we were to blow shofar on Erev Rosh Hashanah, we would blow a total of 100 <i>kolos</i> throughout Elul, the same number of <i>kolos</i> that are blown on each day of Rosh Hashanah. By refraining from blowing on Erev Rosh Hashanah, we maintain a distinction between the <i>tekios</i> of Elul and those of Rosh Hashanah: Each day of Rosh Hashanah, we blow 100 <i>kolos</i>, while throughout Elul we blow a different total – 96 <span lang="he" dir="rtl">קולות</span>.</p>',
  '<p>Thus, the day without shofar immediately before <span lang="he" dir="rtl">ראש השנה</span> serves as a clear <span lang="he" dir="rtl">הפסק</span>, separating the <i>tekios</i> of Elul from the <i>tekios</i> of Rosh Hashanah.</p>',
  '<p class="q">Q: Why is the entire <span lang="he" dir="rtl">מנהג</span> of eating the <span lang="he" dir="rtl">סימנים</span> Rosh Hoshanah night not considered / <span lang="he" dir="rtl">כישוף</span> sorcery which is normally forbidden (<i>Vayikro</i> 19:26)?</p>',
  '<p>A: We all are aware and understand that everything we do from Rosh Hashanah through Yom Kippur is viewed with extreme significance. We therefore employ various customs transmitted by our <i>mesorah</i> to try to harness its power to usher in a year of prosperity.</p>',
  '<p>Every family has a stack of laminated cards with the text of the various <i>simanim</i>, sometimes with pictures and at times without (when they themselves couldn’t figure out what fenugreek looks like). Sometimes they even contradict each other as far as identifying the species or the accompanying <span lang="he" dir="rtl">יהי רצון</span> (those are the last minute phone calls that come in at <i>shkiah</i>)!</p>',
  '<p>The different <i>simanim</i> fall into different categories. Some are sweet tasting and indicate a sweet year, some grow rapidly and indicate an abundance of / <span lang="he" dir="rtl">זכותים</span> merits. While others allude to destruction and eradication to our <span lang="he" dir="rtl">עבירות</span> and enemies.</p>',
  '<p>I have found that some people keep it simple (dip the apple in honey and then move on); others go out and purchase the entire Jungle Jim’s (only to come home and learn that most of their unidentified purchases are sour/bitter. “I didn’t realize that this fruit needs to be cooked for 8 hours,” etc.). And others have the whole <span lang="he" dir="rtl">סעודה</span> (every course down to every kugel, etc.) revolve around the <i>simanim</i>.</p>',
  '<p>The source for all this is a Gemara (<i>Horayos</i> 12a and <i>Kerisus</i> 6a) in the name of Abaya (and subsequently codified in <i>Shulchan Aruch OC</i> 583) as saying:</p>',
  '<p>Now that we have established that <span lang="he" dir="rtl">סימנה מילתא היא</span>, that signs / omens are significant, each person should take for themselves <span lang="he" dir="rtl">קרא, כרתי, סילקה, תמרי, רוביה,</span> which are typically translated to gourds, leek, beets, dates, and fenugreek.</p>',
  '<p>Then there is the one that every pre-schooler knows which is that we dip apple in the honey. It is mentioned in the Rama (ibid.) as an old <span lang="he" dir="rtl">מנהג אשכנז</span>.</p>',
  '<p>The above question, as to why these practices are not considered a form of sorcery or divination, has been raised and discussed by the early <span lang="he" dir="rtl">ראשונים</span> and even the <span lang="he" dir="rtl">גאונים</span> (see Mordichai in the beginning of <i>Meseches Yoma</i> and <i>Ohr Zaruah</i> 257). They explain that anything that is brought in <span lang="he" dir="rtl">תורה שבכתב</span> or <span lang="he" dir="rtl">תורה שבעל פה</span> cannot be considered <span lang="he" dir="rtl">ניכוש</span>. Therefore, since this is cited in the aforementioned <span lang="he" dir="rtl">גמרא</span>, it is permissible.</p>',
  '<p>Others get very technical as far as what is and is not included in this <span lang="he" dir="rtl">איסור</span> (see <i>Maharsha Horayos</i> 12b), which we will leave for another time.</p>',
  '<p>The answer given by Rishonim (see the Me’iri, <i>Meseches Horayos</i> 12b) that resonates the most with me is that there is no intrinsic <span lang="he" dir="rtl">כח</span> or <span lang="he" dir="rtl">סגולה</span> in the <i>simanim</i> themselves. Rather, the <span lang="he" dir="rtl">ענין</span> of the <i>simanim</i> is to awaken our hearts and bring us to a greater <span lang="he" dir="rtl">התעוררות</span>, so that we should properly direct our <span lang="he" dir="rtl">תפילות</span>, aspirations, and goals for the coming year along the right path. In short, it’s to remind us what is on the line and prompt us to action by davening and making the most of this crucial <span lang="he" dir="rtl">עת רחמים</span>.</p>',
  '<p>The truth is the <i>Mishna Berurah</i> (583:2) himself alludes to this idea:</p>',
  '<p class="he-quote" lang="he" dir="rtl">כתב האליה רבה בשם השלה, יתעורר אדם בתשובה כשיאמר יהי רצון<br>ויתפלל על זה בלב שלם</p>',
  '<p>That many people do other <i>simanim</i> beyond what is listed in the Gemara is based on a <i>Magen Avraham</i> (quoted in <i>MB</i> 583:1), who writes that <span lang="he" dir="rtl">רוביה</span> (fenugreek or black eyed peas) is derived from <span lang="he" dir="rtl">רבה</span>, increase and abundance. Therefore, any food which implies increase or abundance, either through the way it’s grown or in its name, can be used in its place.</p>',
  '<p>The <i>Aruch Hashulchan</i> (<i>OC</i> 583:1) seems to be saying that any food in any language is fine and one can even make up one’s own.</p>',
  '<p>He writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">וכל דבר טוב אנו אומרים ה״יהי רצון״ על עצמנו ואם להפך אומרים על<br>שונאינו.</p>',
  '<p>This is the source of the custom to eat carrots, since the word for carrots is <i>meren</i>, which also means more!</p>',
  '<p>I saw brought down the Ukrainian Jews would eat chicken livers on Rosh Hashanah. The Yiddish word for livers is <i>leberlach</i>, which sounds similar to <i>leb ehrlich</i> or live honestly!</p>',
  '<p>This paves the way for creative self invented <i>simanim</i> such as:</p>',
  '<p>Something introduced by Rav Moshe Heinemann, <i>shlit”a</i>, and I believe is commonly done in Baltimore:</p>',
  '<p>To eat lettuce, a half of a raisin, and celery = Lettuce half a raisin celery or Let us have a raise in salary.</p>',
  '<p>One that is stuck in my head from 2020 is a shot of whiskey and a bottle of Corona beer to “whisk away Corona.”</p>',
  '<p>Then you have those who take it too far by placing a car tire near the table = To have a good year.</p>',
  '<p>Or have yeast and shoe polish nearby = May we rise and shine.</p>',
  '<p>The <i>Chofetz Chaim</i> (583:5) makes it clear that one should definitely not get upset over Yom Tov, rather be <span lang="he" dir="rtl">שמח לבו ובטוח בה׳ עם התשובה ומעשים טובים</span>, that all will work out, which is the ultimate <span lang="he" dir="rtl">סימן טוב</span>!</p>',
  '<p>We should all be inscribed for <span lang="he" dir="rtl">שנה טובה ומתוקה</span>, whether you dip an apple / challah in honey or not.</p>'
].join("");

var SHEET_130_BODY = [
  '<p class="q">Q: How often is one required to be <span lang="he" dir="rtl">בודק</span> their <span lang="he" dir="rtl">מזוזות</span>?</p>',
  '<p>A: The Gemarah (<i>Yoma</i> 11a) teaches that there is a <span lang="he" dir="rtl">חיוב</span> for the <span lang="he" dir="rtl">מזוזה</span> of a private individual to be checked twice every seven years.</p>',
  '<p>The Rambam (<i>Hilchos Mezuzah</i> 5:9) explains that the concern is that perhaps the <span lang="he" dir="rtl">מזוזה</span> has deteriorated or become damaged. Rashi (ibid.) adds another concern: “and perhaps it was stolen.”</p>',
  '<p>This <i>halacha</i> is brought in the <i>Shulchan Aruch</i> (<i>YD</i> 291:1):</p>',
  '<p class="he-quote" lang="he" dir="rtl">מזוזת יחיד נבדקת פעמיים בשבע שנים ושל רבים פעמיים ביובל</p>',
  '<p>The <span lang="he" dir="rtl">פוסקים</span> point out that “twice in seven years” does not mean that it must be checked precisely every 3½ years. Rather, checking it every 3, 4, or even 5 years is acceptable, as long as it is checked on a regular basis.</p>',
  '<p>Although <span lang="he" dir="rtl">מזוזות</span> may be checked throughout the year, there is a <span lang="he" dir="rtl">מנהג,</span> brought already in the name of the <i>Mateh Ephraim</i> (581:10), to have them checked during the month of <span lang="he" dir="rtl">אלול</span>.</p>',
  '<p>The <span lang="he" dir="rtl">ברכי יוסף</span> (quoted in <i>Pischei Teshuvah YD</i> 291:1) asks why it is not sufficient to check only the first three <span lang="he" dir="rtl">מזוזות</span> and rely on the <span lang="he" dir="rtl">חזקה</span> that the rest are also fine and contain no mistakes, similar to what we do <span lang="he" dir="rtl">למעשה</span> with heads of lettuce regarding / <span lang="he" dir="rtl">תולעים</span> insects.</p>',
  '<p>He answers that if all the variables and circumstances affecting the <span lang="he" dir="rtl">מזוזות</span> were the same, perhaps we could rely on such a <i>chazaka</i>. However, each <span lang="he" dir="rtl">מזוזה</span> is exposed to very different conditions. One may be exposed to rain or direct sunlight because it is situated outdoors; another may be affected by the humidity and steam from cooking in the kitchen; another may be exposed to moisture or infestation in the basement; while another may become dried out and brittle from being near a fireplace. Therefore, they all need to be inspected, since no two locations are ever exactly the same.</p>',
  '<p>The <i>Aruch Hashulchan</i> (<i>YD</i> 291:1) points out that a <span lang="he" dir="rtl">מזוזה</span> exposed to the outside elements, and therefore more prone to deterioration, should really be checked more frequently, perhaps once a year.</p>',
  '<p>In fact, Rav Moshe Heinemann, <i>shlit”a</i>, told me that he once encountered a <span lang="he" dir="rtl">מזוזה</span> that was kept in a clear case outdoors, where the sun hit it daily. Over time, the sun caused the parchment to become extremely brittle. When the <i>sofer</i> opened the case to inspect it, the <span lang="he" dir="rtl">מזוזה</span> simply fell apart!</p>',
  '<p>Nowadays, one can choose solid white cases, which can help protect the parchment from the damaging effects of direct sunlight. The best option, obviously, is to purchase weatherproof cases, which can make a tremendous difference in protecting the <span lang="he" dir="rtl">מזוזה</span>.</p>',
  '<p>The experts advise that if someone can have only a few <span lang="he" dir="rtl">מזוזות</span> checked, they should prioritize the outdoor ones and those in the kitchen, where they can be affected by the water vapor and humidity that are common in kitchens.</p>',
  '<p>Rav S Z Auerbach, <i>zt”l</i> (<i>Halichos Shlomo</i>, <i>Tefilla</i> 4:52) says a pretty big <span lang="he" dir="rtl">חידוש.</span> Nowadays, in our temperature and humidity controlled homes, <span lang="he" dir="rtl">מזוזות</span> that are indoors and wrapped in plastic do not need to be checked nearly as often. It seems that this was, in fact, the practice of Rav Shlomo Zalman himself (see <i>V’aleihu Lo Yibol</i>, pg. 125:130).</p>',
  '<p>Rav Moshe Heinemann told me that the <span lang="he" dir="rtl">סברא</span> and <span lang="he" dir="rtl">מציאות</span> of Rav Auerbach make sense and can be relied upon. However, when someone asks him, he refers to and quotes the <span lang="he" dir="rtl">פסק</span> of the <i>Shulchan Aruch</i> of two times every seven years. After all, there are often big surprises, such as someone who this week opened his case only to discover that there was nothing inside, or the fellow who learned that the screws he had used to fasten the <span lang="he" dir="rtl">מזוזה</span> to the doorpost had gone straight through the top and bottom of the <i>klaf</i>, creating 11–12 holes through the letters of the <span lang="he" dir="rtl">מזוזה</span>!</p>',
  '<p>Obviously, a certified <span lang="he" dir="rtl">סופר</span> would be the most ideal person to inspect the <span lang="he" dir="rtl">מזוזה</span>.</p>',
  '<p>However, the Chasam Sofer (<i>Shut YD</i> 183 or 283, quoted in <i>PT</i> 291:3) says that once a <span lang="he" dir="rtl">מזוזה</span> has already been confirmed to be 100% kosher, having been thoroughly checked for missing or extra <span lang="he" dir="rtl">אותיות</span> and improperly formed letters, any Jew who is familiar with the <span lang="he" dir="rtl">הלכות</span> and knows what makes a letter invalid may look over the <span lang="he" dir="rtl">מזוזה</span> to ensure that no letters have faded, cracked, or become damaged.</p>',
  '<p>It can take some time to properly go through a <span lang="he" dir="rtl">מזוזה,</span> considering that there are 170 letters in a <span lang="he" dir="rtl">מזוזה,</span> the same <i>gematriah</i> / numerical value as the word “<i>M’Sinai</i>.” The average person may also not know that the word <span lang="he" dir="rtl">מזוזות</span> is written twice in the text of a <i>mezuzah</i>, the first time completely <span lang="he" dir="rtl">חסר,</span> spelled <span lang="he" dir="rtl">מזזת,</span> and the second time, partially defectively, with one <i>vov</i>, spelled <span lang="he" dir="rtl">מזוזת</span>!</p>',
  '<p>The best and safest practice is definitely to take advantage of the services of a qualified <i>sofer stam</i>. This way, you can be confident that your <span lang="he" dir="rtl">מזוזות</span> are still valid and that they have been properly inspected by an expert.</p>',
  '<p class="q">Q: Is there an <span lang="he" dir="rtl">ענין</span> to have one’s <span lang="he" dir="rtl">מזוזות</span> checked when there are unusual occurrences or suffering in the household?</p>',
  '<p>The Talmud <i>Yerushalmi</i> (<i>Meseches Peah</i> 1:1) brings a story where the Persian King Artaban once sent a massive, priceless gemstone to Rabbi Yehudah <i>Hanasi</i>, who replied by mailing back a simple <i>mezuzah</i>. When the king complained about the cheap return gift, the sage smiled and said, “You sent me something we both have to stay awake to guard. I sent you something that will guard us both.”</p>',
  '<p>In fact, the Darkei Moshe (<i>YD</i> 288:3) brings in the name of the Kol Bo (90:7) that the reason why specifically the name of <span lang="he" dir="rtl">שד-י</span> is written on the outside (and preferably visible through the case) is because it is / <span lang="he" dir="rtl">נוטריקון</span> acronym of <span lang="he" dir="rtl"><b>ש</b>ומר <b>ד</b>ירת <b>י</b>שראל,</span> that the <span lang="he" dir="rtl">רבש״ע</span> watches over the the homes of <span lang="he" dir="rtl">כלל ישראל</span>!</p>',
  '<p>It is customary in many places that when one experiences personal misfortune, either for himself or for a family member, he should have his <i>mezuzos</i> inspected. Others question whether this practice can sometimes lead to a lack of introspection, resulting in a person failing to make necessary changes in his own life and instead simply chalking the problem up to, and blaming, the <i>mezuzah</i>. The truth is that this idea is not a recent innovation; it is mentioned already by the Maharil (<i>Shut Maharil</i> 94). And as every soldier is taught, you always have your helmet and vest on tightly; you should never be caught without proper protection!</p>',
  '<p>There was a building in Cincinnati in which both the upstairs and downstairs tenants had children who were born hearing impaired. The two-year-old boy downstairs was fitted with hearing aids after undergoing testing and receiving confirmation from the top doctor at Children’s Hospital. He continued seeing an audiologist every few months to determine whether any adjustments or “tweaking” were needed with the hearing aids.</p>',
  '<p>In the meantime, the family decided to have the outside <i>mezuzos</i> checked during Elul, since nobody could remember the last time they had been inspected. The <i>sofer</i> reported back that one of the branches in the <i>shin</i> of the word <span lang="he" dir="rtl">שמע</span> / “to hear” was completely cracked and was therefore <span lang="he" dir="rtl">פסול</span> according to all opinions.</p>',
  '<p>I was sent to ask Rav Moshe Heinemann, <i>shlit”a</i>, whether a bad <i>mezuzah</i> is a <span lang="he" dir="rtl">סימן</span> (a sign or indication of suffering) or <span lang="he" dir="rtl">סיבה</span> (a cause of suffering) of problems. He answered that it is the latter.</p>',
  '<p>Bottom line: the <i>mezuzah</i> was obviously replaced. Lo and behold, at the next visit, the doctor scrunched up his nose and said, “This is strange. It appears that these devices are not needed anymore. Unlike other parts of the body that heal, hearing does not improve after birth! We have one or two of these unexplained cases a year. Come back next month, just to double-check.”</p>',
  '<p>The family was happy to donate the $2,500 hearing aids to an organization that helps others in need.</p>',
  '<p>Due to the element of <span lang="he" dir="rtl">שמירה</span> that a <i>mezuzah</i> brings to a house, a recent survey showed that 98 percent of Israelis have placed at least one <span lang="he" dir="rtl">מזוזה</span> in their home. This makes it the most widely observed commandment in <i>Eretz Yisroel</i>.</p>',
  '<p>The next poll jokingly inquired what would change if the government mandated <i>mezuzos</i> by law, and the numbers dropped dramatically. Apparently, some / <span lang="he" dir="rtl">קנאים</span> zealots would then take them down!</p>'
].join("");

var SHEET_129_BODY = [
  '<p class="q">Q: May a woman <i>daven</i> Mincha after lighting <span lang="he" dir="rtl">נרות שבת</span>? What should she do if it is time to light <span lang="he" dir="rtl">נרות שבת</span> but she has not yet <i>davened</i> Mincha?</p>',
  '<p>A: The <i>Mishna Berurah</i> (<i>O.C.</i> 263:43) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ותתפלל מנחה תחילה דהואיל דכבר קבלה שבת שוב אי אפשר להתפלל מנחה של חול<br>ובשאין שהות לזה יותר, טוב שתתפלל ערבית שתים וכדלקמן בסעיף ט״ו, מלכנוס ח״ו<br>בספק חלול שבת</p>',
  '<p>Everyone agrees that <span lang="he" dir="rtl">לכתחילה</span> a woman should <i>daven</i> Mincha before lighting <span lang="he" dir="rtl">נרות שבת.</span> Additionally, it seems clear from the Chofetz Chaim that once a woman accepts Shabbos upon herself through candle lighting, she can no longer <i>daven</i> Mincha. This is the opinion of Rav Shmuel Kamenetzky, <i>Shlit”a</i> (<i>Kovetz Halachos</i>, <i>Shabbos</i>, p. 152) and Rav Moshe Heinemann, <i>Shlit”a</i>, as well (<i>Ma Medaber</i>, p. 36). See the footnotes of <i>Shemiras Shabbos K’hilchaso</i> (43:128), where other Poskim who disagree are cited.</p>',
  '<p>If a woman is running late and has not yet had an opportunity to <i>daven</i> Mincha, the <i>Mishna Berurah</i> (ibid.) recommends that she light the candles at the proper time and then <i>daven</i> Maariv twice, thereby making up for the missed Mincha.</p>',
  '<p>The <i>Kaf HaChaim</i> (<i>O.C.</i> 263:4) and Rav S. Z. Auerbach, <span lang="he" dir="rtl">זצ״ל</span> (<i>Minchas Shlomo</i> 2:35:8) offer another option. She can verbally stipulate, or simply have in mind, that she does not want to accept <span lang="he" dir="rtl">שבת</span> through the candle lighting. She can then <i>daven</i> Mincha and accept Shabbos afterward by saying <span lang="he" dir="rtl">בואי כלה</span> or <span lang="he" dir="rtl">מזמור שיר ליום השבת,</span> as men do.</p>',
  '<p>It seems that Rav Moshe Heinemann (ibid. note 74) is comfortable with either option.</p>',
  '<p>Let me end by saying that one shouldn’t feel bad or get down on oneself when things once again seem to come down to the wire at the last minute before Shabbos.</p>',
  '<p>While discussing the <i>halachos</i> of traveling and preparing on Friday, the <i>Aruch HaShulchan</i>, Rabbi Yechiel Michel Epstein (<i>O.C.</i> 249), writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ועל פי רוב השטן מקטרג בערב שבת, ולכן יראה לזהר מאוד בזה</p>',
  '<p>He explicitly notes that, quite often, the Satan “prosecutes” on Erev Shabbos. In other words, it is a well-known reality that things have a tendency to go wrong <span lang="he" dir="rtl">דווקא</span> before Shabbos. The <i>Aruch HaShulchan</i> connects this phenomenon to a spiritual force that seeks to interfere with our preparations for the holy day.</p>',
  '<p>Shabbos brings tremendous <span lang="he" dir="rtl">ברכה</span> and <span lang="he" dir="rtl">שלום</span> into the world. It is therefore no surprise that Erev Shabbos can sometimes become a particularly challenging time, with last-minute mishaps, unexpected delays, and situations that can easily lead to frustration, anger, and panic in the home. Recognizing this can help us put things into perspective. When the clock is ticking and something inevitably goes wrong, it’s important to remember that this is precisely the time to remain calm and avoid letting the pressure of Erev Shabbos take away from the very <span lang="he" dir="rtl">שלום</span> and <span lang="he" dir="rtl">קדושה</span> we are working so hard to create.</p>',
  '<p class="q">Q: What happens if I find a kidney still intact in the chicken that I am about to cook for <span lang="he" dir="rtl">שבת</span>?</p>',
  '<p>A: When the conveyor belt at the poultry plant went a-<b>fowl</b>, instead, not to ruffle anybody’s <b>feathers</b>, they decided to <b>wing</b> it.</p>',
  '<p>The kidneys of a chicken are brown, up to approximately two inches long, and can be found toward the bottom of the chicken. They are compressed into a crevice formed by the pelvic bone and spine and function to filter the blood.</p>',
  '<p>The kidneys do not naturally fall out when a chicken is dismembered. Rather, they remain wedged in the body cavity until they are physically removed by hand or vacuumed out at the processing plant.</p>',
  '<p>There are two reasons why care is taken to remove the kidneys from a chicken:</p>',
  '<p>- Freshness: The meat of the chicken will last longer without the kidneys, as they are among the first parts of the chicken to spoil.</p>',
  '<p>- Kashrus: The blood contained within the kidney, which would normally be removed through <span lang="he" dir="rtl">מליחה</span> (salting), presents a potential concern. According to most opinions (Rama <i>Y.D.</i> 69:4), salt must come into contact with all sides of a piece of meat in order to properly remove the blood.</p>',
  '<p>Since the kidney is a distinct organ, many Poskim consider it separate from the chicken, even when it remains wedged inside the body cavity (see <i>Darkei Teshuvah</i> 69:85 at length). Consequently, the surfaces of the kidney that are touching the chicken do not receive salt, potentially rendering the <span lang="he" dir="rtl">מליחה</span> ineffective on the kidney and the small area of chicken touching it (see Pri Megadim, <i>Y.D. M.Z</i>. 69:15:4).</p>',
  '<p>It is fairly common, happens in my house several times a year, for a consumer to find a kidney that slipped through the processing process or resisted the vacuum and was accidentally left inside the chicken. Sometimes people complain that they found a liver inside their chicken, when in fact what they found was the kidney, which can have a similar consistency and appearance to a liver (see <i>Y.D</i>. 74:1).</p>',
  '<p>What should one do if this is discovered before cooking?</p>',
  '<p>The kidney, or any piece of it, should simply be removed and discarded. If it is removed before the chicken is cooked, the rest of the chicken may be used without hesitation.</p>',
  '<p>What if the kidney is discovered only after the chicken has already been cooked?</p>',
  '<p>There are Poskim who are <span lang="he" dir="rtl">מחמיר</span> in such a case, including the <i>Knei Bosem</i>, Rav Meir Bransdorfer, <i>zt”l</i>.</p>',
  '<p>However, most of the <span lang="he" dir="rtl">אחרונים</span> are lenient. The <i>Darkei Teshuvah</i> (69:85), quoting the <i>Yad Yehudah</i> and <i>Shevet Halevi</i> (7:128), validates the <span lang="he" dir="rtl">מליחה</span> of the kidney while it is inside the chicken by considering the kidney and chicken to be one entity. Accordingly, the <span lang="he" dir="rtl">מליחה</span> of the chicken and kidney can work for each other, similar to the way it would work on one thick piece of meat.</p>',
  '<p>Additionally, there is often sufficient <span lang="he" dir="rtl">שיעור</span> of <span lang="he" dir="rtl">שישים</span> in the remaining meat, and <span lang="he" dir="rtl">בצירוף</span> the possibility of considering the kidney and chicken as one <span lang="he" dir="rtl">חתיכה,</span> Rav Moshe Heinemann, <i>Shlit”a</i>, and Star-K policy is to be <span lang="he" dir="rtl">מיקל,</span> after the fact.</p>'
].join("");

var SHEET_128_BODY = [
  '<p class="q">Q: We are all familiar with the <span lang="he" dir="rtl">איסור מלאכה</span> on Shabbos. Are there any restrictions regarding working Friday afternoon?</p>',
  '<p>The Gemara (50b) teaches that one who works on <span lang="he" dir="rtl">ערב שבת</span> from the time of <span lang="he" dir="rtl">מנחה</span> and onward will not see a <span lang="he" dir="rtl">ברכה</span> from his labor. This means that whatever extra money one earns will end up being lost or forfeited elsewhere. There is even a <span lang="he" dir="rtl">נידון</span> among the <span lang="he" dir="rtl">אחרונים</span> whether one transgresses an <span lang="he" dir="rtl">איסור דרבנן</span> by working during this time (see <i>MB</i> 251:2 &amp; <i>Biur Halacha</i> s.v. <i>Ho’oseh</i>).</p>',
  '<p>This <i>halacha</i> is brought in <i>Shulchan Aruch</i> (<i>OC</i> 251:1):</p>',
  '<p class="he-quote" lang="he" dir="rtl">העושה מלאכה מן המנחה ולמעלה אינו רואה סימן ברכה. יש מפרשים,<br>מנחה גדולה ויש מפרשים, מנחה קטנה.</p>',
  '<p>There is a dispute whether the prohibition begins at <i>Mincha K’tana</i> (3.5 seasonal hours after midday) or already by <i>Mincha Gedolah</i> (½ hour after midday). The <i>Mishna Berurah</i> (<i>OC</i> 251:3) rules that <span lang="he" dir="rtl">הסומך על המקילין לא הפסיד</span>, and one may therefore be lenient.</p>',
  '<p>Two primary reasons are given for this <span lang="he" dir="rtl">הלכה</span>:</p>',
  '<p>-Working too late in the afternoon will compromise <span lang="he" dir="rtl">כבוד שבת</span>, since there is a less time to prepare (cooking, cleaning, etc.) before Shabbos (<i>Ohr Zaruah</i> brought in the <i>Darkei Moshe</i>).</p>',
  '<p>-Perhaps one will get so engrossed in the work that, due to <span lang="he" dir="rtl">טרדת המלאכה,</span> this may lead to <span lang="he" dir="rtl">חילול שבת</span>.</p>',
  '<p>Based on the above, the <span lang="he" dir="rtl">רמא</span> writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ודווקא כשעושה המלאכה דרך קבע</p>',
  '<p>The <span lang="he" dir="rtl">פוסקים</span> understand this to mean that the restriction primarily applies to major, time-consuming projects, since it is human nature to become deeply absorbed in such work. Examples include painting, plumbing repairs, laying flooring or carpet, and similar undertakings.</p>',
  '<p>Minor activities are generally permitted, such as sewing on a button, ironing, and sending letters or emails. These are considered brief tasks that do not typically lead to significant distraction or neglect of Shabbos preparations.</p>',
  '<p>There are several exceptions brought in <i>Shulchan Aruch</i> and the <i>Mishna Berurah</i>:</p>',
  '<p>-<i>Malachos</i> that are performed for a <span lang="he" dir="rtl">מצוה</span> needed for Shabbos; for example, putting <span lang="he" dir="rtl">ציצית</span> on a garment (MB 251:6)</p>',
  '<p>-Writing or editing <span lang="he" dir="rtl">חידושי תורה</span> (<i>OC</i> 251:2)</p>',
  '<p>-A craftsman who is not his own boss but, rather, is employed by a company (<i>MB</i> ibid. 3)</p>',
  '<p>-Activities that are obviously being performed for Shabbos, such as washing floors or taking a haircut, etc. (<i>OC</i> 251:2)</p>',
  '<p>-Food stores remaining open close to Shabbos to enable people who have a last minute need to purchase food for <span lang="he" dir="rtl">שבת</span></p>',
  '<p>-Those who find themselves in severe financial need and are working in order to buy food (even delicacies like meat and fish) for Shabbos, no different than <span lang="he" dir="rtl">חול המועד</span> (<i>MB</i> 251:5)</p>',
  '<p>Parkinson’s Law states that time expands based on the amount of time allotted for a task, meaning the more time we give ourselves, the longer it tends to take. This is something we all experience every week. No matter when Shabbos begins, many people still find themselves rushing as the clock approaches.</p>',
  '<p>There is also a common misconception that only one’s own home becomes chaotic on Friday afternoon, while everyone else’s children are already dressed for Shabbos by <span lang="he" dir="rtl">חצות</span>, calmly sitting and reciting <span lang="he" dir="rtl">שיר השירים</span>. Just to clarify: it is not only your house that is chaotic, your neighbors’ houses are as well! In fact, an occasional visit elsewhere can even improve one’s own <i>Shalom Bayis</i>!</p>',
  '<p>With proper planning and willpower, much of this pressure can be avoided.</p>',
  '<p>Beyond the <i>halachic</i> concern of avoiding work close to Shabbos, there is also a practical and emotional dimension. A Shabbos entered in a rushed, breathless state is very different from one entered with calm, serenity, and proper mental preparation.</p>',
  '<p>I have seen quoted in the name of Rav Yaakov Kamenetsky, <i>zt”l</i>:</p>',
  '<p>“B”H, we have successfully replanted <span lang="he" dir="rtl">שמירת שבת</span> on the American shores, but the Erev Shabbos has been lost.”</p>',
  '<p>Perhaps this year especially we can put in an extra effort to be ready for Shabbos on time and maybe even early due to the following idea!</p>',
  '<p>This year, we will not hear the sound of the shofar on the first day of Rosh Hashanah. It is not because the shofar is lacking in any way. Rather, it is simply because <span lang="he" dir="rtl">חז״ל</span> decreed that we may not blow the shofar when Rosh Hashanah falls on Shabbos (<i>Rosh Hashanah</i> 29b; Rambam, <i>Hilchos Shofar</i> 2:6).</p>',
  '<p>When Rav Dovid Goldberg, <span lang="he" dir="rtl">שליט״א</span>, the Rosh Yeshivah of Telshe, was recently in town, I had the <span lang="he" dir="rtl">זכות</span> to eat <span lang="he" dir="rtl">סעודת שלישית</span> with him, during which he shared a powerful <span lang="he" dir="rtl">מחשבה</span>.</p>',
  '<p>Rav Yaakov Ettlinger, author of the <span lang="he" dir="rtl">ערוך לנר</span>, shares with us in his <i>Minchas Ani</i> (<i>Parshas Haazinu</i>) the results of a fascinating historical study. He discovered that whenever <span lang="he" dir="rtl">ראש השנה</span> fell on Shabbos, the year that followed was either a terrible year or a fantastic year for <span lang="he" dir="rtl">כלל ישראל</span>. Either way, it was almost never an uneventful or forgettable year.</p>',
  '<p>Rav Ettlinger offers several dramatic examples to support this observation. The <span lang="he" dir="rtl">חורבן</span> of both <span lang="he" dir="rtl">בתי מקדש</span> took place in years when <span lang="he" dir="rtl">ראש השנה</span> fell on Shabbos, as did other major tragedies in the history of <span lang="he" dir="rtl">כלל ישראל</span>.</p>',
  '<p>On the other hand, the year in which we entered <span lang="he" dir="rtl">ארץ ישראל</span>, as well as the year in which we were commanded to build the <span lang="he" dir="rtl">משכן</span>, were also years when <span lang="he" dir="rtl">ראש השנה</span> fell on Shabbos.</p>',
  '<p>The <span lang="he" dir="rtl">ערוך לנר</span> explains this in a profound way:</p>',
  '<p>Shabbos is the bride of <span lang="he" dir="rtl">כלל ישראל</span> (<i>Bereishis Rabbah</i> 11:8). When Rosh Hashanah falls on <span lang="he" dir="rtl">שבת</span>, we do not blow the shofar because <span lang="he" dir="rtl">חז״ל</span> were concerned that someone might be <span lang="he" dir="rtl">מחלל</span> Shabbos in order to learn how to blow the shofar.</p>',
  '<p>Think about that for a moment. Because of the possibility that perhaps one <span lang="he" dir="rtl">איד</span> among millions might desecrate Shabbos, we forego the shofar, the powerful <span lang="he" dir="rtl">מצוה</span> that serves as one of our greatest tools for bringing <span lang="he" dir="rtl">זכות</span> and <span lang="he" dir="rtl">רחמים</span> upon <span lang="he" dir="rtl">כלל ישראל</span>.</p>',
  '<p>The <span lang="he" dir="rtl">ערוך לנר</span> explains that on such a year, Shabbos herself comes to the defense of <span lang="he" dir="rtl">כלל ישראל</span> and pleads our case before <span lang="he" dir="rtl">הקב״ה</span>. She can say, “Look how much <span lang="he" dir="rtl">כלל ישראל</span> cares about me. They are willing to give up their most powerful weapon for a successful Rosh Hashanah in order to protect the <span lang="he" dir="rtl">קדושה</span> of Shabbos.”</p>',
  '<p>Because of the special and mutually loving relationship between Shabbos and <span lang="he" dir="rtl">כלל ישראל</span>, Shabbos becomes our <span lang="he" dir="rtl">סניגור</span>. Hashem hears her plea and, <span lang="he" dir="rtl">כביכול</span>, forgives us because of her. That is why a shofar-less Rosh Hashanah can be the <span lang="he" dir="rtl">סימן</span> of an exceptionally blessed year.</p>',
  '<p>But there is another side to this.</p>',
  '<p>If Shabbos has been neglected, if she has been “injured” or treated without the <span lang="he" dir="rtl">כבוד</span> she deserves, then she cannot come before <span lang="he" dir="rtl">הקב״ה</span> as our advocate. And if there is no shofar to bring us that additional <span lang="he" dir="rtl">זכות</span>, the year can become a dangerous one indeed.</p>',
  '<p>When Rav Goldberg encountered this explanation in Elul 5783, he was deeply shaken. That year, Rosh Hashanah was once again scheduled to fall on Shabbos, just weeks before the tragic events of October 7th.</p>',
  '<p>He decided then and there that the entire <span lang="he" dir="rtl">ישיבה</span> needed to undertake something significant to be <span lang="he" dir="rtl">מחזק</span> in <span lang="he" dir="rtl">שמירת וכבוד שבת</span>.</p>',
  '<p>He sent out three directives:</p>',
  '<p>1. Nobody should daven <span lang="he" dir="rtl">ביחידות</span> for Mincha on Friday.</p>',
  '<p>2. The <span lang="he" dir="rtl">מכינה</span> should join the main <span lang="he" dir="rtl">בית מדרש</span> for <span lang="he" dir="rtl">ליל שבת</span> davening.</p>',
  '<p>3. Rav Goldberg himself would be in the <span lang="he" dir="rtl">בית מדרש</span> learning for an hour before Mincha, and anyone who wished would be welcome to join him.</p>',
  '<p>That very first week after these <span lang="he" dir="rtl">תקנות</span> were instituted, an incredible story occurred.</p>',
  '<p>A <span lang="he" dir="rtl">בחור</span> returned to the dormitory at approximately 1:00 a.m. Friday night after learning. As he entered, he smelled smoke. He went from room to room until he finally discovered a towel draped over a lamp that was engulfed in flames. The three roommates were all fast asleep.</p>',
  '<p>He immediately woke them, cleared the room, and helped avert what could have been a devastating tragedy.</p>',
  '<p>Rav Goldberg remarked, “the last thing that Telshe needs is another fire.”</p>',
  '<p>He concluded by saying that it was <span lang="he" dir="rtl">פשוט</span> to him that this <span lang="he" dir="rtl">הצלה</span> had taken place <span lang="he" dir="rtl">בזכות</span> the entire <span lang="he" dir="rtl">ישיבה</span> being <span lang="he" dir="rtl">מחזק</span> in <span lang="he" dir="rtl">שמירת שבת</span> and taking Shabbos on early. In fact until today the entire Yeshivah still davens together Friday night!!</p>',
  '<p>I am sharing this incredible story because once again, in 2026, the first day of Rosh Hashanah will fall on Shabbos.</p>',
  '<p>Let us take this message to heart. Let us do our part to strengthen ourselves in <span lang="he" dir="rtl">שמירת שבת</span> and <span lang="he" dir="rtl">כבוד שבת</span>, so that Shabbos can once again stand before <span lang="he" dir="rtl">הקב״ה</span> as our <span lang="he" dir="rtl">סניגור</span>.</p>',
  '<p>May we be <span lang="he" dir="rtl">זוכה</span> to have Shabbos plead our case, and may this shofar-less Rosh Hashanah usher in a year of <span lang="he" dir="rtl">ברכות</span> and <span lang="he" dir="rtl">ישועות</span> for all of <span lang="he" dir="rtl">כלל ישראל</span>.</p>'
].join("");

var SHEET_127_BODY = [
  '<p class="q">Q: What are the <span lang="he" dir="rtl">גדרים</span> and parameters of making a <span lang="he" dir="rtl">זכר לחורבן</span> when building a new home?</p>',
  '<p>A: Rav Yaakov Emden (<i>Siddur Beis Yaakov</i> 6:1) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">שאלמלא לא היה אלא עוון זה בידינו שאין מתאבלין על ירושלים כראוי,<br>די בזה להאריך גלותנו.</p>',
  '<p>Were this the only failing in our hands, that we do not properly mourn the destruction of <span lang="he" dir="rtl">ירושלים,</span> it alone would be sufficient to prolong our <span lang="he" dir="rtl">גלות</span>.</p>',
  '<p>The <i>Shulchan Aruch</i> (<i>OC</i> 560:1) rules:</p>',
  '<p class="he-quote" lang="he" dir="rtl">משחרב בית המקדש תקנו חכמים שהיו באותה הדור שאין בונים לעולם<br>בנין מסויד ומכוייר כבנין המלכים, אלא טח ביתו בטיט וסד בסיד ומשייר<br>בו אמה על אמה כנגד הפתח בלא סיד.</p>',
  '<p>Accordingly, one who builds a new home should leave an area measuring <span lang="he" dir="rtl">אמה על אמה</span> unfinished, directly opposite the main entrance, so that it is immediately noticeable upon entering the house. This serves as a constant reminder that, despite the beauty and comfort of one’s home, we continue to mourn the loss of the <span lang="he" dir="rtl">בית המקדש</span>.</p>',
  '<p>The unfinished wall says: we are settled, but not yet home.</p>',
  '<p>If placing the incomplete section directly opposite the entrance is impractical, it may be positioned above the doorway or on either side, as close to the entrance as possible.</p>',
  '<p>The simple reading of the <i>Shulchan Aruch</i> and <i>Mishnah Berurah</i> indicates that this requirement applies only to the wall opposite the main entrance. However, there is a minority opinion, including the Chazon Ish, who understood that every room of the house should contain an unfinished area, and this is the practice followed by many in <span lang="he" dir="rtl">בני ברק</span>.</p>',
  '<p>The size of an <span lang="he" dir="rtl">אמה</span> is subject to dispute and ranges from approximately 18 to 24 inches. In America, many follow the measurement of Rav Moshe Feinstein, <i>zt”l</i> (<i>Igros Moshe</i>) of approximately 21.5 inches.</p>',
  '<p>The Chofetz Chaim (<i>MB</i> 560:4), as does the <i>Kitzur Shulchan Aruch</i> (126:1), laments that many members of <span lang="he" dir="rtl">כלל ישראל</span> are unaware of this <i>halachah</i> of leaving an unfinished square as a <span lang="he" dir="rtl">זכר לחורבן,</span> and consequently it is not commonly observed. (See, however, the <i>Aruch HaShulchan</i>, who offers a defense of the prevalent lenient practice.)</p>',
  '<p>When I purchased my home, I discussed this issue with Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט”א</span>, who explained two reasons why, in many cases, there may be no obligation to scrape away part of an existing wall.</p>',
  '<p><b>1.</b> The obligation applies primarily to the one who constructs the home, not to someone who merely purchases an already completed house, particularly if it was originally built by a non-Jew, in which case it was never subject to this requirement (see <i>Mishnah Berurah</i> 560:4).</p>',
  '<p><b>2.</b> Modern American homes are generally built using wooden framing covered with drywall rather than traditional plaster. Cutting away a section of drywall would merely expose studs, insulation, pipes, or electrical wiring, which bears little resemblance to the <i>halachic</i> requirement described by <i>Chazal</i>. Likewise, simply leaving a square area unpainted does not technically fulfill the original enactment.</p>',
  '<p>Rav Heinemann added that if one undertakes a complete renovation, gutting the home and rebuilding the interior, the obligation would once again apply.</p>',
  '<p>Similarly, if a significant addition is built onto the front of the home, such as a new entrance room, and what was once an exterior brick wall becomes an interior drywall wall, an area measuring <span lang="he" dir="rtl">אמה על אמה</span> should be left unfinished, allowing the brick behind it to remain visible.</p>',
  '<p>That said, several Rabbanim with whom I discussed this topic recommended observing this <i>halachah</i> in all circumstances whenever possible. Even if one cannot fulfill the <span lang="he" dir="rtl">תקנה</span> in its original form, they suggested designating an <span lang="he" dir="rtl">אמה על אמה</span> by painting it a contrasting color or otherwise marking it, if only for the tremendous <i>hashkafic</i> value of maintaining a constant reminder that we remain in <span lang="he" dir="rtl">גלות</span> without a <span lang="he" dir="rtl">בית המקדש</span>.</p>',
  '<p>To further reinforce the sense of mourning over the pain and suffering our nation has endured as a result of the <span lang="he" dir="rtl">חורבן</span>, my father-in-law, Rabbi Mendlowitz, affixed to the <span lang="he" dir="rtl">אמה</span> on the wall of his home a stone that he had personally collected during a recent visit to Auschwitz, together with a small piece of wood from the railroad tracks leading into the camp. These poignant reminders serve as a powerful testament to the devastation our people have endured throughout the generations.</p>',
  '<p>The <i>Kaf HaChaim</i> (560:11), quoting Rav Chaim Palagi, records the following tradition:</p>',
  '<p class="he-quote" lang="he" dir="rtl">שבדוק אצלו שכל בית שיש בו אמה על אמה כשיעור כנגד הפתח<br>כדינו… אותו הבנין נכון עד העולם וכן כל הדרים עליו.</p>',
  '<p>He writes that it is an established tradition that a home in which the <span lang="he" dir="rtl">אמה על אמה</span> is left opposite the entrance in accordance with <i>halachah</i> will endure, and so too will those who dwell within it.</p>',
  '<p>In a similar vein, the <i>Chayei Adam</i> (137:1) writes that one who leaves an area of the wall unfinished as prescribed is promised that his house will stand forever and no harm will befall it.</p>',
  '<p class="q">Q: If the <span lang="he" dir="rtl">שם השם</span> appears on a computer screen, may one turn off the device or close the page?</p>',
  '<p>A: When Rabbi Moshe Heinemann, <i>shlit”a</i>, was asked this question over forty years ago, as computers were becoming more commonplace, he first contacted Artscroll to inquire what they relied upon in publishing their <span lang="he" dir="rtl">סידורים</span>. Artscroll is careful to print the <span lang="he" dir="rtl">שם הוי״ה</span> in full, whereas many other publishers substitute two <span lang="he" dir="rtl">יודין (יי)</span> in place of the actual Name. This substitution is not included among the seven or eight primary names of Hashem <span lang="he" dir="rtl">שאינם נמחקים</span> brought in <i>YD</i> 276:9, and is no different than writing <span lang="he" dir="rtl">ה׳</span>, which merely serves as a <span lang="he" dir="rtl">סימן</span> for the Name of the <span lang="he" dir="rtl">רבש״ע</span>.</p>',
  '<p>Artscroll responded that they had previously asked a <span lang="he" dir="rtl">שאלה</span> and received a <span lang="he" dir="rtl">היתר</span> to erase the printed Name when necessary.</p>',
  '<p>Rav Heinemann explained, based on a teaching of Rav Shlomo Zalman Auerbach, <i>zt”l</i>, that if one were to write the letters of the <span lang="he" dir="rtl">שם השם</span> backwards, we all understand that, aside from letters such as <i>zayin</i> - <span lang="he" dir="rtl">ז</span> and <i>nun sofit</i> - <span lang="he" dir="rtl">ן</span>, which are <span lang="he" dir="rtl">כשר</span> when reversed, such letters would not constitute valid <span lang="he" dir="rtl">אותיות</span>. If one would subsequently then place a mirror in front of those backwards letters so that they now appeared correctly, would he be required to hold the mirror in place forever in order to preserve the Name? Certainly not, because what is being viewed is merely an image and not actual <span lang="he" dir="rtl">כתב</span>, which requires ink.</p>',
  '<p>Similarly, the display on a computer screen is essentially a projection of light that merely appears in the form of the <span lang="he" dir="rtl">שם השם</span>. Since it is not considered <span lang="he" dir="rtl">כתב</span> written in a <i>halachically</i> significant manner, turning off the screen or closing the page is not regarded as erasing the Name (see <i>Teshuvos V’Hanhagos</i> 3:326).</p>',
  '<p>When R’ Noam Koenigsberg came to visit us in Cincinnati approximately ten years ago, he shared at an <i>Oneg</i> in my house the following powerful <span lang="he" dir="rtl">מחשבה</span>:</p>',
  '<p>There was a <i>melamed</i> teaching his young <span lang="he" dir="rtl">תלמידים</span> how to read a <span lang="he" dir="rtl">פסוק</span>. When they came to the <span lang="he" dir="rtl">שם השם</span> written as two <i>yuds</i> (<span lang="he" dir="rtl">יי</span>) he explained that although it appears as two <span lang="he" dir="rtl">יודין</span>, it represents the Name of Hashem and should be read accordingly.</p>',
  '<p>A little while later, one of the boys was reading the <span lang="he" dir="rtl">פסוק</span> on his own. When he reached the end of the verse, he pronounced the <span lang="he" dir="rtl">שם השם</span>.</p>',
  '<p>The melamed stopped him. “What are you doing?”</p>',
  '<p>The child innocently replied, “Rebbe, I see two little dots here also!”</p>',
  '<p>The rebbe smiled and said, “Listen carefully. When you see two <span lang="he" dir="rtl">יודין</span> side by side, representing two <span lang="he" dir="rtl">אידין</span>, two Jews, standing together in harmony, that is <span lang="he" dir="rtl">קדושה</span>. That is where the <span lang="he" dir="rtl">שכינה</span> rests. That is the Name of Hashem.</p>',
  '<p>“But when you see two dots, one above the other, with one looking down on the other in a haughty, condescending way, that is a <span lang="he" dir="rtl">סוף פסוק</span>. That’s the end. There’s nothing holy about that.”</p>',
  '<p>How much <span lang="he" dir="rtl">קדושה</span> is created when Jews stand side by side, and how much is lost when one stands above another.</p>'
].join("");

var SHEET_126_BODY = [
  '<p class="q">Q: Can one do laundry from <span lang="he" dir="rtl">ר״ח אב</span> until after <span lang="he" dir="rtl">ט׳ באב</span> if he does not plan on wearing the freshly laundered clothing until after the fast?</p>',
  '<p>A: The <i>Shulchan Aruch</i> (<i>OC</i> 551:3) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">שבוע שחל בו תשעה באב, אסורים לספר ולכבס וכו׳</p>',
  '<p>The <span lang="he" dir="rtl">פוסקים</span> explain (<span lang="he" dir="rtl">מגן אברהם,</span> cited by <span lang="he" dir="rtl">משנה ברורה ס״ק כ״א</span>) that the reason for this prohibition is:</p>',
  '<p class="he-quote" lang="he" dir="rtl">משום שנראה כמסיח דעת מן האבילות</p>',
  '<p>Accordingly, an adult’s clothing may not be laundered during the Nine Days, even if it is not intended to be worn until after <span lang="he" dir="rtl">תשעה באב</span>. <i>Chazal</i> viewed laundering as an activity that is inconsistent with the spirit of mourning for the <span lang="he" dir="rtl">חורבן בית המקדש</span>.</p>',
  '<p>This was especially evident in earlier generations, when laundering was a lengthy, labor-intensive process performed publicly at the river and often occupied an entire day. As such, the prohibition against laundering stands as an independent <span lang="he" dir="rtl">הלכה</span>, not to be confused with the custom of refraining from wearing freshly laundered clothing during these days.</p>',
  '<p>This prohibition includes dry cleaning and ironing as well (<i>Igros Moshe</i> 3:79).</p>',
  '<p>Therefore, one should prepare enough clean clothing before Rosh Chodesh to last throughout the Nine Days.</p>',
  '<p>The prohibition against laundering also includes giving clothing to an <span lang="he" dir="rtl">אינו יהודי</span> to wash during the Nine Days, even if the garments will not be worn until after Tishah B’Av (<i>Mishna Brurah</i> 551:33). Accordingly, those who employ non-Jewish household help should instruct them not to do the family’s laundry during the Nine Days.</p>',
  '<p>There are, however, a number of exceptions mentioned by the <span lang="he" dir="rtl">פוסקים</span>:</p>',
  '<p>• One may send clothing to a non-Jewish laundry before Rosh Chodesh, even though the laundering will take place during the Nine Days (<i>Ramah OC</i> 551:3).</p>',
  '<p>• One may begin a load of laundry before <span lang="he" dir="rtl">שקיעה</span> on <span lang="he" dir="rtl">ערב ראש חודש</span>, even if the cycle finishes after nightfall (Rav Shmuel Kamenetsky, <i>shlit”a</i>, <i>Kovetz Halachos</i>, <i>Bein HaMetzarim</i> p. 145).</p>',
  '<p>• Clothing may be picked up from the dry cleaner or laundromat during the Nine Days, as there is no concern of <span lang="he" dir="rtl">מראית עין</span> (<i>Kovetz Halachos</i>, ibid p.147).</p>',
  '<p>• Though one should try to anticipate any situation that can arise during this time period, for <i>mitzvah</i> purposes it is permitted to launder (<i>Ramah OC</i> 551:3) Examples may include a woman who does not have clean <span lang="he" dir="rtl">לבנים</span> for her <span lang="he" dir="rtl">שבעה נקיים</span> or a caterer that is out of tablecloths for the many <span lang="he" dir="rtl">סעודות מצוה</span> that he has scheduled (see <i>Shevet Halevi</i> 10:83).</p>',
  '<p>• Spot-cleaning a stain with water is permitted and is not included in the <span lang="he" dir="rtl">איסור כיבוס</span> (<i>Kovetz Halachos</i>, p. 151) as well as a stain that will remain permanently if not removed quickly.</p>',
  '<p>• If someone doesn’t have clean clothes to wear for <span lang="he" dir="rtl">שבת חזון</span>, one can do whatever is necessary on Thursday or Friday (<i>MB</i> 551:32).</p>',
  '<p>• One who owns only a single change of clothing, or whose garments have all become soiled, leaving him with nothing clean to wear, may wash the minimum amount of clothing necessary for the remainder of the Nine Days. This leniency is recorded by the <i>Mishna Brurah</i> (551:29).</p>',
  '<p>In such a case, it is preferable to wash the necessary garments rather than purchase new ones, since wearing <span lang="he" dir="rtl">בגדים חדשים</span> brings <span lang="he" dir="rtl">שמחה יתירה</span>. [See <i>Halichos Shlomo</i> (14:18) and <i>Kovetz Halachos</i> (p.156), who distinguish between different types of clothing with regard to this issue.]</p>',
  '<p class="q">Q: Does anything change this year since <span lang="he" dir="rtl">תשעה באב</span> falls out on Thursday?</p>',
  '<p>A: We are taught (<i>OC</i> 558:1) that the Romans set the <span lang="he" dir="rtl">בית המקדש</span> on fire on the ninth and it continued burning until the tenth of Av.</p>',
  '<p>It is therefore customary to abstain from eating meat/wine and refrain from most of the activities that were forbidden during the nine days until midday on <span lang="he" dir="rtl">י׳ באב</span>.</p>',
  '<p>However, when Tisha B’Av falls out on a Thursday, the <i>Mishna Brurah</i> writes (558:3)</p>',
  '<p class="he-quote" lang="he" dir="rtl">וכשחל תשעה באב ביום חמישי שאז יום העשירי הוא ערב שבת מותר בכל זה<br>לכבוד שבת ע״כ</p>',
  '<p>Several of the restrictions of the nine days that normally remain in effect (such as laundering clothes, taking a haircut, and showering) are lifted earlier.</p>',
  '<p>There seems to be serious discussion amongst the <span lang="he" dir="rtl">אחרונים</span> how to understand these words of the Magen Avraham quoted in the <i>Mishna Brurah</i> above. The <i>Sharei Teshuvah</i> (558:2), <i>Kitzur Shulchan Aruch</i> (124:20), and <i>Aruch Hashulchan</i> (558:2) are of the opinion that one should wait until Friday morning before starting laundry. However, it seems like many <span lang="he" dir="rtl">פוסקי זמנינו</span> (<i>Emes L’Yakov OC</i> 558 pg. 228, <i>SS”K</i> 42:5, <i>Chut Shani</i> vol. 2 p. 328, <i>Shevet Haleivi</i>; see <i>Kovetz Halachos</i> pg. 292) allow one to begin doing laundry right after the fast, and one can rely on those <span lang="he" dir="rtl">שיטות</span>.</p>',
  '<p>The rationale for tending to laundry immediately, explains Rav Nissim Karelitz, <i>zt”l</i> (<i>Chut Shani</i> ibid.), is rooted in an enactment of <span lang="he" dir="rtl">עזרא הסופר</span>. He instituted that Thursday be designated as the day for laundering clothes, ensuring that Friday would remain free for the many other preparations necessary in honor of Shabbos. By taking care of the laundry in advance, one could devote <span lang="he" dir="rtl">ערב שבת</span> entirely to the needs of Shabbos without distraction.</p>',
  '<p>Rav Moshe Feinstein (<i>Kol HaTorah</i> vol 4 p. 8) and others are fine with one washing all clothing, not just what is needed for <span lang="he" dir="rtl">שבת</span>.</p>',
  '<p>In regarding to haircuts/hot showers, it is best to wait until Friday morning since the closer to Shabbos, the more clear that it’s being done <span lang="he" dir="rtl">לכבוד שבת</span>. If it proves to be difficult or impractical, then it can be done already Thursday night since it is ultimately being done to honor Shabbos.</p>',
  '<p>Obviously, eating meat, drinking wine, playing music, wearing freshly laundered clothes, and reciting <span lang="he" dir="rtl">ברכת שהחינו</span> are not permitted until <i>chatzos</i> on Friday.</p>',
  '<p>The general <span lang="he" dir="rtl">השקפה</span> and objective during these days is to focus less on ourselves and our personal comforts and more on the fact that we no longer have the <span lang="he" dir="rtl">בית המקדש</span> and what we can do to have it rebuilt again.</p>'
].join("");

var SHEET_125_BODY = [
  '<p class="q">Q: Is there an issue of <span lang="he" dir="rtl">מוקצה</span> with moving or taking out garbage on <span lang="he" dir="rtl">שבת</span>?</p>',
  '<p>A: “If closing the lid requires leaning on it with both hands, it’s probably time.”</p>',
  '<p>“I always wondered if the complex intricacies of whether garbage is allowed to be moved on Shabbos is the reason why people hesitate and leave it overflowing.”</p>',
  '<p>To begin with, it is not so <span lang="he" dir="rtl">פשוט</span> that what we call “garbage” today has the same <i>halachic</i> status as the garbage discussed by <span lang="he" dir="rtl">חז”ל</span>, which is automatically considered <span lang="he" dir="rtl">מוקצה</span>. Obviously, a bag containing only egg shells, nut shells, dirty diapers, or similar items is classified as <span lang="he" dir="rtl">מוקצה מחמת גופו</span>, since these items serve no functional purpose. Food that is <span lang="he" dir="rtl">ראוי לאכילת בהמה</span> / fit for animal consumption (such as meal leftovers and perhaps even certain peels) is generally not <span lang="he" dir="rtl">מוקצה</span>, whether it was discarded before or during <span lang="he" dir="rtl">שבת</span>.</p>',
  '<p>Likewise, usable items that were simply deemed unnecessary and discarded on <span lang="he" dir="rtl">שבת,</span> such as plastic plates, plastic cutlery, or empty soda bottles, do not become <span lang="he" dir="rtl">מוקצה</span> merely because they were thrown away. In fact, one may even retrieve them from the garbage and reuse them. (<span lang="he" dir="rtl">ר’ שלמה זלמן אויערבאך זצ”ל, מובא בספר מאור השבת ח”א מכתב ט”ז:א</span>)</p>',
  '<p>There is, however, a significant <span lang="he" dir="rtl">מחלוקת</span> among <span lang="he" dir="rtl">פוסקי זמנינו</span> regarding reusable disposable items that were thrown into the garbage before <span lang="he" dir="rtl">שבת</span>. Some maintain that since plastic (as opposed to paper) plates and cups can technically be washed and reused, they do not lose their status as usable utensils and are therefore not <i>muktza</i>. (<span lang="he" dir="rtl">הרב ח”פ שיינברג זצ”ל בסוף שלמי יהודה סי’ ז’, דולה ומשקה עמ’ קס”ב בשם הרב חיים קנייבסקי זצ”ל, ארחות שבת פי”ט הע’ רי”א</span>)</p>',
  '<p>Others disagree, arguing that since the overwhelming majority of people, even those of limited means, would never retrieve and reuse disposable dishes once they have been placed in the garbage, they assume the status of <span lang="he" dir="rtl">מוקצה</span>. We therefore apply the principle of <span lang="he" dir="rtl">בטלה דעתו אצל כל אדם</span>, whereby an individual’s atypical practice is disregarded in favor of common societal norms. (<span lang="he" dir="rtl">שש”כ פ”כ דפו”ח סוף סע’ מ”ב; פכ”ב דפו”ח סע’ נ”ג; ועי’ מ”ב סי’ ש”ז ס”ק נ”א</span>)</p>',
  '<p>“The humble plastic plate has generated more contemporary / <span lang="he" dir="rtl">שו”ת</span> <i>shaylos</i> than its inventor ever imagined.”</p>',
  '<p>Regardless of this debate, moving <span lang="he" dir="rtl">מוקצה</span> with any part of the body other than one’s hands, such as with one’s foot, knee, elbow, shoulder, or breath, is classified as <span lang="he" dir="rtl">טלטול בגופו</span>. Since this constitutes <span lang="he" dir="rtl">כלאחר יד</span>, an abnormal manner of moving an object, <span lang="he" dir="rtl">חז”ל</span> did not prohibit it. (<span lang="he" dir="rtl">או”ח שי”א:ח; מ”ב ש”ח:י”ג.</span> See the comments at the end of <span lang="he" dir="rtl">שש”כ,</span> where <span lang="he" dir="rtl">ר’ שלמה זלמן אויערבאך זצ״ל</span> notes that most <span lang="he" dir="rtl">פוסקים</span> do not follow the <span lang="he" dir="rtl">חזון איש,</span> who limits this leniency to cases where one does not touch the <span lang="he" dir="rtl">מוקצה</span> item at all.)</p>',
  '<p>If the garbage emits an offensive odor, is repulsive, or is aesthetically disturbing, it is considered a <span lang="he" dir="rtl">גרף של רעי</span>, which literally means <b>“</b>a chamber pot of excrement.” In such a case, it may be removed in the normal manner on <span lang="he" dir="rtl">שבת</span> out of concern for <span lang="he" dir="rtl">כבוד הבריות</span> / human dignity. Once it has been picked up <span lang="he" dir="rtl">בהיתר</span>, it may be carried all the way to the outdoor garbage bin and need not be set down at the earliest opportunity. (<span lang="he" dir="rtl">או”ח ש”ח:ל”ד</span>)</p>',
  '<p>In case you are wondering why there isn’t so much discussion in the <span lang="he" dir="rtl">ראשונים</span> and even <span lang="he" dir="rtl">אחרונים</span> on this topic of disposables and contemporary garbage is because it’s a new phenomenon.</p>',
  '<p>I remember my grandmother telling me that when she was growing up in Germany during the early twentieth century, almost nothing was ever thrown away. When her one <span lang="he" dir="rtl">שבת</span> outfit was no longer presentable, it became her weekday skirt. Years later, it was cut up and sewn into a shopping bag.</p>',
  '<p>Even eggshells were put to good use. They were crushed and soaked in water so their nutrients could enrich the plants. Rather than tearing open an envelope and rendering it useless, it was carefully held over a pot of boiling water until the adhesive softened, allowing it to be opened neatly and reused. In short, they always found another use for everything.</p>',
  '<p>In fact, her small town of Hessdorf had garbage collection only once a year. When that day arrived, people would rack their brains trying to figure out whether they had anything at all to contribute to the annual pickup. There were no disposable products and very little packaging. Food scraps and peels were fed to animals or used as fertilizer. Clothing was never discarded; it was repaired, resized, and repurposed. Newspapers were cut into squares to serve as toilet paper, and scraps of paper were saved for kindling a fire. They lived simply, with virtually no extras to throw away.</p>',
  '<p>How times have changed.</p>',
  '<p>The average family today uses disposable dishes for nearly every weekday meal, and many of the products manufactured today are intentionally built not to last.</p>',
  '<p>One of my Rabbeim once entered an eyeglasses store and remarked that he wanted another pair of glasses frames similar to the ones he was wearing. The optometrist smiled and replied, “There’s no way I could stay in business selling frames like those. They last thirty years! I need my customers coming back every six months, or at least every year.”</p>',
  '<p>I will never forget a <i>Chumash shiur</i> in which Rav Dovid Soloveichik, <i>zt”l</i>, was bemoaning the level of luxury that has become commonplace in our generation.</p>',
  '<p>“In my day, when a <i>bochur</i> became Bar Mitzvah, he received his <i>kashket</i> (black cap), and later a hat, which lasted him a lifetime. Today, the <i>bochurim</i> are buying a new hat every fifteen or twenty years!”</p>',
  '<p>Today, many appliances are manufactured with inexpensive plastic internal components that are not designed for longevity since consumers often replace perfectly functional items every few years simply to enjoy the latest technology and gadgets. As a result, it is not uncommon to see a perfect and fully operational appliance sitting at the curb, discarded for no reason other than the release of a newer model.</p>',
  '<p>“Modern engineering: make it lighter, cheaper… and replaceable.”</p>',
  '<p>At the very least, this helps us understand why the United States is facing a growing, highly regionalized landfill-capacity crisis.</p>',
  '<p>Additionally, the current reality potentially changes the <i>halacha</i> (<i>OC</i> 79:87), which forbids davening when facing a garbage can. Since back in the day the cans held spoiled refuse, while today the garbage is typically placed in garbage bags and then disposed of, and is mostly not made up of “non-<i>halachic</i> garbage.” Obviously, if the garbage does have a foul odor, one would need to distance oneself four <i>amos</i> away from the spot where the smell is no longer discernible. (<span lang="he" dir="rtl">אשי ישראל מ״ג:לו</span>)</p>',
  '<p>Lastly, it also gives us a greater appreciation of Haman’s daughter’s tragic blunder. Mistaking her father for Mordechai, she emptied the contents of what was essentially a “garbage can”, more accurately, a chamber pot, right onto his head!</p>',
  '<p>Whether or not a garbage can becomes a <span lang="he" dir="rtl">בסיס לדבר האסור</span> and what is the preferred way to tie up a garbage bag on Shabbos, are relevant questions that will need to wait for another time.</p>'
].join("");

var SHEET_124_BODY = [
  '<p class="q">Q: If, by mistake, a member of the household or a guest washes <span lang="he" dir="rtl">מים אחרונים</span> thinking that he must leave, and then realizes that he can stay longer, or if he thought the <span lang="he" dir="rtl">סעודה</span> was over and then another course is served, what should he do?</p>',
  '<p>A: Washing <span lang="he" dir="rtl">מים אחרונים</span> before <span lang="he" dir="rtl">ברכת המזון</span> signifies that the eating portion of the meal has concluded. As a result, the original <span lang="he" dir="rtl">ברכת המוציא</span> no longer covers any additional food eaten afterward.</p>',
  '<p>Therefore, in a situation that “one reached for the bentcher and someone handed him another serving instead” or “his <span lang="he" dir="rtl">היסח הדעת</span> lasted exactly as long as it took to smell the dessert,” ideally one should refrain from eating any of the newly served food, recite <span lang="he" dir="rtl">ברכת המזון</span> immediately, and only afterward eat the additional course (Bach and Magen Avraham, quoted in <i>MB</i> 179:2).</p>',
  '<p>However, if declining the food would be difficult, for example, in order to preserve <span lang="he" dir="rtl">שלום בית</span> or avoid offending the host, the <span lang="he" dir="rtl">פוסקים</span> write (see <i>MB</i> 179:2, 10; <i>Chayei Adam</i> 59:8) that one may eat what is being served. Before doing so, however, he must recite the appropriate <span lang="he" dir="rtl">ברכה ראשונה,</span> since the original <span lang="he" dir="rtl">המוציא,</span> as well as any other <span lang="he" dir="rtl">ברכות</span> recited during the meal, no longer apply to food eaten after washing <i>mayim achronim</i>.</p>',
  '<p>[Regarding foods that are not normally part of the meal and therefore require their own <span lang="he" dir="rtl">ברכה,</span> see <i>Sha’ar HaTzion</i> (174:32), who writes that an independent <span lang="he" dir="rtl">ברכה אחרונה,</span> such as <span lang="he" dir="rtl">בורא נפשות,</span> may also be required aside from <span lang="he" dir="rtl">ברכת המזון</span>].</p>',
  '<p>The <i>Mishna Brurah</i> (<i>OC</i> 179:12-13) adds that these <span lang="he" dir="rtl">הלכות</span> also apply to someone who did not wash <i>mayim achronim</i>, but had already picked up his cup of wine in preparation for <i>Birkas HaMazon</i> and then decided to continue eating.</p>',
  '<p>Whether saying the words <span lang="he" dir="rtl">״הב לן ונברך״</span> or more commonly used nowadays <span lang="he" dir="rtl">״רבותי נברך״</span> constitutes a <span lang="he" dir="rtl">היסח הדעת</span> is the subject of a significant <span lang="he" dir="rtl">מחלוקת</span> in <i>Shulchan Aruch</i> (<i>OC</i> 179:1). Therefore, it is best not to continue eating afterward. Nevertheless, it appears that if one does continue eating, new <span lang="he" dir="rtl">ברכות</span> would generally not be made (<i>MB</i> 179:9).</p>',
  '<p>The consensus of the <span lang="he" dir="rtl">פוסקים</span> seems to be that singing <span lang="he" dir="rtl">שיר המעלות</span> or reciting <span lang="he" dir="rtl">על נהרות בבל</span> does not create this issue. Since the Gemara (<span lang="he" dir="rtl">ברכות מב</span>) discusses only <span lang="he" dir="rtl">מים אחרונים</span> and <span lang="he" dir="rtl">הב לן ונברך,</span> and it is not uncommon for people to still take a drink or a small bite after reciting these chapters; they are not considered a definitive conclusion to the meal (<span lang="he" dir="rtl">שו”ת בצל החכמה ח”ו סי’ ס”ח; וכן דעת הגרי”י פישר בזימון כהלכתו פ”ז הערה י”א</span>).</p>',
  '<p class="q">Q: If a <span lang="he" dir="rtl">כלי</span> was mistakenly used several times without immersion does it still need <span lang="he" dir="rtl">טבילה</span> and what is the status of the food that it was used for in the meantime?</p>',
  '<p>A: “Every kitchen has that one utensil everyone assumes someone else <i>toveled</i>!”</p>',
  '<p>The Rama <i>YD</i> (120:16) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ואם עבר והשתמש בכלי בלא טבילה, לא נאסר מה שנשתמש בו ויטבלנו עוד</p>',
  '<p>The obligation of <span lang="he" dir="rtl">טבילת כלים</span> remains regardless of how many times the utensil has been used, even if many years have passed since it was purchased. Therefore, <span lang="he" dir="rtl">בעלי תשובה,</span> or a newly observant family, must be <span lang="he" dir="rtl">טובל</span> all of their previously owned utensils.</p>',
  '<p>Food that was inadvertently cooked or served in a non-<i>toveled kli</i> is still considered <span lang="he" dir="rtl">כשר.</span> In fact, it appears that even if this pot or bowl was used intentionally, with the owner’s full knowledge that it was not immersed, the food may still be eaten (<i>Igros Moshe YD</i> 2:41).</p>',
  '<p>However, Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט”א,</span> explains that as soon as one realizes the utensil was not toveled, the food should be removed immediately. One should not continue cooking in the utensil nor wait until the food is finished. Rather, the food should be transferred to another vessel as soon as possible (see <i>Sefer Tevilas Keilim</i> 4:9).</p>',
  '<p>If one is invited to eat at a friend’s house and it is known that the <i>keilim</i> have not been <i>toveled</i>, a <span lang="he" dir="rtl">מורה הוראה</span> should be consulted. If the host is <span lang="he" dir="rtl">שומר תורה ומצות,</span> one may assume that he fully complies with <i>halacha</i>.</p>',
  '<p>I once heard Rabbi Mordichai Kuber, senior Rabbinic Coordinator for the OU, make the following emphatic remark during a kashrus course regarding a hotel that was popular among American tourists:</p>',
  '<p>“The kashrus standards there leave much to be desired. Truthfully, I wouldn’t even take a sip of water; it’s a Jewish-owned establishment, and there’s a good chance the glasses were never <i>toveled</i>!”</p>',
  '<p>If this situation arises on <span lang="he" dir="rtl">שבת</span> when <span lang="he" dir="rtl">טבילת כלים</span> is not allowed / recommended, the <i>Shulchan Aruch</i> (<i>OC</i> 323:7) writes that the best option for one who needs to use that utensil on Shabbos is that the person should give it away as a gift to a <span lang="he" dir="rtl">אינו יהודי</span> and then borrow it back. Although ordinarily one is not permitted to give gifts on Shabbos, when there is a need such as in this case, this may be done. After Shabbos, one must still <span lang="he" dir="rtl">טובל</span> the utensil, but without a <i>bracha</i> (<i>Mishna Berura</i> 323:35). However, if the non-Jew gives the utensil back as a <span lang="he" dir="rtl">מתנה</span> to the Jew, the <span lang="he" dir="rtl">כלי</span> should be <i>toveled</i> with a <span lang="he" dir="rtl">ברכה</span> (<i>Shemiras Shabbos K’hilchaso</i> 29 note 74).</p>',
  '<p>When the pots or tableware also need to be made kosher through <i>hag’alah</i> (submersion in boiling water) or <i>libun</i> (direct heat), <i>Shulchan Aruch</i> (<i>YD</i> 121:2) writes that the kashering should be done first and then followed by the <i>tevila</i>. / <span lang="he" dir="rtl">בדיעבד</span> ex post facto, if the immersion was performed first, the <span lang="he" dir="rtl">טבילה</span> does not need to be repeated after the kashering since the <i>tevila</i> is not to remove</p>'
].join("");

var SHEET_123_BODY = [
  '<p class="q">Q: How should one go about cutting a birthday cake on Shabbos that has words written on it?</p>',
  '<p>A: “I wasn’t trying to ruin the message – I was just hungry.”</p>',
  '<p>One of the 39 <span lang="he" dir="rtl">אבות מלאכות</span> which are forbidden on Shabbos is / <span lang="he" dir="rtl">מוחק</span> erasing. In general, only erasing that is performed for a constructive purpose is forbidden <span lang="he" dir="rtl">מדאורייתא.</span> However, even erasing in a destructive manner is not allowed by the <span lang="he" dir="rtl">חכמים</span>.</p>',
  '<p>The Rama (<i>OC</i> 340:3) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">אסור לשבור עוגה שכתב עליה כמין אותיות, אף על פי שאינו מכוין רק לאכילה,<br>דהוי מוחק עכ״ל</p>',
  '<p>Destroying a letter or picture even for non-constructive reasons is forbidden by the <span lang="he" dir="rtl">גזירת חז״ל.</span> It is therefore forbidden to cut a cake in a way that distorts the letters or ruins the meaningful shape. Thus, if a cake that has the words “Mazel Tov” written on it, it would be <span lang="he" dir="rtl">אסור</span> to peel off or cut through the letters on the cake. Similarly, one may not destroy decorative flowers or designs made from frosting when doing so would erase their recognizable form.</p>',
  '<p>This raises a practical question: How can one enjoy a birthday cake with “Happy Birthday” written across the top on Shabbos? In other words, how is it possible to “have their cake and eat it too”?</p>',
  '<p>The <i>Poskim</i> discuss several possible solutions:</p>',
  '<p>-If the words or shapes are baked into the actual cookie or cake, whether they are engraved or protrude on top, they are not considered <span lang="he" dir="rtl">כתיבה,</span> and therefore not an issue of <span lang="he" dir="rtl">מוחק</span> (Rav Shmuel Kamenetzky, <i>shlit”a</i>, <i>Kovetz Halachos</i> pg 380, in the name of the Magen Avraham 340:6).</p>',
  '<p>-Before Shabbos, one may smear the frosting letters until they are no longer legible. The cake may then be cut normally on Shabbos.</p>',
  '<p>-Based on the Gemara (<i>Shabbos</i> 104b) and <i>Mishna Brurah</i> (340:22:6) many <i>Poskim</i> (Rav Shmuel Kamenetzky ibid. pg. 378 and Rav S Z Auerbach, <i>zt”l</i>, <i>SSK</i> 9:51) permit cutting between the letters and then eating the pieces containing a letter.</p>',
  '<p>-Some suggest lifting off the letters together with a small amount of cake or frosting beneath them. Since the letters remain intact, no issue of <i>mochek</i> arises (<span lang="he" dir="rtl">שבת בשבתו סימן ש”מ סעיף ג</span>).</p>',
  '<p>-Rav Shlomo Zalman Auerbach (<i>SSK</i> 9:51) permits cutting the cake before Shabbos, leaving the pieces in place. On Shabbos, one may simply separate the pre-cut slices (see <i>Kovetz Halachos</i> ibid. 10:10, who feels one should be <i>machmir</i> and not rely on this).</p>',
  '<p><b>-</b>Although not always practical (especially when others are watching), one may bite directly into a complete letter or design, thereby destroying it in the course of eating. Rav Shmuel Kamenetsky permits this approach, based on the fact that it is <span lang="he" dir="rtl">דרך אכילה</span> and, together with the reasoning of the <span lang="he" dir="rtl">דגול מרבבה,</span> involves several mitigating factors: it is a <span lang="he" dir="rtl">פסיק רישא</span> on a rabbinic prohibition, <span lang="he" dir="rtl">אינו מתכון,</span> is performed <span lang="he" dir="rtl">כלאחר יד,</span> and is <span lang="he" dir="rtl">דרך קילקול</span> / purely destructive in nature (<span lang="he" dir="rtl">משנה ברורה סימן ש”מ ס”ק י”ז; דגול מרבבה שם; קובץ הלכות ח”ב עמ’ שע”ח</span>).</p>',
  '<p>“On Shabbos, the biggest challenge of a birthday cake isn’t the calories – it’s the letters.”</p>',
  '<p class="q">Q: May one cut <span lang="he" dir="rtl">חלה,</span> a piece of cake, or fruit into the form of a letter or object?</p>',
  '<p>A: The prohibition of <span lang="he" dir="rtl">כותב</span> on Shabbos is not limited to just <span lang="he" dir="rtl">אותיות</span> / letters; rather, writing can be done through drawing a picture as well. Pictures are also a means of communication, as a picture is worth thousand words, so to draw a picture is also considered a form of writing and included in the <span lang="he" dir="rtl">איסור</span> of <span lang="he" dir="rtl">כותב</span> (Rambam, <i>Shabbos</i>, 11:17).</p>',
  '<p>Based on this principle, using specialized fruit-carving tools or decorative molds to create shapes or designs on Shabbos is prohibited as a form of writing (see <i>Kitzur Shulchan Aruch</i> 80:25 and <i>Shemiras Shabbos Kehilchasah</i> 11:12).</p>',
  '<p>Even shaping food by hand, for example, using a scoop to form balls from melon, ice cream, or egg salad, would be <span lang="he" dir="rtl">אסור</span> if one’s intention is to create a recognizable object, symbol, or letter.</p>',
  '<p>However, if one’s <span lang="he" dir="rtl">כוונה</span> is merely to divide the food into equal portions, which is generally the case, Rav Shmuel Kamenetzky (<i>Kovetz Halachos</i>, pg. 382 note 15) explains that it is permitted.</p>',
  '<p>Indeed, it is clear from <i>Shulchan Aruch</i> (<i>OC</i> 500:3) that one may cut food into neat shapes, such as squares or circles, when done for practical purposes rather than for decorative design.</p>',
  '<p>Similarly, Rav Moshe Heinemann, <i>shlit”a,</i> writes that carving a watermelon into the shape of a basket for display would be problematic, since the goal is to create a recognizable form. If, however, the shape results simply from the most practical or efficient way of preparing the food, it would be permitted (see <i>Orchos Shabbos</i> 15:23).</p>',
  '<p class="q">Q: May one arrange food (for example lentils, nuts, or Cheerios) into the shape of a letter or picture on <span lang="he" dir="rtl">שבת</span>?</p>',
  '<p>A: Rav Moshe Feinstein, <i>zt”l</i> (<i>Igros Moshe, OC</i> 1:135) was asked whether playing Scrabble on Shabbos is prohibited, since the goal of the game is to arrange letters into words. Rav Moshe writes that there is only a concern of writing if the letters are placed within a frame or holder that keeps them together, such that they would remain in place even if shaken. However, if the letters are merely placed next to one another and would separate if disturbed, this is not considered writing, but rather <span lang="he" dir="rtl">העמדה בעלמא,</span> a mere arrangement.</p>',
  '<p>Rav Moshe Heinemann applies this principle to arranging food into the shape of a letter or picture. If the food is placed within a border or mold that preserves its form, there may be a concern of <i>koseiv</i>. However, when the items are simply arranged on a plate or table, where the design would not remain intact or retain its shape if moved or shaken, it is permitted.</p>'
].join("");

var SHEET_122_BODY = [
  '<p class="q">Q: Is it permitted for a man to shave his unibrow or nose?</p>',
  '<p>“I don’t have a unibrow. I have two eyebrows with a very strong friendship.”</p>',
  '<p>I used to absolutely hate facial hair, but after a while, it really grew on me!</p>',
  '<p>The <i>Kitzur Shulchan Aruch</i> (<i>Siman</i> 171) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">אָסוּר לְאִישׁ לְהַעֲבִיר שְׂעַר בֵּית הַשֶּׁחִי וּבֵית הָעֶרְוָה …מִפְּנֵי שֶׁזֶּהוּ תִּקּוּן<br>לַנָּשִׁים.</p>',
  '<p class="he-quote" lang="he" dir="rtl">אָסוּר לְאִישׁ לְלַקֵּט אֲפִלּוּ שְׂעָרָה אַחַת לְבָנָה מִתּוֹךְ הַשְּׁחוֹרוֹת, שֶׁזֶּהוּ נוֹי<br>אִשָּׁה, וְאָסוּר מִשּׁוּם <b>לֹא יִלְבַּשׁ גֶבֶר</b>. וְכֵן אָסוּר לוֹ לִצְבּוֹעַ אֲפִלּוּ שַׂעֲרָה<br>אַחַת לְבָנָה שֶׁתְּהֵא שְׁחוֹרָה.</p>',
  '<p>It is forbidden for a man to remove the hair of the armpits……or dye a single white hair, for this is a women’s custom and thus included in <i>lo silbash</i>.</p>',
  '<p>Although the prohibition of <span lang="he" dir="rtl">לא תלבש,</span> discussed in <i>Devarim</i> 22:5 and <i>Meseches Nazir</i> 58b, primarily refers to cross-dressing, intentionally adopting the appearance of the opposite gender, such as a man wearing a dress or a woman wearing a men’s suit. <span lang="he" dir="rtl">חז״ל</span> extended the prohibition to include forms of grooming and beautification traditionally unique to women. Examples cited by the <i>poskim</i> include plucking gray hairs to appear younger or removing certain types of facial hair for cosmetic purposes (see <i>Meseches Nazir</i> 58b).</p>',
  '<p>In regard to shaving a unibrow, Rav Moshe Heinemann, <i>shlit”a</i>, told me that if the unibrow is particularly noticeable, causes social discomfort, or is viewed as a blemish, then shaving it is permitted and not viewed as feminine pursuit since it is not normal and is being done to alleviate embarrassment. (See <i>Darkei Moshe YD Siman</i> 182.)</p>',
  '<p>I afterwards found this exact <span lang="he" dir="rtl">פסק</span> brought in the <i>Nishmas Avraham Siman</i> 182 in the name of Rav S Z Aurbach, <i>zt”l</i>:</p>',
  '<p class="he-quote" lang="he" dir="rtl">וכן שמעתי מהגרש״ז אויערבאך זצ״ל לגבי בחור שצמחו לו שערות<br>בין שתי גבות עיניו שזה נקרא מום ומותר לו להסירם.</p>',
  '<p>When it comes to trimming excessively bushy eyebrows, protruding nose hairs, or stray hairs that create an unusual appearance, then it depends on one’s intent and how abnormal they are. If it’s simply to beautify oneself, then it should not be done.</p>',
  '<p>When I asked Rav Heinemann whether the fact that it bothers the wife is a sign that it is atypical and sufficient reason to trim them down or not, he responded with a smile, “it depends on the wife!”</p>',
  '<p>It was well known in Ner Yisroel that whenever someone asked Rav Heinemann whether it was permissible to dye his hair, he would reply, “Sure, it’s allowed, but only if you dye it white!”</p>',
  '<p>The Rosh HaMosad, Rabbi Dovid Spetner, <i>shlit”a</i>, told me that a friend of his in yeshivah, fully aware of Rav Heinemann’s standard response, once approached him and asked whether he was permitted to dye his hair. As soon as Rav Heinemann began answering, “Sure…,” the <i>bochur</i> quickly interrupted with, “Thank you!” and hurried off before Rav Heinemann could finish his sentence. Realizing what had happened, Rav Heinemann immediately took off down the hallway after him, trying to complete his ruling before the <i>bochur</i> had a chance to act on the partial <i>psak</i>!</p>',
  '<p class="q">Q: What is a <i>Seudas</i> Rav Akiva Eiger? Does it have the status of a <span lang="he" dir="rtl">סעודת מצוה</span>?</p>',
  '<p>A: The source for what is commonly called a “<i>Seudas</i> Rav Akiva Eiger” is a letter written by Rav Akiva Eiger’s uncle, Rabbi Benjamin Wolf Eiger, printed in <i>Teshuvos Rabbi Akiva Eiger</i>, <i>Siman</i> 29. When Rav Akiva Eiger married in 1778 at seventeen years old, none of his relatives were able to attend the <span lang="he" dir="rtl">חתונה.</span> His uncle gathered prominent <span lang="he" dir="rtl">תלמידי חכמים</span> and made a celebratory meal in Breslau in honor of the wedding, despite being far away.</p>',
  '<p>He writes, “All of the leaders of the city are rejoicing together at the celebration made on your behalf, to participate from afar in the joy of our beloved relative.”</p>',
  '<p>Rav Akiva Eiger’s response is printed immediately afterward (<i>Siman</i> 30):</p>',
  '<p class="he-quote" lang="he" dir="rtl">תודות אלף אל אדוני על הדבר אשר עשה לשמוח ביום שמחתי<br>בפומבי והוא אות נאמן על עזוז אהבתו, אם כי לא ידעתי על<br>מה...</p>',
  '<p>There he thanks his uncle profusely for rejoicing on his wedding day and writes words to the effect that it was a sign of his great love, while expressing surprise that he had gone to such lengths to celebrate.</p>',
  '<p>A similar story is told about R’ Avraham Grodzinski (1883–1944), the famed <span lang="he" dir="rtl">משגיח רוחני</span> of the Slabodka Yeshiva. While visiting Warsaw, he suddenly glanced at his watch and began singing and dancing. When asked for an explanation, he replied, “At this very moment, one of my <i>talmidim</i> is getting married in Slabodka. Although I am unable to be present at the wedding and personally fulfill the great <i>mitzvah</i> of gladdening the <i>chosson</i>, nevertheless I am rejoicing even from afar, as I feel very happy for him.”</p>',
  '<p>Though it is definitely a historical precedent, the <span lang="he" dir="rtl">פוסקים</span> debate, however, whether it has the full status of a <i>seudas mitzvah</i> or merely a simple social meal!</p>',
  '<p>The <span lang="he" dir="rtl">נפקא מינות</span> would include whether one could have music and dancing at such a meal during <span lang="he" dir="rtl">ספירה</span> or the Three Weeks? Or can it override certain mourning restrictions like a regular <i>seudas mitzvah</i>? How about someone (like R’ C P Scheinberg, <i>zt”l</i>) who would only eat food or cake that came from a <i>seudas mitzvah</i>?</p>',
  '<p>Though we always have the <span lang="he" dir="rtl">בחרים</span> in Eretz Yisroel throwing these parties when one of their dira mates is getting married back in America, this discussion became relevant to many people during Covid when weddings were kept to <span lang="he" dir="rtl">מנין מצומצם</span> or more recently with the ever rising airline tickets and fuel charges!</p>',
  '<p>Though there are divergent opinions on this topic amongst the <span lang="he" dir="rtl">אחרונים,</span> the concensus seems to be that there may be a <span lang="he" dir="rtl">מצוה</span> component along the lines of <span lang="he" dir="rtl">משמח חתן וכלה</span> to some degree, but it does not automatically inherit every <span lang="he" dir="rtl">קולא</span> of a classic wedding <i>seudah</i> or <span lang="he" dir="rtl">שבע ברכות.</span></p>',
  '<p>One of things that some point to is Rav Akiva Eiger’s own wording. Had the meal possessed an obvious, established status of <span lang="he" dir="rtl">סעודת מצוה,</span> one might have expected him simply to praise the fulfillment of the <i>mitzvah</i>. Instead, his expression of wonder (“I do not know why you troubled yourselves so much.”) suggests that he viewed it as an extraordinary act of affection rather than an actual <i>mitzvah</i>.</p>',
  '<p>Those who feel otherwise suggest that this is just another example of Rav Akiva Eiger’s /<span lang="he" dir="rtl">עניוות</span> humility!</p>',
  '<p>This reminds me of a <i>psak</i> I once saw from Rav Moshe Sternbuch, <i>shlit”a</i> (and I mentioned it to Rav Shmuel Kamenetzky, <i>shlit”a</i>, to which he nodded in agreement), that one does not need to swallow fire in middle of the circle, dance like a lunatic, tickle the <i>chosson,</i> or even wish <span lang="he" dir="rtl">מזל טוב</span> in order to fulfill the <i>mitzvah</i> of <span lang="he" dir="rtl">שמחת חתן וכלה</span> (or be found guilty of <span lang="he" dir="rtl">כל הנהנה מסעודת חתן וכלה ואינו משמחם, עובר בחמשה קולות</span>). Rather, it is sufficient to just be amongst the crowd. When the <i>chosson</i> looks up and sees so many people who came in his honor, he feels good and joyous! Similarly, when the <span lang="he" dir="rtl">חתן</span> and <span lang="he" dir="rtl">כלה</span> are aware that others have gathered <span lang="he" dir="rtl">לכבודם,</span> especially if they are taking part via Zoom, perhaps this is considered an extension of that <i>mitzvah</i>.</p>',
  '<p>Rav Moshe Heinemann was adamant that one who is observing the other half of <i>Sefirah</i>, or is in a time zone where the Three Weeks or Nine Days have already begun, may not listen to music or eat meat simply because a wedding is taking place elsewhere. The <i>simchah</i> occurring far away does not override the local restrictions.</p>',
  '<p>Perhaps we can be <span lang="he" dir="rtl">מלמד זכות</span> for the people who make a <i>l’chaim</i> (or two) over a cup of schnapps each night. I’m sure their intention is to participate in a wedding that is taking place somewhere in the world at that very moment!</p>'
].join("");

var SHEET_121_BODY = [
  '<p class="q">Q: When flying on a plane, should one try to make a <span lang="he" dir="rtl">מנין</span>, or is it better to daven <span lang="he" dir="rtl">ביחידות</span>?</p>',
  '<p>A: “We finally got a minyan at 35,000 feet, talk about an <i>aliyah.</i>”</p>',
  '<p>In general, says Rabbi Moshe Heinemann, <span lang="he" dir="rtl">שליט"א</span>, it is far from simple to make a <span lang="he" dir="rtl">מנין</span> on a plane.</p>',
  '<p>-Often the gathering takes place in the back of the plane. If someone needs to use the restroom, the person is forced to squeeze through a crowd in an already cramped area.</p>',
  '<p>-When the restroom door opens, unpleasant odors are not uncommon, raising additional concerns regarding whether one may daven there to begin with (see <i>O.C.</i> 83:1 and <i>M.B.</i> 83:1).</p>',
  '<p>-There is always the possibility of turbulence. If the seatbelt sign goes on, passengers are legally required to return to their seats and buckle up. Flight attendants can become frustrated when people do not comply, since they themselves may be held responsible for enforcing airline policy. As I heard a person comment once, “The turbulence was so bad, everyone got a free <i>shuckeling</i> upgrade.”</p>',
  '<p>-All things considered, Rav Shlomo Zalman Auerbach (<span lang="he" dir="rtl">הליכות שלמה, תפילה 4:4:8</span>) was uncomfortable with the entire concept of assembling a <span lang="he" dir="rtl">מנין</span> on a plane, since “<i><span lang="he" dir="rtl">כי הדבר מפריע לשאר האנשים הנמצאים שם</span></i>”, it ends up disturbing other passengers.</p>',
  '<p>This is something I have heard multiple times from Rav Shmuel Kamenetsky, <span lang="he" dir="rtl">שליט"א</span>, as well. It is no different than stepping on someone’s foot or, in today’s terms, parking in a way that completely blocks everyone else in, while rushing to catch a <span lang="he" dir="rtl">מנחה</span>.</p>',
  '<p>Having lived in Eretz Yisroel for eight years and traveled many times back and forth, I have observed that, “Every airplane <i>minyan</i> has two people davening, seven people looking for room, and one person <i>paskening</i>!”</p>',
  '<p>Therefore, when possible, it is preferable to daven before or after the flight, either at home or in the airport. One can often find a quiet gate where there are no concerns of <span lang="he" dir="rtl">פריצות</span> / immodestly dressed women and daven there <span lang="he" dir="rtl">בכוונה</span>. On the plane itself, one never knows who will end up seated nearby or whether the environment will be conducive to <span lang="he" dir="rtl">תפילה</span>.</p>',
  '<p>Occasionally, if one gets lucky, a <span lang="he" dir="rtl">מנין</span> can be organized at the gate before boarding, eliminating many of the concerns mentioned above.</p>',
  '<p>On a longer flight, however, or when necessary, one should daven <span lang="he" dir="rtl">ביחידות</span> on the plane. If standing in one’s own space (not in the aisle) is possible, that is preferable. If there is insufficient room, or if one feels self-conscious and that will interfere with concentration, he may daven while seated, even <span lang="he" dir="rtl">לכתחילה</span> (see <span lang="he" dir="rtl">אגרות משה או"ח ד:כ</span>).</p>',
  '<p>If one has no choice but to remain seated during <span lang="he" dir="rtl">שמונה עשרה</span>, the <i>Mishna Berurah</i> (95:2) and the <i>Aruch Hashulchan</i> (94:18) point out that he should nevertheless conduct himself as closely as possible to the way he would recite <i>Shemone Esrei</i> while standing. Accordingly, he should:</p>',
  '<p>1) Keep his feet together, as he normally would during <span lang="he" dir="rtl">תפילה</span>.</p>',
  '<p>2) Sit upright and avoid reclining or leaning heavily on the seat when possible.</p>',
  '<p>3) Keep his head slightly bowed. In addition, if he is unable to stand in order to bow at the four required points during <span lang="he" dir="rtl">שמונה עשרה</span>, he should bow while remaining seated.</p>',
  '<p>The reason for these guidelines is that, although he is sitting, he is still standing before Hashem. Therefore, his demeanor during <span lang="he" dir="rtl">תפילה</span> should reflect the same reverence and sense of awe that he would display were he able to stand.</p>',
  '<p>Rav Heinemann shared that if numerous Jewish men are traveling together, a practical compromise is to coordinate and begin <span lang="he" dir="rtl">שמונה עשרה</span> at the same time. Doing so is considered <span lang="he" dir="rtl">תפילה בציבור</span>.</p>',
  '<p>Rav Yaakov Kamenetsky, <span lang="he" dir="rtl">זצ"ל</span>, was of the opinion that the less we place ourselves in the public eye of the <span lang="he" dir="rtl">גויים</span>, whether by davening loudly in public places or walking through busy streets wearing a <span lang="he" dir="rtl">טלית</span>, the better. This is not necessarily because it will create animosity or because they do not understand what we are doing, but because <b>we</b> must remember that <b>we</b> are still in <span lang="he" dir="rtl">גלות</span> and not yet at home.</p>',
  '<p class="q">Q: Wouldn’t a <span lang="he" dir="rtl">מחיצה</span> be required when davening with a <span lang="he" dir="rtl">מנין</span> in a public area?</p>',
  '<p>Interestingly, the lack of a <i>Mechitza</i> on a plane is probably the least of the concerns. A <span lang="he" dir="rtl">מחיצה</span> is generally required in a <span lang="he" dir="rtl">מקום קבוע לתפילה</span>, but not for a <span lang="he" dir="rtl">מנין</span> that is assembled on a temporary or occasional basis (see <span lang="he" dir="rtl">אגרות משה או"ח א:לט, ה:יב:ב; הליכות שלמה תפילה 4:4:8</span>).</p>',
  '<p>In fact, shortly after moving to Cincinnati, I was asked to lead a shiva-house <span lang="he" dir="rtl">מנחה</span> <i>minyan</i> for members of a non-Orthodox synagogue. Rav Shmuel Kamenetsky, <span lang="he" dir="rtl">שליט"א</span>, recommended that I arrange the room so that the men and women would sit separately, ideally with an aisle between them. However, he did not insist on a formal <span lang="he" dir="rtl">מחיצה</span>, since it was a one-time gathering rather than a permanent <span lang="he" dir="rtl">מקום תפילה</span>.</p>',
  '<p>These <span lang="he" dir="rtl">הלכות</span> are fairly complex, and every situation presents its own unique considerations. Therefore, any practical application should be discussed beforehand with a competent <span lang="he" dir="rtl">מורה הוראה</span> familiar with the particulars of the case.</p>',
  '<p class="q">Q: If one finds oneself on the road, should one daven sitting in a car or stop at a rest area?</p>',
  '<p>The <i>Shulchan Aruch</i> (<i>O.C.</i> 94:4) states:</p>',
  '<p class="he-quote" lang="he" dir="rtl">היה רוכב על החמור, אין צריך לירד ולהתפלל אפילו אם יש לו<br>מי שתופס חמורו, מתפלל דרך הילוכו. או אם היה בספינה או על<br>גבי קרון, אם יכול לעמוד עומד, ואם לאו יושב במקומו ומתפלל.</p>',
  '<p>A person who is traveling may daven while riding on a donkey. Although it is preferable to stand when possible, if doing so would be difficult or disruptive, .he may remain seated and pray in his place</p>',
  '<p>We know that <span lang="he" dir="rtl">תפילה</span> is considered <span lang="he" dir="rtl">עבודה שבלב</span>. There are those (among them Rav Chaim Brisker, <span lang="he" dir="rtl">זצ"ל</span>, and other <span lang="he" dir="rtl">אחרונים</span>) who are <span lang="he" dir="rtl">מדייק</span> in the Rambam (<i>Hilchos Tefillah</i> 4:15), who writes, “<span lang="he" dir="rtl">כל תפילה שאינה בכוונה אינה תפילה</span>.” They understand that the <span lang="he" dir="rtl">רמב״ם</span> is saying more than <span lang="he" dir="rtl">״אינו יוצא״</span> / that one has failed to fulfill his obligation, which is the terminology he uses elsewhere. Rather, <span lang="he" dir="rtl">כוונה</span> is a defining component of the very act of <i>Tefillah</i>. Without it, the words being recited are not considered <span lang="he" dir="rtl">תפילה</span> at all.</p>',
  '<p>We find many examples of the central role that <span lang="he" dir="rtl">כוונה</span> plays throughout <span lang="he" dir="rtl">הלכות תפילה</span>. For example (see <i>M.B.</i> 96:7), if someone drops his <span lang="he" dir="rtl">סידור</span> during <span lang="he" dir="rtl">שמונה עשרה</span>, he would ordinarily continue davening and not interrupt to pick it up, since he is <span lang="he" dir="rtl">עומד לפני המלך</span>. However, if the thought of a holy book lying on the floor will disturb his concentration, he may pause and lift it up. This highlights the importance <span lang="he" dir="rtl">חז"ל</span> placed on maintaining proper focus during <span lang="he" dir="rtl">תפילה</span>.</p>',
  '<p>Therefore, Rav Moshe Heinemann, <span lang="he" dir="rtl">שליט"א</span>, maintains (and while growing up have heard the same in the name of Rav Yaakov Kamenetsky, <i>zt”l</i>) that if someone is traveling by car and feels that stopping to daven will leave him distracted, worried about who may be watching, anxious about the delay, or constantly glancing at the clock, it may be preferable to daven while seated as a passenger while someone else is driving.</p>',
  '<p>However, although the Gemara (<i>Berachos</i> 30a) and <i>Shulchan Aruch</i> (ibid.) discuss whether one may be <span lang="he" dir="rtl">מתפלל</span> while riding an animal, driving and davening (no different than drinking and driving!) is certainly not an option. Engaging in prayer requires focus and concentration, unlike riding an animal that proceeds on its own. Furthermore, attempting to daven while driving could place oneself and others in a <span lang="he" dir="rtl">מצב</span> of <span lang="he" dir="rtl">פיקוח נפש</span> / a threat to human life.</p>',
  '<p>There is a story that is often told (though it probably never actually happened) about a man who stopped at a highway rest area and needed to daven. Being somewhat self-conscious and not wanting to attract attention, he entered a phone booth, picked up the receiver, and began davening. Although the phone was out of order and had no dial tone, he hoped to give the impression that he was engaged in a conversation, which, in a sense, he was.</p>',
  '<p>Five or ten minutes later, he opened his eyes and found a long line of people waiting outside the booth, all hoping to use the phone next.</p>',
  '<p>So much for remaining inconspicuous.</p>',
  '<p>“I don’t know,” he shrugged. “It must have just died and stopped working!”</p>'
].join("");

var SHEET_120_BODY = [
  '<p class="q">Q: What are the <span lang="he" dir="rtl">גדרים</span> of one who is <span lang="he" dir="rtl">אוכל בשוק</span>, which is frowned upon by <span lang="he" dir="rtl">חז״ל</span>?</p>',
  '<p>A: “I am not eating in public, the public is eating with me!”</p>',
  '<p>The Gemara (<i>Meseches Kiddushin</i> 40b) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ת״ר האוכל בשוק הרי זה דומה לכלב. ויש אומרים פסול לעדות. אמר רב<br>אידי בר אבין הלכה כיש אומרים</p>',
  '<p>A person who eats in the marketplace is comparable to a dog and disqualified from testimony. This can be relevant even nowadays when one is called up to serve as a witness for <span lang="he" dir="rtl">קידושין</span> under the <span lang="he" dir="rtl">חופה</span>. The reason for this is explained in Rashi:</p>',
  '<p class="he-quote" lang="he" dir="rtl">שכיון שאינו מן היישוב, אין מקפיד על עצמו ואין לו בושת פנים . וכן<br>האוכל בשוק הואיל ואין מקפיד על כבודו אינו בוש לזלזל בעצמו וליפסל</p>',
  '<p>In short, someone who is willing to act in a degrading way that reflects a lack of modesty and dignity demonstrates that he is unconcerned about <span lang="he" dir="rtl">כבוד הבריות</span>, and won’t care if he says testimony which is not true either.</p>',
  '<p>This <span lang="he" dir="rtl">הלכה</span> is codified in <i>Shulchan Aruch</i> (<i>CM</i> 34:18) as well:</p>',
  '<p class="he-quote" lang="he" dir="rtl">הבזויים פסולים לעדות מדבריהם.</p>',
  '<p>cites the opinion that one who regularly behaves <span lang="he" dir="rtl">רמא</span> The in a disgraceful manner, such as eating in the marketplace<b>,</b> may be included among those disqualified because they .have cast off normal standards of dignity</p>',
  '<p>Rav Moshe Heinemann, <i>shlit”a</i>, told me that, based on the logic above, it follows that if it is considered a normal thing to do, such as chewing gum or sucking a candy while strolling outside, then it would not be included in this prohibition.</p>',
  '<p>Part of the list of exceptions would likely include eating at a picnic, a baseball game, or an outdoor wedding. Perhaps even eating at outdoor tables set up by a restaurant along a busy city sidewalk would be permitted, since in such places that is the accepted and normal manner of dining.</p>',
  '<p>Rav Heinemann also felt that the definition of <span lang="he" dir="rtl">אוכל בשוק</span> would apply only if others are walking by you while you ingest food. Sitting on a public bus together with others would not be an issue.</p>',
  '<p>I tried to make the case that even eating <span lang="he" dir="rtl">גרעינים</span> / sunflower seeds while walking the streets of <i>Eretz Yisroel</i> (was careful not to mention the spitting out the shell component) may be close enough to being accepted in certain neighborhoods. I got a half smile with a funny shake of the head.</p>',
  '<p>״Back then, eating in the street could make you <span lang="he" dir="rtl">פסול לעדות</span>. Today it just makes you a normal New Yorker.”</p>',
  '<p>When Rabbi Dovid Shustal, <i>shlit”a</i>, was recently in Cincinnati, I brought him a cup of water to drink while he was standing in the lobby. His son told me that I was wasting my time since he doesn’t drink in public. I grabbed someone who was waiting to give <span lang="he" dir="rtl">שלום אליכם</span> and together we created a <span lang="he" dir="rtl">מחיצה</span> by blocking the Rosh Yeshivah from the public eye, and he took the drink!</p>',
  '<p>Someone once asked Rabbi Avigdor Miller, <i>zt”l</i>, if it is okay to not eat a complete meal but to consume just a few small cookies in public. Rabbi Miller responded in his witty sharp manner, “Perhaps you won’t be considered a dog, just a puppy! Don’t forget to go to the fire hydrant and lift your hind legs when you feel the urge to urinate.”</p>',
  '<p class="q">Q: Can one who participated virtually via livestream in the large Adirei HaTorah event this Sunday answer <span lang="he" dir="rtl">אמן</span> to a <span lang="he" dir="rtl">ברכה</span> or <span lang="he" dir="rtl">קדיש</span> heard over the screen?</p>',
  '<p>A: Adirei HaTorah has become one of the largest annual Torah gatherings in North America. The 2026 <span lang="he" dir="rtl">מעמד</span> continued its mission of elevating the stature of Torah and strengthening support for the thousands of yungeleit learning in BMG and kollelim throughout the world, including the many smaller out-of-town kollelim.</p>',
  '<p>While the Adirei HaTorah of Cincinnati have had the <span lang="he" dir="rtl">זכות</span> of participating for the past several years, the event somehow always manages to introduce a new twist and never gets old. The yungeleit always return inspired, rejuvenated, and ready to continue their <span lang="he" dir="rtl">עבודת הקודש</span> with renewed vigor.</p>',
  '<p>The fifth annual Adirei HaTorah <i>ma’amad</i> took place this week, bringing together tens of thousands of participants in a massive display of support and appreciation for <span lang="he" dir="rtl">לימוד התורה</span>. Due to overwhelming attendance, the event was held simultaneously at the Xfinity Mobile Arena in Philadelphia and the CURE Insurance Arena in Trenton.</p>',
  '<p>This year’s arrangement made the above <span lang="he" dir="rtl">שאלה</span> relevant not only to those watching from home, but also to the thousands who packed the second arena and participated via a live hookup.</p>',
  '<p>Although there were initially <span lang="he" dir="rtl">פוסקים</span> who maintained that one could fulfill a <i>mitzvah</i> through hearing it over a telephone, radio, or broadcast system (<i>Minchas Elazar</i> 2:72; Rav Tzvi Pesach Frank in <i>Mikraei Kodesh</i> 11; <i>Igros Moshe OC</i> 2:108 and 4:91:4), further understanding of how these technologies function led most <i>Poskim</i> to conclude otherwise. Since a telephone produces a reproduced or simulated sound, one is not actually hearing the voice of the person reciting the <i>brocha</i> (<i>Minchas Shlomo</i> 1:9; <i>Chazon Ish</i>, cited in the footnotes there; <i>Minchas Yitzchak</i> 1:37; and others).</p>',
  '<p>(As an aside, I once heard from Rav Moshe Heinemann, <i>shlit”a</i>, that Rav Moshe Feinstein, <i>zt”l</i>, was certainly aware that a telephone reproduces sound. Nevertheless, he may have felt that the Torah relates to the world as perceived through the senses that the <span lang="he" dir="rtl">רבש״ע</span> gave us. Since listening to someone’s voice on the telephone sounds no different than hearing that individual speak, we may view the device as merely shlepping or extending the person’s voice, which would not pose a <i>halachic</i> problem.)</p>',
  '<p>Based on the above, one might assume that <i>Amen</i> should likewise not be answered to a <i>brocha</i> heard over Zoom or the telephone, since the actual <span lang="he" dir="rtl">ברכה</span> was not heard and the response would seemingly constitute an <i>Amen yesomah</i> / an “orphaned <i>Amen</i>” recited without hearing the conclusion of the blessing (discussed in <i>OC</i> 124:8).</p>',
  '<p>However, the Gemara (<i>Sukkah</i> 51b) clearly indicates that one may answer <i>Amen</i> even without hearing the <i>brocha</i> itself. The Gemara describes the famous <span lang="he" dir="rtl">בית הכנסת</span> of Alexandria, which was so enormous that many congregants could not hear the <span lang="he" dir="rtl">שליח ציבור</span>. To accommodate them, the <span lang="he" dir="rtl">גבאים</span> would wave flags at the conclusion of each <i>brocha</i>, signaling the congregation to answer <i>Amen</i>.</p>',
  '<p>Accordingly, the <i>Shulchan Aruch</i> (<i>OC</i> 124:8) rules that one should answer <i>Amen</i> even without hearing the actual <span lang="he" dir="rtl">ברכה</span>, provided that he knows which <i>brocha</i> was recited and to what he is responding.</p>',
  '<p>Rav Shlomo Zalman Auerbach, <i>zt”l</i>, maintained that little can be derived from the Alexandria precedent regarding <i>brochos</i> transmitted through technology. In Alexandria, everyone was physically gathered in the same building and part of the same congregation. By contrast, when one is miles away from the person reciting the <i>brocha</i>, there is no geographical connection joining them together, and the <i>Amen</i> would therefore be considered <span lang="he" dir="rtl">לבטלה</span> / inappropriate.</p>',
  '<p>Many contemporary <i>Poskim</i>, however (including Rav Moshe Heinemann, <i>shlit”a</i>, Rav Chaim Kanievsky, <i>zt”l</i>, and Rav Asher Weiss, <i>shlit”a,</i> in his Covid-era <i>teshuvah Aniyas Amen</i>) disagree and encourage answering <i>Amen</i> to <i>brochos</i> heard live over the telephone or Zoom, consistent with the aforementioned approach of the <i>Igros Moshe</i>, provided that:</p>',
  '<p>1. The listener knows which <i>brocha</i> was recited.</p>',
  '<p>2. He does not intend to fulfill his own obligation through that <span lang="he" dir="rtl">ברכה</span>.</p>',
  '<p>3. The transmission is live and in real time, rather than a recording or significantly delayed broadcast.</p>',
  '<p>In light of the above, there may even be a distinction between a radio broadcast and a Zoom stream. Radio stations often employ with talk show hosts an intentional seven-to-thirty-second profanity delay (“dump buffer”). Obviously, such precautions were unnecessary, and therefore absent, at this <i>Chashuve</i> gathering, with the <span lang="he" dir="rtl">גדולי הדור</span> standing behind the microphone!</p>'
].join("");

var SHEET_119_BODY = [
  '<p class="q">Q: When <span lang="he" dir="rtl">יום טוב</span> falls out on Shabbos and we don’t <i>lein</i> the regular <span lang="he" dir="rtl">פרשת השבועה</span>, from when can one begin fulfilling the <span lang="he" dir="rtl">מצוה</span> of <span lang="he" dir="rtl">שנים מקרא</span>?</p>',
  '<p>A: This <i>shayla</i> was a hot button topic over the last couple of weeks!</p>',
  '<p>Under normal circumstances <i>Shulchan Aruch</i> (<i>OC</i> 285:3) rules:</p>',
  '<p class="he-quote" lang="he" dir="rtl">מיום ראשון ואילך חשיב עם הציבור ע״כ</p>',
  '<p>However, the <i>Mishnah Berurah</i> and <i>Sha’ar HaTzion</i> explain, quoting a wide array of <span lang="he" dir="rtl">ראשונים</span>, that the true earliest time actually begins already from Shabbos Mincha, when the upcoming <span lang="he" dir="rtl">פרשה</span> is first introduced publicly, at which point it is already considered <span lang="he" dir="rtl">כקורא עם הציבור</span>.</p>',
  '<p>In a situation where Yom Tov falls out on Shabbos and there is a “skip week” and as result there are two weeks from when the <i>parasha</i> is begun until the <span lang="he" dir="rtl">שבת</span> in which it is read, there is a dispute amongst the <span lang="he" dir="rtl">פוסקים</span> how to proceed. (As an aside, it is possible in <span lang="he" dir="rtl">חוץ לארץ</span> to have even a three week break when the first day of <span lang="he" dir="rtl">פסח</span> falls out on Shabbos.)</p>',
  '<p>Rav Meir Bransdorfer, <i>zt”l</i>, in his <i>sefer</i> (1:6) <span lang="he" dir="rtl">שו״ת קנה בשם</span> writes that it’s <span lang="he" dir="rtl">מסתבר</span> that one <b>cannot</b> begin <span lang="he" dir="rtl">שמו״ת</span> before Sunday the week of, and if one did so, he is not <span lang="he" dir="rtl">יוצא</span> and it needs to be repeated!</p>',
  '<p>However, I saw that the <span lang="he" dir="rtl">משנה אחרונה</span> discusses this <span lang="he" dir="rtl">שאלה</span> and rules that in the above scenario the time to begin the review of the <i>parasha</i> is when it was first started and introduced by Shabbos Mincha<i>,</i> for this is considered “completing it with the community.” This is the opinion of the <i>Shut Shevet Haleivi</i> (vol. 10:78) as well.</p>',
  '<p>This is clearly how Rav Shmuel Kamenetzky, <i>shlit”a</i> (<i>Kovetz Halachos</i>, <i>Succos</i> pg. 437 in the bottom note) rules:</p>',
  '<p class="he-quote" lang="he" dir="rtl">מפשדות דברי הפוסקים מבואר שמזמן שקראו הפרשה העתידה במנחתה דשבת<br>נקרא עם הציבור, ולא תלוי במה שיקראוה בשבת הבאה</p>',
  '<p class="he-quote" lang="he" dir="rtl">דוקא עכ״ד</p>',
  '<p>for beginning <span lang="he" dir="rtl">זמן</span> is that the <span lang="he" dir="rtl">שו״ע</span> and <span lang="he" dir="rtl">טור</span> The simple reading of the will be <span lang="he" dir="rtl">פרשה</span> starts from Shabbos Mincha, regardless of which <span lang="he" dir="rtl">שמו״ת</span> .read the following Shabbos</p>',
  '<p>Although regarding the preparation of <span lang="he" dir="rtl">פרשת וזאת הברכה</span>, the <span lang="he" dir="rtl">פוסקים</span> discuss at length whether the proper time for <span lang="he" dir="rtl">שמו״ת</span> is on <span lang="he" dir="rtl">הושענא רבה</span> or <span lang="he" dir="rtl">שמיני עצרת</span>, Rav Shmuel explains that their discussion concerns the <span lang="he" dir="rtl">זמן המצוה מן המובחר</span>. This is no different than the opinion of those who recommend completing <span lang="he" dir="rtl">שמו״ת</span> on <span lang="he" dir="rtl">ערב שבת</span> after <span lang="he" dir="rtl">חצות</span> or on Shabbos morning during a regular week. Nevertheless, all agree that the entire week, beginning from <span lang="he" dir="rtl">יום ראשון</span>, is considered a valid time for fulfilling the <span lang="he" dir="rtl">מצוה</span>.</p>',
  '<p>I asked Rav Moshe Heinemann, <i>shlit”a</i>, this question before Pesach and he felt as well that as soon as the new <i>parasha</i> is read at a <span lang="he" dir="rtl">קריאת התורה</span> one can begin <span lang="he" dir="rtl">שמו״ת</span>!</p>',
  '<p>For those who <span lang="he" dir="rtl">לבם נקפם</span> and are still doubtful, it is helpful and comforting to know that Rav Shmuel Kamenetzky (<i>Kovetz Halachos</i>, <i>Shabbos</i> pg. 666) writes that <span lang="he" dir="rtl">בדיעבד</span> one is always <span lang="he" dir="rtl">יוצא</span> even when the <span lang="he" dir="rtl">פרשיות</span> are read out of order or <span lang="he" dir="rtl">קודם שהגיע זמנה</span>.</p>',
  '<p class="q">Q: May one push a stroller or wheelchair on Shabbos on soft ground where it will likely make marks / furrows on the ground because of the wheels?</p>',
  '<p>A: “Digging on Shabbos is a ground-breaking sin, quite literally.”</p>',
  '<p>“When humans are young they are pushed around in a stroller. When they are old, they are pushed around in wheelchairs. In between, they are just pushed around!”</p>',
  '<p><i>Choresh</i> is one of the <span lang="he" dir="rtl">ל״ט מלאכות</span> forbidden on Shabbos. Loosening the ground using a plow or instrument is the classic <i>malacha</i> of <span lang="he" dir="rtl">חורש</span>.</p>',
  '<p>The <span lang="he" dir="rtl">תולדות</span> (offspring activities) which are Included under the broader heading of “plowing” are moistening the soil with water, weeding, fertilizing, and clearing rocks or other debris.</p>',
  '<p>Playing in a sandbox on Shabbos is permitted since any holes that are dug will immediately collapse. This type of ״digging״ is not called <span lang="he" dir="rtl">חורש</span> (see <i>MB OC</i> 498:89).</p>',
  '<p>This is all provided that the sand is dry. If it is damp, that it will retain its shape for a while, it can very well be an issue of <span lang="he" dir="rtl">חורש</span> and potentially <span lang="he" dir="rtl">לש</span>.</p>',
  '<p><i>Shulchan Aruch</i> (<i>OC</i> 337:1) rules:</p>',
  '<p class="he-quote" lang="he" dir="rtl">דבר שאין מכוין מותר, והוא שלא יהא פסיק רישיה. הלכך, גורר אדם מיטה כסא<br>וספסל בין גדולים בין קטנים, ובלבד שלא יתכון לעשות חריץ</p>',
  '<p>Based on the above, It would seem like pushing a heavy stroller on soft impressionable ground (even when within an <span lang="he" dir="rtl">ערוב</span>) would be an issue if it would definitely create a furrow.</p>',
  '<p>Comes along R’ S Z Aurbach, <i>zt”l</i> (<i>Shemiras Shabbos K’hilchasah</i> 28:48, note 103, based on a Gemara <i>Beitza</i> 23b) and permits it. He rationalizes that the depressions caused by wheels on the ground are not considered furrows. No soil is being dug out or loosened; it is merely being pressed into the ground, no different than a steam roller which in no way prepares or enhances the soil for planting. This would be the same reason why there is no issue of walking on soft dirt on Shabbos. He adds that even when not walking in a straight line, but turning a corner where it would seem that the wheels are pushing the dirt to the side, it is <span lang="he" dir="rtl">מותר</span>.</p>',
  '<p>Some other contributing factors that permit pushing a carriage are that the holes in the ground are unintentional (<span lang="he" dir="rtl">אינו מכוין</span>), not beneficial (<span lang="he" dir="rtl">מקלקל</span>), and created in an abnormal manner (<span lang="he" dir="rtl">כלאח״י</span>), and that the earth itself may be considered like loose sand that does not remain in place (<span lang="he" dir="rtl">כעין עפר תיחוח</span>).</p>',
  '<p>Rav Shmuel Kamenetzky (<i>Kovetz Halachos</i>, <i>Shabbos</i> pg. 1002) concurs with this ruling.</p>'
].join("");

var SHEET_118_BODY = [
  '<p class="q">Q: Is it <span lang="he" dir="rtl">מותר</span> for a woman to drink wine of <i>Havdalah</i> on <span lang="he" dir="rtl">מוצאי שבת</span>?</p>',
  '<p>A: The <i>Magen Avraham</i> (<i>OC</i> 296:4) quotes a <span lang="he" dir="rtl">שלה הקדוש</span> that writes that women should not drink from <span lang="he" dir="rtl">הבדלה</span> wine.</p>',
  '<p>- The accepted reason behind this is that the <span lang="he" dir="rtl">עץ הדעת</span> / Tree of Knowledge, according to one explanation, was a grape vine (<i>Brochos</i> 40a). Chava squeezing grapes and giving them to Adam caused the fall of man. Therefore, it would not be correct for women who caused the <span lang="he" dir="rtl">ערבוב</span> between <span lang="he" dir="rtl">קודש</span> and <span lang="he" dir="rtl">חול</span> to then drink the wine of <i>Havdalah</i> which heralds the separation between <span lang="he" dir="rtl">קודש</span> and <span lang="he" dir="rtl">חול</span>.</p>',
  '<p>The truth is that there are a handful of other reasons for this custom, such as:</p>',
  '<p>- The 39 forbidden <span lang="he" dir="rtl">מלאכות</span> which <i>Havdalah</i> is coming to be <span lang="he" dir="rtl">מתיר</span> correspond to the 39 <span lang="he" dir="rtl">קללות</span> of the the <span lang="he" dir="rtl">נחש</span> which were caused by <span lang="he" dir="rtl">חוה</span>…..(<i>Bigdei Yesha</i> 4).</p>',
  '<p>- Women are <span lang="he" dir="rtl">ממשיך</span> with <span lang="he" dir="rtl">קדושת שבת</span> more then men, similar to what the Magen Avraham (299:15) writes that <span lang="he" dir="rtl">נשים</span> are <span lang="he" dir="rtl">נוהג</span> not to do certain things, such as sew, on <span lang="he" dir="rtl">מוצש״ק</span>.</p>',
  '<p>- An alternate <i>halachic</i> reason is that we are being mindful of the <span lang="he" dir="rtl">שיטה</span> that women are exempt from <i>Havdalah</i> (see <i>OC</i> 296:8). In this case, the “<i>Amens</i>” recited by women to the subsequent <i>brochos</i> which are made would constitute a <span lang="he" dir="rtl">הפסק</span> between the <span lang="he" dir="rtl">בורא פרי הגפן</span> and the drinking of the wine; hence they don’t drink (Rav Tzvi Pesach Frank, <i>Har Tzvi OC</i> 154:2 quoting Rav Isser Zalman Meltzer, <i>zt”l</i>).</p>',
  '<p>Therefore, writes Rav Shmuel Kamenetsky, <i>shlit”a</i> (<i>Kovetz Halachos</i>, <i>Shabbos</i> pg. 727), the <span lang="he" dir="rtl">קפידה</span> of women not taking part in the <span lang="he" dir="rtl">כוס של הבדלה</span> is <span lang="he" dir="rtl">שייך</span> even when not using wine, but also <span lang="he" dir="rtl">חמר מדינה</span>, any other beverage.</p>',
  '<p>However, there is no actual Halachic prohibition here; rather, it is a <span lang="he" dir="rtl">מנהג</span> for women to avoid drinking <i>Havdalah</i> wine for <i>Kabbalistic</i> reasons. Therefore, if no one else can make <i>Havdalah</i> for her (<i>OC</i> 296:8) or in a scenario where <span lang="he" dir="rtl">יום טוב</span> falls out on <span lang="he" dir="rtl">מוצאי שבת</span>, says Rav Moshe Heinemann <i>shlit”a</i>, it is fine for her to drink it.</p>',
  '<p>Rav Shmuel adds from the <span lang="he" dir="rtl">חות יאיר</span> (<i>Mekor Chaim</i> 296:1) that once the <span lang="he" dir="rtl">יין</span> is poured back in the bottle, there is no issue at all to drink from the wine, even if it’s the <span lang="he" dir="rtl">רוב</span>, since the whole <span lang="he" dir="rtl">מנהג</span> is not to drink from the <span lang="he" dir="rtl">כוס הבדלה</span> and it’s no longer applicable.</p>',
  '<p>The idea that a woman who drinks <i>Havdalah</i> wine will grow unwanted facial hair is purely an urban legend and myth; there are absolutely no traditional Jewish sources that state drinking the wine causes hair growth.</p>',
  '<p>With little girls at home who like to taste leftover Havdalah wine like their brothers, I asked Rav S Y Breslaur, <i>zt”l</i>, years ago, who recommended that I pour a little fresh wine from the bottle and not disregard <span lang="he" dir="rtl">מנהג ישראל</span>.</p>',
  '<p class="q">Q: If the flower vase falls and spills, is there anything that can be done about it on Shabbos or Yom Tov?</p>',
  '<p>A: What to do when the floral arrangement quickly turned into a floor-al arrangement?!</p>',
  '<p>Regardless of whether the flowers have already opened or are still closed, one cannot add water on Shabbos. There are several reasons brought for this in the Rishonim:</p>',
  '<p>1) It appears as if one is watering plants and causing them to grow (<span lang="he" dir="rtl">רבינו חננאל</span>).</p>',
  '<p>2) It involves <i>tircha</i> / bother or hassle (Rashi).</p>',
  '<p>On Yom Tov though, writes Rav Shmuel Kamenetsky, <i>shlit”a</i> (<i>Kovetz Halachos</i> pg.124, based on the <i>Aruch Hashulchan OC</i> 654:2) if not all the water emptied, it is permitted to add up to 50% of fresh water to flowers that have already opened.</p>',
  '<p class="q">Q: There seems to be a <i>minhag</i> to consume dairy over Shavous. Is there a specific meal at which dairy should be eaten?</p>',
  '<p>A: Let’s milk this one for all it’s worth. We butter not fool around!</p>',
  '<p>The Rama (<i>OC</i> 494:3) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">בכמה מקומות נוהגין לאכול מאכלי חלב ביום ראשון של שבועות.</p>',
  '<p>There are numerous reasons given for the custom of eating <span lang="he" dir="rtl">״כי הרבה</span> dairy on Shavous as the <i>Shulchan Aruch HaRav</i> writes <span lang="he" dir="rtl">טעמים אמרו עליו״</span></p>',
  '<p>Here are a few of them:</p>',
  '<p>- The Rama himself explains this custom as a <span lang="he" dir="rtl">זכר</span> to the <span lang="he" dir="rtl">שתי הלחם</span> / two loaves which were brought and offered on <span lang="he" dir="rtl">שבועות</span>. One is permitted to begin a meal with dairy and, after rinsing out his mouth and washing/inspecting one’s hands, he may eat meat. However, bread that was on the table when <span lang="he" dir="rtl">חלב</span> was served should not be used with <span lang="he" dir="rtl">בשר</span> (<i>YD</i> 89:4). Thus, by beginning the meal with milchigs and ending it with fleishigs, one is forced to use two different breads, a remembrance of the <span lang="he" dir="rtl">שתי הלחם</span>.</p>',
  '<p>- The <i>Mishna Berurah</i> (494:12) brings that when the <span lang="he" dir="rtl">אידין</span> returned home after receiving the <span lang="he" dir="rtl">תורה</span>, they were bound for the first time by <span lang="he" dir="rtl">הלכות כשרות</span>. Therefore, they could not eat meat, for that entails preparing a proper <span lang="he" dir="rtl">שחיטה</span> knife, removing the <span lang="he" dir="rtl">חלבים</span> and the <span lang="he" dir="rtl">גיד הנשה</span>, salting it, and securing kosher <span lang="he" dir="rtl">כלים</span> for cooking. They chose instead to simply eat dairy, which is naturally <span lang="he" dir="rtl">כשר</span> if it flows out of a kosher species. As a commemoration of this, we eat <span lang="he" dir="rtl">חלבי</span> on Shavous.</p>',
  '<p>- <i>Be’er Heitiv</i> suggests, based on the <span lang="he" dir="rtl">מדרש</span>, that <span lang="he" dir="rtl">משה רבינו</span> was victorious over the <span lang="he" dir="rtl">מלאכים</span> and accepted the <span lang="he" dir="rtl">תורה</span> on behalf of <span lang="he" dir="rtl">כלל ישראל</span> due to the proof that the angels ate milk together with meat when visiting <span lang="he" dir="rtl">אברהם אבינו</span>.</p>',
  '<p>- Rav MM of Ropshitz focuses on the Hebrew word for milk, <i>chalav</i> / <span lang="he" dir="rtl">חלב</span>, that has a numerical value of 40.This corresponds to the number of days <span lang="he" dir="rtl">משה רבינו</span> remained on <span lang="he" dir="rtl">הר סיני</span> receiving instruction in the entire Torah.</p>',
  '<p>Others emphasis that there were 40 generations from Moshe <i>Rabbeinu,</i> who recorded the Torah, until the generation of <span lang="he" dir="rtl">רבינא ורב אשי</span>, who wrote the final version of <span lang="he" dir="rtl">תורה שבעל פה</span>, the Talmud.</p>',
  '<p>Furthermore, it alludes to the Gemara which starts and ends with the letter <i>mem</i>.</p>',
  '<p>- <i>Kol Bo</i> writes that this <i>minhag</i> is based on the fact that the Torah is likened to both milk and honey, as it says in <i>Mishlei</i> 4:11, <span lang="he" dir="rtl">דבש וחלב תחת לשונך</span>.</p>',
  '<p>- <i>Imrei Noam</i> says that even though man cannot live on just bread and water, a <span lang="he" dir="rtl">נס</span> occurs at childbirth in that the milk of the mother can provide her newborn with all the nutrients that he needs. Torah is like milk in that it encompasses within it all the sustenance and spiritual nourishment that the soul needs to be vibrant and grow. Thus the milk food of <span lang="he" dir="rtl">שבועות</span> alludes to the Torah itself!</p>',
  '<p>- <i>Mateh Moshe</i> understands the source of the <span lang="he" dir="rtl">מנהג</span> to be the <span lang="he" dir="rtl">ראשי תיבות</span> of <span lang="he" dir="rtl">מנחה <b>ח</b>דשה <b>ל</b>הם <b>ב</b>שבועותיכם</span>, which spells out <span lang="he" dir="rtl">חלב</span>.</p>',
  '<p>- <i>Medresh Pinchas</i> writes that really we should be making a <span lang="he" dir="rtl">סיום</span> / celebration on the <span lang="he" dir="rtl">גמר מצוה</span>, of completing the counting the <i>Omer</i>. However, if we are eating anyways a fleishige <span lang="he" dir="rtl">סעודה</span> due to <span lang="he" dir="rtl">יום טוב</span>, it won’t be recognizable or discernible, rather interpreted as a regular holiday meal. We therefore do something unusual and eat a festive dairy <i>seuda</i>!</p>',
  '<p>In my house growing up, there was this common refrain (perhaps a half a joke) that if you forget to count one night and can no longer make a <span lang="he" dir="rtl">ברכה</span>, you lose your piece of cheesecake on Shavous. In short, it needs to be earned. As a result, each one of us were incentivised not to remind anybody else to count <span lang="he" dir="rtl">ספירת העומר</span>, since this way the remaining siblings would get a larger piece of the pie (also, only a half of joke)!</p>',
  '<p>However, based on this <i>Medresh Pinchas</i>, the correlation between counting / performing the <i>mitzvah</i> fully and eating dairy is a lot closer than one may have thought!</p>',
  '<p>- Others give a very practical explanation by proposing that dairy is a lighter meal than meat. Therefore, it makes sense to go easy on the stomach if one plans to stay up the whole night learning!</p>',
  '<p>Bottom line, different families have diverse customs as to how and when to eat dairy. It may very well hinge on what the underlying rationale behind this <span lang="he" dir="rtl">מנהג</span> is.</p>',
  '<p>By some it’s the first night only (easier to stay up the whole night, <i>siyum</i> on <span lang="he" dir="rtl">ספירת העומר</span>), by others it’s by the first day <span lang="he" dir="rtl">סעודה</span> (when they actually received the Torah and didn’t have what to eat, etc.). Some actually have a small dairy <i>Kiddush</i>, followed by a meat meal or actually split their meal (<i>Shtei Halechem</i>), while others (like the old Cincinnatians) eat milchigs all the meals.</p>',
  '<p class="q">Q: Should one read the <span lang="he" dir="rtl">תיקון ליל שבועות</span> or spend time learning <span lang="he" dir="rtl">משניות/גמרא</span> (<i>Torah Sh’baal Peh</i>) Shavuos night?</p>',
  '<p>A: It seems like there were <span lang="he" dir="rtl">גדולי אחרונים</span> throughout the generations who spent time reading and encouraging others to read the <i>Tikkun.</i> (<i>Pri Megadim, Yesod Shoresh Va’avoda, Chasam Sofer</i>. See <i>Kaf HaChaim</i> that brings <i>Kabbalistic</i> reasons based on the <i>Arizal</i> and <i>Zohar</i> to spend the night going through the <i>Tikkun.</i>) Others felt that the <span lang="he" dir="rtl">עיקר</span> learning on Shavous night should be in <span lang="he" dir="rtl">תורה שבעל פה</span> (the <i>Shlah Hakososh, Seder Hayom, Yeshuas Yaako</i>v and <i>Shulchan Aruch HaRav</i>). Therefore, if it is your family <span lang="he" dir="rtl">מנהג</span>, you definitely can choose to follow this custom.</p>',
  '<p>Rav Shmuel Kamenetsky, <i>shlit”a</i>, told me that even in yeshivah where everybody else is learning Gemara, there is no concern of deviating from the <span lang="he" dir="rtl">מנהג המקום</span> or <span lang="he" dir="rtl">יוהרא</span>!</p>',
  '<p>There was an interesting exchange and disagreement between the Vilna Goan and the Dubno Maggid on this topic.</p>',
  '<p>The Dubno Maggid (R’ Yaakov Kranz 1740-1804) once spent <span lang="he" dir="rtl">שבועות</span> night learning in the <span lang="he" dir="rtl">בית מדרש</span> of the Vilna Gaon. The Gaon followed the custom of reciting <i>Tikkun Leil Shavuos</i>, covering selections from all areas of Torah, while the Dubno Maggid learned a single <span lang="he" dir="rtl">גמרא</span> throughout the night.</p>',
  '<p>When the Gaon asked why he did not recite the <i>Tikkun</i>, the Dubno Maggid answered with a <i>mashal</i>. A poor man once saw a carpet salesman surrounded by eager customers purchasing carpets from a sample book. Thinking the sample book itself was the business, he obtained one and tried selling the swatches as actual carpets. The customers laughed and explained that the samples only had value because the salesman possessed a warehouse full of merchandise to back them up.</p>',
  '<p>“So too,” said the Dubno Maggid, “when the Gaon recites the <i>Tikkun</i>, each passage represents an entire ‘warehouse’ of Torah knowledge behind it. But for me, merely reading the samples without possessing the breadth of Torah behind them would be meaningless.”</p>',
  '<p>Rabbi Shimshon Pincus, <i>zt”l</i>, explains, however, that even for those who are far from the level of the Vilna Gaon, reciting the <i>Tikkun</i> serves a powerful purpose. By traveling through all areas of Torah on the night of <span lang="he" dir="rtl">מתן תורה</span>, a person expresses a sincere yearning to connect to the entirety of <span lang="he" dir="rtl">תורה</span>. Shavuos is a time not only to celebrate receiving the Torah, but to reaffirm our <span lang="he" dir="rtl">שאיפות</span> / aspirations for growth in Torah, aspirations that must ultimately be supported by action.</p>'
].join("");

var SHEET_117_BODY = [
  '<p class="q">Q: Can one drink a cup of water or juice that was left out overnight?</p>',
  '<p>A: “Leaving a drink out overnight isn’t laziness; it’s just practicing extreme patience until it reaches the perfect, room-temperature state of ‘why bother getting up?’”</p>',
  '<p>“I left a glass of water out overnight. Now I have a roommate, three dust bunnies, and a minor ecosystem.”</p>',
  '<p>The <span lang="he" dir="rtl">חכמים</span> instituted several practices because of the perceived dangers they entailed. One example, which is mentioned in a <i>Mishna Terumos</i> (8:4) and <i>Meseches Nidda</i> (17a), is <span lang="he" dir="rtl">מים מגולים</span>, which is the <span lang="he" dir="rtl">איסור</span> of drinking water that was uncovered. Back in the day, poisonous snakes and reptiles were found even in populated areas. There was a fear that perhaps a snake may have drunk from an uncovered vessel that was left unsupervised and injected venom into its contents while drinking from it.</p>',
  '<p>The liquids that are subject to this <span lang="he" dir="rtl">הלכה</span> are honey, milk, water, water-based beverages, and uncooked wine (see <i>Chullin</i> 49b &amp; <i>Avoda Zara</i> 30a-b).</p>',
  '<p>The Rambam (<i>Hilchos Rotzeach</i> 11:5) writes that in general one who disregards and flagrantly violates the health <span lang="he" dir="rtl">דינים</span> of <span lang="he" dir="rtl">חז״ל</span> and willingly endangers himself is liable for <span lang="he" dir="rtl">מכת מרדות</span>.</p>',
  '<p>However, Tosfos (<i>Avoda Zara</i> 35a) writes that the ban on consuming <i>mashkim megulim</i> no longer applies, since nowadays snakes are not commonly found in our residential areas, let alone in our houses. Tosfos explains (as well as the Taz <i>YD</i> 116-1) that although enactments of <span lang="he" dir="rtl">חז״ל</span> are generally <span lang="he" dir="rtl">לא פלוג</span> / unequivocal, this situation is different in that they never made the <span lang="he" dir="rtl">גזירה</span> in places where <span lang="he" dir="rtl">נחשים</span> are uncommon.</p>',
  '<p>It is interesting that the Rambam (<i>Hil. Rotzeach</i> 11:5-16), Tur (<i>YD</i> 116:1) and others, write comprehensive lists of the rules of <span lang="he" dir="rtl">גילוי</span> and conclude with this point. However, <i>Shulchan Aruch</i> (ibid.) doesn’t even write the details and just says that it’s no longer applicable.</p>',
  '<p class="he-quote" lang="he" dir="rtl">משקים שנתגלו אסרום חכמים דחיישינן שמא שתה נחש מהם והטיל בהם ארס<br>ועכשיו שאין נחשים מצויים בינינו מותר ע״כ</p>',
  '<p>See Pri Chadash <i>YD</i> 116:1, who wants to suggest that in Morocco and Yerushalayim snakes are not uncommon and one should be <span lang="he" dir="rtl">מחמיר</span> on this topic. Especially since one can so easily avoid <span lang="he" dir="rtl">משקים מגולים</span>, there is little justification to discount <span lang="he" dir="rtl">תקנת חז״ל</span>. He writes that, in fact, an entire family in Egypt got sick since they were not careful with <i>mayim megulim</i>! The Chida as well (<i>Shiyurei Bracha YD</i> 116:3) is <span lang="he" dir="rtl">מעיד</span> that the <span lang="he" dir="rtl">מנהג</span> was to be stringent in <span lang="he" dir="rtl">ארץ ישראל</span>.</p>',
  '<p>Rav Moshe Heinmann, <i>shlit”a,</i> has told me that <span lang="he" dir="rtl">מעיקר הלכה</span> one can be <span lang="he" dir="rtl">מיקל</span> [this seems to be the how the <i>Mishna Brurah</i> (<i>OC</i> 160:3) comes out as well]; however, there are some that take these <span lang="he" dir="rtl">הלכות</span> very seriously. After all, <span lang="he" dir="rtl">חמירה סכנתא מאיסורה</span>.</p>',
  '<p>The <i>Pischei Teshuvah</i> writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">עיין בשל״ה הקדוש דמכל מקום שומר נפשו ירחק מזה….,,,ובהנהגת החסיד<br>הגר״א ז״ל כתוב ג״כ שהיה נזהר בזה מאד בדבר זה עייש. ולכן הרוצה להיזהר<br>יעיין כל הדינים בטור.</p>',
  '<p>The Vilna Goan (<i>Maseh Rav</i> 95 &amp; mentioned in <i>Pischei Tehsuvah</i> above) is of the opinion that these <i>halachos</i> do apply today. Even if it’s true, there may have been mystical considerations and hidden reasons for the enactment that they did not divulge and, therefore, the <i>halachos</i> of <i>mayim megulim</i> are still relevant and should continue to be observed. It is well known that the <span lang="he" dir="rtl">חזון איש</span> and Steipler Goan were exceedingly <span lang="he" dir="rtl">זהיר</span> in these <span lang="he" dir="rtl">הלכות</span>.</p>',
  '<p>It is interesting to note that even those who are careful and strict in this area will still not avoid using uncovered water for <span lang="he" dir="rtl">נטילת ידים</span> (<i>MB OC</i> 160:23).</p>',
  '<p>Additionally, drinks that are left in a refrigerator, loosely covered with a napkin or paper plate, or near a pot that was on the stove steaming, are permitted.</p>',
  '<p>“Unsupervised” means that the beverage was left completely alone, if someone, even a baby was in the room, then you are fine.</p>',
  '<p>Even though the issue of <span lang="he" dir="rtl">מים מגולים</span> is applicable even if it’s left alone for a few minutes, I saw in <i>Meseches Derech Eretz</i> (11) and <i>Tzava’as R’ Eliezer Hagadol</i> 62, quoted by R’ Chaim Kanievsky, <i>zt”l</i>, in <i>Shemiras Nefesh,</i> that there is an addional <span lang="he" dir="rtl">ענין</span> / advisory against drinking beverages that were left uncovered and unsupervised overnight. This is why you’ll find some people who are only <span lang="he" dir="rtl">מקפיד</span> on <span lang="he" dir="rtl">לינת לילה</span>.</p>',
  '<p>When the Rosh Yeshivah of BMG, Rav Malkiel Kotler, <i>shlit”a</i>, visited Cincinnati for the Kollel’s 30th year he was seated at a nicely set table in which the glasses were filled with water. He was very nervous that the pre-poured glasses were <span lang="he" dir="rtl">מים מגולים</span> and wanted it spilled out. He commented that often at <span lang="he" dir="rtl">שמחות</span> one cannot even refill one’s cup from the pitcher in the middle of the table, since it would have the same problem. Perhaps he adopted this stringency while learning in Brisk or living in Bnei Brak for a number of years.</p>',
  '<p>Whether you are coming from <i>halacha</i> or simply don’t prefer water, a humorous but practical way that I have witnessed to dispose of it at a wedding without standing up is to nonchalantly pour the water into the bouquet of flowers situated in the middle of the table. There is nothing more frustrating than returning to your seat a few minutes later and seeing that an avid waiter took the initiative and refilled your glass!</p>'
].join("");

var SHEET_116_BODY = [
  '<p class="q">Q: Is <span lang="he" dir="rtl">תחנון</span> recited in the Mincha prior to <span lang="he" dir="rtl">פסח שני</span>? How about the seven days of <span lang="he" dir="rtl">תשלומים</span> / compensation after the Yom Tov of <span lang="he" dir="rtl">שבועות</span>?</p>',
  '<p>A: While we had the <span lang="he" dir="rtl">בית המקדש</span>, if a person was unable to bring the <span lang="he" dir="rtl">קרבן פסח</span> on <span lang="he" dir="rtl">י״ד ניסן</span>, there was a make-up date a month later on the 14th of <span lang="he" dir="rtl">אייר</span>, when the sacrifice could be brought. This day is known as Pesach Sheini / the second Pesach. Back then it was clearly treated as a minor <span lang="he" dir="rtl">יום טוב</span>.</p>',
  '<p>Nowadays, when we don’t have the <i>Korban Pesach</i>, what is its status?</p>',
  '<p><i>Shulchan Aruch</i> (<i>OC</i> 131) lists all the days that we don’t say <i>Tachanun,</i> and Pesach Sheini, as well as the days following <span lang="he" dir="rtl">שבועות</span>, are not mentioned. Pesach Sheini seems not to be brought by any of the <span lang="he" dir="rtl">נושא כלים</span> and is omitted by the <i>Chayei Adam, Kitzur Shulchan Aruch</i>, and <i>Mishna Berurah</i>.</p>',
  '<p>This was the practice of the Chazon Ish, the real Litvish, and of course the Yekkis, who seem to always look for opportunities to say <i>Tachanun</i>! (I heard someone joke that the Yekkis are typically so organized and precise that a second chance was never relevant or needed for them, for they would work out to be present and time their <span lang="he" dir="rtl">טומאה</span> accordingly!)</p>',
  '<p>The <i>sefer Netei Gavriel</i> (<i>Pesach</i> pg. 326) brings that this was one of the big <span lang="he" dir="rtl">טענות</span> of the <span lang="he" dir="rtl">מתנגדים</span> in the year <span lang="he" dir="rtl">תקל״ב</span> on the <span lang="he" dir="rtl">חסידים</span> that they don’t recite <span lang="he" dir="rtl">תחנון</span> and make <span lang="he" dir="rtl">ריבוי סעודה</span> even when it falls out on <span lang="he" dir="rtl">תענית בה״ב</span>!</p>',
  '<p>On the other hand, many point to the fact that the Gemara (<i>Chulin</i> 129b) records 35 days when fasting and eulogies are prohibited based on <span lang="he" dir="rtl">מגילת תענית</span>, and <span lang="he" dir="rtl">פסחא זעירא</span> / Pesach Sheini is included. It seems like it was a special day for everyone, not just those bringing the <span lang="he" dir="rtl">קרבן</span>. Whether it was <span lang="he" dir="rtl">בטל</span> after the <span lang="he" dir="rtl">חורבן בית</span> like many others featured in <i>Megillas Taanis</i>, or retains its status as a Yom Tov since it commemorates a Biblical event, is debatable.</p>',
  '<p>Amongst the <span lang="he" dir="rtl">אחרונים</span>, the <i>Siddur HaShla, Elya Rabba, Siddur Yaavatz, Sharei Efraim,</i> and others do add Pesach Sheini to the list of days when <i>Tachanun</i> is omitted.</p>',
  '<p>The <i>Aruch Hashulchan</i> himself (<i>OC</i> 131:12) writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">ויש מקומות שאין נופלים אחר שבועות שבעה ימים, מפני שיש לחגיגתו תשלומים כל<br>שבעה. ופסח שני לא חשבו, והוא פלא!</p>',
  '<p>He considers it a <span lang="he" dir="rtl">פלא</span> that Pesach Sheini was not incorporated into the list!</p>',
  '<p>Perhaps this discussion is hinged on a <span lang="he" dir="rtl">מחלוקת</span> of <span lang="he" dir="rtl">תנאים</span> mentioned in the Gemara (<i>Pesachim</i> 93a) whether a <span lang="he" dir="rtl">גר</span> who converts after Pesach but before the 14th of Iyar can bring the Pesach Sheini or not. The Gemara suggests that the crux of the disagreement is whether <span lang="he" dir="rtl">פסח שני</span> is a <span lang="he" dir="rtl">רגל בפני עצמה</span> / an independent holiday or a <span lang="he" dir="rtl">תשלומים</span> / makeup……</p>',
  '<p>Rabbi Dovid Heber, <i>shlit”a</i>, shared with me that this <span lang="he" dir="rtl">שאלה</span> was debated in the early days of Ner Yisroel. Rabbi Dovid Kronglas, <i>z”l,</i> felt strongly that we should treat <span lang="he" dir="rtl">פסח שני</span> no differently then <span lang="he" dir="rtl">תשלומים</span> after Shavous, which are both makeup days for offerings not brought, and <span lang="he" dir="rtl">מנהג אשכנז</span> was to say <span lang="he" dir="rtl">תחנון</span>. Rav Yaakov Ruderman, <i>zt”l</i>, was of the opinion that <i>Tachanun</i> should not be said!</p>',
  '<p>In the <span lang="he" dir="rtl">לוח עזרת תורה</span>, they play it safe and write</p>',
  '<p class="he-quote" lang="he" dir="rtl">פסח שני, יש נוהגים שלא לומר בו תחנון, וכן במנחה שלפניו</p>',
  '<p>Bottom line, it seems that most places today do not say <i>Tachanun</i> during the day of <span lang="he" dir="rtl">י”ד</span>, but do recite it the Mincha of <span lang="he" dir="rtl">י״ג</span>. Therefore, that would be the best practice absent of any known Shul <i>minhag</i>!</p>',
  '<p>Though this may appear puzzling at first, the logic behind such a practice is as follows. Considering Pesach Sheini itself is a <span lang="he" dir="rtl">ספק</span> with no clear consensus, let’s not push and extend it to the day prior. Also, the whole <span lang="he" dir="rtl">חשיבות</span> of the day is the bringing of the <i>Korbon Pesach</i>, which did not happen until the afternoon of 14th. Therefore that morning would be <span lang="he" dir="rtl">זמן לפניו</span>, not the evening before. (Similar to the Mincha before Erev Rosh Hashana and Erev Yom Kippur in which we say <i>Tachanun.</i>)</p>',
  '<p>Then again, there are <span lang="he" dir="rtl">חסידים</span> who take this one step further and skip <i>Tachanun</i> even on <span lang="he" dir="rtl">ט״ו אייר</span>, since the sacrifice was eaten only at night, which is technically the next day!</p>',
  '<p>In regard to the <span lang="he" dir="rtl">שבעת ימי תשלומים</span> following Shavous, it appears to be split down the middle. Many shuls were influenced and adopted (at least in this regard) the customs of the <span lang="he" dir="rtl">חסידים</span> and therefore, without asking, there is no way to ascertain what a particular shul does, unless you want to be surprised!</p>',
  '<p>Rabbi Yisroel Reisman, <i>shlit”a</i>, says over that it’s impossible to describe to a <span lang="he" dir="rtl">גוי</span> the <span lang="he" dir="rtl">גישמאק</span> of hearing a clop on the shtender after <span lang="he" dir="rtl">חזרת הש״ץ</span> on a Monday or Thursday!</p>',
  '<p>(Though I never spoke to him about this, I would assume that what he probably meant was that the omission of <i>Tachanun</i> announces and proclaims that it is a Yom Tov and reason to rejoice.)</p>',
  '<p>To demonstrate this idea of the many different <span lang="he" dir="rtl">מנהגים</span> within <span lang="he" dir="rtl">כלל ישראל</span> regarding whether or not to recite <span lang="he" dir="rtl">תחנון</span>, Rabbi Dovid Heber, <i>shlit”a</i>, once shared with me a fascinating personal experience from many years ago.</p>',
  '<p>It took place during the week of his <span lang="he" dir="rtl">שבע ברכות</span>. In most <span lang="he" dir="rtl">מנינים</span> where he davened, several <span lang="he" dir="rtl">מתפללים</span> warmly offered him after davening a “Shkoyach” for “freeing” them from <span lang="he" dir="rtl">תחנון</span>. During that week, he traveled to Washington Heights to spend time with his wife’s grandfather, Opa Presburger, and to attend a Sheva Brochos made in their honor. The next morning, while davening <span lang="he" dir="rtl">שחרית</span> at the “late” 6:10 AM <span lang="he" dir="rtl">מנין</span> of Kehillas Yaakov, the <span lang="he" dir="rtl">גבאי</span> approached him during <span lang="he" dir="rtl">חזרת הש״ץ</span> and said in his heavy German accent:</p>',
  '<p>“We Yekkis follow the opinion of the <span lang="he" dir="rtl">רמ״א</span> that only a <span lang="he" dir="rtl">חתן</span> on the actual <span lang="he" dir="rtl">יום חופתו</span> exempts the <span lang="he" dir="rtl">ציבור</span> from <span lang="he" dir="rtl">תחנון</span>. However, just to be sure, please step outside the shul until <span lang="he" dir="rtl">קריאת התורה</span>.”</p>',
  '<p>Though somewhat taken aback at being asked to leave, he respectfully complied.</p>',
  '<p>On the return trip to Baltimore, they stopped at a shtiebel in Boro Park to “chap” a <span lang="he" dir="rtl">מנחה</span>. After informing them that he was a <span lang="he" dir="rtl">חתן</span>, he was told in a Chassidishe broken English:</p>',
  '<p>“First of all, we usually do not say <span lang="he" dir="rtl">תחנון</span> at <span lang="he" dir="rtl">מנחה</span> anyway. Second, we are now in the <span lang="he" dir="rtl">שבעת ימי המילואים</span> before <span lang="he" dir="rtl">חודש ניסן</span> so <span lang="he" dir="rtl">תחנון</span> would be omitted regardless!”</p>',
  '<p>In short: in one shul he received a heartfelt “thank you,” in a second shul he was politely asked to leave, and in a third they essentially told him, “We don’t need you!”</p>'
].join("");

var SHEET_115_BODY = [
  '<p class="q">Q: Why do some pronounce <i>Meseches Beitza</i> as <i>Meseches Beiya</i>?</p>',
  '<p>A: The earliest source for the <span lang="he" dir="rtl">מנהג</span> to use the term “<span lang="he" dir="rtl">ביעה</span>” instead of “<span lang="he" dir="rtl">ביצה</span>” is the Maharshal (<i>Yam Shel Shlomo, Bava Kama</i> 4:11), which is subsequently brought in the <i>Shla HaKadosh</i> (<i>Sha’ar Ha’osiyos</i>, 300) and the <i>Magen Avraham</i> (<i>Siman</i> 156), who writes:</p>',
  '<p class="he-quote" lang="he" dir="rtl">וז״ל כלל גודל הוא בזה שיזהר אדם בדיבורו כמו במעשיו ועוד<br>יותר, שאפילו על המותר לומר, מדקדק הקב״ה במי שמוציא בלשון<br>יפה מנופה כסולת נקייה, כדאיתה בפ״ק דפסחים. ולמוד ממדותיו<br>של הקב״ה שעקר ח׳ אותיות שכתב ״אשר איננה טהרה״ ולא כתב<br>״הטמאה״, ואע״פ שאין זה מגונה ממש וכמה פעמים נאמר טמאה<br>בתורה, אפ״ה הראה הקב״ה בכבודו מידת ענוה לבשר ודם שילמד דרך<br>ארץ ויוסיף לקח לעיין בכל מילה. <b>ומ״ה קיבלתי מן הראשונים שהיו</b><br><b>נזהרים שלא לומר ביצה אלא ביעה וכל כה״ג</b></p>',
  '<p>Based on the Gemara in the beginning of <i>Pesachim</i> that one should always talk in a refined manner and maintain the highest purity of speech “the earlier generations were careful not to say the word <i>beitza</i> in the Gemara which connotes the human reproductive organ, rather <i>beiya</i> (which is egg in Aramaic), steering clear of the male anatomy.”</p>',
  '<p>The Tiferes Yisroel (beginning of <i>Beitza</i> or is it <i>Beiya</i>?!) challenges the explanation of the Maharshal since both are the same words, just in different languages. What is there to gain by using the Aramaic form of the word? It can’t be that Aramaic is considered more pure that <span lang="he" dir="rtl">לשון הקודש</span>! Furthermore, the <span lang="he" dir="rtl">תורה</span> itself used the word <span lang="he" dir="rtl">ביצה</span> in <i>Devarim</i> 22:6. Based on these questions, the Tiferes Yisroel offered his own explanation of the <i>minhag</i> based on a Gemara <i>Sanhedrin</i> 5b where a <i>halachic</i> misunderstanding took place between <i>mei beitzim</i> (egg water) and <i>mei betza’im</i> (swamp water).</p>',
  '<p>Looking around, it appears that there are many who entirely refute this <i>minhag</i> mentioned in the Maharashal. See Iyei Hayam (cited on the <span lang="he" dir="rtl">ליקוטים</span> on <span lang="he" dir="rtl">משניות</span>) who, after asking some of the previous questions, points out that the <span lang="he" dir="rtl">תנאים</span> use the word “<i>beitza</i>” and obviously didn’t have</p>',
  '<p>a problem with it. He concludes that he asked Rav Avraham Ben HaGra who told him that the Vilna Gaon did not accept the Maharshal’s opinion.</p>',
  '<p>It is fascinating that <span lang="he" dir="rtl">רבינו חננאל</span> writes a short poem printed at the beginning of every <span lang="he" dir="rtl">מסכת ביצה</span>, where he rhymes the word <i>eitza</i> with <i>beitza</i>.</p>',
  '<p class="he-quote" lang="he" dir="rtl">“אתחיל מסכת ביצה, בעזרת גדול העצה”</p>',
  '<p>Perhaps less well known is that the <span lang="he" dir="rtl">פני יהושוע</span> writes a similar rhyme and does the same thing. This would seem to indicate that both of them pronounced the name of the <i>Mesechta “Beitza.”</i></p>',
  '<p>Interestingly, the <i>Sharei Teshuvah</i> (152:6) writes that in his times the word <span lang="he" dir="rtl">ביעה</span> was used when referring to the male anatomy. Thus, the word <span lang="he" dir="rtl">ביצה</span> is preferred even according to the Maharshal.</p>',
  '<p>Ultimately, the <span lang="he" dir="rtl">שדי חמד</span> wrote that the <i>minhag</i> of Sefradim is to pronounce the word <i>beitza</i> while the Ashkenazim say <i>beiya</i>. There may be a distinction between the Chassidish <i>olam</i> (<i>beiya</i>) vs. the Litvish <i>olam</i> (<i>beitza</i>), because the Gra disagrees with the Maharshal (see <i>Orchos Rabeinu</i> 4:179).</p>',
  '<p>When Rav Moshe Heinemann, <i>shlit”a</i>, was asked on this <span lang="he" dir="rtl">ענין</span>, he replied, “Call it whatever you want, as long as you learn it well!”</p>',
  '<p class="q">Q: Can I purchase cut up fruit without a hechsher?</p>',
  '<p>A: I honestly tried to make a few knife puns, but one was too edgy and the other just didn’t cut it!</p>',
  '<p>The Shach (<i>YD</i> 96:3) raises a concern that a knife may retain a fatty residue even after it has been washed or wiped clean. Accordingly, if a non-kosher knife is used to cut kosher food, there is a risk that this residual film can transfer onto the food.</p>',
  '<p>In fact, based on <i>Shulchan Aruch</i> (<i>OC</i> 451:3) and <i>MB</i> (ibid. 24), strictly speaking, many <span lang="he" dir="rtl">סכינים</span> can not be kashered since it is very difficult to remove the grime and food that gets stuck in the <span lang="he" dir="rtl">חיבורים וסדקים</span> joints / crevices between the blade and the knife. Additionally, <span lang="he" dir="rtl">חז״ל</span> instituted a method of cleaning called <span lang="he" dir="rtl">נעיצה בקרקע</span> / abrasive cleaning, whereby one thrusts the knife into</p>',
  '<p>the ground ten times. Though today, with the advent of steel wool and anti grease soap, many <span lang="he" dir="rtl">פוסקים</span> (see <i>Emes L’Yaakov YD</i> 89 note 38) are much more lenient, special attention is still needed when it comes to knives.</p>',
  '<p>The <i>Shulchan Aruch</i> (<i>YD</i> 96:1, 4) rules:</p>',
  '<p class="he-quote" lang="he" dir="rtl">מי לימוני״ש שמביאים העובדי כוכבים….מותרים...</p>',
  '<p class="he-quote" lang="he" dir="rtl">הגה: מפני שמביאים הרבה ביחד ואף אם נאסרו מקצתן שנחתכו<br>בראשונה עם סכין עכו״ם, נתבטלו באחרים הנחתכים אחר כן<br>שאינן נאסרים כי כבר נתבטל טעם הסכין בראשונים ולכן כולם<br>מותרים עייש</p>',
  '<p>With regard to fruit, we may generally assume that manufacturers or processors use dedicated utensils. Even if the knife is not specifically designated for fruit, when large quantities are being cut or sliced, we can assume that any non-kosher residue present on the blade is removed during the cutting of the / <span lang="he" dir="rtl">בטל</span> initial pieces. Those first pieces are considered nullified within the majority of the remaining fruit, .and therefore do not pose a concern</p>',
  '<p>One can argue that nowadays when so many people are vegetarians, they are even more careful to make sure that the knives are cleaned, or they have specific blades for large amounts of fruit cutting.</p>',
  '<p>Based on the above, Rav Moshe Heinemann, <i>shlit”a</i>, says (the <i>Ohel Yaakov</i> pg. 323 brings the same in the name of Rav Elyashiv, <i>zt”l</i>) that one can assume that the larger places have designated machinery and knives that cut up the fruit.</p>',
  '<p>I’ve also learned recently that a lot of the fruit sold in local supermarkets, such as Walmart, are not prepared on premises. Rather, it is shipped in by a large fresh food facility in Covington, KY, Taylor Farms, which makes things even better!</p>',
  '<p>I visited Krogers this week, where there is a large selection of freshly cut fruit that greets you as soon as you walk in, to see first-hand what goes on there. After speaking with several produce employees and taking a look behind the swinging doors, I learned that the fruit is washed, sliced, and packaged in-house.</p>',
  '<p>At the same time, I was impressed by the system they have in place to maintain proper separation. There is an independent franchise called SnowFruit, which handles the preparation of the cut up fruits and vegetables as well as the sushi in Kroger. The sushi is made behind its own counter, while the fresh fruit is handled in a separate room off to the side, designated exclusively for fruit preparation. There is no sharing of knives or workspace, minimizing any concern of cross-contamination.</p>',
  '<p>However, in a small gas station, non-kosher restaurant, or catered event, the fruit would not be permitted because the knives very likely are not dedicated for one product and they are not making nearly as much at once</p>',
  '<p>Rabbi Heinemann concludes by saying (based on <i>YD</i> 96:1) that if one ever finds himself in a questionable situation and unsure of what went on behind closed doors, one can always remove a thin slice (approximately one millimeter) of the watermelon where it was previously cut and then eat the rest of the watermelon.</p>',
  '<p>I went fishing as a 7-year-old child and caught a pretty large sunfish. The problem was that the hook was stubbornly stuck in the fish’s mouth and as much as I tried, I couldn’t free it up. A <span lang="he" dir="rtl">גוי</span> standing near us on the dock quickly pulled out his knife and successfully cut around the hook to help us out. When I got home, I remember proudly placing the fish on a plate and headed to our Rav, Rabbi Breslaur, <i>z”l</i>, to clarify whether there are any <i>halachic</i> issues with eating the fish. He recommended, similar to the above, that we remove a little bit around the area that came in contact with the non-kosher knife and then we can enjoy the rest!</p>',
  '<p>Something interesting I learned years ago while taking the Star-K Kashrus course is the deep connection chefs have with their knives during food preparation. Chefs become accustomed to a particular handle, blade size, sharpness, and weight, allowing them to work with speed, precision, and confidence. Without that familiarity, many feel completely out of their element. If you’ve ever watched a professional chef effortlessly dice an onion one-handed while barely looking, it’s a direct result of the comfort with the tools.</p>',
  '<p>Because of this attachment, there is a real concern that a chef might be tempted to bring along a personal knife, sometimes even discreetly, to a kosher event. It is therefore prudent to address this proactively. Have the conversation in advance and raise the issue yourself. In some cases, the knife can be properly cleaned and kashered. In others, a practical solution is to purchase the same model, keep it secured, and provide it for the chef’s use when working your event.</p>'
].join("");

var SHEET_114_BODY = [
  '<p class="q">Q: I would like to raise chickens and ducks and eventually eat their eggs. Can I assume that they are all kosher?</p>',
  '<p>A duck was about to cross the road when a chicken ran up to him and said, “Don’t do it, you’ll never hear the end of it!”</p>',
  '<p>Unlike with animals where the <span lang="he" dir="rtl">תורה</span> gives us two kosher signs, it must chew its cud (be ruminant) and it must have completely split or cloven hooves, the Torah lists (<i>Vayikra</i> 11 and <i>Devarim</i> 14) twenty-four non-kosher species of birds which are not <span lang="he" dir="rtl">כשר</span>, while the rest can be consumed. The issue is that we no longer know precisely to which species the Torah is referring. In fact, those who have visited or watched the Living Torah Museum will be surprised how numerous are the different opinions trying to identify each one of the 24!</p>',
  '<p>The Gemara (<i>Chullin</i> 59a) provides alternative <span lang="he" dir="rtl">סימנים</span> to ascertain whether a bird is kosher. However, Rashi (ibid. 62b) states that we do not rely on the Gemara’s criteria, and we eat only the few species of birds for which we have a <span lang="he" dir="rtl">מסורה</span> / oral tradition that attests to their kosher status. This is the opinion and <span lang="he" dir="rtl">מסקנה</span> of the Rama (<i>YD</i> 82:3) as well (though Sefardim may have more room to be lenient). Therefore, though no two <span lang="he" dir="rtl">עופות</span> look exactly the same, most breeds of birds that basically look similar to a chicken without significant differences among them are acceptable.</p>',
  '<p>In case you are wondering whether all chickens are identical or not, approximately 15 years ago I was at the Ohio State Fair and viewed over 2000 species of chickens that were on display. They come in all breeds, strains, colors, shapes, and sizes, some which will even make you laugh!</p>',
  '<p>At some point, when they start looking too strange, for example, are bald, have hair all the way down to their toes, have bushy hair instead of feathers or <i>peyos</i> down to the ground, also known as tussles, they become questionable and kashrus agencies will not certify them anymore.</p>',
  '<p>I once heard from Rabbi Heinemann, <i>shlit”a</i>, that when he was in Beis Medresh Govoha, the entire Yeshivah, 60-80 <i>bochurim</i>, were standing around a 20-foot table while someone stood on it holding a chicken while performing <i>kapparos</i> over all of them at once. Someone noticed that instead of having straight yellow feet with three toes, the chicken had some kind of spike that stuck out. Rav Ahron Kotler, <i>zt”l</i>, was unsure if there was a <span lang="he" dir="rtl">קבלה</span> on this type of chicken or not. So he called an elderly <span lang="he" dir="rtl">שוחט</span>, who assured him that they were slaughtering these types of chickens in Europe and that they were good!</p>',
  '<p>Several times I got my hands on non-standard, funny looking chickens and called Rabbi Chaim Loike, OU Rabbinical Coordinator (who has a PhD in birds and is a <i>talmid</i> of Rabbi Yisroel Belsky, <i>zt”l</i>) and have sent pictures to Rabbi Moshe Heinemann to rule on whether the <span lang="he" dir="rtl">עוף</span> and its <span lang="he" dir="rtl">ביצים</span> can be eaten or not!</p>',
  '<p>One can’t necessarily just rely on the name of the species as proof of a <i>mesora</i>. The <span lang="he" dir="rtl">שלו</span>, which in America they call “quail,” are completely different birds than the quail that they have in Europe. So even if you can confirm that they ate that quail back in the day, it says little about the <span lang="he" dir="rtl">כשרות</span> of the American quail. Due to the above concern, Rav Moshe Heinemann and the Star-K generally do not consider quail to be kosher because of the lack of universally accepted tradition for consumption. It is interesting to note that in a zoom <i>shiur</i> to the <i>Yungerlite</i>, Rabbi Loike claimed that there are 45 different species of quail and that the OU certifies just the Conturnix and Button quail.</p>',
  '<p>As an aside, one of the reasons why we lose the <i>mesora</i> is when the food is not eaten for convenient or practical reasons. The quail has very little meat and a lot of feathers. It is a real task for the plucking machines to clean them properly and then there is not much left afterwards. The costs end up being astronomical and most people simply aren’t interested.</p>',
  '<p>Bottom line, it is difficult to rely strictly on the name to confirm or break the <i>mesora</i>!</p>',
  '<p>There was a convention run by the OU called “The <i>Mesora</i> Dinner” several years ago with the goal of preserving, sharing, and documenting publicly the various birds, fish, locusts, etc., that were eaten in different countries.</p>',
  '<p>Though one <i>halachically</i> has the right to rely on the traditions of others, practically the tastiest and the most cost effective foods sell. Whether a pheasant, swan or mulard duck is fine or not is one discussion, but we have gotten used to the taste, convenience of the Cornish Cross for meat. This cross breed grows in 42 days, eats little, has few feathers, and produces a lot of tender meat. The White Leghorn, which is a prolific layer (320+ large eggs annually), has become industry standard. In short, there is a reason why we use what we use and typically they are cultivated through sustained programs involving cross-breeding of chickens which have the desired traits, as well as possible transplantation of specific genes.</p>',
  '<p>Ducks, though, are a different story; there are just a few breeds of ducks and geese for which there is a reliable <i>mesora</i>. In fact, there is a century-old dispute regarding Muskovy ducks. In 1860, Rabbi Yissochar Dov (Bernard) Ilowy,<i>z”l,</i> who was a <i>talmid</i> of the Chasam Sofer and later a Rabbi in Cincinnati, took a position as a rabbi in New Orleans. Upon his arrival, he found Jews eating Muskovy ducks. He felt there was no <span lang="he" dir="rtl">מסורה</span> allowing their consumption and forbade them. He corresponded with Rabbi Nathan Adler, Chief Rabbi of England, and Rabbi Shimshon Raphael Hirsch, <i>zt”l</i>, of Germany, both of whom agreed with his decision. Although other <i>poskim</i> disagreed and felt that the ducks were kosher, common practice in America is not to eat them.</p>',
  '<p>Thus, Pekin, Runner, and possibly Mallard ducks are kosher, as are White Embden and Grey Toulouse geese. Most do not accept Muscovy and Mulard ducks as kosher nowadays.</p>',
  '<p>Therefore, one who wants to hatch or raise ducks for meat/eggs, should not just purchase a variety or mixed species option, but, rather, should request/search for one of those mentioned above.</p>'
].join("");

var SHEET_113_BODY = [
  '<p class="q">Q: Do we insert <span lang="he" dir="rtl">אדיר אדירנו</span> in the <i>Mussaf Kedusha</i> on <span lang="he" dir="rtl">שבת</span> of <span lang="he" dir="rtl">חול המועד</span>?</p>',
  '<p>It appears that there are divergent <i>minhagim</i> on this topic!</p>',
  '<p>Artscroll, which famously tries so hard to keep almost everyone happy, writes in <i>Mussaf Kedusha</i> of both Succos and Pesach <i>machzorim</i> before the words of <i>Adir Adireinu</i>:</p>',
  '<p>“In some congregations the following is added on the Shabbos of <i>Chol Hamoed</i>.”</p>',
  '<p>So what should one do if there is no clear family or shul <i>minhag</i>?</p>',
  '<p>There is an interesting <i>Mishna Brurah</i> that writes (<i>OC</i> 490:16):</p>',
  '<p class="he-quote" lang="he" dir="rtl">כתבו האחרונים, דבשבת חול המועד סוכות מסיים מקדש השבת וישראל והזמנים. וכן<br>מזכיר של סוכות באמצע הברכה כמו ביו״ט ראשון של סוכות. והטעם, שכל יום ויום<br>של חו״ה סוכות, הוא כמועד בפני עצמו משום דחלוקין בקרבנות המוספים</p>',
  '<p>Since a different <span lang="he" dir="rtl">קרבן</span> was offered every day of Succos, each day is considered its own unique Yom Tov and, therefore, the <span lang="he" dir="rtl">חג</span> is referenced in the <span lang="he" dir="rtl">ברכת הפטרה</span> on Shabbos <i>Chol Hamoed</i>.</p>',
  '<p>It is interesting to note that the Gemara (<i>Eruchin 10a)</i> uses the same logic to explain why we say <span lang="he" dir="rtl">הלל שלם</span> throughout the entire <span lang="he" dir="rtl">סוכות</span> but <span lang="he" dir="rtl">חצי הלל</span> on the latter half of <span lang="he" dir="rtl">פסח</span>. Since each day of Sukkos had unique <i>korbanos</i>, each day is considered distinct.</p>',
  '<p>[See Maharsha (<span lang="he" dir="rtl">ד״ה במפלתן ברכות ט</span>), who is troubled by why many <span lang="he" dir="rtl">אחרונים</span> (Beis Yosef, Taz) cite the <span lang="he" dir="rtl">מדרש</span> of “<span lang="he" dir="rtl">מעשי ידי טובעין בים ואתם אומרים שירה</span>” as the rationale for half-<i>Hallel</i>, when the Gemara explicitly gives this reason.]</p>',
  '<p>You can usually count on one especially precise and technical person who walks around after shul on Shabbos <i>Chol Hamoed</i> Succos wishing everybody “Good Shabbos Good Yom Tov.” No one minds just the two extra words. It’s usually the full <i>halachic</i> explanation that follows that takes a little longer!</p>',
  '<p>Based on the above, says Rav Moshe Heinemann, <i>shlit”a</i>, for the same reason <i>Adir Adireinu</i> should be inserted into <span lang="he" dir="rtl">קדושה</span> on Succos, but not on Pesach.</p>',
  '<p>I had the <span lang="he" dir="rtl">זכות</span> to be the <span lang="he" dir="rtl">בעל תפילה</span> in a certain town approximately ten years ago and the <span lang="he" dir="rtl">רב</span> specifically told me that “it doesn’t hurt to add <span lang="he" dir="rtl">אדיר אדירינו</span> to <i>Kedusha</i> even on <span lang="he" dir="rtl">שבת חו״ה סוכות</span>,” which I happily did. Then this year, I once again found myself up there and specifically began a three-part <i>niggun</i> starting from <span lang="he" dir="rtl">שמע ישראל</span> to fit in all the pieces. As you can probably guess, the new Rav of the same shul turned around and motioned that I should skip it and move on!</p>',
  '<p>So yes — it certainly appears that different customs exist and, in some places, the <i>minhag</i> may be to revisit the question every single year.</p>',
  '<p class="q">Q: I normally keep the first half of <i>Sefirah.</i> Does that mean that I am done with haircuts and shaving until <span lang="he" dir="rtl">ל״ג באומר</span>?</p>',
  '<p>A: The <i>Mishna Brurah</i> (<i>OC</i> 493:5 in the name of the <span lang="he" dir="rtl">אחרונים</span>) states that:</p>',
  '<p class="he-quote" lang="he" dir="rtl">מכל מקום עם חל ראש חודש בשבת, כיון שיש כאן תוספת שמחה, שבת וראש חודש,<br>יש להתיר להסתפר בערב שבת מפני כבוד השבת.</p>',
  '<p>There is a special dispensation when Rosh Chodesh Iyar falls out on Friday/Shabbos, such that even those who began observing the <i>Sefirah</i> restrictions on the second night of Pesach are permitted to take a haircut or shave that Friday. It is permitted in honor of the double occasion of Shabbos and Rosh Chodesh.</p>',
  '<p>Rav Shmuel Kamenetsky, <i>shlit”a</i> (<i>Kovetz Halachos, Sefiras Ha’omer</i> pg. 94) points out that this <span lang="he" dir="rtl">היתר</span> can not be applied to music and dancing on Friday since the focus is on the <span lang="he" dir="rtl">כבוד שבת וראש חודש</span>, which only hair cutting is relevant to.</p>',
  '<p>It seems from the contemporary <span lang="he" dir="rtl">פוסקים</span> (Rav Moshe Feinstein, <i>zt”l</i>, <i>Bein Pesach L’Shovuos</i> pg, 8, Rav Yaakov Kamenetsky, <i>zt”l</i>, <i>Emes L’Yaakov OC</i> 260:1) that those who normally follow the <span lang="he" dir="rtl">צואת רבינו יהודה החסיד</span> never to take a haircut on <span lang="he" dir="rtl">ראש חודש</span>, even when it falls out on a <span lang="he" dir="rtl">ערב שבת</span>, feel that Rosh Chodesh Iyar is an exception!</p>',
  '<p class="q">Q: Can I send my child who is not yet Bar/Bas Mitzvah to be <span lang="he" dir="rtl">טובל</span> a vessel for me?</p>',
  '<p>A: There is an interesting <span lang="he" dir="rtl">הלכה</span> when it comes to <span lang="he" dir="rtl">טבילה</span> - which is that <span lang="he" dir="rtl">כוונה</span> / intention is not needed. In fact, the <i>Shulchan Aruch YD</i> at the end of <i>Siman</i> <span lang="he" dir="rtl">קצח</span> rules that a <span lang="he" dir="rtl">נדה</span> who falls off a bridge and lands in the water may fulfill have accomplished a proper <span lang="he" dir="rtl">טבילה</span> and be <span lang="he" dir="rtl">טהורה לבעלה</span>.</p>',
  '<p>In short, theoretically, even if a utensil is immersed properly of its own accord, without human intervention, the immersion is valid (see <i>Shach YD</i> 120:28). Thus it follows that anyone may be <i>tovel</i> <span lang="he" dir="rtl">כלים</span>, including a <span lang="he" dir="rtl">קוף</span> a <span lang="he" dir="rtl">קטן</span> or an <span lang="he" dir="rtl">אינו יהודי</span>.</p>',
  '<p>However, the <i>tevilah</i> must be performed in the presence of a <span lang="he" dir="rtl">גדול</span>, who can verify that it was done properly. In fact, this is codified in <i>Shulchan Aruch YD</i> 120:14:</p>',
  '<p class="he-quote" lang="he" dir="rtl">אין מאמינים קטן על טבילת כלים. הגה, אבל אם טבלו לפני גדול, הוי טבילה</p>',
  '<p>may be recited only when the immersion itself <span lang="he" dir="rtl">ברכה</span> Additionally, a .is done by an adult Jew</p>',
  '<p>For this reason, it is not uncommon to see, outside the Kollel, a caterer or cook who has many new dishes or pieces of cutlery to immerse come recite the <i>bracha</i> and <i>tovel</i> the first few items. Then, for the sake of efficiency, he hands a large stack to a worker, who continues the remaining <i>tevilah</i> while the owner stands present and supervises (see <i>Taz YD</i> 120:17 that feels that the above can be done even <span lang="he" dir="rtl">לכתחילה</span>).</p>',
  '<p>I once heard this <i>halacha</i> from Rav Moshe Heinemann between <i>Mincha</i> and <i>Maariv</i> in Baltimore. I asked whether perhaps one could be lenient in the case of a minor going alone to immerse a <span lang="he" dir="rtl">כלי זכוכית</span>, since glass requires <i>tevilah</i> only <span lang="he" dir="rtl">מדרבנן</span>, especially if the vessel returns home still dripping wet as proof that it had just been immersed.</p>',
  '<p>In truth, this <span lang="he" dir="rtl">שאלה</span> of whether there is <span lang="he" dir="rtl">נאמנות</span> for a <span lang="he" dir="rtl">קטן</span> on a vessel whose obligation is only Rabbinic is subject to a large <span lang="he" dir="rtl">מחלוקת הפוסקים</span>. The <span lang="he" dir="rtl">פרי מגדים</span> (<i>OC</i> 451 <i>MZ</i> 6) feels strongly that a child cannot be trusted even in the above case since it is <span lang="he" dir="rtl">איתחזק איסורא</span> / it has established a status of prohibition, while the <span lang="he" dir="rtl">ערוך השולחן</span> (<i>YD</i> 120:13) argues that <span lang="he" dir="rtl">טבילת כלים</span> is not <span lang="he" dir="rtl">מדין איסור</span>, rather a <span lang="he" dir="rtl">מצוה</span>!</p>',
  '<p>Rav Heinemann’s answer was short and clear: “No.”</p>'
].join("");

HYEW.sheets = [
  {
    id: "141", number: 141, year: "5787", date: "2026-12-03",
    title: "…how often one is required to recite Tefillas Haderech on a cruise that lasts several days?",
    excerpt: "When traveling on a cruise that lasts several days, how often is one required to recite Tefillas Haderech? Is it sufficient to recite it once at the beginning of the cruise, or must it be recited each day?",
    body: SHEET_141_BODY,
    featured: true
  },
  {
    id: "140", number: 140, year: "5787", date: "2026-11-26",
    title: "…whether there is any benefit not to rely on the bitul and discard the soup?",
    excerpt: "In a situation where issur fell into a pot and there is bitul b’shishim, is there any benefit or inyan not to rely on the bitul and be machmir to discard the soup?",
    body: SHEET_140_BODY
  },
  {
    id: "139", number: 139, year: "5787", date: "2026-11-19",
    title: "…why a Pidyon Haben is held later in the day?",
    excerpt: "If the principle of zerizin makdimin dictates that a bris milah should be performed first thing in the morning, why is it customary to hold a Pidyon Haben later in the day?",
    body: SHEET_139_BODY
  },
  {
    id: "138", number: 138, year: "5787", date: "2026-11-12",
    title: "…why mezuzos are placed on a slant rather than being fastened straight up and down?",
    excerpt: "Why are mezuzos placed on a slant rather than being fastened straight up and down?",
    body: SHEET_138_BODY
  },
  {
    id: "137", number: 137, year: "5787", date: "2026-11-05",
    title: "…how many candles one should light for Shabbos?",
    excerpt: "How many candles should one light for Shabbos? Ideally one fulfills the obligation with a single candle, but the universally accepted custom is to light at least two.",
    body: SHEET_137_BODY
  },
  {
    id: "136", number: 136, year: "5787", date: "2026-10-29",
    title: "…whether hachnasas orchim takes precedence over davening with a minyan or one’s learning schedule?",
    excerpt: "If one finds himself taking care of guests when his regular learning schedule or his only opportunity to daven with a minyan comes up, which takes precedence?",
    body: SHEET_136_BODY
  },
  {
    id: "135", number: 135, year: "5787", date: "2026-10-21",
    title: "…what the status is of a pot of chicken soup after a few drops of milk land in it?",
    excerpt: "A two-year-old toddler was vigorously shaking her bottle in the kitchen, causing a few drops of milk to fly across the room and land in a pot of chicken soup. What is the status of the pot and its contents?",
    body: SHEET_135_BODY
  },
  {
    id: "134", number: 134, year: "5787", date: "2026-10-15",
    title: "…whether one may tell a friend about a rainbow so that he, too, can make a brocha?",
    excerpt: "If I see a rainbow, can I tell my friend about it so he, too, can make a brocha?",
    body: SHEET_134_BODY
  },
  {
    id: "133", number: 133, year: "5787", date: "2026-10-11",
    title: "…whether there are special days on which one does not tear קריעה when visiting the Kosel?",
    excerpt: "Are there special days on which one does not tear קריעה when visiting the Kosel?",
    body: SHEET_133_BODY
  },
  {
    id: "132", number: 132, year: "5787", date: "2026-09-18",
    title: "…whether one is required to stand for the entire long חזרת הש”ץ on ראש השנה and יום כיפור?",
    excerpt: "Is one required to stand for the entire long חזרת הש”ץ on ראש השנה and יום כיפור?",
    body: SHEET_132_BODY
  },
  {
    id: "131", number: 131, year: "5786", date: "2026-09-11",
    title: "…why we blow the שופר the entire חודש אלול but not on ערב ראש השנה?",
    excerpt: "Why do we blow the שופר the entire חודש אלול but not on ערב ראש השנה? Does anything change when the first day of Rosh Hashanah is Shabbos?",
    body: SHEET_131_BODY
  },
  {
    id: "130", number: 130, year: "5786", date: "2026-09-04",
    title: "…how often one is required to be בודק their מזוזות?",
    excerpt: "How often is one required to be בודק their מזוזות?",
    body: SHEET_130_BODY
  },
  {
    id: "129", number: 129, year: "5786", date: "2026-08-28",
    title: "…whether a woman may daven Mincha after lighting נרות שבת?",
    excerpt: "May a woman daven Mincha after lighting נרות שבת? What should she do if it is time to light נרות שבת but she has not yet davened Mincha?",
    body: SHEET_129_BODY
  },
  {
    id: "128", number: 128, year: "5786", date: "2026-08-21",
    title: "…whether there are any restrictions regarding working Friday afternoon?",
    excerpt: "We are all familiar with the איסור מלאכה on Shabbos. Are there any restrictions regarding working Friday afternoon?",
    body: SHEET_128_BODY
  },
  {
    id: "127", number: 127, year: "5786", date: "2026-07-24",
    title: "…the גדרים and parameters of making a זכר לחורבן when building a new home?",
    excerpt: "What are the גדרים and parameters of making a זכר לחורבן when building a new home?",
    body: SHEET_127_BODY
  },
  {
    id: "126", number: 126, year: "5786", date: "2026-07-17",
    title: "…whether one can do laundry during the Nine Days if he does not plan on wearing the clothing until after the fast?",
    excerpt: "Can one do laundry from ר״ח אב until after ט׳ באב if he does not plan on wearing the freshly laundered clothing until after the fast?",
    body: SHEET_126_BODY
  },
  {
    id: "125", number: 125, year: "5786", date: "2026-07-10",
    title: "…whether there is an issue of מוקצה with moving or taking out garbage on שבת?",
    excerpt: "Is there an issue of מוקצה with moving or taking out garbage on שבת?",
    body: SHEET_125_BODY
  },
  {
    id: "124", number: 124, year: "5786", date: "2026-07-03",
    title: "…what to do if one washed מים אחרונים by mistake and then another course is served?",
    excerpt: "If, by mistake, a member of the household or a guest washes מים אחרונים thinking that he must leave, and then realizes that he can stay longer, or if he thought the סעודה was over and then another course is served, what should he do?",
    body: SHEET_124_BODY
  },
  {
    id: "123", number: 123, year: "5786", date: "2026-06-26",
    title: "…how one should go about cutting a birthday cake on Shabbos that has words written on it?",
    excerpt: "How should one go about cutting a birthday cake on Shabbos that has words written on it?",
    body: SHEET_123_BODY
  },
  {
    id: "122", number: 122, year: "5786", date: "2026-06-19",
    title: "…whether it is permitted for a man to shave his unibrow or nose?",
    excerpt: "Is it permitted for a man to shave his unibrow or nose?",
    body: SHEET_122_BODY
  },
  {
    id: "121", number: 121, year: "5786", date: "2026-06-12",
    title: "…whether, when flying on a plane, one should try to make a מנין or daven ביחידות?",
    excerpt: "When flying on a plane, should one try to make a מנין, or is it better to daven ביחידות?",
    body: SHEET_121_BODY
  },
  {
    id: "120", number: 120, year: "5786", date: "2026-06-05",
    title: "…what the גדרים are of one who is אוכל בשוק, which is frowned upon by חז״ל?",
    excerpt: "What are the גדרים of one who is אוכל בשוק, which is frowned upon by חז״ל?",
    body: SHEET_120_BODY
  },
  {
    id: "119", number: 119, year: "5786", date: "2026-05-29",
    title: "…from when one can begin שנים מקרא when יום טוב falls out on Shabbos and we don’t lein the regular פרשת השבועה?",
    excerpt: "When יום טוב falls out on Shabbos and we don’t lein the regular פרשת השבועה, from when can one begin fulfilling the מצוה of שנים מקרא?",
    body: SHEET_119_BODY
  },
  {
    id: "118", number: 118, year: "5786", date: "2026-05-21",
    title: "…whether it is מותר for a woman to drink wine of Havdalah on מוצאי שבת?",
    excerpt: "Is it מותר for a woman to drink wine of Havdalah on מוצאי שבת?",
    body: SHEET_118_BODY
  },
  {
    id: "117", number: 117, year: "5786", date: "2026-05-15",
    title: "…whether one can drink a cup of water or juice that was left out overnight?",
    excerpt: "Can one drink a cup of water or juice that was left out overnight?",
    body: SHEET_117_BODY
  },
  {
    id: "116", number: 116, year: "5786", date: "2026-05-08",
    title: "…whether תחנון is recited in the Mincha prior to פסח שני, and in the seven days of תשלומים after שבועות?",
    excerpt: "Is תחנון recited in the Mincha prior to פסח שני? How about the seven days of תשלומים / compensation after the Yom Tov of שבועות?",
    body: SHEET_116_BODY
  },
  {
    id: "115", number: 115, year: "5786", date: "2026-05-01",
    title: "…why some pronounce Meseches Beitza as Meseches Beiya?",
    excerpt: "Why do some pronounce Meseches Beitza as Meseches Beiya?",
    body: SHEET_115_BODY
  },
  {
    id: "114", number: 114, year: "5786", date: "2026-04-24",
    title: "…whether one who raises chickens and ducks can assume that they and their eggs are all kosher?",
    excerpt: "I would like to raise chickens and ducks and eventually eat their eggs. Can I assume that they are all kosher?",
    body: SHEET_114_BODY
  },
  {
    id: "113", number: 113, year: "5786", date: "2026-04-17",
    title: "…whether we insert אדיר אדירנו in the Mussaf Kedusha on שבת of חול המועד?",
    excerpt: "Do we insert אדיר אדירנו in the Mussaf Kedusha on שבת of חול המועד?",
    body: SHEET_113_BODY
  }
];
