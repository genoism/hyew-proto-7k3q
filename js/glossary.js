/* HYEW glossary — transliterated Hebrew/Aramaic terms used in English text.
 * GENERATED from tools/glossary_src.py (also writes glossary.csv). In WordPress
 * this file would be printed by the theme from a `glossary_term` CPT (or a JSON
 * option) — see WORDPRESS-PLAN.md. Matching rules are documented in
 * js/glossary-ui.js. Definitions are short, standard, plain-English glosses.
 */
window.HYEW = window.HYEW || {};
HYEW.glossaryConfig = {
  /* "block": underline only the first occurrence of a term per paragraph/list item
     "scope": only the first occurrence per content area (e.g. the whole sheet)
     "all":   every occurrence */
  once: "block",
  fuzzy: true,          /* allow normalized (spelling-flexible) matches */
  minFuzzyLength: 4,    /* each word must be >= 4 chars after normalization to fuzzy-match */
  /* Never underline these words, even if a variant or a fuzzy key matches. */
  never: ["bar", "that", "shot", "beat", "sit", "bat", "bet", "set", "mat", "ask", "rabbi", "parsha", "parshas", "shabbos", "shabbat", "torah", "safer", "shela", "shala", "kale", "shach", "shach's"],
  /* Common English words that must never be fuzzy-matched. */
  stoplist: ["bar","that","shot","beat","sit","bat","bet","set","mat","bit","sat","shut","her","here","heat","bread","bride","brush","brooch","brash","mitts","mist","matter","shiver","sheet","shout","state","kill","lever","levy","china","chime","maser","shine","shiny","brisk","brit","ravs","ever","even","other","about","above","after","again","alive","along","these","those","there","their","where","which","while","shall","still","safe","sake","rush","rasher","berate","border","boredom","later","litter","libel","liver","lather","heater","hater","hither","mitten","tariff","tariffs","hatter","hatters","issuer","issuers","lining","linings","messer","masser","preve","acheron","brays","berries","baris","barit","britt","brist","shekel","prove","barrier","bearer","briar","brier"],
  maxPhraseWords: 6
};
HYEW.glossaryTerms = [
 {
  "id": "berachah",
  "term": "berachah",
  "variants": [
   "bracha",
   "brocha",
   "brachah",
   "beracha",
   "brochah",
   "brachos",
   "berachos",
   "brochos",
   "brachot"
  ],
  "he": "ברכה",
  "def": "A blessing, recited before or after eating, or before performing a mitzvah."
 },
 {
  "id": "berachah-acharonah",
  "term": "berachah acharonah",
  "variants": [
   "bracha achrona",
   "bracha acharona",
   "brocha achrona",
   "brachah achronah",
   "beracha acharona",
   "bracha achronah",
   "brocha achronah",
   "berachos acharonos",
   "brachos achronos"
  ],
  "he": "ברכה אחרונה",
  "def": "The blessing recited after eating or drinking, such as Al HaMichyah or Borei Nefashos."
 },
 {
  "id": "berachah-rishonah",
  "term": "berachah rishonah",
  "variants": [
   "bracha rishona",
   "brocha rishona",
   "brachah rishonah",
   "beracha rishona"
  ],
  "he": "ברכה ראשונה",
  "def": "The blessing recited before eating or drinking."
 },
 {
  "id": "safek-berachos-lehakel",
  "term": "safek berachos lehakel",
  "variants": [
   "safek berachah lehakel",
   "safek bracha lehakel",
   "safek brachos lehakel",
   "sofek brochos lehakel",
   "safek berachos l'hakel"
  ],
  "he": "ספק ברכות להקל",
  "def": "The principle that when it is doubtful whether a blessing is required, one does not recite it."
 },
 {
  "id": "bein-hashmashos",
  "term": "bein hashmashos",
  "variants": [
   "bein hashemashos",
   "bein hashmashot",
   "bain hashmashos",
   "ben hashmashos",
   "bein hashemashot"
  ],
  "he": "בין השמשות",
  "def": "The twilight period between sunset and nightfall, whose status as day or night is in doubt."
 },
 {
  "id": "melachah",
  "term": "melachah",
  "variants": [
   "melacha",
   "melocho",
   "melachos",
   "melachot",
   "melochos"
  ],
  "he": "מלאכה",
  "def": "One of the thirty-nine categories of creative work forbidden on Shabbos."
 },
 {
  "id": "melachah-sheeinah-tzerichah-legufah",
  "term": "melachah she'einah tzerichah legufah",
  "variants": [
   "melacha sheeina tzricha legufa",
   "melacha she'aina tzericha l'gufa",
   "melachah she'einah tzerichah l'gufah",
   "melocho she'eino tzricho l'gufo"
  ],
  "he": "מלאכה שאינה צריכה לגופה",
  "def": "A forbidden Shabbos act done for a purpose other than the one it served in the Mishkan; authorities disagree whether it is forbidden by the Torah or only rabbinically."
 },
 {
  "id": "chametz-sheavar-alav-hapesach",
  "term": "chametz she'avar alav haPesach",
  "variants": [
   "chometz she'avar alav hapesach",
   "chametz sheavar alav hapesach",
   "chometz sheovar olov hapesach"
  ],
  "he": "חמץ שעבר עליו הפסח",
  "def": "Chametz owned by a Jew during Pesach, which the Sages forbade eating or benefiting from even after Pesach."
 },
 {
  "id": "muktzeh",
  "term": "muktzeh",
  "variants": [
   "muktza",
   "muktzah",
   "muktze"
  ],
  "he": "מוקצה",
  "def": "Items the Sages forbade moving on Shabbos or Yom Tov."
 },
 {
  "id": "kezayis",
  "term": "kezayis",
  "variants": [
   "k'zayis",
   "kezayit",
   "kzayis",
   "k'zayit",
   "kezayis"
  ],
  "he": "כזית",
  "def": "The volume of an olive, the minimum amount of food for many halachos, such as a berachah acharonah."
 },
 {
  "id": "reviis",
  "term": "revi'is",
  "variants": [
   "reviis",
   "revi'it",
   "reviit",
   "reviyis"
  ],
  "he": "רביעית",
  "def": "A liquid measure (a quarter of a log), the minimum amount of wine for Kiddush and of a drink for a berachah acharonah."
 },
 {
  "id": "shiur",
  "term": "shiur",
  "variants": [
   "shiurim",
   "shiurin"
  ],
  "he": "שיעור",
  "def": "A set halachic measurement of size, volume, or time; also, a Torah class."
 },
 {
  "id": "kiddush",
  "term": "Kiddush",
  "variants": [
   "kidush"
  ],
  "he": "קידוש",
  "def": "The blessing over wine that sanctifies Shabbos or Yom Tov."
 },
 {
  "id": "havdalah",
  "term": "Havdalah",
  "variants": [
   "havdala",
   "havdoloh"
  ],
  "he": "הבדלה",
  "def": "The blessing that marks the end of Shabbos or Yom Tov, separating it from the weekday."
 },
 {
  "id": "motzaei-shabbos",
  "term": "Motzaei Shabbos",
  "variants": [
   "motzei shabbos",
   "motzoei shabbos",
   "motzaei shabbat",
   "motzei shabbat"
  ],
  "he": "מוצאי שבת",
  "def": "Saturday night, after Shabbos has ended."
 },
 {
  "id": "erev-shabbos",
  "term": "Erev Shabbos",
  "variants": [
   "erev shabbat"
  ],
  "he": "ערב שבת",
  "def": "Friday, the day before Shabbos."
 },
 {
  "id": "yom-tov",
  "term": "Yom Tov",
  "variants": [
   "yomtov",
   "yom-tov",
   "yamim tovim"
  ],
  "he": "יום טוב",
  "def": "A festival day on which work is forbidden as on Shabbos, except for certain food preparation."
 },
 {
  "id": "chol-hamoed",
  "term": "Chol HaMoed",
  "variants": [
   "chol hamoed",
   "chol hamoad"
  ],
  "he": "חול המועד",
  "def": "The intermediate days of Pesach and Sukkos."
 },
 {
  "id": "eruv",
  "term": "eruv",
  "variants": [
   "eiruv",
   "eruvin"
  ],
  "he": "עירוב",
  "def": "An enclosure, made according to halachah, that allows carrying within it on Shabbos."
 },
 {
  "id": "eruv-tavshilin",
  "term": "eruv tavshilin",
  "variants": [
   "eiruv tavshilin"
  ],
  "he": "עירוב תבשילין",
  "def": "Food set aside before a Yom Tov that falls on Friday, which allows cooking on Yom Tov for Shabbos."
 },
 {
  "id": "kashrus",
  "term": "kashrus",
  "variants": [
   "kashrut"
  ],
  "he": "כשרות",
  "def": "The laws of which foods are kosher and how they are prepared."
 },
 {
  "id": "hechsher",
  "term": "hechsher",
  "variants": [
   "hechsherim",
   "hechsheirim",
   "hecsher"
  ],
  "he": "הכשר",
  "def": "Kosher certification from a supervising rabbi or agency."
 },
 {
  "id": "fleishig",
  "term": "fleishig",
  "variants": [
   "fleishigs",
   "fleishik",
   "fleishiks"
  ],
  "he": "בשרי",
  "def": "Meat, or food and utensils with the status of meat (Yiddish)."
 },
 {
  "id": "milchig",
  "term": "milchig",
  "variants": [
   "milchigs",
   "milchik",
   "milchiks"
  ],
  "he": "חלבי",
  "def": "Dairy, or food and utensils with the status of dairy (Yiddish)."
 },
 {
  "id": "pareve",
  "term": "pareve",
  "variants": [
   "parve",
   "parev"
  ],
  "he": "פרווה",
  "def": "Neither meat nor dairy, so it may be eaten with either."
 },
 {
  "id": "bishul-akum",
  "term": "bishul akum",
  "variants": [
   "bishul akum",
   "bishul akkum"
  ],
  "he": "בישול עכו״ם",
  "def": "Food cooked by a non-Jew, which the Sages forbade in certain cases."
 },
 {
  "id": "chalav-yisrael",
  "term": "chalav Yisrael",
  "variants": [
   "cholov yisroel",
   "chalav yisroel",
   "cholov yisrael",
   "chalav yisroel"
  ],
  "he": "חלב ישראל",
  "def": "Milk whose milking was supervised by a Jew."
 },
 {
  "id": "pas-yisrael",
  "term": "pas Yisrael",
  "variants": [
   "pas yisroel",
   "pat yisrael"
  ],
  "he": "פת ישראל",
  "def": "Bread baked by a Jew, or with a Jew’s participation in the baking."
 },
 {
  "id": "tevilas-keilim",
  "term": "tevilas keilim",
  "variants": [
   "tevilat kelim",
   "tevilas kelim",
   "tvilas keilim"
  ],
  "he": "טבילת כלים",
  "def": "Immersing new food utensils acquired from a non-Jew in a mikvah before using them."
 },
 {
  "id": "hagalah",
  "term": "hagalah",
  "variants": [
   "hag'alah",
   "hagala",
   "hag'ala"
  ],
  "he": "הגעלה",
  "def": "Kashering a utensil by immersing it in boiling water."
 },
 {
  "id": "libun",
  "term": "libun",
  "variants": [
   "libbun"
  ],
  "he": "ליבון",
  "def": "Kashering a utensil with direct, intense heat."
 },
 {
  "id": "treif",
  "term": "treif",
  "variants": [
   "treife",
   "treifa",
   "traif",
   "tereifah"
  ],
  "he": "טריפה",
  "def": "Not kosher."
 },
 {
  "id": "bitul",
  "term": "bitul",
  "variants": [
   "bittul",
   "bitul b'shishim"
  ],
  "he": "ביטול",
  "def": "Nullification of a small amount of a forbidden substance within a larger permitted mixture."
 },
 {
  "id": "bdieved",
  "term": "b'dieved",
  "variants": [
   "bedieved",
   "bedi'eved",
   "b'di'eved",
   "bediavad"
  ],
  "he": "בדיעבד",
  "def": "After the fact: what is acceptable once something has already been done."
 },
 {
  "id": "lchatchilah",
  "term": "l'chatchilah",
  "variants": [
   "lechatchilah",
   "lechatchila",
   "l'chatchila",
   "lchatchila",
   "lekhatchila"
  ],
  "he": "לכתחילה",
  "def": "From the outset: the preferred way to act before the fact."
 },
 {
  "id": "minhag",
  "term": "minhag",
  "variants": [
   "minhagim",
   "minhogim",
   "minhog"
  ],
  "he": "מנהג",
  "def": "An established custom of a family or community."
 },
 {
  "id": "psak",
  "term": "psak",
  "variants": [
   "p'sak",
   "psak halachah",
   "psak halacha"
  ],
  "he": "פסק",
  "def": "A halachic ruling."
 },
 {
  "id": "posek",
  "term": "posek",
  "variants": [
   "poskim",
   "poseik"
  ],
  "he": "פוסק",
  "def": "A halachic authority who issues rulings."
 },
 {
  "id": "rav",
  "term": "rav",
  "variants": [
   "rabbonim",
   "rabbanim"
  ],
  "he": "רב",
  "def": "A rabbi, especially the one a person turns to with halachic questions."
 },
 {
  "id": "machlokes",
  "term": "machlokes",
  "variants": [
   "machlokess",
   "machloket",
   "machlokos"
  ],
  "he": "מחלוקת",
  "def": "A dispute between halachic authorities."
 },
 {
  "id": "chumra",
  "term": "chumra",
  "variants": [
   "chumrah",
   "chumros",
   "chumrot"
  ],
  "he": "חומרא",
  "def": "A stringency beyond what the halachah strictly requires."
 },
 {
  "id": "kula",
  "term": "kula",
  "variants": [
   "kulah",
   "kulos",
   "kulot"
  ],
  "he": "קולא",
  "def": "A leniency."
 },
 {
  "id": "safek",
  "term": "safek",
  "variants": [
   "sofek",
   "safeik",
   "sfeikos"
  ],
  "he": "ספק",
  "def": "A doubt; a case whose halachic status is uncertain."
 },
 {
  "id": "doraisa",
  "term": "d'Oraisa",
  "variants": [
   "deoraisa",
   "de'oraisa",
   "d'oraysa",
   "de'oraita",
   "doraisa",
   "d'oraita"
  ],
  "he": "דאורייתא",
  "def": "Of Torah origin."
 },
 {
  "id": "drabbanan",
  "term": "d'Rabbanan",
  "variants": [
   "derabanan",
   "d'rabanan",
   "derabbanan",
   "drabanan",
   "d'rabbonon"
  ],
  "he": "דרבנן",
  "def": "Of rabbinic origin."
 },
 {
  "id": "mitzvah",
  "term": "mitzvah",
  "variants": [
   "mitzva",
   "mitzvos",
   "mitzvot",
   "mitzvoh"
  ],
  "he": "מצוה",
  "def": "A commandment of the Torah or of the Sages."
 },
 {
  "id": "mitzvas-asei",
  "term": "mitzvas asei",
  "variants": [
   "mitzvas aseh",
   "mitzvat aseh",
   "mitzvas asay"
  ],
  "he": "מצות עשה",
  "def": "A positive commandment: an act one is obligated to do."
 },
 {
  "id": "lo-saaseh",
  "term": "lo sa'aseh",
  "variants": [
   "lo saaseh",
   "lo ta'aseh",
   "lo taaseh"
  ],
  "he": "לא תעשה",
  "def": "A negative commandment: an act one is forbidden to do."
 },
 {
  "id": "aveirah",
  "term": "aveirah",
  "variants": [
   "aveira",
   "aveiros",
   "aveirot",
   "avera"
  ],
  "he": "עבירה",
  "def": "A transgression."
 },
 {
  "id": "issur",
  "term": "issur",
  "variants": [
   "issurim",
   "isur"
  ],
  "he": "איסור",
  "def": "A prohibition."
 },
 {
  "id": "heter",
  "term": "heter",
  "variants": [
   "heteirim",
   "hetter"
  ],
  "he": "היתר",
  "def": "A permission or lenient ruling."
 },
 {
  "id": "maris-ayin",
  "term": "mar'is ayin",
  "variants": [
   "maris ayin",
   "mar'it ayin",
   "marit ayin"
  ],
  "he": "מראית עין",
  "def": "Avoiding a permitted act because onlookers may think it forbidden."
 },
 {
  "id": "pikuach-nefesh",
  "term": "pikuach nefesh",
  "variants": [
   "pikuach nefesh",
   "pikuach nefesh"
  ],
  "he": "פיקוח נפש",
  "def": "Saving a life, which overrides nearly all mitzvos."
 },
 {
  "id": "krias-shema",
  "term": "Krias Shema",
  "variants": [
   "kriyas shema",
   "kerias shema",
   "krias shma",
   "kriat shema",
   "keriat shema"
  ],
  "he": "קריאת שמע",
  "def": "The recital of the Shema, said every morning and evening."
 },
 {
  "id": "shemoneh-esrei",
  "term": "Shemoneh Esrei",
  "variants": [
   "shmoneh esrei",
   "shemona esrei",
   "shmone esre",
   "shemoneh esreh"
  ],
  "he": "שמונה עשרה",
  "def": "The Amidah, the central standing prayer of each service."
 },
 {
  "id": "tefillah",
  "term": "tefillah",
  "variants": [
   "tefila",
   "tefilla",
   "tefilah",
   "tefillos",
   "tefilos",
   "tefillot"
  ],
  "he": "תפילה",
  "def": "Prayer."
 },
 {
  "id": "minyan",
  "term": "minyan",
  "variants": [
   "minyanim"
  ],
  "he": "מנין",
  "def": "A quorum of ten men for communal prayer."
 },
 {
  "id": "kavanah",
  "term": "kavanah",
  "variants": [
   "kavana",
   "kavanos",
   "kavono",
   "kavonoh"
  ],
  "he": "כוונה",
  "def": "Intention and concentration, especially in prayer and in performing mitzvos."
 },
 {
  "id": "tefillas-haderech",
  "term": "Tefillas HaDerech",
  "variants": [
   "tefilas haderech",
   "tefillat haderech",
   "tefilat haderech"
  ],
  "he": "תפילת הדרך",
  "def": "The traveler’s prayer, said when setting out on a journey."
 },
 {
  "id": "netilas-yadayim",
  "term": "netilas yadayim",
  "variants": [
   "netilat yadayim",
   "netilas yodayim"
  ],
  "he": "נטילת ידים",
  "def": "Ritual washing of the hands, as before eating bread."
 },
 {
  "id": "hamotzi",
  "term": "HaMotzi",
  "variants": [
   "hamotzie",
   "hamoitzi"
  ],
  "he": "המוציא",
  "def": "The blessing recited over bread."
 },
 {
  "id": "mezonos",
  "term": "mezonos",
  "variants": [
   "mezonot",
   "mezonois"
  ],
  "he": "מזונות",
  "def": "The blessing Borei Minei Mezonos, recited over grain foods other than bread."
 },
 {
  "id": "shehakol",
  "term": "Shehakol",
  "variants": [
   "she'hakol",
   "shehakol",
   "sh'hakol"
  ],
  "he": "שהכל",
  "def": "The general blessing, recited over foods such as meat, fish, eggs, and most drinks."
 },
 {
  "id": "borei-nefashos",
  "term": "Borei Nefashos",
  "variants": [
   "borei nefashot",
   "boreh nefashos",
   "borei nefoshos"
  ],
  "he": "בורא נפשות",
  "def": "The berachah acharonah recited after most foods and drinks not covered by Birchas HaMazon or Al HaMichyah."
 },
 {
  "id": "al-hamichyah",
  "term": "Al HaMichyah",
  "variants": [
   "al hamichya",
   "al hamichyah",
   "al hamichye"
  ],
  "he": "על המחיה",
  "def": "The berachah acharonah after grain foods other than bread; similar forms are said after wine and certain fruits."
 },
 {
  "id": "birchas-hamazon",
  "term": "Birchas HaMazon",
  "variants": [
   "birkas hamazon",
   "birkat hamazon",
   "bentching",
   "benching",
   "bentsching"
  ],
  "he": "ברכת המזון",
  "def": "Grace after meals, recited after eating bread."
 },
 {
  "id": "borei-meorei-haeish",
  "term": "Borei Me'orei Ha'eish",
  "variants": [
   "borei meorei haeish",
   "borei m'orei ha'eish",
   "borei meorei haesh"
  ],
  "he": "בורא מאורי האש",
  "def": "The Havdalah blessing over the flame."
 },
 {
  "id": "sukkah",
  "term": "sukkah",
  "variants": [
   "succah",
   "sukka",
   "succa",
   "sukkos"
  ],
  "he": "סוכה",
  "def": "The temporary booth lived in during the festival of Sukkos."
 },
 {
  "id": "sechach",
  "term": "sechach",
  "variants": [
   "schach",
   "s'chach",
   "sekhakh"
  ],
  "he": "סכך",
  "def": "The roof covering of a sukkah, made of detached plant material."
 },
 {
  "id": "esrog",
  "term": "esrog",
  "variants": [
   "etrog",
   "esrogim",
   "esroig"
  ],
  "he": "אתרוג",
  "def": "The citron, one of the Four Species taken on Sukkos."
 },
 {
  "id": "chametz",
  "term": "chametz",
  "variants": [
   "chometz",
   "chomets",
   "chamets",
   "hametz"
  ],
  "he": "חמץ",
  "def": "A leavened grain product, forbidden on Pesach."
 },
 {
  "id": "matzah",
  "term": "matzah",
  "variants": [
   "matza",
   "matzo",
   "matzos",
   "matzot"
  ],
  "he": "מצה",
  "def": "Unleavened bread."
 },
 {
  "id": "bedikas-chametz",
  "term": "bedikas chametz",
  "variants": [
   "bedikat chametz",
   "bedikas chometz"
  ],
  "he": "בדיקת חמץ",
  "def": "The search for chametz on the night before Pesach."
 },
 {
  "id": "chuppah",
  "term": "chuppah",
  "variants": [
   "chupah",
   "chupa",
   "chuppa",
   "chupoh"
  ],
  "he": "חופה",
  "def": "The wedding canopy, and the marriage ceremony held under it."
 },
 {
  "id": "kesubah",
  "term": "kesubah",
  "variants": [
   "kesuba",
   "ketubah",
   "ketuba",
   "kesubos"
  ],
  "he": "כתובה",
  "def": "The marriage contract, which sets out the husband’s obligations to his wife."
 },
 {
  "id": "bris-milah",
  "term": "bris milah",
  "variants": [
   "bris",
   "brit milah",
   "bris mila",
   "brissim"
  ],
  "he": "ברית מילה",
  "def": "Circumcision, performed on a baby boy’s eighth day."
 },
 {
  "id": "pidyon-haben",
  "term": "pidyon haben",
  "variants": [
   "pidyon ha'ben",
   "pidyon habben"
  ],
  "he": "פדיון הבן",
  "def": "The redemption of a firstborn son from a kohen, once he is thirty days old."
 },
 {
  "id": "kohen",
  "term": "kohen",
  "variants": [
   "kohanim",
   "koihen"
  ],
  "he": "כהן",
  "def": "A male descendant of Aharon, of the priestly family."
 },
 {
  "id": "mikvah",
  "term": "mikvah",
  "variants": [
   "mikveh",
   "mikva",
   "mikvaos",
   "mikvaot"
  ],
  "he": "מקוה",
  "def": "A ritual bath."
 },
 {
  "id": "aveilus",
  "term": "aveilus",
  "variants": [
   "aveilut",
   "availus"
  ],
  "he": "אבלות",
  "def": "The laws and periods of mourning."
 },
 {
  "id": "shivah",
  "term": "shivah",
  "variants": [
   "shiva"
  ],
  "he": "שבעה",
  "def": "The seven days of mourning after the burial of a close relative."
 },
 {
  "id": "shloshim",
  "term": "shloshim",
  "variants": [
   "sheloshim",
   "shloshim"
  ],
  "he": "שלושים",
  "def": "The thirty days of mourning, counted from the burial."
 },
 {
  "id": "kaddish",
  "term": "Kaddish",
  "variants": [
   "kadish"
  ],
  "he": "קדיש",
  "def": "A prayer sanctifying Hashem’s Name, said by a mourner and at set points in the service."
 },
 {
  "id": "levayah",
  "term": "levayah",
  "variants": [
   "levaya",
   "levoyah",
   "levaye"
  ],
  "he": "לויה",
  "def": "A funeral."
 },
 {
  "id": "yahrtzeit",
  "term": "yahrtzeit",
  "variants": [
   "yahrzeit",
   "yartzeit",
   "yortzeit",
   "yohrtzeit"
  ],
  "he": "יארצייט",
  "def": "The anniversary of a death (Yiddish)."
 },
 {
  "id": "tzedakah",
  "term": "tzedakah",
  "variants": [
   "tzedaka",
   "tzedokah",
   "tzedoko"
  ],
  "he": "צדקה",
  "def": "Charity."
 },
 {
  "id": "maaser-kesafim",
  "term": "ma'aser kesafim",
  "variants": [
   "maaser kesafim",
   "ma'aser kesofim",
   "maaser kesofim"
  ],
  "he": "מעשר כספים",
  "def": "Giving a tenth of one’s earnings to tzedakah."
 },
 {
  "id": "maaser",
  "term": "ma'aser",
  "variants": [
   "maaser",
   "ma'asros",
   "maasros"
  ],
  "he": "מעשר",
  "def": "A tenth; tithes."
 },
 {
  "id": "hashkafah",
  "term": "hashkafah",
  "variants": [
   "hashkafa",
   "hashkofo",
   "hashkafos"
  ],
  "he": "השקפה",
  "def": "Torah outlook; a Torah perspective on life."
 },
 {
  "id": "halachah",
  "term": "halachah",
  "variants": [
   "halacha",
   "halocho",
   "halachos",
   "halachot",
   "halochos"
  ],
  "he": "הלכה",
  "def": "Jewish law; also, a single law."
 },
 {
  "id": "shulchan-aruch",
  "term": "Shulchan Aruch",
  "variants": [
   "shulchan oruch",
   "shulhan arukh"
  ],
  "he": "שולחן ערוך",
  "def": "The code of Jewish law by Rav Yosef Karo, with the glosses of the Rema."
 },
 {
  "id": "mishnah-berurah",
  "term": "Mishnah Berurah",
  "variants": [
   "mishna berura",
   "mishnah berura",
   "mishne berura"
  ],
  "he": "משנה ברורה",
  "def": "The Chofetz Chaim’s commentary on the Orach Chaim section of the Shulchan Aruch."
 },
 {
  "id": "gemara",
  "term": "Gemara",
  "variants": [
   "gemora",
   "gemorah",
   "gemarah"
  ],
  "he": "גמרא",
  "def": "The Talmud."
 },
 {
  "id": "rishonim",
  "term": "Rishonim",
  "variants": [
   "rishon"
  ],
  "he": "ראשונים",
  "def": "The early halachic authorities, before the Shulchan Aruch."
 },
 {
  "id": "acharonim",
  "term": "Acharonim",
  "variants": [
   "achronim",
   "acharon"
  ],
  "he": "אחרונים",
  "def": "The later halachic authorities, from the time of the Shulchan Aruch onward."
 },
 {
  "id": "pasuk",
  "term": "pasuk",
  "variants": [
   "posuk",
   "pesukim",
   "p'sukim"
  ],
  "he": "פסוק",
  "def": "A verse of Tanach."
 },
 {
  "id": "chazal",
  "term": "Chazal",
  "variants": [
   "chaza\"l",
   "chazzal"
  ],
  "he": "חז״ל",
  "def": "The Sages of the Mishnah and Talmud."
 },
 {
  "id": "mesorah",
  "term": "mesorah",
  "variants": [
   "mesora",
   "mesoiro",
   "mesoro"
  ],
  "he": "מסורה",
  "def": "The tradition handed down from teacher to student."
 },
 {
  "id": "shimush",
  "term": "shimush",
  "variants": [
   "shimmush"
  ],
  "he": "שימוש",
  "def": "Learning practical halachah by serving and observing a posek."
 },
 {
  "id": "haskamah",
  "term": "haskamah",
  "variants": [
   "haskama",
   "haskamos",
   "haskamot"
  ],
  "he": "הסכמה",
  "def": "A rabbi’s letter of approbation for a work."
 },
 {
  "id": "shlita",
  "term": "shlita",
  "variants": [
   "shlit\"a",
   "shlit'a"
  ],
  "he": "שליט״א",
  "def": "An acronym added after the name of a living sage: may he live long and good days, amen."
 },
 {
  "id": "zechus",
  "term": "zechus",
  "variants": [
   "zchus",
   "b'zchus",
   "bezchus",
   "zechut",
   "b'zechus",
   "zechusim"
  ],
  "he": "זכות",
  "def": "Merit."
 },
 {
  "id": "refuah-shleimah",
  "term": "refuah shleimah",
  "variants": [
   "refuah shleima",
   "refuah sheleimah",
   "refua shleima",
   "refuah shelaimah"
  ],
  "he": "רפואה שלמה",
  "def": "A complete recovery; also, a prayer for one."
 },
 {
  "id": "liluy-nishmas",
  "term": "l'iluy nishmas",
  "variants": [
   "l'ilui nishmas",
   "leilui nishmas",
   "l'ilui nishmat",
   "lilui nishmas"
  ],
  "he": "לעילוי נשמת",
  "def": "For the elevation of the soul of someone who has passed away."
 },
 {
  "id": "rosh-chodesh",
  "term": "Rosh Chodesh",
  "variants": [
   "rosh chodesh",
   "roshe chodesh"
  ],
  "he": "ראש חודש",
  "def": "The first day (or two days) of a Hebrew month."
 },
 {
  "id": "kiddush-levanah",
  "term": "kiddush levanah",
  "variants": [
   "kiddush levana",
   "kidush levana"
  ],
  "he": "קידוש לבנה",
  "def": "The monthly blessing recited over the new moon."
 },
 {
  "id": "borer",
  "term": "borer",
  "variants": [
   "boreir"
  ],
  "he": "בורר",
  "def": "The Shabbos melachah of selecting, such as separating unwanted items from wanted ones."
 },
 {
  "id": "bishul",
  "term": "bishul",
  "variants": [],
  "he": "בישול",
  "def": "The Shabbos melachah of cooking."
 },
 {
  "id": "kli-rishon",
  "term": "kli rishon",
  "variants": [
   "keli rishon",
   "k'li rishon"
  ],
  "he": "כלי ראשון",
  "def": "The pot or vessel in which food was heated, which can cook other food."
 },
 {
  "id": "kli-sheini",
  "term": "kli sheini",
  "variants": [
   "keli sheni",
   "kli sheni",
   "k'li sheini"
  ],
  "he": "כלי שני",
  "def": "A vessel into which hot food was poured from a kli rishon, with less ability to cook."
 },
 {
  "id": "shinui",
  "term": "shinui",
  "variants": [
   "shinuy",
   "b'shinui"
  ],
  "he": "שינוי",
  "def": "Doing an act in an unusual way, which can reduce the severity of a prohibition."
 },
 {
  "id": "amirah-lakum",
  "term": "amirah l'akum",
  "variants": [
   "amira l'akum",
   "amirah lakum",
   "amira lenochri",
   "amirah l'nochri"
  ],
  "he": "אמירה לעכו״ם",
  "def": "The rabbinic prohibition against asking a non-Jew to do forbidden work for a Jew on Shabbos."
 },
 {
  "id": "psik-reisha",
  "term": "p'sik reisha",
  "variants": [
   "psik reisha",
   "pesik reisha",
   "p'sik reishei"
  ],
  "he": "פסיק רישא",
  "def": "An act whose forbidden result is certain to happen, even if it is not intended."
 },
 {
  "id": "davar-sheeino-miskavein",
  "term": "davar she'eino miskavein",
  "variants": [
   "davar sheino miskaven",
   "dovor she'eino miskaven",
   "davar she'eino miskaven"
  ],
  "he": "דבר שאינו מתכוין",
  "def": "An unintended forbidden result that is not certain to happen, so the permitted act may be done."
 },
 {
  "id": "chazzan",
  "term": "Chazzan",
  "variants": [
   "chazan",
   "chazanim",
   "chazzanim"
  ],
  "he": "חזן",
  "def": "The leader of the prayer service."
 },
 {
  "id": "aliyah",
  "term": "aliyah",
  "variants": [
   "aliya",
   "aliyos",
   "aliyot"
  ],
  "he": "עליה",
  "def": "Being called up to the Torah reading."
 },
 {
  "id": "leining",
  "term": "leining",
  "variants": [
   "leyning",
   "laining"
  ],
  "he": "קריאת התורה",
  "def": "The public reading from the Torah (Yiddish)."
 },
 {
  "id": "mar-ukva",
  "term": "Mar Ukva",
  "variants": [],
  "he": "מר עוקבא",
  "def": "An Amora of the Talmud whose practice of waiting between meat and dairy is recorded in Chullin 105a."
 },
 {
  "id": "shayla",
  "term": "shayla",
  "variants": [
   "shaylas",
   "shaylos",
   "shaila",
   "shailos",
   "sheila",
   "sheilos",
   "she'ela",
   "she'elos",
   "sheilas"
  ],
  "he": "שאלה",
  "def": "A halachic question posed to a rabbi."
 },
 {
  "id": "bochur",
  "term": "bochur",
  "variants": [
   "bochurim",
   "bachur",
   "bachurim",
   "bocher",
   "bocherim"
  ],
  "he": "בחור",
  "def": "A young man; a yeshiva student."
 },
 {
  "id": "talmid",
  "term": "talmid",
  "variants": [
   "talmidim",
   "talmidei"
  ],
  "he": "תלמיד",
  "def": "A student or disciple."
 },
 {
  "id": "talmid-chacham",
  "term": "talmid chacham",
  "variants": [
   "talmid chochom",
   "talmidei chachamim",
   "talmidei chachomim"
  ],
  "he": "תלמיד חכם",
  "def": "A Torah scholar."
 },
 {
  "id": "erev",
  "term": "erev",
  "variants": [],
  "he": "ערב",
  "def": "The eve of a day or festival; the day before it."
 },
 {
  "id": "frum",
  "term": "frum",
  "variants": [
   "frummer"
  ],
  "he": "פרום",
  "def": "Religiously observant (Yiddish)."
 },
 {
  "id": "seudah",
  "term": "seudah",
  "variants": [
   "seuda",
   "seudas",
   "seudos",
   "seudot",
   "seudahs"
  ],
  "he": "סעודה",
  "def": "A meal, especially a festive or mitzvah meal."
 },
 {
  "id": "chosson",
  "term": "chosson",
  "variants": [
   "chasan",
   "chassan",
   "choson",
   "chassanim",
   "chasanim"
  ],
  "he": "חתן",
  "def": "A groom; also, a bridegroom-to-be."
 },
 {
  "id": "kallah",
  "term": "kallah",
  "variants": [
   "kalla",
   "kaleh"
  ],
  "he": "כלה",
  "def": "A bride."
 },
 {
  "id": "sefer",
  "term": "sefer",
  "variants": [
   "seforim",
   "sefarim"
  ],
  "he": "ספר",
  "def": "A holy book; a Torah work."
 },
 {
  "id": "mincha",
  "term": "Mincha",
  "variants": [
   "minchah"
  ],
  "he": "מנחה",
  "def": "The afternoon prayer service."
 },
 {
  "id": "yerushalayim",
  "term": "Yerushalayim",
  "variants": [
   "yerushalyim",
   "yerushlayim",
   "yerusholayim"
  ],
  "he": "ירושלים",
  "def": "Jerusalem."
 },
 {
  "id": "hashem",
  "term": "Hashem",
  "variants": [],
  "he": "השם",
  "def": "God; literally \"the Name\"."
 },
 {
  "id": "kollel",
  "term": "kollel",
  "variants": [
   "kollelim",
   "kolel"
  ],
  "he": "כולל",
  "def": "An institute where married men study Torah full time."
 },
 {
  "id": "chumash",
  "term": "Chumash",
  "variants": [
   "chumashim",
   "chumosh"
  ],
  "he": "חומש",
  "def": "The Five Books of Moses, often printed with commentaries."
 },
 {
  "id": "yom-kippur",
  "term": "Yom Kippur",
  "variants": [
   "yom kipur"
  ],
  "he": "יום כיפור",
  "def": "The Day of Atonement, a fast day of prayer and repentance."
 },
 {
  "id": "rosh-hashanah",
  "term": "Rosh Hashanah",
  "variants": [
   "rosh hashana",
   "rosh hashono",
   "rosh hashonoh"
  ],
  "he": "ראש השנה",
  "def": "The Jewish New Year."
 },
 {
  "id": "tisha-bav",
  "term": "Tisha B'Av",
  "variants": [
   "tishah b'av",
   "tisha be'av"
  ],
  "he": "תשעה באב",
  "def": "The ninth of Av, a fast day mourning the destruction of the Beis HaMikdash."
 },
 {
  "id": "eretz-yisroel",
  "term": "Eretz Yisroel",
  "variants": [
   "eretz yisrael"
  ],
  "he": "ארץ ישראל",
  "def": "The Land of Israel."
 },
 {
  "id": "kosher",
  "term": "kosher",
  "variants": [
   "kasher"
  ],
  "he": "כשר",
  "def": "Permitted by Jewish law, especially for food; \"to kasher\" means to make kosher."
 },
 {
  "id": "kashering",
  "term": "kashering",
  "variants": [],
  "he": "הכשרה",
  "def": "Making utensils or food kosher."
 },
 {
  "id": "tefillin",
  "term": "tefillin",
  "variants": [
   "tefilin",
   "tephillin"
  ],
  "he": "תפילין",
  "def": "Phylacteries: leather boxes containing Torah passages, worn on the arm and head during weekday morning prayers."
 },
 {
  "id": "mezuzah",
  "term": "mezuzah",
  "variants": [
   "mezuza",
   "mezuzos",
   "mezuzot"
  ],
  "he": "מזוזה",
  "def": "A parchment scroll with Torah passages, affixed to the doorpost."
 },
 {
  "id": "megillah",
  "term": "megillah",
  "variants": [
   "megilla",
   "megillas",
   "megillot",
   "megillos"
  ],
  "he": "מגילה",
  "def": "A scroll; usually the Book of Esther, read on Purim."
 },
 {
  "id": "siddur",
  "term": "siddur",
  "variants": [
   "sidur",
   "siddurim",
   "sidurim"
  ],
  "he": "סידור",
  "def": "A prayer book."
 },
 {
  "id": "shul",
  "term": "shul",
  "variants": [
   "shuls",
   "shules"
  ],
  "he": "שול",
  "def": "A synagogue (Yiddish)."
 },
 {
  "id": "daven",
  "term": "daven",
  "variants": [
   "davens",
   "davened",
   "davening"
  ],
  "he": "דאווענען",
  "def": "To pray (Yiddish)."
 },
 {
  "id": "pesach",
  "term": "Pesach",
  "variants": [],
  "he": "פסח",
  "def": "Passover, the festival commemorating the Exodus from Egypt."
 },
 {
  "id": "purim",
  "term": "Purim",
  "variants": [],
  "he": "פורים",
  "def": "The festival commemorating the salvation of the Jews in the time of Esther and Mordechai."
 },
 {
  "id": "chanukah",
  "term": "Chanukah",
  "variants": [
   "chanuka",
   "chanukkah",
   "hanukkah",
   "hanukah"
  ],
  "he": "חנוכה",
  "def": "The eight-day festival commemorating the rededication of the Beis HaMikdash and the miracle of the oil."
 },
 {
  "id": "shavuos",
  "term": "Shavuos",
  "variants": [
   "shavous",
   "shavuot",
   "shavuoth"
  ],
  "he": "שבועות",
  "def": "The festival commemorating the giving of the Torah at Mount Sinai."
 },
 {
  "id": "succos",
  "term": "Succos",
  "variants": [
   "succot",
   "sukkot"
  ],
  "he": "סוכות",
  "def": "The festival of booths, commemorating the Divine protection of the Jews in the wilderness."
 },
 {
  "id": "shofar",
  "term": "shofar",
  "variants": [
   "shofaros",
   "shofarot",
   "shofer"
  ],
  "he": "שופר",
  "def": "A ram's horn blown on Rosh Hashanah."
 },
 {
  "id": "challah",
  "term": "challah",
  "variants": [
   "challa",
   "chalah",
   "challos",
   "challot"
  ],
  "he": "חלה",
  "def": "The braided bread baked for Shabbos and Yom Tov; also, the portion of dough separated for a kohen."
 },
 {
  "id": "menorah",
  "term": "menorah",
  "variants": [
   "menorahs"
  ],
  "he": "מנורה",
  "def": "A candelabrum; the Chanukah lamp."
 },
 {
  "id": "dreidel",
  "term": "dreidel",
  "variants": [
   "dreidels",
   "dreidl"
  ],
  "he": "סביבון",
  "def": "A spinning top played with on Chanukah."
 },
 {
  "id": "yeshiva",
  "term": "yeshiva",
  "variants": [
   "yeshivah",
   "yeshivos",
   "yeshivot",
   "yeshivoth",
   "yehshivah",
   "yehshiva"
  ],
  "he": "ישיבה",
  "def": "A school for Torah study."
 },
 {
  "id": "tallis",
  "term": "tallis",
  "variants": [
   "tallit",
   "tallisim",
   "tallitot",
   "tallais"
  ],
  "he": "טלית",
  "def": "A prayer shawl with tzitzis on its corners."
 },
 {
  "id": "tzitzis",
  "term": "tzitzis",
  "variants": [
   "tzitzit",
   "tzitzith",
   "tsitsis"
  ],
  "he": "ציצית",
  "def": "The ritual fringes worn on a four-cornered garment or tallis."
 },
 {
  "id": "tanach",
  "term": "Tanach",
  "variants": [
   "tanakh"
  ],
  "he": "תנ״ך",
  "def": "The Hebrew Bible: Torah, Prophets, and Writings."
 },
 {
  "id": "talmud",
  "term": "Talmud",
  "variants": [],
  "he": "תלמוד",
  "def": "The central work of rabbinic law and teaching, made up of the Mishnah and Gemara."
 },
 {
  "id": "mishnah",
  "term": "Mishnah",
  "variants": [
   "mishna",
   "mishnayos",
   "mishnayot"
  ],
  "he": "משנה",
  "def": "The compilation of the Oral Law edited by Rabbi Yehudah HaNasi; also, a single passage of it."
 },
 {
  "id": "midrash",
  "term": "Midrash",
  "variants": [
   "medrash",
   "medresh",
   "midrashim"
  ],
  "he": "מדרש",
  "def": "Rabbinic exposition of the Torah."
 },
 {
  "id": "haggadah",
  "term": "haggadah",
  "variants": [
   "hagada",
   "haggados"
  ],
  "he": "הגדה",
  "def": "The text read at the Pesach Seder."
 },
 {
  "id": "shehecheyanu",
  "term": "Shehecheyanu",
  "variants": [
   "shehechiyanu",
   "shecheyanu",
   "shehechyanu",
   "shehecheyonu"
  ],
  "he": "שהחיינו",
  "def": "The blessing recited on new occasions, festivals, and new fruits."
 },
 {
  "id": "lulav",
  "term": "lulav",
  "variants": [
   "lulavim",
   "lulovim"
  ],
  "he": "לולב",
  "def": "The palm branch, one of the Four Species taken on Sukkos."
 },
 {
  "id": "arba-minim",
  "term": "arba minim",
  "variants": [
   "daled minim",
   "arba'a minim"
  ],
  "he": "ארבעה מינים",
  "def": "The Four Species taken on Sukkos: lulav, esrog, hadassim, and aravos."
 },
 {
  "id": "rebbe",
  "term": "rebbe",
  "variants": [
   "rebbi",
   "rebbes"
  ],
  "he": "רבי",
  "def": "A teacher; also, the leader of a chassidic group."
 },
 {
  "id": "rebbetzin",
  "term": "rebbetzin",
  "variants": [
   "rebbetzins"
  ],
  "he": "רעבעצין",
  "def": "The wife of a rabbi (Yiddish)."
 },
 {
  "id": "rov",
  "term": "rov",
  "variants": [],
  "he": "רב",
  "def": "A rabbi (Yiddish/Ashkenazic pronunciation)."
 },
 {
  "id": "yungerman",
  "term": "yungerman",
  "variants": [
   "yungerleit",
   "yungerlite"
  ],
  "he": "יונגערמאַן",
  "def": "A young married man, often one studying in kollel (Yiddish)."
 },
 {
  "id": "chassid",
  "term": "chassid",
  "variants": [
   "chassidim",
   "chasid",
   "chasidim",
   "chossid"
  ],
  "he": "חסיד",
  "def": "A follower of the chassidic movement or of a chassidic rebbe; also, a pious person."
 },
 {
  "id": "shacharis",
  "term": "Shacharis",
  "variants": [
   "shachris",
   "shacharit",
   "shacharith"
  ],
  "he": "שחרית",
  "def": "The morning prayer service."
 },
 {
  "id": "maariv",
  "term": "Maariv",
  "variants": [],
  "he": "מעריב",
  "def": "The evening prayer service."
 },
 {
  "id": "mussaf",
  "term": "Mussaf",
  "variants": [
   "musaf"
  ],
  "he": "מוסף",
  "def": "The additional prayer service on Shabbos, Rosh Chodesh, and festivals."
 },
 {
  "id": "tachanun",
  "term": "Tachanun",
  "variants": [
   "tachnun",
   "tachanunim"
  ],
  "he": "תחנון",
  "def": "A prayer of supplication said after Shemoneh Esrei on weekdays."
 },
 {
  "id": "maftir",
  "term": "maftir",
  "variants": [],
  "he": "מפטיר",
  "def": "The last aliyah of the Torah reading, whose recipient reads the haftarah."
 },
 {
  "id": "hallel",
  "term": "hallel",
  "variants": [],
  "he": "הלל",
  "def": "Psalms of praise recited on festivals and Rosh Chodesh."
 },
 {
  "id": "slichos",
  "term": "slichos",
  "variants": [
   "selichos",
   "slichot",
   "selichot"
  ],
  "he": "סליחות",
  "def": "Prayers for forgiveness recited before and during the High Holiday season."
 },
 {
  "id": "kinnos",
  "term": "kinnos",
  "variants": [
   "kinos",
   "kinnah",
   "kinna"
  ],
  "he": "קינות",
  "def": "Elegies, especially those recited on Tisha B'Av."
 },
 {
  "id": "zemiros",
  "term": "zemiros",
  "variants": [
   "zemirot"
  ],
  "he": "זמירות",
  "def": "Songs sung at the Shabbos table."
 },
 {
  "id": "tehillim",
  "term": "Tehillim",
  "variants": [
   "tehilim",
   "tillim"
  ],
  "he": "תהלים",
  "def": "The Book of Psalms."
 },
 {
  "id": "nusach",
  "term": "nusach",
  "variants": [
   "nuscha"
  ],
  "he": "נוסח",
  "def": "The version or text of the prayers followed by a community."
 },
 {
  "id": "trop",
  "term": "trop",
  "variants": [],
  "he": "טעם",
  "def": "The cantillation notes used when chanting the Torah."
 },
 {
  "id": "niggun",
  "term": "niggun",
  "variants": [
   "nigun",
   "niggunim",
   "nigunim"
  ],
  "he": "ניגון",
  "def": "A melody or tune, especially a religious one."
 },
 {
  "id": "siman",
  "term": "siman",
  "variants": [
   "simanim"
  ],
  "he": "סימן",
  "def": "A numbered section of a halachic work."
 },
 {
  "id": "seif",
  "term": "seif",
  "variants": [
   "seifim"
  ],
  "he": "סעיף",
  "def": "A subsection of a siman in a halachic work."
 },
 {
  "id": "perek",
  "term": "perek",
  "variants": [
   "perakim"
  ],
  "he": "פרק",
  "def": "A chapter."
 },
 {
  "id": "daf",
  "term": "daf",
  "variants": [
   "dapim"
  ],
  "he": "דף",
  "def": "A page, especially a page of the Talmud."
 },
 {
  "id": "meseches",
  "term": "meseches",
  "variants": [
   "maseches",
   "mesechta",
   "masechta",
   "masechet",
   "mesechto"
  ],
  "he": "מסכת",
  "def": "A tractate of the Talmud or Mishnah."
 },
 {
  "id": "mohel",
  "term": "mohel",
  "variants": [
   "mohalim",
   "mohelim",
   "mohels"
  ],
  "he": "מוהל",
  "def": "A person trained to perform circumcision."
 },
 {
  "id": "sandek",
  "term": "sandek",
  "variants": [
   "sandak",
   "sandeks"
  ],
  "he": "סנדק",
  "def": "The person who holds the baby during a bris."
 },
 {
  "id": "kvatter",
  "term": "kvatter",
  "variants": [
   "kvater",
   "kvatterin"
  ],
  "he": "קוואַטער",
  "def": "The person who brings the baby in at a bris (Yiddish)."
 },
 {
  "id": "aufruf",
  "term": "aufruf",
  "variants": [],
  "he": "אויפרוף",
  "def": "The occasion when a chosson is called up to the Torah before his wedding (Yiddish)."
 },
 {
  "id": "priya",
  "term": "priya",
  "variants": [
   "priah"
  ],
  "he": "פריעה",
  "def": "The second stage of circumcision, uncovering the corona."
 },
 {
  "id": "izmel",
  "term": "izmel",
  "variants": [
   "izmail"
  ],
  "he": "איזמל",
  "def": "The knife used by a mohel for circumcision."
 },
 {
  "id": "shochet",
  "term": "shochet",
  "variants": [
   "shochtim",
   "shochetim"
  ],
  "he": "שוחט",
  "def": "A ritual slaughterer."
 },
 {
  "id": "shechita",
  "term": "shechita",
  "variants": [
   "shechitah",
   "shechitoh"
  ],
  "he": "שחיטה",
  "def": "Ritual slaughter of animals and birds."
 },
 {
  "id": "mashgiach",
  "term": "mashgiach",
  "variants": [
   "mashgichim"
  ],
  "he": "משגיח",
  "def": "A supervisor, such as a kashrus supervisor or the spiritual supervisor of a yeshiva."
 },
 {
  "id": "gabai",
  "term": "gabai",
  "variants": [
   "gabbai",
   "gabbaim",
   "gabaim"
  ],
  "he": "גבאי",
  "def": "An official who manages a synagogue or collects charity."
 },
 {
  "id": "shadchan",
  "term": "shadchan",
  "variants": [
   "shadchanim",
   "shadchans"
  ],
  "he": "שדכן",
  "def": "A matchmaker."
 },
 {
  "id": "shidduch",
  "term": "shidduch",
  "variants": [
   "shidduchim",
   "shiduch",
   "shiduchim"
  ],
  "he": "שידוך",
  "def": "A marriage match; a prospective match."
 },
 {
  "id": "chavrusah",
  "term": "chavrusah",
  "variants": [
   "chavrusa",
   "chavrusas",
   "chavruta"
  ],
  "he": "חברותא",
  "def": "A study partner; learning with a partner."
 },
 {
  "id": "meshulach",
  "term": "meshulach",
  "variants": [
   "meshulachim"
  ],
  "he": "משולח",
  "def": "An emissary who collects funds for a charitable or Torah cause."
 },
 {
  "id": "gadol",
  "term": "gadol",
  "variants": [
   "gedolim",
   "gedolei"
  ],
  "he": "גדול",
  "def": "A great Torah sage or leader."
 },
 {
  "id": "moshiach",
  "term": "moshiach",
  "variants": [
   "mashiach",
   "moshiach's"
  ],
  "he": "משיח",
  "def": "The Messiah."
 },
 {
  "id": "klal-yisroel",
  "term": "Klal Yisroel",
  "variants": [
   "klal yisrael"
  ],
  "he": "כלל ישראל",
  "def": "The Jewish people as a whole."
 },
 {
  "id": "shkiah",
  "term": "shkiah",
  "variants": [
   "shkiyah",
   "shekiah"
  ],
  "he": "שקיעה",
  "def": "Sunset."
 },
 {
  "id": "chatzos",
  "term": "chatzos",
  "variants": [
   "chatzot",
   "chatzos hayom"
  ],
  "he": "חצות",
  "def": "Midday or midnight in halachic time."
 },
 {
  "id": "nisayon",
  "term": "nisayon",
  "variants": [
   "nisyonos",
   "nisyonot"
  ],
  "he": "נסיון",
  "def": "A test or spiritual trial."
 },
 {
  "id": "chessed",
  "term": "chessed",
  "variants": [
   "chesed",
   "chasadim"
  ],
  "he": "חסד",
  "def": "Kindness."
 },
 {
  "id": "segulah",
  "term": "segulah",
  "variants": [
   "segula",
   "segulos",
   "segulot"
  ],
  "he": "סגולה",
  "def": "A practice believed to bring a special spiritual benefit."
 },
 {
  "id": "mussar",
  "term": "mussar",
  "variants": [
   "musar"
  ],
  "he": "מוסר",
  "def": "Ethical teaching and self-improvement."
 },
 {
  "id": "dikduk",
  "term": "dikduk",
  "variants": [],
  "he": "דקדוק",
  "def": "Hebrew grammar."
 },
 {
  "id": "gematria",
  "term": "gematria",
  "variants": [
   "gematriah",
   "gematriot"
  ],
  "he": "גימטריא",
  "def": "The numerical value of Hebrew letters and words."
 },
 {
  "id": "klaf",
  "term": "klaf",
  "variants": [],
  "he": "קלף",
  "def": "Parchment, such as that used for tefillin, mezuzos, and sifrei Torah."
 },
 {
  "id": "sheimos",
  "term": "sheimos",
  "variants": [
   "shaimos"
  ],
  "he": "שמות",
  "def": "Worn-out sacred writings that must be buried."
 },
 {
  "id": "tefachim",
  "term": "tefachim",
  "variants": [
   "tefach",
   "tephachim"
  ],
  "he": "טפח",
  "def": "Handbreadths; a tefach is a halachic measure of about 8-10 cm."
 },
 {
  "id": "amos",
  "term": "amos",
  "variants": [],
  "he": "אמות",
  "def": "Cubits; an amah is a halachic measure of about 48-58 cm."
 },
 {
  "id": "mechitza",
  "term": "mechitza",
  "variants": [
   "mechitzah",
   "mechitzos",
   "mechitzot"
  ],
  "he": "מחיצה",
  "def": "A partition; the divider between men and women."
 },
 {
  "id": "lechi",
  "term": "lechi",
  "variants": [
   "lechy"
  ],
  "he": "לחי",
  "def": "A vertical post used as part of an eruv."
 },
 {
  "id": "kapparos",
  "term": "kapparos",
  "variants": [
   "kaparot",
   "kapparot"
  ],
  "he": "כפרות",
  "def": "The custom of symbolically transferring one's sins before Yom Kippur, often using a chicken."
 },
 {
  "id": "mishloach-manos",
  "term": "Mishloach Manos",
  "variants": [
   "shaloch manos",
   "mishloach manot",
   "mishlach manos"
  ],
  "he": "משלוח מנות",
  "def": "Gifts of food sent to friends on Purim."
 },
 {
  "id": "hachnasas-orchim",
  "term": "hachnasas orchim",
  "variants": [
   "hachnasat orchim"
  ],
  "he": "הכנסת אורחים",
  "def": "Hospitality to guests."
 },
 {
  "id": "bikur-cholim",
  "term": "bikur cholim",
  "variants": [
   "bikkur cholim"
  ],
  "he": "ביקור חולים",
  "def": "Visiting the sick."
 },
 {
  "id": "choleh",
  "term": "choleh",
  "variants": [
   "chole",
   "cholim"
  ],
  "he": "חולה",
  "def": "A sick person."
 },
 {
  "id": "avel",
  "term": "avel",
  "variants": [
   "aveilim",
   "aveil"
  ],
  "he": "אבל",
  "def": "A mourner."
 },
 {
  "id": "nifter",
  "term": "nifter",
  "variants": [],
  "he": "נפטר",
  "def": "Passed away."
 },
 {
  "id": "chatzitza",
  "term": "chatzitza",
  "variants": [
   "chatzitzah"
  ],
  "he": "חציצה",
  "def": "A barrier or intervening substance, such as one that invalidates a tevilah."
 },
 {
  "id": "tevilah",
  "term": "tevilah",
  "variants": [
   "tevila",
   "tevillas"
  ],
  "he": "טבילה",
  "def": "Immersion in a mikvah."
 },
 {
  "id": "tovel",
  "term": "tovel",
  "variants": [
   "toveled",
   "toveling",
   "toivel"
  ],
  "he": "טובל",
  "def": "To immerse in a mikvah (Yiddish usage)."
 },
 {
  "id": "yotze",
  "term": "yotze",
  "variants": [
   "yotzei"
  ],
  "he": "יוצא",
  "def": "Fulfilling one's obligation."
 },
 {
  "id": "machmir",
  "term": "machmir",
  "variants": [
   "machmirim"
  ],
  "he": "מחמיר",
  "def": "Being stringent."
 },
 {
  "id": "makpid",
  "term": "makpid",
  "variants": [],
  "he": "מקפיד",
  "def": "Being particular or careful."
 },
 {
  "id": "siyum",
  "term": "siyum",
  "variants": [
   "siyumim"
  ],
  "he": "סיום",
  "def": "A celebration marking the completion of learning a tractate or other body of Torah."
 },
 {
  "id": "chizuk",
  "term": "chizuk",
  "variants": [
   "chizzuk"
  ],
  "he": "חיזוק",
  "def": "Encouragement; strengthening."
 },
 {
  "id": "shalom",
  "term": "shalom",
  "variants": [
   "sholom"
  ],
  "he": "שלום",
  "def": "Peace."
 },
 {
  "id": "sholom-bayis",
  "term": "sholom bayis",
  "variants": [
   "shalom bayis",
   "shalom bayit",
   "sholom bayit"
  ],
  "he": "שלום בית",
  "def": "Peace and harmony in the home."
 },
 {
  "id": "mazel-tov",
  "term": "mazel tov",
  "variants": [
   "mazal tov",
   "mazel-tov"
  ],
  "he": "מזל טוב",
  "def": "Congratulations; literally \"good fortune\"."
 },
 {
  "id": "beis-medrash",
  "term": "Beis Medrash",
  "variants": [
   "beis medresh",
   "beis midrash",
   "bais medrash",
   "beis hamedrash"
  ],
  "he": "בית מדרש",
  "def": "A study hall."
 },
 {
  "id": "beis-hamikdash",
  "term": "Beis HaMikdash",
  "variants": [
   "bais hamikdash",
   "beis hamikdosh",
   "bais hamikdosh"
  ],
  "he": "בית המקדש",
  "def": "The Holy Temple in Jerusalem."
 },
 {
  "id": "beis-din",
  "term": "Beis Din",
  "variants": [
   "bais din"
  ],
  "he": "בית דין",
  "def": "A rabbinical court."
 },
 {
  "id": "chazaras-hashatz",
  "term": "chazaras hashatz",
  "variants": [
   "chazaras hashat\"z",
   "chazarat hashatz"
  ],
  "he": "חזרת הש״ץ",
  "def": "The chazzan's repetition of Shemoneh Esrei."
 },
 {
  "id": "krias-hatorah",
  "term": "krias hatorah",
  "variants": [
   "kriat hatorah"
  ],
  "he": "קריאת התורה",
  "def": "The public reading of the Torah."
 },
 {
  "id": "hoshana-rabbah",
  "term": "Hoshana Rabbah",
  "variants": [
   "hoshana rabba",
   "hoshanah rabbah"
  ],
  "he": "הושענא רבה",
  "def": "The seventh day of Succos."
 },
 {
  "id": "simchas-torah",
  "term": "Simchas Torah",
  "variants": [
   "simchat torah"
  ],
  "he": "שמחת תורה",
  "def": "The festival celebrating the completion of the yearly cycle of Torah readings."
 },
 {
  "id": "boruch-hashem",
  "term": "boruch Hashem",
  "variants": [
   "baruch hashem"
  ],
  "he": "ברוך השם",
  "def": "Thank God; blessed is God."
 },
 {
  "id": "davka",
  "term": "davka",
  "variants": [],
  "he": "דווקא",
  "def": "Specifically; precisely."
 },
 {
  "id": "yid",
  "term": "yid",
  "variants": [
   "yidden"
  ],
  "he": "איד",
  "def": "A Jew (Yiddish)."
 },
 {
  "id": "tatte",
  "term": "tatte",
  "variants": [
   "tate",
   "tatti"
  ],
  "he": "טאַטע",
  "def": "Father (Yiddish)."
 },
 {
  "id": "shver",
  "term": "shver",
  "variants": [],
  "he": "שווער",
  "def": "Father-in-law (Yiddish)."
 },
 {
  "id": "kehilla",
  "term": "kehilla",
  "variants": [
   "kehillah",
   "kehilos",
   "kehillos"
  ],
  "he": "קהילה",
  "def": "A community or congregation."
 },
 {
  "id": "aron",
  "term": "aron",
  "variants": [
   "aron kodesh"
  ],
  "he": "ארון",
  "def": "The ark in which the Torah scrolls are kept."
 },
 {
  "id": "mizbeach",
  "term": "mizbeach",
  "variants": [
   "mizbeyach"
  ],
  "he": "מזבח",
  "def": "The altar."
 },
 {
  "id": "mishkan",
  "term": "Mishkan",
  "variants": [],
  "he": "משכן",
  "def": "The Tabernacle built by the Jews in the wilderness."
 },
 {
  "id": "elul",
  "term": "Elul",
  "variants": [],
  "he": "אלול",
  "def": "The month before Rosh Hashanah, a time of preparation for the High Holidays."
 },
 {
  "id": "adar",
  "term": "Adar",
  "variants": [],
  "he": "אדר",
  "def": "The month in which Purim falls."
 },
 {
  "id": "kislev",
  "term": "Kislev",
  "variants": [],
  "he": "כסלו",
  "def": "The month in which Chanukah begins."
 },
 {
  "id": "tishrei",
  "term": "Tishrei",
  "variants": [
   "tishri"
  ],
  "he": "תשרי",
  "def": "The month of the High Holidays and Succos."
 },
 {
  "id": "sefiras-haomer",
  "term": "sefiras ha'omer",
  "variants": [
   "sefirah",
   "sefira",
   "sefirat haomer"
  ],
  "he": "ספירת העומר",
  "def": "The counting of the Omer, the 49 days between Pesach and Shavuos."
 },
 {
  "id": "karpas",
  "term": "karpas",
  "variants": [],
  "he": "כרפס",
  "def": "The vegetable dipped in salt water at the Pesach Seder."
 },
 {
  "id": "marror",
  "term": "marror",
  "variants": [
   "maror"
  ],
  "he": "מרור",
  "def": "The bitter herbs eaten at the Pesach Seder."
 },
 {
  "id": "semicha",
  "term": "semicha",
  "variants": [
   "semichah"
  ],
  "he": "סמיכה",
  "def": "Rabbinic ordination."
 },
 {
  "id": "drasha",
  "term": "drasha",
  "variants": [
   "drashah",
   "drosha",
   "drashos"
  ],
  "he": "דרשה",
  "def": "A sermon or Torah discourse."
 },
 {
  "id": "mashal",
  "term": "mashal",
  "variants": [
   "meshalim",
   "moshol"
  ],
  "he": "משל",
  "def": "A parable."
 },
 {
  "id": "parnasah",
  "term": "parnasah",
  "variants": [
   "parnassah",
   "parnasa"
  ],
  "he": "פרנסה",
  "def": "Livelihood."
 },
 {
  "id": "emunah",
  "term": "emunah",
  "variants": [],
  "he": "אמונה",
  "def": "Faith."
 },
 {
  "id": "bitachon",
  "term": "bitachon",
  "variants": [],
  "he": "בטחון",
  "def": "Trust in God."
 },
 {
  "id": "tzadik",
  "term": "tzadik",
  "variants": [
   "tzaddik",
   "tzadikim",
   "tzaddikim"
  ],
  "he": "צדיק",
  "def": "A righteous person."
 },
 {
  "id": "niddah",
  "term": "niddah",
  "variants": [
   "nidda",
   "nidah"
  ],
  "he": "נדה",
  "def": "The status of a woman during and after her menstrual period, until immersion in a mikvah."
 },
 {
  "id": "peyos",
  "term": "peyos",
  "variants": [
   "pe'os",
   "payos",
   "peyes"
  ],
  "he": "פאות",
  "def": "Sidelocks."
 },
 {
  "id": "ribis",
  "term": "ribis",
  "variants": [
   "ribbis",
   "ribbit"
  ],
  "he": "רבית",
  "def": "Interest on a loan, which is forbidden between Jews."
 },
 {
  "id": "orlah",
  "term": "orlah",
  "variants": [
   "orla"
  ],
  "he": "ערלה",
  "def": "Fruit of a tree during its first three years, which may not be eaten."
 },
 {
  "id": "lechem",
  "term": "lechem",
  "variants": [],
  "he": "לחם",
  "def": "Bread."
 },
 {
  "id": "mayim",
  "term": "mayim",
  "variants": [],
  "he": "מים",
  "def": "Water."
 },
 {
  "id": "middos",
  "term": "middos",
  "variants": [
   "midot",
   "middot"
  ],
  "he": "מידות",
  "def": "Character traits."
 },
 {
  "id": "shtender",
  "term": "shtender",
  "variants": [
   "shtenders"
  ],
  "he": "שטענדער",
  "def": "A lectern or stand used for learning (Yiddish)."
 },
 {
  "id": "lamdan",
  "term": "lamdan",
  "variants": [
   "lamdanim"
  ],
  "he": "למדן",
  "def": "A learned Torah scholar."
 },
 {
  "id": "chassidishe",
  "term": "chassidishe",
  "variants": [
   "chassidish",
   "chasidishe"
  ],
  "he": "חסידיש",
  "def": "Chassidic (Yiddish)."
 },
 {
  "id": "erliche",
  "term": "erliche",
  "variants": [
   "ehrliche",
   "erlich",
   "ehrlich"
  ],
  "he": "ערליך",
  "def": "Honest, upright, decent (Yiddish)."
 },
 {
  "id": "shas",
  "term": "Shas",
  "variants": [],
  "he": "ש״ס",
  "def": "The Talmud as a whole."
 },
 {
  "id": "amud",
  "term": "amud",
  "variants": [],
  "he": "עמוד",
  "def": "A column of a Talmud page."
 },
 {
  "id": "melamed",
  "term": "melamed",
  "variants": [
   "melamdim"
  ],
  "he": "מלמד",
  "def": "A teacher of young children."
 },
 {
  "id": "shadchanus",
  "term": "shadchanus",
  "variants": [],
  "he": "שדכנות",
  "def": "Matchmaking; a matchmaker's fee."
 },
 {
  "id": "kohen-gadol",
  "term": "kohen gadol",
  "variants": [],
  "he": "כהן גדול",
  "def": "The High Priest."
 },
 {
  "id": "tefillah-betzibbur",
  "term": "tefillah betzibbur",
  "variants": [
   "tefillah b'tzibbur"
  ],
  "he": "תפילה בציבור",
  "def": "Prayer with a minyan."
 },
 {
  "id": "tzibbur",
  "term": "tzibbur",
  "variants": [
   "tzibur"
  ],
  "he": "ציבור",
  "def": "The congregation; the community."
 },
 {
  "id": "yamim-noraim",
  "term": "yamim noraim",
  "variants": [],
  "he": "ימים נוראים",
  "def": "The High Holidays, Rosh Hashanah and Yom Kippur."
 },
 {
  "id": "aseres-yemei-teshuvah",
  "term": "Aseres Yemei Teshuvah",
  "variants": [
   "aseret yemei teshuvah"
  ],
  "he": "עשרת ימי תשובה",
  "def": "The Ten Days of Repentance, from Rosh Hashanah through Yom Kippur."
 },
 {
  "id": "korban",
  "term": "korban",
  "variants": [
   "korbanos",
   "korbonos",
   "korbanot"
  ],
  "he": "קרבן",
  "def": "A sacrifice or offering."
 },
 {
  "id": "kisuy-hadam",
  "term": "kisuy hadam",
  "variants": [],
  "he": "כיסוי הדם",
  "def": "The mitzvah of covering the blood of a slaughtered bird or wild animal."
 },
 {
  "id": "beheimah",
  "term": "beheimah",
  "variants": [
   "beheima",
   "beheimos"
  ],
  "he": "בהמה",
  "def": "An animal, especially a domesticated animal."
 },
 {
  "id": "chalif",
  "term": "chalif",
  "variants": [
   "chalaf"
  ],
  "he": "חלף",
  "def": "The knife used for ritual slaughter."
 },
 {
  "id": "milah",
  "term": "milah",
  "variants": [],
  "he": "מילה",
  "def": "Circumcision."
 },
 {
  "id": "shuckeling",
  "term": "shuckeling",
  "variants": [
   "shuckling",
   "shokeling"
  ],
  "he": "שאָקלען",
  "def": "Swaying back and forth while praying or learning (Yiddish)."
 },
 {
  "id": "vidui",
  "term": "vidui",
  "variants": [
   "viduy"
  ],
  "he": "וידוי",
  "def": "Confession of sins."
 },
 {
  "id": "negel-vasser",
  "term": "negel vasser",
  "variants": [
   "negel vaser",
   "negelwasser"
  ],
  "he": "נעגל וואַסער",
  "def": "Water poured over the hands upon waking (Yiddish)."
 }
];
