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
  }
];
