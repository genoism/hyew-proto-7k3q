/* HYEW Hebrew glossary — explanations for Hebrew words and short phrases in the sheets.
 * Reuses the glossary tooltip (js/glossary-ui.js, dfn.gl). Keys are Hebrew text
 * normalized: nikkud removed, gershayim/geresh unified, surrounding punctuation removed.
 * hebrewOnly entries are added to HYEW.glossaryTerms so the tooltip can show them;
 * the Latin-only tokenizer never matches them in English text.
 */
window.HYEW = window.HYEW || {};
(function () {
  var T = HYEW.glossaryTerms = HYEW.glossaryTerms || [];
  var extra = [
 {
  "id": "he-chanukah",
  "term": "Chanukah",
  "variants": [],
  "he": "חנוכה",
  "def": "The eight-day winter festival commemorating the rededication of the Beis HaMikdash and the miracle of the oil.",
  "hebrewOnly": true
 },
 {
  "id": "he-yamim-tovim",
  "term": "Yamim Tovim",
  "variants": [],
  "he": "ימים טובים",
  "def": "Festival days on which work is forbidden as on Shabbos, except for certain food preparation.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefeika-dyoma",
  "term": "sefeika d'yoma",
  "variants": [],
  "he": "ספיקא דיומא",
  "def": "The doubt about the calendar date that led to keeping a second day of Yom Tov outside Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishum-sefeika-dyoma",
  "term": "mishum sefeika d'yoma",
  "variants": [],
  "he": "משום ספיקא דיומא",
  "def": "Because of the doubt about the calendar date, the reason a second day of Yom Tov is kept outside Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-eretz-yisrael",
  "term": "Eretz Yisrael",
  "variants": [],
  "he": "ארץ ישראל",
  "def": "The Land of Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesach",
  "term": "Pesach",
  "variants": [],
  "he": "פסח",
  "def": "The festival of Passover, commemorating the Exodus from Egypt.",
  "hebrewOnly": true
 },
 {
  "id": "he-sukkos",
  "term": "Sukkos",
  "variants": [],
  "he": "סוכות",
  "def": "The festival of Sukkos, when we dwell in a sukkah and take the four species.",
  "hebrewOnly": true
 },
 {
  "id": "he-kislev",
  "term": "Kislev",
  "variants": [],
  "he": "כסלו",
  "def": "The month of Kislev, in which Chanukah begins.",
  "hebrewOnly": true
 },
 {
  "id": "he-midoraisa",
  "term": "mid'Oraisa",
  "variants": [],
  "he": "מדאורייתא",
  "def": "By Torah law.",
  "hebrewOnly": true
 },
 {
  "id": "he-midrabbanan",
  "term": "mid'Rabbanan",
  "variants": [],
  "he": "מדרבנן",
  "def": "By rabbinic enactment.",
  "hebrewOnly": true
 },
 {
  "id": "he-adar",
  "term": "Adar",
  "variants": [],
  "he": "אדר",
  "def": "The month of Adar, in which Purim falls.",
  "hebrewOnly": true
 },
 {
  "id": "he-purim",
  "term": "Purim",
  "variants": [],
  "he": "פורים",
  "def": "The festival commemorating the salvation of the Jews in the days of Esther and Mordechai.",
  "hebrewOnly": true
 },
 {
  "id": "he-safek-drabbanan-lkula",
  "term": "safek d'Rabbanan l'kula",
  "variants": [],
  "he": "ספק דרבנן לקולא",
  "def": "The principle that a doubt concerning a rabbinic law is resolved leniently.",
  "hebrewOnly": true
 },
 {
  "id": "he-yevanim",
  "term": "Yevanim",
  "variants": [],
  "he": "יונים",
  "def": "The Greeks; in the Chanukah story, the Syrian-Greek oppressors.",
  "hebrewOnly": true
 },
 {
  "id": "he-neis",
  "term": "neis",
  "variants": [],
  "he": "נס",
  "def": "A miracle.",
  "hebrewOnly": true
 },
 {
  "id": "he-neiros",
  "term": "neiros",
  "variants": [],
  "he": "נרות",
  "def": "Candles or lamps.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-hillel",
  "term": "Beis Hillel",
  "variants": [],
  "he": "בית הלל",
  "def": "The school of Hillel, whose rulings are generally followed in halachah.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-shammai",
  "term": "Beis Shammai",
  "variants": [],
  "he": "בית שמאי",
  "def": "The school of Shammai, which often ruled more stringently than Beis Hillel.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-histaklus",
  "term": "issur histaklus",
  "variants": [],
  "he": "איסור הסתכלות",
  "def": "The prohibition of gazing at things one is forbidden to look at.",
  "hebrewOnly": true
 },
 {
  "id": "he-har-habayis",
  "term": "Har HaBayis",
  "variants": [],
  "he": "הר הבית",
  "def": "The Temple Mount in Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-histaklus",
  "term": "histaklus",
  "variants": [],
  "he": "הסתכלות",
  "def": "Gazing or looking intently.",
  "hebrewOnly": true
 },
 {
  "id": "he-meiikar-hadin",
  "term": "mei'ikar hadin",
  "variants": [],
  "he": "מעיקר הדין",
  "def": "According to the strict letter of the law.",
  "hebrewOnly": true
 },
 {
  "id": "he-nisayon",
  "term": "nisayon",
  "variants": [],
  "he": "נסיון",
  "def": "A test or trial.",
  "hebrewOnly": true
 },
 {
  "id": "he-yosef-hatzaddik",
  "term": "Yosef HaTzaddik",
  "variants": [],
  "he": "יוסף הצדיק",
  "def": "Yosef the righteous, the son of Yaakov.",
  "hebrewOnly": true
 },
 {
  "id": "he-rashei-teivos",
  "term": "rashei teivos",
  "variants": [],
  "he": "ראשי תיבות",
  "def": "An acronym formed from the first letters of words.",
  "hebrewOnly": true
 },
 {
  "id": "he-remazim",
  "term": "remazim",
  "variants": [],
  "he": "רמזים",
  "def": "Hints or allusions.",
  "hebrewOnly": true
 },
 {
  "id": "he-chizuk",
  "term": "chizuk",
  "variants": [],
  "he": "חיזוק",
  "def": "Strengthening or encouragement.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemiras-haeinayim",
  "term": "shemiras ha'einayim",
  "variants": [],
  "he": "שמירת העיניים",
  "def": "Guarding one's eyes from improper sights.",
  "hebrewOnly": true
 },
 {
  "id": "he-koach-hatefillah",
  "term": "koach hatefillah",
  "variants": [],
  "he": "כוח התפילה",
  "def": "The power of prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-refuah-shleimah",
  "term": "refuah shleimah",
  "variants": [],
  "he": "רפואה שלימה",
  "def": "A complete recovery.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudas-hodaah",
  "term": "seudas hoda'ah",
  "variants": [],
  "he": "סעודת הודאה",
  "def": "A meal held to give thanks to Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-shema-koleinu",
  "term": "Shema Koleinu",
  "variants": [],
  "he": "שמע קולנו",
  "def": "\"Hear our voice\": the blessing of Shemoneh Esrei in which personal requests are added.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomea-tefillah",
  "term": "Shome'a Tefillah",
  "variants": [],
  "he": "שומע תפילה",
  "def": "\"Who hears prayer\": the conclusion of the blessing Shema Koleinu.",
  "hebrewOnly": true
 },
 {
  "id": "he-berachah-levatalah",
  "term": "berachah levatalah",
  "variants": [],
  "he": "ברכה לבטלה",
  "def": "A blessing recited in vain, when it was not required.",
  "hebrewOnly": true
 },
 {
  "id": "he-shamash",
  "term": "shamash",
  "variants": [],
  "he": "שמש",
  "def": "The extra Chanukah candle used to kindle the others and from which one may benefit.",
  "hebrewOnly": true
 },
 {
  "id": "he-menorah",
  "term": "menorah",
  "variants": [],
  "he": "מנורה",
  "def": "A candelabrum; on Chanukah, the lamp lit for the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-medurah",
  "term": "medurah",
  "variants": [],
  "he": "מדורה",
  "def": "A bonfire; for Chanukah candles, flames joined together so they look like one.",
  "hebrewOnly": true
 },
 {
  "id": "he-nohagim-haolam",
  "term": "nohagim ha'olam",
  "variants": [],
  "he": "נוהגים העולם",
  "def": "The common practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzad-hadin",
  "term": "mitzad hadin",
  "variants": [],
  "he": "מצד הדין",
  "def": "According to the strict law.",
  "hebrewOnly": true
 },
 {
  "id": "he-neiros-chanukah",
  "term": "neiros Chanukah",
  "variants": [],
  "he": "נרות חנוכה",
  "def": "The Chanukah candles.",
  "hebrewOnly": true
 },
 {
  "id": "he-mehadrin",
  "term": "mehadrin",
  "variants": [],
  "he": "מהדרין",
  "def": "Those who enhance the mitzvah; on Chanukah, lighting one candle per person each night.",
  "hebrewOnly": true
 },
 {
  "id": "he-menoros",
  "term": "menoros",
  "variants": [],
  "he": "מנורות",
  "def": "Menorahs or candelabra.",
  "hebrewOnly": true
 },
 {
  "id": "he-halachos",
  "term": "halachos",
  "variants": [],
  "he": "הלכות",
  "def": "Laws; the rules of halachah.",
  "hebrewOnly": true
 },
 {
  "id": "he-yotzei",
  "term": "yotzei",
  "variants": [],
  "he": "יוצא",
  "def": "To fulfill one's obligation.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-hamotzi",
  "term": "birchas HaMotzi",
  "variants": [],
  "he": "ברכת המוציא",
  "def": "The blessing \"HaMotzi\" recited over bread.",
  "hebrewOnly": true
 },
 {
  "id": "he-kabbalas-shabbos",
  "term": "Kabbalas Shabbos",
  "variants": [],
  "he": "קבלת שבת",
  "def": "The Friday-night prayers welcoming Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-issurim",
  "term": "issurim",
  "variants": [],
  "he": "איסורים",
  "def": "Prohibitions.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaas-hadchak",
  "term": "sha'as hadchak",
  "variants": [],
  "he": "שעת הדחק",
  "def": "A pressing circumstance, in which leniencies may apply.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzibbur",
  "term": "tzibbur",
  "variants": [],
  "he": "ציבור",
  "def": "The congregation or community.",
  "hebrewOnly": true
 },
 {
  "id": "he-tashmish-shel-chol",
  "term": "tashmish shel chol",
  "variants": [],
  "he": "תשמיש של חול",
  "def": "Use for an ordinary, non-sacred purpose.",
  "hebrewOnly": true
 },
 {
  "id": "he-tashmish-shel-kedushah",
  "term": "tashmish shel kedushah",
  "variants": [],
  "he": "תשמיש של קדושה",
  "def": "Use for a sacred purpose, such as learning Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shimush-bderech-arai",
  "term": "shimush b'derech arai",
  "variants": [],
  "he": "שימוש בדרך עראי",
  "def": "Incidental or temporary use.",
  "hebrewOnly": true
 },
 {
  "id": "he-bitul-bshishim",
  "term": "bitul b'shishim",
  "variants": [],
  "he": "ביטול בשישים",
  "def": "Nullification of a forbidden substance in sixty times its volume of permitted food.",
  "hebrewOnly": true
 },
 {
  "id": "he-machmir",
  "term": "machmir",
  "variants": [],
  "he": "מחמיר",
  "def": "One who is stringent.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-nefesh",
  "term": "ba'al nefesh",
  "variants": [],
  "he": "בעל נפש",
  "def": "A scrupulous, G-d-fearing person.",
  "hebrewOnly": true
 },
 {
  "id": "he-torah",
  "term": "Torah",
  "variants": [],
  "he": "תורה",
  "def": "The Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kasher",
  "term": "kasher",
  "variants": [],
  "he": "כשר",
  "def": "Kosher; fit or valid according to halachah.",
  "hebrewOnly": true
 },
 {
  "id": "he-zt-l",
  "term": "zt\"l",
  "variants": [],
  "he": "זצ״ל",
  "def": "\"May the memory of the righteous be a blessing,\" said of someone who has passed away.",
  "hebrewOnly": true
 },
 {
  "id": "he-min-bmino",
  "term": "min b'mino",
  "variants": [],
  "he": "מין במינו",
  "def": "A mixture of a forbidden food with the same kind of permitted food.",
  "hebrewOnly": true
 },
 {
  "id": "he-yavesh-byavesh",
  "term": "yavesh b'yavesh",
  "variants": [],
  "he": "יבש ביבש",
  "def": "A mixture of dry pieces.",
  "hebrewOnly": true
 },
 {
  "id": "he-batel-brov",
  "term": "batel b'rov",
  "variants": [],
  "he": "בטל ברוב",
  "def": "Nullified by the majority.",
  "hebrewOnly": true
 },
 {
  "id": "he-min-bsheeino-mino",
  "term": "min b'she'eino mino",
  "variants": [],
  "he": "מין בשאינו מינו",
  "def": "A mixture of a forbidden food with a different kind of permitted food.",
  "hebrewOnly": true
 },
 {
  "id": "he-bitul-brov",
  "term": "bitul b'rov",
  "variants": [],
  "he": "ביטול ברוב",
  "def": "Nullification by a majority of permitted food.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudas-mitzvah",
  "term": "seudas mitzvah",
  "variants": [],
  "he": "סעודת מצוה",
  "def": "A meal held in connection with a mitzvah, such as a bris or a siyum.",
  "hebrewOnly": true
 },
 {
  "id": "he-chanukas-hamizbeach",
  "term": "chanukas hamizbe'ach",
  "variants": [],
  "he": "חנוכת המזבח",
  "def": "The dedication of the altar.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeshivos",
  "term": "yeshivos",
  "variants": [],
  "he": "ישיבות",
  "def": "Yeshivos, Torah academies.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishpachos",
  "term": "mishpachos",
  "variants": [],
  "he": "משפחות",
  "def": "Families.",
  "hebrewOnly": true
 },
 {
  "id": "he-berachos",
  "term": "berachos",
  "variants": [],
  "he": "ברכות",
  "def": "Blessings.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhagim",
  "term": "minhagim",
  "variants": [],
  "he": "מנהגים",
  "def": "Customs.",
  "hebrewOnly": true
 },
 {
  "id": "he-zerizin-makdimin-lmitzvos",
  "term": "zerizin makdimin l'mitzvos",
  "variants": [],
  "he": "זריזין מקדימין למצוות",
  "def": "The principle that the eager perform mitzvos at the earliest opportunity.",
  "hebrewOnly": true
 },
 {
  "id": "he-poskim",
  "term": "poskim",
  "variants": [],
  "he": "פוסקים",
  "def": "Halachic authorities who issue rulings.",
  "hebrewOnly": true
 },
 {
  "id": "he-nosei-keilim",
  "term": "nosei keilim",
  "variants": [],
  "he": "נושא כלים",
  "def": "A commentator on a major work, such as the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-shekiah",
  "term": "shekiah",
  "variants": [],
  "he": "שקיעה",
  "def": "Sunset.",
  "hebrewOnly": true
 },
 {
  "id": "he-pirsum-hamitzvah",
  "term": "pirsum hamitzvah",
  "variants": [],
  "he": "פרסום המצוה",
  "def": "Publicizing the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-zerizin-makdimin",
  "term": "zerizin makdimin",
  "variants": [],
  "he": "זריזין מקדימין",
  "def": "The principle that the eager perform mitzvos at the earliest opportunity.",
  "hebrewOnly": true
 },
 {
  "id": "he-brov-am-hadras-melech",
  "term": "b'rov am hadras melech",
  "variants": [],
  "he": "ברוב עם הדרת מלך",
  "def": "\"In a multitude of people is the King's glory\": performing a mitzvah with many participants honors Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-makas-bechoros",
  "term": "makas bechoros",
  "variants": [],
  "he": "מכת בכורות",
  "def": "The plague of the firstborn in Egypt.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzos-halailah",
  "term": "chatzos halailah",
  "variants": [],
  "he": "חצות הלילה",
  "def": "Midnight.",
  "hebrewOnly": true
 },
 {
  "id": "he-nafka-mina",
  "term": "nafka mina",
  "variants": [],
  "he": "נפקא מינא",
  "def": "A practical difference between two views.",
  "hebrewOnly": true
 },
 {
  "id": "he-shabbos",
  "term": "Shabbos",
  "variants": [],
  "he": "שבת",
  "def": "The Sabbath.",
  "hebrewOnly": true
 },
 {
  "id": "he-pidyon",
  "term": "pidyon",
  "variants": [],
  "he": "פדיון",
  "def": "Redemption.",
  "hebrewOnly": true
 },
 {
  "id": "he-motzaei-shabbos",
  "term": "motza'ei Shabbos",
  "variants": [],
  "he": "מוציא שבת",
  "def": "Saturday night, after Shabbos has ended.",
  "hebrewOnly": true
 },
 {
  "id": "he-shelo-bizmano",
  "term": "shelo bizmano",
  "variants": [],
  "he": "שלא בזמנו",
  "def": "Not at its proper time.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheelah",
  "term": "she'elah",
  "variants": [],
  "he": "שאלה",
  "def": "A question, especially one brought to a rabbi.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalas-teshuvah",
  "term": "ba'alas teshuvah",
  "variants": [],
  "he": "בעלת תשובה",
  "def": "A woman who has become newly observant.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesukim",
  "term": "pesukim",
  "variants": [],
  "he": "פסוקים",
  "def": "Verses.",
  "hebrewOnly": true
 },
 {
  "id": "he-bechor",
  "term": "bechor",
  "variants": [],
  "he": "בכור",
  "def": "A firstborn.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezuzos",
  "term": "mezuzos",
  "variants": [],
  "he": "מזוזות",
  "def": "Mezuzos, the parchment scrolls affixed to doorposts.",
  "hebrewOnly": true
 },
 {
  "id": "he-rashi",
  "term": "Rashi",
  "variants": [],
  "he": "רש״י",
  "def": "Rabbi Shlomo Yitzchaki, the foremost commentator on Tanach and the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbeinu-tam",
  "term": "Rabbeinu Tam",
  "variants": [],
  "he": "רבינו תם",
  "def": "A leading Tosafist, grandson of Rashi.",
  "hebrewOnly": true
 },
 {
  "id": "he-rama",
  "term": "Rama",
  "variants": [],
  "he": "רמ״א",
  "def": "Rabbi Moshe Isserles, whose glosses on the Shulchan Aruch record Ashkenazic practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezuzah",
  "term": "mezuzah",
  "variants": [],
  "he": "מזוזה",
  "def": "A parchment scroll with Shema passages, affixed to the doorpost.",
  "hebrewOnly": true
 },
 {
  "id": "he-shitos",
  "term": "shitos",
  "variants": [],
  "he": "שיטות",
  "def": "Opinions or approaches.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesharah",
  "term": "pesharah",
  "variants": [],
  "he": "פשרה",
  "def": "A compromise.",
  "hebrewOnly": true
 },
 {
  "id": "he-medakdek",
  "term": "medakdek",
  "variants": [],
  "he": "מדקדק",
  "def": "One who is scrupulous.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-hasefaradim",
  "term": "minhag haSefaradim",
  "variants": [],
  "he": "מנהג הספרדים",
  "def": "The Sephardic custom.",
  "hebrewOnly": true
 },
 {
  "id": "he-ashkenazim",
  "term": "Ashkenazim",
  "variants": [],
  "he": "אשכנזים",
  "def": "Jews of Ashkenazic (Central and Eastern European) tradition.",
  "hebrewOnly": true
 },
 {
  "id": "he-linyan-dina",
  "term": "l'inyan dina",
  "variants": [],
  "he": "לענין דינא",
  "def": "As a matter of practical law.",
  "hebrewOnly": true
 },
 {
  "id": "he-shitah",
  "term": "shitah",
  "variants": [],
  "he": "שיטה",
  "def": "An opinion or approach.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizkufah",
  "term": "bizkufah",
  "variants": [],
  "he": "בזקופה",
  "def": "Upright, vertically.",
  "hebrewOnly": true
 },
 {
  "id": "he-pasul",
  "term": "pasul",
  "variants": [],
  "he": "פסול",
  "def": "Invalid.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-haolam",
  "term": "minhag ha'olam",
  "variants": [],
  "he": "מנהג העולם",
  "def": "The common practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-ikar-hadin",
  "term": "ikar hadin",
  "variants": [],
  "he": "עיקר הדין",
  "def": "The strict letter of the law.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshiyos",
  "term": "parshiyos",
  "variants": [],
  "he": "פרשיות",
  "def": "Torah portions, or the passages written in tefillin and mezuzos.",
  "hebrewOnly": true
 },
 {
  "id": "he-lmaaseh",
  "term": "l'ma'aseh",
  "variants": [],
  "he": "למעשה",
  "def": "In practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-shlom-bayis",
  "term": "shlom bayis",
  "variants": [],
  "he": "שלום בית",
  "def": "Harmony in the home.",
  "hebrewOnly": true
 },
 {
  "id": "he-shalom",
  "term": "shalom",
  "variants": [],
  "he": "שלום",
  "def": "Peace.",
  "hebrewOnly": true
 },
 {
  "id": "he-ner-shabbos",
  "term": "ner Shabbos",
  "variants": [],
  "he": "נר שבת",
  "def": "The Shabbos candle.",
  "hebrewOnly": true
 },
 {
  "id": "he-lichvod-shabbos",
  "term": "lichvod Shabbos",
  "variants": [],
  "he": "לכבוד שבת",
  "def": "In honor of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-kaful",
  "term": "kaful",
  "variants": [],
  "he": "כפול",
  "def": "Double.",
  "hebrewOnly": true
 },
 {
  "id": "he-aseres-hadibros",
  "term": "Aseres HaDibros",
  "variants": [],
  "he": "עשרת הדברות",
  "def": "The Ten Commandments.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmidei-chachamim",
  "term": "talmidei chachamim",
  "variants": [],
  "he": "תלמידי חכמים",
  "def": "Torah scholars.",
  "hebrewOnly": true
 },
 {
  "id": "he-peshat",
  "term": "peshat",
  "variants": [],
  "he": "פשט",
  "def": "The plain meaning.",
  "hebrewOnly": true
 },
 {
  "id": "he-niddah",
  "term": "niddah",
  "variants": [],
  "he": "נדה",
  "def": "The laws concerning a woman during and after her menstrual period.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakas-haner",
  "term": "hadlakas haner",
  "variants": [],
  "he": "הדלקת הנר",
  "def": "Kindling the Shabbos candles.",
  "hebrewOnly": true
 },
 {
  "id": "he-rachmana-litzlan",
  "term": "Rachmana litzlan",
  "variants": [],
  "he": "רח״ל",
  "def": "\"May the Merciful One save us,\" said when mentioning something bad.",
  "hebrewOnly": true
 },
 {
  "id": "he-ishah",
  "term": "ishah",
  "variants": [],
  "he": "אשה",
  "def": "A woman or wife.",
  "hebrewOnly": true
 },
 {
  "id": "he-neder",
  "term": "neder",
  "variants": [],
  "he": "נדר",
  "def": "A vow.",
  "hebrewOnly": true
 },
 {
  "id": "he-leil-shabbos",
  "term": "leil Shabbos",
  "variants": [],
  "he": "ליל שבת",
  "def": "Friday night.",
  "hebrewOnly": true
 },
 {
  "id": "he-kulos",
  "term": "kulos",
  "variants": [],
  "he": "קולות",
  "def": "Leniencies.",
  "hebrewOnly": true
 },
 {
  "id": "he-chumros",
  "term": "chumros",
  "variants": [],
  "he": "חומרות",
  "def": "Stringencies.",
  "hebrewOnly": true
 },
 {
  "id": "he-tevilah-bmikvah",
  "term": "tevilah b'mikvah",
  "variants": [],
  "he": "טבילה במקוה",
  "def": "Immersion in a mikvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakas-haneiros",
  "term": "hadlakas haneiros",
  "variants": [],
  "he": "הדלקת הנרות",
  "def": "Candle lighting.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakas-neiros",
  "term": "hadlakas neiros",
  "variants": [],
  "he": "הדלקת נרות",
  "def": "Candle lighting.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillah-btzibbur",
  "term": "tefillah b'tzibbur",
  "variants": [],
  "he": "תפילה בציבור",
  "def": "Communal prayer with a minyan.",
  "hebrewOnly": true
 },
 {
  "id": "he-vahavta-lreacha-kamocha",
  "term": "v'ahavta l're'acha kamocha",
  "variants": [],
  "he": "ואהבת לרעך כמוך",
  "def": "\"You shall love your fellow as yourself.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-vhalachta-bidrachav",
  "term": "v'halachta bidrachav",
  "variants": [],
  "he": "והלכת בדרכיו",
  "def": "\"And you shall walk in His ways.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-hachnasas-orchim",
  "term": "hachnasas orchim",
  "variants": [],
  "he": "הכנסת אורחים",
  "def": "Welcoming guests.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashivus",
  "term": "chashivus",
  "variants": [],
  "he": "חשיבות",
  "def": "Importance.",
  "hebrewOnly": true
 },
 {
  "id": "he-mizbeach",
  "term": "mizbe'ach",
  "variants": [],
  "he": "מזבח",
  "def": "The altar.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-hamikdash",
  "term": "Beis HaMikdash",
  "variants": [],
  "he": "בית המקדש",
  "def": "The Holy Temple in Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-korbanos",
  "term": "korbanos",
  "variants": [],
  "he": "קרבנות",
  "def": "Offerings brought in the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-avraham-avinu",
  "term": "Avraham Avinu",
  "variants": [],
  "he": "אברהם אבינו",
  "def": "Avraham our forefather.",
  "hebrewOnly": true
 },
 {
  "id": "he-hakadosh-baruch-hu",
  "term": "HaKadosh Baruch Hu",
  "variants": [],
  "he": "הקב״ה",
  "def": "The Holy One, blessed be He.",
  "hebrewOnly": true
 },
 {
  "id": "he-shechinah",
  "term": "Shechinah",
  "variants": [],
  "he": "שכינה",
  "def": "The Divine Presence.",
  "hebrewOnly": true
 },
 {
  "id": "he-ribono-shel-olam",
  "term": "Ribono shel Olam",
  "variants": [],
  "he": "רבונו של עולם",
  "def": "Master of the Universe.",
  "hebrewOnly": true
 },
 {
  "id": "he-pnei-hashechinah",
  "term": "pnei haShechinah",
  "variants": [],
  "he": "פני השכינה",
  "def": "The presence of the Shechinah.",
  "hebrewOnly": true
 },
 {
  "id": "he-reshus-harabim",
  "term": "reshus harabim",
  "variants": [],
  "he": "רשות הרבים",
  "def": "A public domain, such as a public street.",
  "hebrewOnly": true
 },
 {
  "id": "he-taam-kikar",
  "term": "ta'am k'ikar",
  "variants": [],
  "he": "טעם כעיקר",
  "def": "The principle that the taste of a forbidden food has the status of the food itself.",
  "hebrewOnly": true
 },
 {
  "id": "he-kbeitzah",
  "term": "k'beitzah",
  "variants": [],
  "he": "כביצה",
  "def": "The volume of an egg, a halachic measure.",
  "hebrewOnly": true
 },
 {
  "id": "he-achilas-matzah",
  "term": "achilas matzah",
  "variants": [],
  "he": "אכילת מצה",
  "def": "Eating matzah.",
  "hebrewOnly": true
 },
 {
  "id": "he-bitul-issur-lchatchilah",
  "term": "bitul issur l'chatchilah",
  "variants": [],
  "he": "ביטול איסור לכתחילה",
  "def": "Deliberately nullifying a forbidden substance, which is not permitted.",
  "hebrewOnly": true
 },
 {
  "id": "he-pi-shishim",
  "term": "pi shishim",
  "variants": [],
  "he": "פי שישים",
  "def": "Sixty times.",
  "hebrewOnly": true
 },
 {
  "id": "he-mevatlim-issur-lchatchilah",
  "term": "mevatlim issur l'chatchilah",
  "variants": [],
  "he": "מבטלים איסור לכתחילה",
  "def": "One may not deliberately nullify a forbidden substance.",
  "hebrewOnly": true
 },
 {
  "id": "he-choshen-mishpat",
  "term": "Choshen Mishpat",
  "variants": [],
  "he": "חושן משפט",
  "def": "The section of the Shulchan Aruch dealing with monetary and civil law.",
  "hebrewOnly": true
 },
 {
  "id": "he-yerushalayim",
  "term": "Yerushalayim",
  "variants": [],
  "he": "ירושלים",
  "def": "Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudah",
  "term": "seudah",
  "variants": [],
  "he": "סעודה",
  "def": "A meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-tareif",
  "term": "tareif",
  "variants": [],
  "he": "טרף",
  "def": "Non-kosher.",
  "hebrewOnly": true
 },
 {
  "id": "he-zechuyos",
  "term": "zechuyos",
  "variants": [],
  "he": "זכותים",
  "def": "Merits.",
  "hebrewOnly": true
 },
 {
  "id": "he-bris",
  "term": "bris",
  "variants": [],
  "he": "ברית",
  "def": "The covenant; circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-mabul",
  "term": "mabul",
  "variants": [],
  "he": "מבול",
  "def": "The Flood in the time of Noach.",
  "hebrewOnly": true
 },
 {
  "id": "he-hashavas-aveidah",
  "term": "hashavas aveidah",
  "variants": [],
  "he": "השבת אבידה",
  "def": "Returning a lost object to its owner.",
  "hebrewOnly": true
 },
 {
  "id": "he-akum",
  "term": "akum",
  "variants": [],
  "he": "עכו״ם",
  "def": "A non-Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-chillul-hashem",
  "term": "chillul Hashem",
  "variants": [],
  "he": "חילול השם",
  "def": "Desecration of Hashem's name.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiddush-hashem",
  "term": "kiddush Hashem",
  "variants": [],
  "he": "קידוש השם",
  "def": "Sanctification of Hashem's name.",
  "hebrewOnly": true
 },
 {
  "id": "he-yehudi",
  "term": "Yehudi",
  "variants": [],
  "he": "יהודי",
  "def": "A Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-yid",
  "term": "Yid",
  "variants": [],
  "he": "איד",
  "def": "A Jew (Yiddish).",
  "hebrewOnly": true
 },
 {
  "id": "he-yidden",
  "term": "Yidden",
  "variants": [],
  "he": "אידין",
  "def": "Jews (Yiddish).",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillin",
  "term": "tefillin",
  "variants": [],
  "he": "תפילין",
  "def": "Phylacteries, leather boxes containing Torah passages, worn in prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kriah",
  "term": "kriah",
  "variants": [],
  "he": "קריעה",
  "def": "Tearing one's garment as a sign of mourning, as when seeing the site of the destroyed Temple.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekom-hamikdash",
  "term": "mekom haMikdash",
  "variants": [],
  "he": "מקום המקדש",
  "def": "The site of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzaar",
  "term": "tza'ar",
  "variants": [],
  "he": "צער",
  "def": "Pain or distress.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzos",
  "term": "chatzos",
  "variants": [],
  "he": "חצות",
  "def": "Midday or midnight, the midpoint of the day or night.",
  "hebrewOnly": true
 },
 {
  "id": "he-bigdei-shabbos",
  "term": "bigdei Shabbos",
  "variants": [],
  "he": "בגדי שבת",
  "def": "Shabbos clothing.",
  "hebrewOnly": true
 },
 {
  "id": "he-churban-beis-hamikdash",
  "term": "churban Beis HaMikdash",
  "variants": [],
  "he": "חורבן בית המקדש",
  "def": "The destruction of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillos",
  "term": "tefillos",
  "variants": [],
  "he": "תפילות",
  "def": "Prayers.",
  "hebrewOnly": true
 },
 {
  "id": "he-shamayim",
  "term": "shamayim",
  "variants": [],
  "he": "שמים",
  "def": "Heaven.",
  "hebrewOnly": true
 },
 {
  "id": "he-kodesh-hakodashim",
  "term": "Kodesh HaKodashim",
  "variants": [],
  "he": "קודש הקדשים",
  "def": "The Holy of Holies, the innermost chamber of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-masmid",
  "term": "masmid",
  "variants": [],
  "he": "מתמיד",
  "def": "One who learns Torah diligently.",
  "hebrewOnly": true
 },
 {
  "id": "he-makom-kadosh",
  "term": "makom kadosh",
  "variants": [],
  "he": "מקום קדוש",
  "def": "A holy place.",
  "hebrewOnly": true
 },
 {
  "id": "he-chazaras-hashatz",
  "term": "chazaras hashatz",
  "variants": [],
  "he": "חזרת הש״ץ",
  "def": "The repetition of Shemoneh Esrei by the prayer leader.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-hashanah",
  "term": "Rosh Hashanah",
  "variants": [],
  "he": "ראש השנה",
  "def": "The Jewish New Year.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-kippur",
  "term": "Yom Kippur",
  "variants": [],
  "he": "יום כיפור",
  "def": "The Day of Atonement.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolei-acharonim",
  "term": "gedolei Acharonim",
  "variants": [],
  "he": "גדולי אחרונים",
  "def": "The great later authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-makpid",
  "term": "makpid",
  "variants": [],
  "he": "מקפיד",
  "def": "Careful or particular.",
  "hebrewOnly": true
 },
 {
  "id": "he-chumra-balma",
  "term": "chumra b'alma",
  "variants": [],
  "he": "חומרא בעלמא",
  "def": "A mere stringency, not required by the strict law.",
  "hebrewOnly": true
 },
 {
  "id": "he-korban",
  "term": "korban",
  "variants": [],
  "he": "קרבן",
  "def": "An offering brought in the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-hanhagah",
  "term": "hanhagah",
  "variants": [],
  "he": "הנהגה",
  "def": "Conduct or practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmidim",
  "term": "talmidim",
  "variants": [],
  "he": "תלמידים",
  "def": "Students.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefaradim",
  "term": "Sefaradim",
  "variants": [],
  "he": "ספרדים",
  "def": "Sephardic Jews.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedushah",
  "term": "kedushah",
  "variants": [],
  "he": "קדושה",
  "def": "Holiness; also the Kedushah prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-modim-drabbanan",
  "term": "Modim d'Rabbanan",
  "variants": [],
  "he": "מודים דרבנן",
  "def": "The congregational response recited during Modim in the repetition of Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-hamachmir-tavo-alav-berachah",
  "term": "hamachmir tavo alav berachah",
  "variants": [],
  "he": "המחמיר תבוא עליו ברכה",
  "def": "\"One who is stringent will be blessed.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-yamim-noraim",
  "term": "Yamim Nora'im",
  "variants": [],
  "he": "ימים נוראים",
  "def": "The Days of Awe, Rosh Hashanah and Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-piyutim",
  "term": "piyutim",
  "variants": [],
  "he": "פיוטים",
  "def": "Liturgical poems added to the prayers.",
  "hebrewOnly": true
 },
 {
  "id": "he-piyut",
  "term": "piyut",
  "variants": [],
  "he": "פיוט",
  "def": "A liturgical poem.",
  "hebrewOnly": true
 },
 {
  "id": "he-raayah",
  "term": "ra'ayah",
  "variants": [],
  "he": "ראיה",
  "def": "A proof.",
  "hebrewOnly": true
 },
 {
  "id": "he-vidui",
  "term": "vidui",
  "variants": [],
  "he": "ווידוי",
  "def": "Confession.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-hashanah-2",
  "term": "Rosh Hashanah",
  "variants": [],
  "he": "ר״ה",
  "def": "Rosh Hashanah, the Jewish New Year.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-kippur-2",
  "term": "Yom Kippur",
  "variants": [],
  "he": "יו״כ",
  "def": "Yom Kippur, the Day of Atonement.",
  "hebrewOnly": true
 },
 {
  "id": "he-yatza-secharo-bhefsedo",
  "term": "yatza secharo b'hefsedo",
  "variants": [],
  "he": "יצא שכרו בהפסדו",
  "def": "\"His gain is outweighed by his loss.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-aron-hakodesh",
  "term": "aron hakodesh",
  "variants": [],
  "he": "ארון הקודש",
  "def": "The holy ark in the synagogue where the Torah scrolls are kept.",
  "hebrewOnly": true
 },
 {
  "id": "he-gadol-hador",
  "term": "gadol hador",
  "variants": [],
  "he": "גדול הדור",
  "def": "The leading Torah authority of the generation.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolei-hador",
  "term": "gedolei hador",
  "variants": [],
  "he": "גדולי הדור",
  "def": "The leading Torah authorities of the generation.",
  "hebrewOnly": true
 },
 {
  "id": "he-chutzpah",
  "term": "chutzpah",
  "variants": [],
  "he": "חוצפא",
  "def": "Audacity or brazenness.",
  "hebrewOnly": true
 },
 {
  "id": "he-shofar",
  "term": "shofar",
  "variants": [],
  "he": "שופר",
  "def": "The ram's horn blown on Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-tokea",
  "term": "ba'al toke'a",
  "variants": [],
  "he": "בעל תוקע",
  "def": "The one who blows the shofar.",
  "hebrewOnly": true
 },
 {
  "id": "he-chodesh-elul",
  "term": "chodesh Elul",
  "variants": [],
  "he": "חודש אלול",
  "def": "The month of Elul, the month of repentance before Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-erev-rosh-hashanah",
  "term": "erev Rosh Hashanah",
  "variants": [],
  "he": "ערב ראש השנה",
  "def": "The day before Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-teshuvah",
  "term": "teshuvah",
  "variants": [],
  "he": "תשובה",
  "def": "Repentance.",
  "hebrewOnly": true
 },
 {
  "id": "he-min-hatorah",
  "term": "min haTorah",
  "variants": [],
  "he": "מן התורה",
  "def": "By Torah law.",
  "hebrewOnly": true
 },
 {
  "id": "he-satan",
  "term": "Satan",
  "variants": [],
  "he": "שטן",
  "def": "The Satan, the prosecuting angel.",
  "hebrewOnly": true
 },
 {
  "id": "he-zichron-teruah",
  "term": "zichron teruah",
  "variants": [],
  "he": "זכרון תרועה",
  "def": "\"A remembrance of shofar blasts,\" the Torah's description of Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-elul",
  "term": "Elul",
  "variants": [],
  "he": "אלול",
  "def": "The month before Rosh Hashanah, a time of repentance.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-ashkenaz",
  "term": "minhag Ashkenaz",
  "variants": [],
  "he": "מנהג אשכנז",
  "def": "The Ashkenazic custom.",
  "hebrewOnly": true
 },
 {
  "id": "he-tekios",
  "term": "tekios",
  "variants": [],
  "he": "תקיעות",
  "def": "Shofar blasts.",
  "hebrewOnly": true
 },
 {
  "id": "he-yehi-ratzon",
  "term": "Yehi Ratzon",
  "variants": [],
  "he": "יהי רצון",
  "def": "\"May it be Your will,\" the opening of many prayers and of the blessings over the Rosh Hashanah symbolic foods.",
  "hebrewOnly": true
 },
 {
  "id": "he-aveiros",
  "term": "aveiros",
  "variants": [],
  "he": "עבירות",
  "def": "Transgressions.",
  "hebrewOnly": true
 },
 {
  "id": "he-simana-milsa-hi",
  "term": "simana milsa hi",
  "variants": [],
  "he": "סימנא מילתא היא",
  "def": "\"A sign is significant,\" the basis for the Rosh Hashanah symbolic foods.",
  "hebrewOnly": true
 },
 {
  "id": "he-simana-milsa-hi-2",
  "term": "simana milsa hi",
  "variants": [],
  "he": "סימנה מילתא היא",
  "def": "\"A sign is significant,\" the basis for the Rosh Hashanah symbolic foods.",
  "hebrewOnly": true
 },
 {
  "id": "he-geonim",
  "term": "Geonim",
  "variants": [],
  "he": "גאונים",
  "def": "The heads of the Babylonian academies after the Talmudic period.",
  "hebrewOnly": true
 },
 {
  "id": "he-torah-shebichsav",
  "term": "Torah shebichsav",
  "variants": [],
  "he": "תורה שבכתב",
  "def": "The Written Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-torah-shebal-peh",
  "term": "Torah sheb'al peh",
  "variants": [],
  "he": "תורה שבעל פה",
  "def": "The Oral Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-segulah",
  "term": "segulah",
  "variants": [],
  "he": "סגולה",
  "def": "A spiritual remedy or merit believed to bring blessing or protection.",
  "hebrewOnly": true
 },
 {
  "id": "he-hisorerus",
  "term": "hisorerus",
  "variants": [],
  "he": "התעוררות",
  "def": "Spiritual awakening.",
  "hebrewOnly": true
 },
 {
  "id": "he-eis-rachamim",
  "term": "eis rachamim",
  "variants": [],
  "he": "עת רחמים",
  "def": "A time of Divine mercy.",
  "hebrewOnly": true
 },
 {
  "id": "he-siman-tov",
  "term": "siman tov",
  "variants": [],
  "he": "סימן טוב",
  "def": "A good sign.",
  "hebrewOnly": true
 },
 {
  "id": "he-shanah-tovah-umesukah",
  "term": "shanah tovah u'mesukah",
  "variants": [],
  "he": "שנה טובה ומתוקה",
  "def": "\"A good and sweet year.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-chiyuv",
  "term": "chiyuv",
  "variants": [],
  "he": "חיוב",
  "def": "An obligation.",
  "hebrewOnly": true
 },
 {
  "id": "he-chazakah",
  "term": "chazakah",
  "variants": [],
  "he": "חזקה",
  "def": "A presumption based on an established status.",
  "hebrewOnly": true
 },
 {
  "id": "he-tolaim",
  "term": "tola'im",
  "variants": [],
  "he": "תולעים",
  "def": "Worms or insects.",
  "hebrewOnly": true
 },
 {
  "id": "he-chiddush",
  "term": "chiddush",
  "variants": [],
  "he": "חידוש",
  "def": "A novel insight or ruling.",
  "hebrewOnly": true
 },
 {
  "id": "he-osiyos",
  "term": "osiyos",
  "variants": [],
  "he": "אותיות",
  "def": "Letters.",
  "hebrewOnly": true
 },
 {
  "id": "he-notarikon",
  "term": "notarikon",
  "variants": [],
  "he": "נוטריקון",
  "def": "A word read as an acronym or abbreviation of other words.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomer-diras-yisrael",
  "term": "Shomer Diras Yisrael",
  "variants": [],
  "he": "שומר דירת ישראל",
  "def": "\"Guardian of the dwelling of Israel,\" one interpretation of the Name Sha-ddai on the mezuzah.",
  "hebrewOnly": true
 },
 {
  "id": "he-ribono-shel-olam-2",
  "term": "Ribono shel Olam",
  "variants": [],
  "he": "רבש״ע",
  "def": "Master of the Universe.",
  "hebrewOnly": true
 },
 {
  "id": "he-klal-yisrael",
  "term": "Klal Yisrael",
  "variants": [],
  "he": "כלל ישראל",
  "def": "The Jewish people as a whole.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemirah",
  "term": "shemirah",
  "variants": [],
  "he": "שמירה",
  "def": "Protection.",
  "hebrewOnly": true
 },
 {
  "id": "he-kanaim",
  "term": "kana'im",
  "variants": [],
  "he": "קנאים",
  "def": "Zealots.",
  "hebrewOnly": true
 },
 {
  "id": "he-neiros-shabbos",
  "term": "neiros Shabbos",
  "variants": [],
  "he": "נרות שבת",
  "def": "The Shabbos candles.",
  "hebrewOnly": true
 },
 {
  "id": "he-boi-kallah",
  "term": "Bo'i Kallah",
  "variants": [],
  "he": "בואי כלה",
  "def": "\"Come, O bride,\" words of the Lecha Dodi prayer welcoming Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-mizmor-shir-lyom-hashabbos",
  "term": "Mizmor Shir L'Yom HaShabbos",
  "variants": [],
  "he": "מזמור שיר ליום השבת",
  "def": "\"A psalm, a song for the Shabbos day,\" Psalm 92.",
  "hebrewOnly": true
 },
 {
  "id": "he-davka",
  "term": "davka",
  "variants": [],
  "he": "דווקא",
  "def": "Specifically or precisely.",
  "hebrewOnly": true
 },
 {
  "id": "he-davka-2",
  "term": "davka",
  "variants": [],
  "he": "דוקא",
  "def": "Specifically or precisely.",
  "hebrewOnly": true
 },
 {
  "id": "he-melichah",
  "term": "melichah",
  "variants": [],
  "he": "מליחה",
  "def": "Salting meat to draw out its blood.",
  "hebrewOnly": true
 },
 {
  "id": "he-shishim",
  "term": "shishim",
  "variants": [],
  "he": "שישים",
  "def": "Sixty; a forbidden taste is generally nullified in sixty times its volume.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-melachah",
  "term": "issur melachah",
  "variants": [],
  "he": "איסור מלאכה",
  "def": "The prohibition of doing work.",
  "hebrewOnly": true
 },
 {
  "id": "he-minchah",
  "term": "Minchah",
  "variants": [],
  "he": "מנחה",
  "def": "The afternoon prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-niddon",
  "term": "niddon",
  "variants": [],
  "he": "נידון",
  "def": "A discussion or question under debate.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-drabbanan",
  "term": "issur d'Rabbanan",
  "variants": [],
  "he": "איסור דרבנן",
  "def": "A rabbinic prohibition.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-shabbos",
  "term": "kevod Shabbos",
  "variants": [],
  "he": "כבוד שבת",
  "def": "The honor of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-chillul-shabbos",
  "term": "chillul Shabbos",
  "variants": [],
  "he": "חילול שבת",
  "def": "Desecration of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzitzis",
  "term": "tzitzis",
  "variants": [],
  "he": "ציצית",
  "def": "Fringes worn on four-cornered garments.",
  "hebrewOnly": true
 },
 {
  "id": "he-chiddushei-torah",
  "term": "chiddushei Torah",
  "variants": [],
  "he": "חידושי תורה",
  "def": "Novel Torah insights.",
  "hebrewOnly": true
 },
 {
  "id": "he-shir-hashirim",
  "term": "Shir HaShirim",
  "variants": [],
  "he": "שיר השירים",
  "def": "The Song of Songs.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemiras-shabbos",
  "term": "shemiras Shabbos",
  "variants": [],
  "he": "שמירת שבת",
  "def": "Observance of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudah-shelishis",
  "term": "seudah shelishis",
  "variants": [],
  "he": "סעודת שלישית",
  "def": "The third Shabbos meal, eaten in the afternoon.",
  "hebrewOnly": true
 },
 {
  "id": "he-machshavah",
  "term": "machshavah",
  "variants": [],
  "he": "מחשבה",
  "def": "A thought.",
  "hebrewOnly": true
 },
 {
  "id": "he-churban",
  "term": "churban",
  "variants": [],
  "he": "חורבן",
  "def": "Destruction, especially of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-batei-mikdash",
  "term": "batei Mikdash",
  "variants": [],
  "he": "בתי מקדש",
  "def": "The two Holy Temples.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishkan",
  "term": "Mishkan",
  "variants": [],
  "he": "משכן",
  "def": "The Tabernacle built in the desert.",
  "hebrewOnly": true
 },
 {
  "id": "he-rachamim",
  "term": "rachamim",
  "variants": [],
  "he": "רחמים",
  "def": "Mercy.",
  "hebrewOnly": true
 },
 {
  "id": "he-saneigor",
  "term": "saneigor",
  "variants": [],
  "he": "סניגור",
  "def": "A defender or advocate.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiveyachol",
  "term": "kiveyachol",
  "variants": [],
  "he": "כביכול",
  "def": "\"As it were,\" used when speaking of Hashem in human terms.",
  "hebrewOnly": true
 },
 {
  "id": "he-kavod",
  "term": "kavod",
  "variants": [],
  "he": "כבוד",
  "def": "Honor or respect.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeshivah",
  "term": "yeshivah",
  "variants": [],
  "he": "ישיבה",
  "def": "A yeshivah, a Torah academy.",
  "hebrewOnly": true
 },
 {
  "id": "he-byechidus",
  "term": "b'yechidus",
  "variants": [],
  "he": "ביחידות",
  "def": "Privately, without a minyan.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-midrash",
  "term": "beis midrash",
  "variants": [],
  "he": "בית מדרש",
  "def": "A study hall.",
  "hebrewOnly": true
 },
 {
  "id": "he-batei-midrash",
  "term": "batei midrash",
  "variants": [],
  "he": "בתי מדרש",
  "def": "Study halls.",
  "hebrewOnly": true
 },
 {
  "id": "he-bachur",
  "term": "bachur",
  "variants": [],
  "he": "בחור",
  "def": "A young man, often a yeshivah student.",
  "hebrewOnly": true
 },
 {
  "id": "he-hatzalah",
  "term": "hatzalah",
  "variants": [],
  "he": "הצלה",
  "def": "Rescue or salvation.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizchus",
  "term": "bizchus",
  "variants": [],
  "he": "בזכות",
  "def": "In the merit of.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeshuos",
  "term": "yeshuos",
  "variants": [],
  "he": "ישועות",
  "def": "Salvations.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedarim",
  "term": "gedarim",
  "variants": [],
  "he": "גדרים",
  "def": "Boundaries or parameters.",
  "hebrewOnly": true
 },
 {
  "id": "he-zecher-lchurban",
  "term": "zecher l'churban",
  "variants": [],
  "he": "זכר לחורבן",
  "def": "A remembrance of the destruction of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-galus",
  "term": "galus",
  "variants": [],
  "he": "גלות",
  "def": "Exile.",
  "hebrewOnly": true
 },
 {
  "id": "he-amah-al-amah",
  "term": "amah al amah",
  "variants": [],
  "he": "אמה על אמה",
  "def": "A square cubit, the area left unplastered in a home as a remembrance of the destruction.",
  "hebrewOnly": true
 },
 {
  "id": "he-bnei-brak",
  "term": "Bnei Brak",
  "variants": [],
  "he": "בני ברק",
  "def": "The city of Bnei Brak in Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-takanah",
  "term": "takanah",
  "variants": [],
  "he": "תקנה",
  "def": "A rabbinic enactment.",
  "hebrewOnly": true
 },
 {
  "id": "he-takanos",
  "term": "takanos",
  "variants": [],
  "he": "תקנות",
  "def": "Rabbinic enactments.",
  "hebrewOnly": true
 },
 {
  "id": "he-shem-hashem",
  "term": "shem Hashem",
  "variants": [],
  "he": "שם השם",
  "def": "The name of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-siddur",
  "term": "siddur",
  "variants": [],
  "he": "סידור",
  "def": "A prayer book.",
  "hebrewOnly": true
 },
 {
  "id": "he-siddurim",
  "term": "siddurim",
  "variants": [],
  "he": "סידורים",
  "def": "Prayer books.",
  "hebrewOnly": true
 },
 {
  "id": "he-shem-havayah",
  "term": "shem Havayah",
  "variants": [],
  "he": "שם הוי״ה",
  "def": "The Tetragrammaton, the four-letter Name of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-yudin",
  "term": "yudin",
  "variants": [],
  "he": "יודין",
  "def": "The Hebrew letter yud.",
  "hebrewOnly": true
 },
 {
  "id": "he-sof-pasuk",
  "term": "sof pasuk",
  "variants": [],
  "he": "סוף פסוק",
  "def": "The end of a verse.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-chodesh-av",
  "term": "Rosh Chodesh Av",
  "variants": [],
  "he": "ר״ח אב",
  "def": "The first day of the month of Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-tishah-bav",
  "term": "Tishah B'Av",
  "variants": [],
  "he": "ט׳ באב",
  "def": "The ninth of Av, the fast day commemorating the destruction of the Temples.",
  "hebrewOnly": true
 },
 {
  "id": "he-tishah-bav-2",
  "term": "Tishah B'Av",
  "variants": [],
  "he": "תשעה באב",
  "def": "The ninth of Av, the fast day commemorating the destruction of the Temples.",
  "hebrewOnly": true
 },
 {
  "id": "he-yud-av",
  "term": "Yud Av",
  "variants": [],
  "he": "י׳ באב",
  "def": "The tenth of Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-eino-yehudi",
  "term": "eino Yehudi",
  "variants": [],
  "he": "אינו יהודי",
  "def": "A non-Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-einam-yehudim",
  "term": "einam Yehudim",
  "variants": [],
  "he": "אינו יהודים",
  "def": "Non-Jews.",
  "hebrewOnly": true
 },
 {
  "id": "he-erev-rosh-chodesh",
  "term": "erev Rosh Chodesh",
  "variants": [],
  "he": "ערב ראש חודש",
  "def": "The day before Rosh Chodesh.",
  "hebrewOnly": true
 },
 {
  "id": "he-shivah-nekiyim",
  "term": "shivah nekiyim",
  "variants": [],
  "he": "שבעה נקיים",
  "def": "The seven clean days a woman counts before immersing in a mikvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudos-mitzvah",
  "term": "seudos mitzvah",
  "variants": [],
  "he": "סעודות מצוה",
  "def": "Meals held in connection with a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-kibus",
  "term": "issur kibus",
  "variants": [],
  "he": "איסור כיבוס",
  "def": "The prohibition of laundering.",
  "hebrewOnly": true
 },
 {
  "id": "he-shabbos-chazon",
  "term": "Shabbos Chazon",
  "variants": [],
  "he": "שבת חזון",
  "def": "The Shabbos before Tishah B'Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-begadim-chadashim",
  "term": "begadim chadashim",
  "variants": [],
  "he": "בגדים חדשים",
  "def": "New clothes.",
  "hebrewOnly": true
 },
 {
  "id": "he-simchah-yeseirah",
  "term": "simchah yeseirah",
  "variants": [],
  "he": "שמחה יתירה",
  "def": "Extra joy.",
  "hebrewOnly": true
 },
 {
  "id": "he-poskei-zmaneini",
  "term": "poskei zmaneini",
  "variants": [],
  "he": "פוסקי זמנינו",
  "def": "Contemporary halachic authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-ezra-hasofer",
  "term": "Ezra HaSofer",
  "variants": [],
  "he": "עזרא הסופר",
  "def": "Ezra the Scribe.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-shehecheyanu",
  "term": "birchas Shehecheyanu",
  "variants": [],
  "he": "ברכת שהחינו",
  "def": "The blessing Shehecheyanu, recited on new occasions.",
  "hebrewOnly": true
 },
 {
  "id": "he-muktzeh-machmas-gufo",
  "term": "muktzeh machmas gufo",
  "variants": [],
  "he": "מוקצה מחמת גופו",
  "def": "An item that is muktzeh because of what it is, such as a stone.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheeilos-uteshuvos",
  "term": "she'eilos u'teshuvos",
  "variants": [],
  "he": "שו״ת",
  "def": "Responsa, written answers to halachic questions.",
  "hebrewOnly": true
 },
 {
  "id": "he-tiltul-bgufo",
  "term": "tiltul b'gufo",
  "variants": [],
  "he": "טלטול בגופו",
  "def": "Moving a muktzeh item with one's body rather than one's hands.",
  "hebrewOnly": true
 },
 {
  "id": "he-kilachar-yad",
  "term": "kil'achar yad",
  "variants": [],
  "he": "כלאחר יד",
  "def": "Doing an action in an unusual manner, such as with the back of the hand.",
  "hebrewOnly": true
 },
 {
  "id": "he-graf-shel-rei",
  "term": "graf shel re'i",
  "variants": [],
  "he": "גרף של רעי",
  "def": "A repulsive item, such as garbage, which may be removed on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-habriyos",
  "term": "kevod habriyos",
  "variants": [],
  "he": "כבוד הבריות",
  "def": "Human dignity.",
  "hebrewOnly": true
 },
 {
  "id": "he-bheter",
  "term": "b'heter",
  "variants": [],
  "he": "בהיתר",
  "def": "In a permitted way.",
  "hebrewOnly": true
 },
 {
  "id": "he-basis-ldavar-haasur",
  "term": "basis l'davar ha'asur",
  "variants": [],
  "he": "בסיס לדבר האסור",
  "def": "A base for a forbidden item, which itself becomes muktzeh.",
  "hebrewOnly": true
 },
 {
  "id": "he-mayim-acharonim",
  "term": "mayim acharonim",
  "variants": [],
  "he": "מים אחרונים",
  "def": "Water poured over the fingertips before Birchas HaMazon.",
  "hebrewOnly": true
 },
 {
  "id": "he-hesech-hadaas",
  "term": "hesech hada'as",
  "variants": [],
  "he": "היסח הדעת",
  "def": "Distraction or loss of attention.",
  "hebrewOnly": true
 },
 {
  "id": "he-shir-hamaalos",
  "term": "Shir HaMa'alos",
  "variants": [],
  "he": "שיר המעלות",
  "def": "The psalm customarily recited before Birchas HaMazon on certain days.",
  "hebrewOnly": true
 },
 {
  "id": "he-al-naharos-bavel",
  "term": "Al Naharos Bavel",
  "variants": [],
  "he": "על נהרות בבל",
  "def": "Psalm 137, recited before Birchas HaMazon on weekdays.",
  "hebrewOnly": true
 },
 {
  "id": "he-kli",
  "term": "kli",
  "variants": [],
  "he": "כלי",
  "def": "A vessel or utensil.",
  "hebrewOnly": true
 },
 {
  "id": "he-keilim",
  "term": "keilim",
  "variants": [],
  "he": "כלים",
  "def": "Vessels or utensils.",
  "hebrewOnly": true
 },
 {
  "id": "he-tevilah",
  "term": "tevilah",
  "variants": [],
  "he": "טבילה",
  "def": "Immersion.",
  "hebrewOnly": true
 },
 {
  "id": "he-tovel",
  "term": "tovel",
  "variants": [],
  "he": "טובל",
  "def": "Immersing.",
  "hebrewOnly": true
 },
 {
  "id": "he-moreh-horaah",
  "term": "moreh hora'ah",
  "variants": [],
  "he": "מורה הוראה",
  "def": "A rabbi qualified to issue halachic rulings.",
  "hebrewOnly": true
 },
 {
  "id": "he-avos-melachos",
  "term": "avos melachos",
  "variants": [],
  "he": "אבות מלאכות",
  "def": "The primary categories of forbidden Shabbos labor.",
  "hebrewOnly": true
 },
 {
  "id": "he-mochek",
  "term": "mochek",
  "variants": [],
  "he": "מוחק",
  "def": "Erasing, one of the forbidden Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-chachamim",
  "term": "Chachamim",
  "variants": [],
  "he": "חכמים",
  "def": "The Sages.",
  "hebrewOnly": true
 },
 {
  "id": "he-gezeiras-chazal",
  "term": "gezeiras Chazal",
  "variants": [],
  "he": "גזירת חז״ל",
  "def": "A rabbinic decree.",
  "hebrewOnly": true
 },
 {
  "id": "he-assur",
  "term": "assur",
  "variants": [],
  "he": "אסור",
  "def": "Forbidden.",
  "hebrewOnly": true
 },
 {
  "id": "he-mutar",
  "term": "mutar",
  "variants": [],
  "he": "מותר",
  "def": "Permitted.",
  "hebrewOnly": true
 },
 {
  "id": "he-derech-achilah",
  "term": "derech achilah",
  "variants": [],
  "he": "דרך אכילה",
  "def": "The normal manner of eating.",
  "hebrewOnly": true
 },
 {
  "id": "he-derech-kilkul",
  "term": "derech kilkul",
  "variants": [],
  "he": "דרך קילקול",
  "def": "A destructive manner.",
  "hebrewOnly": true
 },
 {
  "id": "he-kosev",
  "term": "kosev",
  "variants": [],
  "he": "כותב",
  "def": "Writing, one of the forbidden Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-lo-silbash",
  "term": "lo silbash",
  "variants": [],
  "he": "לא תלבש",
  "def": "The prohibition against a man wearing women's clothing or vice versa.",
  "hebrewOnly": true
 },
 {
  "id": "he-chasunah",
  "term": "chasunah",
  "variants": [],
  "he": "חתונה",
  "def": "A wedding.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashgiach-ruchani",
  "term": "mashgiach ruchani",
  "variants": [],
  "he": "משגיח רוחני",
  "def": "The spiritual mentor of a yeshivah.",
  "hebrewOnly": true
 },
 {
  "id": "he-nafka-minos",
  "term": "nafka minos",
  "variants": [],
  "he": "נפקא מינות",
  "def": "Practical differences between views.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefirah",
  "term": "sefirah",
  "variants": [],
  "he": "ספירה",
  "def": "Counting, as in Sefiras HaOmer.",
  "hebrewOnly": true
 },
 {
  "id": "he-minyan-metzumtzam",
  "term": "minyan metzumtzam",
  "variants": [],
  "he": "מנין מצומצם",
  "def": "A minyan of exactly ten.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesameach-chassan-vkallah",
  "term": "mesame'ach chassan v'kallah",
  "variants": [],
  "he": "משמח חתן וכלה",
  "def": "Bringing joy to a groom and bride.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheva-berachos",
  "term": "sheva berachos",
  "variants": [],
  "he": "שבע ברכות",
  "def": "The seven blessings recited under the chuppah and at meals after a wedding.",
  "hebrewOnly": true
 },
 {
  "id": "he-anivus",
  "term": "anivus",
  "variants": [],
  "he": "עניוות",
  "def": "Humility.",
  "hebrewOnly": true
 },
 {
  "id": "he-mazal-tov",
  "term": "mazal tov",
  "variants": [],
  "he": "מזל טוב",
  "def": "\"Good fortune,\" a congratulatory greeting.",
  "hebrewOnly": true
 },
 {
  "id": "he-simchas-chassan-vkallah",
  "term": "simchas chassan v'kallah",
  "variants": [],
  "he": "שמחת חתן וכלה",
  "def": "The joy of a groom and bride.",
  "hebrewOnly": true
 },
 {
  "id": "he-chassan",
  "term": "chassan",
  "variants": [],
  "he": "חתן",
  "def": "A groom.",
  "hebrewOnly": true
 },
 {
  "id": "he-kallah",
  "term": "kallah",
  "variants": [],
  "he": "כלה",
  "def": "A bride.",
  "hebrewOnly": true
 },
 {
  "id": "he-melamed-zechus",
  "term": "melamed zechus",
  "variants": [],
  "he": "מלמד זכות",
  "def": "Judging favorably.",
  "hebrewOnly": true
 },
 {
  "id": "he-pritzus",
  "term": "pritzus",
  "variants": [],
  "he": "פריצות",
  "def": "Immodesty.",
  "hebrewOnly": true
 },
 {
  "id": "he-bchavanah",
  "term": "b'chavanah",
  "variants": [],
  "he": "בכוונה",
  "def": "Intentionally.",
  "hebrewOnly": true
 },
 {
  "id": "he-goyim",
  "term": "goyim",
  "variants": [],
  "he": "גויים",
  "def": "Non-Jews.",
  "hebrewOnly": true
 },
 {
  "id": "he-goy",
  "term": "goy",
  "variants": [],
  "he": "גוי",
  "def": "A non-Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-tallis",
  "term": "tallis",
  "variants": [],
  "he": "טלית",
  "def": "A prayer shawl.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechitzah",
  "term": "mechitzah",
  "variants": [],
  "he": "מחיצה",
  "def": "A partition, such as the divider between men and women.",
  "hebrewOnly": true
 },
 {
  "id": "he-makom-kavua-ltefillah",
  "term": "makom kavua l'tefillah",
  "variants": [],
  "he": "מקום קבוע לתפילה",
  "def": "A fixed place for prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekom-tefillah",
  "term": "mekom tefillah",
  "variants": [],
  "he": "מקום תפילה",
  "def": "A place of prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-avodah-shebalev",
  "term": "avodah shebalev",
  "variants": [],
  "he": "עבודה שבלב",
  "def": "\"Service of the heart,\" prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-rambam",
  "term": "Rambam",
  "variants": [],
  "he": "רמב״ם",
  "def": "Rabbi Moshe ben Maimon, author of the Mishneh Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-tefillah",
  "term": "hilchos tefillah",
  "variants": [],
  "he": "הלכות תפילה",
  "def": "The laws of prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-omed-lifnei-hamelech",
  "term": "omed lifnei haMelech",
  "variants": [],
  "he": "עומד לפני המלך",
  "def": "Standing before the King, describing one who is praying.",
  "hebrewOnly": true
 },
 {
  "id": "he-mispallel",
  "term": "mispallel",
  "variants": [],
  "he": "מתפלל",
  "def": "One who prays.",
  "hebrewOnly": true
 },
 {
  "id": "he-ochel-bashuk",
  "term": "ochel bashuk",
  "variants": [],
  "he": "אוכל בשוק",
  "def": "One who eats in the marketplace, conduct the Sages frowned upon.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiddushin",
  "term": "kiddushin",
  "variants": [],
  "he": "קידושין",
  "def": "Betrothal.",
  "hebrewOnly": true
 },
 {
  "id": "he-pasul-leidus",
  "term": "pasul l'eidus",
  "variants": [],
  "he": "פסול לעדות",
  "def": "Disqualified from giving testimony.",
  "hebrewOnly": true
 },
 {
  "id": "he-amen",
  "term": "amen",
  "variants": [],
  "he": "אמן",
  "def": "Amen, said in response to a blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-avodas-hakodesh",
  "term": "avodas hakodesh",
  "variants": [],
  "he": "עבודת הקודש",
  "def": "Holy work.",
  "hebrewOnly": true
 },
 {
  "id": "he-limud-hatorah",
  "term": "limud haTorah",
  "variants": [],
  "he": "לימוד התורה",
  "def": "Torah study.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-haknesses",
  "term": "beis haknesses",
  "variants": [],
  "he": "בית הכנסת",
  "def": "A synagogue.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-haknesses-kavua",
  "term": "beis haknesses kavua",
  "variants": [],
  "he": "בית הכנסת קבוע",
  "def": "A permanent synagogue.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheliach-tzibbur",
  "term": "sheliach tzibbur",
  "variants": [],
  "he": "שליח ציבור",
  "def": "The prayer leader.",
  "hebrewOnly": true
 },
 {
  "id": "he-gabbai",
  "term": "gabbai",
  "variants": [],
  "he": "גבאי",
  "def": "A synagogue or charity official.",
  "hebrewOnly": true
 },
 {
  "id": "he-gabbaim",
  "term": "gabba'im",
  "variants": [],
  "he": "גבאים",
  "def": "Synagogue or charity officials.",
  "hebrewOnly": true
 },
 {
  "id": "he-levatalah",
  "term": "levatalah",
  "variants": [],
  "he": "לבטלה",
  "def": "In vain.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-hashavua",
  "term": "parshas hashavua",
  "variants": [],
  "he": "פרשת השבוע",
  "def": "The weekly Torah portion.",
  "hebrewOnly": true
 },
 {
  "id": "he-shnayim-mikra",
  "term": "shnayim mikra",
  "variants": [],
  "he": "שנים מקרא",
  "def": "Reading the weekly Torah portion twice, together with its Targum.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshah",
  "term": "parshah",
  "variants": [],
  "he": "פרשה",
  "def": "A Torah portion or passage.",
  "hebrewOnly": true
 },
 {
  "id": "he-kkorei-im-hatzibbur",
  "term": "k'korei im hatzibbur",
  "variants": [],
  "he": "כקורא עם הציבור",
  "def": "Like one reading along with the congregation.",
  "hebrewOnly": true
 },
 {
  "id": "he-shnayim-mikra-vechad-targum",
  "term": "shnayim mikra v'echad targum",
  "variants": [],
  "he": "שמו״ת",
  "def": "Reading the weekly portion twice and the Targum once.",
  "hebrewOnly": true
 },
 {
  "id": "he-hoshana-rabbah",
  "term": "Hoshana Rabbah",
  "variants": [],
  "he": "הושענא רבה",
  "def": "The seventh day of Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemini-atzeres",
  "term": "Shemini Atzeres",
  "variants": [],
  "he": "שמיני עצרת",
  "def": "The festival following Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-zman-hamitzvah-min-hamuvchar",
  "term": "zman hamitzvah min hamuvchar",
  "variants": [],
  "he": "זמן המצוה מן המובחר",
  "def": "The preferred time for the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-lamed-tes-melachos",
  "term": "lamed tes melachos",
  "variants": [],
  "he": "ל״ט מלאכות",
  "def": "The thirty-nine categories of forbidden Shabbos labor.",
  "hebrewOnly": true
 },
 {
  "id": "he-melachos",
  "term": "melachos",
  "variants": [],
  "he": "מלאכות",
  "def": "Categories of forbidden Shabbos labor.",
  "hebrewOnly": true
 },
 {
  "id": "he-choresh",
  "term": "choresh",
  "variants": [],
  "he": "חורש",
  "def": "Plowing, one of the forbidden Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-lash",
  "term": "lash",
  "variants": [],
  "he": "לש",
  "def": "Kneading, one of the forbidden Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekalkel",
  "term": "mekalkel",
  "variants": [],
  "he": "מקלקל",
  "def": "One who acts destructively, which can affect liability on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-eitz-hadaas",
  "term": "Eitz HaDa'as",
  "variants": [],
  "he": "עץ הדעת",
  "def": "The Tree of Knowledge.",
  "hebrewOnly": true
 },
 {
  "id": "he-kodesh",
  "term": "kodesh",
  "variants": [],
  "he": "קודש",
  "def": "Holy.",
  "hebrewOnly": true
 },
 {
  "id": "he-chol",
  "term": "chol",
  "variants": [],
  "he": "חול",
  "def": "Non-sacred, weekday.",
  "hebrewOnly": true
 },
 {
  "id": "he-nachash",
  "term": "nachash",
  "variants": [],
  "he": "נחש",
  "def": "A snake; the serpent in Gan Eden.",
  "hebrewOnly": true
 },
 {
  "id": "he-chavah",
  "term": "Chavah",
  "variants": [],
  "he": "חוה",
  "def": "Eve.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedushas-shabbos",
  "term": "kedushas Shabbos",
  "variants": [],
  "he": "קדושת שבת",
  "def": "The holiness of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-nashim",
  "term": "nashim",
  "variants": [],
  "he": "נשים",
  "def": "Women.",
  "hebrewOnly": true
 },
 {
  "id": "he-motzaei-shabbos-kodesh",
  "term": "motza'ei Shabbos kodesh",
  "variants": [],
  "he": "מוצש״ק",
  "def": "Saturday night, after Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-borei-pri-hagafen",
  "term": "Borei Pri HaGafen",
  "variants": [],
  "he": "בורא פרי הגפן",
  "def": "The blessing recited over wine.",
  "hebrewOnly": true
 },
 {
  "id": "he-kos-shel-havdalah",
  "term": "kos shel Havdalah",
  "variants": [],
  "he": "כוס של הבדלה",
  "def": "The Havdalah cup.",
  "hebrewOnly": true
 },
 {
  "id": "he-kos-havdalah",
  "term": "kos Havdalah",
  "variants": [],
  "he": "כוס הבדלה",
  "def": "The Havdalah cup.",
  "hebrewOnly": true
 },
 {
  "id": "he-chamar-medinah",
  "term": "chamar medinah",
  "variants": [],
  "he": "חמר מדינה",
  "def": "A beverage commonly drunk in a region, which may sometimes be used in place of wine.",
  "hebrewOnly": true
 },
 {
  "id": "he-yayin",
  "term": "yayin",
  "variants": [],
  "he": "יין",
  "def": "Wine.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-yisrael",
  "term": "minhag Yisrael",
  "variants": [],
  "he": "מנהג ישראל",
  "def": "A Jewish custom.",
  "hebrewOnly": true
 },
 {
  "id": "he-zecher",
  "term": "zecher",
  "variants": [],
  "he": "זכר",
  "def": "A remembrance.",
  "hebrewOnly": true
 },
 {
  "id": "he-shtei-halechem",
  "term": "shtei halechem",
  "variants": [],
  "he": "שתי הלחם",
  "def": "The two loaves offered in the Beis HaMikdash on Shavuos.",
  "hebrewOnly": true
 },
 {
  "id": "he-shavuos",
  "term": "Shavuos",
  "variants": [],
  "he": "שבועות",
  "def": "The festival of Shavuos, commemorating the giving of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-basar",
  "term": "basar",
  "variants": [],
  "he": "בשר",
  "def": "Meat.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-kashrus",
  "term": "hilchos kashrus",
  "variants": [],
  "he": "הלכות כשרות",
  "def": "The laws of kashrus.",
  "hebrewOnly": true
 },
 {
  "id": "he-shechitah",
  "term": "shechitah",
  "variants": [],
  "he": "שחיטה",
  "def": "Ritual slaughter.",
  "hebrewOnly": true
 },
 {
  "id": "he-midrash",
  "term": "midrash",
  "variants": [],
  "he": "מדרש",
  "def": "A rabbinic exposition of Scripture.",
  "hebrewOnly": true
 },
 {
  "id": "he-moshe-rabbeinu",
  "term": "Moshe Rabbeinu",
  "variants": [],
  "he": "משה רבינו",
  "def": "Moses our teacher.",
  "hebrewOnly": true
 },
 {
  "id": "he-malachim",
  "term": "malachim",
  "variants": [],
  "he": "מלאכים",
  "def": "Angels.",
  "hebrewOnly": true
 },
 {
  "id": "he-har-sinai",
  "term": "Har Sinai",
  "variants": [],
  "he": "הר סיני",
  "def": "Mount Sinai.",
  "hebrewOnly": true
 },
 {
  "id": "he-siyum",
  "term": "siyum",
  "variants": [],
  "he": "סיום",
  "def": "A celebration marking the completion of a tractate or sefer.",
  "hebrewOnly": true
 },
 {
  "id": "he-gemar-mitzvah",
  "term": "gemar mitzvah",
  "variants": [],
  "he": "גמר מצוה",
  "def": "The completion of a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefiras-haomer",
  "term": "Sefiras HaOmer",
  "variants": [],
  "he": "ספירת העומר",
  "def": "Counting the Omer between Pesach and Shavuos.",
  "hebrewOnly": true
 },
 {
  "id": "he-tikkun-leil-shavuos",
  "term": "tikkun leil Shavuos",
  "variants": [],
  "he": "תיקון ליל שבועות",
  "def": "The practice of learning through the night of Shavuos.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-hamakom",
  "term": "minhag hamakom",
  "variants": [],
  "he": "מנהג המקום",
  "def": "The local custom.",
  "hebrewOnly": true
 },
 {
  "id": "he-yuhara",
  "term": "yuhara",
  "variants": [],
  "he": "יוהרא",
  "def": "Arrogance, especially religious ostentation.",
  "hebrewOnly": true
 },
 {
  "id": "he-matan-torah",
  "term": "matan Torah",
  "variants": [],
  "he": "מתן תורה",
  "def": "The giving of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-mayim-megulim",
  "term": "mayim megulim",
  "variants": [],
  "he": "מים מגולים",
  "def": "Uncovered water or drinks, which the Sages warned against drinking.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashkim-megulim",
  "term": "mashkim megulim",
  "variants": [],
  "he": "משקים מגולים",
  "def": "Uncovered beverages, which the Sages warned against drinking.",
  "hebrewOnly": true
 },
 {
  "id": "he-dinim",
  "term": "dinim",
  "variants": [],
  "he": "דינים",
  "def": "Laws.",
  "hebrewOnly": true
 },
 {
  "id": "he-makas-mardus",
  "term": "makas mardus",
  "variants": [],
  "he": "מכת מרדות",
  "def": "Lashes imposed by rabbinic authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-lo-plug",
  "term": "lo plug",
  "variants": [],
  "he": "לא פלוג",
  "def": "The principle that the Sages did not differentiate in their decrees.",
  "hebrewOnly": true
 },
 {
  "id": "he-gezeirah",
  "term": "gezeirah",
  "variants": [],
  "he": "גזירה",
  "def": "A rabbinic decree.",
  "hebrewOnly": true
 },
 {
  "id": "he-nechashim",
  "term": "nechashim",
  "variants": [],
  "he": "נחשים",
  "def": "Snakes.",
  "hebrewOnly": true
 },
 {
  "id": "he-takanas-chazal",
  "term": "takanas Chazal",
  "variants": [],
  "he": "תקנת חז״ל",
  "def": "A rabbinic enactment.",
  "hebrewOnly": true
 },
 {
  "id": "he-meiikar-hahalacha",
  "term": "mei'ikar hahalacha",
  "variants": [],
  "he": "מעיקר הלכה",
  "def": "According to the strict law.",
  "hebrewOnly": true
 },
 {
  "id": "he-meikil",
  "term": "meikil",
  "variants": [],
  "he": "מיקל",
  "def": "One who is lenient.",
  "hebrewOnly": true
 },
 {
  "id": "he-chamira-sakanta-meiisura",
  "term": "chamira sakanta mei'isura",
  "variants": [],
  "he": "חמירה סכנתא מאיסורא",
  "def": "\"Danger is treated more stringently than prohibition.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-chamira-sakanta-meiisura-2",
  "term": "chamira sakanta mei'isura",
  "variants": [],
  "he": "חמירה סכנתא מאיסורה",
  "def": "\"Danger is treated more stringently than prohibition.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-zahir",
  "term": "zahir",
  "variants": [],
  "he": "זהיר",
  "def": "Careful.",
  "hebrewOnly": true
 },
 {
  "id": "he-linas-lailah",
  "term": "linas lailah",
  "variants": [],
  "he": "לינת לילה",
  "def": "Left overnight.",
  "hebrewOnly": true
 },
 {
  "id": "he-semachos",
  "term": "semachos",
  "variants": [],
  "he": "שמחות",
  "def": "Joyous occasions.",
  "hebrewOnly": true
 },
 {
  "id": "he-tachanun",
  "term": "Tachanun",
  "variants": [],
  "he": "תחנון",
  "def": "The penitential prayer recited after Shemoneh Esrei on weekdays.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesach-sheini",
  "term": "Pesach Sheini",
  "variants": [],
  "he": "פסח שני",
  "def": "The \"second Pesach,\" a month after Pesach, for those who could not bring the korban Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-korban-pesach",
  "term": "korban Pesach",
  "variants": [],
  "he": "קרבן פסח",
  "def": "The Pesach offering.",
  "hebrewOnly": true
 },
 {
  "id": "he-yud-daled-nissan",
  "term": "Yud Daled Nissan",
  "variants": [],
  "he": "י״ד ניסן",
  "def": "The fourteenth of Nissan.",
  "hebrewOnly": true
 },
 {
  "id": "he-iyar",
  "term": "Iyar",
  "variants": [],
  "he": "אייר",
  "def": "The month of Iyar.",
  "hebrewOnly": true
 },
 {
  "id": "he-tumah",
  "term": "tumah",
  "variants": [],
  "he": "טומאה",
  "def": "Ritual impurity.",
  "hebrewOnly": true
 },
 {
  "id": "he-misnagdim",
  "term": "Misnagdim",
  "variants": [],
  "he": "מתנגדים",
  "def": "The opponents of the early Chassidic movement.",
  "hebrewOnly": true
 },
 {
  "id": "he-chassidim",
  "term": "Chassidim",
  "variants": [],
  "he": "חסידים",
  "def": "Chassidic Jews.",
  "hebrewOnly": true
 },
 {
  "id": "he-taanis-bahab",
  "term": "ta'anis BaHaB",
  "variants": [],
  "he": "תענית בה״ב",
  "def": "The Monday, Thursday and Monday fasts after Pesach and Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-megillas-taanis",
  "term": "Megillas Ta'anis",
  "variants": [],
  "he": "מגילת תענית",
  "def": "An ancient list of days on which fasting was forbidden.",
  "hebrewOnly": true
 },
 {
  "id": "he-pascha-zeira",
  "term": "Pascha Ze'ira",
  "variants": [],
  "he": "פסחא זעירא",
  "def": "\"The small Pesach,\" Pesach Sheini.",
  "hebrewOnly": true
 },
 {
  "id": "he-ger",
  "term": "ger",
  "variants": [],
  "he": "גר",
  "def": "A convert.",
  "hebrewOnly": true
 },
 {
  "id": "he-regel-bifnei-atzmah",
  "term": "regel bifnei atzmah",
  "variants": [],
  "he": "רגל בפני עצמה",
  "def": "A festival in its own right.",
  "hebrewOnly": true
 },
 {
  "id": "he-shivas-yemei-tashlumin",
  "term": "shiv'as yemei tashlumin",
  "variants": [],
  "he": "שבעת ימי תשלומים",
  "def": "The seven days after Shavuos on which its festival offerings could still be brought.",
  "hebrewOnly": true
 },
 {
  "id": "he-geshmek",
  "term": "geshmek",
  "variants": [],
  "he": "גישמאק",
  "def": "Enjoyment or relish (Yiddish).",
  "hebrewOnly": true
 },
 {
  "id": "he-minyanim",
  "term": "minyanim",
  "variants": [],
  "he": "מנינים",
  "def": "Minyanim, prayer quorums.",
  "hebrewOnly": true
 },
 {
  "id": "he-mispalelim",
  "term": "mispalelim",
  "variants": [],
  "he": "מתפללים",
  "def": "People who pray.",
  "hebrewOnly": true
 },
 {
  "id": "he-shacharis",
  "term": "Shacharis",
  "variants": [],
  "he": "שחרית",
  "def": "The morning prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-chupaso",
  "term": "yom chupaso",
  "variants": [],
  "he": "יום חופתו",
  "def": "One's wedding day.",
  "hebrewOnly": true
 },
 {
  "id": "he-shivas-yemei-hamiluim",
  "term": "shiv'as yemei hamilu'im",
  "variants": [],
  "he": "שבעת ימי המילואים",
  "def": "The seven days of inauguration of the Mishkan.",
  "hebrewOnly": true
 },
 {
  "id": "he-chodesh-nissan",
  "term": "chodesh Nissan",
  "variants": [],
  "he": "חודש ניסן",
  "def": "The month of Nissan.",
  "hebrewOnly": true
 },
 {
  "id": "he-beitzah",
  "term": "beitzah",
  "variants": [],
  "he": "ביצה",
  "def": "An egg.",
  "hebrewOnly": true
 },
 {
  "id": "he-lashon-hakodesh",
  "term": "lashon hakodesh",
  "variants": [],
  "he": "לשון הקודש",
  "def": "The Holy Tongue, Hebrew.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishnayos",
  "term": "mishnayos",
  "variants": [],
  "he": "משניות",
  "def": "Mishnayos, the teachings of the Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-maseches-beitzah",
  "term": "Maseches Beitzah",
  "variants": [],
  "he": "מסכת ביצה",
  "def": "Tractate Beitzah of the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-sakinim",
  "term": "sakinim",
  "variants": [],
  "he": "סכינים",
  "def": "Knives.",
  "hebrewOnly": true
 },
 {
  "id": "he-neitzah-bkarka",
  "term": "ne'itzah b'karka",
  "variants": [],
  "he": "נעיצה בקרקע",
  "def": "Sticking a knife into the ground, a method of cleaning it.",
  "hebrewOnly": true
 },
 {
  "id": "he-maskanah",
  "term": "maskanah",
  "variants": [],
  "he": "מסקנה",
  "def": "A conclusion.",
  "hebrewOnly": true
 },
 {
  "id": "he-ofos",
  "term": "ofos",
  "variants": [],
  "he": "עופות",
  "def": "Birds or fowl.",
  "hebrewOnly": true
 },
 {
  "id": "he-shochet",
  "term": "shochet",
  "variants": [],
  "he": "שוחט",
  "def": "A ritual slaughterer.",
  "hebrewOnly": true
 },
 {
  "id": "he-of",
  "term": "of",
  "variants": [],
  "he": "עוף",
  "def": "A bird or fowl.",
  "hebrewOnly": true
 },
 {
  "id": "he-beitzim",
  "term": "beitzim",
  "variants": [],
  "he": "ביצים",
  "def": "Eggs.",
  "hebrewOnly": true
 },
 {
  "id": "he-chag",
  "term": "chag",
  "variants": [],
  "he": "חג",
  "def": "A festival.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-haftarah",
  "term": "birchas haftarah",
  "variants": [],
  "he": "ברכת הפטרה",
  "def": "The blessings recited over the haftarah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hallel-shalem",
  "term": "Hallel shalem",
  "variants": [],
  "he": "הלל שלם",
  "def": "The complete Hallel.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzi-hallel",
  "term": "chatzi Hallel",
  "variants": [],
  "he": "חצי הלל",
  "def": "Half Hallel, recited on Rosh Chodesh and the latter days of Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-tefillah",
  "term": "ba'al tefillah",
  "variants": [],
  "he": "בעל תפילה",
  "def": "The prayer leader.",
  "hebrewOnly": true
 },
 {
  "id": "he-shema-yisrael",
  "term": "Shema Yisrael",
  "variants": [],
  "he": "שמע ישראל",
  "def": "\"Hear, O Israel,\" the opening words of the Shema.",
  "hebrewOnly": true
 },
 {
  "id": "he-erev-pesach",
  "term": "erev Pesach",
  "variants": [],
  "he": "ערב פסח",
  "def": "The day before Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-ketzach",
  "term": "ketzach",
  "variants": [],
  "he": "קצח",
  "def": "A type of seed mentioned in the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-kli-zechuchis",
  "term": "kli zechuchis",
  "variants": [],
  "he": "כלי זכוכית",
  "def": "A glass vessel.",
  "hebrewOnly": true
 },
 {
  "id": "he-neemanus",
  "term": "ne'emanus",
  "variants": [],
  "he": "נאמנות",
  "def": "Trustworthiness or credibility.",
  "hebrewOnly": true
 },
 {
  "id": "he-machlokes-haposkim",
  "term": "machlokes haposkim",
  "variants": [],
  "he": "מחלוקת הפוסקים",
  "def": "A dispute among halachic authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-ischazek-issura",
  "term": "ischazek issura",
  "variants": [],
  "he": "איתחזק איסורא",
  "def": "A situation where a prohibition was already established.",
  "hebrewOnly": true
 },
 {
  "id": "he-sugya",
  "term": "sugya",
  "variants": [],
  "he": "סוגיא",
  "def": "A Talmudic discussion.",
  "hebrewOnly": true
 },
 {
  "id": "he-zeiah",
  "term": "zei'ah",
  "variants": [],
  "he": "זיעה",
  "def": "Steam or vapor, which can transfer taste.",
  "hebrewOnly": true
 },
 {
  "id": "he-yad-soledes-bo",
  "term": "yad soledes bo",
  "variants": [],
  "he": "יד סולדת בו",
  "def": "The temperature at which a hand would recoil from the heat.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-hailanos",
  "term": "birchas ha'ilanos",
  "variants": [],
  "he": "ברכת האילנות",
  "def": "The blessing recited upon seeing blossoming fruit trees in Nissan.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-hailanos-2",
  "term": "birchas ha'ilanos",
  "variants": [],
  "he": "ברכה האילנות",
  "def": "The blessing recited upon seeing blossoming fruit trees in Nissan.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchos-hareiyah",
  "term": "birchos hare'iyah",
  "variants": [],
  "he": "ברכות הראייה",
  "def": "Blessings recited upon seeing certain sights.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchos-haroeh",
  "term": "birchos haro'eh",
  "variants": [],
  "he": "ברכות הרואה",
  "def": "Blessings recited upon seeing certain sights.",
  "hebrewOnly": true
 },
 {
  "id": "he-bar-mitzvah",
  "term": "bar mitzvah",
  "variants": [],
  "he": "בר מצוה",
  "def": "A boy who has reached the age of mitzvah obligation, or his celebration.",
  "hebrewOnly": true
 },
 {
  "id": "he-lashon-rabim",
  "term": "lashon rabim",
  "variants": [],
  "he": "לשון רבים",
  "def": "The plural form.",
  "hebrewOnly": true
 },
 {
  "id": "he-ilan",
  "term": "ilan",
  "variants": [],
  "he": "אילן",
  "def": "A tree.",
  "hebrewOnly": true
 },
 {
  "id": "he-hiddur-mitzvah",
  "term": "hiddur mitzvah",
  "variants": [],
  "he": "הידור מצוה",
  "def": "Beautifying or enhancing a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-megillah",
  "term": "megillah",
  "variants": [],
  "he": "מגילה",
  "def": "The scroll of Esther, read on Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-megillos",
  "term": "megillos",
  "variants": [],
  "he": "מגילות",
  "def": "Scrolls.",
  "hebrewOnly": true
 },
 {
  "id": "he-chumash",
  "term": "chumash",
  "variants": [],
  "he": "חומש",
  "def": "A volume of the Five Books of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hallel",
  "term": "Hallel",
  "variants": [],
  "he": "הלל",
  "def": "The psalms of praise recited on festivals and Rosh Chodesh.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-korei",
  "term": "ba'al korei",
  "variants": [],
  "he": "בעל קורא",
  "def": "The reader of the Torah or Megillah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hiddurim",
  "term": "hiddurim",
  "variants": [],
  "he": "הידורים",
  "def": "Enhancements of a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-haman",
  "term": "Haman",
  "variants": [],
  "he": "המן",
  "def": "Haman, the villain of the Purim story.",
  "hebrewOnly": true
 },
 {
  "id": "he-lishmah",
  "term": "lishmah",
  "variants": [],
  "he": "לשמה",
  "def": "For its own sake, with the proper intent.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefer-torah",
  "term": "sefer Torah",
  "variants": [],
  "he": "ספר תורה",
  "def": "A Torah scroll.",
  "hebrewOnly": true
 },
 {
  "id": "he-mehudar",
  "term": "mehudar",
  "variants": [],
  "he": "מהודר",
  "def": "Especially beautiful or enhanced.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiyum-hamitzvah",
  "term": "kiyum hamitzvah",
  "variants": [],
  "he": "קיום המצוה",
  "def": "Fulfillment of the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-mitzvah",
  "term": "kevod mitzvah",
  "variants": [],
  "he": "כבוד מצוה",
  "def": "Honoring the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-simchah",
  "term": "simchah",
  "variants": [],
  "he": "שמחה",
  "def": "Joy.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzaddikim",
  "term": "tzaddikim",
  "variants": [],
  "he": "צדיקים",
  "def": "Righteous people.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishenichnas-adar-marbim-bsimchah",
  "term": "mishenichnas Adar marbim b'simchah",
  "variants": [],
  "he": "משנכנס אדר מרבים בשמחה",
  "def": "\"When Adar begins, we increase joy.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-tzidduk-hadin",
  "term": "Tzidduk HaDin",
  "variants": [],
  "he": "צדוק הדין",
  "def": "The prayer acknowledging the justice of Hashem's judgment, recited at a funeral.",
  "hebrewOnly": true
 },
 {
  "id": "he-chodesh-adar",
  "term": "chodesh Adar",
  "variants": [],
  "he": "חודש אדר",
  "def": "The month of Adar.",
  "hebrewOnly": true
 },
 {
  "id": "he-hodaah",
  "term": "hoda'ah",
  "variants": [],
  "he": "הודאה",
  "def": "Thanksgiving.",
  "hebrewOnly": true
 },
 {
  "id": "he-shehakol-nihyah-bidvaro",
  "term": "Shehakol Nihyah Bidvaro",
  "variants": [],
  "he": "שהכל נהיה בדברו",
  "def": "The blessing \"Shehakol\" recited over foods that do not have a specific blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-borei-pri-haeitz",
  "term": "Borei Pri Ha'eitz",
  "variants": [],
  "he": "בורא פרי העץ",
  "def": "The blessing recited over tree fruits.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechaber",
  "term": "Mechaber",
  "variants": [],
  "he": "מחבר",
  "def": "Rabbi Yosef Karo, author of the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-rashba",
  "term": "Rashba",
  "variants": [],
  "he": "רשב״א",
  "def": "Rabbi Shlomo ben Aderet, a leading medieval authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh",
  "term": "Rosh",
  "variants": [],
  "he": "רא״ש",
  "def": "Rabbeinu Asher, a leading medieval authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-hakaras-hatov",
  "term": "hakaras hatov",
  "variants": [],
  "he": "הכרת הטוב",
  "def": "Gratitude.",
  "hebrewOnly": true
 },
 {
  "id": "he-onen",
  "term": "onen",
  "variants": [],
  "he": "אונן",
  "def": "A mourner before the burial of a close relative, who is exempt from mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-patur-mimitzvos",
  "term": "patur mimitzvos",
  "variants": [],
  "he": "פטור ממצות",
  "def": "Exempt from mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-taanis-esther",
  "term": "Ta'anis Esther",
  "variants": [],
  "he": "תענית אסתר",
  "def": "The Fast of Esther, on the day before Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-krias-hamegillah",
  "term": "krias hamegillah",
  "variants": [],
  "he": "קריאת המגילה",
  "def": "The reading of the Megillah.",
  "hebrewOnly": true
 },
 {
  "id": "he-seah",
  "term": "se'ah",
  "variants": [],
  "he": "סאה",
  "def": "A Talmudic measure of volume; a mikvah requires forty se'ah.",
  "hebrewOnly": true
 },
 {
  "id": "he-mikvaos",
  "term": "mikva'os",
  "variants": [],
  "he": "מקוואת",
  "def": "Mikvahs.",
  "hebrewOnly": true
 },
 {
  "id": "he-tevilas-ezra",
  "term": "tevilas Ezra",
  "variants": [],
  "he": "טבילת עזרא",
  "def": "The immersion instituted by Ezra for certain cases of impurity.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzitzah",
  "term": "chatzitzah",
  "variants": [],
  "he": "חציצה",
  "def": "A barrier between the body and the mikvah water that invalidates immersion.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzitzah-drabbanan",
  "term": "chatzitzah d'Rabbanan",
  "variants": [],
  "he": "חציצה דרבנן",
  "def": "A barrier that invalidates immersion only by rabbinic law.",
  "hebrewOnly": true
 },
 {
  "id": "he-bishas-hadchak",
  "term": "bish'as hadchak",
  "variants": [],
  "he": "בשעת הדחק",
  "def": "In a pressing circumstance.",
  "hebrewOnly": true
 },
 {
  "id": "he-niflaos-haborei",
  "term": "niflaos haBorei",
  "variants": [],
  "he": "נפלאות הבורא",
  "def": "The wonders of the Creator.",
  "hebrewOnly": true
 },
 {
  "id": "he-mafkir",
  "term": "mafkir",
  "variants": [],
  "he": "מפקיר",
  "def": "One who renounces ownership.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomrei-shabbos",
  "term": "shomrei Shabbos",
  "variants": [],
  "he": "שומרי שבת",
  "def": "Shabbos observers.",
  "hebrewOnly": true
 },
 {
  "id": "he-eitzos",
  "term": "eitzos",
  "variants": [],
  "he": "עצות",
  "def": "Suggestions or solutions.",
  "hebrewOnly": true
 },
 {
  "id": "he-halachah-lmaaseh",
  "term": "halachah l'ma'aseh",
  "variants": [],
  "he": "הלכה למעשה",
  "def": "The practical ruling.",
  "hebrewOnly": true
 },
 {
  "id": "he-shem-umalchus",
  "term": "shem umalchus",
  "variants": [],
  "he": "שם ומלכות",
  "def": "The mention of Hashem's name and kingship in a blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-gan-eden",
  "term": "Gan Eden",
  "variants": [],
  "he": "גן עדן",
  "def": "The Garden of Eden, or Paradise.",
  "hebrewOnly": true
 },
 {
  "id": "he-choleh",
  "term": "choleh",
  "variants": [],
  "he": "חולה",
  "def": "A sick person.",
  "hebrewOnly": true
 },
 {
  "id": "he-aniyim",
  "term": "aniyim",
  "variants": [],
  "he": "עניים",
  "def": "Poor people.",
  "hebrewOnly": true
 },
 {
  "id": "he-ani",
  "term": "ani",
  "variants": [],
  "he": "עני",
  "def": "A poor person.",
  "hebrewOnly": true
 },
 {
  "id": "he-rofeh",
  "term": "rofeh",
  "variants": [],
  "he": "רופא",
  "def": "A doctor.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-refaeinu",
  "term": "birchas Refa'einu",
  "variants": [],
  "he": "ברכת רפאינו",
  "def": "The blessing for healing in Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-shalom-aleichem",
  "term": "Shalom Aleichem",
  "variants": [],
  "he": "שלום עליכם",
  "def": "\"Peace be upon you,\" a greeting; also the song sung on Friday night.",
  "hebrewOnly": true
 },
 {
  "id": "he-aleichem-shalom",
  "term": "Aleichem Shalom",
  "variants": [],
  "he": "עליכם שלום",
  "def": "\"Upon you be peace,\" the response to Shalom Aleichem.",
  "hebrewOnly": true
 },
 {
  "id": "he-levanah",
  "term": "levanah",
  "variants": [],
  "he": "לבנה",
  "def": "The moon.",
  "hebrewOnly": true
 },
 {
  "id": "he-or-halevanah",
  "term": "or halevanah",
  "variants": [],
  "he": "אור הלבנה",
  "def": "The light of the moon.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheshes-yemei-bereishis",
  "term": "sheshes yemei bereishis",
  "variants": [],
  "he": "ששת ימי הבראשית",
  "def": "The six days of Creation.",
  "hebrewOnly": true
 },
 {
  "id": "he-reshaim",
  "term": "resha'im",
  "variants": [],
  "he": "רשעים",
  "def": "Wicked people.",
  "hebrewOnly": true
 },
 {
  "id": "he-rasha",
  "term": "rasha",
  "variants": [],
  "he": "רשע",
  "def": "A wicked person.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeiush",
  "term": "yei'ush",
  "variants": [],
  "he": "ייאוש",
  "def": "Despair; giving up hope of recovering a lost item.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiddush-hachodesh",
  "term": "kiddush hachodesh",
  "variants": [],
  "he": "קידוש החודש",
  "def": "Sanctifying the new month.",
  "hebrewOnly": true
 },
 {
  "id": "he-yerei-shamayim",
  "term": "yerei shamayim",
  "variants": [],
  "he": "ירא שמים",
  "def": "A G-d-fearing person.",
  "hebrewOnly": true
 },
 {
  "id": "he-libun-kal",
  "term": "libun kal",
  "variants": [],
  "he": "ליבון קל",
  "def": "Light libun, kashering by heating until the other side becomes straw-burnt.",
  "hebrewOnly": true
 },
 {
  "id": "he-stam-yeinam",
  "term": "stam yeinam",
  "variants": [],
  "he": "סתם יינם",
  "def": "Wine of non-Jews, which the Sages forbade.",
  "hebrewOnly": true
 },
 {
  "id": "he-periah",
  "term": "periah",
  "variants": [],
  "he": "פריעה",
  "def": "Folding back the membrane during circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-periah-btziporen",
  "term": "periah b'tziporen",
  "variants": [],
  "he": "פריעה בציפורן",
  "def": "Performing periah with the fingernail.",
  "hebrewOnly": true
 },
 {
  "id": "he-kohen-gadol",
  "term": "Kohen Gadol",
  "variants": [],
  "he": "כהן גדול",
  "def": "The High Priest.",
  "hebrewOnly": true
 },
 {
  "id": "he-sandak",
  "term": "sandak",
  "variants": [],
  "he": "סנדק",
  "def": "The person who holds the baby during a bris.",
  "hebrewOnly": true
 },
 {
  "id": "he-ketores",
  "term": "ketores",
  "variants": [],
  "he": "קטורת",
  "def": "The incense offered in the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-tagim",
  "term": "tagim",
  "variants": [],
  "he": "תגים",
  "def": "The crown-like strokes on certain letters of a Torah scroll.",
  "hebrewOnly": true
 },
 {
  "id": "he-kohanim",
  "term": "kohanim",
  "variants": [],
  "he": "כהנים",
  "def": "Priests, descendants of Aharon.",
  "hebrewOnly": true
 },
 {
  "id": "he-azarah",
  "term": "azarah",
  "variants": [],
  "he": "עזרה",
  "def": "The Temple courtyard.",
  "hebrewOnly": true
 },
 {
  "id": "he-mohel",
  "term": "mohel",
  "variants": [],
  "he": "מוהל",
  "def": "One who performs circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-avi-haben",
  "term": "avi haben",
  "variants": [],
  "he": "אבי הבן",
  "def": "The father of the baby.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-rechitzah",
  "term": "issur rechitzah",
  "variants": [],
  "he": "איסור רחיצה",
  "def": "The prohibition of bathing.",
  "hebrewOnly": true
 },
 {
  "id": "he-ltaanug",
  "term": "l'ta'anug",
  "variants": [],
  "he": "לתענוג",
  "def": "For pleasure.",
  "hebrewOnly": true
 },
 {
  "id": "he-zechus-hamitzvah",
  "term": "zechus hamitzvah",
  "variants": [],
  "he": "זכות המצוה",
  "def": "The merit of the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-eliyahu-hanavi",
  "term": "Eliyahu HaNavi",
  "variants": [],
  "he": "אליהו הנביא",
  "def": "Elijah the Prophet.",
  "hebrewOnly": true
 },
 {
  "id": "he-bishas-habris",
  "term": "bish'as habris",
  "variants": [],
  "he": "בשעת הברית",
  "def": "At the time of the bris.",
  "hebrewOnly": true
 },
 {
  "id": "he-izmel",
  "term": "izmel",
  "variants": [],
  "he": "אזמל",
  "def": "A circumcision knife.",
  "hebrewOnly": true
 },
 {
  "id": "he-gematria",
  "term": "gematria",
  "variants": [],
  "he": "גימטריא",
  "def": "The numerical value of Hebrew letters.",
  "hebrewOnly": true
 },
 {
  "id": "he-milah",
  "term": "milah",
  "variants": [],
  "he": "מילה",
  "def": "Circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-david-hamelech",
  "term": "David HaMelech",
  "variants": [],
  "he": "דוד המלך",
  "def": "King David.",
  "hebrewOnly": true
 },
 {
  "id": "he-mateches",
  "term": "mateches",
  "variants": [],
  "he": "מתכת",
  "def": "Metal.",
  "hebrewOnly": true
 },
 {
  "id": "he-sakin",
  "term": "sakin",
  "variants": [],
  "he": "סכין",
  "def": "A knife.",
  "hebrewOnly": true
 },
 {
  "id": "he-asmechuh-akra",
  "term": "asmechuh akra",
  "variants": [],
  "he": "אסמכוה אקרא",
  "def": "A rabbinic law supported by an allusion in a verse.",
  "hebrewOnly": true
 },
 {
  "id": "he-al-pi-sod",
  "term": "al pi sod",
  "variants": [],
  "he": "על פי סוד",
  "def": "According to Kabbalistic teaching.",
  "hebrewOnly": true
 },
 {
  "id": "he-muktzeh-machmas-chesron-kis",
  "term": "muktzeh machmas chesron kis",
  "variants": [],
  "he": "מוקצה מחמת חסרון כיס",
  "def": "An item that is muktzeh because its owner is careful not to use it for other purposes.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-shabbos",
  "term": "hilchos Shabbos",
  "variants": [],
  "he": "הלכות שבת",
  "def": "The laws of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-zeh-keili-vanveihu",
  "term": "zeh Keili v'anveihu",
  "variants": [],
  "he": "זה קלי ואנוהו",
  "def": "\"This is my G-d and I will glorify Him,\" the source for beautifying mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-bris-kodesh",
  "term": "bris kodesh",
  "variants": [],
  "he": "ברית קודש",
  "def": "The holy covenant, circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-haadam-nifal-kfi-peulosav",
  "term": "ha'adam nif'al k'fi pe'ulosav",
  "variants": [],
  "he": "האדם נפעל כפי פעולותיו",
  "def": "\"A person is shaped by his actions.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-hachitzoniyus-meorer-es-hapnimiyus",
  "term": "hachitzoniyus me'orer es hapnimiyus",
  "variants": [],
  "he": "החיצוניות מעורר את הפנימיות",
  "def": "\"External actions awaken the inner self.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-peamim-rabos",
  "term": "pe'amim rabos",
  "variants": [],
  "he": "פעמים רבות",
  "def": "Many times.",
  "hebrewOnly": true
 },
 {
  "id": "he-neshamah",
  "term": "neshamah",
  "variants": [],
  "he": "נשמה",
  "def": "The soul.",
  "hebrewOnly": true
 },
 {
  "id": "he-takanas-ezra",
  "term": "takanas Ezra",
  "variants": [],
  "he": "תקנת עזרא",
  "def": "An enactment of Ezra.",
  "hebrewOnly": true
 },
 {
  "id": "he-sukar",
  "term": "sukar",
  "variants": [],
  "he": "סוכר",
  "def": "Sugar.",
  "hebrewOnly": true
 },
 {
  "id": "he-midos-tovos",
  "term": "midos tovos",
  "variants": [],
  "he": "מידות טובות",
  "def": "Good character traits.",
  "hebrewOnly": true
 },
 {
  "id": "he-chevra-kadisha",
  "term": "chevra kadisha",
  "variants": [],
  "he": "חברה קדישה",
  "def": "The burial society.",
  "hebrewOnly": true
 },
 {
  "id": "he-ner-ish-uveiso",
  "term": "ner ish u'veiso",
  "variants": [],
  "he": "נר איש וביתו",
  "def": "\"A candle for each man and his household,\" the basic Chanukah obligation.",
  "hebrewOnly": true
 },
 {
  "id": "he-ner-chanukah",
  "term": "ner Chanukah",
  "variants": [],
  "he": "נר חנוכה",
  "def": "A Chanukah candle.",
  "hebrewOnly": true
 },
 {
  "id": "he-pirsumei-mitzvah",
  "term": "pirsumei mitzvah",
  "variants": [],
  "he": "פרסומי מצוה",
  "def": "Publicizing the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-mikdash-meat",
  "term": "mikdash me'at",
  "variants": [],
  "he": "מקדש מעט",
  "def": "\"A miniature sanctuary,\" a synagogue or study hall.",
  "hebrewOnly": true
 },
 {
  "id": "he-arvus",
  "term": "arvus",
  "variants": [],
  "he": "ערבות",
  "def": "Mutual responsibility.",
  "hebrewOnly": true
 },
 {
  "id": "he-kavua",
  "term": "kavua",
  "variants": [],
  "he": "קבוע",
  "def": "Fixed or permanent.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-min-hamuvchar",
  "term": "mitzvah min hamuvchar",
  "variants": [],
  "he": "מצוה מן המובחר",
  "def": "The choicest way of performing a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaavah",
  "term": "sha'avah",
  "variants": [],
  "he": "שעוה",
  "def": "Wax.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakah-osah-mitzvah",
  "term": "hadlakah osah mitzvah",
  "variants": [],
  "he": "הדלקה עושה מצוה",
  "def": "The principle that the kindling itself fulfills the mitzvah of Chanukah lights.",
  "hebrewOnly": true
 },
 {
  "id": "he-hiddur",
  "term": "hiddur",
  "variants": [],
  "he": "הידור",
  "def": "Enhancement of a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-zecher-lamikdash",
  "term": "zecher lamikdash",
  "variants": [],
  "he": "זכר למקדש",
  "def": "A remembrance of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizayon",
  "term": "bizayon",
  "variants": [],
  "he": "בזיון",
  "def": "Disgrace or disrespect.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemen",
  "term": "shemen",
  "variants": [],
  "he": "שמן",
  "def": "Oil.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesiras-nefesh",
  "term": "mesiras nefesh",
  "variants": [],
  "he": "מסירת נפש",
  "def": "Self-sacrifice.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesachek-bkuvya",
  "term": "mesachek b'kuvya",
  "variants": [],
  "he": "משחק בקוביא",
  "def": "A dice or gambling player, who is disqualified from testimony.",
  "hebrewOnly": true
 },
 {
  "id": "he-kasher-leidus",
  "term": "kasher l'eidus",
  "variants": [],
  "he": "כשר לעדות",
  "def": "Qualified to give testimony.",
  "hebrewOnly": true
 },
 {
  "id": "he-shabbos-chanukah",
  "term": "Shabbos Chanukah",
  "variants": [],
  "he": "שבת חנוכה",
  "def": "The Shabbos of Chanukah.",
  "hebrewOnly": true
 },
 {
  "id": "he-neis-chanukah",
  "term": "neis Chanukah",
  "variants": [],
  "he": "נס חנוכה",
  "def": "The Chanukah miracle.",
  "hebrewOnly": true
 },
 {
  "id": "he-neis-gadol-hayah-sham",
  "term": "neis gadol hayah sham",
  "variants": [],
  "he": "נס גדול היה שם",
  "def": "\"A great miracle happened there,\" the words on dreidels in Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-isarusa-dileila",
  "term": "is'arusa dil'eila",
  "variants": [],
  "he": "איתערותא דלעילא",
  "def": "An awakening from Above.",
  "hebrewOnly": true
 },
 {
  "id": "he-isarusa-dilsata",
  "term": "is'arusa dil'sata",
  "variants": [],
  "he": "איתערותא דלתתא",
  "def": "An awakening from below, initiated by people.",
  "hebrewOnly": true
 },
 {
  "id": "he-kushya",
  "term": "kushya",
  "variants": [],
  "he": "קושיא",
  "def": "A difficulty or question.",
  "hebrewOnly": true
 },
 {
  "id": "he-bal-peh",
  "term": "b'al peh",
  "variants": [],
  "he": "בעל פה",
  "def": "Orally.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefarim",
  "term": "sefarim",
  "variants": [],
  "he": "ספרים",
  "def": "Books.",
  "hebrewOnly": true
 },
 {
  "id": "he-anusim",
  "term": "anusim",
  "variants": [],
  "he": "אנוסים",
  "def": "People forced to abandon Jewish practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-toras-hashem",
  "term": "toras Hashem",
  "variants": [],
  "he": "תורת השם",
  "def": "The Torah of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-uvo-sidbak",
  "term": "u'vo sidbak",
  "variants": [],
  "he": "ובו תדבק",
  "def": "\"And to Him you shall cleave.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-derech-eretz",
  "term": "derech eretz",
  "variants": [],
  "he": "דרך ארץ",
  "def": "Proper conduct or courtesy.",
  "hebrewOnly": true
 },
 {
  "id": "he-hefsed",
  "term": "hefsed",
  "variants": [],
  "he": "הפסד",
  "def": "A loss.",
  "hebrewOnly": true
 },
 {
  "id": "he-hefsed-merubeh",
  "term": "hefsed merubeh",
  "variants": [],
  "he": "הפסד מרובה",
  "def": "A substantial loss.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-vheter",
  "term": "issur v'heter",
  "variants": [],
  "he": "איסור והיתר",
  "def": "Prohibitions and permissions, the laws of kosher and non-kosher.",
  "hebrewOnly": true
 },
 {
  "id": "he-parnassah",
  "term": "parnassah",
  "variants": [],
  "he": "פרנסה",
  "def": "Livelihood.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-chanuyos",
  "term": "ba'alei chanuyos",
  "variants": [],
  "he": "בעלי חנויות",
  "def": "Shopkeepers.",
  "hebrewOnly": true
 },
 {
  "id": "he-ones",
  "term": "ones",
  "variants": [],
  "he": "אונס",
  "def": "Circumstances beyond one's control.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizui-mitzvah",
  "term": "bizui mitzvah",
  "variants": [],
  "he": "ביזוי מצוה",
  "def": "Treating a mitzvah with disrespect.",
  "hebrewOnly": true
 },
 {
  "id": "he-bein-hasedarim",
  "term": "bein hasedarim",
  "variants": [],
  "he": "בין הסדרים",
  "def": "The break between study sessions in yeshivah.",
  "hebrewOnly": true
 },
 {
  "id": "he-chutz-laaretz",
  "term": "chutz la'aretz",
  "variants": [],
  "he": "חוץ לארץ",
  "def": "Outside the Land of Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-remez",
  "term": "remez",
  "variants": [],
  "he": "רמז",
  "def": "A hint or allusion.",
  "hebrewOnly": true
 },
 {
  "id": "he-derashah",
  "term": "derashah",
  "variants": [],
  "he": "דרשה",
  "def": "A sermon or homiletical exposition.",
  "hebrewOnly": true
 },
 {
  "id": "he-shalsheles",
  "term": "shalsheles",
  "variants": [],
  "he": "שלשלת",
  "def": "A cantillation mark shaped like a chain, indicating hesitation.",
  "hebrewOnly": true
 },
 {
  "id": "he-inyanim",
  "term": "inyanim",
  "variants": [],
  "he": "ענינים",
  "def": "Matters or subjects.",
  "hebrewOnly": true
 },
 {
  "id": "he-inyan",
  "term": "inyan",
  "variants": [],
  "he": "ענין",
  "def": "A matter, or a point of significance.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesupak",
  "term": "mesupak",
  "variants": [],
  "he": "מסופק",
  "def": "In doubt.",
  "hebrewOnly": true
 },
 {
  "id": "he-hefsek",
  "term": "hefsek",
  "variants": [],
  "he": "הפסק",
  "def": "An interruption.",
  "hebrewOnly": true
 },
 {
  "id": "he-mafsik",
  "term": "mafsik",
  "variants": [],
  "he": "מפסיק",
  "def": "Interrupting.",
  "hebrewOnly": true
 },
 {
  "id": "he-mimaal-lo",
  "term": "mima'al lo",
  "variants": [],
  "he": "ממעל לו",
  "def": "Above it.",
  "hebrewOnly": true
 },
 {
  "id": "he-lshem-mitzvah",
  "term": "l'shem mitzvah",
  "variants": [],
  "he": "לשם מצוה",
  "def": "For the sake of the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-zman-hamitzvah",
  "term": "zman hamitzvah",
  "variants": [],
  "he": "זמן המצוה",
  "def": "The time of the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzirufim-lhakel",
  "term": "tzirufim l'hakel",
  "variants": [],
  "he": "צירופים להקל",
  "def": "Considerations that can be combined to support a leniency.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzirufim",
  "term": "tzirufim",
  "variants": [],
  "he": "צירופים",
  "def": "Considerations combined in a ruling.",
  "hebrewOnly": true
 },
 {
  "id": "he-tziruf",
  "term": "tziruf",
  "variants": [],
  "he": "צירוף",
  "def": "A consideration combined with others in a ruling.",
  "hebrewOnly": true
 },
 {
  "id": "he-btziruf",
  "term": "b'tziruf",
  "variants": [],
  "he": "בצירוף",
  "def": "In combination with.",
  "hebrewOnly": true
 },
 {
  "id": "he-sevarah",
  "term": "sevarah",
  "variants": [],
  "he": "סברא",
  "def": "A logical reasoning.",
  "hebrewOnly": true
 },
 {
  "id": "he-sevaros",
  "term": "sevaros",
  "variants": [],
  "he": "סברות",
  "def": "Logical reasonings.",
  "hebrewOnly": true
 },
 {
  "id": "he-nisbatel-bshishim",
  "term": "nisbatel b'shishim",
  "variants": [],
  "he": "נתבטל בשישים",
  "def": "Was nullified in sixty times its volume.",
  "hebrewOnly": true
 },
 {
  "id": "he-batel-bshishim",
  "term": "batel b'shishim",
  "variants": [],
  "he": "בטל בשישים",
  "def": "Nullified in sixty times its volume.",
  "hebrewOnly": true
 },
 {
  "id": "he-ruchniyus",
  "term": "ruchniyus",
  "variants": [],
  "he": "רוחניות",
  "def": "Spirituality.",
  "hebrewOnly": true
 },
 {
  "id": "he-peshatim",
  "term": "peshatim",
  "variants": [],
  "he": "פשטים",
  "def": "Explanations of the plain meaning.",
  "hebrewOnly": true
 },
 {
  "id": "he-tur",
  "term": "Tur",
  "variants": [],
  "he": "טור",
  "def": "The halachic code of Rabbi Yaakov ben Asher, a basis of the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-bimah",
  "term": "bimah",
  "variants": [],
  "he": "בימה",
  "def": "The raised platform in a synagogue from which the Torah is read.",
  "hebrewOnly": true
 },
 {
  "id": "he-chazon-ish",
  "term": "Chazon Ish",
  "variants": [],
  "he": "חזון איש",
  "def": "Rabbi Avraham Yeshaya Karelitz, a leading 20th-century halachic authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-zachor",
  "term": "zachor",
  "variants": [],
  "he": "זכור",
  "def": "\"Remember.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-shamor",
  "term": "shamor",
  "variants": [],
  "he": "שמור",
  "def": "\"Guard.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-shelah-hakadosh",
  "term": "Shelah HaKadosh",
  "variants": [],
  "he": "שלה הקדוש",
  "def": "Rabbi Yeshaya Horowitz, author of Shnei Luchos HaBris.",
  "hebrewOnly": true
 },
 {
  "id": "he-maamarei-chazal",
  "term": "ma'amarei Chazal",
  "variants": [],
  "he": "מאמרי חז״ל",
  "def": "Teachings of the Sages.",
  "hebrewOnly": true
 },
 {
  "id": "he-avraham",
  "term": "Avraham",
  "variants": [],
  "he": "אברהם",
  "def": "Abraham.",
  "hebrewOnly": true
 },
 {
  "id": "he-maggid-shiur",
  "term": "maggid shiur",
  "variants": [],
  "he": "מגיד שיעור",
  "def": "One who delivers a Torah class.",
  "hebrewOnly": true
 },
 {
  "id": "he-akum-2",
  "term": "akum",
  "variants": [],
  "he": "עכום",
  "def": "A non-Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishkol",
  "term": "mishkol",
  "variants": [],
  "he": "משקול",
  "def": "Weight.",
  "hebrewOnly": true
 },
 {
  "id": "he-midah",
  "term": "midah",
  "variants": [],
  "he": "מידה",
  "def": "Volume or measure.",
  "hebrewOnly": true
 },
 {
  "id": "he-zayin-adar",
  "term": "Zayin Adar",
  "variants": [],
  "he": "ז׳ אדר",
  "def": "The seventh of Adar, the day of Moshe's passing.",
  "hebrewOnly": true
 },
 {
  "id": "he-dor",
  "term": "dor",
  "variants": [],
  "he": "דור",
  "def": "A generation.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbi-shimon-bar-yochai",
  "term": "Rabbi Shimon bar Yochai",
  "variants": [],
  "he": "רבי שמעון בר יוחאי",
  "def": "A leading Tanna, traditionally associated with the Zohar.",
  "hebrewOnly": true
 },
 {
  "id": "he-aveidah",
  "term": "aveidah",
  "variants": [],
  "he": "אבידה",
  "def": "A lost object.",
  "hebrewOnly": true
 },
 {
  "id": "he-meah-shearim",
  "term": "Meah Shearim",
  "variants": [],
  "he": "מאה שערים",
  "def": "A neighborhood in Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-bnei-yerushalayim",
  "term": "bnei Yerushalayim",
  "variants": [],
  "he": "בני ירושלים",
  "def": "Residents of Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-hamikdash-bchurbano",
  "term": "Beis HaMikdash b'churbano",
  "variants": [],
  "he": "בית המקדש בחורבנו",
  "def": "The Beis HaMikdash in its destroyed state.",
  "hebrewOnly": true
 },
 {
  "id": "he-kinyan",
  "term": "kinyan",
  "variants": [],
  "he": "קנין",
  "def": "A formal act of acquisition.",
  "hebrewOnly": true
 },
 {
  "id": "he-matzav",
  "term": "matzav",
  "variants": [],
  "he": "מצב",
  "def": "A situation or condition.",
  "hebrewOnly": true
 },
 {
  "id": "he-maran-zt-l",
  "term": "Maran zt\"l",
  "variants": [],
  "he": "מרן זצ״ל",
  "def": "\"Our master, of blessed memory,\" a title for a leading authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-makri",
  "term": "makri",
  "variants": [],
  "he": "מקריא",
  "def": "One who calls out the words, as for the shofar blower.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashuvim",
  "term": "chashuvim",
  "variants": [],
  "he": "חשובים",
  "def": "Prominent people.",
  "hebrewOnly": true
 },
 {
  "id": "he-chovah",
  "term": "chovah",
  "variants": [],
  "he": "חובה",
  "def": "An obligation.",
  "hebrewOnly": true
 },
 {
  "id": "he-simanim",
  "term": "simanim",
  "variants": [],
  "he": "סימנים",
  "def": "Signs; the symbolic foods eaten on Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kishuf",
  "term": "kishuf",
  "variants": [],
  "he": "כישוף",
  "def": "Sorcery.",
  "hebrewOnly": true
 },
 {
  "id": "he-nikush",
  "term": "nikush",
  "variants": [],
  "he": "ניכוש",
  "def": "Weeding.",
  "hebrewOnly": true
 },
 {
  "id": "he-koach",
  "term": "koach",
  "variants": [],
  "he": "כח",
  "def": "Power or strength.",
  "hebrewOnly": true
 },
 {
  "id": "he-sofer",
  "term": "sofer",
  "variants": [],
  "he": "סופר",
  "def": "A scribe who writes Torah scrolls, tefillin and mezuzos.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezuzas",
  "term": "mezuzas",
  "variants": [],
  "he": "מזוזת",
  "def": "The mezuzah of.",
  "hebrewOnly": true
 },
 {
  "id": "he-sibah",
  "term": "sibah",
  "variants": [],
  "he": "סיבה",
  "def": "A reason or cause.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatichah",
  "term": "chatichah",
  "variants": [],
  "he": "חתיכה",
  "def": "A piece.",
  "hebrewOnly": true
 },
 {
  "id": "he-tirdas-hamelachah",
  "term": "tirdas hamelachah",
  "variants": [],
  "he": "טרדת המלאכה",
  "def": "Preoccupation with work.",
  "hebrewOnly": true
 },
 {
  "id": "he-aruch-laner",
  "term": "Aruch LaNer",
  "variants": [],
  "he": "ערוך לנר",
  "def": "Rabbi Yaakov Ettlinger, author of Aruch LaNer.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemiras-uchvod-shabbos",
  "term": "shemiras u'chvod Shabbos",
  "variants": [],
  "he": "שמירת וכבוד שבת",
  "def": "Observing and honoring Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-pashut",
  "term": "pashut",
  "variants": [],
  "he": "פשוט",
  "def": "Simple or obvious.",
  "hebrewOnly": true
 },
 {
  "id": "he-zocheh",
  "term": "zocheh",
  "variants": [],
  "he": "זוכה",
  "def": "Merits.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheeinam-nimchakim",
  "term": "she'einam nimchakim",
  "variants": [],
  "he": "שאינם נמחקים",
  "def": "That may not be erased.",
  "hebrewOnly": true
 },
 {
  "id": "he-levanim",
  "term": "levanim",
  "variants": [],
  "he": "לבנים",
  "def": "White garments or linens.",
  "hebrewOnly": true
 },
 {
  "id": "he-raui-laachilas-behemah",
  "term": "ra'ui la'achilas behemah",
  "variants": [],
  "he": "ראוי לאכילת בהמה",
  "def": "Fit for an animal to eat.",
  "hebrewOnly": true
 },
 {
  "id": "he-hav-lan-unevarech",
  "term": "hav lan u'nevarech",
  "variants": [],
  "he": "הב לן ונברך",
  "def": "\"Let us bless,\" an invitation to recite Birchas HaMazon.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabosai-nevarech",
  "term": "rabosai nevarech",
  "variants": [],
  "he": "רבותי נברך",
  "def": "\"Gentlemen, let us bless,\" the call to begin the zimun.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-teshuvah",
  "term": "ba'alei teshuvah",
  "variants": [],
  "he": "בעלי תשובה",
  "def": "People who have become newly observant.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomer-torah-umitzvos",
  "term": "shomer Torah u'mitzvos",
  "variants": [],
  "he": "שומר תורה ומצות",
  "def": "One who observes the Torah and mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-matanah",
  "term": "matanah",
  "variants": [],
  "he": "מתנה",
  "def": "A gift.",
  "hebrewOnly": true
 },
 {
  "id": "he-kesivah",
  "term": "kesivah",
  "variants": [],
  "he": "כתיבה",
  "def": "Writing.",
  "hebrewOnly": true
 },
 {
  "id": "he-eino-miskavein",
  "term": "eino miskavein",
  "variants": [],
  "he": "אינו מתכוין",
  "def": "One who does not intend the result.",
  "hebrewOnly": true
 },
 {
  "id": "he-eino-miskavein-2",
  "term": "eino miskavein",
  "variants": [],
  "he": "אינו מתכון",
  "def": "One who does not intend the result.",
  "hebrewOnly": true
 },
 {
  "id": "he-eino-mchavein",
  "term": "eino m'chavein",
  "variants": [],
  "he": "אינו מכוין",
  "def": "One who does not intend the result.",
  "hebrewOnly": true
 },
 {
  "id": "he-haamadah-balma",
  "term": "ha'amadah b'alma",
  "variants": [],
  "he": "העמדה בעלמא",
  "def": "Mere setting in place.",
  "hebrewOnly": true
 },
 {
  "id": "he-lichvodam",
  "term": "lichvodam",
  "variants": [],
  "he": "לכבודם",
  "def": "In their honor.",
  "hebrewOnly": true
 },
 {
  "id": "he-medayek",
  "term": "medayek",
  "variants": [],
  "he": "מדייק",
  "def": "One who is precise or careful.",
  "hebrewOnly": true
 },
 {
  "id": "he-shalom-aleichem-2",
  "term": "Shalom Aleichem",
  "variants": [],
  "he": "שלום אליכם",
  "def": "\"Peace be upon you,\" a greeting.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-hashavua-2",
  "term": "parshas hashavua",
  "variants": [],
  "he": "פרשת השבועה",
  "def": "The weekly Torah portion.",
  "hebrewOnly": true
 },
 {
  "id": "he-mistaber",
  "term": "mistaber",
  "variants": [],
  "he": "מסתבר",
  "def": "Reasonable or logical.",
  "hebrewOnly": true
 },
 {
  "id": "he-shulchan-aruch",
  "term": "Shulchan Aruch",
  "variants": [],
  "he": "שו״ע",
  "def": "The Shulchan Aruch, the code of Jewish law by Rav Yosef Karo.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-vzos-haberachah",
  "term": "Parshas V'Zos HaBerachah",
  "variants": [],
  "he": "פרשת וזאת הברכה",
  "def": "The final Torah portion, read on Simchas Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kilachar-yad-2",
  "term": "kil'achar yad",
  "variants": [],
  "he": "כלאח״י",
  "def": "Doing an action in an unusual manner.",
  "hebrewOnly": true
 },
 {
  "id": "he-kein-afar-tichuach",
  "term": "k'ein afar tichuach",
  "variants": [],
  "he": "כעין עפר תיחוח",
  "def": "Like loose soil.",
  "hebrewOnly": true
 },
 {
  "id": "he-irbuv",
  "term": "irbuv",
  "variants": [],
  "he": "ערבוב",
  "def": "Mixing.",
  "hebrewOnly": true
 },
 {
  "id": "he-matir",
  "term": "matir",
  "variants": [],
  "he": "מתיר",
  "def": "One who permits; or untying.",
  "hebrewOnly": true
 },
 {
  "id": "he-kelalos",
  "term": "kelalos",
  "variants": [],
  "he": "קללות",
  "def": "Curses.",
  "hebrewOnly": true
 },
 {
  "id": "he-noheg",
  "term": "noheg",
  "variants": [],
  "he": "נוהג",
  "def": "Practices or is accustomed.",
  "hebrewOnly": true
 },
 {
  "id": "he-kpeidah",
  "term": "kpeidah",
  "variants": [],
  "he": "קפידה",
  "def": "Insistence or strictness.",
  "hebrewOnly": true
 },
 {
  "id": "he-chavos-yair",
  "term": "Chavos Yair",
  "variants": [],
  "he": "חות יאיר",
  "def": "The responsa of Rabbi Yair Chaim Bacharach.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbeinu-chananel",
  "term": "Rabbeinu Chananel",
  "variants": [],
  "he": "רבינו חננאל",
  "def": "A medieval commentator on the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-gid-hanasheh",
  "term": "gid hanasheh",
  "variants": [],
  "he": "גיד הנשה",
  "def": "The sciatic nerve, forbidden to eat.",
  "hebrewOnly": true
 },
 {
  "id": "he-ravina-and-rav-ashi",
  "term": "Ravina and Rav Ashi",
  "variants": [],
  "he": "רבינא ורב אשי",
  "def": "The Amoraim who led the final editing of the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheifos",
  "term": "she'ifos",
  "variants": [],
  "he": "שאיפות",
  "def": "Aspirations.",
  "hebrewOnly": true
 },
 {
  "id": "he-gilui",
  "term": "gilui",
  "variants": [],
  "he": "גילוי",
  "def": "Being left uncovered.",
  "hebrewOnly": true
 },
 {
  "id": "he-meid",
  "term": "me'id",
  "variants": [],
  "he": "מעיד",
  "def": "Testifies.",
  "hebrewOnly": true
 },
 {
  "id": "he-tashlumin",
  "term": "tashlumin",
  "variants": [],
  "he": "תשלומים",
  "def": "Make-up; completion on a later day.",
  "hebrewOnly": true
 },
 {
  "id": "he-taanos",
  "term": "ta'anos",
  "variants": [],
  "he": "טענות",
  "def": "Claims or complaints.",
  "hebrewOnly": true
 },
 {
  "id": "he-ribui-seudah",
  "term": "ribui seudah",
  "variants": [],
  "he": "ריבוי סעודה",
  "def": "Holding an abundant meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-peleh",
  "term": "peleh",
  "variants": [],
  "he": "פלא",
  "def": "A wonder.",
  "hebrewOnly": true
 },
 {
  "id": "he-tannaim",
  "term": "Tanna'im",
  "variants": [],
  "he": "תנאים",
  "def": "The Sages of the Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tu-biyar",
  "term": "Tu B'Iyar",
  "variants": [],
  "he": "ט״ו אייר",
  "def": "The fifteenth of Iyar.",
  "hebrewOnly": true
 },
 {
  "id": "he-beiah",
  "term": "bei'ah",
  "variants": [],
  "he": "ביעה",
  "def": "The Aramaic word for egg.",
  "hebrewOnly": true
 },
 {
  "id": "he-likkutim",
  "term": "likkutim",
  "variants": [],
  "he": "ליקוטים",
  "def": "Collected teachings.",
  "hebrewOnly": true
 },
 {
  "id": "he-pnei-yehoshua",
  "term": "Pnei Yehoshua",
  "variants": [],
  "he": "פני יהושוע",
  "def": "The Talmud commentary of Rabbi Yaakov Yehoshua Falk.",
  "hebrewOnly": true
 },
 {
  "id": "he-sdei-chemed",
  "term": "Sdei Chemed",
  "variants": [],
  "he": "שדי חמד",
  "def": "The encyclopedic work of Rabbi Chaim Chizkiyahu Medini.",
  "hebrewOnly": true
 },
 {
  "id": "he-kabbalah",
  "term": "kabbalah",
  "variants": [],
  "he": "קבלה",
  "def": "A received tradition; or Kabbalah, Jewish mysticism.",
  "hebrewOnly": true
 },
 {
  "id": "he-adir-adireinu",
  "term": "Adir Adireinu",
  "variants": [],
  "he": "אדיר אדירנו",
  "def": "\"Mighty One, our Might,\" a prayer added in the repetition of Musaf.",
  "hebrewOnly": true
 },
 {
  "id": "he-adir-adireinu-2",
  "term": "Adir Adireinu",
  "variants": [],
  "he": "אדיר אדירינו",
  "def": "\"Mighty One, our Might,\" a prayer added in the repetition of Musaf.",
  "hebrewOnly": true
 },
 {
  "id": "he-shabbos-chol-hamoed-sukkos",
  "term": "Shabbos Chol HaMoed Sukkos",
  "variants": [],
  "he": "שבת חו״ה סוכות",
  "def": "The Shabbos of Chol HaMoed Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-shabbos-vrosh-chodesh",
  "term": "kevod Shabbos v'Rosh Chodesh",
  "variants": [],
  "he": "כבוד שבת וראש חודש",
  "def": "The honor of Shabbos and Rosh Chodesh.",
  "hebrewOnly": true
 },
 {
  "id": "he-tehorah-lbaalah",
  "term": "tehorah l'ba'alah",
  "variants": [],
  "he": "טהורה לבעלה",
  "def": "Permitted to her husband after immersion.",
  "hebrewOnly": true
 },
 {
  "id": "he-katan",
  "term": "katan",
  "variants": [],
  "he": "קטן",
  "def": "A minor, a boy under bar mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-aruch-hashulchan",
  "term": "Aruch HaShulchan",
  "variants": [],
  "he": "ערוך השולחן",
  "def": "The halachic work of Rabbi Yechiel Michel Epstein.",
  "hebrewOnly": true
 },
 {
  "id": "he-midin-issur",
  "term": "midin issur",
  "variants": [],
  "he": "מדין איסור",
  "def": "By virtue of a prohibition.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechuyav",
  "term": "mechuyav",
  "variants": [],
  "he": "מחוייב",
  "def": "Obligated.",
  "hebrewOnly": true
 },
 {
  "id": "he-cholkim",
  "term": "cholkim",
  "variants": [],
  "he": "חולקים",
  "def": "Those who disagree.",
  "hebrewOnly": true
 },
 {
  "id": "he-elyah-rabbah",
  "term": "Elyah Rabbah",
  "variants": [],
  "he": "אליה רבה",
  "def": "The commentary of Rabbi Eliyahu Spira on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekubalim",
  "term": "mekubalim",
  "variants": [],
  "he": "מקובלים",
  "def": "Kabbalists.",
  "hebrewOnly": true
 },
 {
  "id": "he-shelo-tishtakach-toras-megillah",
  "term": "shelo tishtakach toras megillah",
  "variants": [],
  "he": "שלא תשתכח תורת מגילה",
  "def": "So that the laws of the Megillah not be forgotten.",
  "hebrewOnly": true
 },
 {
  "id": "he-kdei-lizkor-es-haneis",
  "term": "k'dei lizkor es haneis",
  "variants": [],
  "he": "כדי לזכור את הנס",
  "def": "In order to remember the miracle.",
  "hebrewOnly": true
 },
 {
  "id": "he-biglilah",
  "term": "biglilah",
  "variants": [],
  "he": "בגלילה",
  "def": "Rolled as a scroll.",
  "hebrewOnly": true
 },
 {
  "id": "he-baer-heitev",
  "term": "Ba'er Heitev",
  "variants": [],
  "he": "באר היטב",
  "def": "A commentary on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-meiri",
  "term": "Meiri",
  "variants": [],
  "he": "מאירי",
  "def": "Rabbi Menachem HaMeiri, a medieval commentator on the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaarei-teshuvah",
  "term": "Sha'arei Teshuvah",
  "variants": [],
  "he": "שע״ת",
  "def": "A commentary on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-gra",
  "term": "Gra",
  "variants": [],
  "he": "גר״א",
  "def": "The Vilna Gaon, Rabbi Eliyahu of Vilna.",
  "hebrewOnly": true
 },
 {
  "id": "he-klaf-avodas-yad",
  "term": "klaf avodas yad",
  "variants": [],
  "he": "קלף עבודת יד",
  "def": "Hand-prepared parchment.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheeilos",
  "term": "she'eilos",
  "variants": [],
  "he": "שאלות",
  "def": "Questions.",
  "hebrewOnly": true
 },
 {
  "id": "he-hamelech",
  "term": "haMelech",
  "variants": [],
  "he": "המלך",
  "def": "The King.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashivus-hamitzvah",
  "term": "chashivus hamitzvah",
  "variants": [],
  "he": "חשיבות המצוה",
  "def": "The importance of the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hiddur-mitzvah-mamash",
  "term": "hiddur mitzvah mamash",
  "variants": [],
  "he": "הידור מצוה ממש",
  "def": "True enhancement of the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hachanos",
  "term": "hachanos",
  "variants": [],
  "he": "הכנות",
  "def": "Preparations.",
  "hebrewOnly": true
 },
 {
  "id": "he-bimei-chisur-halevanah",
  "term": "bimei chisur halevanah",
  "variants": [],
  "he": "בימי חיסור הלבנה",
  "def": "In the days when the moon is waning.",
  "hebrewOnly": true
 },
 {
  "id": "he-kol-hachodesh-mevorach",
  "term": "kol hachodesh mevorach",
  "variants": [],
  "he": "כל החודש מבורך",
  "def": "\"The whole month is blessed.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-derech-sichah",
  "term": "Derech Sichah",
  "variants": [],
  "he": "דרך שיחו",
  "def": "A collection of conversations with Rabbi Chaim Kanievsky.",
  "hebrewOnly": true
 },
 {
  "id": "he-meat-yayin",
  "term": "me'at yayin",
  "variants": [],
  "he": "מעט יין",
  "def": "A little wine.",
  "hebrewOnly": true
 },
 {
  "id": "he-uvveis-haknesses",
  "term": "uv'veis haknesses",
  "variants": [],
  "he": "ובבהכ״נ",
  "def": "And in the synagogue.",
  "hebrewOnly": true
 },
 {
  "id": "he-avodah",
  "term": "avodah",
  "variants": [],
  "he": "עבודה",
  "def": "Service or work; the Temple service.",
  "hebrewOnly": true
 },
 {
  "id": "he-birchas-shehakol",
  "term": "birchas Shehakol",
  "variants": [],
  "he": "ברכת שהכל",
  "def": "The blessing Shehakol.",
  "hebrewOnly": true
 },
 {
  "id": "he-haeitz",
  "term": "ha'eitz",
  "variants": [],
  "he": "העץ",
  "def": "Tree; short for the blessing Borei Pri Ha'eitz.",
  "hebrewOnly": true
 },
 {
  "id": "he-aschalta-dchurban-beis-hamikdash",
  "term": "as'chalta d'churban Beis HaMikdash",
  "variants": [],
  "he": "אתחלתא דחורבן ביהמ״ק",
  "def": "The beginning of the destruction of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechuyav-tevilah-midrabbanan",
  "term": "mechuyav tevilah mid'Rabbanan",
  "variants": [],
  "he": "מחויב טבילה מדרבנן",
  "def": "Required to immerse by rabbinic law.",
  "hebrewOnly": true
 },
 {
  "id": "he-kesem",
  "term": "kesem",
  "variants": [],
  "he": "כתם",
  "def": "A stain.",
  "hebrewOnly": true
 },
 {
  "id": "he-uman",
  "term": "uman",
  "variants": [],
  "he": "אומן",
  "def": "A craftsman or expert.",
  "hebrewOnly": true
 },
 {
  "id": "he-mahalachim",
  "term": "mahalachim",
  "variants": [],
  "he": "מהלכים",
  "def": "Approaches.",
  "hebrewOnly": true
 },
 {
  "id": "he-baruch-rofeh-cholim",
  "term": "Baruch Rofeh Cholim",
  "variants": [],
  "he": "ברוך רופא חולים",
  "def": "\"Blessed is He Who heals the sick.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-choshesh",
  "term": "choshesh",
  "variants": [],
  "he": "חושש",
  "def": "Concerned, taking a stricter view.",
  "hebrewOnly": true
 },
 {
  "id": "he-daas-harambam",
  "term": "da'as haRambam",
  "variants": [],
  "he": "דעת הרמב״ם",
  "def": "The opinion of the Rambam.",
  "hebrewOnly": true
 },
 {
  "id": "he-tov-sherofim-lgehinnom",
  "term": "tov sherof'im l'gehinnom",
  "variants": [],
  "he": "טוב שברופאים לגהינום",
  "def": "\"The best of doctors is destined for Gehinnom,\" a statement in the Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-maharsha",
  "term": "Maharsha",
  "variants": [],
  "he": "מהרש״א",
  "def": "Rabbi Shmuel Eidels, author of Chiddushei Halachos and Chiddushei Aggados.",
  "hebrewOnly": true
 },
 {
  "id": "he-tipol-aleihem-eimasah-vafachad",
  "term": "tipol aleihem eimasah vafachad",
  "variants": [],
  "he": "תיפול עליהם אימתה ופחד",
  "def": "\"May fear and dread fall upon them.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-kor-hachamah",
  "term": "k'or hachamah",
  "variants": [],
  "he": "כאור החמה",
  "def": "Like the light of the sun.",
  "hebrewOnly": true
 },
 {
  "id": "he-ksav-sofer",
  "term": "Ksav Sofer",
  "variants": [],
  "he": "כתב סופר",
  "def": "Rabbi Avraham Shmuel Binyamin Sofer, son of the Chasam Sofer.",
  "hebrewOnly": true
 },
 {
  "id": "he-milah-uperiah-bvas-achas",
  "term": "milah u'periah b'vas achas",
  "variants": [],
  "he": "מילה ופריעה בבת אחת",
  "def": "Circumcision and periah performed at the same time.",
  "hebrewOnly": true
 },
 {
  "id": "he-daas",
  "term": "da'as",
  "variants": [],
  "he": "דעת",
  "def": "An opinion.",
  "hebrewOnly": true
 },
 {
  "id": "he-zohar-hakadosh",
  "term": "Zohar HaKadosh",
  "variants": [],
  "he": "זוהר הקדוש",
  "def": "The Zohar, the foundational work of Kabbalah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzipporah",
  "term": "Tzipporah",
  "variants": [],
  "he": "צפורה",
  "def": "Tzipporah, the wife of Moshe.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzur",
  "term": "tzur",
  "variants": [],
  "he": "צור",
  "def": "Flint or rock.",
  "hebrewOnly": true
 },
 {
  "id": "he-yehoshua",
  "term": "Yehoshua",
  "variants": [],
  "he": "יהושע",
  "def": "Joshua.",
  "hebrewOnly": true
 },
 {
  "id": "he-vayikach-es-hamaacheles",
  "term": "vayikach es hama'acheles",
  "variants": [],
  "he": "ויקח את המאכלת",
  "def": "\"And he took the knife.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-charvos-tzurim",
  "term": "charvos tzurim",
  "variants": [],
  "he": "חרבות צורים",
  "def": "Flint knives.",
  "hebrewOnly": true
 },
 {
  "id": "he-kinyan-chazak",
  "term": "kinyan chazak",
  "variants": [],
  "he": "קנין חזק",
  "def": "A strong, lasting acquisition of a trait.",
  "hebrewOnly": true
 },
 {
  "id": "he-ruach-nedivus",
  "term": "ruach nedivus",
  "variants": [],
  "he": "רוח נדיבות",
  "def": "A spirit of generosity.",
  "hebrewOnly": true
 },
 {
  "id": "he-taanis",
  "term": "ta'anis",
  "variants": [],
  "he": "תעניתים",
  "def": "Fasts.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezakeh",
  "term": "mezakeh",
  "variants": [],
  "he": "מזכה",
  "def": "One who brings merit to others.",
  "hebrewOnly": true
 },
 {
  "id": "he-vhaysah-sheleimah-mitasi",
  "term": "v'hay'sah sheleimah mitasi",
  "variants": [],
  "he": "והיתה שלימה מיטתי",
  "def": "\"And my bed was complete,\" referring to children who are all righteous.",
  "hebrewOnly": true
 },
 {
  "id": "he-anashim-shlemim",
  "term": "anashim shlemim",
  "variants": [],
  "he": "אנשים שלמים",
  "def": "Complete, wholesome people.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-yosef",
  "term": "Beis Yosef",
  "variants": [],
  "he": "בית יוסף",
  "def": "The commentary of Rabbi Yosef Karo on the Tur.",
  "hebrewOnly": true
 },
 {
  "id": "he-madlik",
  "term": "madlik",
  "variants": [],
  "he": "מדליק",
  "def": "Kindles.",
  "hebrewOnly": true
 },
 {
  "id": "he-mevarech",
  "term": "mevarech",
  "variants": [],
  "he": "מברך",
  "def": "Recites a blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-mosif",
  "term": "mosif",
  "variants": [],
  "he": "מוסיף",
  "def": "Adds.",
  "hebrewOnly": true
 },
 {
  "id": "he-mefarsem",
  "term": "mefarsem",
  "variants": [],
  "he": "מפרסם",
  "def": "Publicizes.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesilos",
  "term": "pesilos",
  "variants": [],
  "he": "פתילות",
  "def": "Wicks.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakah-bshemen",
  "term": "hadlakah b'shemen",
  "variants": [],
  "he": "הדלקה בשמן",
  "def": "Lighting with oil.",
  "hebrewOnly": true
 },
 {
  "id": "he-nimeses",
  "term": "nim'eses",
  "variants": [],
  "he": "נמאסת",
  "def": "Becomes repulsive.",
  "hebrewOnly": true
 },
 {
  "id": "he-kaful-arba",
  "term": "kaful arba",
  "variants": [],
  "he": "כפול ארבע",
  "def": "Quadruple.",
  "hebrewOnly": true
 },
 {
  "id": "he-maaseh",
  "term": "ma'aseh",
  "variants": [],
  "he": "מעשה",
  "def": "A deed or story.",
  "hebrewOnly": true
 },
 {
  "id": "he-chavivah-hi-ad-meod",
  "term": "chavivah hi ad me'od",
  "variants": [],
  "he": "חביבה היא עד מאד",
  "def": "\"It is exceedingly beloved.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-bnei-yissaschar",
  "term": "Bnei Yissaschar",
  "variants": [],
  "he": "בני יששכר",
  "def": "The work of Rabbi Tzvi Elimelech of Dinov.",
  "hebrewOnly": true
 },
 {
  "id": "he-mordechai-and-esther",
  "term": "Mordechai and Esther",
  "variants": [],
  "he": "מרדכי ואסתר",
  "def": "Mordechai and Esther of the Purim story.",
  "hebrewOnly": true
 },
 {
  "id": "he-teshuvos-rama",
  "term": "Teshuvos Rama",
  "variants": [],
  "he": "תשובות רמ״א",
  "def": "The responsa of the Rama.",
  "hebrewOnly": true
 },
 {
  "id": "he-sifra",
  "term": "Sifra",
  "variants": [],
  "he": "ספרא",
  "def": "The halachic midrash on Vayikra.",
  "hebrewOnly": true
 },
 {
  "id": "he-shtus",
  "term": "shtus",
  "variants": [],
  "he": "שתות",
  "def": "One sixth.",
  "hebrewOnly": true
 },
 {
  "id": "he-makolos",
  "term": "makolos",
  "variants": [],
  "he": "מכולות",
  "def": "Grocery stores.",
  "hebrewOnly": true
 },
 {
  "id": "he-reem",
  "term": "Re'em",
  "variants": [],
  "he": "רא״ם",
  "def": "Rabbi Eliyahu Mizrachi, commentator on Rashi.",
  "hebrewOnly": true
 },
 {
  "id": "he-semag",
  "term": "Semag",
  "variants": [],
  "he": "סמ״ג",
  "def": "The Sefer Mitzvos Gadol of Rabbi Moshe of Coucy.",
  "hebrewOnly": true
 },
 {
  "id": "he-ateres-zekeinim",
  "term": "Ateres Zekeinim",
  "variants": [],
  "he": "עטרת זקנים",
  "def": "A commentary on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheluchei-beis-din",
  "term": "sheluchei beis din",
  "variants": [],
  "he": "שלוחי בית דין",
  "def": "Messengers of the court.",
  "hebrewOnly": true
 },
 {
  "id": "he-lo-atrachuhu-rabbanan",
  "term": "lo atrachuhu Rabbanan",
  "variants": [],
  "he": "לא אטרחוה רבנן",
  "def": "\"The Sages did not impose the burden.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-rabban-shimon-ben-gamliel",
  "term": "Rabban Shimon ben Gamliel",
  "variants": [],
  "he": "רבן שמעון בן גמליאל",
  "def": "A leading Tanna.",
  "hebrewOnly": true
 },
 {
  "id": "he-pri-megadim",
  "term": "Pri Megadim",
  "variants": [],
  "he": "פרי מגדים",
  "def": "The commentary of Rabbi Yosef Teomim on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-eshes-potiphar",
  "term": "eshes Potiphar",
  "variants": [],
  "he": "אשת פוטיפר",
  "def": "Potiphar's wife.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-shomer-emunim",
  "term": "Ba'al Shomer Emunim",
  "variants": [],
  "he": "בעל שומר אמונים",
  "def": "Rabbi Aharon Rokeach of Belz, or the author of Shomer Emunim.",
  "hebrewOnly": true
 },
 {
  "id": "he-shoel-umeishiv",
  "term": "Sho'el U'Meishiv",
  "variants": [],
  "he": "שואלים ומשיבים",
  "def": "The responsa of Rabbi Yosef Shaul Nathanson.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-haitur",
  "term": "Ba'al HaItur",
  "variants": [],
  "he": "בעל העיטור",
  "def": "Rabbi Yitzchak ben Abba Mari, author of the Itur.",
  "hebrewOnly": true
 },
 {
  "id": "he-toras-haasham",
  "term": "Toras HaAsham",
  "variants": [],
  "he": "תורת האשם",
  "def": "skip",
  "hebrewOnly": true
 },
 {
  "id": "he-lzecher-niflaos-hashem",
  "term": "l'zecher niflaos Hashem",
  "variants": [],
  "he": "לזכר נפלאות השם",
  "def": "In remembrance of the wonders of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-hagahos-minhagim",
  "term": "Hagahos Minhagim",
  "variants": [],
  "he": "הגהות מנהגים",
  "def": "Notes on customs printed with the Maharil's customs.",
  "hebrewOnly": true
 },
 {
  "id": "he-mordechai",
  "term": "Mordechai",
  "variants": [],
  "he": "מרדכי",
  "def": "The halachic work of Rabbi Mordechai ben Hillel; or Mordechai of the Purim story.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheluchim",
  "term": "sheluchim",
  "variants": [],
  "he": "שלוחים",
  "def": "Messengers; in Temple times, those sent to announce the new month.",
  "hebrewOnly": true
 },
 {
  "id": "he-masmia",
  "term": "masmia",
  "variants": [],
  "he": "מתמיה",
  "def": "skip",
  "hebrewOnly": true
 },
 {
  "id": "he-nikar",
  "term": "nikar",
  "variants": [],
  "he": "ניכר",
  "def": "Discernible or noticeable.",
  "hebrewOnly": true
 },
 {
  "id": "he-reiyah",
  "term": "re'iyah",
  "variants": [],
  "he": "ראייה",
  "def": "Seeing.",
  "hebrewOnly": true
 },
 {
  "id": "he-nichshal",
  "term": "nichshal",
  "variants": [],
  "he": "נכשל",
  "def": "Stumbling or failing.",
  "hebrewOnly": true
 },
 {
  "id": "he-chevrah",
  "term": "chevrah",
  "variants": [],
  "he": "חברה",
  "def": "A group of friends or companions.",
  "hebrewOnly": true
 },
 {
  "id": "he-cheshbon",
  "term": "cheshbon",
  "variants": [],
  "he": "חשבון",
  "def": "A calculation or reckoning.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzedadim",
  "term": "tzedadim",
  "variants": [],
  "he": "צדדים",
  "def": "Sides or considerations.",
  "hebrewOnly": true
 },
 {
  "id": "he-nitzotz",
  "term": "nitzotz",
  "variants": [],
  "he": "ניצוץ",
  "def": "A spark; in Kabbalistic thought, a spark of holiness.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesibos",
  "term": "mesibos",
  "variants": [],
  "he": "מסיבות",
  "def": "Parties or gatherings.",
  "hebrewOnly": true
 },
 {
  "id": "he-nagar",
  "term": "nagar",
  "variants": [],
  "he": "נגר",
  "def": "A bolt or bar.",
  "hebrewOnly": true
 },
 {
  "id": "he-kovea",
  "term": "kove'a",
  "variants": [],
  "he": "קובע",
  "def": "Affixes or establishes.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashehu",
  "term": "mashehu",
  "variants": [],
  "he": "משהו",
  "def": "A tiny amount.",
  "hebrewOnly": true
 },
 {
  "id": "he-batim",
  "term": "batim",
  "variants": [],
  "he": "בתים",
  "def": "The leather boxes of tefillin that contain the parchment passages.",
  "hebrewOnly": true
 },
 {
  "id": "he-ner",
  "term": "ner",
  "variants": [],
  "he": "נר",
  "def": "A candle or lamp.",
  "hebrewOnly": true
 },
 {
  "id": "he-challah",
  "term": "challah",
  "variants": [],
  "he": "חלה",
  "def": "Challah; separating challah is one of the mitzvos associated with women.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekayem",
  "term": "mekayem",
  "variants": [],
  "he": "מקיים",
  "def": "Fulfills.",
  "hebrewOnly": true
 },
 {
  "id": "he-nischazek",
  "term": "nischazek",
  "variants": [],
  "he": "נתחזק",
  "def": "Let us strengthen ourselves.",
  "hebrewOnly": true
 },
 {
  "id": "he-mamash",
  "term": "mamash",
  "variants": [],
  "he": "ממש",
  "def": "Literally or actually.",
  "hebrewOnly": true
 },
 {
  "id": "he-semichah",
  "term": "semichah",
  "variants": [],
  "he": "סמיכה",
  "def": "Rabbinic ordination.",
  "hebrewOnly": true
 },
 {
  "id": "he-meyaesh",
  "term": "meya'esh",
  "variants": [],
  "he": "מייאש",
  "def": "Gives up hope.",
  "hebrewOnly": true
 },
 {
  "id": "he-ikar",
  "term": "ikar",
  "variants": [],
  "he": "עיקר",
  "def": "The main or essential part.",
  "hebrewOnly": true
 },
 {
  "id": "he-chelek",
  "term": "chelek",
  "variants": [],
  "he": "חלק",
  "def": "A part.",
  "hebrewOnly": true
 },
 {
  "id": "he-etzem",
  "term": "etzem",
  "variants": [],
  "he": "עצם",
  "def": "The essence.",
  "hebrewOnly": true
 },
 {
  "id": "he-reshut",
  "term": "reshut",
  "variants": [],
  "he": "רשות",
  "def": "Optional, as opposed to obligatory.",
  "hebrewOnly": true
 },
 {
  "id": "he-rubia",
  "term": "rubia",
  "variants": [],
  "he": "רוביה",
  "def": "A type of bean or seed, one of the Rosh Hashanah symbolic foods.",
  "hebrewOnly": true
 },
 {
  "id": "he-bodek",
  "term": "bodek",
  "variants": [],
  "he": "בודק",
  "def": "Checks or inspects.",
  "hebrewOnly": true
 },
 {
  "id": "he-metzius",
  "term": "metzius",
  "variants": [],
  "he": "מציאות",
  "def": "Reality.",
  "hebrewOnly": true
 },
 {
  "id": "he-rama-2",
  "term": "Rama",
  "variants": [],
  "he": "רמא",
  "def": "Rabbi Moshe Isserles, whose glosses on the Shulchan Aruch record Ashkenazic practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechalel",
  "term": "mechalel",
  "variants": [],
  "he": "מחלל",
  "def": "One who desecrates.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechazek",
  "term": "mechazek",
  "variants": [],
  "he": "מחזק",
  "def": "Strengthening.",
  "hebrewOnly": true
 },
 {
  "id": "he-amah",
  "term": "amah",
  "variants": [],
  "he": "אמה",
  "def": "A cubit, a halachic measure of length.",
  "hebrewOnly": true
 },
 {
  "id": "he-ksav",
  "term": "ksav",
  "variants": [],
  "he": "כתב",
  "def": "Writing or script.",
  "hebrewOnly": true
 },
 {
  "id": "he-garinim",
  "term": "gar'inim",
  "variants": [],
  "he": "גרעינים",
  "def": "Seeds.",
  "hebrewOnly": true
 },
 {
  "id": "he-maamad",
  "term": "ma'amad",
  "variants": [],
  "he": "מעמד",
  "def": "A gathering or event.",
  "hebrewOnly": true
 },
 {
  "id": "he-toldos",
  "term": "toldos",
  "variants": [],
  "he": "תולדות",
  "def": "Derivatives; secondary categories of forbidden Shabbos labor.",
  "hebrewOnly": true
 },
 {
  "id": "he-eruv",
  "term": "eruv",
  "variants": [],
  "he": "ערוב",
  "def": "An enclosure, made according to halachah, that allows carrying within it on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-shayach",
  "term": "shayach",
  "variants": [],
  "he": "שייך",
  "def": "Applies or pertains.",
  "hebrewOnly": true
 },
 {
  "id": "he-rov",
  "term": "rov",
  "variants": [],
  "he": "רוב",
  "def": "The majority.",
  "hebrewOnly": true
 },
 {
  "id": "he-chalav",
  "term": "chalav",
  "variants": [],
  "he": "חלב",
  "def": "Milk.",
  "hebrewOnly": true
 },
 {
  "id": "he-chalavim",
  "term": "chalavim",
  "variants": [],
  "he": "חלבים",
  "def": "Forbidden fats.",
  "hebrewOnly": true
 },
 {
  "id": "he-slav",
  "term": "slav",
  "variants": [],
  "he": "שלו",
  "def": "The quail.",
  "hebrewOnly": true
 },
 {
  "id": "he-kof",
  "term": "kof",
  "variants": [],
  "he": "קוף",
  "def": "A monkey.",
  "hebrewOnly": true
 },
 {
  "id": "he-gadol",
  "term": "gadol",
  "variants": [],
  "he": "גדול",
  "def": "An adult.",
  "hebrewOnly": true
 },
 {
  "id": "he-mirpeset",
  "term": "mirpeset",
  "variants": [],
  "he": "מרפסת",
  "def": "A balcony.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomea",
  "term": "shome'a",
  "variants": [],
  "he": "שומע",
  "def": "The listener.",
  "hebrewOnly": true
 },
 {
  "id": "he-shelet",
  "term": "shelet",
  "variants": [],
  "he": "שלט",
  "def": "A sign.",
  "hebrewOnly": true
 },
 {
  "id": "he-shum",
  "term": "shum",
  "variants": [],
  "he": "שום",
  "def": "Garlic.",
  "hebrewOnly": true
 },
 {
  "id": "he-bayis",
  "term": "bayis",
  "variants": [],
  "he": "בית",
  "def": "A house or home.",
  "hebrewOnly": true
 },
 {
  "id": "he-shoev",
  "term": "sho'ev",
  "variants": [],
  "he": "שואב",
  "def": "Draws or absorbs.",
  "hebrewOnly": true
 },
 {
  "id": "he-klal",
  "term": "klal",
  "variants": [],
  "he": "כלל",
  "def": "A general rule or principle.",
  "hebrewOnly": true
 },
 {
  "id": "he-maalah",
  "term": "ma'alah",
  "variants": [],
  "he": "מעלה",
  "def": "A virtue or advantage.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishtatef",
  "term": "mishtatef",
  "variants": [],
  "he": "משתתף",
  "def": "Participates.",
  "hebrewOnly": true
 },
 {
  "id": "he-chazaras-hashatz-2",
  "term": "chazaras hashatz",
  "variants": [],
  "he": "חזרת השץ",
  "def": "The repetition of Shemoneh Esrei by the prayer leader.",
  "hebrewOnly": true
 },
 {
  "id": "he-magen-avraham",
  "term": "Magen Avraham",
  "variants": [],
  "he": "מגן אברהם",
  "def": "The commentary of Rabbi Avraham Gombiner on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkei-yosef",
  "term": "Birkei Yosef",
  "variants": [],
  "he": "ברכי יוסף",
  "def": "The commentary of the Chida on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-dagul-merevavah",
  "term": "Dagul MeRevavah",
  "variants": [],
  "he": "דגול מרבבה",
  "def": "The notes of Rabbi Yechezkel Landau on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishnah-acharonah",
  "term": "Mishnah Acharonah",
  "variants": [],
  "he": "משנה אחרונה",
  "def": "skip",
  "hebrewOnly": true
 },
 {
  "id": "he-churban-habayis",
  "term": "churban habayis",
  "variants": [],
  "he": "חורבן בית",
  "def": "The destruction of the Temple.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzavaas-rabbi-yehudah-hachasid",
  "term": "Tzava'as Rabbi Yehudah HaChasid",
  "variants": [],
  "he": "צואת רבינו יהודה החסיד",
  "def": "The ethical will of Rabbi Yehudah HaChasid.",
  "hebrewOnly": true
 },
 {
  "id": "he-kalei-daas",
  "term": "kalei da'as",
  "variants": [],
  "he": "קלי דעת",
  "def": "Frivolous people.",
  "hebrewOnly": true
 },
 {
  "id": "he-heiliger-yidden",
  "term": "heiliger Yidden",
  "variants": [],
  "he": "הייליגער אידין",
  "def": "Holy Jews (Yiddish).",
  "hebrewOnly": true
 },
 {
  "id": "he-mishnayos-gemara",
  "term": "mishnayos/Gemara",
  "variants": [],
  "he": "משניות/גמרא",
  "def": "Mishnayos and Gemara.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-hatzibbur",
  "term": "tefillas hatzibbur",
  "variants": [],
  "he": "תפילת הצובור",
  "def": "Communal prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-esrog-hayavesh",
  "term": "esrog hayavesh",
  "variants": [],
  "he": "אתרוג היבש",
  "def": "A dried-out esrog.",
  "hebrewOnly": true
 },
 {
  "id": "he-menorah-yeveshah",
  "term": "menorah yeveshah",
  "variants": [],
  "he": "מנורה יבשה",
  "def": "skip",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-sheini",
  "term": "yom sheini",
  "variants": [],
  "he": "יום שני",
  "def": "The second day.",
  "hebrewOnly": true
 },
 {
  "id": "he-divrei-chizuk",
  "term": "divrei chizuk",
  "variants": [],
  "he": "דברי חיזוק",
  "def": "Words of encouragement.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolei-yisrael",
  "term": "Gedolei Yisrael",
  "variants": [],
  "he": "גדולי ישראל",
  "def": "The great Torah leaders of the Jewish people.",
  "hebrewOnly": true
 },
 {
  "id": "he-abaye",
  "term": "Abaye",
  "variants": [],
  "he": "אביי",
  "def": "A leading Amora of the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-yeshiva",
  "term": "Rosh Yeshiva",
  "variants": [],
  "he": "ראש ישיבה",
  "def": "The head of a yeshiva.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesechta",
  "term": "mesechta",
  "variants": [],
  "he": "מסכתא",
  "def": "A tractate of the Talmud or Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-makor",
  "term": "makor",
  "variants": [],
  "he": "מקור",
  "def": "A source.",
  "hebrewOnly": true
 },
 {
  "id": "he-shlomo-hamelech",
  "term": "Shlomo HaMelech",
  "variants": [],
  "he": "שלמה המלך",
  "def": "King Solomon.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesayem",
  "term": "mesayem",
  "variants": [],
  "he": "מסיים",
  "def": "One who completes (a tractate or sefer).",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-tov",
  "term": "Yom Tov",
  "variants": [],
  "he": "יו\"ט",
  "def": "A festival day.",
  "hebrewOnly": true
 },
 {
  "id": "he-chodesh-av",
  "term": "Chodesh Av",
  "variants": [],
  "he": "חודש אב",
  "def": "The month of Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-meforshim",
  "term": "meforshim",
  "variants": [],
  "he": "מפרשים",
  "def": "Commentators.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-rabbah",
  "term": "mitzvah rabbah",
  "variants": [],
  "he": "מצוה רבה",
  "def": "A great mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-siyumim",
  "term": "siyumim",
  "variants": [],
  "he": "סיומים",
  "def": "Completion celebrations (plural of siyum).",
  "hebrewOnly": true
 },
 {
  "id": "he-shisha-sidrei-mishnah",
  "term": "shisha sidrei Mishnah",
  "variants": [],
  "he": "ששה סדרי משנה",
  "def": "The six orders of the Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadran",
  "term": "hadran",
  "variants": [],
  "he": "הדרן",
  "def": "The declaration recited upon completing a tractate, beginning \"Hadran alach\".",
  "hebrewOnly": true
 },
 {
  "id": "he-hadran-alach",
  "term": "hadran alach",
  "variants": [],
  "he": "הדרן עלך",
  "def": "\"We will return to you\" — the opening words of the hadran recited at a siyum.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefer-haeshkol",
  "term": "Sefer HaEshkol",
  "variants": [],
  "he": "ספר האשכול",
  "def": "A halachic work by the Raavad of Narbonne.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesaymim",
  "term": "mesaymim",
  "variants": [],
  "he": "מסיימים",
  "def": "Those who complete (a tractate).",
  "hebrewOnly": true
 },
 {
  "id": "he-olam-haemes",
  "term": "olam haemes",
  "variants": [],
  "he": "עולם האמת",
  "def": "\"The world of truth\" — the World to Come.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-hatorah",
  "term": "kevod haTorah",
  "variants": [],
  "he": "כבוד התורה",
  "def": "Honor of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-lilui-nishmaschem",
  "term": "l'ilui nishmaschem",
  "variants": [],
  "he": "לעילוי נשמתכם",
  "def": "\"For the elevation of your souls.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-kiddush-shem-shamayim",
  "term": "kiddush Shem Shamayim",
  "variants": [],
  "he": "קידוש שם שמים",
  "def": "Sanctification of the Name of Heaven.",
  "hebrewOnly": true
 },
 {
  "id": "he-shehasimcha-bimono",
  "term": "shehasimcha bim'ono",
  "variants": [],
  "he": "שהשמחה במעונו",
  "def": "\"In whose abode is joy\" — a phrase added to the bentching at certain celebrations.",
  "hebrewOnly": true
 },
 {
  "id": "he-siyum-maseches",
  "term": "siyum maseches",
  "variants": [],
  "he": "סיום מסכת",
  "def": "The completion of a Talmudic tractate.",
  "hebrewOnly": true
 },
 {
  "id": "he-maharshal",
  "term": "Maharshal",
  "variants": [],
  "he": "מהרש\"ל",
  "def": "Rabbi Shlomo Luria, a leading 16th-century posek.",
  "hebrewOnly": true
 },
 {
  "id": "he-siyum-mesechta",
  "term": "siyum mesechta",
  "variants": [],
  "he": "סיום מסכתא",
  "def": "The completion of a Talmudic tractate.",
  "hebrewOnly": true
 },
 {
  "id": "he-baolam-hazeh",
  "term": "ba'olam hazeh",
  "variants": [],
  "he": "בעולם הזה",
  "def": "In this world.",
  "hebrewOnly": true
 },
 {
  "id": "he-simcha-sheleimah",
  "term": "simcha sheleimah",
  "variants": [],
  "he": "שמחה שלמה",
  "def": "Complete joy.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmud-torah",
  "term": "Talmud Torah",
  "variants": [],
  "he": "תלמוד תורה",
  "def": "Torah study.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolah-mikol-hamitzvos",
  "term": "gedolah mikol hamitzvos",
  "variants": [],
  "he": "גדולה מכל המצוות",
  "def": "Greater than all the mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-maseches-bava-kamma",
  "term": "Maseches Bava Kamma",
  "variants": [],
  "he": "מסכת בבא קמא",
  "def": "The Talmudic tractate Bava Kamma.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-midrabbanan",
  "term": "mitzvah mid'Rabbanan",
  "variants": [],
  "he": "מצוה מדרבנן",
  "def": "A mitzvah of rabbinic origin.",
  "hebrewOnly": true
 },
 {
  "id": "he-chodesh",
  "term": "chodesh",
  "variants": [],
  "he": "חודש",
  "def": "Month; the new month.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-hamitzvos",
  "term": "birkas hamitzvos",
  "variants": [],
  "he": "ברכת המצות",
  "def": "A blessing recited before performing a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-hashevach",
  "term": "birkas hashevach",
  "variants": [],
  "he": "ברכת השבח",
  "def": "A blessing of praise.",
  "hebrewOnly": true
 },
 {
  "id": "he-molad",
  "term": "molad",
  "variants": [],
  "he": "מולד",
  "def": "The \"birth\" of the new moon, used to calculate the start of the month.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekadesh-hachodesh",
  "term": "mekadesh hachodesh",
  "variants": [],
  "he": "מקדש החודש",
  "def": "\"Who sanctifies the month.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-halevana",
  "term": "birkas halevana",
  "variants": [],
  "he": "ברכת הלבנה",
  "def": "The blessing recited over the new moon (Kiddush Levana).",
  "hebrewOnly": true
 },
 {
  "id": "he-kol-shekein",
  "term": "kol shekein",
  "variants": [],
  "he": "כ\"ש",
  "def": "All the more so.",
  "hebrewOnly": true
 },
 {
  "id": "he-al-pi-hamekubalim",
  "term": "al pi hamekubalim",
  "variants": [],
  "he": "על פי המקובלים",
  "def": "According to the Kabbalists.",
  "hebrewOnly": true
 },
 {
  "id": "he-al-pi-din",
  "term": "al pi din",
  "variants": [],
  "he": "על פי דין",
  "def": "According to the strict law.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashash",
  "term": "chashash",
  "variants": [],
  "he": "חשש",
  "def": "A concern.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechadesh-chadashim",
  "term": "mechadesh chadashim",
  "variants": [],
  "he": "מחדש חדשים",
  "def": "\"Who renews the months.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-mizmorim",
  "term": "mizmorim",
  "variants": [],
  "he": "מזמורים",
  "def": "Psalms.",
  "hebrewOnly": true
 },
 {
  "id": "he-bakashos",
  "term": "bakashos",
  "variants": [],
  "he": "בקשות",
  "def": "Requests; supplications.",
  "hebrewOnly": true
 },
 {
  "id": "he-kkabbalas-pnei-hashechinah",
  "term": "k'kabbalas pnei haShechinah",
  "variants": [],
  "he": "כקבלת פני השכינה",
  "def": "Like receiving the presence of the Divine Presence.",
  "hebrewOnly": true
 },
 {
  "id": "he-tachas-kipas-hashamayim",
  "term": "tachas kipas hashamayim",
  "variants": [],
  "he": "תחת כיפת השמים",
  "def": "Under the open sky.",
  "hebrewOnly": true
 },
 {
  "id": "he-melech",
  "term": "melech",
  "variants": [],
  "he": "מלך",
  "def": "King.",
  "hebrewOnly": true
 },
 {
  "id": "he-adam-chashuv",
  "term": "adam chashuv",
  "variants": [],
  "he": "אדם חשוב",
  "def": "An important person.",
  "hebrewOnly": true
 },
 {
  "id": "he-tiferes-yisrael",
  "term": "Tiferes Yisrael",
  "variants": [],
  "he": "תפארת ישראל",
  "def": "A commentary on the Mishnah by Rabbi Yisrael Lipschutz.",
  "hebrewOnly": true
 },
 {
  "id": "he-nega",
  "term": "nega",
  "variants": [],
  "he": "נגע",
  "def": "A tzaraas affliction.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzaraas",
  "term": "tzaraas",
  "variants": [],
  "he": "צרעת",
  "def": "The tzaraas affliction described in the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-ohr-sameach",
  "term": "Ohr Sameach",
  "variants": [],
  "he": "אור שמח",
  "def": "A commentary on the Rambam by Rabbi Meir Simcha of Dvinsk.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzafnas-paneach",
  "term": "Tzafnas Paneach",
  "variants": [],
  "he": "צפנת פנח",
  "def": "A work by Rabbi Yosef Rosen, the Rogatchover.",
  "hebrewOnly": true
 },
 {
  "id": "he-suma",
  "term": "suma",
  "variants": [],
  "he": "סומא",
  "def": "A blind person.",
  "hebrewOnly": true
 },
 {
  "id": "he-mumim",
  "term": "mumim",
  "variants": [],
  "he": "מומים",
  "def": "Blemishes.",
  "hebrewOnly": true
 },
 {
  "id": "he-eidim",
  "term": "eidim",
  "variants": [],
  "he": "עדים",
  "def": "Witnesses.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-zachor",
  "term": "Parshas Zachor",
  "variants": [],
  "he": "פרשת זכור",
  "def": "The Torah reading about remembering Amalek, read on the Shabbos before Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-keriah-doraisa",
  "term": "keriah d'Oraisa",
  "variants": [],
  "he": "קריאה דאורייתא",
  "def": "A Torah reading required by Torah law.",
  "hebrewOnly": true
 },
 {
  "id": "he-modeh-ani-lefanecha",
  "term": "Modeh ani lefanecha",
  "variants": [],
  "he": "מודה אני לפניך",
  "def": "\"I gratefully thank You\" — the opening words of Modeh Ani.",
  "hebrewOnly": true
 },
 {
  "id": "he-hischadshus",
  "term": "hischadshus",
  "variants": [],
  "he": "התחדשות",
  "def": "Renewal.",
  "hebrewOnly": true
 },
 {
  "id": "he-yehudim",
  "term": "Yehudim",
  "variants": [],
  "he": "יהודים",
  "def": "Jews.",
  "hebrewOnly": true
 },
 {
  "id": "he-shoresh",
  "term": "shoresh",
  "variants": [],
  "he": "שורש",
  "def": "Root.",
  "hebrewOnly": true
 },
 {
  "id": "he-sifrei-yirah-umussar",
  "term": "sifrei yirah umussar",
  "variants": [],
  "he": "ספרי יראה ומוסר",
  "def": "Books of awe of Heaven and ethical conduct.",
  "hebrewOnly": true
 },
 {
  "id": "he-borei-olam",
  "term": "Borei Olam",
  "variants": [],
  "he": "בורא עולם",
  "def": "The Creator of the world.",
  "hebrewOnly": true
 },
 {
  "id": "he-kamatz",
  "term": "kamatz",
  "variants": [],
  "he": "קמץ",
  "def": "The Hebrew vowel kamatz.",
  "hebrewOnly": true
 },
 {
  "id": "he-elokai-neshamah",
  "term": "Elokai neshamah",
  "variants": [],
  "he": "אלוקי נשמה",
  "def": "The blessing thanking Hashem for the soul.",
  "hebrewOnly": true
 },
 {
  "id": "he-nusach",
  "term": "nusach",
  "variants": [],
  "he": "נוסח",
  "def": "Version; wording.",
  "hebrewOnly": true
 },
 {
  "id": "he-segol",
  "term": "segol",
  "variants": [],
  "he": "סגול",
  "def": "The Hebrew vowel segol.",
  "hebrewOnly": true
 },
 {
  "id": "he-shelo-asani-goy",
  "term": "shelo asani goy",
  "variants": [],
  "he": "שלא עשני גוי",
  "def": "\"Who has not made me a non-Jew\" — one of the morning blessings.",
  "hebrewOnly": true
 },
 {
  "id": "he-yaavetz",
  "term": "Yaavetz",
  "variants": [],
  "he": "יעב\"ץ",
  "def": "Rabbi Yaakov Emden.",
  "hebrewOnly": true
 },
 {
  "id": "he-modeh-ani",
  "term": "Modeh ani",
  "variants": [],
  "he": "מודה אני",
  "def": "\"I gratefully thank\" — the prayer recited upon waking.",
  "hebrewOnly": true
 },
 {
  "id": "he-shevach",
  "term": "shevach",
  "variants": [],
  "he": "שבח",
  "def": "Praise.",
  "hebrewOnly": true
 },
 {
  "id": "he-hashem",
  "term": "Hashem",
  "variants": [],
  "he": "השם",
  "def": "\"The Name\" — Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-daled-amos",
  "term": "daled amos",
  "variants": [],
  "he": "ד' אמות",
  "def": "Four amos (cubits).",
  "hebrewOnly": true
 },
 {
  "id": "he-yisgaber-kaari",
  "term": "yisgaber ka'ari",
  "variants": [],
  "he": "יתגבר כארי",
  "def": "\"He should strengthen himself like a lion.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-bnei-torah",
  "term": "bnei Torah",
  "variants": [],
  "he": "בני תורה",
  "def": "People devoted to Torah learning.",
  "hebrewOnly": true
 },
 {
  "id": "he-shushan-purim",
  "term": "Shushan Purim",
  "variants": [],
  "he": "שושן פורים",
  "def": "The day Purim is celebrated in walled cities.",
  "hebrewOnly": true
 },
 {
  "id": "he-ari",
  "term": "ari",
  "variants": [],
  "he": "ארי",
  "def": "Lion.",
  "hebrewOnly": true
 },
 {
  "id": "he-avodas-hashem",
  "term": "avodas Hashem",
  "variants": [],
  "he": "עבודת השם",
  "def": "Service of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzurat-hapesach",
  "term": "tzurat hapesach",
  "variants": [],
  "he": "צורת הפתח",
  "def": "\"The form of a doorway\" — an eruv structure of two posts and a crosspiece.",
  "hebrewOnly": true
 },
 {
  "id": "he-reshut-hayachid",
  "term": "reshut hayachid",
  "variants": [],
  "he": "רשות היחיד",
  "def": "A private domain.",
  "hebrewOnly": true
 },
 {
  "id": "he-lechayim",
  "term": "lechayim",
  "variants": [],
  "he": "לחיים",
  "def": "Posts of a tzuras hapesach (plural of lechi).",
  "hebrewOnly": true
 },
 {
  "id": "he-oneg-shabbos",
  "term": "oneg Shabbos",
  "variants": [],
  "he": "עונג שבת",
  "def": "The delight of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzuros-hapesach",
  "term": "tzuros hapesach",
  "variants": [],
  "he": "צורות הפתח",
  "def": "Doorway-shaped eruv structures (plural of tzuras hapesach).",
  "hebrewOnly": true
 },
 {
  "id": "he-mechitzos",
  "term": "mechitzos",
  "variants": [],
  "he": "מחיצות",
  "def": "Partitions.",
  "hebrewOnly": true
 },
 {
  "id": "he-tiltul-bshabbos",
  "term": "tiltul b'Shabbos",
  "variants": [],
  "he": "טילטול בשבת",
  "def": "Carrying on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-chiddushim",
  "term": "chiddushim",
  "variants": [],
  "he": "חידושים",
  "def": "Novel Torah insights.",
  "hebrewOnly": true
 },
 {
  "id": "he-yesod",
  "term": "yesod",
  "variants": [],
  "he": "יסוד",
  "def": "Foundation; basis.",
  "hebrewOnly": true
 },
 {
  "id": "he-halacha-lmoshe-misinai",
  "term": "halacha l'Moshe miSinai",
  "variants": [],
  "he": "הלכה למשה מסיני",
  "def": "A law given to Moshe at Sinai.",
  "hebrewOnly": true
 },
 {
  "id": "he-lechi",
  "term": "lechi",
  "variants": [],
  "he": "לחי",
  "def": "A post used to form an eruv entrance.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefachim",
  "term": "tefachim",
  "variants": [],
  "he": "טפחים",
  "def": "Handbreadths.",
  "hebrewOnly": true
 },
 {
  "id": "he-korah",
  "term": "korah",
  "variants": [],
  "he": "קורה",
  "def": "A crossbeam placed across an entrance in an eruv.",
  "hebrewOnly": true
 },
 {
  "id": "he-ruach-metzuyah",
  "term": "ruach metzuyah",
  "variants": [],
  "he": "רוח מצוייה",
  "def": "An ordinary wind.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-bereishis",
  "term": "Parshas Bereishis",
  "variants": [],
  "he": "פרשת בראשית",
  "def": "The Torah portion Bereishis.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-haturim",
  "term": "Baal HaTurim",
  "variants": [],
  "he": "בעל הטורים",
  "def": "Rabbi Yaakov ben Asher, author of the Tur and a commentary on the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-veileh-shemos-bnei-yisrael",
  "term": "v'eileh shemos bnei Yisrael",
  "variants": [],
  "he": "ואלה שמות בני ישראל",
  "def": "\"And these are the names of the children of Israel.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-bereishis",
  "term": "Bereishis",
  "variants": [],
  "he": "בראשית",
  "def": "The first Torah portion.",
  "hebrewOnly": true
 },
 {
  "id": "he-orchim",
  "term": "orchim",
  "variants": [],
  "he": "אורחים",
  "def": "Guests.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashlim",
  "term": "mashlim",
  "variants": [],
  "he": "משלים",
  "def": "Completes.",
  "hebrewOnly": true
 },
 {
  "id": "he-sichah",
  "term": "sichah",
  "variants": [],
  "he": "שיחה",
  "def": "Conversation.",
  "hebrewOnly": true
 },
 {
  "id": "he-peirush-rashi",
  "term": "peirush Rashi",
  "variants": [],
  "he": "פירוש רש\"י",
  "def": "Rashi's commentary.",
  "hebrewOnly": true
 },
 {
  "id": "he-ksidran",
  "term": "k'sidran",
  "variants": [],
  "he": "כסדרן",
  "def": "In their proper order.",
  "hebrewOnly": true
 },
 {
  "id": "he-im-hatzibbur",
  "term": "im hatzibbur",
  "variants": [],
  "he": "עם הציבור",
  "def": "Together with the congregation.",
  "hebrewOnly": true
 },
 {
  "id": "he-simchas-torah",
  "term": "Simchas Torah",
  "variants": [],
  "he": "שמחת תורה",
  "def": "The festival of Simchas Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tashlumin-btefillah",
  "term": "tashlumin b'tefillah",
  "variants": [],
  "he": "תשלומים בתפילה",
  "def": "Making up a missed prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-lechem-chamudos",
  "term": "Lechem Chamudos",
  "variants": [],
  "he": "לחם חמודות",
  "def": "A commentary on the Rosh by Rabbi Yom Tov Lipmann Heller.",
  "hebrewOnly": true
 },
 {
  "id": "he-sidrah",
  "term": "sidrah",
  "variants": [],
  "he": "סדרה",
  "def": "A Torah portion.",
  "hebrewOnly": true
 },
 {
  "id": "he-mahalach",
  "term": "mahalach",
  "variants": [],
  "he": "מהלך",
  "def": "An approach; a way of understanding.",
  "hebrewOnly": true
 },
 {
  "id": "he-keriah",
  "term": "keriah",
  "variants": [],
  "he": "קריאה",
  "def": "Reading.",
  "hebrewOnly": true
 },
 {
  "id": "he-targum",
  "term": "Targum",
  "variants": [],
  "he": "תרגום",
  "def": "The Aramaic translation of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-mikra",
  "term": "mikra",
  "variants": [],
  "he": "מקרא",
  "def": "The text of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hakpadah",
  "term": "hakpadah",
  "variants": [],
  "he": "הקפדה",
  "def": "Being particular.",
  "hebrewOnly": true
 },
 {
  "id": "he-emes-lyaakov",
  "term": "Emes L'Yaakov",
  "variants": [],
  "he": "אמת ליעקב",
  "def": "A work by Rabbi Yaakov Kamenetsky.",
  "hebrewOnly": true
 },
 {
  "id": "he-shelo-ksidran",
  "term": "shelo k'sidran",
  "variants": [],
  "he": "שלא כסדרן",
  "def": "Not in their proper order.",
  "hebrewOnly": true
 },
 {
  "id": "he-nisgayer",
  "term": "nisgayer",
  "variants": [],
  "he": "נתגייר",
  "def": "Converted to Judaism.",
  "hebrewOnly": true
 },
 {
  "id": "he-limud",
  "term": "limud",
  "variants": [],
  "he": "לימוד",
  "def": "Learning; study.",
  "hebrewOnly": true
 },
 {
  "id": "he-baki-bmikra",
  "term": "baki b'mikra",
  "variants": [],
  "he": "בקי במקרא",
  "def": "Proficient in the text of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-bkatnuso",
  "term": "b'katnuso",
  "variants": [],
  "he": "בקטנותו",
  "def": "In his childhood.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-emes-lyaakov",
  "term": "baal Emes L'Yaakov",
  "variants": [],
  "he": "בעל אמת ליעקב",
  "def": "The author of Emes L'Yaakov (Rabbi Yaakov Kamenetsky).",
  "hebrewOnly": true
 },
 {
  "id": "he-lulav",
  "term": "lulav",
  "variants": [],
  "he": "לולב",
  "def": "The palm branch, one of the four species.",
  "hebrewOnly": true
 },
 {
  "id": "he-yedios",
  "term": "yedios",
  "variants": [],
  "he": "ידיעות",
  "def": "Knowledge.",
  "hebrewOnly": true
 },
 {
  "id": "he-sugyos",
  "term": "sugyos",
  "variants": [],
  "he": "סוגיות",
  "def": "Talmudic discussions.",
  "hebrewOnly": true
 },
 {
  "id": "he-daled-minim",
  "term": "daled minim",
  "variants": [],
  "he": "ד' מינים",
  "def": "The four species taken on Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-chaveirim",
  "term": "chaveirim",
  "variants": [],
  "he": "חברים",
  "def": "Friends; colleagues.",
  "hebrewOnly": true
 },
 {
  "id": "he-shuk",
  "term": "shuk",
  "variants": [],
  "he": "שוק",
  "def": "Market.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesulim",
  "term": "pesulim",
  "variants": [],
  "he": "פסולים",
  "def": "Invalid (plural).",
  "hebrewOnly": true
 },
 {
  "id": "he-mishnah",
  "term": "Mishnah",
  "variants": [],
  "he": "משנה",
  "def": "The Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-lulavim",
  "term": "lulavim",
  "variants": [],
  "he": "לולבים",
  "def": "Lulavim (plural of lulav).",
  "hebrewOnly": true
 },
 {
  "id": "he-mochrim",
  "term": "mochrim",
  "variants": [],
  "he": "מוכרים",
  "def": "Sellers.",
  "hebrewOnly": true
 },
 {
  "id": "he-akum-kmagal",
  "term": "akum k'magal",
  "variants": [],
  "he": "עקום כמגל",
  "def": "Bent like a sickle.",
  "hebrewOnly": true
 },
 {
  "id": "he-gimel-minim",
  "term": "gimel minim",
  "variants": [],
  "he": "ג' מינים",
  "def": "Three species.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaarei-teshuvah-2",
  "term": "Shaarei Teshuvah",
  "variants": [],
  "he": "שערי תשובה",
  "def": "A commentary printed alongside the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-chida",
  "term": "Chida",
  "variants": [],
  "he": "חידא",
  "def": "Rabbi Chaim Yosef David Azulai.",
  "hebrewOnly": true
 },
 {
  "id": "he-derech-beriaso",
  "term": "derech beriaso",
  "variants": [],
  "he": "דרך ברייתו",
  "def": "The way it grows naturally.",
  "hebrewOnly": true
 },
 {
  "id": "he-kmagal",
  "term": "k'magal",
  "variants": [],
  "he": "כמגל",
  "def": "Like a sickle.",
  "hebrewOnly": true
 },
 {
  "id": "he-mumchim",
  "term": "mumchim",
  "variants": [],
  "he": "מומחים",
  "def": "Experts.",
  "hebrewOnly": true
 },
 {
  "id": "he-rov-acharonim",
  "term": "rov acharonim",
  "variants": [],
  "he": "רוב אחרונים",
  "def": "Most of the later authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolim",
  "term": "gedolim",
  "variants": [],
  "he": "גדולים",
  "def": "Great Torah authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-nizhar",
  "term": "nizhar",
  "variants": [],
  "he": "נזהר",
  "def": "Careful.",
  "hebrewOnly": true
 },
 {
  "id": "he-shidrah",
  "term": "shidrah",
  "variants": [],
  "he": "שדרה",
  "def": "The spine (of the lulav).",
  "hebrewOnly": true
 },
 {
  "id": "he-sechorah",
  "term": "sechorah",
  "variants": [],
  "he": "סחורה",
  "def": "Merchandise.",
  "hebrewOnly": true
 },
 {
  "id": "he-minim",
  "term": "minim",
  "variants": [],
  "he": "מינים",
  "def": "Species.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadar",
  "term": "hadar",
  "variants": [],
  "he": "הדר",
  "def": "Beautiful; the requirement of beauty for the four species.",
  "hebrewOnly": true
 },
 {
  "id": "he-rishon-lcheshbon-avonos",
  "term": "rishon l'cheshbon avonos",
  "variants": [],
  "he": "ראשון לחשבון עוונות",
  "def": "\"The first day for the reckoning of sins\" — the first day of Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-hachag",
  "term": "mitzvos hachag",
  "variants": [],
  "he": "מצות החג",
  "def": "The mitzvos of the festival.",
  "hebrewOnly": true
 },
 {
  "id": "he-osek",
  "term": "osek",
  "variants": [],
  "he": "עוסק",
  "def": "Engaged (in).",
  "hebrewOnly": true
 },
 {
  "id": "he-kitrug",
  "term": "kitrug",
  "variants": [],
  "he": "קיטרוג",
  "def": "Prosecution (before the heavenly court).",
  "hebrewOnly": true
 },
 {
  "id": "he-maror",
  "term": "maror",
  "variants": [],
  "he": "מרור",
  "def": "Bitter herbs eaten at the Pesach Seder.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadassim",
  "term": "hadassim",
  "variants": [],
  "he": "הדסים",
  "def": "Myrtle branches, one of the four species.",
  "hebrewOnly": true
 },
 {
  "id": "he-geder",
  "term": "geder",
  "variants": [],
  "he": "גדר",
  "def": "Definition; category.",
  "hebrewOnly": true
 },
 {
  "id": "he-toraso-umnuso",
  "term": "Toraso umnuso",
  "variants": [],
  "he": "תורתו אומנתו",
  "def": "One whose occupation is Torah study.",
  "hebrewOnly": true
 },
 {
  "id": "he-mehudarim",
  "term": "mehudarim",
  "variants": [],
  "he": "מהודרים",
  "def": "Beautifully performed or chosen (plural of mehudar).",
  "hebrewOnly": true
 },
 {
  "id": "he-mehudar-al-pi-din",
  "term": "mehudar al pi din",
  "variants": [],
  "he": "מהודר על פי דין",
  "def": "Mehudar according to the strict law.",
  "hebrewOnly": true
 },
 {
  "id": "he-maseches-moed-kattan",
  "term": "Maseches Moed Kattan",
  "variants": [],
  "he": "מסכת מועד קטן",
  "def": "The Talmudic tractate Moed Kattan.",
  "hebrewOnly": true
 },
 {
  "id": "he-perek",
  "term": "perek",
  "variants": [],
  "he": "פרק",
  "def": "A chapter.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-aveilus",
  "term": "hilchos aveilus",
  "variants": [],
  "he": "הלכות אבלות",
  "def": "The laws of mourning.",
  "hebrewOnly": true
 },
 {
  "id": "he-gavra-kapdana-ana",
  "term": "gavra kapdana ana",
  "variants": [],
  "he": "גברא קפדנא אנא",
  "def": "\"I am a sensitive (particular) person.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos",
  "term": "mitzvos",
  "variants": [],
  "he": "מצוות",
  "def": "Commandments.",
  "hebrewOnly": true
 },
 {
  "id": "he-meis-mitzvah",
  "term": "meis mitzvah",
  "variants": [],
  "he": "מת מצוה",
  "def": "A mitzvah that has no one to perform it (literally, an unattended corpse).",
  "hebrewOnly": true
 },
 {
  "id": "he-perek-mi-shemeis",
  "term": "perek Mi shemeis",
  "variants": [],
  "he": "פרק מי שמת",
  "def": "The chapter \"Mi shemeis\" in tractate Bava Basra.",
  "hebrewOnly": true
 },
 {
  "id": "he-bchaburah",
  "term": "b'chaburah",
  "variants": [],
  "he": "בחבורה",
  "def": "In a group.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolei-rishonim",
  "term": "gedolei Rishonim",
  "variants": [],
  "he": "גדולי ראשונים",
  "def": "The great early authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-avel",
  "term": "avel",
  "variants": [],
  "he": "אבל",
  "def": "A mourner.",
  "hebrewOnly": true
 },
 {
  "id": "he-chasam-sofer",
  "term": "Chasam Sofer",
  "variants": [],
  "he": "חתם סופר",
  "def": "Rabbi Moshe Sofer, a leading 19th-century authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-kollelim",
  "term": "kollelim",
  "variants": [],
  "he": "כוללים",
  "def": "Kollels.",
  "hebrewOnly": true
 },
 {
  "id": "he-sakanah",
  "term": "sakanah",
  "variants": [],
  "he": "סכנה",
  "def": "Danger.",
  "hebrewOnly": true
 },
 {
  "id": "he-olam",
  "term": "olam",
  "variants": [],
  "he": "עולם",
  "def": "The world; people in general.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevutzah",
  "term": "kevutzah",
  "variants": [],
  "he": "קבוצה",
  "def": "A group.",
  "hebrewOnly": true
 },
 {
  "id": "he-chaburah",
  "term": "chaburah",
  "variants": [],
  "he": "חבורה",
  "def": "A group.",
  "hebrewOnly": true
 },
 {
  "id": "he-moed-kattan",
  "term": "Moed Kattan",
  "variants": [],
  "he": "מועד קטן",
  "def": "The Talmudic tractate Moed Kattan.",
  "hebrewOnly": true
 },
 {
  "id": "he-maseches-gittin",
  "term": "Maseches Gittin",
  "variants": [],
  "he": "מסכת גיטין",
  "def": "The Talmudic tractate Gittin.",
  "hebrewOnly": true
 },
 {
  "id": "he-yevamos",
  "term": "Yevamos",
  "variants": [],
  "he": "יבמות",
  "def": "The Talmudic tractate Yevamos.",
  "hebrewOnly": true
 },
 {
  "id": "he-kollel",
  "term": "kollel",
  "variants": [],
  "he": "כולל",
  "def": "A kollel, where married men study Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzedakah-tatzil-mimaves",
  "term": "tzedakah tatzil mimaves",
  "variants": [],
  "he": "צדקה תציל ממות",
  "def": "\"Charity saves from death.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-maggidei-shiurim",
  "term": "maggidei shiurim",
  "variants": [],
  "he": "מגידי שיעורים",
  "def": "Lecturers who give Torah classes.",
  "hebrewOnly": true
 },
 {
  "id": "he-daf-yomi",
  "term": "Daf Yomi",
  "variants": [],
  "he": "דף היומי",
  "def": "The daily page of Talmud studied worldwide.",
  "hebrewOnly": true
 },
 {
  "id": "he-chofetz-chaim",
  "term": "Chofetz Chaim",
  "variants": [],
  "he": "חפץ חיים",
  "def": "Rabbi Yisrael Meir Kagan, author of the Chofetz Chaim and Mishnah Berurah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tekufah",
  "term": "tekufah",
  "variants": [],
  "he": "תקופה",
  "def": "A period of time.",
  "hebrewOnly": true
 },
 {
  "id": "he-niftar",
  "term": "niftar",
  "variants": [],
  "he": "נפטר",
  "def": "Passed away.",
  "hebrewOnly": true
 },
 {
  "id": "he-bnei-hayeshiva",
  "term": "bnei hayeshiva",
  "variants": [],
  "he": "בני הישיבה",
  "def": "The yeshiva students.",
  "hebrewOnly": true
 },
 {
  "id": "he-cheshbon-hanefesh",
  "term": "cheshbon hanefesh",
  "variants": [],
  "he": "חשבון הנפש",
  "def": "A spiritual accounting.",
  "hebrewOnly": true
 },
 {
  "id": "he-malach-hamaves",
  "term": "malach hamaves",
  "variants": [],
  "he": "מלאך המות",
  "def": "The Angel of Death.",
  "hebrewOnly": true
 },
 {
  "id": "he-selichos",
  "term": "Selichos",
  "variants": [],
  "he": "סליחות",
  "def": "Penitential prayers recited before and during the Yamim Noraim.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-hatzibbur",
  "term": "kevod hatzibbur",
  "variants": [],
  "he": "כבוד הציבור",
  "def": "Honor of the congregation.",
  "hebrewOnly": true
 },
 {
  "id": "he-likuva",
  "term": "l'ikuva",
  "variants": [],
  "he": "לעיכובא",
  "def": "Indispensable; essential for validity.",
  "hebrewOnly": true
 },
 {
  "id": "he-ashmurah-shelishis",
  "term": "ashmurah shelishis",
  "variants": [],
  "he": "אשמורה שלישית",
  "def": "The third watch of the night.",
  "hebrewOnly": true
 },
 {
  "id": "he-ashmoros",
  "term": "ashmoros",
  "variants": [],
  "he": "אשמורות",
  "def": "Watches of the night.",
  "hebrewOnly": true
 },
 {
  "id": "he-shirah",
  "term": "shirah",
  "variants": [],
  "he": "שירה",
  "def": "Song.",
  "hebrewOnly": true
 },
 {
  "id": "he-ashmurah",
  "term": "ashmurah",
  "variants": [],
  "he": "אשמורה",
  "def": "A watch of the night.",
  "hebrewOnly": true
 },
 {
  "id": "he-alos-hashachar",
  "term": "alos hashachar",
  "variants": [],
  "he": "עלות השחר",
  "def": "Dawn.",
  "hebrewOnly": true
 },
 {
  "id": "he-misheyakir",
  "term": "misheyakir",
  "variants": [],
  "he": "משיכיר",
  "def": "The time in the morning when one can recognize an acquaintance.",
  "hebrewOnly": true
 },
 {
  "id": "he-bishas-tefillah",
  "term": "bish'as tefillah",
  "variants": [],
  "he": "בשעת תפילה",
  "def": "At the time of prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-yud-gimel-middos",
  "term": "yud-gimel middos",
  "variants": [],
  "he": "י\"ג מידות",
  "def": "The Thirteen Attributes of Mercy.",
  "hebrewOnly": true
 },
 {
  "id": "he-shivas-haminim",
  "term": "shivas haminim",
  "variants": [],
  "he": "שבעת המינים",
  "def": "The seven species for which the Land of Israel is praised.",
  "hebrewOnly": true
 },
 {
  "id": "he-maharil",
  "term": "Maharil",
  "variants": [],
  "he": "מהריל",
  "def": "Rabbi Yaakov Moelin, a leading medieval Ashkenazic authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-haeitz",
  "term": "birkas ha'eitz",
  "variants": [],
  "he": "ברכת העץ",
  "def": "The blessing \"borei pri ha'eitz.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-kedimah",
  "term": "kedimah",
  "variants": [],
  "he": "קדימה",
  "def": "Precedence.",
  "hebrewOnly": true
 },
 {
  "id": "he-zayin-minim",
  "term": "zayin minim",
  "variants": [],
  "he": "ז' מינים",
  "def": "The seven species.",
  "hebrewOnly": true
 },
 {
  "id": "he-chaviv",
  "term": "chaviv",
  "variants": [],
  "he": "חביב",
  "def": "Preferred; beloved.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashma",
  "term": "mashma",
  "variants": [],
  "he": "משמע",
  "def": "Implied.",
  "hebrewOnly": true
 },
 {
  "id": "he-meyashiv",
  "term": "meyashiv",
  "variants": [],
  "he": "מיישב",
  "def": "Reconcile; resolve.",
  "hebrewOnly": true
 },
 {
  "id": "he-biur-halacha",
  "term": "Biur Halacha",
  "variants": [],
  "he": "ביאור הלכה",
  "def": "A section of the Mishnah Berurah with extended discussion.",
  "hebrewOnly": true
 },
 {
  "id": "he-seder-kedimah",
  "term": "seder kedimah",
  "variants": [],
  "he": "סדר קדימה",
  "def": "The order of precedence (in blessings).",
  "hebrewOnly": true
 },
 {
  "id": "he-borei-minei-mezonos",
  "term": "borei minei mezonos",
  "variants": [],
  "he": "בורא מיני מזונות",
  "def": "The blessing recited over foods made from grain.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashuv",
  "term": "chashuv",
  "variants": [],
  "he": "חשוב",
  "def": "Important; significant.",
  "hebrewOnly": true
 },
 {
  "id": "he-tamar",
  "term": "tamar",
  "variants": [],
  "he": "תמר",
  "def": "Date.",
  "hebrewOnly": true
 },
 {
  "id": "he-siman-bracha",
  "term": "siman bracha",
  "variants": [],
  "he": "סימן ברכה",
  "def": "A sign of blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-hanaas-achilah",
  "term": "hanaas achilah",
  "variants": [],
  "he": "הנאת אכילה",
  "def": "The enjoyment of eating.",
  "hebrewOnly": true
 },
 {
  "id": "he-tapuach",
  "term": "tapuach",
  "variants": [],
  "he": "תפוח",
  "def": "Apple.",
  "hebrewOnly": true
 },
 {
  "id": "he-machria",
  "term": "machria",
  "variants": [],
  "he": "מכריע",
  "def": "Decisive.",
  "hebrewOnly": true
 },
 {
  "id": "he-ribbis",
  "term": "ribbis",
  "variants": [],
  "he": "רבית",
  "def": "Interest charged on a loan, which is forbidden.",
  "hebrewOnly": true
 },
 {
  "id": "he-ribbis-devarim",
  "term": "ribbis devarim",
  "variants": [],
  "he": "רבית דברים",
  "def": "Interest consisting of words, such as praise or thanks to a lender.",
  "hebrewOnly": true
 },
 {
  "id": "he-afilu-dibbur-assur",
  "term": "afilu dibbur assur",
  "variants": [],
  "he": "אפילו דבור אסור",
  "def": "\"Even speech is forbidden.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-malveh",
  "term": "malveh",
  "variants": [],
  "he": "מלווה",
  "def": "The lender.",
  "hebrewOnly": true
 },
 {
  "id": "he-halvaah",
  "term": "halva'ah",
  "variants": [],
  "he": "הלוואה",
  "def": "A loan.",
  "hebrewOnly": true
 },
 {
  "id": "he-loveh",
  "term": "loveh",
  "variants": [],
  "he": "לוה",
  "def": "The borrower.",
  "hebrewOnly": true
 },
 {
  "id": "he-metzaded",
  "term": "metzaded",
  "variants": [],
  "he": "מצדד",
  "def": "Inclined (to a view).",
  "hebrewOnly": true
 },
 {
  "id": "he-umdena",
  "term": "umdena",
  "variants": [],
  "he": "אומדנא",
  "def": "An assessment of intent based on circumstances.",
  "hebrewOnly": true
 },
 {
  "id": "he-malveh-2",
  "term": "malveh",
  "variants": [],
  "he": "מלוה",
  "def": "The lender.",
  "hebrewOnly": true
 },
 {
  "id": "he-todah",
  "term": "todah",
  "variants": [],
  "he": "תודה",
  "def": "Thanks.",
  "hebrewOnly": true
 },
 {
  "id": "he-mamash-chasalta-osi",
  "term": "mamash chasalta osi",
  "variants": [],
  "he": "ממש חסלת אותי",
  "def": "\"You really saved me\" (Yiddish expression of thanks).",
  "hebrewOnly": true
 },
 {
  "id": "he-alfei-todos",
  "term": "alfei todos",
  "variants": [],
  "he": "אלפי תודות",
  "def": "\"Thousands of thanks.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-ragil",
  "term": "ragil",
  "variants": [],
  "he": "רגיל",
  "def": "Accustomed.",
  "hebrewOnly": true
 },
 {
  "id": "he-bgeder-bizayon",
  "term": "b'geder bizayon",
  "variants": [],
  "he": "בגדר בזיון",
  "def": "In the category of disgrace.",
  "hebrewOnly": true
 },
 {
  "id": "he-tircha",
  "term": "tircha",
  "variants": [],
  "he": "טירחה",
  "def": "Effort; bother.",
  "hebrewOnly": true
 },
 {
  "id": "he-chesed",
  "term": "chesed",
  "variants": [],
  "he": "חסד",
  "def": "Kindness.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashgiach",
  "term": "mashgiach",
  "variants": [],
  "he": "משגיח",
  "def": "The spiritual supervisor of a yeshiva.",
  "hebrewOnly": true
 },
 {
  "id": "he-beged",
  "term": "beged",
  "variants": [],
  "he": "בגד",
  "def": "Garment.",
  "hebrewOnly": true
 },
 {
  "id": "he-nireh-kmesaken",
  "term": "nireh k'mesaken",
  "variants": [],
  "he": "נראה כמתקן",
  "def": "Appears as if one is fixing or improving.",
  "hebrewOnly": true
 },
 {
  "id": "he-makeh-bpatish",
  "term": "makeh b'patish",
  "variants": [],
  "he": "מכה בפטיש",
  "def": "The melacha of completing a utensil.",
  "hebrewOnly": true
 },
 {
  "id": "he-tikkun",
  "term": "tikkun",
  "variants": [],
  "he": "תיקון",
  "def": "Fixing; improvement.",
  "hebrewOnly": true
 },
 {
  "id": "he-mistapek-bazeh",
  "term": "mistapek bazeh",
  "variants": [],
  "he": "מסתפק בזה",
  "def": "Uncertain about this.",
  "hebrewOnly": true
 },
 {
  "id": "he-raaviah",
  "term": "Raaviah",
  "variants": [],
  "he": "ראבי\"ה",
  "def": "Rabbi Eliezer ben Yoel HaLevi, a medieval German authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-hachanah",
  "term": "hachanah",
  "variants": [],
  "he": "הכנה",
  "def": "Preparation.",
  "hebrewOnly": true
 },
 {
  "id": "he-kematim-vseder-kipul",
  "term": "kematim v'seder kipul",
  "variants": [],
  "he": "קמטים וסדר קיפול",
  "def": "Creases and a folding pattern.",
  "hebrewOnly": true
 },
 {
  "id": "he-kimat",
  "term": "kimat",
  "variants": [],
  "he": "כמעט",
  "def": "Almost.",
  "hebrewOnly": true
 },
 {
  "id": "he-adam-gadol",
  "term": "adam gadol",
  "variants": [],
  "he": "אדם גדול",
  "def": "A great person; a Torah scholar.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzurah-meyuchedes",
  "term": "tzurah meyuchedes",
  "variants": [],
  "he": "צורה מיוחדת",
  "def": "A special shape.",
  "hebrewOnly": true
 },
 {
  "id": "he-tikkun-mana",
  "term": "tikkun mana",
  "variants": [],
  "he": "תיקון מנא",
  "def": "Fixing or completing a utensil.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesaken",
  "term": "mesaken",
  "variants": [],
  "he": "מתקן",
  "def": "Fixing.",
  "hebrewOnly": true
 },
 {
  "id": "he-taamei-haminhagim",
  "term": "Taamei HaMinhagim",
  "variants": [],
  "he": "טעמי המנהגים",
  "def": "A work explaining the reasons for customs.",
  "hebrewOnly": true
 },
 {
  "id": "he-klipos",
  "term": "klipos",
  "variants": [],
  "he": "קליפות",
  "def": "Spiritual husks; forces of impurity.",
  "hebrewOnly": true
 },
 {
  "id": "he-atzitz-sheeino-nakuv",
  "term": "atzitz she'eino nakuv",
  "variants": [],
  "he": "עציץ שאינו נקוב",
  "def": "A flowerpot without a hole in its bottom.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayei-adam",
  "term": "Chayei Adam",
  "variants": [],
  "he": "חיי אדם",
  "def": "A halachic work by Rabbi Avraham Danzig.",
  "hebrewOnly": true
 },
 {
  "id": "he-karpas",
  "term": "karpas",
  "variants": [],
  "he": "כרפס",
  "def": "The vegetable dipped and eaten at the Pesach Seder.",
  "hebrewOnly": true
 },
 {
  "id": "he-terumos",
  "term": "terumos",
  "variants": [],
  "he": "תרומות",
  "def": "Portions of produce set aside for the Kohen.",
  "hebrewOnly": true
 },
 {
  "id": "he-maasros",
  "term": "maasros",
  "variants": [],
  "he": "מעשרות",
  "def": "Tithes separated from produce.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemittah",
  "term": "Shemittah",
  "variants": [],
  "he": "שמיטה",
  "def": "The Sabbatical year, when the land of Israel lies fallow.",
  "hebrewOnly": true
 },
 {
  "id": "he-lechem",
  "term": "lechem",
  "variants": [],
  "he": "לחם",
  "def": "Bread.",
  "hebrewOnly": true
 },
 {
  "id": "he-melaveh-malkah",
  "term": "Melaveh Malkah",
  "variants": [],
  "he": "מלוה מלכה",
  "def": "The meal eaten on Saturday night after Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-tircha-2",
  "term": "tircha",
  "variants": [],
  "he": "טרחה",
  "def": "Effort; bother.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiruv-rechokim",
  "term": "kiruv rechokim",
  "variants": [],
  "he": "קירוב רחוקים",
  "def": "Bringing distant Jews closer to Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-safek-sakkanas-nefashos",
  "term": "safek sakkanas nefashos",
  "variants": [],
  "he": "ספק סכנת נפשות",
  "def": "A possible danger to life.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechalel-shabbos",
  "term": "mechalel Shabbos",
  "variants": [],
  "he": "מחלל שבת",
  "def": "Desecrating the Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-ran",
  "term": "Ran",
  "variants": [],
  "he": "רן",
  "def": "Rabbeinu Nissim, a medieval Talmudic commentator.",
  "hebrewOnly": true
 },
 {
  "id": "he-tosafos",
  "term": "Tosafos",
  "variants": [],
  "he": "תוס",
  "def": "The medieval Tosafist commentaries on the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-vchachmeihem",
  "term": "v'chachmeihem",
  "variants": [],
  "he": "וחכמיהם",
  "def": "And their sages.",
  "hebrewOnly": true
 },
 {
  "id": "he-rambam-2",
  "term": "Rambam",
  "variants": [],
  "he": "רמבם",
  "def": "Maimonides, Rabbi Moshe ben Maimon.",
  "hebrewOnly": true
 },
 {
  "id": "he-bones",
  "term": "b'ones",
  "variants": [],
  "he": "באונס",
  "def": "Under compulsion; against one's will.",
  "hebrewOnly": true
 },
 {
  "id": "he-choleh-sheyesh-bah-sakkanah",
  "term": "choleh sheyesh bah sakkanah",
  "variants": [],
  "he": "חולה שיש בה סכנה",
  "def": "A dangerously ill person.",
  "hebrewOnly": true
 },
 {
  "id": "he-bikur-cholim",
  "term": "bikur cholim",
  "variants": [],
  "he": "ביקור חולים",
  "def": "Visiting the sick.",
  "hebrewOnly": true
 },
 {
  "id": "he-mevaker-choleh",
  "term": "mevaker choleh",
  "variants": [],
  "he": "מבקר חולה",
  "def": "Visiting a sick person.",
  "hebrewOnly": true
 },
 {
  "id": "he-gemilus-chasadim",
  "term": "gemilus chasadim",
  "variants": [],
  "he": "גמילת חסדים",
  "def": "Acts of loving-kindness.",
  "hebrewOnly": true
 },
 {
  "id": "he-middos",
  "term": "middos",
  "variants": [],
  "he": "מידות",
  "def": "Character traits.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-2",
  "term": "mitzvos",
  "variants": [],
  "he": "מצות",
  "def": "Commandments.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiyum",
  "term": "kiyum",
  "variants": [],
  "he": "קיום",
  "def": "Fulfillment.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah",
  "term": "mitzvah",
  "variants": [],
  "he": "מצווה",
  "def": "A commandment.",
  "hebrewOnly": true
 },
 {
  "id": "he-min",
  "term": "min",
  "variants": [],
  "he": "מין",
  "def": "A heretic.",
  "hebrewOnly": true
 },
 {
  "id": "he-avodah-zarah",
  "term": "avodah zarah",
  "variants": [],
  "he": "עבודה זרה",
  "def": "Idolatry.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedushas-hashem",
  "term": "kedushas Hashem",
  "variants": [],
  "he": "קדושת השם",
  "def": "The sanctity of the Divine Name.",
  "hebrewOnly": true
 },
 {
  "id": "he-bgeder",
  "term": "b'geder",
  "variants": [],
  "he": "בגדר",
  "def": "In the category of.",
  "hebrewOnly": true
 },
 {
  "id": "he-oy-lrasha-voy-lishcheino",
  "term": "oy l'rasha v'oy lishcheino",
  "variants": [],
  "he": "אוי לרשע ואוי לשכנו",
  "def": "\"Woe to the wicked and woe to his neighbor.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-apikorsus",
  "term": "apikorsus",
  "variants": [],
  "he": "אפיקורסות",
  "def": "Heresy.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-medrash",
  "term": "beis medrash",
  "variants": [],
  "he": "בית המדרש",
  "def": "A study hall.",
  "hebrewOnly": true
 },
 {
  "id": "he-kasheh-lshichechah",
  "term": "kasheh l'shichechah",
  "variants": [],
  "he": "קשה לשכחה",
  "def": "Causes forgetfulness.",
  "hebrewOnly": true
 },
 {
  "id": "he-mcheder-lcheder",
  "term": "m'cheder l'cheder",
  "variants": [],
  "he": "מחדר לחדר",
  "def": "From one room to another.",
  "hebrewOnly": true
 },
 {
  "id": "he-mamshich-blimudim",
  "term": "mamshich b'limudim",
  "variants": [],
  "he": "ממשיך בלימודים",
  "def": "Continuing one's learning.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-doraisa",
  "term": "issur d'Oraisa",
  "variants": [],
  "he": "איסור דאורייתא",
  "def": "A Torah prohibition.",
  "hebrewOnly": true
 },
 {
  "id": "he-eitzah-tovah",
  "term": "eitzah tovah",
  "variants": [],
  "he": "עצה טובה",
  "def": "Good advice.",
  "hebrewOnly": true
 },
 {
  "id": "he-shtuyos",
  "term": "shtuyos",
  "variants": [],
  "he": "שטויות",
  "def": "Nonsense; silly things.",
  "hebrewOnly": true
 },
 {
  "id": "he-shakla-vtarya",
  "term": "shakla v'tarya",
  "variants": [],
  "he": "שקלא וטריא",
  "def": "Give-and-take discussion.",
  "hebrewOnly": true
 },
 {
  "id": "he-shoel",
  "term": "sho'el",
  "variants": [],
  "he": "שואל",
  "def": "The questioner.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesukei-dzimrah",
  "term": "pesukei d'zimrah",
  "variants": [],
  "he": "פסוקי דזמרה",
  "def": "The verses of praise in the morning prayers.",
  "hebrewOnly": true
 },
 {
  "id": "he-shochen-ad",
  "term": "Shochen Ad",
  "variants": [],
  "he": "שוכן עד",
  "def": "The prayer Shochen Ad, recited before Yishtabach.",
  "hebrewOnly": true
 },
 {
  "id": "he-yishtabach",
  "term": "Yishtabach",
  "variants": [],
  "he": "ישתבח",
  "def": "The blessing that concludes Pesukei D'Zimrah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillah-btzibbur-2",
  "term": "tefillah b'tzibbur",
  "variants": [],
  "he": "תפלה בצבור",
  "def": "Prayer with a congregation.",
  "hebrewOnly": true
 },
 {
  "id": "he-shiros-vsishbachos",
  "term": "shiros v'sishbachos",
  "variants": [],
  "he": "שירות ותשבחות",
  "def": "Songs and praises.",
  "hebrewOnly": true
 },
 {
  "id": "he-lhasmich-yishtabach-lkaddish",
  "term": "l'hasmich Yishtabach l'Kaddish",
  "variants": [],
  "he": "להסמיך ישתבח לקדיש",
  "def": "To join Yishtabach directly to Kaddish.",
  "hebrewOnly": true
 },
 {
  "id": "he-shnayim-mikra-vechad-targum-2",
  "term": "shnayim mikra v'echad targum",
  "variants": [],
  "he": "שנים מקרא ואחד תרגום",
  "def": "Reading the weekly Torah portion twice with the Targum once.",
  "hebrewOnly": true
 },
 {
  "id": "he-machmirim",
  "term": "machmirim",
  "variants": [],
  "he": "מחמירים",
  "def": "Those who are stringent.",
  "hebrewOnly": true
 },
 {
  "id": "he-segulos",
  "term": "segulos",
  "variants": [],
  "he": "סגולות",
  "def": "Segulos; remedies or charms believed to bring benefit.",
  "hebrewOnly": true
 },
 {
  "id": "he-tehillim",
  "term": "Tehillim",
  "variants": [],
  "he": "תהילים",
  "def": "Psalms.",
  "hebrewOnly": true
 },
 {
  "id": "he-tikkun-chatzos",
  "term": "Tikkun Chatzos",
  "variants": [],
  "he": "תיקון חצות",
  "def": "The midnight prayers mourning the destruction of the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-middas-chasidus",
  "term": "middas chasidus",
  "variants": [],
  "he": "מידת חסידות",
  "def": "A measure of piety beyond the strict requirement.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-avosav",
  "term": "minhag avosav",
  "variants": [],
  "he": "מנהג אבותיו",
  "def": "The custom of one's ancestors.",
  "hebrewOnly": true
 },
 {
  "id": "he-onesh",
  "term": "onesh",
  "variants": [],
  "he": "עונש",
  "def": "Punishment.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmud-yerushalmi",
  "term": "Talmud Yerushalmi",
  "variants": [],
  "he": "תלמוד ירושלמי",
  "def": "The Jerusalem Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-batel",
  "term": "batel",
  "variants": [],
  "he": "בטל",
  "def": "Nullified; considered insignificant relative to something else.",
  "hebrewOnly": true
 },
 {
  "id": "he-tiltul",
  "term": "tiltul",
  "variants": [],
  "he": "טלטול",
  "def": "Carrying or moving an object.",
  "hebrewOnly": true
 },
 {
  "id": "he-dinei-chatzitzah",
  "term": "dinei chatzitzah",
  "variants": [],
  "he": "דיני חציצה",
  "def": "The laws of an interposition.",
  "hebrewOnly": true
 },
 {
  "id": "he-tafel",
  "term": "tafel",
  "variants": [],
  "he": "טפל",
  "def": "Secondary; subordinate.",
  "hebrewOnly": true
 },
 {
  "id": "he-guf",
  "term": "guf",
  "variants": [],
  "he": "גוף",
  "def": "Body.",
  "hebrewOnly": true
 },
 {
  "id": "he-tachshitim",
  "term": "tachshitim",
  "variants": [],
  "he": "תכשיטים",
  "def": "Jewelry.",
  "hebrewOnly": true
 },
 {
  "id": "he-lashon-hara",
  "term": "lashon hara",
  "variants": [],
  "he": "לשון הרע",
  "def": "Evil speech; gossip.",
  "hebrewOnly": true
 },
 {
  "id": "he-stam",
  "term": "stam",
  "variants": [],
  "he": "סתם",
  "def": "Ordinary; plain.",
  "hebrewOnly": true
 },
 {
  "id": "he-yerei-shamayim-brabbim",
  "term": "yerei shamayim b'rabbim",
  "variants": [],
  "he": "ירא שמים ברבים",
  "def": "One who is publicly known to be God-fearing.",
  "hebrewOnly": true
 },
 {
  "id": "he-neveilah",
  "term": "neveilah",
  "variants": [],
  "he": "נבילה",
  "def": "An animal that died without proper shechitah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shehiyah",
  "term": "shehiyah",
  "variants": [],
  "he": "שהייה",
  "def": "Pausing during shechitah, which can invalidate it.",
  "hebrewOnly": true
 },
 {
  "id": "he-mumcheh",
  "term": "mumcheh",
  "variants": [],
  "he": "מומחה",
  "def": "An expert.",
  "hebrewOnly": true
 },
 {
  "id": "he-vulai-ishto",
  "term": "v'ulai ishto",
  "variants": [],
  "he": "ואולי אשתו",
  "def": "And perhaps his wife.",
  "hebrewOnly": true
 },
 {
  "id": "he-tereifos",
  "term": "tereifos",
  "variants": [],
  "he": "טריפות",
  "def": "Animals or birds with defects that render them non-kosher.",
  "hebrewOnly": true
 },
 {
  "id": "he-badatz-haeidah-hachareidis",
  "term": "Badatz HaEidah HaChareidis",
  "variants": [],
  "he": "בד\"ץ העדה החרדית",
  "def": "The kosher certification authority of the Eidah HaChareidis in Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-aravim",
  "term": "Aravim",
  "variants": [],
  "he": "ערבים",
  "def": "Arabs.",
  "hebrewOnly": true
 },
 {
  "id": "he-niggun",
  "term": "niggun",
  "variants": [],
  "he": "ניגון",
  "def": "A melody.",
  "hebrewOnly": true
 },
 {
  "id": "he-vayechulu",
  "term": "Vayechulu",
  "variants": [],
  "he": "ויכולו",
  "def": "The passage \"Vayechulu,\" recited Friday night.",
  "hebrewOnly": true
 },
 {
  "id": "he-shutaf",
  "term": "shutaf",
  "variants": [],
  "he": "שותף",
  "def": "A partner.",
  "hebrewOnly": true
 },
 {
  "id": "he-parah-adumah",
  "term": "parah adumah",
  "variants": [],
  "he": "פרה אדומה",
  "def": "The red heifer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kapparas-avonos",
  "term": "kapparas avonos",
  "variants": [],
  "he": "כפרת עוונות",
  "def": "Atonement for sins.",
  "hebrewOnly": true
 },
 {
  "id": "he-inyan-2",
  "term": "inyan",
  "variants": [],
  "he": "עניין",
  "def": "A matter; an idea.",
  "hebrewOnly": true
 },
 {
  "id": "he-ikar-eidus",
  "term": "ikar eidus",
  "variants": [],
  "he": "עיקר עדות",
  "def": "The main testimony.",
  "hebrewOnly": true
 },
 {
  "id": "he-amidah",
  "term": "Amidah",
  "variants": [],
  "he": "עמידה",
  "def": "The silent prayer, recited standing.",
  "hebrewOnly": true
 },
 {
  "id": "he-btzuras-eidus",
  "term": "b'tzuras eidus",
  "variants": [],
  "he": "בצורת עדות",
  "def": "In the form of testimony.",
  "hebrewOnly": true
 },
 {
  "id": "he-hiddur-balma",
  "term": "hiddur b'alma",
  "variants": [],
  "he": "הידור בעלמא",
  "def": "Merely an enhancement.",
  "hebrewOnly": true
 },
 {
  "id": "he-lahalachah",
  "term": "lahalachah",
  "variants": [],
  "he": "להלכה",
  "def": "As the practical ruling.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbi-yehoshua-ben-korchah",
  "term": "Rabbi Yehoshua ben Korchah",
  "variants": [],
  "he": "רב יהושע בן קרחה",
  "def": "A Tanna of the Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-din",
  "term": "beis din",
  "variants": [],
  "he": "בית דין",
  "def": "A rabbinical court.",
  "hebrewOnly": true
 },
 {
  "id": "he-eidus",
  "term": "eidus",
  "variants": [],
  "he": "עדות",
  "def": "Testimony.",
  "hebrewOnly": true
 },
 {
  "id": "he-afilu-zeh-achar-zeh",
  "term": "afilu zeh achar zeh",
  "variants": [],
  "he": "אפילו זה אחר זה",
  "def": "Even one after the other.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheyaidu-shneihem-kechad",
  "term": "sheya'idu shneihem k'echad",
  "variants": [],
  "he": "שיעידו שניהם כאחד",
  "def": "That both testify together.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechaven",
  "term": "mechaven",
  "variants": [],
  "he": "מכוין",
  "def": "Concentrating; having intent.",
  "hebrewOnly": true
 },
 {
  "id": "he-elokai-netzor",
  "term": "Elokai Netzor",
  "variants": [],
  "he": "אלקי נצור",
  "def": "The prayer recited at the end of Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemoneh-esreh",
  "term": "Shemoneh Esreh",
  "variants": [],
  "he": "שמונ\"ע",
  "def": "The Amidah prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-dapim",
  "term": "dapim",
  "variants": [],
  "he": "דפים",
  "def": "Pages; folios of Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-vihyisem-nekiyim-mehashem-umiyisrael",
  "term": "vihyisem nekiyim meHashem u'miYisrael",
  "variants": [],
  "he": "והייתם נקיים מה' ומישראל",
  "def": "\"And you shall be innocent before Hashem and before Israel\" (Bamidbar 32:22).",
  "hebrewOnly": true
 },
 {
  "id": "he-mutar-min-hatorah",
  "term": "mutar min haTorah",
  "variants": [],
  "he": "מותר מן התורה",
  "def": "Permitted by Torah law.",
  "hebrewOnly": true
 },
 {
  "id": "he-morei-horaah",
  "term": "morei hora'ah",
  "variants": [],
  "he": "מורי הוראה",
  "def": "Rabbis qualified to issue halachic rulings.",
  "hebrewOnly": true
 },
 {
  "id": "he-basar-vchalav",
  "term": "basar v'chalav",
  "variants": [],
  "he": "בשר וחלב",
  "def": "Meat and milk.",
  "hebrewOnly": true
 },
 {
  "id": "he-shivah-asar-btammuz",
  "term": "Shivah Asar B'Tammuz",
  "variants": [],
  "he": "שבעה עשר בתמוז",
  "def": "The seventeenth of Tammuz, a fast day.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-chodesh-av-2",
  "term": "Rosh Chodesh Av",
  "variants": [],
  "he": "ראש חודש אב",
  "def": "The first day of the month of Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-shehecheyanu",
  "term": "birkas Shehecheyanu",
  "variants": [],
  "he": "ברכת שהחיינו",
  "def": "The blessing recited over new occasions.",
  "hebrewOnly": true
 },
 {
  "id": "he-memaet",
  "term": "mema'et",
  "variants": [],
  "he": "ממעט",
  "def": "Lessening; minimizing.",
  "hebrewOnly": true
 },
 {
  "id": "he-shehecheyanu",
  "term": "Shehecheyanu",
  "variants": [],
  "he": "שהחיינו",
  "def": "The blessing recited over new occasions.",
  "hebrewOnly": true
 },
 {
  "id": "he-bishas-kinyan",
  "term": "bish'as kinyan",
  "variants": [],
  "he": "בשעת קנין",
  "def": "At the time of purchase.",
  "hebrewOnly": true
 },
 {
  "id": "he-hatov-vehameitiv",
  "term": "HaTov VeHaMeitiv",
  "variants": [],
  "he": "הטוב והמטיב",
  "def": "The blessing recited over good that is shared with others.",
  "hebrewOnly": true
 },
 {
  "id": "he-guf-naki",
  "term": "guf naki",
  "variants": [],
  "he": "גוף נקי",
  "def": "A clean body.",
  "hebrewOnly": true
 },
 {
  "id": "he-tanach",
  "term": "Tanach",
  "variants": [],
  "he": "תנך",
  "def": "The Hebrew Bible: Torah, Nevi'im and Kesuvim.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbanim",
  "term": "rabbanim",
  "variants": [],
  "he": "רבנים",
  "def": "Rabbis.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechanechim",
  "term": "mechanechim",
  "variants": [],
  "he": "מחנכים",
  "def": "Educators.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-kriah",
  "term": "ba'alei kriah",
  "variants": [],
  "he": "בעלי קריאה",
  "def": "Torah readers.",
  "hebrewOnly": true
 },
 {
  "id": "he-haftarah",
  "term": "haftarah",
  "variants": [],
  "he": "הפטרה",
  "def": "The reading from the Prophets after the Torah reading.",
  "hebrewOnly": true
 },
 {
  "id": "he-tlasa-lreiusa",
  "term": "tlasa l'reiusa",
  "variants": [],
  "he": "תלתא לריעותא",
  "def": "Three strikes; three drawbacks.",
  "hebrewOnly": true
 },
 {
  "id": "he-maftir",
  "term": "maftir",
  "variants": [],
  "he": "מפטיר",
  "def": "The final aliyah, followed by the haftarah.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-hatorah",
  "term": "birkas haTorah",
  "variants": [],
  "he": "ברכת התורה",
  "def": "The blessings over the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-murgal",
  "term": "murgal",
  "variants": [],
  "he": "מורגל",
  "def": "Accustomed.",
  "hebrewOnly": true
 },
 {
  "id": "he-chaver",
  "term": "chaver",
  "variants": [],
  "he": "חבר",
  "def": "A friend.",
  "hebrewOnly": true
 },
 {
  "id": "he-chinuch",
  "term": "chinuch",
  "variants": [],
  "he": "חינוך",
  "def": "Education; training.",
  "hebrewOnly": true
 },
 {
  "id": "he-nogea-lmaaseh",
  "term": "noge'a l'ma'aseh",
  "variants": [],
  "he": "נוגע למעשה",
  "def": "Relevant in practice.",
  "hebrewOnly": true
 },
 {
  "id": "he-oleh",
  "term": "oleh",
  "variants": [],
  "he": "עולה",
  "def": "One who is called up to the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-besulah",
  "term": "besulah",
  "variants": [],
  "he": "בתולה",
  "def": "A virgin.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizuy-ochel",
  "term": "bizuy ochel",
  "variants": [],
  "he": "ביזוי אוכל",
  "def": "Disgracing food.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevod-beis-haknesses",
  "term": "kevod beis haknesses",
  "variants": [],
  "he": "כבוד בית הכנסת",
  "def": "The honor due to the synagogue.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmud",
  "term": "Talmud",
  "variants": [],
  "he": "תלמוד",
  "def": "The Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-olam-haba",
  "term": "olam haba",
  "variants": [],
  "he": "עולם הבא",
  "def": "The World to Come.",
  "hebrewOnly": true
 },
 {
  "id": "he-taamei-hamikra",
  "term": "ta'amei hamikra",
  "variants": [],
  "he": "טעמי המקרא",
  "def": "The cantillation marks of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-goarin-bo",
  "term": "go'arin bo",
  "variants": [],
  "he": "גוערין בו",
  "def": "We rebuke him.",
  "hebrewOnly": true
 },
 {
  "id": "he-havarah",
  "term": "havarah",
  "variants": [],
  "he": "הברה",
  "def": "Pronunciation.",
  "hebrewOnly": true
 },
 {
  "id": "he-kahal",
  "term": "kahal",
  "variants": [],
  "he": "קהל",
  "def": "The congregation.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-acharei-mos",
  "term": "Parshas Acharei Mos",
  "variants": [],
  "he": "פרשת אחרי מות",
  "def": "The Torah portion Acharei Mos.",
  "hebrewOnly": true
 },
 {
  "id": "he-bitul-torah",
  "term": "bitul Torah",
  "variants": [],
  "he": "ביטול תורה",
  "def": "Neglecting Torah study.",
  "hebrewOnly": true
 },
 {
  "id": "he-chas-vshalom",
  "term": "chas v'shalom",
  "variants": [],
  "he": "ח\"ו",
  "def": "Heaven forbid.",
  "hebrewOnly": true
 },
 {
  "id": "he-chakirah",
  "term": "chakirah",
  "variants": [],
  "he": "חקירה",
  "def": "An investigation; an inquiry.",
  "hebrewOnly": true
 },
 {
  "id": "he-machlokes-acharonim",
  "term": "machlokes acharonim",
  "variants": [],
  "he": "מחלוקת אחרונים",
  "def": "A dispute among later authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvas-talmud-torah",
  "term": "mitzvas talmud Torah",
  "variants": [],
  "he": "מצות תלמוד תורה",
  "def": "The mitzvah of Torah study.",
  "hebrewOnly": true
 },
 {
  "id": "he-maskanah-2",
  "term": "maskanah",
  "variants": [],
  "he": "מסקנא",
  "def": "A conclusion.",
  "hebrewOnly": true
 },
 {
  "id": "he-reayos",
  "term": "re'ayos",
  "variants": [],
  "he": "ראיות",
  "def": "Proofs.",
  "hebrewOnly": true
 },
 {
  "id": "he-gadlus",
  "term": "gadlus",
  "variants": [],
  "he": "גדלות",
  "def": "Greatness.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-aveilus-2",
  "term": "hilchos aveilus",
  "variants": [],
  "he": "הלכות אבילות",
  "def": "The laws of mourning.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-aveilus-3",
  "term": "hilchos aveilus",
  "variants": [],
  "he": "הל' אבילות",
  "def": "The laws of mourning.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudas-mitzvah-2",
  "term": "seudas mitzvah",
  "variants": [],
  "he": "סעודת מצווה",
  "def": "A meal in honor of a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizmano",
  "term": "bizmano",
  "variants": [],
  "he": "בזמנו",
  "def": "At its proper time.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-shemini",
  "term": "yom shemini",
  "variants": [],
  "he": "יום שמיני",
  "def": "The eighth day.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-bris",
  "term": "ba'alei bris",
  "variants": [],
  "he": "בעלי ברית",
  "def": "Those honored at a bris (the father, mohel and sandak).",
  "hebrewOnly": true
 },
 {
  "id": "he-beheimos",
  "term": "beheimos",
  "variants": [],
  "he": "בהמות",
  "def": "Animals.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayos",
  "term": "chayos",
  "variants": [],
  "he": "חיות",
  "def": "Wild animals.",
  "hebrewOnly": true
 },
 {
  "id": "he-maalas-geirah",
  "term": "ma'alas geirah",
  "variants": [],
  "he": "מעלת גרה",
  "def": "Chewing the cud.",
  "hebrewOnly": true
 },
 {
  "id": "he-mafris-parsah",
  "term": "mafris parsah",
  "variants": [],
  "he": "מפריס פרסה",
  "def": "Having split hooves.",
  "hebrewOnly": true
 },
 {
  "id": "he-behemah-temeiah",
  "term": "behemah temeiah",
  "variants": [],
  "he": "בהמה טמאה",
  "def": "A non-kosher animal.",
  "hebrewOnly": true
 },
 {
  "id": "he-behemah-tehorah",
  "term": "behemah tehorah",
  "variants": [],
  "he": "בהמה טהרה",
  "def": "A kosher animal.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayah",
  "term": "chayah",
  "variants": [],
  "he": "חיה",
  "def": "A wild animal.",
  "hebrewOnly": true
 },
 {
  "id": "he-behemah",
  "term": "behemah",
  "variants": [],
  "he": "בהמה",
  "def": "An animal.",
  "hebrewOnly": true
 },
 {
  "id": "he-posek-acharon",
  "term": "posek acharon",
  "variants": [],
  "he": "פוסק אחרון",
  "def": "A later halachic authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-sifrei-torah",
  "term": "sifrei Torah",
  "variants": [],
  "he": "ספרי תורה",
  "def": "Torah scrolls.",
  "hebrewOnly": true
 },
 {
  "id": "he-kilayim",
  "term": "kilayim",
  "variants": [],
  "he": "כלאיים",
  "def": "Forbidden mixtures of species.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-doraisa",
  "term": "mitzvah d'Oraisa",
  "variants": [],
  "he": "מצוה דאורייתא",
  "def": "A Torah commandment.",
  "hebrewOnly": true
 },
 {
  "id": "he-kisuy-hadam",
  "term": "kisuy hadam",
  "variants": [],
  "he": "כיסוי הדם",
  "def": "Covering the blood after shechitah.",
  "hebrewOnly": true
 },
 {
  "id": "he-over",
  "term": "over",
  "variants": [],
  "he": "עובר",
  "def": "Transgressing (a prohibition).",
  "hebrewOnly": true
 },
 {
  "id": "he-kosel",
  "term": "kosel",
  "variants": [],
  "he": "כותל",
  "def": "A wall.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-habayis",
  "term": "baal habayis",
  "variants": [],
  "he": "בעל הבית",
  "def": "The homeowner.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomer",
  "term": "shomer",
  "variants": [],
  "he": "שומר",
  "def": "A guardian or watchman.",
  "hebrewOnly": true
 },
 {
  "id": "he-eitza",
  "term": "eitza",
  "variants": [],
  "he": "עצה",
  "def": "Advice.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechabed",
  "term": "mechabed",
  "variants": [],
  "he": "מכבד",
  "def": "Honoring (someone with a role).",
  "hebrewOnly": true
 },
 {
  "id": "he-sandekaus",
  "term": "sandeka'us",
  "variants": [],
  "he": "סנדקאות",
  "def": "The honor of being sandek at a bris.",
  "hebrewOnly": true
 },
 {
  "id": "he-noda-biyehuda",
  "term": "Noda BiYehuda",
  "variants": [],
  "he": "נודע ביהודה",
  "def": "Responsa of Rabbi Yechezkel Landau of Prague.",
  "hebrewOnly": true
 },
 {
  "id": "he-gaon",
  "term": "gaon",
  "variants": [],
  "he": "גאון",
  "def": "A genius; an outstanding Torah scholar.",
  "hebrewOnly": true
 },
 {
  "id": "he-the-steipler-gaon",
  "term": "the Steipler Gaon",
  "variants": [],
  "he": "סטייפלר גאון",
  "def": "Rabbi Yaakov Yisroel Kanievsky.",
  "hebrewOnly": true
 },
 {
  "id": "he-manhig",
  "term": "manhig",
  "variants": [],
  "he": "מנהיג",
  "def": "A leader.",
  "hebrewOnly": true
 },
 {
  "id": "he-krias-shem",
  "term": "krias shem",
  "variants": [],
  "he": "קריאת שם",
  "def": "Giving a name (to the baby).",
  "hebrewOnly": true
 },
 {
  "id": "he-sandek-sheni",
  "term": "sandek sheni",
  "variants": [],
  "he": "סנדק שני",
  "def": "A second sandek.",
  "hebrewOnly": true
 },
 {
  "id": "he-kibudim",
  "term": "kibudim",
  "variants": [],
  "he": "כיבודים",
  "def": "Honors given out at a ceremony.",
  "hebrewOnly": true
 },
 {
  "id": "he-cheshbonos",
  "term": "cheshbonos",
  "variants": [],
  "he": "חשבונות",
  "def": "Accounts; calculations.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeshivas-mir",
  "term": "Yeshivas Mir",
  "variants": [],
  "he": "ישיבת מיר",
  "def": "The Mir Yeshiva.",
  "hebrewOnly": true
 },
 {
  "id": "he-ashirus",
  "term": "ashirus",
  "variants": [],
  "he": "עשירות",
  "def": "Wealth.",
  "hebrewOnly": true
 },
 {
  "id": "he-sair-laazazel",
  "term": "sa'ir la'azazel",
  "variants": [],
  "he": "שעיר לעזאזל",
  "def": "The goat sent away to Azazel on Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-mishpatim",
  "term": "Parshas Mishpatim",
  "variants": [],
  "he": "פרשת משפטים",
  "def": "The Torah portion of Mishpatim.",
  "hebrewOnly": true
 },
 {
  "id": "he-beheima-daka",
  "term": "beheima daka",
  "variants": [],
  "he": "בהמה דקה",
  "def": "Small domesticated livestock, such as sheep and goats.",
  "hebrewOnly": true
 },
 {
  "id": "he-koneh",
  "term": "koneh",
  "variants": [],
  "he": "קונה",
  "def": "Acquires.",
  "hebrewOnly": true
 },
 {
  "id": "he-meshicha",
  "term": "meshicha",
  "variants": [],
  "he": "משיכה",
  "def": "Acquisition by pulling the item.",
  "hebrewOnly": true
 },
 {
  "id": "he-nikneh",
  "term": "nikneh",
  "variants": [],
  "he": "נקנה",
  "def": "Is acquired.",
  "hebrewOnly": true
 },
 {
  "id": "he-hagbaha",
  "term": "hagbaha",
  "variants": [],
  "he": "הגבהה",
  "def": "Acquisition by lifting the item.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzi-nezek",
  "term": "chatzi nezek",
  "variants": [],
  "he": "חצי נזק",
  "def": "Half of the damages.",
  "hebrewOnly": true
 },
 {
  "id": "he-bealim",
  "term": "be'alim",
  "variants": [],
  "he": "בעלים",
  "def": "The owner.",
  "hebrewOnly": true
 },
 {
  "id": "he-hefker",
  "term": "hefker",
  "variants": [],
  "he": "הפקר",
  "def": "Ownerless property.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-midoraisa",
  "term": "issur mid'oraisa",
  "variants": [],
  "he": "איסור מדאורייתא",
  "def": "A Torah prohibition.",
  "hebrewOnly": true
 },
 {
  "id": "he-motzi",
  "term": "motzi",
  "variants": [],
  "he": "מוציא",
  "def": "Exempts another person by reciting on his behalf.",
  "hebrewOnly": true
 },
 {
  "id": "he-kos-shel-yayin",
  "term": "kos shel yayin",
  "variants": [],
  "he": "כוס של יין",
  "def": "A cup of wine.",
  "hebrewOnly": true
 },
 {
  "id": "he-get",
  "term": "get",
  "variants": [],
  "he": "גט",
  "def": "A bill of divorce.",
  "hebrewOnly": true
 },
 {
  "id": "he-nedunya",
  "term": "nedunya",
  "variants": [],
  "he": "נדוניה",
  "def": "Dowry.",
  "hebrewOnly": true
 },
 {
  "id": "he-chasanim",
  "term": "chasanim",
  "variants": [],
  "he": "חתנים",
  "def": "Grooms.",
  "hebrewOnly": true
 },
 {
  "id": "he-shtaros",
  "term": "shtaros",
  "variants": [],
  "he": "שטרות",
  "def": "Legal documents.",
  "hebrewOnly": true
 },
 {
  "id": "he-agmas-nefesh",
  "term": "agmas nefesh",
  "variants": [],
  "he": "עגמת נפש",
  "def": "Distress; anguish.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesader-kiddushin",
  "term": "mesader kiddushin",
  "variants": [],
  "he": "מסדר קידושין",
  "def": "The rabbi who officiates at the marriage ceremony.",
  "hebrewOnly": true
 },
 {
  "id": "he-yichud",
  "term": "yichud",
  "variants": [],
  "he": "ייחוד",
  "def": "Seclusion of a man and woman together.",
  "hebrewOnly": true
 },
 {
  "id": "he-ksav-yado",
  "term": "ksav yado",
  "variants": [],
  "he": "כתב ידו",
  "def": "His handwriting.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-musaf",
  "term": "Tefillas Musaf",
  "variants": [],
  "he": "תפילת מוסף",
  "def": "The Musaf prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-musaf",
  "term": "Musaf",
  "variants": [],
  "he": "מוסף",
  "def": "The additional prayer said on Shabbos, Yom Tov and Rosh Chodesh.",
  "hebrewOnly": true
 },
 {
  "id": "he-korban-musaf",
  "term": "korban musaf",
  "variants": [],
  "he": "קרבן מוסף",
  "def": "The additional offering brought on special days.",
  "hebrewOnly": true
 },
 {
  "id": "he-levush",
  "term": "Levush",
  "variants": [],
  "he": "לבוש",
  "def": "The halachic work of Rabbi Mordechai Yaffe.",
  "hebrewOnly": true
 },
 {
  "id": "he-keser",
  "term": "keser",
  "variants": [],
  "he": "כתר",
  "def": "A crown.",
  "hebrewOnly": true
 },
 {
  "id": "he-nusach-ashkenaz",
  "term": "nusach Ashkenaz",
  "variants": [],
  "he": "נוסח אשכנז",
  "def": "The Ashkenazic prayer rite.",
  "hebrewOnly": true
 },
 {
  "id": "he-melachim",
  "term": "melachim",
  "variants": [],
  "he": "מלכים",
  "def": "Kings.",
  "hebrewOnly": true
 },
 {
  "id": "he-tabaas",
  "term": "tabaas",
  "variants": [],
  "he": "טבעת",
  "def": "A ring.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-shmuel",
  "term": "Beis Shmuel",
  "variants": [],
  "he": "בית שמואל",
  "def": "Commentary on Shulchan Aruch Even HaEzer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kittel",
  "term": "kittel",
  "variants": [],
  "he": "קיטל",
  "def": "A white robe worn at a wedding and on certain occasions.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaveh-pruta",
  "term": "shaveh pruta",
  "variants": [],
  "he": "שוה פרוטה",
  "def": "Worth at least a pruta, the smallest coin.",
  "hebrewOnly": true
 },
 {
  "id": "he-pruta",
  "term": "pruta",
  "variants": [],
  "he": "פרוטה",
  "def": "The smallest coin of value.",
  "hebrewOnly": true
 },
 {
  "id": "he-kesef-kiddushin",
  "term": "kesef kiddushin",
  "variants": [],
  "he": "כסף קידושין",
  "def": "Money or an object used to effect marriage.",
  "hebrewOnly": true
 },
 {
  "id": "he-eidei-kiddushin",
  "term": "eidei kiddushin",
  "variants": [],
  "he": "עידי קידושין",
  "def": "The witnesses to the marriage.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekudeshes",
  "term": "mekudeshes",
  "variants": [],
  "he": "מקודשת",
  "def": "Betrothed (married).",
  "hebrewOnly": true
 },
 {
  "id": "he-ani-ldodi-vdodi-li",
  "term": "ani l'dodi v'dodi li",
  "variants": [],
  "he": "אני לדודי ודודי לי",
  "def": "\"I am my beloved's and my beloved is mine.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-patur",
  "term": "patur",
  "variants": [],
  "he": "פטור",
  "def": "Exempt.",
  "hebrewOnly": true
 },
 {
  "id": "he-biur",
  "term": "biur",
  "variants": [],
  "he": "ביעור",
  "def": "Destroying (chametz).",
  "hebrewOnly": true
 },
 {
  "id": "he-kimcha-dpischa",
  "term": "kimcha d'Pischa",
  "variants": [],
  "he": "קימחא דפסחא",
  "def": "A fund to supply the poor for Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzrayim",
  "term": "Mitzrayim",
  "variants": [],
  "he": "מצרים",
  "def": "Egypt.",
  "hebrewOnly": true
 },
 {
  "id": "he-achilas-chametz",
  "term": "achilas chametz",
  "variants": [],
  "he": "אכילת חמץ",
  "def": "Eating chametz.",
  "hebrewOnly": true
 },
 {
  "id": "he-lechem-oni",
  "term": "lechem oni",
  "variants": [],
  "he": "לחם עוני",
  "def": "\"Bread of affliction,\" the matzah.",
  "hebrewOnly": true
 },
 {
  "id": "he-matanos-laevyonim",
  "term": "matanos la'evyonim",
  "variants": [],
  "he": "מתנות לאביונים",
  "def": "Gifts to the poor on Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-kaparos",
  "term": "kaparos",
  "variants": [],
  "he": "כפרות",
  "def": "The atonement custom before Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-pesach",
  "term": "Hilchos Pesach",
  "variants": [],
  "he": "הלכות פסח",
  "def": "The laws of Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-eruv-chatzeiros",
  "term": "eruv chatzeiros",
  "variants": [],
  "he": "ערוב חצרות",
  "def": "An eruv permitting carrying between courtyards and homes on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudas-shabbos",
  "term": "seudas Shabbos",
  "variants": [],
  "he": "סעודת שבת",
  "def": "A Shabbos meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-kosher-lpesach",
  "term": "kosher l'Pesach",
  "variants": [],
  "he": "כשר לפסח",
  "def": "Kosher for Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-eruvin",
  "term": "Hilchos Eruvin",
  "variants": [],
  "he": "הלכות עירובין",
  "def": "The laws of eruvin.",
  "hebrewOnly": true
 },
 {
  "id": "he-taltul-bshabbos",
  "term": "taltul b'Shabbos",
  "variants": [],
  "he": "טלטול בשבת",
  "def": "Carrying on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-parshas-vayakhel",
  "term": "Parshas Vayakhel",
  "variants": [],
  "he": "פרשת ויקהל",
  "def": "The Torah portion of Vayakhel.",
  "hebrewOnly": true
 },
 {
  "id": "he-hanachas-tefillin",
  "term": "hanachas tefillin",
  "variants": [],
  "he": "הנחת תפילין",
  "def": "Putting on tefillin.",
  "hebrewOnly": true
 },
 {
  "id": "he-kosel-hamaaravi",
  "term": "Kosel HaMaaravi",
  "variants": [],
  "he": "כותל המערבי",
  "def": "The Western Wall.",
  "hebrewOnly": true
 },
 {
  "id": "he-nesinas-tzedaka",
  "term": "nesinas tzedaka",
  "variants": [],
  "he": "נתינת צדקה",
  "def": "Giving charity.",
  "hebrewOnly": true
 },
 {
  "id": "he-meshulach",
  "term": "meshulach",
  "variants": [],
  "he": "משולח",
  "def": "A collector soliciting funds for a cause.",
  "hebrewOnly": true
 },
 {
  "id": "he-kupas-hair",
  "term": "kupas ha'ir",
  "variants": [],
  "he": "קופת העיר",
  "def": "The communal charity fund.",
  "hebrewOnly": true
 },
 {
  "id": "he-lshem-shamayim",
  "term": "l'shem shamayim",
  "variants": [],
  "he": "לשם שמים",
  "def": "For the sake of Heaven.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmid-chacham",
  "term": "talmid chacham",
  "variants": [],
  "he": "תלמיד חכם",
  "def": "A Torah scholar.",
  "hebrewOnly": true
 },
 {
  "id": "he-rachmanus",
  "term": "rachmanus",
  "variants": [],
  "he": "רחמנות",
  "def": "Compassion.",
  "hebrewOnly": true
 },
 {
  "id": "he-rauy",
  "term": "ra'uy",
  "variants": [],
  "he": "ראוי",
  "def": "Proper; fitting.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeshaya-hanavi",
  "term": "Yeshaya HaNavi",
  "variants": [],
  "he": "ישעיה הנביא",
  "def": "The prophet Isaiah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shlichus",
  "term": "shlichus",
  "variants": [],
  "he": "שליחות",
  "def": "Agency.",
  "hebrewOnly": true
 },
 {
  "id": "he-nochri",
  "term": "nochri",
  "variants": [],
  "he": "נכרי",
  "def": "A non-Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-purim-meshulash",
  "term": "Purim Meshulash",
  "variants": [],
  "he": "פורים משולש",
  "def": "The three-part Purim when the 15th of Adar falls on Shabbos in Yerushalayim.",
  "hebrewOnly": true
 },
 {
  "id": "he-shushan",
  "term": "Shushan",
  "variants": [],
  "he": "שושן",
  "def": "The capital city in the Purim story.",
  "hebrewOnly": true
 },
 {
  "id": "he-yehoshua-bin-nun",
  "term": "Yehoshua bin Nun",
  "variants": [],
  "he": "יהושע בן נון",
  "def": "Joshua son of Nun.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-hamegillah",
  "term": "birkas haMegillah",
  "variants": [],
  "he": "ברכת המגילה",
  "def": "The brocha recited over reading the Megillah.",
  "hebrewOnly": true
 },
 {
  "id": "he-toshvei-yerushalayim",
  "term": "toshvei Yerushalayim",
  "variants": [],
  "he": "תושבי ירושלים",
  "def": "Residents of Jerusalem.",
  "hebrewOnly": true
 },
 {
  "id": "he-vayavo-amalek",
  "term": "Vayavo Amalek",
  "variants": [],
  "he": "ויבא עמלק",
  "def": "The Torah reading \"And Amalek came.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-al-hanissim",
  "term": "Al HaNissim",
  "variants": [],
  "he": "על הניסים",
  "def": "The prayer of thanks added on Chanukah and Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-purim",
  "term": "Hilchos Purim",
  "variants": [],
  "he": "הלכות פורים",
  "def": "The laws of Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishloach-manos",
  "term": "mishloach manos",
  "variants": [],
  "he": "משלוח מנות",
  "def": "Gifts of food sent on Purim.",
  "hebrewOnly": true
 },
 {
  "id": "he-bochurim",
  "term": "bochurim",
  "variants": [],
  "he": "בחורים",
  "def": "Young yeshiva students.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzom-gedalya",
  "term": "Tzom Gedalya",
  "variants": [],
  "he": "צום גדליה",
  "def": "The Fast of Gedalia.",
  "hebrewOnly": true
 },
 {
  "id": "he-maachal",
  "term": "maachal",
  "variants": [],
  "he": "מאכל",
  "def": "Food.",
  "hebrewOnly": true
 },
 {
  "id": "he-kli-shemelachto-lissur",
  "term": "kli shemelachto l'issur",
  "variants": [],
  "he": "כלי שמלאכתו לאיסור",
  "def": "A utensil whose main use is forbidden on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-kli-shemelachto-lheter",
  "term": "kli shemelachto l'heter",
  "variants": [],
  "he": "כלי שמלאכתו להיתר",
  "def": "A utensil whose main use is permitted on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-orlah",
  "term": "orlah",
  "variants": [],
  "he": "ערלה",
  "def": "Fruit of a tree in its first three years, which is forbidden.",
  "hebrewOnly": true
 },
 {
  "id": "he-nosein",
  "term": "nosein",
  "variants": [],
  "he": "נותן",
  "def": "Gives; the giver.",
  "hebrewOnly": true
 },
 {
  "id": "he-uva-ltziyon",
  "term": "u'va l'tziyon",
  "variants": [],
  "he": "ובא לציון",
  "def": "The prayer \"U'va L'tziyon,\" said near the end of Shacharis.",
  "hebrewOnly": true
 },
 {
  "id": "he-stirah",
  "term": "stirah",
  "variants": [],
  "he": "סתירה",
  "def": "Demolishing; a contradiction.",
  "hebrewOnly": true
 },
 {
  "id": "he-devarim-shebikdusha",
  "term": "devarim shebikdusha",
  "variants": [],
  "he": "דברים שבקדושה",
  "def": "Holy prayers that need a minyan, such as Kaddish and Kedusha.",
  "hebrewOnly": true
 },
 {
  "id": "he-tnai",
  "term": "tnai",
  "variants": [],
  "he": "תנאי",
  "def": "A condition.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-tashchis",
  "term": "baal tashchis",
  "variants": [],
  "he": "בעל תשחית",
  "def": "The prohibition against needless destruction.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefer",
  "term": "sefer",
  "variants": [],
  "he": "ספר",
  "def": "A book; a holy book.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishtamesh",
  "term": "mishtamesh",
  "variants": [],
  "he": "משתמש",
  "def": "Uses.",
  "hebrewOnly": true
 },
 {
  "id": "he-magen-avos",
  "term": "magen avos",
  "variants": [],
  "he": "מגן אבות",
  "def": "The paragraph \"Magen Avos,\" said by the chazan on Friday night.",
  "hebrewOnly": true
 },
 {
  "id": "he-zman-milah",
  "term": "zman milah",
  "variants": [],
  "he": "זמן מילה",
  "def": "The proper time for a bris milah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kos",
  "term": "kos",
  "variants": [],
  "he": "כוס",
  "def": "A cup.",
  "hebrewOnly": true
 },
 {
  "id": "he-bircas-mein-sheva",
  "term": "bircas mein sheva",
  "variants": [],
  "he": "ברכת מעין שבע",
  "def": "The one-blessing summary of the seven Shabbos Shemoneh Esrei blessings, said Friday night.",
  "hebrewOnly": true
 },
 {
  "id": "he-mein-sheva",
  "term": "mein sheva",
  "variants": [],
  "he": "מעין שבע",
  "def": "The one-blessing summary of the seven Shabbos Shemoneh Esrei blessings, said Friday night.",
  "hebrewOnly": true
 },
 {
  "id": "he-yihyu-lratzon",
  "term": "yihyu l'ratzon",
  "variants": [],
  "he": "יהיו לרצון",
  "def": "\"May they be favorable\" — the verse said at the end of Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-shatz",
  "term": "shatz",
  "variants": [],
  "he": "ש\"ץ",
  "def": "The chazan who leads the prayers (shliach tzibur).",
  "hebrewOnly": true
 },
 {
  "id": "he-kaddish-tiskabel",
  "term": "kaddish tiskabel",
  "variants": [],
  "he": "קדיש תתקבל",
  "def": "The full Kaddish with \"Tiskabel,\" asking that the prayers be accepted.",
  "hebrewOnly": true
 },
 {
  "id": "he-hanaah",
  "term": "hanaah",
  "variants": [],
  "he": "הנאה",
  "def": "Benefit.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakas-ner-chanukah",
  "term": "hadlakas ner Chanukah",
  "variants": [],
  "he": "הדלקת נר חנוכה",
  "def": "Lighting the Chanukah lights.",
  "hebrewOnly": true
 },
 {
  "id": "he-shoteh",
  "term": "shoteh",
  "variants": [],
  "he": "שוטה",
  "def": "A person who is mentally incompetent in halacha.",
  "hebrewOnly": true
 },
 {
  "id": "he-moshiach",
  "term": "Moshiach",
  "variants": [],
  "he": "משיח",
  "def": "The Messiah.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-avodah-zarah",
  "term": "beis avodah zarah",
  "variants": [],
  "he": "בית עבודה זרה",
  "def": "A house of idol worship.",
  "hebrewOnly": true
 },
 {
  "id": "he-bshalom",
  "term": "b'shalom",
  "variants": [],
  "he": "בשלום",
  "def": "In peace.",
  "hebrewOnly": true
 },
 {
  "id": "he-shulchan-aruch-harav",
  "term": "Shulchan Aruch HaRav",
  "variants": [],
  "he": "שולחן ערוך הרב",
  "def": "The Shulchan Aruch of the Baal HaTanya.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-nedavah",
  "term": "tefillas nedavah",
  "variants": [],
  "he": "תפילת נדבה",
  "def": "A voluntary extra Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-ayin-hara",
  "term": "ayin hara",
  "variants": [],
  "he": "עין הרע",
  "def": "The evil eye.",
  "hebrewOnly": true
 },
 {
  "id": "he-mohalim",
  "term": "mohalim",
  "variants": [],
  "he": "מוהלים",
  "def": "People who perform the bris milah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shinui-makom",
  "term": "shinui makom",
  "variants": [],
  "he": "שינוי מקום",
  "def": "A change of place.",
  "hebrewOnly": true
 },
 {
  "id": "he-aleinu-lshabeiach",
  "term": "aleinu l'shabeiach",
  "variants": [],
  "he": "עלינו לשבח",
  "def": "The prayer \"Aleinu,\" said at the end of each tefillah.",
  "hebrewOnly": true
 },
 {
  "id": "he-bnei-noach",
  "term": "bnei Noach",
  "variants": [],
  "he": "בני נח",
  "def": "Non-Jews, the descendants of Noach.",
  "hebrewOnly": true
 },
 {
  "id": "he-tanach-2",
  "term": "Tanach",
  "variants": [],
  "he": "תנ\"ך",
  "def": "The Torah, Prophets and Writings.",
  "hebrewOnly": true
 },
 {
  "id": "he-maseches-megillah",
  "term": "maseches Megillah",
  "variants": [],
  "he": "מסכת מגילה",
  "def": "Tractate Megillah of the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-yiddish",
  "term": "Yiddish",
  "variants": [],
  "he": "אידיש",
  "def": "Yiddish.",
  "hebrewOnly": true
 },
 {
  "id": "he-geirus",
  "term": "geirus",
  "variants": [],
  "he": "גירות",
  "def": "Conversion to Judaism.",
  "hebrewOnly": true
 },
 {
  "id": "he-peiros",
  "term": "peiros",
  "variants": [],
  "he": "פירות",
  "def": "Fruits.",
  "hebrewOnly": true
 },
 {
  "id": "he-chutz-laaretz-2",
  "term": "chutz la'aretz",
  "variants": [],
  "he": "חו\"ל",
  "def": "Outside Eretz Yisroel.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizman-hazeh",
  "term": "bizman hazeh",
  "variants": [],
  "he": "בזמן הזה",
  "def": "Nowadays.",
  "hebrewOnly": true
 },
 {
  "id": "he-kol-dparish-meruba-parish",
  "term": "kol d'parish meruba parish",
  "variants": [],
  "he": "כל דפריש מרובא פריש",
  "def": "Whatever is separated is assumed to come from the majority.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-hatluyos-baaretz",
  "term": "mitzvos hatluyos ba'aretz",
  "variants": [],
  "he": "מצוות התלויות בארץ",
  "def": "Mitzvos that apply only in Eretz Yisroel.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-hatluyah-baaretz",
  "term": "mitzvah hatluyah ba'aretz",
  "variants": [],
  "he": "מצוה התלויה בארץ",
  "def": "A mitzvah that applies only in Eretz Yisroel.",
  "hebrewOnly": true
 },
 {
  "id": "he-akrai",
  "term": "akrai",
  "variants": [],
  "he": "אקראי",
  "def": "Occasional; not regular.",
  "hebrewOnly": true
 },
 {
  "id": "he-im-ein-kemach-ein-torah",
  "term": "im ein kemach ein Torah",
  "variants": [],
  "he": "אם אין קמח אין תורה",
  "def": "\"If there is no flour, there is no Torah.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-lahashem-haaretz-umeloah",
  "term": "la'Hashem ha'aretz u'melo'ah",
  "variants": [],
  "he": "לה' הארץ ומלאה",
  "def": "\"The earth and all that fills it belong to Hashem.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-lav-davka",
  "term": "lav davka",
  "variants": [],
  "he": "לאו דווקא",
  "def": "Not necessarily; not meant precisely.",
  "hebrewOnly": true
 },
 {
  "id": "he-ramban",
  "term": "Ramban",
  "variants": [],
  "he": "רמב\"ן",
  "def": "Rabbi Moshe ben Nachman.",
  "hebrewOnly": true
 },
 {
  "id": "he-tosefta",
  "term": "Tosefta",
  "variants": [],
  "he": "תוספתא",
  "def": "A collection of teachings from the time of the Mishnah.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbi-eliezer",
  "term": "Rabbi Eliezer",
  "variants": [],
  "he": "רבי אליעזר",
  "def": "Rabbi Eliezer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kares",
  "term": "kares",
  "variants": [],
  "he": "כרת",
  "def": "Spiritual cutting off, the punishment for certain sins.",
  "hebrewOnly": true
 },
 {
  "id": "he-docheh-shabbos",
  "term": "docheh Shabbos",
  "variants": [],
  "he": "דוחה שבת",
  "def": "Overrides Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbeinu-bachya",
  "term": "Rabbeinu Bachya",
  "variants": [],
  "he": "רבינו בחיי",
  "def": "Rabbeinu Bachya, a commentator on the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzipporah-2",
  "term": "Tzipporah",
  "variants": [],
  "he": "ציפורה",
  "def": "Tzipporah, wife of Moshe.",
  "hebrewOnly": true
 },
 {
  "id": "he-malach",
  "term": "malach",
  "variants": [],
  "he": "מלאך",
  "def": "An angel.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvas-milah",
  "term": "mitzvas milah",
  "variants": [],
  "he": "מצות מילה",
  "def": "The mitzvah of circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-gozez",
  "term": "gozez",
  "variants": [],
  "he": "גוזז",
  "def": "Shearing, one of the Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-kotzer",
  "term": "kotzer",
  "variants": [],
  "he": "קוצר",
  "def": "Reaping, one of the Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-shvii",
  "term": "yom shvi'i",
  "variants": [],
  "he": "יום שביעי",
  "def": "The seventh day.",
  "hebrewOnly": true
 },
 {
  "id": "he-radvaz",
  "term": "Radvaz",
  "variants": [],
  "he": "רדב\"ז",
  "def": "Rabbi David ibn Zimra.",
  "hebrewOnly": true
 },
 {
  "id": "he-safek-bein-hashmashos",
  "term": "safek bein hashmashos",
  "variants": [],
  "he": "ספק בין השמשות",
  "def": "The doubtful twilight period.",
  "hebrewOnly": true
 },
 {
  "id": "he-sfek-sfeika",
  "term": "sfek sfeika",
  "variants": [],
  "he": "ספק ספיקא",
  "def": "A double doubt.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzeis-hakochavim",
  "term": "tzeis hakochavim",
  "variants": [],
  "he": "צאת הכוכבים",
  "def": "Nightfall, when the stars come out.",
  "hebrewOnly": true
 },
 {
  "id": "he-laylah",
  "term": "laylah",
  "variants": [],
  "he": "לילה",
  "def": "Night.",
  "hebrewOnly": true
 },
 {
  "id": "he-docheh-yom-tov",
  "term": "docheh Yom Tov",
  "variants": [],
  "he": "דוחה יו\"ט",
  "def": "Overrides Yom Tov.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-tov-sheini-shel-galuyos",
  "term": "Yom Tov sheini shel galuyos",
  "variants": [],
  "he": "יו\"ט שני של גלויות",
  "def": "The second day of Yom Tov kept outside Eretz Yisroel.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayav-bitvilah",
  "term": "chayav bitvilah",
  "variants": [],
  "he": "חייב בטבילה",
  "def": "Must be immersed in a mikvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-chenvani",
  "term": "chenvani",
  "variants": [],
  "he": "חנוני",
  "def": "A storekeeper.",
  "hebrewOnly": true
 },
 {
  "id": "he-klei-seudah",
  "term": "klei seudah",
  "variants": [],
  "he": "כלי סעודה",
  "def": "Utensils used for a meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekabel-matanah",
  "term": "mekabel matanah",
  "variants": [],
  "he": "מקבל מתנה",
  "def": "One who receives a gift.",
  "hebrewOnly": true
 },
 {
  "id": "he-nosein-matanah",
  "term": "nosein matanah",
  "variants": [],
  "he": "נותן מתנה",
  "def": "One who gives a gift.",
  "hebrewOnly": true
 },
 {
  "id": "he-tircha-yeseirah",
  "term": "tircha yeseirah",
  "variants": [],
  "he": "טירחה יתירה",
  "def": "Excessive bother.",
  "hebrewOnly": true
 },
 {
  "id": "he-minyan-kavua",
  "term": "minyan kavua",
  "variants": [],
  "he": "מנין קבוע",
  "def": "A regular, fixed minyan.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-rabim",
  "term": "tefillas rabim",
  "variants": [],
  "he": "תפילת רבים",
  "def": "Communal prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kaddish-shalem",
  "term": "kaddish shalem",
  "variants": [],
  "he": "קדיש שלם",
  "def": "The full Kaddish, said by the chazan after the prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-hotzaah",
  "term": "hotza'ah",
  "variants": [],
  "he": "הוצאה",
  "def": "Carrying from one domain to another on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-melacha-geruah",
  "term": "melacha geru'ah",
  "variants": [],
  "he": "מלאכה גרועה",
  "def": "An inferior type of melacha.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechabeh",
  "term": "mechabeh",
  "variants": [],
  "he": "מכבה",
  "def": "Extinguishing, one of the Shabbos labors.",
  "hebrewOnly": true
 },
 {
  "id": "he-shvus-dshvus",
  "term": "shvus d'shvus",
  "variants": [],
  "he": "שבות דשבות",
  "def": "A rabbinic prohibition on top of a rabbinic prohibition.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzorech-gadol",
  "term": "tzorech gadol",
  "variants": [],
  "he": "צורך גדול",
  "def": "A great need.",
  "hebrewOnly": true
 },
 {
  "id": "he-kaparah",
  "term": "kaparah",
  "variants": [],
  "he": "כפרה",
  "def": "Atonement.",
  "hebrewOnly": true
 },
 {
  "id": "he-ben-yomo",
  "term": "ben yomo",
  "variants": [],
  "he": "בן יומו",
  "def": "A utensil used with hot food within the past 24 hours.",
  "hebrewOnly": true
 },
 {
  "id": "he-sfeikos",
  "term": "sfeikos",
  "variants": [],
  "he": "ספיקות",
  "def": "Doubts.",
  "hebrewOnly": true
 },
 {
  "id": "he-davar-charif",
  "term": "davar charif",
  "variants": [],
  "he": "דבר חריף",
  "def": "A sharp food, such as onion or garlic.",
  "hebrewOnly": true
 },
 {
  "id": "he-yoreh-deah",
  "term": "Yoreh De'ah",
  "variants": [],
  "he": "יורה דעה",
  "def": "The section of the Shulchan Aruch covering kashrus and other laws.",
  "hebrewOnly": true
 },
 {
  "id": "he-sreifas-chametz",
  "term": "sreifas chametz",
  "variants": [],
  "he": "שריפת חמץ",
  "def": "Burning the chametz before Pesach.",
  "hebrewOnly": true
 },
 {
  "id": "he-takalah",
  "term": "takalah",
  "variants": [],
  "he": "תקלה",
  "def": "A mishap; a mistake that leads to sin.",
  "hebrewOnly": true
 },
 {
  "id": "he-midina",
  "term": "midina",
  "variants": [],
  "he": "מדינא",
  "def": "According to the strict law.",
  "hebrewOnly": true
 },
 {
  "id": "he-meakev",
  "term": "me'akev",
  "variants": [],
  "he": "מעכב",
  "def": "Essential; without it the mitzvah is not fulfilled.",
  "hebrewOnly": true
 },
 {
  "id": "he-kodashim",
  "term": "kodashim",
  "variants": [],
  "he": "קדשים",
  "def": "Holy sacrifices.",
  "hebrewOnly": true
 },
 {
  "id": "he-ishto-kgufo",
  "term": "ishto k'gufo",
  "variants": [],
  "he": "אשתו כגופו",
  "def": "A man's wife is like his own self.",
  "hebrewOnly": true
 },
 {
  "id": "he-mehadrin-min-hamehadrin",
  "term": "mehadrin min hamehadrin",
  "variants": [],
  "he": "מהדרין מן המהדרין",
  "def": "The most beautiful way of doing a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tznius",
  "term": "tznius",
  "variants": [],
  "he": "צניעות",
  "def": "Modesty.",
  "hebrewOnly": true
 },
 {
  "id": "he-ner-torah",
  "term": "ner Torah",
  "variants": [],
  "he": "נר תורה",
  "def": "The light of Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-seichel",
  "term": "seichel",
  "variants": [],
  "he": "שכל",
  "def": "Intelligence; understanding.",
  "hebrewOnly": true
 },
 {
  "id": "he-cheresh-shoteh-vkatan",
  "term": "cheresh, shoteh v'katan",
  "variants": [],
  "he": "חרש שוטה וקטן",
  "def": "A deaf-mute, a mentally incompetent person and a minor.",
  "hebrewOnly": true
 },
 {
  "id": "he-drashos",
  "term": "drashos",
  "variants": [],
  "he": "דרשות",
  "def": "Speeches; sermons.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzfas",
  "term": "Tzfas",
  "variants": [],
  "he": "צפת",
  "def": "Tzfas, a city in northern Eretz Yisroel.",
  "hebrewOnly": true
 },
 {
  "id": "he-davar-mechuar",
  "term": "davar mechu'ar",
  "variants": [],
  "he": "דבר מכוער",
  "def": "An unseemly thing.",
  "hebrewOnly": true
 },
 {
  "id": "he-korban-tamid",
  "term": "korban tamid",
  "variants": [],
  "he": "קרבן תמיד",
  "def": "The daily communal offering.",
  "hebrewOnly": true
 },
 {
  "id": "he-tarti-dsasri",
  "term": "tarti d'sasri",
  "variants": [],
  "he": "תרתי דסתרי",
  "def": "Two things that contradict each other.",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakah",
  "term": "hadlakah",
  "variants": [],
  "he": "הדלקה",
  "def": "Lighting.",
  "hebrewOnly": true
 },
 {
  "id": "he-metaltel",
  "term": "metaltel",
  "variants": [],
  "he": "מטלטל",
  "def": "Moving (an object).",
  "hebrewOnly": true
 },
 {
  "id": "he-sufganiyos",
  "term": "sufganiyos",
  "variants": [],
  "he": "סופגניות",
  "def": "Doughnuts.",
  "hebrewOnly": true
 },
 {
  "id": "he-maariv",
  "term": "Maariv",
  "variants": [],
  "he": "מעריב",
  "def": "The evening prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kupah",
  "term": "kupah",
  "variants": [],
  "he": "קופה",
  "def": "A charity fund.",
  "hebrewOnly": true
 },
 {
  "id": "he-geneivas-daas",
  "term": "geneivas da'as",
  "variants": [],
  "he": "גניבת דעת",
  "def": "Deceiving someone.",
  "hebrewOnly": true
 },
 {
  "id": "he-adif",
  "term": "adif",
  "variants": [],
  "he": "עדיף",
  "def": "Better; preferable.",
  "hebrewOnly": true
 },
 {
  "id": "he-gehinnom",
  "term": "Gehinnom",
  "variants": [],
  "he": "גהינום",
  "def": "Gehinnom, where souls are purified after death.",
  "hebrewOnly": true
 },
 {
  "id": "he-ramaim",
  "term": "ramaim",
  "variants": [],
  "he": "רמאים",
  "def": "Swindlers.",
  "hebrewOnly": true
 },
 {
  "id": "he-taanah",
  "term": "ta'anah",
  "variants": [],
  "he": "טענה",
  "def": "A claim; an argument.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezuyaf",
  "term": "mezuyaf",
  "variants": [],
  "he": "מזוייף",
  "def": "Forged.",
  "hebrewOnly": true
 },
 {
  "id": "he-michtavim",
  "term": "michtavim",
  "variants": [],
  "he": "מכתבים",
  "def": "Letters.",
  "hebrewOnly": true
 },
 {
  "id": "he-aleinu",
  "term": "Aleinu",
  "variants": [],
  "he": "עלינו",
  "def": "The prayer \"Aleinu L'shabei'ach,\" said at the end of each tefillah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hamelech-hakadosh",
  "term": "HaMelech HaKadosh",
  "variants": [],
  "he": "המלך הקדוש",
  "def": "\"The holy King\" — the ending of the third bracha of Shemoneh Esrei during the Ten Days of Repentance.",
  "hebrewOnly": true
 },
 {
  "id": "he-hakel-hakadosh",
  "term": "HaKel HaKadosh",
  "variants": [],
  "he": "הקל הקדוש",
  "def": "\"The holy God\" — the usual ending of the third bracha of Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayav",
  "term": "chayav",
  "variants": [],
  "he": "חייב",
  "def": "Obligated; liable.",
  "hebrewOnly": true
 },
 {
  "id": "he-eiruvin",
  "term": "eiruvin",
  "variants": [],
  "he": "עירובין",
  "def": "Eruvs; also the tractate of the Talmud dealing with them.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmid-chacham-2",
  "term": "talmid chacham",
  "variants": [],
  "he": "ת\"ח",
  "def": "A Torah scholar.",
  "hebrewOnly": true
 },
 {
  "id": "he-baki",
  "term": "baki",
  "variants": [],
  "he": "בקי",
  "def": "Well-versed; expert.",
  "hebrewOnly": true
 },
 {
  "id": "he-mafrish",
  "term": "mafrish",
  "variants": [],
  "he": "מפריש",
  "def": "Separates (e.g., challah or terumah).",
  "hebrewOnly": true
 },
 {
  "id": "he-amos",
  "term": "amos",
  "variants": [],
  "he": "אמות",
  "def": "Cubits (plural of amah).",
  "hebrewOnly": true
 },
 {
  "id": "he-tzorech",
  "term": "tzorech",
  "variants": [],
  "he": "צורך",
  "def": "Need; purpose.",
  "hebrewOnly": true
 },
 {
  "id": "he-chet",
  "term": "chet",
  "variants": [],
  "he": "חטא",
  "def": "Sin.",
  "hebrewOnly": true
 },
 {
  "id": "he-chazarah",
  "term": "chazarah",
  "variants": [],
  "he": "חזרה",
  "def": "Repetition; review; going back.",
  "hebrewOnly": true
 },
 {
  "id": "he-gadlus-haborei",
  "term": "gadlus haBorei",
  "variants": [],
  "he": "גדלות הבורא",
  "def": "The greatness of the Creator.",
  "hebrewOnly": true
 },
 {
  "id": "he-malchus",
  "term": "malchus",
  "variants": [],
  "he": "מלכות",
  "def": "Kingship; sovereignty.",
  "hebrewOnly": true
 },
 {
  "id": "he-beriah",
  "term": "beriah",
  "variants": [],
  "he": "בריאה",
  "def": "Creation.",
  "hebrewOnly": true
 },
 {
  "id": "he-gasus",
  "term": "gasus",
  "variants": [],
  "he": "גסות",
  "def": "Coarseness; crudeness.",
  "hebrewOnly": true
 },
 {
  "id": "he-baruch",
  "term": "baruch",
  "variants": [],
  "he": "ברוך",
  "def": "Blessed.",
  "hebrewOnly": true
 },
 {
  "id": "he-lashon",
  "term": "lashon",
  "variants": [],
  "he": "לשון",
  "def": "Language; wording.",
  "hebrewOnly": true
 },
 {
  "id": "he-chachmei-umos-haolam",
  "term": "chachmei umos ha'olam",
  "variants": [],
  "he": "חכמי אומות העולם",
  "def": "The wise men of the nations of the world.",
  "hebrewOnly": true
 },
 {
  "id": "he-mefaresh",
  "term": "mefaresh",
  "variants": [],
  "he": "מפרש",
  "def": "A commentator; explains.",
  "hebrewOnly": true
 },
 {
  "id": "he-toras-hanistar",
  "term": "Toras hanistar",
  "variants": [],
  "he": "תורת הנסתר",
  "def": "The hidden (mystical) part of the Torah, Kabbalah.",
  "hebrewOnly": true
 },
 {
  "id": "he-bochen",
  "term": "bochen",
  "variants": [],
  "he": "בוחן",
  "def": "Examiner; tests.",
  "hebrewOnly": true
 },
 {
  "id": "he-mufla",
  "term": "mufla",
  "variants": [],
  "he": "מופלג",
  "def": "Outstanding; exceptional.",
  "hebrewOnly": true
 },
 {
  "id": "he-yadua",
  "term": "yadua",
  "variants": [],
  "he": "ידוע",
  "def": "Known; well known.",
  "hebrewOnly": true
 },
 {
  "id": "he-yedias-hatorah",
  "term": "yedias haTorah",
  "variants": [],
  "he": "ידיעת התורה",
  "def": "Knowledge of Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-roshei-yeshiva",
  "term": "roshei yeshiva",
  "variants": [],
  "he": "ראשי ישיבה",
  "def": "Heads of yeshivos.",
  "hebrewOnly": true
 },
 {
  "id": "he-bein-hazmanim",
  "term": "bein hazmanim",
  "variants": [],
  "he": "בין הזמנים",
  "def": "Yeshiva vacation between semesters.",
  "hebrewOnly": true
 },
 {
  "id": "he-pogeia",
  "term": "pogei'a",
  "variants": [],
  "he": "פוגע",
  "def": "Harms; encounters.",
  "hebrewOnly": true
 },
 {
  "id": "he-eretz-canaan",
  "term": "Eretz Canaan",
  "variants": [],
  "he": "ארץ כנען",
  "def": "The Land of Canaan.",
  "hebrewOnly": true
 },
 {
  "id": "he-vayeilech-lmasaav",
  "term": "vayeilech l'masa'av",
  "variants": [],
  "he": "וילך למסעיו",
  "def": "\"And he went on his journeys\" (Bereishis 13:3).",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-hasimcha",
  "term": "ba'al hasimcha",
  "variants": [],
  "he": "בעל השמחה",
  "def": "The person celebrating the happy occasion.",
  "hebrewOnly": true
 },
 {
  "id": "he-geneivah",
  "term": "geneivah",
  "variants": [],
  "he": "גניבה",
  "def": "Theft.",
  "hebrewOnly": true
 },
 {
  "id": "he-mocheh",
  "term": "mocheh",
  "variants": [],
  "he": "מוחה",
  "def": "Protests; objects.",
  "hebrewOnly": true
 },
 {
  "id": "he-yashar",
  "term": "yashar",
  "variants": [],
  "he": "ישר",
  "def": "Straight; honest.",
  "hebrewOnly": true
 },
 {
  "id": "he-emes",
  "term": "emes",
  "variants": [],
  "he": "אמת",
  "def": "Truth.",
  "hebrewOnly": true
 },
 {
  "id": "he-nisyonos",
  "term": "nisyonos",
  "variants": [],
  "he": "נסיונות",
  "def": "Tests; trials.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechabrei-sefarim",
  "term": "mechabrei sefarim",
  "variants": [],
  "he": "מחברי ספרים",
  "def": "Authors of sefarim.",
  "hebrewOnly": true
 },
 {
  "id": "he-hishtadlus",
  "term": "hishtadlus",
  "variants": [],
  "he": "השתדלות",
  "def": "One's own effort.",
  "hebrewOnly": true
 },
 {
  "id": "he-siyata-dshmaya",
  "term": "siyata d'Shmaya",
  "variants": [],
  "he": "סייעתא דשמיא",
  "def": "Help from Heaven.",
  "hebrewOnly": true
 },
 {
  "id": "he-korban-haedah",
  "term": "Korban HaEdah",
  "variants": [],
  "he": "קרבן העדה",
  "def": "A classic commentary on the Talmud Yerushalmi.",
  "hebrewOnly": true
 },
 {
  "id": "he-mevuar",
  "term": "mevu'ar",
  "variants": [],
  "he": "מבואר",
  "def": "Explained; clearly stated.",
  "hebrewOnly": true
 },
 {
  "id": "he-gorem",
  "term": "gorem",
  "variants": [],
  "he": "גורם",
  "def": "Causes.",
  "hebrewOnly": true
 },
 {
  "id": "he-hashpaos",
  "term": "hashpa'os",
  "variants": [],
  "he": "השפעות",
  "def": "Influences.",
  "hebrewOnly": true
 },
 {
  "id": "he-umos-haolam",
  "term": "umos ha'olam",
  "variants": [],
  "he": "אומות העולם",
  "def": "The nations of the world.",
  "hebrewOnly": true
 },
 {
  "id": "he-chitzonim",
  "term": "chitzonim",
  "variants": [],
  "he": "חיצונים",
  "def": "Outside (unholy) forces.",
  "hebrewOnly": true
 },
 {
  "id": "he-somech",
  "term": "somech",
  "variants": [],
  "he": "סומך",
  "def": "Relies.",
  "hebrewOnly": true
 },
 {
  "id": "he-bshogeg",
  "term": "b'shogeg",
  "variants": [],
  "he": "בשוגג",
  "def": "Unintentionally.",
  "hebrewOnly": true
 },
 {
  "id": "he-chasam-sofer-2",
  "term": "Chasam Sofer",
  "variants": [],
  "he": "חת\"ס",
  "def": "Rabbi Moshe Sofer of Pressburg (1762–1839), and his responsa.",
  "hebrewOnly": true
 },
 {
  "id": "he-eiruvei-chatzeiros",
  "term": "eiruvei chatzeiros",
  "variants": [],
  "he": "עירובי חצרות",
  "def": "An eruv that joins courtyards and homes so one may carry on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-melechet-shabbos",
  "term": "melechet Shabbos",
  "variants": [],
  "he": "מלאכת שבת",
  "def": "Labor forbidden on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekadesh-hashabbos",
  "term": "mekadesh haShabbos",
  "variants": [],
  "he": "מקדש השבת",
  "def": "One who sanctifies the Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-hafrashas-challah",
  "term": "hafrashas challah",
  "variants": [],
  "he": "הפרשת חלה",
  "def": "Separating challah from dough.",
  "hebrewOnly": true
 },
 {
  "id": "he-chameishes-minei-dagan",
  "term": "chameishes minei dagan",
  "variants": [],
  "he": "חמשת מיני דגן",
  "def": "The five grains: wheat, barley, spelt, rye and oats.",
  "hebrewOnly": true
 },
 {
  "id": "he-shiur-challah",
  "term": "shiur challah",
  "variants": [],
  "he": "שיעור חלה",
  "def": "The minimum amount of dough that requires separating challah.",
  "hebrewOnly": true
 },
 {
  "id": "he-asiris-haeifah",
  "term": "asiris ha'eifah",
  "variants": [],
  "he": "עשירית האיפה",
  "def": "A tenth of an eifah — the measure of dough that requires challah.",
  "hebrewOnly": true
 },
 {
  "id": "he-eshel-avraham",
  "term": "Eshel Avraham",
  "variants": [],
  "he": "אשל אברהם",
  "def": "A commentary on Shulchan Aruch Orach Chaim.",
  "hebrewOnly": true
 },
 {
  "id": "he-lachmaniyah",
  "term": "lachmaniyah",
  "variants": [],
  "he": "לחמניה",
  "def": "A roll.",
  "hebrewOnly": true
 },
 {
  "id": "he-yeshuah",
  "term": "yeshuah",
  "variants": [],
  "he": "ישועה",
  "def": "Salvation; deliverance.",
  "hebrewOnly": true
 },
 {
  "id": "he-tashmishei-kedushah",
  "term": "tashmishei kedushah",
  "variants": [],
  "he": "תשמישי קדושה",
  "def": "Items that serve something holy, such as tefillin straps or a mezuzah case.",
  "hebrewOnly": true
 },
 {
  "id": "he-tashmish-kedushah",
  "term": "tashmish kedushah",
  "variants": [],
  "he": "תשמיש קדושה",
  "def": "An item that serves something holy.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheimos",
  "term": "sheimos",
  "variants": [],
  "he": "שמות",
  "def": "Holy writings that must be buried, not thrown away.",
  "hebrewOnly": true
 },
 {
  "id": "he-genizah",
  "term": "genizah",
  "variants": [],
  "he": "גניזה",
  "def": "Burial or storage of worn-out holy writings.",
  "hebrewOnly": true
 },
 {
  "id": "he-bderech-bizayon",
  "term": "b'derech bizayon",
  "variants": [],
  "he": "בדרך בזיון",
  "def": "In a disrespectful way.",
  "hebrewOnly": true
 },
 {
  "id": "he-rashash",
  "term": "Rashash",
  "variants": [],
  "he": "רש\"ש",
  "def": "Rabbi Shmuel Strashun, author of notes on the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayav-bmezuzah",
  "term": "chayav b'mezuzah",
  "variants": [],
  "he": "חייב במזוזה",
  "def": "Requires a mezuzah.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzarich-iyun",
  "term": "tzarich iyun",
  "variants": [],
  "he": "צ\"ע",
  "def": "Needs further study.",
  "hebrewOnly": true
 },
 {
  "id": "he-peirush",
  "term": "peirush",
  "variants": [],
  "he": "פירוש",
  "def": "Explanation; commentary.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-mezuzah",
  "term": "Hilchos Mezuzah",
  "variants": [],
  "he": "הלכות מזוזה",
  "def": "The laws of mezuzah.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbi-akiva-eiger",
  "term": "Rabbi Akiva Eiger",
  "variants": [],
  "he": "רע\"א",
  "def": "Rabbi Akiva Eiger (1761–1837), a leading halachic authority.",
  "hebrewOnly": true
 },
 {
  "id": "he-nefilas-apayim",
  "term": "nefilas apayim",
  "variants": [],
  "he": "נפילת אפים",
  "def": "Tachanun said while leaning one's head on the arm.",
  "hebrewOnly": true
 },
 {
  "id": "he-malchiyos",
  "term": "malchiyos",
  "variants": [],
  "he": "מלכיות",
  "def": "The Rosh Hashanah Mussaf section about Hashem's kingship.",
  "hebrewOnly": true
 },
 {
  "id": "he-yarden",
  "term": "Yarden",
  "variants": [],
  "he": "ירדן",
  "def": "The Jordan River.",
  "hebrewOnly": true
 },
 {
  "id": "he-yericho",
  "term": "Yericho",
  "variants": [],
  "he": "יריחו",
  "def": "Jericho.",
  "hebrewOnly": true
 },
 {
  "id": "he-bin-nun",
  "term": "bin Nun",
  "variants": [],
  "he": "בן נון",
  "def": "Son of Nun (Yehoshua).",
  "hebrewOnly": true
 },
 {
  "id": "he-anshei-knesses-hagedolah",
  "term": "Anshei Knesses HaGedolah",
  "variants": [],
  "he": "אנשי כנסת הגדולה",
  "def": "The Men of the Great Assembly, the sages at the start of the Second Temple era.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-hadin",
  "term": "Yom HaDin",
  "variants": [],
  "he": "יום הדין",
  "def": "The Day of Judgment, Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-takanas-chachamim",
  "term": "takanas chachamim",
  "variants": [],
  "he": "תקנת חכמים",
  "def": "A rabbinic enactment.",
  "hebrewOnly": true
 },
 {
  "id": "he-yotzei-bdieved",
  "term": "yotzei b'dieved",
  "variants": [],
  "he": "יוצא בדיעבד",
  "def": "Fulfills the obligation after the fact.",
  "hebrewOnly": true
 },
 {
  "id": "he-ishah-meuberes",
  "term": "ishah me'uberes",
  "variants": [],
  "he": "אשה מעוברת",
  "def": "A pregnant woman.",
  "hebrewOnly": true
 },
 {
  "id": "he-kevurah",
  "term": "kevurah",
  "variants": [],
  "he": "קבורה",
  "def": "Burial.",
  "hebrewOnly": true
 },
 {
  "id": "he-sereifah",
  "term": "sereifah",
  "variants": [],
  "he": "שריפה",
  "def": "Burning.",
  "hebrewOnly": true
 },
 {
  "id": "he-shefa",
  "term": "shefa",
  "variants": [],
  "he": "שפע",
  "def": "Abundance; blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-adam-harishon",
  "term": "Adam HaRishon",
  "variants": [],
  "he": "אדם הראשון",
  "def": "Adam, the first man.",
  "hebrewOnly": true
 },
 {
  "id": "he-noach",
  "term": "Noach",
  "variants": [],
  "he": "נח",
  "def": "Noah.",
  "hebrewOnly": true
 },
 {
  "id": "he-avos",
  "term": "Avos",
  "variants": [],
  "he": "אבות",
  "def": "The Patriarchs; fathers.",
  "hebrewOnly": true
 },
 {
  "id": "he-zehirus",
  "term": "zehirus",
  "variants": [],
  "he": "זהירות",
  "def": "Care; caution.",
  "hebrewOnly": true
 },
 {
  "id": "he-sfek-sfeika-2",
  "term": "sfek sfeika",
  "variants": [],
  "he": "ספק ספיקה",
  "def": "A double doubt, which allows leniency.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-tov-sheni",
  "term": "Yom Tov sheni",
  "variants": [],
  "he": "יום טוב שני",
  "def": "The second day of Yom Tov kept outside Eretz Yisrael.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-tov-sheni-2",
  "term": "Yom Tov sheni",
  "variants": [],
  "he": "יו\"ט שני",
  "def": "The second day of Yom Tov kept outside Eretz Yisrael.",
  "hebrewOnly": true
 },
 {
  "id": "he-mimah-nafshach",
  "term": "mimah nafshach",
  "variants": [],
  "he": "ממה נפשך",
  "def": "Whichever way you look at it.",
  "hebrewOnly": true
 },
 {
  "id": "he-din",
  "term": "din",
  "variants": [],
  "he": "דין",
  "def": "Law; judgment.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedushah-achas",
  "term": "kedushah achas",
  "variants": [],
  "he": "קדושה אחת",
  "def": "One single holiness.",
  "hebrewOnly": true
 },
 {
  "id": "he-mehudar-meod",
  "term": "mehudar me'od",
  "variants": [],
  "he": "מהודר מאד",
  "def": "Very beautiful; of very high quality.",
  "hebrewOnly": true
 },
 {
  "id": "he-shnas-shemittah",
  "term": "shnas shemittah",
  "variants": [],
  "he": "שנת שמיטה",
  "def": "The Sabbatical year.",
  "hebrewOnly": true
 },
 {
  "id": "he-esrog-hayavesh-pasul",
  "term": "esrog hayavesh pasul",
  "variants": [],
  "he": "אתרוג היבש פסול",
  "def": "A dried-out esrog is invalid.",
  "hebrewOnly": true
 },
 {
  "id": "he-bedikah",
  "term": "bedikah",
  "variants": [],
  "he": "בדיקה",
  "def": "Checking; inspection.",
  "hebrewOnly": true
 },
 {
  "id": "he-lachus",
  "term": "lachus",
  "variants": [],
  "he": "לחות",
  "def": "Moisture.",
  "hebrewOnly": true
 },
 {
  "id": "he-yavesh",
  "term": "yavesh",
  "variants": [],
  "he": "יבש",
  "def": "Dry.",
  "hebrewOnly": true
 },
 {
  "id": "he-atush-vrikavon",
  "term": "atush v'rikavon",
  "variants": [],
  "he": "עטוש וריקבון",
  "def": "Moldy and rotten.",
  "hebrewOnly": true
 },
 {
  "id": "he-naanuim",
  "term": "na'anu'im",
  "variants": [],
  "he": "נענועים",
  "def": "The waving of the lulav and esrog.",
  "hebrewOnly": true
 },
 {
  "id": "he-arba-minim",
  "term": "arba minim",
  "variants": [],
  "he": "ארבע מינים",
  "def": "The Four Species taken on Sukkos.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesul-chaser",
  "term": "pesul chaser",
  "variants": [],
  "he": "פסול חסר",
  "def": "Invalid because something is missing.",
  "hebrewOnly": true
 },
 {
  "id": "he-cholim",
  "term": "cholim",
  "variants": [],
  "he": "חולים",
  "def": "Sick people.",
  "hebrewOnly": true
 },
 {
  "id": "he-zekeinim",
  "term": "zekeinim",
  "variants": [],
  "he": "זקנים",
  "def": "Elderly people.",
  "hebrewOnly": true
 },
 {
  "id": "he-ikar-seudah",
  "term": "ikar se'udah",
  "variants": [],
  "he": "עיקר סעודה",
  "def": "The main part of a meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-bishul-yisrael",
  "term": "bishul Yisrael",
  "variants": [],
  "he": "בישול ישראל",
  "def": "Food cooked by a Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-kmaachal-ben-derusai",
  "term": "k'ma'achal ben Derusai",
  "variants": [],
  "he": "כמאכל בן דרותאי",
  "def": "Partly cooked — one-third (or half) cooked, as Ben Derusai ate his food.",
  "hebrewOnly": true
 },
 {
  "id": "he-oseh-maaseh-vereishis",
  "term": "oseh ma'aseh vereishis",
  "variants": [],
  "he": "עושה מעשה בראשית",
  "def": "\"Who makes the works of Creation\" — a bracha said on natural wonders.",
  "hebrewOnly": true
 },
 {
  "id": "he-gevuros-hashem",
  "term": "gevuros Hashem",
  "variants": [],
  "he": "גבורות השם",
  "def": "The mighty acts of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-shacharis",
  "term": "tefillas Shacharis",
  "variants": [],
  "he": "תפילת שחרית",
  "def": "The morning prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-kabbalas-ol-malchus-shamayim",
  "term": "kabbalas ol malchus Shamayim",
  "variants": [],
  "he": "קבלת עול מלכות שמים",
  "def": "Accepting the yoke of Heaven's kingship.",
  "hebrewOnly": true
 },
 {
  "id": "he-chatichah-hareuyah-lhiskabed",
  "term": "chatichah hare'uyah l'hiskabed",
  "variants": [],
  "he": "חתיכה הראוייה להתכבד",
  "def": "A piece fit to serve to guests, which is never nullified.",
  "hebrewOnly": true
 },
 {
  "id": "he-davar-shebeminyan",
  "term": "davar shebeminyan",
  "variants": [],
  "he": "דבר שבמנין",
  "def": "An item sold by the unit, which is never nullified.",
  "hebrewOnly": true
 },
 {
  "id": "he-davar-chashuv",
  "term": "davar chashuv",
  "variants": [],
  "he": "דבר חשוב",
  "def": "An important item, which is never nullified.",
  "hebrewOnly": true
 },
 {
  "id": "he-beriyah",
  "term": "beriyah",
  "variants": [],
  "he": "בריה",
  "def": "A complete creature, which is never nullified.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-chai",
  "term": "ba'al chai",
  "variants": [],
  "he": "בעל חי",
  "def": "A living creature.",
  "hebrewOnly": true
 },
 {
  "id": "he-goral",
  "term": "goral",
  "variants": [],
  "he": "גורל",
  "def": "A lottery; lot.",
  "hebrewOnly": true
 },
 {
  "id": "he-aseres-yemei-teshuvah",
  "term": "Aseres Yemei Teshuvah",
  "variants": [],
  "he": "עשרת ימי תשובה",
  "def": "The Ten Days of Repentance, from Rosh Hashanah to Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-toch-kdei-dibur",
  "term": "toch k'dei dibur",
  "variants": [],
  "he": "תוך כדי דיבור",
  "def": "Within the time it takes to say a short greeting.",
  "hebrewOnly": true
 },
 {
  "id": "he-zachreinu-lchaim",
  "term": "Zachreinu l'chaim",
  "variants": [],
  "he": "זכרנו לחיים",
  "def": "\"Remember us for life\" — added in Shemoneh Esrei during the Ten Days of Repentance.",
  "hebrewOnly": true
 },
 {
  "id": "he-mi-chamocha",
  "term": "Mi chamocha",
  "variants": [],
  "he": "מי כמוך",
  "def": "\"Who is like You\" — added in Shemoneh Esrei during the Ten Days of Repentance.",
  "hebrewOnly": true
 },
 {
  "id": "he-uvchein-ten-pachdecha",
  "term": "U'vchein ten pachdecha",
  "variants": [],
  "he": "ובכן פחדך",
  "def": "\"And so, put Your fear\" — added in Shemoneh Esrei on Rosh Hashanah and Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-yaaleh-vyavo",
  "term": "Ya'aleh v'yavo",
  "variants": [],
  "he": "יעלה ויבוא",
  "def": "The prayer added on Rosh Chodesh and Yom Tov.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-chol",
  "term": "tefillas chol",
  "variants": [],
  "he": "תפילת חול",
  "def": "A weekday prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-chozer-lrosh",
  "term": "chozer l'rosh",
  "variants": [],
  "he": "חוזר לראש",
  "def": "Goes back to the beginning.",
  "hebrewOnly": true
 },
 {
  "id": "he-pizmonim",
  "term": "pizmonim",
  "variants": [],
  "he": "פזמונים",
  "def": "Liturgical poems.",
  "hebrewOnly": true
 },
 {
  "id": "he-soferim",
  "term": "soferim",
  "variants": [],
  "he": "סופרים",
  "def": "Scribes; the early sages.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzaar-baalei-chaim",
  "term": "tza'ar ba'alei chaim",
  "variants": [],
  "he": "צער בעלי חיים",
  "def": "Causing pain to animals.",
  "hebrewOnly": true
 },
 {
  "id": "he-asmachta",
  "term": "asmachta",
  "variants": [],
  "he": "אסמכתא",
  "def": "A hint in a pasuk for a rabbinic law.",
  "hebrewOnly": true
 },
 {
  "id": "he-rivkah",
  "term": "Rivkah",
  "variants": [],
  "he": "רבקה",
  "def": "Rebecca.",
  "hebrewOnly": true
 },
 {
  "id": "he-kisei-hakavod",
  "term": "Kisei HaKavod",
  "variants": [],
  "he": "כסא הכבוד",
  "def": "The Throne of Glory.",
  "hebrewOnly": true
 },
 {
  "id": "he-zefek",
  "term": "zefek",
  "variants": [],
  "he": "זפק",
  "def": "A bird's crop.",
  "hebrewOnly": true
 },
 {
  "id": "he-refuos",
  "term": "refuos",
  "variants": [],
  "he": "רפואות",
  "def": "Cures; remedies.",
  "hebrewOnly": true
 },
 {
  "id": "he-refuah",
  "term": "refuah",
  "variants": [],
  "he": "רפואה",
  "def": "A cure; healing.",
  "hebrewOnly": true
 },
 {
  "id": "he-ayil",
  "term": "ayil",
  "variants": [],
  "he": "איל",
  "def": "A ram.",
  "hebrewOnly": true
 },
 {
  "id": "he-achizas-einayim",
  "term": "achizas einayim",
  "variants": [],
  "he": "אחיזת עינים",
  "def": "Sleight of hand; an optical illusion (\"grasping of the eyes\").",
  "hebrewOnly": true
 },
 {
  "id": "he-machalah",
  "term": "machalah",
  "variants": [],
  "he": "מחלה",
  "def": "An illness.",
  "hebrewOnly": true
 },
 {
  "id": "he-kafuf",
  "term": "kafuf",
  "variants": [],
  "he": "כפוף",
  "def": "Bent; curved.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheeilas-shalom",
  "term": "she'eilas shalom",
  "variants": [],
  "he": "שאלת שלום",
  "def": "Greeting someone (asking after his welfare).",
  "hebrewOnly": true
 },
 {
  "id": "he-bein-hametzarim",
  "term": "Bein HaMetzarim",
  "variants": [],
  "he": "בין המצרים",
  "def": "\"Between the straits\" — the Three Weeks from 17 Tammuz to Tisha B'Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillin-shel-yad",
  "term": "tefillin shel yad",
  "variants": [],
  "he": "תפילין של יד",
  "def": "The arm tefillin.",
  "hebrewOnly": true
 },
 {
  "id": "he-shel-yad",
  "term": "shel yad",
  "variants": [],
  "he": "של יד",
  "def": "The arm tefillin.",
  "hebrewOnly": true
 },
 {
  "id": "he-shivas-yemei-mishteh",
  "term": "shivas yemei mishteh",
  "variants": [],
  "he": "שבעת ימי משתה",
  "def": "The seven days of festivity following a wedding.",
  "hebrewOnly": true
 },
 {
  "id": "he-chosson-domeh-lmelech",
  "term": "chosson domeh l'melech",
  "variants": [],
  "he": "חתן דומה למלך",
  "def": "\"A groom is likened to a king.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-gemaros",
  "term": "Gemaros",
  "variants": [],
  "he": "גמרות",
  "def": "Passages of the Gemara.",
  "hebrewOnly": true
 },
 {
  "id": "he-shas",
  "term": "Shas",
  "variants": [],
  "he": "ש\"ס",
  "def": "The Talmud (the six orders of the Mishnah).",
  "hebrewOnly": true
 },
 {
  "id": "he-cherem-hakadmonim",
  "term": "cherem hakadmonim",
  "variants": [],
  "he": "חרם הקדמונים",
  "def": "The ban instituted by the early authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-shenishtanu-hatevaim",
  "term": "shenishtanu hateva'im",
  "variants": [],
  "he": "שנשתנו הטבעים",
  "def": "That nature has changed.",
  "hebrewOnly": true
 },
 {
  "id": "he-mistapek",
  "term": "mistapek",
  "variants": [],
  "he": "מסתפק",
  "def": "Uncertain; in doubt.",
  "hebrewOnly": true
 },
 {
  "id": "he-shema-lo-soil",
  "term": "shema lo so'il",
  "variants": [],
  "he": "שמא לא תועיל",
  "def": "Perhaps it will not help.",
  "hebrewOnly": true
 },
 {
  "id": "he-rebbi",
  "term": "Rebbi",
  "variants": [],
  "he": "רבי",
  "def": "Rabbi Yehudah HaNasi, compiler of the Mishnah; also, a rebbe.",
  "hebrewOnly": true
 },
 {
  "id": "he-chash-brosho-yaasok-batorah",
  "term": "chash b'rosho ya'asok baTorah",
  "variants": [],
  "he": "חש בראשו יעסוק בתורה",
  "def": "\"If one has a headache, let him engage in Torah study.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-chutzpah-2",
  "term": "chutzpah",
  "variants": [],
  "he": "חוצפה",
  "def": "Brazenness; audacity.",
  "hebrewOnly": true
 },
 {
  "id": "he-bein-adam-lchaveiro",
  "term": "bein adam l'chaveiro",
  "variants": [],
  "he": "בין אדם לחברו",
  "def": "Between man and his fellow man.",
  "hebrewOnly": true
 },
 {
  "id": "he-bein-bgufo-o-bmamono",
  "term": "bein b'gufo o b'mamono",
  "variants": [],
  "he": "בין בגופו או בממונו",
  "def": "Whether physically or monetarily.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechilah",
  "term": "mechilah",
  "variants": [],
  "he": "מחילה",
  "def": "Forgiveness.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemiras-halashon",
  "term": "Shemiras HaLashon",
  "variants": [],
  "he": "שמירת הלשון",
  "def": "Guarding one's speech; also the title of a work by the Chofetz Chaim.",
  "hebrewOnly": true
 },
 {
  "id": "he-mishnayos-rosh-hashanah",
  "term": "Mishnayos Rosh Hashanah",
  "variants": [],
  "he": "משניות ראש השנה",
  "def": "The Mishnah tractate Rosh Hashanah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kasher-lmitzvah",
  "term": "kasher l'mitzvah",
  "variants": [],
  "he": "כשר למצוה",
  "def": "Valid for performing the mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-akeidah",
  "term": "Akeidah",
  "variants": [],
  "he": "עקדה",
  "def": "The Binding of Yitzchak.",
  "hebrewOnly": true
 },
 {
  "id": "he-yitzchak",
  "term": "Yitzchak",
  "variants": [],
  "he": "יצחק",
  "def": "Isaac, the second of the Avos.",
  "hebrewOnly": true
 },
 {
  "id": "he-shefoferes",
  "term": "shefoferes",
  "variants": [],
  "he": "שפופרת",
  "def": "A tube; a hollow pipe.",
  "hebrewOnly": true
 },
 {
  "id": "he-tekias-shofar",
  "term": "tekias shofar",
  "variants": [],
  "he": "תקיעת שופר",
  "def": "Blowing the shofar.",
  "hebrewOnly": true
 },
 {
  "id": "he-keren",
  "term": "keren",
  "variants": [],
  "he": "קרן",
  "def": "A horn.",
  "hebrewOnly": true
 },
 {
  "id": "he-egel-hazahav",
  "term": "Egel HaZahav",
  "variants": [],
  "he": "עגל הזהב",
  "def": "The Golden Calf.",
  "hebrewOnly": true
 },
 {
  "id": "he-z-l",
  "term": "z\"l",
  "variants": [],
  "he": "ז\"ל",
  "def": "\"Of blessed memory.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzos-hayom",
  "term": "chatzos hayom",
  "variants": [],
  "he": "חצות היום",
  "def": "Midday (halachic noon).",
  "hebrewOnly": true
 },
 {
  "id": "he-gimmel-tefachim",
  "term": "gimmel tefachim",
  "variants": [],
  "he": "ג' טפחים",
  "def": "Three handbreadths.",
  "hebrewOnly": true
 },
 {
  "id": "he-btznius",
  "term": "b'tznius",
  "variants": [],
  "he": "בצנעה",
  "def": "Privately; discreetly.",
  "hebrewOnly": true
 },
 {
  "id": "he-pirkei-avos",
  "term": "Pirkei Avos",
  "variants": [],
  "he": "פרקי אבות",
  "def": "Ethics of the Fathers, the Mishnah tractate of moral teachings.",
  "hebrewOnly": true
 },
 {
  "id": "he-ahavas-yisroel",
  "term": "ahavas Yisroel",
  "variants": [],
  "he": "אהבת ישראל",
  "def": "Love for one's fellow Jew.",
  "hebrewOnly": true
 },
 {
  "id": "he-ahavas-chinam",
  "term": "ahavas chinam",
  "variants": [],
  "he": "אהבת חינם",
  "def": "Unwarranted (baseless) love.",
  "hebrewOnly": true
 },
 {
  "id": "he-tavshil-shel-basar",
  "term": "tavshil shel basar",
  "variants": [],
  "he": "תבשיל של בשר",
  "def": "A cooked meat dish.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedeirah-shel-basar",
  "term": "kedeirah shel basar",
  "variants": [],
  "he": "קדירה של בשר",
  "def": "A meat pot.",
  "hebrewOnly": true
 },
 {
  "id": "he-taam-habasar",
  "term": "ta'am habasar",
  "variants": [],
  "he": "טעם הבשר",
  "def": "The taste of meat.",
  "hebrewOnly": true
 },
 {
  "id": "he-devar-mitzvah",
  "term": "devar mitzvah",
  "variants": [],
  "he": "דבר מצוה",
  "def": "A matter connected to a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-techum-shabbos",
  "term": "techum Shabbos",
  "variants": [],
  "he": "תחום שבת",
  "def": "The Shabbos boundary beyond which one may not walk.",
  "hebrewOnly": true
 },
 {
  "id": "he-binyan-shel-simchah",
  "term": "binyan shel simchah",
  "variants": [],
  "he": "בנין של שמחה",
  "def": "Construction done for pleasure (rather than need).",
  "hebrewOnly": true
 },
 {
  "id": "he-netiah-shel-simchah",
  "term": "neti'ah shel simchah",
  "variants": [],
  "he": "נטיעה של שמחה",
  "def": "Planting done for pleasure.",
  "hebrewOnly": true
 },
 {
  "id": "he-bkablanus",
  "term": "b'kablanus",
  "variants": [],
  "he": "בקבלנות",
  "def": "As a contracted job (paid for the whole job).",
  "hebrewOnly": true
 },
 {
  "id": "he-kinos",
  "term": "Kinos",
  "variants": [],
  "he": "קינות",
  "def": "The elegies recited on Tisha B'Av.",
  "hebrewOnly": true
 },
 {
  "id": "he-heterim",
  "term": "heterim",
  "variants": [],
  "he": "היתרים",
  "def": "Halachic dispensations; leniencies.",
  "hebrewOnly": true
 },
 {
  "id": "he-mazgan",
  "term": "mazgan",
  "variants": [],
  "he": "מזגן",
  "def": "An air conditioner.",
  "hebrewOnly": true
 },
 {
  "id": "he-glidah",
  "term": "glidah",
  "variants": [],
  "he": "גלידה",
  "def": "Ice cream.",
  "hebrewOnly": true
 },
 {
  "id": "he-shiluach-hakan",
  "term": "shilu'ach hakan",
  "variants": [],
  "he": "שילוח הקן",
  "def": "The mitzvah of sending away the mother bird before taking the young.",
  "hebrewOnly": true
 },
 {
  "id": "he-midrashim",
  "term": "Midrashim",
  "variants": [],
  "he": "מדרשים",
  "def": "Works of Midrash.",
  "hebrewOnly": true
 },
 {
  "id": "he-raavad",
  "term": "Ra'avad",
  "variants": [],
  "he": "ראב\"ד",
  "def": "Rabbi Avraham ben David, early Rishon.",
  "hebrewOnly": true
 },
 {
  "id": "he-yad-keheh",
  "term": "yad keheh",
  "variants": [],
  "he": "יד כהה",
  "def": "The weak hand.",
  "hebrewOnly": true
 },
 {
  "id": "he-taamim",
  "term": "ta'amim",
  "variants": [],
  "he": "טעמים",
  "def": "Reasons.",
  "hebrewOnly": true
 },
 {
  "id": "he-shoilet-bishtei-yadav",
  "term": "shoilet bishtei yadav",
  "variants": [],
  "he": "שולט בשתי ידיו",
  "def": "Ambidextrous (\"uses both hands equally\").",
  "hebrewOnly": true
 },
 {
  "id": "he-meieis-leis",
  "term": "mei'eis l'eis",
  "variants": [],
  "he": "מעת לעת",
  "def": "A full 24-hour period (from time to time).",
  "hebrewOnly": true
 },
 {
  "id": "he-pashtus",
  "term": "pashtus",
  "variants": [],
  "he": "פשטות",
  "def": "The simple (plain) understanding.",
  "hebrewOnly": true
 },
 {
  "id": "he-bishas-hatefillah",
  "term": "bish'as hatefillah",
  "variants": [],
  "he": "בשעת התפילה",
  "def": "During the prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-haknesses-2",
  "term": "beis haknesses",
  "variants": [],
  "he": "בהכ\"נ",
  "def": "The shul (synagogue).",
  "hebrewOnly": true
 },
 {
  "id": "he-kehillos",
  "term": "kehillos",
  "variants": [],
  "he": "קהילות",
  "def": "Communities; congregations.",
  "hebrewOnly": true
 },
 {
  "id": "he-nusach-sefard",
  "term": "Nusach Sefard",
  "variants": [],
  "he": "נוסח ספרד",
  "def": "The Sefard prayer rite.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-chodesh-nissan",
  "term": "Rosh Chodesh Nissan",
  "variants": [],
  "he": "ר\"ח ניסן",
  "def": "The first day of the month of Nissan.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechaah",
  "term": "mechaah",
  "variants": [],
  "he": "מחאה",
  "def": "A protest.",
  "hebrewOnly": true
 },
 {
  "id": "he-bsimchah",
  "term": "b'simchah",
  "variants": [],
  "he": "בשמחה",
  "def": "With joy.",
  "hebrewOnly": true
 },
 {
  "id": "he-lifnei-iver",
  "term": "lifnei iver",
  "variants": [],
  "he": "לפני עור",
  "def": "The prohibition of placing a stumbling block before the blind (causing another to sin).",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-aveirah",
  "term": "ba'alei aveirah",
  "variants": [],
  "he": "בעלי עבירה",
  "def": "Transgressors.",
  "hebrewOnly": true
 },
 {
  "id": "he-assur-midrabbanan",
  "term": "assur mid'rabbanan",
  "variants": [],
  "he": "אסור מדרבנן",
  "def": "Rabbinically forbidden.",
  "hebrewOnly": true
 },
 {
  "id": "he-plishtim",
  "term": "Plishtim",
  "variants": [],
  "he": "פלשתים",
  "def": "The Philistines.",
  "hebrewOnly": true
 },
 {
  "id": "he-shtar",
  "term": "shtar",
  "variants": [],
  "he": "שטר",
  "def": "A document; a contract.",
  "hebrewOnly": true
 },
 {
  "id": "he-mearas-hamachpelah",
  "term": "Me'aras HaMachpelah",
  "variants": [],
  "he": "מערת המכפלה",
  "def": "The Cave of Machpelah in Chevron, burial place of the Avos.",
  "hebrewOnly": true
 },
 {
  "id": "he-bas-kol",
  "term": "bas kol",
  "variants": [],
  "he": "בת קול",
  "def": "A heavenly voice.",
  "hebrewOnly": true
 },
 {
  "id": "he-nitzchuni-banai",
  "term": "nitzchuni banai",
  "variants": [],
  "he": "נצחוני בני",
  "def": "\"My children have defeated Me.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-malach-hamaves-2",
  "term": "Malach HaMaves",
  "variants": [],
  "he": "מלאך המוות",
  "def": "The Angel of Death.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesiach-daas",
  "term": "mesi'ach da'as",
  "variants": [],
  "he": "מסיח דעת",
  "def": "Diverting one's attention.",
  "hebrewOnly": true
 },
 {
  "id": "he-ki-atah-shomeia",
  "term": "ki Atah shomei'a",
  "variants": [],
  "he": "כי אתה שומע",
  "def": "\"For You hear [the prayer]\" — words from the bracha of Shema Koleinu.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-shema-koleinu",
  "term": "birkas Shema Koleinu",
  "variants": [],
  "he": "ברכת שמע קולנו",
  "def": "The bracha \"Shema Koleinu\" in Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-mipnei-seivah-takum",
  "term": "mipnei seivah takum",
  "variants": [],
  "he": "מפני שיבה תקום",
  "def": "\"You shall rise before the aged.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-bikkurim",
  "term": "bikkurim",
  "variants": [],
  "he": "ביכורים",
  "def": "First fruits brought to the Beis HaMikdash.",
  "hebrewOnly": true
 },
 {
  "id": "he-chosson-vkallah",
  "term": "chosson v'kallah",
  "variants": [],
  "he": "חתן וכלה",
  "def": "Groom and bride.",
  "hebrewOnly": true
 },
 {
  "id": "he-osek-bmitzvah",
  "term": "osek b'mitzvah",
  "variants": [],
  "he": "עוסק במצוה",
  "def": "One engaged in performing a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-hechsher-mitzvah",
  "term": "hechsher mitzvah",
  "variants": [],
  "he": "הכשר מצוה",
  "def": "A preparation for a mitzvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-pru-urevu",
  "term": "pru u'revu",
  "variants": [],
  "he": "פרו ורבו",
  "def": "The mitzvah to be fruitful and multiply.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-betzem",
  "term": "mitzvah b'etzem",
  "variants": [],
  "he": "מצוה בעצם",
  "def": "A mitzvah in itself.",
  "hebrewOnly": true
 },
 {
  "id": "he-roshei-yeshivos",
  "term": "roshei yeshivos",
  "variants": [],
  "he": "ראשי ישיבות",
  "def": "Heads of yeshivos.",
  "hebrewOnly": true
 },
 {
  "id": "he-chasunos",
  "term": "chasunos",
  "variants": [],
  "he": "חתונות",
  "def": "Weddings.",
  "hebrewOnly": true
 },
 {
  "id": "he-shev-val-taaseh",
  "term": "shev v'al ta'aseh",
  "variants": [],
  "he": "שב ואל תעשה",
  "def": "\"Sit and do not act\" — passive non-performance.",
  "hebrewOnly": true
 },
 {
  "id": "he-nat-bar-nat",
  "term": "nat bar nat",
  "variants": [],
  "he": "נ\"ט בר נ\"ט",
  "def": "A secondary transferred taste (taste of a taste).",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-basar-vchalav",
  "term": "Hilchos Basar V'Chalav",
  "variants": [],
  "he": "הלכות בשר וחלב",
  "def": "The laws of meat and milk.",
  "hebrewOnly": true
 },
 {
  "id": "he-laazazel",
  "term": "la'Azazel",
  "variants": [],
  "he": "לעזאזל",
  "def": "\"To Azazel\" — the goat sent away on Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-shevatim",
  "term": "shevatim",
  "variants": [],
  "he": "שבטים",
  "def": "The tribes.",
  "hebrewOnly": true
 },
 {
  "id": "he-aliyos",
  "term": "aliyos",
  "variants": [],
  "he": "עליות",
  "def": "Calls to the Torah reading.",
  "hebrewOnly": true
 },
 {
  "id": "he-kaddeishim",
  "term": "kaddeishim",
  "variants": [],
  "he": "קדישים",
  "def": "Recitations of Kaddish.",
  "hebrewOnly": true
 },
 {
  "id": "he-asmachta-hi-vgezel-midivreihem",
  "term": "asmachta hi v'gezel midivreihem",
  "variants": [],
  "he": "אסמכתא היא וגזל מדבריהם",
  "def": "\"It is an asmachta, and it is rabbinic theft.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-daas-hamechaber",
  "term": "da'as haMechaber",
  "variants": [],
  "he": "דעת המחבר",
  "def": "The opinion of the author of the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-mosdos",
  "term": "mosdos",
  "variants": [],
  "he": "מוסדות",
  "def": "Institutions.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-mussar",
  "term": "ba'alei mussar",
  "variants": [],
  "he": "בעלי מוסר",
  "def": "Masters of ethical teaching.",
  "hebrewOnly": true
 },
 {
  "id": "he-emunah",
  "term": "emunah",
  "variants": [],
  "he": "אמונה",
  "def": "Faith.",
  "hebrewOnly": true
 },
 {
  "id": "he-evyon",
  "term": "evyon",
  "variants": [],
  "he": "אביון",
  "def": "A destitute pauper (poorer than an ani).",
  "hebrewOnly": true
 },
 {
  "id": "he-brich-shmei",
  "term": "Brich Shmei",
  "variants": [],
  "he": "בריך שמיה",
  "def": "\"Blessed is the Name\" — the Aramaic passage from the Zohar said when the Torah is taken out.",
  "hebrewOnly": true
 },
 {
  "id": "he-tosefes-shabbos",
  "term": "tosefes Shabbos",
  "variants": [],
  "he": "תוספות שבת",
  "def": "Adding time onto Shabbos (beginning early / ending late).",
  "hebrewOnly": true
 },
 {
  "id": "he-mekabel-shabbos",
  "term": "mekabel Shabbos",
  "variants": [],
  "he": "מקבל שבת",
  "def": "Accepts Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-aron",
  "term": "aron",
  "variants": [],
  "he": "ארון",
  "def": "The Ark (holding the Sifrei Torah).",
  "hebrewOnly": true
 },
 {
  "id": "he-zohar",
  "term": "Zohar",
  "variants": [],
  "he": "זוהר",
  "def": "The Zohar, the classic work of Kabbalah.",
  "hebrewOnly": true
 },
 {
  "id": "he-safek-brachos-lkula",
  "term": "safek brachos l'kula",
  "variants": [],
  "he": "ספק ברכות לקולא",
  "def": "When in doubt about a blessing, we are lenient (and do not recite it).",
  "hebrewOnly": true
 },
 {
  "id": "he-bracha-sheeino-tzricha",
  "term": "bracha she'eino tzricha",
  "variants": [],
  "he": "ברכה שאינו צריכה",
  "def": "An unnecessary blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-kefulos",
  "term": "kefulos",
  "variants": [],
  "he": "כפולות",
  "def": "Folded (matzos).",
  "hebrewOnly": true
 },
 {
  "id": "he-shidduch",
  "term": "shidduch",
  "variants": [],
  "he": "שידוך",
  "def": "A match (for marriage).",
  "hebrewOnly": true
 },
 {
  "id": "he-shadchan",
  "term": "shadchan",
  "variants": [],
  "he": "שדכן",
  "def": "A matchmaker.",
  "hebrewOnly": true
 },
 {
  "id": "he-ad-dlo-yada",
  "term": "ad d'lo yada",
  "variants": [],
  "he": "עד דלא ידע",
  "def": "\"Until he does not know\" (the measure of drinking on Purim).",
  "hebrewOnly": true
 },
 {
  "id": "he-kdei-ligmor-es-kulah",
  "term": "kdei ligmor es kulah",
  "variants": [],
  "he": "כדי לגמור את כולה",
  "def": "The time it takes to read the entire (Megillah).",
  "hebrewOnly": true
 },
 {
  "id": "he-yad-soledes",
  "term": "yad soledes",
  "variants": [],
  "he": "יד סולדת",
  "def": "Hot enough that the hand recoils from it.",
  "hebrewOnly": true
 },
 {
  "id": "he-taz",
  "term": "Taz",
  "variants": [],
  "he": "ט\"ז",
  "def": "The Turei Zahav, a major commentary on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-yemei-hasefirah",
  "term": "yemei haSefirah",
  "variants": [],
  "he": "ימי הספירה",
  "def": "The days of Sefiras HaOmer.",
  "hebrewOnly": true
 },
 {
  "id": "he-temimos",
  "term": "temimos",
  "variants": [],
  "he": "תמימות",
  "def": "Complete (the Omer days must be \"complete\").",
  "hebrewOnly": true
 },
 {
  "id": "he-temimos-tihyenah",
  "term": "temimos tihyenah",
  "variants": [],
  "he": "תמימות תהיינה",
  "def": "\"They shall be complete\" (Vayikra 23:15).",
  "hebrewOnly": true
 },
 {
  "id": "he-chagim",
  "term": "chagim",
  "variants": [],
  "he": "חגים",
  "def": "Festivals.",
  "hebrewOnly": true
 },
 {
  "id": "he-shekocho-ugevuraso-malei-olam",
  "term": "shekocho ugevuraso malei olam",
  "variants": [],
  "he": "שכחו וגבורתו מלא עולם",
  "def": "\"Whose strength and might fill the world\" — the blessing on thunder.",
  "hebrewOnly": true
 },
 {
  "id": "he-mapah",
  "term": "mapah",
  "variants": [],
  "he": "מפה",
  "def": "A cloth.",
  "hebrewOnly": true
 },
 {
  "id": "he-tachrichim",
  "term": "tachrichim",
  "variants": [],
  "he": "תכריכים",
  "def": "Burial shrouds.",
  "hebrewOnly": true
 },
 {
  "id": "he-milah-chitzoni",
  "term": "milah chitzoni",
  "variants": [],
  "he": "מילה חיצוני",
  "def": "The external circumcision.",
  "hebrewOnly": true
 },
 {
  "id": "he-daas-zekeinim",
  "term": "Da'as Zekeinim",
  "variants": [],
  "he": "דעת זקנים",
  "def": "Da'as Zekeinim (of the Ba'alei HaTosafos), a commentary on the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-kshem-shenichnas-labris-etc",
  "term": "k'shem shenichnas labris etc.",
  "variants": [],
  "he": "כשם שנכנס לברית וכו'",
  "def": "\"Just as he entered the covenant…\" — the blessing given at a bris.",
  "hebrewOnly": true
 },
 {
  "id": "he-mi-shebeirach",
  "term": "Mi Shebeirach",
  "variants": [],
  "he": "מי שברך",
  "def": "The \"Mi Shebeirach\" prayer (\"He Who blessed\").",
  "hebrewOnly": true
 },
 {
  "id": "he-yesimcha",
  "term": "yesimcha",
  "variants": [],
  "he": "ישימך",
  "def": "\"May He make you…\" (opening of the blessing for children).",
  "hebrewOnly": true
 },
 {
  "id": "he-yevarechecha",
  "term": "yevarechecha",
  "variants": [],
  "he": "יברכך",
  "def": "\"May He bless you…\"",
  "hebrewOnly": true
 },
 {
  "id": "he-aron-kodesh",
  "term": "aron kodesh",
  "variants": [],
  "he": "ארון קודש",
  "def": "The Holy Ark.",
  "hebrewOnly": true
 },
 {
  "id": "he-gelilah",
  "term": "gelilah",
  "variants": [],
  "he": "גלילה",
  "def": "Rolling (and tying) the Sefer Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-atzei-chaim",
  "term": "atzei chaim",
  "variants": [],
  "he": "עצי חיים",
  "def": "The wooden rollers of a Sefer Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefer-minhagei-ashkenaz",
  "term": "Sefer Minhagei Ashkenaz",
  "variants": [],
  "he": "ספר מנהגי אשכנז",
  "def": "The book of Ashkenazic customs.",
  "hebrewOnly": true
 },
 {
  "id": "he-torah-umitzvos",
  "term": "Torah umitzvos",
  "variants": [],
  "he": "תורה ומצות",
  "def": "Torah and mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-lefi-minhag-ashkenaz",
  "term": "lefi minhag Ashkenaz",
  "variants": [],
  "he": "לפי מנהג אשכנז",
  "def": "According to Ashkenazic custom.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhagei-ashkenaz",
  "term": "minhagei Ashkenaz",
  "variants": [],
  "he": "מנהגי אשכנז",
  "def": "Ashkenazic customs.",
  "hebrewOnly": true
 },
 {
  "id": "he-rov-poskim",
  "term": "rov poskim",
  "variants": [],
  "he": "רוב פוסקים",
  "def": "Most halachic authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-mosifim-mechol-al-hakodesh",
  "term": "mosifim mechol al hakodesh",
  "variants": [],
  "he": "מוסיפים מחול על הקודש",
  "def": "We add from the weekday onto the holy (day).",
  "hebrewOnly": true
 },
 {
  "id": "he-zman-chashuv",
  "term": "zman chashuv",
  "variants": [],
  "he": "זמן חשוב",
  "def": "A significant amount of time.",
  "hebrewOnly": true
 },
 {
  "id": "he-lechol-hapachos",
  "term": "lechol hapachos",
  "variants": [],
  "he": "לכה\"פ",
  "def": "At least.",
  "hebrewOnly": true
 },
 {
  "id": "he-plag-hamincha",
  "term": "plag hamincha",
  "variants": [],
  "he": "פלג המנחה",
  "def": "Plag hamincha (1¼ halachic hours before nightfall).",
  "hebrewOnly": true
 },
 {
  "id": "he-hadlakas-ner-shabbos",
  "term": "hadlakas ner Shabbos",
  "variants": [],
  "he": "הדלקת נר שבת",
  "def": "Lighting the Shabbos candles.",
  "hebrewOnly": true
 },
 {
  "id": "he-minhag-yerushalayim",
  "term": "minhag Yerushalayim",
  "variants": [],
  "he": "מנהג ירושלים",
  "def": "The Jerusalem custom.",
  "hebrewOnly": true
 },
 {
  "id": "he-madlik-neros",
  "term": "madlik neros",
  "variants": [],
  "he": "מדליק נרות",
  "def": "Lights candles.",
  "hebrewOnly": true
 },
 {
  "id": "he-tefillas-mincha",
  "term": "tefillas Mincha",
  "variants": [],
  "he": "תפילת מנחה",
  "def": "The Mincha prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-teshuvos",
  "term": "teshuvos",
  "variants": [],
  "he": "תשובות",
  "def": "Responsa.",
  "hebrewOnly": true
 },
 {
  "id": "he-igros-moshe",
  "term": "Igros Moshe",
  "variants": [],
  "he": "אגרות משה",
  "def": "Igros Moshe, the responsa of Rav Moshe Feinstein.",
  "hebrewOnly": true
 },
 {
  "id": "he-zman-hadlakas-neros",
  "term": "zman hadlakas neros",
  "variants": [],
  "he": "זמן הדלקת נרות",
  "def": "Candle-lighting time.",
  "hebrewOnly": true
 },
 {
  "id": "he-tochacha",
  "term": "tochacha",
  "variants": [],
  "he": "תוכחה",
  "def": "Rebuke.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashash-chillul-shabbos",
  "term": "chashash chillul Shabbos",
  "variants": [],
  "he": "חשש חילול שבת",
  "def": "Concern of desecrating Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-tosefes-shabbos-2",
  "term": "tosefes Shabbos",
  "variants": [],
  "he": "תוספת שבת",
  "def": "Adding time onto Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-maris-haayin",
  "term": "maris ha'ayin",
  "variants": [],
  "he": "מראית העין",
  "def": "Appearance of wrongdoing.",
  "hebrewOnly": true
 },
 {
  "id": "he-bli-neder",
  "term": "b'li neder",
  "variants": [],
  "he": "בל\"נ",
  "def": "Without (making) a vow.",
  "hebrewOnly": true
 },
 {
  "id": "he-umemaharim-lavo",
  "term": "umemaharim lavo",
  "variants": [],
  "he": "וממהרים לבוא",
  "def": "And they hasten to bring in (Shabbos).",
  "hebrewOnly": true
 },
 {
  "id": "he-hameacharim-latzeis-min-hashabbos",
  "term": "hame'acharim latzeis min haShabbos",
  "variants": [],
  "he": "המאחרים לצאת מן השבת",
  "def": "Those who delay leaving Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-kol-mekadesh",
  "term": "Kol Mekadesh",
  "variants": [],
  "he": "כל המקדש",
  "def": "\"Kol Mekadesh,\" a Shabbos zemer.",
  "hebrewOnly": true
 },
 {
  "id": "he-yetzias-shabbos",
  "term": "yetzias Shabbos",
  "variants": [],
  "he": "יציאת שבת",
  "def": "The end of Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesichas-haaron",
  "term": "pesichas ha'aron",
  "variants": [],
  "he": "פתיחת הארון",
  "def": "Opening of the Ark.",
  "hebrewOnly": true
 },
 {
  "id": "he-eis-ratzon",
  "term": "eis ratzon",
  "variants": [],
  "he": "עת רצון",
  "def": "A time of (Divine) favor.",
  "hebrewOnly": true
 },
 {
  "id": "he-the-shaarei-efrayim",
  "term": "the Sha'arei Efrayim",
  "variants": [],
  "he": "השערי אפרים",
  "def": "Sha'arei Efrayim, a classic work on the laws of Torah reading.",
  "hebrewOnly": true
 },
 {
  "id": "he-vimino-techabkeini",
  "term": "vimino techabkeini",
  "variants": [],
  "he": "וימינו תחבקני",
  "def": "\"And His right hand embraces me\" (Shir HaShirim 2:6).",
  "hebrewOnly": true
 },
 {
  "id": "he-yamin",
  "term": "yamin",
  "variants": [],
  "he": "ימין",
  "def": "The right (side / hand).",
  "hebrewOnly": true
 },
 {
  "id": "he-mimino-eish-das-lamo",
  "term": "mimino eish das lamo",
  "variants": [],
  "he": "מימינו אש דת למו",
  "def": "\"From His right hand, a fiery law for them\" (Devarim 33:2).",
  "hebrewOnly": true
 },
 {
  "id": "he-mevayesh",
  "term": "mevayesh",
  "variants": [],
  "he": "מבייש",
  "def": "Embarrasses.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizayon-lichvod-hatorah",
  "term": "bizayon lichvod haTorah",
  "variants": [],
  "he": "בזיון לכבוד התורה",
  "def": "A disgrace to the honor of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-bizayon-uchvod-habriyos",
  "term": "bizayon uchvod habriyos",
  "variants": [],
  "he": "בזיון וכבוד הבריות",
  "def": "Embarrassment and human dignity.",
  "hebrewOnly": true
 },
 {
  "id": "he-bahag",
  "term": "Bahag",
  "variants": [],
  "he": "בה\"ג",
  "def": "The Ba'al Halachos Gedolos.",
  "hebrewOnly": true
 },
 {
  "id": "he-lehotzaah-nitnah",
  "term": "lehotza'ah nitnah",
  "variants": [],
  "he": "להוצאה נתנה",
  "def": "(A loan) is given to be spent.",
  "hebrewOnly": true
 },
 {
  "id": "he-sheeilah",
  "term": "she'eilah",
  "variants": [],
  "he": "שאילה",
  "def": "Borrowing (an item).",
  "hebrewOnly": true
 },
 {
  "id": "he-knesses-hagedolah",
  "term": "Knesses HaGedolah",
  "variants": [],
  "he": "כנה\"ג",
  "def": "Knesses HaGedolah, a halachic work.",
  "hebrewOnly": true
 },
 {
  "id": "he-ein-lazeh-makom-ledinah",
  "term": "ein lazeh makom ledinah",
  "variants": [],
  "he": "אין לזה מקום לדינה",
  "def": "This has no place in the law.",
  "hebrewOnly": true
 },
 {
  "id": "he-maachilin-lo-gachalei-resamim",
  "term": "ma'achilin lo gachalei resamim",
  "variants": [],
  "he": "מאכילין לו גחלי רתמים",
  "def": "He is fed coals of broom wood.",
  "hebrewOnly": true
 },
 {
  "id": "he-klalim",
  "term": "klalim",
  "variants": [],
  "he": "כללים",
  "def": "Rules.",
  "hebrewOnly": true
 },
 {
  "id": "he-meisah-machmas-melachah",
  "term": "meisah machmas melachah",
  "variants": [],
  "he": "מתה מחמת מלאכה",
  "def": "(The animal) died as a result of the work (it was borrowed for).",
  "hebrewOnly": true
 },
 {
  "id": "he-mochel",
  "term": "mochel",
  "variants": [],
  "he": "מוחל",
  "def": "Forgoes; forgives.",
  "hebrewOnly": true
 },
 {
  "id": "he-chassid",
  "term": "chassid",
  "variants": [],
  "he": "חסיד",
  "def": "A pious person.",
  "hebrewOnly": true
 },
 {
  "id": "he-noheg-lifnim-mishuras-hadin",
  "term": "noheg lifnim mishuras hadin",
  "variants": [],
  "he": "נוהג לפנים משורת הדין",
  "def": "Conducts himself beyond the letter of the law.",
  "hebrewOnly": true
 },
 {
  "id": "he-safek-bracha",
  "term": "safek bracha",
  "variants": [],
  "he": "ספק ברכה",
  "def": "A doubtful blessing.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechayev",
  "term": "mechayev",
  "variants": [],
  "he": "מחייב",
  "def": "Obligates.",
  "hebrewOnly": true
 },
 {
  "id": "he-meharher",
  "term": "meharher",
  "variants": [],
  "he": "מהרהר",
  "def": "Thinks (the words in his mind).",
  "hebrewOnly": true
 },
 {
  "id": "he-hirhur-lav-kdibur-dami",
  "term": "hirhur lav k'dibur dami",
  "variants": [],
  "he": "הרהור לאו כדיבור דמי",
  "def": "Thinking is not like speaking.",
  "hebrewOnly": true
 },
 {
  "id": "he-makom-sheeino-naki",
  "term": "makom she'eino naki",
  "variants": [],
  "he": "מקום שאינו נקי",
  "def": "An unclean place.",
  "hebrewOnly": true
 },
 {
  "id": "he-brich-rachmana-mara-dalma",
  "term": "brich Rachmana Mara d'alma",
  "variants": [],
  "he": "בריך רחמנא מרא דעלמא",
  "def": "\"Blessed is the Merciful One, Master of the world.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-shem-hashem-levatalah",
  "term": "Shem Hashem levatalah",
  "variants": [],
  "he": "שם השם לבטלה",
  "def": "Hashem's Name in vain.",
  "hebrewOnly": true
 },
 {
  "id": "he-bilshon-laaz",
  "term": "bilshon la'az",
  "variants": [],
  "he": "בלשון לעז",
  "def": "In a foreign language.",
  "hebrewOnly": true
 },
 {
  "id": "he-hilchos-brachos",
  "term": "Hilchos Brachos",
  "variants": [],
  "he": "הלכות ברכות",
  "def": "The laws of blessings.",
  "hebrewOnly": true
 },
 {
  "id": "he-bimkom-safek",
  "term": "bimkom safek",
  "variants": [],
  "he": "במקום ספק",
  "def": "In a case of doubt.",
  "hebrewOnly": true
 },
 {
  "id": "he-chasimah",
  "term": "chasimah",
  "variants": [],
  "he": "חתימה",
  "def": "The closing (of a blessing).",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-borei-nefashos",
  "term": "birkas Borei Nefashos",
  "variants": [],
  "he": "ברכת בורא נפשות",
  "def": "The blessing \"Borei Nefashos.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-pischei-teshuvah",
  "term": "Pischei Teshuvah",
  "variants": [],
  "he": "פתחי תשובה",
  "def": "Pischei Teshuvah, a commentary on the Shulchan Aruch.",
  "hebrewOnly": true
 },
 {
  "id": "he-vayevarech-david",
  "term": "Vayevarech David",
  "variants": [],
  "he": "ויברך דוד",
  "def": "\"Vayevarech David,\" a passage in Pesukei D'zimra.",
  "hebrewOnly": true
 },
 {
  "id": "he-hatov-vhameitiv-shehecheyanu",
  "term": "HaTov V'hameitiv, Shehecheyanu",
  "variants": [],
  "he": "הטוב והמטיב שהחיינו",
  "def": "The blessings HaTov V'hameitiv and Shehecheyanu.",
  "hebrewOnly": true
 },
 {
  "id": "he-beis-haknesses-midrash",
  "term": "beis haknesses / midrash",
  "variants": [],
  "he": "בית הכנסת / מדרש",
  "def": "Shul / study hall.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-lav-lehanos-nitnu",
  "term": "mitzvos lav lehanos nitnu",
  "variants": [],
  "he": "מצות לאו ליהנות ניתנו",
  "def": "Mitzvos were not given for (personal) benefit.",
  "hebrewOnly": true
 },
 {
  "id": "he-assur-behanaah",
  "term": "assur behana'ah",
  "variants": [],
  "he": "אסור בהנאה",
  "def": "Forbidden to derive benefit from.",
  "hebrewOnly": true
 },
 {
  "id": "he-matzah-kefulah",
  "term": "matzah kefulah",
  "variants": [],
  "he": "מצה כפולה",
  "def": "Folded matzah.",
  "hebrewOnly": true
 },
 {
  "id": "he-chashash-kefulah",
  "term": "chashash kefulah",
  "variants": [],
  "he": "חשש כפולה",
  "def": "Concern of (matzah) folding.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezaveg-zivugim",
  "term": "mezaveg zivugim",
  "variants": [],
  "he": "מזווג זיווגים",
  "def": "Arranges matches.",
  "hebrewOnly": true
 },
 {
  "id": "he-shadchanus",
  "term": "shadchanus",
  "variants": [],
  "he": "שדכנות",
  "def": "Matchmaking fee.",
  "hebrewOnly": true
 },
 {
  "id": "he-yerushalmi",
  "term": "Yerushalmi",
  "variants": [],
  "he": "ירושלמי",
  "def": "The Jerusalem Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-ikar-halacha",
  "term": "ikar halacha",
  "variants": [],
  "he": "עיקר הלכה",
  "def": "The main halacha.",
  "hebrewOnly": true
 },
 {
  "id": "he-rosh-chodesh-nissan-2",
  "term": "Rosh Chodesh Nissan",
  "variants": [],
  "he": "ראש חודש ניסן",
  "def": "The first day of Nissan.",
  "hebrewOnly": true
 },
 {
  "id": "he-rov-haolam",
  "term": "rov ha'olam",
  "variants": [],
  "he": "רוב העולם",
  "def": "Most people.",
  "hebrewOnly": true
 },
 {
  "id": "he-chavivah-alav",
  "term": "chavivah alav",
  "variants": [],
  "he": "חביבה עליו",
  "def": "Dear to him.",
  "hebrewOnly": true
 },
 {
  "id": "he-biur-chametz",
  "term": "bi'ur chametz",
  "variants": [],
  "he": "ביעור חמץ",
  "def": "Destroying chametz.",
  "hebrewOnly": true
 },
 {
  "id": "he-keboel-arusaso-beveis-chamiv",
  "term": "kebo'el arusaso beveis chamiv",
  "variants": [],
  "he": "כבועל ארוסתו בבית חמיו",
  "def": "Like one who lives with his betrothed in his father-in-law's house (before the wedding).",
  "hebrewOnly": true
 },
 {
  "id": "he-leil-haseder",
  "term": "leil haSeder",
  "variants": [],
  "he": "ליל הסדר",
  "def": "The Seder night.",
  "hebrewOnly": true
 },
 {
  "id": "he-chayalim",
  "term": "chayalim",
  "variants": [],
  "he": "חיילים",
  "def": "Soldiers.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzava",
  "term": "tzava",
  "variants": [],
  "he": "צבא",
  "def": "The army.",
  "hebrewOnly": true
 },
 {
  "id": "he-hataras-nedarim",
  "term": "hataras nedarim",
  "variants": [],
  "he": "התרת נדרים",
  "def": "Annulment of vows.",
  "hebrewOnly": true
 },
 {
  "id": "he-kneder-gamur",
  "term": "k'neder gamur",
  "variants": [],
  "he": "כנדר גמור",
  "def": "Like a full-fledged vow.",
  "hebrewOnly": true
 },
 {
  "id": "he-achilah-doraisa",
  "term": "achilah d'Oraisa",
  "variants": [],
  "he": "אכילה דאורייתא",
  "def": "Eating that is a Torah obligation.",
  "hebrewOnly": true
 },
 {
  "id": "he-shiur-shel-achilas-pras",
  "term": "shiur shel achilas pras",
  "variants": [],
  "he": "שיעור של אכילת פרס",
  "def": "The time span for eating a pras (half-loaf).",
  "hebrewOnly": true
 },
 {
  "id": "he-reshimos",
  "term": "reshimos",
  "variants": [],
  "he": "רשימות",
  "def": "Notes.",
  "hebrewOnly": true
 },
 {
  "id": "he-chut-shani",
  "term": "Chut Shani",
  "variants": [],
  "he": "חוט שני",
  "def": "Chut Shani, a halachic work.",
  "hebrewOnly": true
 },
 {
  "id": "he-bmashehu",
  "term": "b'mashehu",
  "variants": [],
  "he": "במשהו",
  "def": "In even a minute amount.",
  "hebrewOnly": true
 },
 {
  "id": "he-machshiv",
  "term": "machshiv",
  "variants": [],
  "he": "מחשיב",
  "def": "Regards as significant.",
  "hebrewOnly": true
 },
 {
  "id": "he-medakdek-behalacha",
  "term": "medakdek behalacha",
  "variants": [],
  "he": "מדקדק בהלכה",
  "def": "Meticulous in halacha.",
  "hebrewOnly": true
 },
 {
  "id": "he-chametz-gamur",
  "term": "chametz gamur",
  "variants": [],
  "he": "חמץ גמור",
  "def": "Outright chametz.",
  "hebrewOnly": true
 },
 {
  "id": "he-ikar-mitzvas-shtiyas-yayin",
  "term": "ikar mitzvas shtiyas yayin",
  "variants": [],
  "he": "עיקר מצוות שתיית יין",
  "def": "The main mitzvah of drinking wine.",
  "hebrewOnly": true
 },
 {
  "id": "he-nitkan",
  "term": "nitkan",
  "variants": [],
  "he": "נתקן",
  "def": "Was instituted.",
  "hebrewOnly": true
 },
 {
  "id": "he-besoch-haseudah",
  "term": "besoch haseudah",
  "variants": [],
  "he": "בתוך הסעודה",
  "def": "During the meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-seudas-purim",
  "term": "seudas Purim",
  "variants": [],
  "he": "סעודת פורים",
  "def": "The Purim feast.",
  "hebrewOnly": true
 },
 {
  "id": "he-gedolei-haacharonim",
  "term": "gedolei ha'Acharonim",
  "variants": [],
  "he": "גדולי האחרונים",
  "def": "The great later authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbah",
  "term": "Rabbah",
  "variants": [],
  "he": "רבה",
  "def": "Rabbah, an Amora.",
  "hebrewOnly": true
 },
 {
  "id": "he-rebbi-zeira",
  "term": "Rebbi Zeira",
  "variants": [],
  "he": "ר' זירא",
  "def": "Rebbi Zeira, an Amora.",
  "hebrewOnly": true
 },
 {
  "id": "he-purim-seudah",
  "term": "Purim seudah",
  "variants": [],
  "he": "פורים סעודה",
  "def": "The Purim feast.",
  "hebrewOnly": true
 },
 {
  "id": "he-shu-t-hisorerus-teshuvah",
  "term": "Shu\"t Hisorerus Teshuvah",
  "variants": [],
  "he": "שו\"ת התעוררות תשובה",
  "def": "Responsa Hisorerus Teshuvah.",
  "hebrewOnly": true
 },
 {
  "id": "he-mezalzel",
  "term": "mezalzel",
  "variants": [],
  "he": "מזלזל",
  "def": "Treats lightly; is lax.",
  "hebrewOnly": true
 },
 {
  "id": "he-nechshav-mishteh-mitzad-atzmah",
  "term": "nechshav mishteh mitzad atzmah",
  "variants": [],
  "he": "נחשב משתה מצד עצמה",
  "def": "Considered a feast in its own right.",
  "hebrewOnly": true
 },
 {
  "id": "he-yoser-meihergelo",
  "term": "yoser meihergelo",
  "variants": [],
  "he": "יותר מהרגלו",
  "def": "More than he is used to.",
  "hebrewOnly": true
 },
 {
  "id": "he-siman-ra-leovdei-kochavim",
  "term": "siman ra le'ovdei kochavim",
  "variants": [],
  "he": "סימן רע לעובדי כוכבים",
  "def": "A bad sign for idol worshippers.",
  "hebrewOnly": true
 },
 {
  "id": "he-lesoneihem-shel-yisrael",
  "term": "lesoneihem shel Yisrael",
  "variants": [],
  "he": "לשונאיהם של ישראל",
  "def": "\"For the enemies of Israel\" (a euphemism for Israel itself).",
  "hebrewOnly": true
 },
 {
  "id": "he-retzono-shel-makom",
  "term": "retzono shel Makom",
  "variants": [],
  "he": "רצונו של מקום",
  "def": "The will of Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-ayin-sham",
  "term": "ayin sham",
  "variants": [],
  "he": "ע\"ש",
  "def": "See there.",
  "hebrewOnly": true
 },
 {
  "id": "he-chovos-halevavos",
  "term": "Chovos HaLevavos",
  "variants": [],
  "he": "חובת הלבבות",
  "def": "Chovos HaLevavos (\"Duties of the Heart\").",
  "hebrewOnly": true
 },
 {
  "id": "he-nivra",
  "term": "nivra",
  "variants": [],
  "he": "נברא",
  "def": "A created being.",
  "hebrewOnly": true
 },
 {
  "id": "he-borei",
  "term": "Borei",
  "variants": [],
  "he": "בורא",
  "def": "The Creator.",
  "hebrewOnly": true
 },
 {
  "id": "he-tamei",
  "term": "tamei",
  "variants": [],
  "he": "טמא",
  "def": "Ritually impure.",
  "hebrewOnly": true
 },
 {
  "id": "he-nidcheh",
  "term": "nidcheh",
  "variants": [],
  "he": "נדחה",
  "def": "Postponed.",
  "hebrewOnly": true
 },
 {
  "id": "he-taanis-2",
  "term": "taanis",
  "variants": [],
  "he": "תענית",
  "def": "A fast day.",
  "hebrewOnly": true
 },
 {
  "id": "he-rauy-laachilah",
  "term": "ra'uy la'achilah",
  "variants": [],
  "he": "ראוי לאכילה",
  "def": "Fit for eating.",
  "hebrewOnly": true
 },
 {
  "id": "he-venishmartem-meod-lenafshoseichem",
  "term": "venishmartem me'od lenafshoseichem",
  "variants": [],
  "he": "ונשמרתם מאד לנפשותיכם",
  "def": "\"Guard yourselves very well\" (Devarim 4:15).",
  "hebrewOnly": true
 },
 {
  "id": "he-shnei-dinim",
  "term": "shnei dinim",
  "variants": [],
  "he": "שני דינים",
  "def": "Two separate laws.",
  "hebrewOnly": true
 },
 {
  "id": "he-yom-tzom",
  "term": "yom tzom",
  "variants": [],
  "he": "יום צום",
  "def": "A fast day.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-hayom",
  "term": "mitzvos hayom",
  "variants": [],
  "he": "מצות היום",
  "def": "The mitzvos of the day.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-hayom-2",
  "term": "mitzvos hayom",
  "variants": [],
  "he": "מצוות היום",
  "def": "The mitzvos of the day.",
  "hebrewOnly": true
 },
 {
  "id": "he-uvevoah-lifnei-hamelech",
  "term": "uvevo'ah lifnei hamelech",
  "variants": [],
  "he": "ובבאה לפני המלך",
  "def": "\"And when she came before the king\" (Esther 9:25).",
  "hebrewOnly": true
 },
 {
  "id": "he-im-hasefer",
  "term": "im hasefer",
  "variants": [],
  "he": "עם הספר",
  "def": "\"With the letter\" (Esther 9:25).",
  "hebrewOnly": true
 },
 {
  "id": "he-yashuv-machashavto-haraah",
  "term": "yashuv machashavto hara'ah",
  "variants": [],
  "he": "ישוב מחשבתו הרעה",
  "def": "\"His evil scheme shall return\" (Esther 9:25).",
  "hebrewOnly": true
 },
 {
  "id": "he-shevet-halevi",
  "term": "Shevet HaLevi",
  "variants": [],
  "he": "שבט הלוי",
  "def": "Shevet HaLevi, the responsa of Rav Shmuel Wosner.",
  "hebrewOnly": true
 },
 {
  "id": "he-meshaneh-halashon",
  "term": "meshaneh halashon",
  "variants": [],
  "he": "משנה הלשון",
  "def": "Changes the wording.",
  "hebrewOnly": true
 },
 {
  "id": "he-muchzak",
  "term": "muchzak",
  "variants": [],
  "he": "מוחזק",
  "def": "Presumed to be.",
  "hebrewOnly": true
 },
 {
  "id": "he-posek-hador",
  "term": "posek hador",
  "variants": [],
  "he": "פוסק הדור",
  "def": "The leading halachic authority of the generation.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechanech",
  "term": "mechanech",
  "variants": [],
  "he": "מחנך",
  "def": "Educating.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbeinu-tam-2",
  "term": "Rabbeinu Tam",
  "variants": [],
  "he": "ר\"ת",
  "def": "Rabbeinu Tam.",
  "hebrewOnly": true
 },
 {
  "id": "he-mekarev",
  "term": "mekarev",
  "variants": [],
  "he": "מקרב",
  "def": "Drawing someone close (to Torah observance).",
  "hebrewOnly": true
 },
 {
  "id": "he-eshel",
  "term": "eshel",
  "variants": [],
  "he": "אשל",
  "def": "Avraham's \"eshel\" (Bereishis 21:33), understood as an inn; its letters stand for eating, drinking and lodging.",
  "hebrewOnly": true
 },
 {
  "id": "he-chiyuvim",
  "term": "chiyuvim",
  "variants": [],
  "he": "חיובים",
  "def": "Obligations.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedas-moshe-vyisroel",
  "term": "kedas Moshe v'Yisroel",
  "variants": [],
  "he": "כדת משה וישראל",
  "def": "\"According to the law of Moshe and Yisroel\" — the closing words of the betrothal formula.",
  "hebrewOnly": true
 },
 {
  "id": "he-podeh",
  "term": "podeh",
  "variants": [],
  "he": "פודה",
  "def": "Redeems.",
  "hebrewOnly": true
 },
 {
  "id": "he-kohen-meyuchas",
  "term": "kohen meyuchas",
  "variants": [],
  "he": "כהן מיוחס",
  "def": "A kohen with a verified lineage.",
  "hebrewOnly": true
 },
 {
  "id": "he-kohanim-meyuchasim",
  "term": "kohanim meyuchasim",
  "variants": [],
  "he": "כהנים מיוחסים",
  "def": "Kohanim with verified lineage.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-teshuva",
  "term": "baal teshuva",
  "variants": [],
  "he": "בעל תשובה",
  "def": "One who returned to Torah observance.",
  "hebrewOnly": true
 },
 {
  "id": "he-basar-shenisalem-min-haayin",
  "term": "basar shenisalem min ha'ayin",
  "variants": [],
  "he": "בשר שנתעלם מן העין",
  "def": "Meat that was out of (Jewish) sight.",
  "hebrewOnly": true
 },
 {
  "id": "he-neshama-yeseira",
  "term": "neshama yeseira",
  "variants": [],
  "he": "נשמה יתירה",
  "def": "The extra soul one receives on Shabbos.",
  "hebrewOnly": true
 },
 {
  "id": "he-choleh-kol-haguf",
  "term": "choleh kol haguf",
  "variants": [],
  "he": "חולה כל הגוף",
  "def": "One whose illness affects the whole body.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashiv-haruach-umorid-hagashem",
  "term": "mashiv haruach umorid hagashem",
  "variants": [],
  "he": "משיב הרוח ומוריד הגשם",
  "def": "\"Who makes the wind blow and the rain fall\" — the winter insertion in Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-hagashem",
  "term": "hagashem",
  "variants": [],
  "he": "הגשם",
  "def": "\"The rain.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-shlishi",
  "term": "shlishi",
  "variants": [],
  "he": "שלישי",
  "def": "The third aliyah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shishi",
  "term": "shishi",
  "variants": [],
  "he": "שישי",
  "def": "The sixth aliyah.",
  "hebrewOnly": true
 },
 {
  "id": "he-aliyah",
  "term": "aliyah",
  "variants": [],
  "he": "עלייה",
  "def": "Being called up to the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-maasim-tovim",
  "term": "maasim tovim",
  "variants": [],
  "he": "מעשים טובים",
  "def": "Good deeds.",
  "hebrewOnly": true
 },
 {
  "id": "he-chovas-hadar",
  "term": "chovas hadar",
  "variants": [],
  "he": "חובת הדר",
  "def": "An obligation on the resident (not on the house).",
  "hebrewOnly": true
 },
 {
  "id": "he-tosafos-2",
  "term": "Tosafos",
  "variants": [],
  "he": "תוספות",
  "def": "The Tosafos commentary on the Talmud.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesirah",
  "term": "mesirah",
  "variants": [],
  "he": "מסירה",
  "def": "Informing on a fellow Jew to the gentile authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-dina-dmalchusa-dina",
  "term": "dina d'malchusa dina",
  "variants": [],
  "he": "דינא דמלכותא דינא",
  "def": "\"The law of the land is the law.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-apikorsus-2",
  "term": "apikorsus",
  "variants": [],
  "he": "אפיקורסית",
  "def": "Heresy.",
  "hebrewOnly": true
 },
 {
  "id": "he-btabaas-zu",
  "term": "b'taba'as zu",
  "variants": [],
  "he": "בטבעת זו",
  "def": "\"With this ring\" — part of the betrothal formula.",
  "hebrewOnly": true
 },
 {
  "id": "he-mamzerim",
  "term": "mamzerim",
  "variants": [],
  "he": "ממזרים",
  "def": "Children born of a forbidden union.",
  "hebrewOnly": true
 },
 {
  "id": "he-rabbanan",
  "term": "Rabbanan",
  "variants": [],
  "he": "רבנן",
  "def": "The Sages.",
  "hebrewOnly": true
 },
 {
  "id": "he-oker",
  "term": "oker",
  "variants": [],
  "he": "עוקר",
  "def": "Uproots / annuls.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaliach",
  "term": "shaliach",
  "variants": [],
  "he": "שליח",
  "def": "An agent / messenger.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedas-moshe",
  "term": "kedas Moshe",
  "variants": [],
  "he": "כדת משה",
  "def": "\"According to the law of Moshe.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-chalos-kiddushin",
  "term": "chalos kiddushin",
  "variants": [],
  "he": "חלות קידושין",
  "def": "The taking effect of the betrothal.",
  "hebrewOnly": true
 },
 {
  "id": "he-misafek",
  "term": "misafek",
  "variants": [],
  "he": "מספק",
  "def": "Out of doubt.",
  "hebrewOnly": true
 },
 {
  "id": "he-aharon-hakohen",
  "term": "Aharon HaKohen",
  "variants": [],
  "he": "אהרן הכהן",
  "def": "Aharon the Kohen.",
  "hebrewOnly": true
 },
 {
  "id": "he-davar-haavud",
  "term": "davar ha'avud",
  "variants": [],
  "he": "דבר האבוד",
  "def": "A matter of irretrievable loss.",
  "hebrewOnly": true
 },
 {
  "id": "he-teshuva-meahava",
  "term": "teshuva me'ahava",
  "variants": [],
  "he": "תשובה מאהבה",
  "def": "Repentance out of love.",
  "hebrewOnly": true
 },
 {
  "id": "he-kiruv",
  "term": "kiruv",
  "variants": [],
  "he": "קירוב",
  "def": "Drawing Jews closer to observance.",
  "hebrewOnly": true
 },
 {
  "id": "he-mashpia",
  "term": "mashpia",
  "variants": [],
  "he": "משפיע",
  "def": "A spiritual influence / mentor.",
  "hebrewOnly": true
 },
 {
  "id": "he-tevias-ayin",
  "term": "tevias ayin",
  "variants": [],
  "he": "טביעת עין",
  "def": "Visual recognition.",
  "hebrewOnly": true
 },
 {
  "id": "he-shomer-torah-umitzvos-2",
  "term": "shomer Torah umitzvos",
  "variants": [],
  "he": "שומר תורה ומצוות",
  "def": "Torah-observant.",
  "hebrewOnly": true
 },
 {
  "id": "he-shkedei-marak",
  "term": "shkedei marak",
  "variants": [],
  "he": "שקדי מרק",
  "def": "Soup \"nuts\" (mandlen).",
  "hebrewOnly": true
 },
 {
  "id": "he-chatzitzos",
  "term": "chatzitzos",
  "variants": [],
  "he": "חציצות",
  "def": "Interpositions (barriers to immersion).",
  "hebrewOnly": true
 },
 {
  "id": "he-rubo",
  "term": "rubo",
  "variants": [],
  "he": "רובו",
  "def": "The majority of it.",
  "hebrewOnly": true
 },
 {
  "id": "he-eino-makpid",
  "term": "eino makpid",
  "variants": [],
  "he": "אינו מקפיד",
  "def": "One is not particular about it.",
  "hebrewOnly": true
 },
 {
  "id": "he-kdei-achilas-pras",
  "term": "kdei achilas pras",
  "variants": [],
  "he": "כדי אכילת פרס",
  "def": "The time it takes to eat a \"pras\" (half-loaf).",
  "hebrewOnly": true
 },
 {
  "id": "he-kebeitza-vyoser",
  "term": "kebeitza v'yoser",
  "variants": [],
  "he": "כביצה ויותר",
  "def": "An egg's volume or more.",
  "hebrewOnly": true
 },
 {
  "id": "he-kovea-seuda",
  "term": "kovea seuda",
  "variants": [],
  "he": "קובע סעודה",
  "def": "Establishes a meal.",
  "hebrewOnly": true
 },
 {
  "id": "he-pas-habaah-bkisnin",
  "term": "pas haba'ah b'kisnin",
  "variants": [],
  "he": "פת הבאה בכיסנין",
  "def": "Mezonos-type bread (cake, crackers etc.).",
  "hebrewOnly": true
 },
 {
  "id": "he-al-netilas-yadayim",
  "term": "al netilas yadayim",
  "variants": [],
  "he": "על נטילת ידים",
  "def": "The blessing on washing the hands.",
  "hebrewOnly": true
 },
 {
  "id": "he-ibn-ezra",
  "term": "Ibn Ezra",
  "variants": [],
  "he": "אבן עזרא",
  "def": "The Ibn Ezra commentary.",
  "hebrewOnly": true
 },
 {
  "id": "he-bliyos",
  "term": "bliyos",
  "variants": [],
  "he": "בליעות",
  "def": "Absorbed tastes.",
  "hebrewOnly": true
 },
 {
  "id": "he-shofech-damim",
  "term": "shofech damim",
  "variants": [],
  "he": "שופך דמים",
  "def": "One who sheds blood.",
  "hebrewOnly": true
 },
 {
  "id": "he-achila-ushtiya",
  "term": "achila ushtiya",
  "variants": [],
  "he": "אכילה ושתיה",
  "def": "Eating and drinking.",
  "hebrewOnly": true
 },
 {
  "id": "he-eish",
  "term": "eish",
  "variants": [],
  "he": "אש",
  "def": "Fire.",
  "hebrewOnly": true
 },
 {
  "id": "he-talmid",
  "term": "talmid",
  "variants": [],
  "he": "תלמיד",
  "def": "A student.",
  "hebrewOnly": true
 },
 {
  "id": "he-parsa",
  "term": "parsa",
  "variants": [],
  "he": "פרסה",
  "def": "A parsah, a measure of distance.",
  "hebrewOnly": true
 },
 {
  "id": "he-shiurim",
  "term": "shiurim",
  "variants": [],
  "he": "שיעורים",
  "def": "Measures / required amounts.",
  "hebrewOnly": true
 },
 {
  "id": "he-darkei-moshe",
  "term": "Darkei Moshe",
  "variants": [],
  "he": "דרכי משה",
  "def": "The Darkei Moshe, the Rama's commentary on the Tur.",
  "hebrewOnly": true
 },
 {
  "id": "he-lshitaso",
  "term": "l'shitaso",
  "variants": [],
  "he": "לשיטתו",
  "def": "According to his own view.",
  "hebrewOnly": true
 },
 {
  "id": "he-mesaretz",
  "term": "mesaretz",
  "variants": [],
  "he": "מתרץ",
  "def": "Answers (a difficulty).",
  "hebrewOnly": true
 },
 {
  "id": "he-holchei-regel",
  "term": "holchei regel",
  "variants": [],
  "he": "הולכי רגל",
  "def": "Pedestrians / those traveling on foot.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechiyuv",
  "term": "mechiyuv",
  "variants": [],
  "he": "מחיוב",
  "def": "From the obligation.",
  "hebrewOnly": true
 },
 {
  "id": "he-ziknei-hair",
  "term": "ziknei ha'ir",
  "variants": [],
  "he": "זקני העיר",
  "def": "The elders of the city.",
  "hebrewOnly": true
 },
 {
  "id": "he-borei-pri-haadama",
  "term": "borei pri ha'adama",
  "variants": [],
  "he": "בורא פרי האדמה",
  "def": "The blessing on produce of the ground.",
  "hebrewOnly": true
 },
 {
  "id": "he-gezeira-mishum-shchikas-samemanim",
  "term": "gezeira mishum shchikas samemanim",
  "variants": [],
  "he": "גזירה משום שחיקת סממנים",
  "def": "A rabbinic decree lest one grind herbs (for medicine).",
  "hebrewOnly": true
 },
 {
  "id": "he-tochen",
  "term": "tochen",
  "variants": [],
  "he": "טוחן",
  "def": "Grinding (a Shabbos melacha).",
  "hebrewOnly": true
 },
 {
  "id": "he-issurei-shabbos",
  "term": "issurei Shabbos",
  "variants": [],
  "he": "איסורי שבת",
  "def": "Shabbos prohibitions.",
  "hebrewOnly": true
 },
 {
  "id": "he-lchazek-mezago",
  "term": "l'chazek mezago",
  "variants": [],
  "he": "לחזק מזגו",
  "def": "To strengthen one's constitution.",
  "hebrewOnly": true
 },
 {
  "id": "he-issur-miderabbanan",
  "term": "issur miderabbanan",
  "variants": [],
  "he": "איסור מדרבנן",
  "def": "A rabbinic prohibition.",
  "hebrewOnly": true
 },
 {
  "id": "he-ruach-raah",
  "term": "ruach ra'ah",
  "variants": [],
  "he": "רוח רעה",
  "def": "An evil spirit (the impurity on the hands upon waking).",
  "hebrewOnly": true
 },
 {
  "id": "he-mori-vrabi",
  "term": "mori v'rabi",
  "variants": [],
  "he": "מו\"ר",
  "def": "My teacher and master.",
  "hebrewOnly": true
 },
 {
  "id": "he-raui-lchinuch",
  "term": "ra'ui l'chinuch",
  "variants": [],
  "he": "ראוי לחינוך",
  "def": "Old enough for training in mitzvos.",
  "hebrewOnly": true
 },
 {
  "id": "he-baal-seichel",
  "term": "baal seichel",
  "variants": [],
  "he": "בעל שכל",
  "def": "One with understanding.",
  "hebrewOnly": true
 },
 {
  "id": "he-gevurah",
  "term": "gevurah",
  "variants": [],
  "he": "גבורה",
  "def": "Strength / might.",
  "hebrewOnly": true
 },
 {
  "id": "he-dikduk",
  "term": "dikduk",
  "variants": [],
  "he": "דקדוק",
  "def": "Grammar.",
  "hebrewOnly": true
 },
 {
  "id": "he-nekudos",
  "term": "nekudos",
  "variants": [],
  "he": "נקודות",
  "def": "Vowel points.",
  "hebrewOnly": true
 },
 {
  "id": "he-segol-2",
  "term": "segol",
  "variants": [],
  "he": "סגל",
  "def": "The vowel segol.",
  "hebrewOnly": true
 },
 {
  "id": "he-eretz",
  "term": "eretz",
  "variants": [],
  "he": "ארץ",
  "def": "Land / earth.",
  "hebrewOnly": true
 },
 {
  "id": "he-esnachta",
  "term": "esnachta",
  "variants": [],
  "he": "אתנחתא",
  "def": "The cantillation mark marking a pause.",
  "hebrewOnly": true
 },
 {
  "id": "he-gevuros",
  "term": "Gevuros",
  "variants": [],
  "he": "גבורות",
  "def": "The second blessing of Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-shemoneh-esrei",
  "term": "Shemoneh Esrei",
  "variants": [],
  "he": "שמני\"ע",
  "def": "Abbreviation of Shemoneh Esrei.",
  "hebrewOnly": true
 },
 {
  "id": "he-hamon-am",
  "term": "hamon am",
  "variants": [],
  "he": "המון עם",
  "def": "The general populace.",
  "hebrewOnly": true
 },
 {
  "id": "he-gashmiyus",
  "term": "gashmiyus",
  "variants": [],
  "he": "גשמיות",
  "def": "Physicality / material matters.",
  "hebrewOnly": true
 },
 {
  "id": "he-nusach-hatefilla",
  "term": "nusach hatefilla",
  "variants": [],
  "he": "נוסח התפילה",
  "def": "The text of the prayer.",
  "hebrewOnly": true
 },
 {
  "id": "he-mechalkel-chaim-bchesed",
  "term": "mechalkel chaim b'chesed",
  "variants": [],
  "he": "מכלכל חיים בחסד",
  "def": "\"Who sustains life with kindness\" (from Shemoneh Esrei).",
  "hebrewOnly": true
 },
 {
  "id": "he-levi",
  "term": "Levi",
  "variants": [],
  "he": "לוי",
  "def": "A Levi.",
  "hebrewOnly": true
 },
 {
  "id": "he-amoraim",
  "term": "Amoraim",
  "variants": [],
  "he": "אמוראים",
  "def": "The Sages of the Gemara.",
  "hebrewOnly": true
 },
 {
  "id": "he-shaar-hakavanos",
  "term": "Shaar HaKavanos",
  "variants": [],
  "he": "שער הכוונות",
  "def": "The Shaar HaKavanos, by R' Chaim Vital.",
  "hebrewOnly": true
 },
 {
  "id": "he-sefiros",
  "term": "sefiros",
  "variants": [],
  "he": "ספירות",
  "def": "The Kabbalistic emanations.",
  "hebrewOnly": true
 },
 {
  "id": "he-neviim",
  "term": "Neviim",
  "variants": [],
  "he": "נביאים",
  "def": "Prophets.",
  "hebrewOnly": true
 },
 {
  "id": "he-oleh-lmaftir",
  "term": "oleh l'maftir",
  "variants": [],
  "he": "עולה למפטיר",
  "def": "Called up for maftir.",
  "hebrewOnly": true
 },
 {
  "id": "he-meah-brachos",
  "term": "meah brachos",
  "variants": [],
  "he": "מאה ברכות",
  "def": "The hundred daily blessings.",
  "hebrewOnly": true
 },
 {
  "id": "he-bein-gavra-lgavra",
  "term": "bein gavra l'gavra",
  "variants": [],
  "he": "בין גברא לגברא",
  "def": "Between one person's aliyah and the next.",
  "hebrewOnly": true
 },
 {
  "id": "he-gadol-byisroel",
  "term": "gadol b'Yisroel",
  "variants": [],
  "he": "גדול בישראל",
  "def": "A great Torah leader.",
  "hebrewOnly": true
 },
 {
  "id": "he-hagaon",
  "term": "HaGaon",
  "variants": [],
  "he": "הגאון",
  "def": "The Gaon (great Torah scholar).",
  "hebrewOnly": true
 },
 {
  "id": "he-muchzak-btolaim",
  "term": "muchzak b'tolaim",
  "variants": [],
  "he": "מוחזק בתולעים",
  "def": "Presumed to be infested with insects.",
  "hebrewOnly": true
 },
 {
  "id": "he-rov-am",
  "term": "rov am",
  "variants": [],
  "he": "רוב עם",
  "def": "A multitude of people.",
  "hebrewOnly": true
 },
 {
  "id": "he-nevuah",
  "term": "nevuah",
  "variants": [],
  "he": "נבואה",
  "def": "Prophecy.",
  "hebrewOnly": true
 },
 {
  "id": "he-yishuv-eretz-yisroel",
  "term": "yishuv Eretz Yisroel",
  "variants": [],
  "he": "ישוב ארץ ישראל",
  "def": "Settling the Land of Israel.",
  "hebrewOnly": true
 },
 {
  "id": "he-dshema-yachzor-bo",
  "term": "d'shema yachzor bo",
  "variants": [],
  "he": "דשמא יחזור בו",
  "def": "\"Since perhaps he will change his mind.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-diras-arai",
  "term": "diras arai",
  "variants": [],
  "he": "דירת אראי",
  "def": "A temporary dwelling.",
  "hebrewOnly": true
 },
 {
  "id": "he-aruch-hashulchan-2",
  "term": "Aruch HaShulchan",
  "variants": [],
  "he": "ערה\"ש",
  "def": "Abbreviation of Aruch HaShulchan.",
  "hebrewOnly": true
 },
 {
  "id": "he-memashmesh-byadav",
  "term": "memashmesh b'yadav",
  "variants": [],
  "he": "ממשמש בידיו",
  "def": "Touches it with his hands.",
  "hebrewOnly": true
 },
 {
  "id": "he-moser-yisroel-byad-akum",
  "term": "moser Yisroel b'yad akum",
  "variants": [],
  "he": "מוסר ישראל ביד עכו\"ם",
  "def": "Handing a Jew over to gentiles.",
  "hebrewOnly": true
 },
 {
  "id": "he-limudei-kodesh",
  "term": "limudei kodesh",
  "variants": [],
  "he": "לימודי קודש",
  "def": "Torah studies.",
  "hebrewOnly": true
 },
 {
  "id": "he-kedushas-sefer",
  "term": "kedushas sefer",
  "variants": [],
  "he": "קדושת ספר",
  "def": "The holiness of a sefer.",
  "hebrewOnly": true
 },
 {
  "id": "he-lgeniza",
  "term": "l'geniza",
  "variants": [],
  "he": "לגניזה",
  "def": "For burial (of holy texts).",
  "hebrewOnly": true
 },
 {
  "id": "he-oy-lrasha-oy-lishcheino",
  "term": "oy l'rasha oy lishcheino",
  "variants": [],
  "he": "אוי לרשע אוי לשכנו",
  "def": "\"Woe to the wicked, woe to his neighbor.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-shutfus",
  "term": "shutfus",
  "variants": [],
  "he": "שותפות",
  "def": "Associating another entity with Hashem.",
  "hebrewOnly": true
 },
 {
  "id": "he-anochi-hashem-elokecha",
  "term": "Anochi Hashem Elokecha",
  "variants": [],
  "he": "אנכי ה' אלקך",
  "def": "\"I am Hashem your G-d.\"",
  "hebrewOnly": true
 },
 {
  "id": "he-lo-sechanem",
  "term": "lo sechanem",
  "variants": [],
  "he": "לא תחנם",
  "def": "The prohibition against showing favor to idolaters.",
  "hebrewOnly": true
 },
 {
  "id": "he-noi-avodah-zarah",
  "term": "noi avodah zarah",
  "variants": [],
  "he": "נוי עבודה זרה",
  "def": "Ornaments of an idol.",
  "hebrewOnly": true
 },
 {
  "id": "he-takroves-avodah-zarah",
  "term": "takroves avodah zarah",
  "variants": [],
  "he": "תקרובות עבודה זרה",
  "def": "Offerings to an idol.",
  "hebrewOnly": true
 },
 {
  "id": "he-meshamshei-avodah-zarah",
  "term": "meshamshei avodah zarah",
  "variants": [],
  "he": "משמשי עבודה זרה",
  "def": "Utensils used in idol worship.",
  "hebrewOnly": true
 },
 {
  "id": "he-maris-ayin",
  "term": "maris ayin",
  "variants": [],
  "he": "מראות עין",
  "def": "Arousing suspicion (appearance of wrongdoing).",
  "hebrewOnly": true
 },
 {
  "id": "he-r-chanina-segan-hakohanim",
  "term": "R' Chanina Segan HaKohanim",
  "variants": [],
  "he": "רב חנינא סגן הכהנים",
  "def": "R' Chanina, the deputy Kohen Gadol.",
  "hebrewOnly": true
 },
 {
  "id": "he-asara-harugei-malchus",
  "term": "Asara Harugei Malchus",
  "variants": [],
  "he": "עשרה הרוגי מלכות",
  "def": "The Ten Martyrs.",
  "hebrewOnly": true
 },
 {
  "id": "he-mispallel-bishlomah-shel-malchus",
  "term": "mispallel bishlomah shel malchus",
  "variants": [],
  "he": "מתפלל בשלומה של מלכות",
  "def": "Pray for the welfare of the government.",
  "hebrewOnly": true
 },
 {
  "id": "he-omer",
  "term": "omer",
  "variants": [],
  "he": "עומר",
  "def": "The measure of barley offered on the second day of Pesach; also the 49-day counting period from Pesach to Shavuos.",
  "hebrewOnly": true
 },
 {
  "id": "he-baalei-habris",
  "term": "baalei habris",
  "variants": [],
  "he": "בעלי הברית",
  "def": "The principals of a bris: the father, the sandek and the mohel.",
  "hebrewOnly": true
 },
 {
  "id": "he-lichvod",
  "term": "lichvod",
  "variants": [],
  "he": "לכבוד",
  "def": "In honor of.",
  "hebrewOnly": true
 },
 {
  "id": "he-neilas-hasandal",
  "term": "ne'ilas hasandal",
  "variants": [],
  "he": "נעילת הסנדל",
  "def": "Wearing leather shoes, one of the prohibitions of Tisha B'Av and Yom Kippur.",
  "hebrewOnly": true
 },
 {
  "id": "he-kol-shekein-2",
  "term": "kol shekein",
  "variants": [],
  "he": "כל שכן",
  "def": "All the more so.",
  "hebrewOnly": true
 },
 {
  "id": "he-hamavdil",
  "term": "hamavdil",
  "variants": [],
  "he": "המבדיל",
  "def": "The blessing of Havdalah that distinguishes the holy from the ordinary.",
  "hebrewOnly": true
 },
 {
  "id": "he-pachos-mikshiur",
  "term": "pachos mikshiur",
  "variants": [],
  "he": "פחות מכשיעור",
  "def": "Less than the minimum quantity (for which one is liable).",
  "hebrewOnly": true
 },
 {
  "id": "he-peer",
  "term": "pe'er",
  "variants": [],
  "he": "פאר",
  "def": "Glory or splendor; Tefillin are called \"pe'er\".",
  "hebrewOnly": true
 },
 {
  "id": "he-aveilus-shel-yom",
  "term": "aveilus shel yom",
  "variants": [],
  "he": "אבלות של יום",
  "def": "The mourning of the day (of Tisha B'Av).",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-kiyumis",
  "term": "mitzvah kiyumis",
  "variants": [],
  "he": "מצוה קיומית",
  "def": "A mitzvah one fulfills by doing it, but which one is not obligated to pursue.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvah-chiyuvis",
  "term": "mitzvah chiyuvis",
  "variants": [],
  "he": "מצוה חיובית",
  "def": "An obligatory mitzvah, which one must actively fulfill.",
  "hebrewOnly": true
 },
 {
  "id": "he-tzarich",
  "term": "tzarich",
  "variants": [],
  "he": "צריך",
  "def": "Must; one needs to.",
  "hebrewOnly": true
 },
 {
  "id": "he-shetorasam-umanusam",
  "term": "shetorasam umanusam",
  "variants": [],
  "he": "שתורתם אומנתם",
  "def": "Those whose occupation is Torah study.",
  "hebrewOnly": true
 },
 {
  "id": "he-roshem",
  "term": "roshem",
  "variants": [],
  "he": "רושם",
  "def": "An impression.",
  "hebrewOnly": true
 },
 {
  "id": "he-shenitan-bsinai",
  "term": "shenitan b'Sinai",
  "variants": [],
  "he": "שניתן בסיני",
  "def": "That was given at Sinai.",
  "hebrewOnly": true
 },
 {
  "id": "he-rishon",
  "term": "rishon",
  "variants": [],
  "he": "ראשון",
  "def": "One of the Rishonim, the early halachic authorities.",
  "hebrewOnly": true
 },
 {
  "id": "he-onkelos",
  "term": "Onkelos",
  "variants": [],
  "he": "אונקלוס",
  "def": "The author of the standard Aramaic translation (Targum) of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-al-pi-ruach-hakodesh",
  "term": "al pi ruach hakodesh",
  "variants": [],
  "he": "על פי רוח הקודש",
  "def": "By means of divine inspiration.",
  "hebrewOnly": true
 },
 {
  "id": "he-targum-yerushalmi",
  "term": "Targum Yerushalmi",
  "variants": [],
  "he": "תרגום ירושלמי",
  "def": "The Jerusalem (Palestinian) Aramaic translation of the Torah.",
  "hebrewOnly": true
 },
 {
  "id": "he-shelah",
  "term": "Shelah",
  "variants": [],
  "he": "שלה",
  "def": "Rabbi Yeshayah Horowitz, author of Shnei Luchos HaBris.",
  "hebrewOnly": true
 },
 {
  "id": "he-bgeder-kriah",
  "term": "b'geder kriah",
  "variants": [],
  "he": "בגדר קריאה",
  "def": "In the category of reading.",
  "hebrewOnly": true
 },
 {
  "id": "he-bgeder-limud",
  "term": "b'geder limud",
  "variants": [],
  "he": "בגדר לימוד",
  "def": "In the category of study.",
  "hebrewOnly": true
 },
 {
  "id": "he-pesuchah-o-stumah",
  "term": "pesuchah o stumah",
  "variants": [],
  "he": "פתוחה או סתומה",
  "def": "An open or closed paragraph (of the Torah text).",
  "hebrewOnly": true
 },
 {
  "id": "he-udavid-kmar-avid",
  "term": "ud'avid k'mar avid",
  "variants": [],
  "he": "ודעביד כמר עביד",
  "def": "\"Whoever does like this master has done (properly)\" — either way is acceptable.",
  "hebrewOnly": true
 },
 {
  "id": "he-laomer",
  "term": "la'omer",
  "variants": [],
  "he": "לעומר",
  "def": "\"To the Omer\" — one version of the wording in the Sefirah count.",
  "hebrewOnly": true
 },
 {
  "id": "he-baomer",
  "term": "ba'omer",
  "variants": [],
  "he": "בעומר",
  "def": "\"Of the Omer\" — one version of the wording in the Sefirah count.",
  "hebrewOnly": true
 },
 {
  "id": "he-nuschaos",
  "term": "nuschaos",
  "variants": [],
  "he": "נוסחאות",
  "def": "Versions or textual readings.",
  "hebrewOnly": true
 },
 {
  "id": "he-btzibbur",
  "term": "b'tzibbur",
  "variants": [],
  "he": "בציבור",
  "def": "With the congregation.",
  "hebrewOnly": true
 },
 {
  "id": "he-zman",
  "term": "zman",
  "variants": [],
  "he": "זמן",
  "def": "The (proper) time.",
  "hebrewOnly": true
 },
 {
  "id": "he-birkas-hamapil",
  "term": "birkas hamapil",
  "variants": [],
  "he": "ברכת המפיל",
  "def": "The blessing recited before going to sleep.",
  "hebrewOnly": true
 },
 {
  "id": "he-ltzorech-sheinah",
  "term": "l'tzorech sheinah",
  "variants": [],
  "he": "לצורך שינה",
  "def": "For the sake of sleep.",
  "hebrewOnly": true
 },
 {
  "id": "he-shirah-bfeh",
  "term": "shirah b'feh",
  "variants": [],
  "he": "שירה בפה",
  "def": "Vocal song (singing without instruments).",
  "hebrewOnly": true
 },
 {
  "id": "he-maras-ayin",
  "term": "mar'as ayin",
  "variants": [],
  "he": "מראת עין",
  "def": "The appearance of wrongdoing in the eyes of onlookers.",
  "hebrewOnly": true
 },
 {
  "id": "he-zman-sefirah",
  "term": "zman sefirah",
  "variants": [],
  "he": "זמן ספירה",
  "def": "The period of the Sefirah (mourning) days.",
  "hebrewOnly": true
 },
 {
  "id": "he-mitzvos-einam-tzrichos-kavanah",
  "term": "mitzvos einam tzrichos kavanah",
  "variants": [],
  "he": "מצות אינם צריכים כוונה",
  "def": "The view that mitzvos do not require intent (to fulfill them).",
  "hebrewOnly": true
 },
 {
  "id": "he-kavanah-lhefech",
  "term": "kavanah l'hefech",
  "variants": [],
  "he": "כוונה להיפך",
  "def": "Intent to the contrary (not to fulfill the mitzvah).",
  "hebrewOnly": true
 },
{
 "id": "he-huktza-lmitzvaso",
 "term": "huktza l'mitzvaso",
 "variants": [],
 "he": "הוקצה למצותו",
 "def": "Designated and set aside for its mitzvah, rendering it prohibited for personal benefit.",
 "hebrewOnly": true
},
{
 "id": "he-shiur-hadlakah",
 "term": "shiur hadlakah",
 "variants": [],
 "he": "שיעור הדלקה",
 "def": "The required minimum duration of lighting (for Chanukah candles, at least half an hour).",
 "hebrewOnly": true
},
{
 "id": "he-shelo-bderech-bizayon",
 "term": "shelo b'derech bizayon",
 "variants": [],
 "he": "שלא בדרך בזיון",
 "def": "Not in a disrespectful or disgraceful manner.",
 "hebrewOnly": true
},
{
 "id": "he-pesulei-hamukdashin",
 "term": "pesulei hamukdashin",
 "variants": [],
 "he": "פסולי המוקדשין",
 "def": "Consecrated offerings that became disqualified and must be burned.",
 "hebrewOnly": true
},
{
 "id": "he-zos-chanukah",
 "term": "Zos Chanukah",
 "variants": [],
 "he": "זאת חנוכה",
 "def": "The eighth and final day of Chanukah, named for the Torah reading beginning 'Zos chanukas hamizbei'ach.'",
 "hebrewOnly": true
},
{
 "id": "he-shema-yavo-lyedei-takalah",
 "term": "shema yavo l'yedei takalah",
 "variants": [],
 "he": "שמא יבוא לידי תקלה",
 "def": "Lest one inadvertently come to a halachic pitfall or transgression.",
 "hebrewOnly": true
},
{
 "id": "he-hazmanah-lav-milsa-hi",
 "term": "hazmanah lav milsa hi",
 "variants": [],
 "he": "הזמנה לאו מילתא היא",
 "def": "Mere designation or preparation of an object for a mitzvah does not confer halachic status upon it.",
 "hebrewOnly": true
},
{
 "id": "he-sereifas-hashemen-vhapesilos",
 "term": "sereifas hashemen v'hapesilos",
 "variants": [],
 "he": "שריפת השמן והפתילות",
 "def": "The burning of the leftover Chanukah oil and wicks.",
 "hebrewOnly": true
},
{
 "id": "he-or-haganuz",
 "term": "Or HaGanuz",
 "variants": [],
 "he": "אור הגנוז",
 "def": "The hidden primordial spiritual light of Creation, reserved for the righteous.",
 "hebrewOnly": true
},
{
 "id": "he-sifrei-kabbalah-vchassidus",
 "term": "sifrei Kabbalah v'Chassidus",
 "variants": [],
 "he": "ספרי קבלה וחסידות",
 "def": "Works of Jewish mysticism (Kabbalah) and Chassidic thought.",
 "hebrewOnly": true
},
{
 "id": "he-maamad-brov-am",
 "term": "ma'amad b'rov am",
 "variants": [],
 "he": "מעמד ברוב עם",
 "def": "A public gathering or ceremony with a large crowd.",
 "hebrewOnly": true
},
{
 "id": "he-zemiros",
 "term": "zemiros",
 "variants": [],
 "he": "זמירות",
 "def": "Liturgical songs or hymns sung on Shabbos, Yom Tov, and festive occasions.",
 "hebrewOnly": true
},
{
 "id": "he-pirkei-tehillim",
 "term": "pirkei Tehillim",
 "variants": [],
 "he": "פרקי תהילים",
 "def": "Chapters of the Book of Psalms.",
 "hebrewOnly": true
},
{
 "id": "he-siddur-haarizal",
 "term": "Siddur HaArizal",
 "variants": [],
 "he": "סידור האריז״ל",
 "def": "The prayer book arranged according to the kabbalistic teachings of Rabbi Yitzchak Luria (the Arizal).",
 "hebrewOnly": true
},
{
 "id": "he-shemanim-ufesilos",
 "term": "shemanim u'fesilos",
 "variants": [],
 "he": "שמנים ופתילות",
 "def": "Oils and wicks (specifically those left over from the Chanukah menorah).",
 "hebrewOnly": true
},
{
 "id": "he-hadlakas-hamenorah",
 "term": "hadlakas hamenorah",
 "variants": [],
 "he": "הדלקת המנורה",
 "def": "The lighting of the menorah.",
 "hebrewOnly": true
},
{
 "id": "he-hachanah-lmitzvah",
 "term": "hachanah l'mitzvah",
 "variants": [],
 "he": "הכנה למצוה",
 "def": "Preparation for performing a mitzvah.",
 "hebrewOnly": true
},
{
 "id": "he-katan-bkamus",
 "term": "katan b'kamus",
 "variants": [],
 "he": "קטן בכמות",
 "def": "Small in quantity or size.",
 "hebrewOnly": true
},
{
 "id": "he-gadol-beichus",
 "term": "gadol b'eichus",
 "variants": [],
 "he": "גדול באיכות",
 "def": "Great in quality or significance.",
 "hebrewOnly": true
},
{
 "id": "he-mefis-mursa",
 "term": "mefis mursa",
 "variants": [],
 "he": "מפיס מורסא",
 "def": "Lancing or opening a boil or abscess (discussed in the laws of Shabbos).",
 "hebrewOnly": true
},
{
 "id": "he-pesach-opening",
 "term": "pesach",
 "variants": [],
 "he": "פתח",
 "def": "An opening or aperture (whose deliberate creation on Shabbos can violate Makeh B'Patish).",
 "hebrewOnly": true
},
{
 "id": "he-melacha-sheeinah-tzrichah-lgufah",
 "term": "melacha she'einah tzrichah l'gufah",
 "variants": [],
 "he": "מלאכה שאינה צריכה לגופה",
 "def": "A Shabbos labor performed for a purpose other than its primary intended function, generally prohibited Rabbinically.",
 "hebrewOnly": true
},
{
 "id": "he-bmakom-tzaar",
 "term": "b'makom tza'ar",
 "variants": [],
 "he": "במקום צער",
 "def": "In a situation involving physical pain or discomfort, where certain Rabbinic prohibitions were not imposed.",
 "hebrewOnly": true
},
{
 "id": "he-shelo-bmakom-tzaar",
 "term": "shelo b'makom tza'ar",
 "variants": [],
 "he": "שלא במקום צער",
 "def": "Not in a situation of pain or discomfort.",
 "hebrewOnly": true
},
{
 "id": "he-tzad-lhakel",
 "term": "tzad l'hakel",
 "variants": [],
 "he": "צד להקל",
 "def": "A halachic basis or angle for leniency.",
 "hebrewOnly": true
},
{
 "id": "he-mishum-chovel",
 "term": "mishum chovel",
 "variants": [],
 "he": "משום חובל",
 "def": "Because of the Shabbos prohibition of wounding (drawing blood).",
 "hebrewOnly": true
},
{
 "id": "he-shalom-zachor",
 "term": "Shalom Zachor",
 "variants": [],
 "he": "שלום זכר",
 "def": "The traditional Friday night gathering following the birth of a baby boy to welcome the newborn and console him.",
 "hebrewOnly": true
},
{
 "id": "he-yeshua-haben",
 "term": "Yeshua HaBen",
 "variants": [],
 "he": "ישוע הבן",
 "def": "A celebratory meal mentioned in the Talmud upon the birth of a son, thanking Hashem for his safe delivery.",
 "hebrewOnly": true
},
{
 "id": "he-derishah",
 "term": "Derishah",
 "variants": [],
 "he": "דרישה",
 "def": "Classic commentary on the Arba'ah Turim by Rabbi Yehoshua Falk (the Sema).",
 "hebrewOnly": true
},
{
 "id": "he-zechirah",
 "term": "zechirah",
 "variants": [],
 "he": "זכירה",
 "def": "Remembering or remembrance.",
 "hebrewOnly": true
},
{
 "id": "he-mashal",
 "term": "mashal",
 "variants": [],
 "he": "משל",
 "def": "A parable or allegory used to illustrate a Torah concept.",
 "hebrewOnly": true
},
{
 "id": "he-matronah",
 "term": "matronah",
 "variants": [],
 "he": "מטרונה",
 "def": "A queen or noblewoman, used in Midrashic parables.",
 "hebrewOnly": true
},
{
 "id": "he-briso-shel-avraham-avinu",
 "term": "briso shel Avraham Avinu",
 "variants": [],
 "he": "בריתו של אברהם אבינו",
 "def": "The covenant of Avraham our forefather, referring to circumcision (bris milah).",
 "hebrewOnly": true
},
{
 "id": "he-tzaddik",
 "term": "tzaddik",
 "variants": [],
 "he": "צדיק",
 "def": "A righteous person.",
 "hebrewOnly": true
},
{
 "id": "he-achdus",
 "term": "achdus",
 "variants": [],
 "he": "אחדות",
 "def": "Unity and harmony among people.",
 "hebrewOnly": true
},
{
 "id": "he-hodaah-lahakbh",
 "term": "hoda'ah laKadosh Baruch Hu",
 "variants": [],
 "he": "הודאה להקב״ה",
 "def": "Gratitude and thanksgiving to Hashem (the Holy One, Blessed be He).",
 "hebrewOnly": true
},
{
 "id": "he-terumas-hadeshen",
 "term": "Terumas HaDeshen",
 "variants": [],
 "he": "תרומת הדשן",
 "def": "Classic 15th-century halachic responsa by Rabbi Yisrael Isserlein.",
 "hebrewOnly": true
},
{
 "id": "he-nafka-minah",
 "term": "nafka minah",
 "variants": [],
 "he": "נפקא מינה",
 "def": "A practical halachic difference resulting from two explanations or opinions.",
 "hebrewOnly": true
},
{
 "id": "he-arbes",
 "term": "arbes",
 "variants": [],
 "he": "ארבעס",
 "def": "Chickpeas (originally peas in Yiddish), traditionally served at a Shalom Zachor.",
 "hebrewOnly": true
},
{
 "id": "he-olam-hagashmi",
 "term": "olam hagashmi",
 "variants": [],
 "he": "עולם הגשמי",
 "def": "The physical, material world.",
 "hebrewOnly": true
},
{
 "id": "he-kitniyos",
 "term": "kitniyos",
 "variants": [],
 "he": "קטניות",
 "def": "Legumes, such as peas, beans, and chickpeas.",
 "hebrewOnly": true
},
{
 "id": "he-otzar-dinim-uminhagim",
 "term": "Otzar Dinim uMinhagim",
 "variants": [],
 "he": "אוצר דינים ומנהגים",
 "def": "Encyclopedic reference work on Jewish laws and customs by Judah David Eisenstein.",
 "hebrewOnly": true
},
{
 "id": "he-peh",
 "term": "peh",
 "variants": [],
 "he": "פה",
 "def": "Mouth (numerical value 85).",
 "hebrewOnly": true
},
{
 "id": "he-os-bris-kodesh",
 "term": "os bris kodesh",
 "variants": [],
 "he": "אות ברית קודש",
 "def": "The sign of the holy covenant (circumcision).",
 "hebrewOnly": true
},
{
 "id": "he-bderech-tzachus",
 "term": "b'derech tzachus",
 "variants": [],
 "he": "בדרך צחות",
 "def": "In a clever, witty, or playful vein.",
 "hebrewOnly": true
},
{
 "id": "he-chumus",
 "term": "chumus",
 "variants": [],
 "he": "חומוס",
 "def": "Chickpeas (numerical value 120).",
 "hebrewOnly": true
},
{
 "id": "he-kuf-chaf",
 "term": "120 (kuf-chaf)",
 "variants": [],
 "he": "ק״כ",
 "def": "The Hebrew numerical value 120.",
 "hebrewOnly": true
},
{
 "id": "he-arichus-yamim",
 "term": "arichus yamim",
 "variants": [],
 "he": "אריכות ימים",
 "def": "Long life; longevity.",
 "hebrewOnly": true
},
{
 "id": "he-zal",
 "term": "z\"l",
 "variants": [],
 "he": "ז״ל",
 "def": "Zichrono livrachah ('of blessed memory'), an honorific for a deceased person.",
 "hebrewOnly": true
},
{
 "id": "he-vaad-arba-aratzos",
 "term": "Va'ad Arba Aratzos",
 "variants": [],
 "he": "ועד ארבע ארצות",
 "def": "The Council of Four Lands, the central governing body of Polish-Lithuanian Jewry (16th–18th centuries).",
 "hebrewOnly": true
},
{
 "id": "he-rema",
 "term": "Rema",
 "variants": [],
 "he": "רמ״א",
 "def": "Rabbi Moshe Isserles (1530–1572), author of the Ashkenazic glosses on the Shulchan Aruch.",
 "hebrewOnly": true
},
{
 "id": "he-lchatchilah-ulmehadrin",
 "term": "l'chatchilah u'l'mehadrin",
 "variants": [],
 "he": "לכתחילה ולמהדרין",
 "def": "In the ideal and most meticulous manner.",
 "hebrewOnly": true
},
{
 "id": "he-shevach-vhodaah",
 "term": "shevach v'hoda'ah",
 "variants": [],
 "he": "שבח והודאה",
 "def": "Praise and gratitude.",
 "hebrewOnly": true
}
];
  extra.forEach(function (e) { T.push(e); });
  HYEW.hebrewGlossary = {
"חנוכה": {
"id": "he-chanukah"
},
"ימים טובים": {
"id": "he-yamim-tovim"
},
"ספיקא דיומא": {
"id": "he-sefeika-dyoma"
},
"משום ספיקא דיומא": {
"id": "he-mishum-sefeika-dyoma"
},
"ארץ ישראל": {
"id": "he-eretz-yisrael"
},
"פסח": {
"id": "he-pesach"
},
"סוכות": {
"id": "he-sukkos"
},
"כסלו": {
"id": "he-kislev"
},
"מדאורייתא": {
"id": "he-midoraisa"
},
"מדרבנן": {
"id": "he-midrabbanan"
},
"אדר": {
"id": "he-adar"
},
"פורים": {
"id": "he-purim"
},
"ספק דרבנן לקולא": {
"id": "he-safek-drabbanan-lkula"
},
"ברית מילה": {
"id": "bris-milah"
},
"יונים": {
"id": "he-yevanim"
},
"נס": {
"id": "he-neis"
},
"נרות": {
"id": "he-neiros"
},
"בית הלל": {
"id": "he-beis-hillel"
},
"בית שמאי": {
"id": "he-beis-shammai"
},
"איסור הסתכלות": {
"id": "he-issur-histaklus"
},
"הר הבית": {
"id": "he-har-habayis"
},
"הסתכלות": {
"id": "he-histaklus"
},
"מעיקר הדין": {
"id": "he-meiikar-hadin"
},
"נסיון": {
"id": "he-nisayon"
},
"יוסף הצדיק": {
"id": "he-yosef-hatzaddik"
},
"ראשי תיבות": {
"id": "he-rashei-teivos"
},
"רמזים": {
"id": "he-remazim"
},
"חיזוק": {
"id": "he-chizuk"
},
"שמירת העיניים": {
"id": "he-shemiras-haeinayim"
},
"כוח התפילה": {
"id": "he-koach-hatefillah"
},
"רפואה שלימה": {
"id": "he-refuah-shleimah"
},
"סעודת הודאה": {
"id": "he-seudas-hodaah"
},
"תפילת הדרך": {
"id": "tefillas-haderech"
},
"ברכה": {
"id": "berachah"
},
"שמע קולנו": {
"id": "he-shema-koleinu"
},
"ספק": {
"id": "safek"
},
"שומע תפילה": {
"id": "he-shomea-tefillah"
},
"ברכה לבטלה": {
"id": "he-berachah-levatalah"
},
"שמש": {
"id": "he-shamash"
},
"מנורה": {
"id": "he-menorah"
},
"מנהג": {
"id": "minhag"
},
"מדורה": {
"id": "he-medurah"
},
"נוהגים העולם": {
"id": "he-nohagim-haolam"
},
"פסוק": {
"id": "pasuk"
},
"מצד הדין": {
"id": "he-mitzad-hadin"
},
"נרות חנוכה": {
"id": "he-neiros-chanukah"
},
"מצוה": {
"id": "mitzvah"
},
"מהדרין": {
"id": "he-mehadrin"
},
"מנורות": {
"id": "he-menoros"
},
"הלכות": {
"id": "he-halachos"
},
"יוצא": {
"id": "he-yotzei"
},
"ברכת המוציא": {
"id": "he-birchas-hamotzi"
},
"מראית עין": {
"id": "maris-ayin"
},
"קבלת שבת": {
"id": "he-kabbalas-shabbos"
},
"איסורים": {
"id": "he-issurim"
},
"שעת הדחק": {
"id": "he-shaas-hadchak"
},
"ציבור": {
"id": "he-tzibbur"
},
"תשמיש של חול": {
"id": "he-tashmish-shel-chol"
},
"תשמיש של קדושה": {
"id": "he-tashmish-shel-kedushah"
},
"שימוש בדרך עראי": {
"id": "he-shimush-bderech-arai"
},
"ביטול בשישים": {
"id": "he-bitul-bshishim"
},
"מחמיר": {
"id": "he-machmir"
},
"בעל נפש": {
"id": "he-baal-nefesh"
},
"כלי ראשון": {
"id": "kli-rishon"
},
"כלי שני": {
"id": "kli-sheini"
},
"תורה": {
"id": "he-torah"
},
"כשר": {
"id": "he-kasher"
},
"זצ\"ל": {
"id": "he-zt-l"
},
"שליט\"א": {
"id": "shlita"
},
"מין במינו": {
"id": "he-min-bmino"
},
"יבש ביבש": {
"id": "he-yavesh-byavesh"
},
"בטל ברוב": {
"id": "he-batel-brov"
},
"מין בשאינו מינו": {
"id": "he-min-bsheeino-mino"
},
"ביטול ברוב": {
"id": "he-bitul-brov"
},
"היתר": {
"id": "heter"
},
"ביטול": {
"id": "bitul"
},
"סעודת מצוה": {
"id": "he-seudas-mitzvah"
},
"חנוכת המזבח": {
"id": "he-chanukas-hamizbeach"
},
"ישיבות": {
"id": "he-yeshivos"
},
"משפחות": {
"id": "he-mishpachos"
},
"אתרוג": {
"id": "esrog"
},
"ברכות": {
"id": "he-berachos"
},
"מנהגים": {
"id": "he-minhagim"
},
"זריזין מקדימין למצוות": {
"id": "he-zerizin-makdimin-lmitzvos"
},
"פדיון הבן": {
"id": "pidyon-haben"
},
"פוסקים": {
"id": "he-poskim"
},
"נושא כלים": {
"id": "he-nosei-keilim"
},
"שקיעה": {
"id": "he-shekiah"
},
"פרסום המצוה": {
"id": "he-pirsum-hamitzvah"
},
"זריזין מקדימין": {
"id": "he-zerizin-makdimin"
},
"ברוב עם הדרת מלך": {
"id": "he-brov-am-hadras-melech"
},
"מכת בכורות": {
"id": "he-makas-bechoros"
},
"חצות הלילה": {
"id": "he-chatzos-halailah"
},
"נפקא מינא": {
"id": "he-nafka-mina"
},
"שבת": {
"id": "he-shabbos"
},
"פדיון": {
"id": "he-pidyon"
},
"מוציא שבת": {
"id": "he-motzaei-shabbos"
},
"שלא בזמנו": {
"id": "he-shelo-bizmano"
},
"שאלה": {
"id": "he-sheelah"
},
"בעלת תשובה": {
"id": "he-baalas-teshuvah"
},
"פסוקים": {
"id": "he-pesukim"
},
"בכור": {
"id": "he-bechor"
},
"מזוזות": {
"id": "he-mezuzos"
},
"מחלוקת": {
"id": "machlokes"
},
"רש\"י": {
"id": "he-rashi"
},
"רבינו תם": {
"id": "he-rabbeinu-tam"
},
"רמ\"א": {
"id": "he-rama"
},
"מזוזה": {
"id": "he-mezuzah"
},
"שיטות": {
"id": "he-shitos"
},
"פשרה": {
"id": "he-pesharah"
},
"מדקדק": {
"id": "he-medakdek"
},
"מנהג הספרדים": {
"id": "he-minhag-hasefaradim"
},
"אשכנזים": {
"id": "he-ashkenazim"
},
"לענין דינא": {
"id": "he-linyan-dina"
},
"שיטה": {
"id": "he-shitah"
},
"בזקופה": {
"id": "he-bizkufah"
},
"פסול": {
"id": "he-pasul"
},
"מנהג העולם": {
"id": "he-minhag-haolam"
},
"עיקר הדין": {
"id": "he-ikar-hadin"
},
"פרשיות": {
"id": "he-parshiyos"
},
"למעשה": {
"id": "he-lmaaseh"
},
"שלום בית": {
"id": "he-shlom-bayis"
},
"שלום": {
"id": "he-shalom"
},
"נר שבת": {
"id": "he-ner-shabbos"
},
"לכבוד שבת": {
"id": "he-lichvod-shabbos"
},
"כפול": {
"id": "he-kaful"
},
"עשרת הדברות": {
"id": "he-aseres-hadibros"
},
"תלמידי חכמים": {
"id": "he-talmidei-chachamim"
},
"פשט": {
"id": "he-peshat"
},
"נדה": {
"id": "he-niddah"
},
"הדלקת הנר": {
"id": "he-hadlakas-haner"
},
"רח\"ל": {
"id": "he-rachmana-litzlan"
},
"אשה": {
"id": "he-ishah"
},
"נדר": {
"id": "he-neder"
},
"ליל שבת": {
"id": "he-leil-shabbos"
},
"קולות": {
"id": "he-kulos"
},
"חומרות": {
"id": "he-chumros"
},
"טבילה במקוה": {
"id": "he-tevilah-bmikvah"
},
"הדלקת הנרות": {
"id": "he-hadlakas-haneiros"
},
"חז\"ל": {
"id": "chazal"
},
"הדלקת נרות": {
"id": "he-hadlakas-neiros"
},
"תפילה בציבור": {
"id": "he-tefillah-btzibbur"
},
"ואהבת לרעך כמוך": {
"id": "he-vahavta-lreacha-kamocha"
},
"והלכת בדרכיו": {
"id": "he-vhalachta-bidrachav"
},
"הכנסת אורחים": {
"id": "he-hachnasas-orchim"
},
"חשיבות": {
"id": "he-chashivus"
},
"מזבח": {
"id": "he-mizbeach"
},
"בית המקדש": {
"id": "he-beis-hamikdash"
},
"קרבנות": {
"id": "he-korbanos"
},
"אברהם אבינו": {
"id": "he-avraham-avinu"
},
"הקב\"ה": {
"id": "he-hakadosh-baruch-hu"
},
"שכינה": {
"id": "he-shechinah"
},
"רבונו של עולם": {
"id": "he-ribono-shel-olam"
},
"פני השכינה": {
"id": "he-pnei-hashechinah"
},
"רשות הרבים": {
"id": "he-reshus-harabim"
},
"שולחן ערוך": {
"id": "shulchan-aruch"
},
"טעם כעיקר": {
"id": "he-taam-kikar"
},
"כזית": {
"id": "kezayis"
},
"כביצה": {
"id": "he-kbeitzah"
},
"ברכה אחרונה": {
"id": "berachah-acharonah"
},
"אכילת מצה": {
"id": "he-achilas-matzah"
},
"ביטול איסור לכתחילה": {
"id": "he-bitul-issur-lchatchilah"
},
"פי שישים": {
"id": "he-pi-shishim"
},
"מבטלים איסור לכתחילה": {
"id": "he-mevatlim-issur-lchatchilah"
},
"חושן משפט": {
"id": "he-choshen-mishpat"
},
"ירושלים": {
"id": "he-yerushalayim"
},
"סעודה": {
"id": "he-seudah"
},
"טרף": {
"id": "he-tareif"
},
"פסק": {
"id": "psak"
},
"זכותים": {
"id": "he-zechuyos"
},
"ברית": {
"id": "he-bris"
},
"מבול": {
"id": "he-mabul"
},
"השבת אבידה": {
"id": "he-hashavas-aveidah"
},
"עכו\"ם": {
"id": "he-akum"
},
"חילול השם": {
"id": "he-chillul-hashem"
},
"קידוש השם": {
"id": "he-kiddush-hashem"
},
"יהודי": {
"id": "he-yehudi"
},
"איד": {
"id": "he-yid"
},
"אידין": {
"id": "he-yidden"
},
"תפילין": {
"id": "he-tefillin"
},
"קריעה": {
"id": "he-kriah"
},
"מקום המקדש": {
"id": "he-mekom-hamikdash"
},
"יום טוב": {
"id": "yom-tov"
},
"חול המועד": {
"id": "chol-hamoed"
},
"צער": {
"id": "he-tzaar"
},
"אבילות": {
"id": "aveilus"
},
"ראש חודש": {
"id": "rosh-chodesh"
},
"ערב שבת": {
"id": "erev-shabbos"
},
"חצות": {
"id": "he-chatzos"
},
"בגדי שבת": {
"id": "he-bigdei-shabbos"
},
"חורבן בית המקדש": {
"id": "he-churban-beis-hamikdash"
},
"תפילות": {
"id": "he-tefillos"
},
"שמים": {
"id": "he-shamayim"
},
"קודש הקדשים": {
"id": "he-kodesh-hakodashim"
},
"מתמיד": {
"id": "he-masmid"
},
"מקום קדוש": {
"id": "he-makom-kadosh"
},
"חזרת הש\"ץ": {
"id": "he-chazaras-hashatz"
},
"ראש השנה": {
"id": "he-rosh-hashanah"
},
"יום כיפור": {
"id": "he-yom-kippur"
},
"גדולי אחרונים": {
"id": "he-gedolei-acharonim"
},
"מקפיד": {
"id": "he-makpid"
},
"חומרא בעלמא": {
"id": "he-chumra-balma"
},
"שמונה עשרה": {
"id": "shemoneh-esrei"
},
"חזן": {
"id": "chazzan"
},
"תפילה": {
"id": "tefillah"
},
"כהן": {
"id": "kohen"
},
"קרבן": {
"id": "he-korban"
},
"הנהגה": {
"id": "he-hanhagah"
},
"תלמידים": {
"id": "he-talmidim"
},
"ספרדים": {
"id": "he-sefaradim"
},
"קדושה": {
"id": "he-kedushah"
},
"מודים דרבנן": {
"id": "he-modim-drabbanan"
},
"המחמיר תבוא עליו ברכה": {
"id": "he-hamachmir-tavo-alav-berachah"
},
"ימים נוראים": {
"id": "he-yamim-noraim"
},
"פיוטים": {
"id": "he-piyutim"
},
"פיוט": {
"id": "he-piyut"
},
"לכתחילה": {
"id": "lchatchilah"
},
"ראיה": {
"id": "he-raayah"
},
"ווידוי": {
"id": "he-vidui"
},
"ר\"ה": {
"id": "he-rosh-hashanah-2"
},
"יו\"כ": {
"id": "he-yom-kippur-2"
},
"יצא שכרו בהפסדו": {
"id": "he-yatza-secharo-bhefsedo"
},
"ארון הקודש": {
"id": "he-aron-hakodesh"
},
"גדול הדור": {
"id": "he-gadol-hador"
},
"גדולי הדור": {
"id": "he-gedolei-hador"
},
"חוצפא": {
"id": "he-chutzpah"
},
"שופר": {
"id": "he-shofar"
},
"בעל תוקע": {
"id": "he-baal-tokea"
},
"חודש אלול": {
"id": "he-chodesh-elul"
},
"ערב ראש השנה": {
"id": "he-erev-rosh-hashanah"
},
"תשובה": {
"id": "he-teshuvah"
},
"מן התורה": {
"id": "he-min-hatorah"
},
"שטן": {
"id": "he-satan"
},
"זכרון תרועה": {
"id": "he-zichron-teruah"
},
"אלול": {
"id": "he-elul"
},
"מנהג אשכנז": {
"id": "he-minhag-ashkenaz"
},
"תקיעות": {
"id": "he-tekios"
},
"יהי רצון": {
"id": "he-yehi-ratzon"
},
"עבירות": {
"id": "he-aveiros"
},
"סימנא מילתא היא": {
"id": "he-simana-milsa-hi"
},
"סימנה מילתא היא": {
"id": "he-simana-milsa-hi-2"
},
"ראשונים": {
"id": "rishonim"
},
"גאונים": {
"id": "he-geonim"
},
"תורה שבכתב": {
"id": "he-torah-shebichsav"
},
"תורה שבעל פה": {
"id": "he-torah-shebal-peh"
},
"גמרא": {
"id": "gemara"
},
"סגולה": {
"id": "he-segulah"
},
"התעוררות": {
"id": "he-hisorerus"
},
"עת רחמים": {
"id": "he-eis-rachamim"
},
"סימן טוב": {
"id": "he-siman-tov"
},
"שנה טובה ומתוקה": {
"id": "he-shanah-tovah-umesukah"
},
"חיוב": {
"id": "he-chiyuv"
},
"חזקה": {
"id": "he-chazakah"
},
"תולעים": {
"id": "he-tolaim"
},
"חידוש": {
"id": "he-chiddush"
},
"אותיות": {
"id": "he-osiyos"
},
"נוטריקון": {
"id": "he-notarikon"
},
"שומר דירת ישראל": {
"id": "he-shomer-diras-yisrael"
},
"רבש\"ע": {
"id": "he-ribono-shel-olam-2"
},
"כלל ישראל": {
"id": "he-klal-yisrael"
},
"שמירה": {
"id": "he-shemirah"
},
"קנאים": {
"id": "he-kanaim"
},
"נרות שבת": {
"id": "he-neiros-shabbos"
},
"בואי כלה": {
"id": "he-boi-kallah"
},
"מזמור שיר ליום השבת": {
"id": "he-mizmor-shir-lyom-hashabbos"
},
"דווקא": {
"id": "he-davka"
},
"דוקא": {
"id": "he-davka-2"
},
"מליחה": {
"id": "he-melichah"
},
"אחרונים": {
"id": "acharonim"
},
"שיעור": {
"id": "shiur"
},
"שישים": {
"id": "he-shishim"
},
"איסור מלאכה": {
"id": "he-issur-melachah"
},
"מנחה": {
"id": "he-minchah"
},
"נידון": {
"id": "he-niddon"
},
"איסור דרבנן": {
"id": "he-issur-drabbanan"
},
"כבוד שבת": {
"id": "he-kevod-shabbos"
},
"חילול שבת": {
"id": "he-chillul-shabbos"
},
"ציצית": {
"id": "he-tzitzis"
},
"חידושי תורה": {
"id": "he-chiddushei-torah"
},
"שיר השירים": {
"id": "he-shir-hashirim"
},
"שמירת שבת": {
"id": "he-shemiras-shabbos"
},
"זכות": {
"id": "zechus"
},
"סעודת שלישית": {
"id": "he-seudah-shelishis"
},
"מחשבה": {
"id": "he-machshavah"
},
"חורבן": {
"id": "he-churban"
},
"בתי מקדש": {
"id": "he-batei-mikdash"
},
"משכן": {
"id": "he-mishkan"
},
"רחמים": {
"id": "he-rachamim"
},
"סניגור": {
"id": "he-saneigor"
},
"כביכול": {
"id": "he-kiveyachol"
},
"כבוד": {
"id": "he-kavod"
},
"ישיבה": {
"id": "he-yeshivah"
},
"ביחידות": {
"id": "he-byechidus"
},
"בית מדרש": {
"id": "he-beis-midrash"
},
"בתי מדרש": {
"id": "he-batei-midrash"
},
"בחור": {
"id": "he-bachur"
},
"הצלה": {
"id": "he-hatzalah"
},
"בזכות": {
"id": "he-bizchus"
},
"ישועות": {
"id": "he-yeshuos"
},
"גדרים": {
"id": "he-gedarim"
},
"זכר לחורבן": {
"id": "he-zecher-lchurban"
},
"גלות": {
"id": "he-galus"
},
"אמה על אמה": {
"id": "he-amah-al-amah"
},
"בני ברק": {
"id": "he-bnei-brak"
},
"תקנה": {
"id": "he-takanah"
},
"תקנות": {
"id": "he-takanos"
},
"שם השם": {
"id": "he-shem-hashem"
},
"סידור": {
"id": "he-siddur"
},
"סידורים": {
"id": "he-siddurim"
},
"שם הוי\"ה": {
"id": "he-shem-havayah"
},
"יודין": {
"id": "he-yudin"
},
"סוף פסוק": {
"id": "he-sof-pasuk"
},
"ר\"ח אב": {
"id": "he-rosh-chodesh-av"
},
"ט' באב": {
"id": "he-tishah-bav"
},
"תשעה באב": {
"id": "he-tishah-bav-2"
},
"י' באב": {
"id": "he-yud-av"
},
"אינו יהודי": {
"id": "he-eino-yehudi"
},
"אינו יהודים": {
"id": "he-einam-yehudim"
},
"ערב ראש חודש": {
"id": "he-erev-rosh-chodesh"
},
"שבעה נקיים": {
"id": "he-shivah-nekiyim"
},
"סעודות מצוה": {
"id": "he-seudos-mitzvah"
},
"איסור כיבוס": {
"id": "he-issur-kibus"
},
"שבת חזון": {
"id": "he-shabbos-chazon"
},
"בגדים חדשים": {
"id": "he-begadim-chadashim"
},
"שמחה יתירה": {
"id": "he-simchah-yeseirah"
},
"פוסקי זמנינו": {
"id": "he-poskei-zmaneini"
},
"עזרא הסופר": {
"id": "he-ezra-hasofer"
},
"ברכת שהחינו": {
"id": "he-birchas-shehecheyanu"
},
"השקפה": {
"id": "hashkafah"
},
"מוקצה": {
"id": "muktzeh"
},
"מוקצה מחמת גופו": {
"id": "he-muktzeh-machmas-gufo"
},
"שו\"ת": {
"id": "he-sheeilos-uteshuvos"
},
"טלטול בגופו": {
"id": "he-tiltul-bgufo"
},
"כלאחר יד": {
"id": "he-kilachar-yad"
},
"גרף של רעי": {
"id": "he-graf-shel-rei"
},
"כבוד הבריות": {
"id": "he-kevod-habriyos"
},
"בהיתר": {
"id": "he-bheter"
},
"בסיס לדבר האסור": {
"id": "he-basis-ldavar-haasur"
},
"מים אחרונים": {
"id": "he-mayim-acharonim"
},
"ברכת המזון": {
"id": "birchas-hamazon"
},
"היסח הדעת": {
"id": "he-hesech-hadaas"
},
"שיר המעלות": {
"id": "he-shir-hamaalos"
},
"על נהרות בבל": {
"id": "he-al-naharos-bavel"
},
"כלי": {
"id": "he-kli"
},
"כלים": {
"id": "he-keilim"
},
"טבילה": {
"id": "he-tevilah"
},
"טבילת כלים": {
"id": "tevilas-keilim"
},
"טובל": {
"id": "he-tovel"
},
"מורה הוראה": {
"id": "he-moreh-horaah"
},
"בדיעבד": {
"id": "bdieved"
},
"אבות מלאכות": {
"id": "he-avos-melachos"
},
"מוחק": {
"id": "he-mochek"
},
"חכמים": {
"id": "he-chachamim"
},
"גזירת חז\"ל": {
"id": "he-gezeiras-chazal"
},
"אסור": {
"id": "he-assur"
},
"מותר": {
"id": "he-mutar"
},
"דרך אכילה": {
"id": "he-derech-achilah"
},
"פסיק רישא": {
"id": "psik-reisha"
},
"דרך קילקול": {
"id": "he-derech-kilkul"
},
"כותב": {
"id": "he-kosev"
},
"כוונה": {
"id": "kavanah"
},
"לא תלבש": {
"id": "he-lo-silbash"
},
"חתונה": {
"id": "he-chasunah"
},
"משגיח רוחני": {
"id": "he-mashgiach-ruchani"
},
"נפקא מינות": {
"id": "he-nafka-minos"
},
"ספירה": {
"id": "he-sefirah"
},
"מנין מצומצם": {
"id": "he-minyan-metzumtzam"
},
"משמח חתן וכלה": {
"id": "he-mesameach-chassan-vkallah"
},
"קולא": {
"id": "kula"
},
"שבע ברכות": {
"id": "he-sheva-berachos"
},
"עניוות": {
"id": "he-anivus"
},
"מזל טוב": {
"id": "he-mazal-tov"
},
"שמחת חתן וכלה": {
"id": "he-simchas-chassan-vkallah"
},
"חתן": {
"id": "he-chassan"
},
"כלה": {
"id": "he-kallah"
},
"מלמד זכות": {
"id": "he-melamed-zechus"
},
"מנין": {
"id": "minyan"
},
"פריצות": {
"id": "he-pritzus"
},
"בכוונה": {
"id": "he-bchavanah"
},
"גויים": {
"id": "he-goyim"
},
"גוי": {
"id": "he-goy"
},
"טלית": {
"id": "he-tallis"
},
"מחיצה": {
"id": "he-mechitzah"
},
"מקום קבוע לתפילה": {
"id": "he-makom-kavua-ltefillah"
},
"מקום תפילה": {
"id": "he-mekom-tefillah"
},
"עבודה שבלב": {
"id": "he-avodah-shebalev"
},
"רמב\"ם": {
"id": "he-rambam"
},
"הלכות תפילה": {
"id": "he-hilchos-tefillah"
},
"עומד לפני המלך": {
"id": "he-omed-lifnei-hamelech"
},
"מתפלל": {
"id": "he-mispallel"
},
"פיקוח נפש": {
"id": "pikuach-nefesh"
},
"אוכל בשוק": {
"id": "he-ochel-bashuk"
},
"קידושין": {
"id": "he-kiddushin"
},
"חופה": {
"id": "chuppah"
},
"פסול לעדות": {
"id": "he-pasul-leidus"
},
"אמן": {
"id": "he-amen"
},
"קדיש": {
"id": "kaddish"
},
"עבודת הקודש": {
"id": "he-avodas-hakodesh"
},
"לימוד התורה": {
"id": "he-limud-hatorah"
},
"בית הכנסת": {
"id": "he-beis-haknesses"
},
"בית הכנסת קבוע": {
"id": "he-beis-haknesses-kavua"
},
"שליח ציבור": {
"id": "he-sheliach-tzibbur"
},
"גבאי": {
"id": "he-gabbai"
},
"גבאים": {
"id": "he-gabbaim"
},
"לבטלה": {
"id": "he-levatalah"
},
"פרשת השבוע": {
"id": "he-parshas-hashavua"
},
"שנים מקרא": {
"id": "he-shnayim-mikra"
},
"פרשה": {
"id": "he-parshah"
},
"כקורא עם הציבור": {
"id": "he-kkorei-im-hatzibbur"
},
"שמו\"ת": {
"id": "he-shnayim-mikra-vechad-targum"
},
"הושענא רבה": {
"id": "he-hoshana-rabbah"
},
"שמיני עצרת": {
"id": "he-shemini-atzeres"
},
"זמן המצוה מן המובחר": {
"id": "he-zman-hamitzvah-min-hamuvchar"
},
"ל\"ט מלאכות": {
"id": "he-lamed-tes-melachos"
},
"מלאכות": {
"id": "he-melachos"
},
"חורש": {
"id": "he-choresh"
},
"לש": {
"id": "he-lash"
},
"מקלקל": {
"id": "he-mekalkel"
},
"מוצאי שבת": {
"id": "motzaei-shabbos"
},
"הבדלה": {
"id": "havdalah"
},
"עץ הדעת": {
"id": "he-eitz-hadaas"
},
"קודש": {
"id": "he-kodesh"
},
"חול": {
"id": "he-chol"
},
"נחש": {
"id": "he-nachash"
},
"חוה": {
"id": "he-chavah"
},
"קדושת שבת": {
"id": "he-kedushas-shabbos"
},
"נשים": {
"id": "he-nashim"
},
"מוצש\"ק": {
"id": "he-motzaei-shabbos-kodesh"
},
"בורא פרי הגפן": {
"id": "he-borei-pri-hagafen"
},
"כוס של הבדלה": {
"id": "he-kos-shel-havdalah"
},
"כוס הבדלה": {
"id": "he-kos-havdalah"
},
"חמר מדינה": {
"id": "he-chamar-medinah"
},
"יין": {
"id": "he-yayin"
},
"מנהג ישראל": {
"id": "he-minhag-yisrael"
},
"זכר": {
"id": "he-zecher"
},
"שתי הלחם": {
"id": "he-shtei-halechem"
},
"שבועות": {
"id": "he-shavuos"
},
"בשר": {
"id": "he-basar"
},
"הלכות כשרות": {
"id": "he-hilchos-kashrus"
},
"שחיטה": {
"id": "he-shechitah"
},
"חלבי": {
"id": "milchig"
},
"בשרי": {
"id": "fleishig"
},
"מדרש": {
"id": "he-midrash"
},
"משה רבינו": {
"id": "he-moshe-rabbeinu"
},
"מלאכים": {
"id": "he-malachim"
},
"הר סיני": {
"id": "he-har-sinai"
},
"סיום": {
"id": "he-siyum"
},
"גמר מצוה": {
"id": "he-gemar-mitzvah"
},
"ספירת העומר": {
"id": "he-sefiras-haomer"
},
"תיקון ליל שבועות": {
"id": "he-tikkun-leil-shavuos"
},
"מנהג המקום": {
"id": "he-minhag-hamakom"
},
"יוהרא": {
"id": "he-yuhara"
},
"מתן תורה": {
"id": "he-matan-torah"
},
"מים מגולים": {
"id": "he-mayim-megulim"
},
"משקים מגולים": {
"id": "he-mashkim-megulim"
},
"דינים": {
"id": "he-dinim"
},
"מכת מרדות": {
"id": "he-makas-mardus"
},
"לא פלוג": {
"id": "he-lo-plug"
},
"גזירה": {
"id": "he-gezeirah"
},
"נחשים": {
"id": "he-nechashim"
},
"תקנת חז\"ל": {
"id": "he-takanas-chazal"
},
"מעיקר הלכה": {
"id": "he-meiikar-hahalacha"
},
"מיקל": {
"id": "he-meikil"
},
"חמירה סכנתא מאיסורא": {
"id": "he-chamira-sakanta-meiisura"
},
"חמירה סכנתא מאיסורה": {
"id": "he-chamira-sakanta-meiisura-2"
},
"זהיר": {
"id": "he-zahir"
},
"נטילת ידים": {
"id": "netilas-yadayim"
},
"לינת לילה": {
"id": "he-linas-lailah"
},
"שמחות": {
"id": "he-semachos"
},
"תחנון": {
"id": "he-tachanun"
},
"פסח שני": {
"id": "he-pesach-sheini"
},
"קרבן פסח": {
"id": "he-korban-pesach"
},
"י\"ד ניסן": {
"id": "he-yud-daled-nissan"
},
"אייר": {
"id": "he-iyar"
},
"טומאה": {
"id": "he-tumah"
},
"מתנגדים": {
"id": "he-misnagdim"
},
"חסידים": {
"id": "he-chassidim"
},
"תענית בה\"ב": {
"id": "he-taanis-bahab"
},
"מגילת תענית": {
"id": "he-megillas-taanis"
},
"פסחא זעירא": {
"id": "he-pascha-zeira"
},
"גר": {
"id": "he-ger"
},
"רגל בפני עצמה": {
"id": "he-regel-bifnei-atzmah"
},
"שבעת ימי תשלומים": {
"id": "he-shivas-yemei-tashlumin"
},
"גישמאק": {
"id": "he-geshmek"
},
"מנינים": {
"id": "he-minyanim"
},
"מתפללים": {
"id": "he-mispalelim"
},
"שחרית": {
"id": "he-shacharis"
},
"יום חופתו": {
"id": "he-yom-chupaso"
},
"שבעת ימי המילואים": {
"id": "he-shivas-yemei-hamiluim"
},
"חודש ניסן": {
"id": "he-chodesh-nissan"
},
"ביצה": {
"id": "he-beitzah"
},
"לשון הקודש": {
"id": "he-lashon-hakodesh"
},
"משניות": {
"id": "he-mishnayos"
},
"מסכת ביצה": {
"id": "he-maseches-beitzah"
},
"סכינים": {
"id": "he-sakinim"
},
"נעיצה בקרקע": {
"id": "he-neitzah-bkarka"
},
"מסורה": {
"id": "mesorah"
},
"מסקנה": {
"id": "he-maskanah"
},
"עופות": {
"id": "he-ofos"
},
"שוחט": {
"id": "he-shochet"
},
"עוף": {
"id": "he-of"
},
"ביצים": {
"id": "he-beitzim"
},
"כשרות": {
"id": "kashrus"
},
"חג": {
"id": "he-chag"
},
"ברכת הפטרה": {
"id": "he-birchas-haftarah"
},
"הלל שלם": {
"id": "he-hallel-shalem"
},
"חצי הלל": {
"id": "he-chatzi-hallel"
},
"בעל תפילה": {
"id": "he-baal-tefillah"
},
"שמע ישראל": {
"id": "he-shema-yisrael"
},
"ערב פסח": {
"id": "he-erev-pesach"
},
"קצח": {
"id": "he-ketzach"
},
"כלי זכוכית": {
"id": "he-kli-zechuchis"
},
"נאמנות": {
"id": "he-neemanus"
},
"מחלוקת הפוסקים": {
"id": "he-machlokes-haposkim"
},
"איתחזק איסורא": {
"id": "he-ischazek-issura"
},
"סוגיא": {
"id": "he-sugya"
},
"זיעה": {
"id": "he-zeiah"
},
"יד סולדת בו": {
"id": "he-yad-soledes-bo"
},
"ברכת האילנות": {
"id": "he-birchas-hailanos"
},
"ברכה האילנות": {
"id": "he-birchas-hailanos-2"
},
"ברכות הראייה": {
"id": "he-birchos-hareiyah"
},
"ברכות הרואה": {
"id": "he-birchos-haroeh"
},
"בר מצוה": {
"id": "he-bar-mitzvah"
},
"לשון רבים": {
"id": "he-lashon-rabim"
},
"אילן": {
"id": "he-ilan"
},
"הידור מצוה": {
"id": "he-hiddur-mitzvah"
},
"מגילה": {
"id": "he-megillah"
},
"מגילות": {
"id": "he-megillos"
},
"חומש": {
"id": "he-chumash"
},
"הלל": {
"id": "he-hallel"
},
"בעל קורא": {
"id": "he-baal-korei"
},
"הידורים": {
"id": "he-hiddurim"
},
"המן": {
"id": "he-haman"
},
"לשמה": {
"id": "he-lishmah"
},
"ספר תורה": {
"id": "he-sefer-torah"
},
"מהודר": {
"id": "he-mehudar"
},
"קיום המצוה": {
"id": "he-kiyum-hamitzvah"
},
"כבוד מצוה": {
"id": "he-kevod-mitzvah"
},
"שמחה": {
"id": "he-simchah"
},
"צדיקים": {
"id": "he-tzaddikim"
},
"משנכנס אדר מרבים בשמחה": {
"id": "he-mishenichnas-adar-marbim-bsimchah"
},
"צדוק הדין": {
"id": "he-tzidduk-hadin"
},
"חודש אדר": {
"id": "he-chodesh-adar"
},
"הודאה": {
"id": "he-hodaah"
},
"שהכל": {
"id": "shehakol"
},
"שהכל נהיה בדברו": {
"id": "he-shehakol-nihyah-bidvaro"
},
"בורא פרי העץ": {
"id": "he-borei-pri-haeitz"
},
"מחבר": {
"id": "he-mechaber"
},
"רשב\"א": {
"id": "he-rashba"
},
"רא\"ש": {
"id": "he-rosh"
},
"הכרת הטוב": {
"id": "he-hakaras-hatov"
},
"אונן": {
"id": "he-onen"
},
"פטור ממצות": {
"id": "he-patur-mimitzvos"
},
"תענית אסתר": {
"id": "he-taanis-esther"
},
"קריאת המגילה": {
"id": "he-krias-hamegillah"
},
"מקוה": {
"id": "mikvah"
},
"סאה": {
"id": "he-seah"
},
"מקוואת": {
"id": "he-mikvaos"
},
"טבילת עזרא": {
"id": "he-tevilas-ezra"
},
"חציצה": {
"id": "he-chatzitzah"
},
"חציצה דרבנן": {
"id": "he-chatzitzah-drabbanan"
},
"בשעת הדחק": {
"id": "he-bishas-hadchak"
},
"נפלאות הבורא": {
"id": "he-niflaos-haborei"
},
"מפקיר": {
"id": "he-mafkir"
},
"שומרי שבת": {
"id": "he-shomrei-shabbos"
},
"עצות": {
"id": "he-eitzos"
},
"הלכה למעשה": {
"id": "he-halachah-lmaaseh"
},
"שם ומלכות": {
"id": "he-shem-umalchus"
},
"גן עדן": {
"id": "he-gan-eden"
},
"חולה": {
"id": "he-choleh"
},
"עניים": {
"id": "he-aniyim"
},
"עני": {
"id": "he-ani"
},
"רופא": {
"id": "he-rofeh"
},
"ברכת רפאינו": {
"id": "he-birchas-refaeinu"
},
"שלום עליכם": {
"id": "he-shalom-aleichem"
},
"עליכם שלום": {
"id": "he-aleichem-shalom"
},
"קידוש לבנה": {
"id": "kiddush-levanah"
},
"לבנה": {
"id": "he-levanah"
},
"אור הלבנה": {
"id": "he-or-halevanah"
},
"ששת ימי הבראשית": {
"id": "he-sheshes-yemei-bereishis"
},
"רשעים": {
"id": "he-reshaim"
},
"רשע": {
"id": "he-rasha"
},
"ייאוש": {
"id": "he-yeiush"
},
"קידוש החודש": {
"id": "he-kiddush-hachodesh"
},
"ירא שמים": {
"id": "he-yerei-shamayim"
},
"ליבון": {
"id": "libun"
},
"ליבון קל": {
"id": "he-libun-kal"
},
"משנה ברורה": {
"id": "mishnah-berurah"
},
"סתם יינם": {
"id": "he-stam-yeinam"
},
"הכשר": {
"id": "hechsher"
},
"פריעה": {
"id": "he-periah"
},
"פריעה בציפורן": {
"id": "he-periah-btziporen"
},
"כהן גדול": {
"id": "he-kohen-gadol"
},
"סנדק": {
"id": "he-sandak"
},
"קטורת": {
"id": "he-ketores"
},
"תגים": {
"id": "he-tagim"
},
"קידוש": {
"id": "kiddush"
},
"כהנים": {
"id": "he-kohanim"
},
"עזרה": {
"id": "he-azarah"
},
"מוהל": {
"id": "he-mohel"
},
"אבי הבן": {
"id": "he-avi-haben"
},
"איסור רחיצה": {
"id": "he-issur-rechitzah"
},
"לתענוג": {
"id": "he-ltaanug"
},
"זכות המצוה": {
"id": "he-zechus-hamitzvah"
},
"אליהו הנביא": {
"id": "he-eliyahu-hanavi"
},
"בשעת הברית": {
"id": "he-bishas-habris"
},
"אזמל": {
"id": "he-izmel"
},
"גימטריא": {
"id": "he-gematria"
},
"מילה": {
"id": "he-milah"
},
"דוד המלך": {
"id": "he-david-hamelech"
},
"מתכת": {
"id": "he-mateches"
},
"סכין": {
"id": "he-sakin"
},
"אסמכוה אקרא": {
"id": "he-asmechuh-akra"
},
"על פי סוד": {
"id": "he-al-pi-sod"
},
"מוקצה מחמת חסרון כיס": {
"id": "he-muktzeh-machmas-chesron-kis"
},
"הלכות שבת": {
"id": "he-hilchos-shabbos"
},
"זה קלי ואנוהו": {
"id": "he-zeh-keili-vanveihu"
},
"ברית קודש": {
"id": "he-bris-kodesh"
},
"צדקה": {
"id": "tzedakah"
},
"האדם נפעל כפי פעולותיו": {
"id": "he-haadam-nifal-kfi-peulosav"
},
"החיצוניות מעורר את הפנימיות": {
"id": "he-hachitzoniyus-meorer-es-hapnimiyus"
},
"פעמים רבות": {
"id": "he-peamim-rabos"
},
"נשמה": {
"id": "he-neshamah"
},
"תקנת עזרא": {
"id": "he-takanas-ezra"
},
"סוכר": {
"id": "he-sukar"
},
"מידות טובות": {
"id": "he-midos-tovos"
},
"חברה קדישה": {
"id": "he-chevra-kadisha"
},
"נר איש וביתו": {
"id": "he-ner-ish-uveiso"
},
"נר חנוכה": {
"id": "he-ner-chanukah"
},
"פרסומי מצוה": {
"id": "he-pirsumei-mitzvah"
},
"מקדש מעט": {
"id": "he-mikdash-meat"
},
"ערבות": {
"id": "he-arvus"
},
"קבוע": {
"id": "he-kavua"
},
"מצוה מן המובחר": {
"id": "he-mitzvah-min-hamuvchar"
},
"שעוה": {
"id": "he-shaavah"
},
"הדלקה עושה מצוה": {
"id": "he-hadlakah-osah-mitzvah"
},
"הידור": {
"id": "he-hiddur"
},
"זכר למקדש": {
"id": "he-zecher-lamikdash"
},
"בזיון": {
"id": "he-bizayon"
},
"שמן": {
"id": "he-shemen"
},
"מסירת נפש": {
"id": "he-mesiras-nefesh"
},
"משחק בקוביא": {
"id": "he-mesachek-bkuvya"
},
"כשר לעדות": {
"id": "he-kasher-leidus"
},
"שבת חנוכה": {
"id": "he-shabbos-chanukah"
},
"נס חנוכה": {
"id": "he-neis-chanukah"
},
"נס גדול היה שם": {
"id": "he-neis-gadol-hayah-sham"
},
"איתערותא דלעילא": {
"id": "he-isarusa-dileila"
},
"איתערותא דלתתא": {
"id": "he-isarusa-dilsata"
},
"קושיא": {
"id": "he-kushya"
},
"בעל פה": {
"id": "he-bal-peh"
},
"ספרים": {
"id": "he-sefarim"
},
"אנוסים": {
"id": "he-anusim"
},
"תורת השם": {
"id": "he-toras-hashem"
},
"ובו תדבק": {
"id": "he-uvo-sidbak"
},
"דרך ארץ": {
"id": "he-derech-eretz"
},
"הפסד": {
"id": "he-hefsed"
},
"הפסד מרובה": {
"id": "he-hefsed-merubeh"
},
"איסור והיתר": {
"id": "he-issur-vheter"
},
"פרנסה": {
"id": "he-parnassah"
},
"בעלי חנויות": {
"id": "he-baalei-chanuyos"
},
"מעשר כספים": {
"id": "maaser-kesafim"
},
"אונס": {
"id": "he-ones"
},
"ביזוי מצוה": {
"id": "he-bizui-mitzvah"
},
"בין הסדרים": {
"id": "he-bein-hasedarim"
},
"חוץ לארץ": {
"id": "he-chutz-laaretz"
},
"הלכה": {
"id": "halachah"
},
"איסור": {
"id": "issur"
},
"רמז": {
"id": "he-remez"
},
"דרשה": {
"id": "he-derashah"
},
"שלשלת": {
"id": "he-shalsheles"
},
"ענינים": {
"id": "he-inyanim"
},
"ענין": {
"id": "he-inyan"
},
"מסופק": {
"id": "he-mesupak"
},
"הפסק": {
"id": "he-hefsek"
},
"מפסיק": {
"id": "he-mafsik"
},
"ממעל לו": {
"id": "he-mimaal-lo"
},
"לשם מצוה": {
"id": "he-lshem-mitzvah"
},
"זמן המצוה": {
"id": "he-zman-hamitzvah"
},
"צירופים להקל": {
"id": "he-tzirufim-lhakel"
},
"צירופים": {
"id": "he-tzirufim"
},
"צירוף": {
"id": "he-tziruf"
},
"בצירוף": {
"id": "he-btziruf"
},
"סברא": {
"id": "he-sevarah"
},
"סברות": {
"id": "he-sevaros"
},
"נתבטל בשישים": {
"id": "he-nisbatel-bshishim"
},
"בטל בשישים": {
"id": "he-batel-bshishim"
},
"רוחניות": {
"id": "he-ruchniyus"
},
"פשטים": {
"id": "he-peshatim"
},
"טור": {
"id": "he-tur"
},
"בימה": {
"id": "he-bimah"
},
"חזון איש": {
"id": "he-chazon-ish"
},
"זכור": {
"id": "he-zachor"
},
"שמור": {
"id": "he-shamor"
},
"שלה הקדוש": {
"id": "he-shelah-hakadosh"
},
"מאמרי חז\"ל": {
"id": "he-maamarei-chazal"
},
"אברהם": {
"id": "he-avraham"
},
"מגיד שיעור": {
"id": "he-maggid-shiur"
},
"עכום": {
"id": "he-akum-2"
},
"משקול": {
"id": "he-mishkol"
},
"מידה": {
"id": "he-midah"
},
"ז' אדר": {
"id": "he-zayin-adar"
},
"דור": {
"id": "he-dor"
},
"רבי שמעון בר יוחאי": {
"id": "he-rabbi-shimon-bar-yochai"
},
"אבידה": {
"id": "he-aveidah"
},
"מאה שערים": {
"id": "he-meah-shearim"
},
"בני ירושלים": {
"id": "he-bnei-yerushalayim"
},
"בית המקדש בחורבנו": {
"id": "he-beis-hamikdash-bchurbano"
},
"קנין": {
"id": "he-kinyan"
},
"מצב": {
"id": "he-matzav"
},
"מרן זצ\"ל": {
"id": "he-maran-zt-l"
},
"מקריא": {
"id": "he-makri"
},
"חשובים": {
"id": "he-chashuvim"
},
"חובה": {
"id": "he-chovah"
},
"סימנים": {
"id": "he-simanim"
},
"כישוף": {
"id": "he-kishuf"
},
"ניכוש": {
"id": "he-nikush"
},
"כח": {
"id": "he-koach"
},
"סופר": {
"id": "he-sofer"
},
"מזוזת": {
"id": "he-mezuzas"
},
"סיבה": {
"id": "he-sibah"
},
"חתיכה": {
"id": "he-chatichah"
},
"טרדת המלאכה": {
"id": "he-tirdas-hamelachah"
},
"ערוך לנר": {
"id": "he-aruch-laner"
},
"שמירת וכבוד שבת": {
"id": "he-shemiras-uchvod-shabbos"
},
"פשוט": {
"id": "he-pashut"
},
"זוכה": {
"id": "he-zocheh"
},
"שאינם נמחקים": {
"id": "he-sheeinam-nimchakim"
},
"לבנים": {
"id": "he-levanim"
},
"ראוי לאכילת בהמה": {
"id": "he-raui-laachilas-behemah"
},
"ברכה ראשונה": {
"id": "berachah-rishonah"
},
"המוציא": {
"id": "hamotzi"
},
"בורא נפשות": {
"id": "borei-nefashos"
},
"הב לן ונברך": {
"id": "he-hav-lan-unevarech"
},
"רבותי נברך": {
"id": "he-rabosai-nevarech"
},
"בעלי תשובה": {
"id": "he-baalei-teshuvah"
},
"שומר תורה ומצות": {
"id": "he-shomer-torah-umitzvos"
},
"מתנה": {
"id": "he-matanah"
},
"כתיבה": {
"id": "he-kesivah"
},
"אינו מתכוין": {
"id": "he-eino-miskavein"
},
"אינו מתכון": {
"id": "he-eino-miskavein-2"
},
"אינו מכוין": {
"id": "he-eino-mchavein"
},
"העמדה בעלמא": {
"id": "he-haamadah-balma"
},
"לכבודם": {
"id": "he-lichvodam"
},
"מדייק": {
"id": "he-medayek"
},
"שלום אליכם": {
"id": "he-shalom-aleichem-2"
},
"פרשת השבועה": {
"id": "he-parshas-hashavua-2"
},
"מסתבר": {
"id": "he-mistaber"
},
"שו\"ע": {
"id": "he-shulchan-aruch"
},
"פרשת וזאת הברכה": {
"id": "he-parshas-vzos-haberachah"
},
"קריאת התורה": {
"id": "leining"
},
"כלאח\"י": {
"id": "he-kilachar-yad-2"
},
"כעין עפר תיחוח": {
"id": "he-kein-afar-tichuach"
},
"ערבוב": {
"id": "he-irbuv"
},
"מתיר": {
"id": "he-matir"
},
"קללות": {
"id": "he-kelalos"
},
"נוהג": {
"id": "he-noheg"
},
"קפידה": {
"id": "he-kpeidah"
},
"חות יאיר": {
"id": "he-chavos-yair"
},
"רבינו חננאל": {
"id": "he-rabbeinu-chananel"
},
"גיד הנשה": {
"id": "he-gid-hanasheh"
},
"רבינא ורב אשי": {
"id": "he-ravina-and-rav-ashi"
},
"שאיפות": {
"id": "he-sheifos"
},
"גילוי": {
"id": "he-gilui"
},
"מעיד": {
"id": "he-meid"
},
"תשלומים": {
"id": "he-tashlumin"
},
"טענות": {
"id": "he-taanos"
},
"ריבוי סעודה": {
"id": "he-ribui-seudah"
},
"פלא": {
"id": "he-peleh"
},
"תנאים": {
"id": "he-tannaim"
},
"ט\"ו אייר": {
"id": "he-tu-biyar"
},
"ביעה": {
"id": "he-beiah"
},
"ליקוטים": {
"id": "he-likkutim"
},
"פני יהושוע": {
"id": "he-pnei-yehoshua"
},
"שדי חמד": {
"id": "he-sdei-chemed"
},
"קבלה": {
"id": "he-kabbalah"
},
"אדיר אדירנו": {
"id": "he-adir-adireinu"
},
"אדיר אדירינו": {
"id": "he-adir-adireinu-2"
},
"שבת חו\"ה סוכות": {
"id": "he-shabbos-chol-hamoed-sukkos"
},
"כבוד שבת וראש חודש": {
"id": "he-kevod-shabbos-vrosh-chodesh"
},
"טהורה לבעלה": {
"id": "he-tehorah-lbaalah"
},
"קטן": {
"id": "he-katan"
},
"ערוך השולחן": {
"id": "he-aruch-hashulchan"
},
"מדין איסור": {
"id": "he-midin-issur"
},
"מחוייב": {
"id": "he-mechuyav"
},
"חולקים": {
"id": "he-cholkim"
},
"אליה רבה": {
"id": "he-elyah-rabbah"
},
"מקובלים": {
"id": "he-mekubalim"
},
"שלא תשתכח תורת מגילה": {
"id": "he-shelo-tishtakach-toras-megillah"
},
"כדי לזכור את הנס": {
"id": "he-kdei-lizkor-es-haneis"
},
"בגלילה": {
"id": "he-biglilah"
},
"באר היטב": {
"id": "he-baer-heitev"
},
"מאירי": {
"id": "he-meiri"
},
"שע\"ת": {
"id": "he-shaarei-teshuvah"
},
"גר\"א": {
"id": "he-gra"
},
"קלף עבודת יד": {
"id": "he-klaf-avodas-yad"
},
"שאלות": {
"id": "he-sheeilos"
},
"המלך": {
"id": "he-hamelech"
},
"חשיבות המצוה": {
"id": "he-chashivus-hamitzvah"
},
"הידור מצוה ממש": {
"id": "he-hiddur-mitzvah-mamash"
},
"הכנות": {
"id": "he-hachanos"
},
"בימי חיסור הלבנה": {
"id": "he-bimei-chisur-halevanah"
},
"כל החודש מבורך": {
"id": "he-kol-hachodesh-mevorach"
},
"דרך שיחו": {
"id": "he-derech-sichah"
},
"מעט יין": {
"id": "he-meat-yayin"
},
"ובבהכ\"נ": {
"id": "he-uvveis-haknesses"
},
"עבודה": {
"id": "he-avodah"
},
"ברכת שהכל": {
"id": "he-birchas-shehakol"
},
"העץ": {
"id": "he-haeitz"
},
"אתחלתא דחורבן ביהמ\"ק": {
"id": "he-aschalta-dchurban-beis-hamikdash"
},
"מחויב טבילה מדרבנן": {
"id": "he-mechuyav-tevilah-midrabbanan"
},
"כתם": {
"id": "he-kesem"
},
"אומן": {
"id": "he-uman"
},
"מהלכים": {
"id": "he-mahalachim"
},
"ברוך רופא חולים": {
"id": "he-baruch-rofeh-cholim"
},
"חושש": {
"id": "he-choshesh"
},
"דעת הרמב\"ם": {
"id": "he-daas-harambam"
},
"טוב שברופאים לגהינום": {
"id": "he-tov-sherofim-lgehinnom"
},
"מהרש\"א": {
"id": "he-maharsha"
},
"תיפול עליהם אימתה ופחד": {
"id": "he-tipol-aleihem-eimasah-vafachad"
},
"כאור החמה": {
"id": "he-kor-hachamah"
},
"כתב סופר": {
"id": "he-ksav-sofer"
},
"מילה ופריעה בבת אחת": {
"id": "he-milah-uperiah-bvas-achas"
},
"דעת": {
"id": "he-daas"
},
"זוהר הקדוש": {
"id": "he-zohar-hakadosh"
},
"צפורה": {
"id": "he-tzipporah"
},
"צור": {
"id": "he-tzur"
},
"יהושע": {
"id": "he-yehoshua"
},
"ויקח את המאכלת": {
"id": "he-vayikach-es-hamaacheles"
},
"חרבות צורים": {
"id": "he-charvos-tzurim"
},
"קנין חזק": {
"id": "he-kinyan-chazak"
},
"רוח נדיבות": {
"id": "he-ruach-nedivus"
},
"תעניתים": {
"id": "he-taanis"
},
"מזכה": {
"id": "he-mezakeh"
},
"והיתה שלימה מיטתי": {
"id": "he-vhaysah-sheleimah-mitasi"
},
"אנשים שלמים": {
"id": "he-anashim-shlemim"
},
"בית יוסף": {
"id": "he-beis-yosef"
},
"מדליק": {
"id": "he-madlik"
},
"מברך": {
"id": "he-mevarech"
},
"מוסיף": {
"id": "he-mosif"
},
"מפרסם": {
"id": "he-mefarsem"
},
"פתילות": {
"id": "he-pesilos"
},
"הדלקה בשמן": {
"id": "he-hadlakah-bshemen"
},
"נמאסת": {
"id": "he-nimeses"
},
"כפול ארבע": {
"id": "he-kaful-arba"
},
"מעשה": {
"id": "he-maaseh"
},
"חביבה היא עד מאד": {
"id": "he-chavivah-hi-ad-meod"
},
"בני יששכר": {
"id": "he-bnei-yissaschar"
},
"מרדכי ואסתר": {
"id": "he-mordechai-and-esther"
},
"תשובות רמ\"א": {
"id": "he-teshuvos-rama"
},
"ספרא": {
"id": "he-sifra"
},
"שתות": {
"id": "he-shtus"
},
"מכולות": {
"id": "he-makolos"
},
"רא\"ם": {
"id": "he-reem"
},
"סמ\"ג": {
"id": "he-semag"
},
"עטרת זקנים": {
"id": "he-ateres-zekeinim"
},
"שלוחי בית דין": {
"id": "he-sheluchei-beis-din"
},
"לא אטרחוה רבנן": {
"id": "he-lo-atrachuhu-rabbanan"
},
"רבן שמעון בן גמליאל": {
"id": "he-rabban-shimon-ben-gamliel"
},
"פרי מגדים": {
"id": "he-pri-megadim"
},
"אשת פוטיפר": {
"id": "he-eshes-potiphar"
},
"בעל שומר אמונים": {
"id": "he-baal-shomer-emunim"
},
"שואלים ומשיבים": {
"id": "he-shoel-umeishiv"
},
"בעל העיטור": {
"id": "he-baal-haitur"
},
"תורת האשם": {
"id": "he-toras-haasham"
},
"לזכר נפלאות השם": {
"id": "he-lzecher-niflaos-hashem"
},
"הגהות מנהגים": {
"id": "he-hagahos-minhagim"
},
"מרדכי": {
"id": "he-mordechai"
},
"שלוחים": {
"id": "he-sheluchim"
},
"מתמיה": {
"id": "he-masmia"
},
"ניכר": {
"id": "he-nikar"
},
"ראייה": {
"id": "he-reiyah"
},
"נכשל": {
"id": "he-nichshal"
},
"חברה": {
"id": "he-chevrah"
},
"חשבון": {
"id": "he-cheshbon"
},
"צדדים": {
"id": "he-tzedadim"
},
"ניצוץ": {
"id": "he-nitzotz"
},
"מסיבות": {
"id": "he-mesibos"
},
"נגר": {
"id": "he-nagar"
},
"קובע": {
"id": "he-kovea"
},
"משהו": {
"id": "he-mashehu"
},
"בתים": {
"id": "he-batim"
},
"נר": {
"id": "he-ner"
},
"חלה": {
"id": "he-challah"
},
"מקיים": {
"id": "he-mekayem"
},
"נתחזק": {
"id": "he-nischazek"
},
"ממש": {
"id": "he-mamash"
},
"סמיכה": {
"id": "he-semichah"
},
"מייאש": {
"id": "he-meyaesh"
},
"עיקר": {
"id": "he-ikar"
},
"חלק": {
"id": "he-chelek"
},
"עצם": {
"id": "he-etzem"
},
"רשות": {
"id": "he-reshut"
},
"רוביה": {
"id": "he-rubia"
},
"בודק": {
"id": "he-bodek"
},
"מציאות": {
"id": "he-metzius"
},
"רמא": {
"id": "he-rama-2"
},
"מחלל": {
"id": "he-mechalel"
},
"מחזק": {
"id": "he-mechazek"
},
"אמה": {
"id": "he-amah"
},
"כתב": {
"id": "he-ksav"
},
"גרעינים": {
"id": "he-garinim"
},
"מעמד": {
"id": "he-maamad"
},
"תולדות": {
"id": "he-toldos"
},
"ערוב": {
"id": "he-eruv"
},
"שייך": {
"id": "he-shayach"
},
"רוב": {
"id": "he-rov"
},
"חלב": {
"id": "he-chalav"
},
"חלבים": {
"id": "he-chalavim"
},
"שלו": {
"id": "he-slav"
},
"רב": {
"id": "rav"
},
"קוף": {
"id": "he-kof"
},
"גדול": {
"id": "he-gadol"
},
"מרפסת": {
"id": "he-mirpeset"
},
"שומע": {
"id": "he-shomea"
},
"שלט": {
"id": "he-shelet"
},
"שום": {
"id": "he-shum"
},
"בית": {
"id": "he-bayis"
},
"שואב": {
"id": "he-shoev"
},
"כלל": {
"id": "he-klal"
},
"מעלה": {
"id": "he-maalah"
},
"משתתף": {
"id": "he-mishtatef"
},
"חזרת השץ": {
"id": "he-chazaras-hashatz-2"
},
"מגן אברהם": {
"id": "he-magen-avraham"
},
"ברכי יוסף": {
"id": "he-birkei-yosef"
},
"דגול מרבבה": {
"id": "he-dagul-merevavah"
},
"משנה אחרונה": {
"id": "he-mishnah-acharonah"
},
"חורבן בית": {
"id": "he-churban-habayis"
},
"צואת רבינו יהודה החסיד": {
"id": "he-tzavaas-rabbi-yehudah-hachasid"
},
"קלי דעת": {
"id": "he-kalei-daas"
},
"הייליגער אידין": {
"id": "he-heiliger-yidden"
},
"משניות/גמרא": {
"id": "he-mishnayos-gemara"
},
"תפילת הצובור": {
"id": "he-tefillas-hatzibbur"
},
"אתרוג היבש": {
"id": "he-esrog-hayavesh"
},
"מנורה יבשה": {
"id": "he-menorah-yeveshah"
},
"יום שני": {
"id": "he-yom-sheini"
},
"דברי חיזוק": {
"id": "he-divrei-chizuk"
},
"גדולי ישראל": {
"id": "he-gedolei-yisrael"
},
"אביי": {
"id": "he-abaye"
},
"ראש ישיבה": {
"id": "he-rosh-yeshiva"
},
"מסכתא": {
"id": "he-mesechta"
},
"מקור": {
"id": "he-makor"
},
"שלמה המלך": {
"id": "he-shlomo-hamelech"
},
"מסיים": {
"id": "he-mesayem"
},
"יו\"ט": {
"id": "he-yom-tov"
},
"חודש אב": {
"id": "he-chodesh-av"
},
"מפרשים": {
"id": "he-meforshim"
},
"מצוה רבה": {
"id": "he-mitzvah-rabbah"
},
"סיומים": {
"id": "he-siyumim"
},
"ששה סדרי משנה": {
"id": "he-shisha-sidrei-mishnah"
},
"הדרן": {
"id": "he-hadran"
},
"הדרן עלך": {
"id": "he-hadran-alach"
},
"ספר האשכול": {
"id": "he-sefer-haeshkol"
},
"מסיימים": {
"id": "he-mesaymim"
},
"עולם האמת": {
"id": "he-olam-haemes"
},
"כבוד התורה": {
"id": "he-kevod-hatorah"
},
"לעילוי נשמתכם": {
"id": "he-lilui-nishmaschem"
},
"קידוש שם שמים": {
"id": "he-kiddush-shem-shamayim"
},
"שהשמחה במעונו": {
"id": "he-shehasimcha-bimono"
},
"סיום מסכת": {
"id": "he-siyum-maseches"
},
"מהרש\"ל": {
"id": "he-maharshal"
},
"סיום מסכתא": {
"id": "he-siyum-mesechta"
},
"בעולם הזה": {
"id": "he-baolam-hazeh"
},
"שמחה שלמה": {
"id": "he-simcha-sheleimah"
},
"תלמוד תורה": {
"id": "he-talmud-torah"
},
"גדולה מכל המצוות": {
"id": "he-gedolah-mikol-hamitzvos"
},
"מסכת בבא קמא": {
"id": "he-maseches-bava-kamma"
},
"מצוה מדרבנן": {
"id": "he-mitzvah-midrabbanan"
},
"חודש": {
"id": "he-chodesh"
},
"ברכת המצות": {
"id": "he-birkas-hamitzvos"
},
"ברכת השבח": {
"id": "he-birkas-hashevach"
},
"מולד": {
"id": "he-molad"
},
"מקדש החודש": {
"id": "he-mekadesh-hachodesh"
},
"ברכת הלבנה": {
"id": "he-birkas-halevana"
},
"כ\"ש": {
"id": "he-kol-shekein"
},
"על פי המקובלים": {
"id": "he-al-pi-hamekubalim"
},
"על פי דין": {
"id": "he-al-pi-din"
},
"חשש": {
"id": "he-chashash"
},
"מחדש חדשים": {
"id": "he-mechadesh-chadashim"
},
"מזמורים": {
"id": "he-mizmorim"
},
"בקשות": {
"id": "he-bakashos"
},
"כקבלת פני השכינה": {
"id": "he-kkabbalas-pnei-hashechinah"
},
"תחת כיפת השמים": {
"id": "he-tachas-kipas-hashamayim"
},
"מלך": {
"id": "he-melech"
},
"אדם חשוב": {
"id": "he-adam-chashuv"
},
"תפארת ישראל": {
"id": "he-tiferes-yisrael"
},
"נגע": {
"id": "he-nega"
},
"צרעת": {
"id": "he-tzaraas"
},
"אור שמח": {
"id": "he-ohr-sameach"
},
"צפנת פנח": {
"id": "he-tzafnas-paneach"
},
"סומא": {
"id": "he-suma"
},
"מומים": {
"id": "he-mumim"
},
"עדים": {
"id": "he-eidim"
},
"פרשת זכור": {
"id": "he-parshas-zachor"
},
"קריאה דאורייתא": {
"id": "he-keriah-doraisa"
},
"מודה אני לפניך": {
"id": "he-modeh-ani-lefanecha"
},
"התחדשות": {
"id": "he-hischadshus"
},
"יהודים": {
"id": "he-yehudim"
},
"שורש": {
"id": "he-shoresh"
},
"ספרי יראה ומוסר": {
"id": "he-sifrei-yirah-umussar"
},
"בורא עולם": {
"id": "he-borei-olam"
},
"קמץ": {
"id": "he-kamatz"
},
"אלוקי נשמה": {
"id": "he-elokai-neshamah"
},
"נוסח": {
"id": "he-nusach"
},
"סגול": {
"id": "he-segol"
},
"שלא עשני גוי": {
"id": "he-shelo-asani-goy"
},
"יעב\"ץ": {
"id": "he-yaavetz"
},
"מודה אני": {
"id": "he-modeh-ani"
},
"שבח": {
"id": "he-shevach"
},
"השם": {
"id": "he-hashem"
},
"ד' אמות": {
"id": "he-daled-amos"
},
"יתגבר כארי": {
"id": "he-yisgaber-kaari"
},
"בני תורה": {
"id": "he-bnei-torah"
},
"שושן פורים": {
"id": "he-shushan-purim"
},
"ארי": {
"id": "he-ari"
},
"עבודת השם": {
"id": "he-avodas-hashem"
},
"צורת הפתח": {
"id": "he-tzurat-hapesach"
},
"רשות היחיד": {
"id": "he-reshut-hayachid"
},
"לחיים": {
"id": "he-lechayim"
},
"עירוב": {
"id": "eruv"
},
"עונג שבת": {
"id": "he-oneg-shabbos"
},
"צורות הפתח": {
"id": "he-tzuros-hapesach"
},
"מחיצות": {
"id": "he-mechitzos"
},
"טילטול בשבת": {
"id": "he-tiltul-bshabbos"
},
"חידושים": {
"id": "he-chiddushim"
},
"יסוד": {
"id": "he-yesod"
},
"הלכה למשה מסיני": {
"id": "he-halacha-lmoshe-misinai"
},
"לחי": {
"id": "he-lechi"
},
"טפחים": {
"id": "he-tefachim"
},
"קורה": {
"id": "he-korah"
},
"רוח מצוייה": {
"id": "he-ruach-metzuyah"
},
"פרשת בראשית": {
"id": "he-parshas-bereishis"
},
"בעל הטורים": {
"id": "he-baal-haturim"
},
"ואלה שמות בני ישראל": {
"id": "he-veileh-shemos-bnei-yisrael"
},
"בראשית": {
"id": "he-bereishis"
},
"אורחים": {
"id": "he-orchim"
},
"משלים": {
"id": "he-mashlim"
},
"שיחה": {
"id": "he-sichah"
},
"פירוש רש\"י": {
"id": "he-peirush-rashi"
},
"כסדרן": {
"id": "he-ksidran"
},
"עם הציבור": {
"id": "he-im-hatzibbur"
},
"שמחת תורה": {
"id": "he-simchas-torah"
},
"תשלומים בתפילה": {
"id": "he-tashlumin-btefillah"
},
"לחם חמודות": {
"id": "he-lechem-chamudos"
},
"סדרה": {
"id": "he-sidrah"
},
"מהלך": {
"id": "he-mahalach"
},
"קריאה": {
"id": "he-keriah"
},
"תרגום": {
"id": "he-targum"
},
"מקרא": {
"id": "he-mikra"
},
"הקפדה": {
"id": "he-hakpadah"
},
"עליה": {
"id": "aliyah"
},
"אמת ליעקב": {
"id": "he-emes-lyaakov"
},
"שלא כסדרן": {
"id": "he-shelo-ksidran"
},
"נתגייר": {
"id": "he-nisgayer"
},
"לימוד": {
"id": "he-limud"
},
"בקי במקרא": {
"id": "he-baki-bmikra"
},
"בקטנותו": {
"id": "he-bkatnuso"
},
"בעל אמת ליעקב": {
"id": "he-baal-emes-lyaakov"
},
"לולב": {
"id": "he-lulav"
},
"ידיעות": {
"id": "he-yedios"
},
"סוגיות": {
"id": "he-sugyos"
},
"שימוש": {
"id": "shimush"
},
"ד' מינים": {
"id": "he-daled-minim"
},
"חברים": {
"id": "he-chaveirim"
},
"שוק": {
"id": "he-shuk"
},
"פסולים": {
"id": "he-pesulim"
},
"משנה": {
"id": "he-mishnah"
},
"לולבים": {
"id": "he-lulavim"
},
"מוכרים": {
"id": "he-mochrim"
},
"עקום כמגל": {
"id": "he-akum-kmagal"
},
"ג' מינים": {
"id": "he-gimel-minim"
},
"שערי תשובה": {
"id": "he-shaarei-teshuvah-2"
},
"חידא": {
"id": "he-chida"
},
"דרך ברייתו": {
"id": "he-derech-beriaso"
},
"כמגל": {
"id": "he-kmagal"
},
"מומחים": {
"id": "he-mumchim"
},
"רוב אחרונים": {
"id": "he-rov-acharonim"
},
"גדולים": {
"id": "he-gedolim"
},
"נזהר": {
"id": "he-nizhar"
},
"שדרה": {
"id": "he-shidrah"
},
"סחורה": {
"id": "he-sechorah"
},
"מינים": {
"id": "he-minim"
},
"הדר": {
"id": "he-hadar"
},
"ראשון לחשבון עוונות": {
"id": "he-rishon-lcheshbon-avonos"
},
"מצות החג": {
"id": "he-mitzvos-hachag"
},
"עוסק": {
"id": "he-osek"
},
"קיטרוג": {
"id": "he-kitrug"
},
"מרור": {
"id": "he-maror"
},
"הדסים": {
"id": "he-hadassim"
},
"גדר": {
"id": "he-geder"
},
"תורתו אומנתו": {
"id": "he-toraso-umnuso"
},
"מהודרים": {
"id": "he-mehudarim"
},
"מהודר על פי דין": {
"id": "he-mehudar-al-pi-din"
},
"מסכת מועד קטן": {
"id": "he-maseches-moed-kattan"
},
"פרק": {
"id": "he-perek"
},
"הלכות אבלות": {
"id": "he-hilchos-aveilus"
},
"גברא קפדנא אנא": {
"id": "he-gavra-kapdana-ana"
},
"מצוות": {
"id": "he-mitzvos"
},
"מת מצוה": {
"id": "he-meis-mitzvah"
},
"פרק מי שמת": {
"id": "he-perek-mi-shemeis"
},
"בחבורה": {
"id": "he-bchaburah"
},
"גדולי ראשונים": {
"id": "he-gedolei-rishonim"
},
"אבל": {
"id": "he-avel"
},
"חתם סופר": {
"id": "he-chasam-sofer"
},
"כוללים": {
"id": "he-kollelim"
},
"אבלות": {
"id": "aveilus"
},
"סכנה": {
"id": "he-sakanah"
},
"עולם": {
"id": "he-olam"
},
"קבוצה": {
"id": "he-kevutzah"
},
"חבורה": {
"id": "he-chaburah"
},
"מועד קטן": {
"id": "he-moed-kattan"
},
"מסכת גיטין": {
"id": "he-maseches-gittin"
},
"יבמות": {
"id": "he-yevamos"
},
"כולל": {
"id": "he-kollel"
},
"צדקה תציל ממות": {
"id": "he-tzedakah-tatzil-mimaves"
},
"מגידי שיעורים": {
"id": "he-maggidei-shiurim"
},
"דף היומי": {
"id": "he-daf-yomi"
},
"חפץ חיים": {
"id": "he-chofetz-chaim"
},
"תקופה": {
"id": "he-tekufah"
},
"נפטר": {
"id": "he-niftar"
},
"בני הישיבה": {
"id": "he-bnei-hayeshiva"
},
"חשבון הנפש": {
"id": "he-cheshbon-hanefesh"
},
"מלאך המות": {
"id": "he-malach-hamaves"
},
"סליחות": {
"id": "he-selichos"
},
"כבוד הציבור": {
"id": "he-kevod-hatzibbur"
},
"לעיכובא": {
"id": "he-likuva"
},
"אשמורה שלישית": {
"id": "he-ashmurah-shelishis"
},
"אשמורות": {
"id": "he-ashmoros"
},
"שירה": {
"id": "he-shirah"
},
"אשמורה": {
"id": "he-ashmurah"
},
"עלות השחר": {
"id": "he-alos-hashachar"
},
"משיכיר": {
"id": "he-misheyakir"
},
"בשעת תפילה": {
"id": "he-bishas-tefillah"
},
"י\"ג מידות": {
"id": "he-yud-gimel-middos"
},
"שבעת המינים": {
"id": "he-shivas-haminim"
},
"מהריל": {
"id": "he-maharil"
},
"ברכת העץ": {
"id": "he-birkas-haeitz"
},
"קדימה": {
"id": "he-kedimah"
},
"ז' מינים": {
"id": "he-zayin-minim"
},
"חביב": {
"id": "he-chaviv"
},
"משמע": {
"id": "he-mashma"
},
"מיישב": {
"id": "he-meyashiv"
},
"ביאור הלכה": {
"id": "he-biur-halacha"
},
"סדר קדימה": {
"id": "he-seder-kedimah"
},
"בורא מיני מזונות": {
"id": "he-borei-minei-mezonos"
},
"חשוב": {
"id": "he-chashuv"
},
"תמר": {
"id": "he-tamar"
},
"סימן ברכה": {
"id": "he-siman-bracha"
},
"הנאת אכילה": {
"id": "he-hanaas-achilah"
},
"תפוח": {
"id": "he-tapuach"
},
"מכריע": {
"id": "he-machria"
},
"רבית": {
"id": "he-ribbis"
},
"רבית דברים": {
"id": "he-ribbis-devarim"
},
"אפילו דבור אסור": {
"id": "he-afilu-dibbur-assur"
},
"מלווה": {
"id": "he-malveh"
},
"הלוואה": {
"id": "he-halvaah"
},
"לוה": {
"id": "he-loveh"
},
"מצדד": {
"id": "he-metzaded"
},
"אומדנא": {
"id": "he-umdena"
},
"מלוה": {
"id": "he-malveh-2"
},
"תודה": {
"id": "he-todah"
},
"ממש חסלת אותי": {
"id": "he-mamash-chasalta-osi"
},
"אלפי תודות": {
"id": "he-alfei-todos"
},
"רגיל": {
"id": "he-ragil"
},
"בגדר בזיון": {
"id": "he-bgeder-bizayon"
},
"טירחה": {
"id": "he-tircha"
},
"חסד": {
"id": "he-chesed"
},
"משגיח": {
"id": "he-mashgiach"
},
"בגד": {
"id": "he-beged"
},
"נראה כמתקן": {
"id": "he-nireh-kmesaken"
},
"מכה בפטיש": {
"id": "he-makeh-bpatish"
},
"תיקון": {
"id": "he-tikkun"
},
"מסתפק בזה": {
"id": "he-mistapek-bazeh"
},
"ראבי\"ה": {
"id": "he-raaviah"
},
"הכנה": {
"id": "he-hachanah"
},
"קמטים וסדר קיפול": {
"id": "he-kematim-vseder-kipul"
},
"כמעט": {
"id": "he-kimat"
},
"אדם גדול": {
"id": "he-adam-gadol"
},
"צורה מיוחדת": {
"id": "he-tzurah-meyuchedes"
},
"תיקון מנא": {
"id": "he-tikkun-mana"
},
"מתקן": {
"id": "he-mesaken"
},
"טעמי המנהגים": {
"id": "he-taamei-haminhagim"
},
"קליפות": {
"id": "he-klipos"
},
"עציץ שאינו נקוב": {
"id": "he-atzitz-sheeino-nakuv"
},
"חיי אדם": {
"id": "he-chayei-adam"
},
"כרפס": {
"id": "he-karpas"
},
"תרומות": {
"id": "he-terumos"
},
"מעשרות": {
"id": "he-maasros"
},
"שמיטה": {
"id": "he-shemittah"
},
"לחם": {
"id": "he-lechem"
},
"מלוה מלכה": {
"id": "he-melaveh-malkah"
},
"פרווה": {
"id": "pareve"
},
"טרחה": {
"id": "he-tircha-2"
},
"קירוב רחוקים": {
"id": "he-kiruv-rechokim"
},
"ספק סכנת נפשות": {
"id": "he-safek-sakkanas-nefashos"
},
"מחלל שבת": {
"id": "he-mechalel-shabbos"
},
"רן": {
"id": "he-ran"
},
"תוס": {
"id": "he-tosafos"
},
"וחכמיהם": {
"id": "he-vchachmeihem"
},
"רמבם": {
"id": "he-rambam-2"
},
"באונס": {
"id": "he-bones"
},
"חולה שיש בה סכנה": {
"id": "he-choleh-sheyesh-bah-sakkanah"
},
"ביקור חולים": {
"id": "he-bikur-cholim"
},
"מבקר חולה": {
"id": "he-mevaker-choleh"
},
"גמילת חסדים": {
"id": "he-gemilus-chasadim"
},
"מידות": {
"id": "he-middos"
},
"רפואה שלמה": {
"id": "refuah-shleimah"
},
"מצות": {
"id": "he-mitzvos-2"
},
"קיום": {
"id": "he-kiyum"
},
"מצווה": {
"id": "he-mitzvah"
},
"מין": {
"id": "he-min"
},
"עבודה זרה": {
"id": "he-avodah-zarah"
},
"קדושת השם": {
"id": "he-kedushas-hashem"
},
"בגדר": {
"id": "he-bgeder"
},
"אוי לרשע ואוי לשכנו": {
"id": "he-oy-lrasha-voy-lishcheino"
},
"אפיקורסות": {
"id": "he-apikorsus"
},
"בית המדרש": {
"id": "he-beis-medrash"
},
"קשה לשכחה": {
"id": "he-kasheh-lshichechah"
},
"מחדר לחדר": {
"id": "he-mcheder-lcheder"
},
"ממשיך בלימודים": {
"id": "he-mamshich-blimudim"
},
"איסור דאורייתא": {
"id": "he-issur-doraisa"
},
"עצה טובה": {
"id": "he-eitzah-tovah"
},
"שטויות": {
"id": "he-shtuyos"
},
"שקלא וטריא": {
"id": "he-shakla-vtarya"
},
"שואל": {
"id": "he-shoel"
},
"פסוקי דזמרה": {
"id": "he-pesukei-dzimrah"
},
"שוכן עד": {
"id": "he-shochen-ad"
},
"ישתבח": {
"id": "he-yishtabach"
},
"תפלה בצבור": {
"id": "he-tefillah-btzibbur-2"
},
"שירות ותשבחות": {
"id": "he-shiros-vsishbachos"
},
"להסמיך ישתבח לקדיש": {
"id": "he-lhasmich-yishtabach-lkaddish"
},
"שנים מקרא ואחד תרגום": {
"id": "he-shnayim-mikra-vechad-targum-2"
},
"מחמירים": {
"id": "he-machmirim"
},
"סגולות": {
"id": "he-segulos"
},
"תהילים": {
"id": "he-tehillim"
},
"תיקון חצות": {
"id": "he-tikkun-chatzos"
},
"מידת חסידות": {
"id": "he-middas-chasidus"
},
"מנהג אבותיו": {
"id": "he-minhag-avosav"
},
"עונש": {
"id": "he-onesh"
},
"תלמוד ירושלמי": {
"id": "he-talmud-yerushalmi"
},
"בטל": {
"id": "he-batel"
},
"טלטול": {
"id": "he-tiltul"
},
"דיני חציצה": {
"id": "he-dinei-chatzitzah"
},
"טפל": {
"id": "he-tafel"
},
"גוף": {
"id": "he-guf"
},
"תכשיטים": {
"id": "he-tachshitim"
},
"לשון הרע": {
"id": "he-lashon-hara"
},
"סתם": {
"id": "he-stam"
},
"ירא שמים ברבים": {
"id": "he-yerei-shamayim-brabbim"
},
"נבילה": {
"id": "he-neveilah"
},
"שהייה": {
"id": "he-shehiyah"
},
"מומחה": {
"id": "he-mumcheh"
},
"ואולי אשתו": {
"id": "he-vulai-ishto"
},
"טריפות": {
"id": "he-tereifos"
},
"בד\"ץ העדה החרדית": {
"id": "he-badatz-haeidah-hachareidis"
},
"ערבים": {
"id": "he-aravim"
},
"ניגון": {
"id": "he-niggun"
},
"ויכולו": {
"id": "he-vayechulu"
},
"שותף": {
"id": "he-shutaf"
},
"פרה אדומה": {
"id": "he-parah-adumah"
},
"כפרת עוונות": {
"id": "he-kapparas-avonos"
},
"עניין": {
"id": "he-inyan-2"
},
"עיקר עדות": {
"id": "he-ikar-eidus"
},
"עמידה": {
"id": "he-amidah"
},
"בצורת עדות": {
"id": "he-btzuras-eidus"
},
"הידור בעלמא": {
"id": "he-hiddur-balma"
},
"להלכה": {
"id": "he-lahalachah"
},
"רב יהושע בן קרחה": {
"id": "he-rabbi-yehoshua-ben-korchah"
},
"בית דין": {
"id": "he-beis-din"
},
"עדות": {
"id": "he-eidus"
},
"אפילו זה אחר זה": {
"id": "he-afilu-zeh-achar-zeh"
},
"שיעידו שניהם כאחד": {
"id": "he-sheyaidu-shneihem-kechad"
},
"מכוין": {
"id": "he-mechaven"
},
"אלקי נצור": {
"id": "he-elokai-netzor"
},
"שמונ\"ע": {
"id": "he-shemoneh-esreh"
},
"דפים": {
"id": "he-dapim"
},
"והייתם נקיים מה' ומישראל": {
"id": "he-vihyisem-nekiyim-mehashem-umiyisrael"
},
"מותר מן התורה": {
"id": "he-mutar-min-hatorah"
},
"מורי הוראה": {
"id": "he-morei-horaah"
},
"בשר וחלב": {
"id": "he-basar-vchalav"
},
"שבעה עשר בתמוז": {
"id": "he-shivah-asar-btammuz"
},
"ראש חודש אב": {
"id": "he-rosh-chodesh-av-2"
},
"ברכת שהחיינו": {
"id": "he-birkas-shehecheyanu"
},
"ממעט": {
"id": "he-memaet"
},
"שהחיינו": {
"id": "he-shehecheyanu"
},
"בשעת קנין": {
"id": "he-bishas-kinyan"
},
"הטוב והמטיב": {
"id": "he-hatov-vehameitiv"
},
"בין השמשות": {
"id": "bein-hashmashos"
},
"גוף נקי": {
"id": "he-guf-naki"
},
"תנך": {
"id": "he-tanach"
},
"רבנים": {
"id": "he-rabbanim"
},
"מחנכים": {
"id": "he-mechanechim"
},
"בעלי קריאה": {
"id": "he-baalei-kriah"
},
"הפטרה": {
"id": "he-haftarah"
},
"תלתא לריעותא": {
"id": "he-tlasa-lreiusa"
},
"מפטיר": {
"id": "he-maftir"
},
"ברכת התורה": {
"id": "he-birkas-hatorah"
},
"מורגל": {
"id": "he-murgal"
},
"חבר": {
"id": "he-chaver"
},
"חינוך": {
"id": "he-chinuch"
},
"נוגע למעשה": {
"id": "he-nogea-lmaaseh"
},
"עולה": {
"id": "he-oleh"
},
"בתולה": {
"id": "he-besulah"
},
"ביזוי אוכל": {
"id": "he-bizuy-ochel"
},
"כבוד בית הכנסת": {
"id": "he-kevod-beis-haknesses"
},
"תלמוד": {
"id": "he-talmud"
},
"עולם הבא": {
"id": "he-olam-haba"
},
"טעמי המקרא": {
"id": "he-taamei-hamikra"
},
"גוערין בו": {
"id": "he-goarin-bo"
},
"הברה": {
"id": "he-havarah"
},
"קהל": {
"id": "he-kahal"
},
"פרשת אחרי מות": {
"id": "he-parshas-acharei-mos"
},
"ביטול תורה": {
"id": "he-bitul-torah"
},
"ח\"ו": {
"id": "he-chas-vshalom"
},
"חקירה": {
"id": "he-chakirah"
},
"מחלוקת אחרונים": {
"id": "he-machlokes-acharonim"
},
"מצות תלמוד תורה": {
"id": "he-mitzvas-talmud-torah"
},
"מסקנא": {
"id": "he-maskanah-2"
},
"ראיות": {
"id": "he-reayos"
},
"גדלות": {
"id": "he-gadlus"
},
"הלכות אבילות": {
"id": "he-hilchos-aveilus-2"
},
"הל' אבילות": {
"id": "he-hilchos-aveilus-3"
},
"סעודת מצווה": {
"id": "he-seudas-mitzvah-2"
},
"בזמנו": {
"id": "he-bizmano"
},
"יום שמיני": {
"id": "he-yom-shemini"
},
"בעלי ברית": {
"id": "he-baalei-bris"
},
"בהמות": {
"id": "he-beheimos"
},
"חיות": {
"id": "he-chayos"
},
"מעלת גרה": {
"id": "he-maalas-geirah"
},
"מפריס פרסה": {
"id": "he-mafris-parsah"
},
"בהמה טמאה": {
"id": "he-behemah-temeiah"
},
"בהמה טהרה": {
"id": "he-behemah-tehorah"
},
"חיה": {
"id": "he-chayah"
},
"בהמה": {
"id": "he-behemah"
},
"פוסק אחרון": {
"id": "he-posek-acharon"
},
"ספרי תורה": {
"id": "he-sifrei-torah"
},
"כלאיים": {
"id": "he-kilayim"
},
"מצוה דאורייתא": {
"id": "he-mitzvah-doraisa"
},
"כיסוי הדם": {
"id": "he-kisuy-hadam"
},
"עובר": {
"id": "he-over"
},
"מלאכה": {
"id": "melachah"
},
"כותל": {
"id": "he-kosel"
},
"בעל הבית": {
"id": "he-baal-habayis"
},
"שומר": {
"id": "he-shomer"
},
"עצה": {
"id": "he-eitza"
},
"מכבד": {
"id": "he-mechabed"
},
"סנדקאות": {
"id": "he-sandekaus"
},
"נודע ביהודה": {
"id": "he-noda-biyehuda"
},
"גאון": {
"id": "he-gaon"
},
"סטייפלר גאון": {
"id": "he-the-steipler-gaon"
},
"מנהיג": {
"id": "he-manhig"
},
"קריאת שם": {
"id": "he-krias-shem"
},
"סנדק שני": {
"id": "he-sandek-sheni"
},
"כיבודים": {
"id": "he-kibudim"
},
"חשבונות": {
"id": "he-cheshbonos"
},
"ישיבת מיר": {
"id": "he-yeshivas-mir"
},
"עשירות": {
"id": "he-ashirus"
},
"שעיר לעזאזל": {
"id": "he-sair-laazazel"
},
"פרשת משפטים": {
"id": "he-parshas-mishpatim"
},
"בהמה דקה": {
"id": "he-beheima-daka"
},
"קונה": {
"id": "he-koneh"
},
"משיכה": {
"id": "he-meshicha"
},
"נקנה": {
"id": "he-nikneh"
},
"הגבהה": {
"id": "he-hagbaha"
},
"חצי נזק": {
"id": "he-chatzi-nezek"
},
"בעלים": {
"id": "he-bealim"
},
"הפקר": {
"id": "he-hefker"
},
"איסור מדאורייתא": {
"id": "he-issur-midoraisa"
},
"מוציא": {
"id": "he-motzi"
},
"מזונות": {
"id": "mezonos"
},
"רביעית": {
"id": "reviis"
},
"כוס של יין": {
"id": "he-kos-shel-yayin"
},
"כתובה": {
"id": "kesubah"
},
"גט": {
"id": "he-get"
},
"נדוניה": {
"id": "he-nedunya"
},
"חתנים": {
"id": "he-chasanim"
},
"שטרות": {
"id": "he-shtaros"
},
"עגמת נפש": {
"id": "he-agmas-nefesh"
},
"מסדר קידושין": {
"id": "he-mesader-kiddushin"
},
"ייחוד": {
"id": "he-yichud"
},
"כתב ידו": {
"id": "he-ksav-yado"
},
"תפילת מוסף": {
"id": "he-tefillas-musaf"
},
"מוסף": {
"id": "he-musaf"
},
"קרבן מוסף": {
"id": "he-korban-musaf"
},
"לבוש": {
"id": "he-levush"
},
"כתר": {
"id": "he-keser"
},
"נוסח אשכנז": {
"id": "he-nusach-ashkenaz"
},
"מלכים": {
"id": "he-melachim"
},
"טבעת": {
"id": "he-tabaas"
},
"בית שמואל": {
"id": "he-beis-shmuel"
},
"קיטל": {
"id": "he-kittel"
},
"שוה פרוטה": {
"id": "he-shaveh-pruta"
},
"פרוטה": {
"id": "he-pruta"
},
"כסף קידושין": {
"id": "he-kesef-kiddushin"
},
"עידי קידושין": {
"id": "he-eidei-kiddushin"
},
"מקודשת": {
"id": "he-mekudeshes"
},
"אני לדודי ודודי לי": {
"id": "he-ani-ldodi-vdodi-li"
},
"פטור": {
"id": "he-patur"
},
"בדיקת חמץ": {
"id": "bedikas-chametz"
},
"חמץ": {
"id": "chametz"
},
"ביעור": {
"id": "he-biur"
},
"מצה": {
"id": "matzah"
},
"קימחא דפסחא": {
"id": "he-kimcha-dpischa"
},
"מצרים": {
"id": "he-mitzrayim"
},
"אכילת חמץ": {
"id": "he-achilas-chametz"
},
"לחם עוני": {
"id": "he-lechem-oni"
},
"מתנות לאביונים": {
"id": "he-matanos-laevyonim"
},
"כפרות": {
"id": "he-kaparos"
},
"מעשר": {
"id": "maaser"
},
"הלכות פסח": {
"id": "he-hilchos-pesach"
},
"ערוב חצרות": {
"id": "he-eruv-chatzeiros"
},
"סעודת שבת": {
"id": "he-seudas-shabbos"
},
"כשר לפסח": {
"id": "he-kosher-lpesach"
},
"הלכות עירובין": {
"id": "he-hilchos-eruvin"
},
"טלטול בשבת": {
"id": "he-taltul-bshabbos"
},
"פרשת ויקהל": {
"id": "he-parshas-vayakhel"
},
"הנחת תפילין": {
"id": "he-hanachas-tefillin"
},
"כותל המערבי": {
"id": "he-kosel-hamaaravi"
},
"נתינת צדקה": {
"id": "he-nesinas-tzedaka"
},
"משולח": {
"id": "he-meshulach"
},
"קופת העיר": {
"id": "he-kupas-hair"
},
"לשם שמים": {
"id": "he-lshem-shamayim"
},
"תלמיד חכם": {
"id": "he-talmid-chacham"
},
"רחמנות": {
"id": "he-rachmanus"
},
"ראוי": {
"id": "he-rauy"
},
"אמירה לעכו\"ם": {
"id": "amirah-lakum"
},
"ישעיה הנביא": {
"id": "he-yeshaya-hanavi"
},
"שליחות": {
"id": "he-shlichus"
},
"נכרי": {
"id": "he-nochri"
},
"פורים משולש": {
"id": "he-purim-meshulash"
},
"שושן": {
"id": "he-shushan"
},
"יהושע בן נון": {
"id": "he-yehoshua-bin-nun"
},
"ברכת המגילה": {
"id": "he-birkas-hamegillah"
},
"תושבי ירושלים": {
"id": "he-toshvei-yerushalayim"
},
"ויבא עמלק": {
"id": "he-vayavo-amalek"
},
"על הניסים": {
"id": "he-al-hanissim"
},
"הלכות פורים": {
"id": "he-hilchos-purim"
},
"משלוח מנות": {
"id": "he-mishloach-manos"
},
"בחורים": {
"id": "he-bochurim"
},
"צום גדליה": {
"id": "he-tzom-gedalya"
},
"מאכל": {
"id": "he-maachal"
},
"כלי שמלאכתו לאיסור": {
"id": "he-kli-shemelachto-lissur"
},
"כלי שמלאכתו להיתר": {
"id": "he-kli-shemelachto-lheter"
},
"ערלה": {
"id": "he-orlah"
},
"נותן": {
"id": "he-nosein"
},
"ובא לציון": {
"id": "he-uva-ltziyon"
},
"סתירה": {
"id": "he-stirah"
},
"דברים שבקדושה": {
"id": "he-devarim-shebikdusha"
},
"תנאי": {
"id": "he-tnai"
},
"בעל תשחית": {
"id": "he-baal-tashchis"
},
"ספר": {
"id": "he-sefer"
},
"משתמש": {
"id": "he-mishtamesh"
},
"מגן אבות": {
"id": "he-magen-avos"
},
"זמן מילה": {
"id": "he-zman-milah"
},
"כוס": {
"id": "he-kos"
},
"ברכת מעין שבע": {
"id": "he-bircas-mein-sheva"
},
"מעין שבע": {
"id": "he-mein-sheva"
},
"יהיו לרצון": {
"id": "he-yihyu-lratzon"
},
"ש\"ץ": {
"id": "he-shatz"
},
"קדיש תתקבל": {
"id": "he-kaddish-tiskabel"
},
"הנאה": {
"id": "he-hanaah"
},
"הדלקת נר חנוכה": {
"id": "he-hadlakas-ner-chanukah"
},
"שוטה": {
"id": "he-shoteh"
},
"משיח": {
"id": "he-moshiach"
},
"בית עבודה זרה": {
"id": "he-beis-avodah-zarah"
},
"בשלום": {
"id": "he-bshalom"
},
"שולחן ערוך הרב": {
"id": "he-shulchan-aruch-harav"
},
"תפילת נדבה": {
"id": "he-tefillas-nedavah"
},
"עין הרע": {
"id": "he-ayin-hara"
},
"מוהלים": {
"id": "he-mohalim"
},
"שינוי מקום": {
"id": "he-shinui-makom"
},
"עלינו לשבח": {
"id": "he-aleinu-lshabeiach"
},
"בני נח": {
"id": "he-bnei-noach"
},
"תנ\"ך": {
"id": "he-tanach-2"
},
"מסכת מגילה": {
"id": "he-maseches-megillah"
},
"אידיש": {
"id": "he-yiddish"
},
"גירות": {
"id": "he-geirus"
},
"פירות": {
"id": "he-peiros"
},
"חו\"ל": {
"id": "he-chutz-laaretz-2"
},
"בזמן הזה": {
"id": "he-bizman-hazeh"
},
"כל דפריש מרובא פריש": {
"id": "he-kol-dparish-meruba-parish"
},
"מצוות התלויות בארץ": {
"id": "he-mitzvos-hatluyos-baaretz"
},
"מצוה התלויה בארץ": {
"id": "he-mitzvah-hatluyah-baaretz"
},
"אקראי": {
"id": "he-akrai"
},
"אם אין קמח אין תורה": {
"id": "he-im-ein-kemach-ein-torah"
},
"לה' הארץ ומלאה": {
"id": "he-lahashem-haaretz-umeloah"
},
"לאו דווקא": {
"id": "he-lav-davka"
},
"רמב\"ן": {
"id": "he-ramban"
},
"תוספתא": {
"id": "he-tosefta"
},
"רבי אליעזר": {
"id": "he-rabbi-eliezer"
},
"כרת": {
"id": "he-kares"
},
"דוחה שבת": {
"id": "he-docheh-shabbos"
},
"רבינו בחיי": {
"id": "he-rabbeinu-bachya"
},
"ציפורה": {
"id": "he-tzipporah-2"
},
"מלאך": {
"id": "he-malach"
},
"מצות מילה": {
"id": "he-mitzvas-milah"
},
"גוזז": {
"id": "he-gozez"
},
"קוצר": {
"id": "he-kotzer"
},
"יום שביעי": {
"id": "he-yom-shvii"
},
"רדב\"ז": {
"id": "he-radvaz"
},
"ספק בין השמשות": {
"id": "he-safek-bein-hashmashos"
},
"ספק ספיקא": {
"id": "he-sfek-sfeika"
},
"צאת הכוכבים": {
"id": "he-tzeis-hakochavim"
},
"לילה": {
"id": "he-laylah"
},
"דוחה יו\"ט": {
"id": "he-docheh-yom-tov"
},
"יו\"ט שני של גלויות": {
"id": "he-yom-tov-sheini-shel-galuyos"
},
"חייב בטבילה": {
"id": "he-chayav-bitvilah"
},
"חנוני": {
"id": "he-chenvani"
},
"כלי סעודה": {
"id": "he-klei-seudah"
},
"מקבל מתנה": {
"id": "he-mekabel-matanah"
},
"נותן מתנה": {
"id": "he-nosein-matanah"
},
"טירחה יתירה": {
"id": "he-tircha-yeseirah"
},
"מנין קבוע": {
"id": "he-minyan-kavua"
},
"תפילת רבים": {
"id": "he-tefillas-rabim"
},
"קדיש שלם": {
"id": "he-kaddish-shalem"
},
"הוצאה": {
"id": "he-hotzaah"
},
"מלאכה גרועה": {
"id": "he-melacha-geruah"
},
"מכבה": {
"id": "he-mechabeh"
},
"שבות דשבות": {
"id": "he-shvus-dshvus"
},
"צורך גדול": {
"id": "he-tzorech-gadol"
},
"כפרה": {
"id": "he-kaparah"
},
"עבירה": {
"id": "aveirah"
},
"בן יומו": {
"id": "he-ben-yomo"
},
"ספיקות": {
"id": "he-sfeikos"
},
"דבר חריף": {
"id": "he-davar-charif"
},
"יורה דעה": {
"id": "he-yoreh-deah"
},
"הגעלה": {
"id": "hagalah"
},
"שריפת חמץ": {
"id": "he-sreifas-chametz"
},
"תקלה": {
"id": "he-takalah"
},
"מדינא": {
"id": "he-midina"
},
"מעכב": {
"id": "he-meakev"
},
"קדשים": {
"id": "he-kodashim"
},
"אשתו כגופו": {
"id": "he-ishto-kgufo"
},
"מהדרין מן המהדרין": {
"id": "he-mehadrin-min-hamehadrin"
},
"צניעות": {
"id": "he-tznius"
},
"נר תורה": {
"id": "he-ner-torah"
},
"שכל": {
"id": "he-seichel"
},
"חרש שוטה וקטן": {
"id": "he-cheresh-shoteh-vkatan"
},
"דרשות": {
"id": "he-drashos"
},
"צפת": {
"id": "he-tzfas"
},
"דבר מכוער": {
"id": "he-davar-mechuar"
},
"קרבן תמיד": {
"id": "he-korban-tamid"
},
"תרתי דסתרי": {
"id": "he-tarti-dsasri"
},
"הדלקה": {
"id": "he-hadlakah"
},
"מטלטל": {
"id": "he-metaltel"
},
"סופגניות": {
"id": "he-sufganiyos"
},
"מעריב": {
"id": "he-maariv"
},
"קופה": {
"id": "he-kupah"
},
"גניבת דעת": {
"id": "he-geneivas-daas"
},
"עדיף": {
"id": "he-adif"
},
"גהינום": {
"id": "he-gehinnom"
},
"רמאים": {
"id": "he-ramaim"
},
"טענה": {
"id": "he-taanah"
},
"מזוייף": {
"id": "he-mezuyaf"
},
"מכתבים": {
"id": "he-michtavim"
},
"עלינו": {
"id": "he-aleinu"
},
"המלך הקדוש": {
"id": "he-hamelech-hakadosh"
},
"הקל הקדוש": {
"id": "he-hakel-hakadosh"
},
"חייב": {
"id": "he-chayav"
},
"עירובין": {
"id": "he-eiruvin"
},
"ת\"ח": {
"id": "he-talmid-chacham-2"
},
"בקי": {
"id": "he-baki"
},
"מפריש": {
"id": "he-mafrish"
},
"אמות": {
"id": "he-amos"
},
"צורך": {
"id": "he-tzorech"
},
"חטא": {
"id": "he-chet"
},
"חזרה": {
"id": "he-chazarah"
},
"גדלות הבורא": {
"id": "he-gadlus-haborei"
},
"מלכות": {
"id": "he-malchus"
},
"בריאה": {
"id": "he-beriah"
},
"גסות": {
"id": "he-gasus"
},
"ברוך": {
"id": "he-baruch"
},
"לשון": {
"id": "he-lashon"
},
"חכמי אומות העולם": {
"id": "he-chachmei-umos-haolam"
},
"מפרש": {
"id": "he-mefaresh"
},
"תורת הנסתר": {
"id": "he-toras-hanistar"
},
"בוחן": {
"id": "he-bochen"
},
"מופלג": {
"id": "he-mufla"
},
"ידוע": {
"id": "he-yadua"
},
"ידיעת התורה": {
"id": "he-yedias-hatorah"
},
"ראשי ישיבה": {
"id": "he-roshei-yeshiva"
},
"בין הזמנים": {
"id": "he-bein-hazmanim"
},
"פוגע": {
"id": "he-pogeia"
},
"ארץ כנען": {
"id": "he-eretz-canaan"
},
"וילך למסעיו": {
"id": "he-vayeilech-lmasaav"
},
"בעל השמחה": {
"id": "he-baal-hasimcha"
},
"גניבה": {
"id": "he-geneivah"
},
"מוחה": {
"id": "he-mocheh"
},
"ישר": {
"id": "he-yashar"
},
"אמת": {
"id": "he-emes"
},
"נסיונות": {
"id": "he-nisyonos"
},
"מחברי ספרים": {
"id": "he-mechabrei-sefarim"
},
"השתדלות": {
"id": "he-hishtadlus"
},
"סייעתא דשמיא": {
"id": "he-siyata-dshmaya"
},
"קרבן העדה": {
"id": "he-korban-haedah"
},
"מבואר": {
"id": "he-mevuar"
},
"גורם": {
"id": "he-gorem"
},
"השפעות": {
"id": "he-hashpaos"
},
"אומות העולם": {
"id": "he-umos-haolam"
},
"חיצונים": {
"id": "he-chitzonim"
},
"סומך": {
"id": "he-somech"
},
"בשוגג": {
"id": "he-bshogeg"
},
"חת\"ס": {
"id": "he-chasam-sofer-2"
},
"עירובי חצרות": {
"id": "he-eiruvei-chatzeiros"
},
"מלאכת שבת": {
"id": "he-melechet-shabbos"
},
"מקדש השבת": {
"id": "he-mekadesh-hashabbos"
},
"הפרשת חלה": {
"id": "he-hafrashas-challah"
},
"חמשת מיני דגן": {
"id": "he-chameishes-minei-dagan"
},
"שיעור חלה": {
"id": "he-shiur-challah"
},
"עשירית האיפה": {
"id": "he-asiris-haeifah"
},
"אשל אברהם": {
"id": "he-eshel-avraham"
},
"לחמניה": {
"id": "he-lachmaniyah"
},
"ישועה": {
"id": "he-yeshuah"
},
"תשמישי קדושה": {
"id": "he-tashmishei-kedushah"
},
"תשמיש קדושה": {
"id": "he-tashmish-kedushah"
},
"שמות": {
"id": "he-sheimos"
},
"גניזה": {
"id": "he-genizah"
},
"בדרך בזיון": {
"id": "he-bderech-bizayon"
},
"רש\"ש": {
"id": "he-rashash"
},
"חייב במזוזה": {
"id": "he-chayav-bmezuzah"
},
"צ\"ע": {
"id": "he-tzarich-iyun"
},
"פירוש": {
"id": "he-peirush"
},
"הלכות מזוזה": {
"id": "he-hilchos-mezuzah"
},
"רע\"א": {
"id": "he-rabbi-akiva-eiger"
},
"נפילת אפים": {
"id": "he-nefilas-apayim"
},
"מלכיות": {
"id": "he-malchiyos"
},
"ירדן": {
"id": "he-yarden"
},
"יריחו": {
"id": "he-yericho"
},
"בן נון": {
"id": "he-bin-nun"
},
"אנשי כנסת הגדולה": {
"id": "he-anshei-knesses-hagedolah"
},
"יום הדין": {
"id": "he-yom-hadin"
},
"תקנת חכמים": {
"id": "he-takanas-chachamim"
},
"יוצא בדיעבד": {
"id": "he-yotzei-bdieved"
},
"אשה מעוברת": {
"id": "he-ishah-meuberes"
},
"קבורה": {
"id": "he-kevurah"
},
"שריפה": {
"id": "he-sereifah"
},
"שפע": {
"id": "he-shefa"
},
"אדם הראשון": {
"id": "he-adam-harishon"
},
"נח": {
"id": "he-noach"
},
"אבות": {
"id": "he-avos"
},
"זהירות": {
"id": "he-zehirus"
},
"ספק ספיקה": {
"id": "he-sfek-sfeika-2"
},
"יום טוב שני": {
"id": "he-yom-tov-sheni"
},
"יו\"ט שני": {
"id": "he-yom-tov-sheni-2"
},
"ממה נפשך": {
"id": "he-mimah-nafshach"
},
"דין": {
"id": "he-din"
},
"קדושה אחת": {
"id": "he-kedushah-achas"
},
"מהודר מאד": {
"id": "he-mehudar-meod"
},
"שנת שמיטה": {
"id": "he-shnas-shemittah"
},
"אתרוג היבש פסול": {
"id": "he-esrog-hayavesh-pasul"
},
"בדיקה": {
"id": "he-bedikah"
},
"לחות": {
"id": "he-lachus"
},
"יבש": {
"id": "he-yavesh"
},
"עטוש וריקבון": {
"id": "he-atush-vrikavon"
},
"נענועים": {
"id": "he-naanuim"
},
"ארבע מינים": {
"id": "he-arba-minim"
},
"פסול חסר": {
"id": "he-pesul-chaser"
},
"חולים": {
"id": "he-cholim"
},
"זקנים": {
"id": "he-zekeinim"
},
"עיקר סעודה": {
"id": "he-ikar-seudah"
},
"בישול עכו\"ם": {
"id": "bishul-akum"
},
"בישול ישראל": {
"id": "he-bishul-yisrael"
},
"כמאכל בן דרותאי": {
"id": "he-kmaachal-ben-derusai"
},
"עושה מעשה בראשית": {
"id": "he-oseh-maaseh-vereishis"
},
"גבורות השם": {
"id": "he-gevuros-hashem"
},
"תפילת שחרית": {
"id": "he-tefillas-shacharis"
},
"קבלת עול מלכות שמים": {
"id": "he-kabbalas-ol-malchus-shamayim"
},
"חתיכה הראוייה להתכבד": {
"id": "he-chatichah-hareuyah-lhiskabed"
},
"דבר שבמנין": {
"id": "he-davar-shebeminyan"
},
"דבר חשוב": {
"id": "he-davar-chashuv"
},
"בריה": {
"id": "he-beriyah"
},
"בעל חי": {
"id": "he-baal-chai"
},
"גורל": {
"id": "he-goral"
},
"עשרת ימי תשובה": {
"id": "he-aseres-yemei-teshuvah"
},
"תוך כדי דיבור": {
"id": "he-toch-kdei-dibur"
},
"זכרנו לחיים": {
"id": "he-zachreinu-lchaim"
},
"מי כמוך": {
"id": "he-mi-chamocha"
},
"ובכן פחדך": {
"id": "he-uvchein-ten-pachdecha"
},
"יעלה ויבוא": {
"id": "he-yaaleh-vyavo"
},
"תפילת חול": {
"id": "he-tefillas-chol"
},
"חוזר לראש": {
"id": "he-chozer-lrosh"
},
"פזמונים": {
"id": "he-pizmonim"
},
"סופרים": {
"id": "he-soferim"
},
"צער בעלי חיים": {
"id": "he-tzaar-baalei-chaim"
},
"דאורייתא": {
"id": "doraisa"
},
"אסמכתא": {
"id": "he-asmachta"
},
"רבקה": {
"id": "he-rivkah"
},
"כסא הכבוד": {
"id": "he-kisei-hakavod"
},
"זפק": {
"id": "he-zefek"
},
"רפואות": {
"id": "he-refuos"
},
"רפואה": {
"id": "he-refuah"
},
"איל": {
"id": "he-ayil"
},
"אחיזת עינים": {
"id": "he-achizas-einayim"
},
"מחלה": {
"id": "he-machalah"
},
"כפוף": {
"id": "he-kafuf"
},
"שאלת שלום": {
"id": "he-sheeilas-shalom"
},
"בין המצרים": {
"id": "he-bein-hametzarim"
},
"תפילין של יד": {
"id": "he-tefillin-shel-yad"
},
"של יד": {
"id": "he-shel-yad"
},
"שבעת ימי משתה": {
"id": "he-shivas-yemei-mishteh"
},
"חתן דומה למלך": {
"id": "he-chosson-domeh-lmelech"
},
"גמרות": {
"id": "he-gemaros"
},
"ש\"ס": {
"id": "he-shas"
},
"חרם הקדמונים": {
"id": "he-cherem-hakadmonim"
},
"שנשתנו הטבעים": {
"id": "he-shenishtanu-hatevaim"
},
"מסתפק": {
"id": "he-mistapek"
},
"שמא לא תועיל": {
"id": "he-shema-lo-soil"
},
"רבי": {
"id": "he-rebbi"
},
"חש בראשו יעסוק בתורה": {
"id": "he-chash-brosho-yaasok-batorah"
},
"חוצפה": {
"id": "he-chutzpah-2"
},
"בין אדם לחברו": {
"id": "he-bein-adam-lchaveiro"
},
"בין בגופו או בממונו": {
"id": "he-bein-bgufo-o-bmamono"
},
"מחילה": {
"id": "he-mechilah"
},
"שמירת הלשון": {
"id": "he-shemiras-halashon"
},
"משניות ראש השנה": {
"id": "he-mishnayos-rosh-hashanah"
},
"כשר למצוה": {
"id": "he-kasher-lmitzvah"
},
"עקדה": {
"id": "he-akeidah"
},
"יצחק": {
"id": "he-yitzchak"
},
"שפופרת": {
"id": "he-shefoferes"
},
"תקיעת שופר": {
"id": "he-tekias-shofar"
},
"קרן": {
"id": "he-keren"
},
"עגל הזהב": {
"id": "he-egel-hazahav"
},
"ז\"ל": {
"id": "he-z-l"
},
"חצות היום": {
"id": "he-chatzos-hayom"
},
"ג' טפחים": {
"id": "he-gimmel-tefachim"
},
"פוסק": {
"id": "posek"
},
"בצנעה": {
"id": "he-btznius"
},
"פרקי אבות": {
"id": "he-pirkei-avos"
},
"אהבת ישראל": {
"id": "he-ahavas-yisroel"
},
"אהבת חינם": {
"id": "he-ahavas-chinam"
},
"תבשיל של בשר": {
"id": "he-tavshil-shel-basar"
},
"קדירה של בשר": {
"id": "he-kedeirah-shel-basar"
},
"טעם הבשר": {
"id": "he-taam-habasar"
},
"דבר מצוה": {
"id": "he-devar-mitzvah"
},
"תחום שבת": {
"id": "he-techum-shabbos"
},
"בנין של שמחה": {
"id": "he-binyan-shel-simchah"
},
"נטיעה של שמחה": {
"id": "he-netiah-shel-simchah"
},
"בקבלנות": {
"id": "he-bkablanus"
},
"קינות": {
"id": "he-kinos"
},
"היתרים": {
"id": "he-heterim"
},
"מזגן": {
"id": "he-mazgan"
},
"גלידה": {
"id": "he-glidah"
},
"שילוח הקן": {
"id": "he-shiluach-hakan"
},
"מדרשים": {
"id": "he-midrashim"
},
"ראב\"ד": {
"id": "he-raavad"
},
"יד כהה": {
"id": "he-yad-keheh"
},
"טעמים": {
"id": "he-taamim"
},
"שולט בשתי ידיו": {
"id": "he-shoilet-bishtei-yadav"
},
"מעת לעת": {
"id": "he-meieis-leis"
},
"פשטות": {
"id": "he-pashtus"
},
"בשעת התפילה": {
"id": "he-bishas-hatefillah"
},
"בהכ\"נ": {
"id": "he-beis-haknesses-2"
},
"קהילות": {
"id": "he-kehillos"
},
"נוסח ספרד": {
"id": "he-nusach-sefard"
},
"ר\"ח ניסן": {
"id": "he-rosh-chodesh-nissan"
},
"מחאה": {
"id": "he-mechaah"
},
"בשמחה": {
"id": "he-bsimchah"
},
"לפני עור": {
"id": "he-lifnei-iver"
},
"בעלי עבירה": {
"id": "he-baalei-aveirah"
},
"אסור מדרבנן": {
"id": "he-assur-midrabbanan"
},
"פלשתים": {
"id": "he-plishtim"
},
"שטר": {
"id": "he-shtar"
},
"מערת המכפלה": {
"id": "he-mearas-hamachpelah"
},
"בת קול": {
"id": "he-bas-kol"
},
"נצחוני בני": {
"id": "he-nitzchuni-banai"
},
"מלאך המוות": {
"id": "he-malach-hamaves-2"
},
"מסיח דעת": {
"id": "he-mesiach-daas"
},
"כי אתה שומע": {
"id": "he-ki-atah-shomeia"
},
"ברכת שמע קולנו": {
"id": "he-birkas-shema-koleinu"
},
"מפני שיבה תקום": {
"id": "he-mipnei-seivah-takum"
},
"ביכורים": {
"id": "he-bikkurim"
},
"חתן וכלה": {
"id": "he-chosson-vkallah"
},
"עוסק במצוה": {
"id": "he-osek-bmitzvah"
},
"הכשר מצוה": {
"id": "he-hechsher-mitzvah"
},
"פרו ורבו": {
"id": "he-pru-urevu"
},
"מצוה בעצם": {
"id": "he-mitzvah-betzem"
},
"ראשי ישיבות": {
"id": "he-roshei-yeshivos"
},
"חתונות": {
"id": "he-chasunos"
},
"שב ואל תעשה": {
"id": "he-shev-val-taaseh"
},
"נ\"ט בר נ\"ט": {
"id": "he-nat-bar-nat"
},
"הלכות בשר וחלב": {
"id": "he-hilchos-basar-vchalav"
},
"לעזאזל": {
"id": "he-laazazel"
},
"שבטים": {
"id": "he-shevatim"
},
"עליות": {
"id": "he-aliyos"
},
"קדישים": {
"id": "he-kaddeishim"
},
"אסמכתא היא וגזל מדבריהם": {
"id": "he-asmachta-hi-vgezel-midivreihem"
},
"דעת המחבר": {
"id": "he-daas-hamechaber"
},
"מוסדות": {
"id": "he-mosdos"
},
"בעלי מוסר": {
"id": "he-baalei-mussar"
},
"אמונה": {
"id": "he-emunah"
},
"אביון": {
"id": "he-evyon"
},
"בריך שמיה": {
"id": "he-brich-shmei"
},
"תוספות שבת": {
"id": "he-tosefes-shabbos"
},
"מקבל שבת": {
"id": "he-mekabel-shabbos"
},
"ארון": {
"id": "he-aron"
},
"זוהר": {
"id": "he-zohar"
},
"ספק ברכות לקולא": {
"id": "he-safek-brachos-lkula"
},
"ברכה שאינו צריכה": {
"id": "he-bracha-sheeino-tzricha"
},
"כפולות": {
"id": "he-kefulos"
},
"שידוך": {
"id": "he-shidduch"
},
"שדכן": {
"id": "he-shadchan"
},
"עד דלא ידע": {
"id": "he-ad-dlo-yada"
},
"כדי לגמור את כולה": {
"id": "he-kdei-ligmor-es-kulah"
},
"יד סולדת": {
"id": "he-yad-soledes"
},
"ט\"ז": {
"id": "he-taz"
},
"ימי הספירה": {
"id": "he-yemei-hasefirah"
},
"תמימות": {
"id": "he-temimos"
},
"תמימות תהיינה": {
"id": "he-temimos-tihyenah"
},
"חגים": {
"id": "he-chagim"
},
"שכחו וגבורתו מלא עולם": {
"id": "he-shekocho-ugevuraso-malei-olam"
},
"מפה": {
"id": "he-mapah"
},
"תכריכים": {
"id": "he-tachrichim"
},
"מילה חיצוני": {
"id": "he-milah-chitzoni"
},
"דעת זקנים": {
"id": "he-daas-zekeinim"
},
"כשם שנכנס לברית וכו'": {
"id": "he-kshem-shenichnas-labris-etc"
},
"מי שברך": {
"id": "he-mi-shebeirach"
},
"ישימך": {
"id": "he-yesimcha"
},
"יברכך": {
"id": "he-yevarechecha"
},
"ארון קודש": {
"id": "he-aron-kodesh"
},
"גלילה": {
"id": "he-gelilah"
},
"עצי חיים": {
"id": "he-atzei-chaim"
},
"ספר מנהגי אשכנז": {
"id": "he-sefer-minhagei-ashkenaz"
},
"תורה ומצות": {
"id": "he-torah-umitzvos"
},
"לפי מנהג אשכנז": {
"id": "he-lefi-minhag-ashkenaz"
},
"מנהגי אשכנז": {
"id": "he-minhagei-ashkenaz"
},
"רוב פוסקים": {
"id": "he-rov-poskim"
},
"מוסיפים מחול על הקודש": {
"id": "he-mosifim-mechol-al-hakodesh"
},
"זמן חשוב": {
"id": "he-zman-chashuv"
},
"לכה\"פ": {
"id": "he-lechol-hapachos"
},
"פלג המנחה": {
"id": "he-plag-hamincha"
},
"מצות עשה": {
"id": "mitzvas-asei"
},
"הדלקת נר שבת": {
"id": "he-hadlakas-ner-shabbos"
},
"מנהג ירושלים": {
"id": "he-minhag-yerushalayim"
},
"מדליק נרות": {
"id": "he-madlik-neros"
},
"תפילת מנחה": {
"id": "he-tefillas-mincha"
},
"תשובות": {
"id": "he-teshuvos"
},
"אגרות משה": {
"id": "he-igros-moshe"
},
"זמן הדלקת נרות": {
"id": "he-zman-hadlakas-neros"
},
"תוכחה": {
"id": "he-tochacha"
},
"חשש חילול שבת": {
"id": "he-chashash-chillul-shabbos"
},
"תוספת שבת": {
"id": "he-tosefes-shabbos-2"
},
"מראית העין": {
"id": "he-maris-haayin"
},
"בל\"נ": {
"id": "he-bli-neder"
},
"וממהרים לבוא": {
"id": "he-umemaharim-lavo"
},
"המאחרים לצאת מן השבת": {
"id": "he-hameacharim-latzeis-min-hashabbos"
},
"כל המקדש": {
"id": "he-kol-mekadesh"
},
"יציאת שבת": {
"id": "he-yetzias-shabbos"
},
"פתיחת הארון": {
"id": "he-pesichas-haaron"
},
"עת רצון": {
"id": "he-eis-ratzon"
},
"השערי אפרים": {
"id": "he-the-shaarei-efrayim"
},
"וימינו תחבקני": {
"id": "he-vimino-techabkeini"
},
"ימין": {
"id": "he-yamin"
},
"מימינו אש דת למו": {
"id": "he-mimino-eish-das-lamo"
},
"מבייש": {
"id": "he-mevayesh"
},
"בזיון לכבוד התורה": {
"id": "he-bizayon-lichvod-hatorah"
},
"בזיון וכבוד הבריות": {
"id": "he-bizayon-uchvod-habriyos"
},
"בה\"ג": {
"id": "he-bahag"
},
"להוצאה נתנה": {
"id": "he-lehotzaah-nitnah"
},
"שאילה": {
"id": "he-sheeilah"
},
"כנה\"ג": {
"id": "he-knesses-hagedolah"
},
"אין לזה מקום לדינה": {
"id": "he-ein-lazeh-makom-ledinah"
},
"מאכילין לו גחלי רתמים": {
"id": "he-maachilin-lo-gachalei-resamim"
},
"כללים": {
"id": "he-klalim"
},
"מתה מחמת מלאכה": {
"id": "he-meisah-machmas-melachah"
},
"מוחל": {
"id": "he-mochel"
},
"חסיד": {
"id": "he-chassid"
},
"נוהג לפנים משורת הדין": {
"id": "he-noheg-lifnim-mishuras-hadin"
},
"ספק ברכה": {
"id": "he-safek-bracha"
},
"מחייב": {
"id": "he-mechayev"
},
"מהרהר": {
"id": "he-meharher"
},
"הרהור לאו כדיבור דמי": {
"id": "he-hirhur-lav-kdibur-dami"
},
"מקום שאינו נקי": {
"id": "he-makom-sheeino-naki"
},
"בריך רחמנא מרא דעלמא": {
"id": "he-brich-rachmana-mara-dalma"
},
"שם השם לבטלה": {
"id": "he-shem-hashem-levatalah"
},
"בלשון לעז": {
"id": "he-bilshon-laaz"
},
"הלכות ברכות": {
"id": "he-hilchos-brachos"
},
"במקום ספק": {
"id": "he-bimkom-safek"
},
"חתימה": {
"id": "he-chasimah"
},
"ברכת בורא נפשות": {
"id": "he-birkas-borei-nefashos"
},
"פתחי תשובה": {
"id": "he-pischei-teshuvah"
},
"ויברך דוד": {
"id": "he-vayevarech-david"
},
"הטוב והמטיב שהחיינו": {
"id": "he-hatov-vhameitiv-shehecheyanu"
},
"בית הכנסת / מדרש": {
"id": "he-beis-haknesses-midrash"
},
"מצות לאו ליהנות ניתנו": {
"id": "he-mitzvos-lav-lehanos-nitnu"
},
"אסור בהנאה": {
"id": "he-assur-behanaah"
},
"מצה כפולה": {
"id": "he-matzah-kefulah"
},
"חשש כפולה": {
"id": "he-chashash-kefulah"
},
"מזווג זיווגים": {
"id": "he-mezaveg-zivugim"
},
"שדכנות": {
"id": "he-shadchanus"
},
"ירושלמי": {
"id": "he-yerushalmi"
},
"עיקר הלכה": {
"id": "he-ikar-halacha"
},
"ראש חודש ניסן": {
"id": "he-rosh-chodesh-nissan-2"
},
"רוב העולם": {
"id": "he-rov-haolam"
},
"חביבה עליו": {
"id": "he-chavivah-alav"
},
"ביעור חמץ": {
"id": "he-biur-chametz"
},
"כבועל ארוסתו בבית חמיו": {
"id": "he-keboel-arusaso-beveis-chamiv"
},
"ליל הסדר": {
"id": "he-leil-haseder"
},
"חיילים": {
"id": "he-chayalim"
},
"צבא": {
"id": "he-tzava"
},
"התרת נדרים": {
"id": "he-hataras-nedarim"
},
"כנדר גמור": {
"id": "he-kneder-gamur"
},
"אכילה דאורייתא": {
"id": "he-achilah-doraisa"
},
"שיעור של אכילת פרס": {
"id": "he-shiur-shel-achilas-pras"
},
"רשימות": {
"id": "he-reshimos"
},
"חוט שני": {
"id": "he-chut-shani"
},
"במשהו": {
"id": "he-bmashehu"
},
"מחשיב": {
"id": "he-machshiv"
},
"מדקדק בהלכה": {
"id": "he-medakdek-behalacha"
},
"חמץ גמור": {
"id": "he-chametz-gamur"
},
"עיקר מצוות שתיית יין": {
"id": "he-ikar-mitzvas-shtiyas-yayin"
},
"נתקן": {
"id": "he-nitkan"
},
"בתוך הסעודה": {
"id": "he-besoch-haseudah"
},
"סעודת פורים": {
"id": "he-seudas-purim"
},
"גדולי האחרונים": {
"id": "he-gedolei-haacharonim"
},
"רבה": {
"id": "he-rabbah"
},
"ר' זירא": {
"id": "he-rebbi-zeira"
},
"פורים סעודה": {
"id": "he-purim-seudah"
},
"שו\"ת התעוררות תשובה": {
"id": "he-shu-t-hisorerus-teshuvah"
},
"מזלזל": {
"id": "he-mezalzel"
},
"נחשב משתה מצד עצמה": {
"id": "he-nechshav-mishteh-mitzad-atzmah"
},
"יותר מהרגלו": {
"id": "he-yoser-meihergelo"
},
"סימן רע לעובדי כוכבים": {
"id": "he-siman-ra-leovdei-kochavim"
},
"לשונאיהם של ישראל": {
"id": "he-lesoneihem-shel-yisrael"
},
"רצונו של מקום": {
"id": "he-retzono-shel-makom"
},
"ע\"ש": {
"id": "he-ayin-sham"
},
"חובת הלבבות": {
"id": "he-chovos-halevavos"
},
"נברא": {
"id": "he-nivra"
},
"בורא": {
"id": "he-borei"
},
"טמא": {
"id": "he-tamei"
},
"נדחה": {
"id": "he-nidcheh"
},
"תענית": {
"id": "he-taanis-2"
},
"ראוי לאכילה": {
"id": "he-rauy-laachilah"
},
"ונשמרתם מאד לנפשותיכם": {
"id": "he-venishmartem-meod-lenafshoseichem"
},
"שני דינים": {
"id": "he-shnei-dinim"
},
"יום צום": {
"id": "he-yom-tzom"
},
"מצות היום": {
"id": "he-mitzvos-hayom"
},
"מצוות היום": {
"id": "he-mitzvos-hayom-2"
},
"ובבאה לפני המלך": {
"id": "he-uvevoah-lifnei-hamelech"
},
"עם הספר": {
"id": "he-im-hasefer"
},
"ישוב מחשבתו הרעה": {
"id": "he-yashuv-machashavto-haraah"
},
"שבט הלוי": {
"id": "he-shevet-halevi"
},
"משנה הלשון": {
"id": "he-meshaneh-halashon"
},
"מוחזק": {
"id": "he-muchzak"
},
"פוסק הדור": {
"id": "he-posek-hador"
},
"מחנך": {
"id": "he-mechanech"
},
"ר\"ת": {
"id": "he-rabbeinu-tam-2"
},
"מקרב": {
"id": "he-mekarev"
},
"אשל": {
"id": "he-eshel"
},
"חיובים": {
"id": "he-chiyuvim"
},
"כדת משה וישראל": {
"id": "he-kedas-moshe-vyisroel"
},
"פודה": {
"id": "he-podeh"
},
"כהן מיוחס": {
"id": "he-kohen-meyuchas"
},
"כהנים מיוחסים": {
"id": "he-kohanim-meyuchasim"
},
"בעל תשובה": {
"id": "he-baal-teshuva"
},
"בשר שנתעלם מן העין": {
"id": "he-basar-shenisalem-min-haayin"
},
"נשמה יתירה": {
"id": "he-neshama-yeseira"
},
"חולה כל הגוף": {
"id": "he-choleh-kol-haguf"
},
"משיב הרוח ומוריד הגשם": {
"id": "he-mashiv-haruach-umorid-hagashem"
},
"הגשם": {
"id": "he-hagashem"
},
"שלישי": {
"id": "he-shlishi"
},
"שישי": {
"id": "he-shishi"
},
"עלייה": {
"id": "he-aliyah"
},
"מעשים טובים": {
"id": "he-maasim-tovim"
},
"חובת הדר": {
"id": "he-chovas-hadar"
},
"תוספות": {
"id": "he-tosafos-2"
},
"מסירה": {
"id": "he-mesirah"
},
"דינא דמלכותא דינא": {
"id": "he-dina-dmalchusa-dina"
},
"אפיקורסית": {
"id": "he-apikorsus-2"
},
"בטבעת זו": {
"id": "he-btabaas-zu"
},
"ממזרים": {
"id": "he-mamzerim"
},
"רבנן": {
"id": "he-rabbanan"
},
"עוקר": {
"id": "he-oker"
},
"שליח": {
"id": "he-shaliach"
},
"כדת משה": {
"id": "he-kedas-moshe"
},
"חלות קידושין": {
"id": "he-chalos-kiddushin"
},
"מספק": {
"id": "he-misafek"
},
"אהרן הכהן": {
"id": "he-aharon-hakohen"
},
"דבר האבוד": {
"id": "he-davar-haavud"
},
"תשובה מאהבה": {
"id": "he-teshuva-meahava"
},
"קירוב": {
"id": "he-kiruv"
},
"משפיע": {
"id": "he-mashpia"
},
"טביעת עין": {
"id": "he-tevias-ayin"
},
"שומר תורה ומצוות": {
"id": "he-shomer-torah-umitzvos-2"
},
"חלב ישראל": {
"id": "chalav-yisrael"
},
"שקדי מרק": {
"id": "he-shkedei-marak"
},
"חציצות": {
"id": "he-chatzitzos"
},
"רובו": {
"id": "he-rubo"
},
"אינו מקפיד": {
"id": "he-eino-makpid"
},
"כדי אכילת פרס": {
"id": "he-kdei-achilas-pras"
},
"כביצה ויותר": {
"id": "he-kebeitza-vyoser"
},
"קובע סעודה": {
"id": "he-kovea-seuda"
},
"פת הבאה בכיסנין": {
"id": "he-pas-habaah-bkisnin"
},
"על נטילת ידים": {
"id": "he-al-netilas-yadayim"
},
"אבן עזרא": {
"id": "he-ibn-ezra"
},
"בליעות": {
"id": "he-bliyos"
},
"שופך דמים": {
"id": "he-shofech-damim"
},
"אכילה ושתיה": {
"id": "he-achila-ushtiya"
},
"אש": {
"id": "he-eish"
},
"תלמיד": {
"id": "he-talmid"
},
"פרסה": {
"id": "he-parsa"
},
"שיעורים": {
"id": "he-shiurim"
},
"דרכי משה": {
"id": "he-darkei-moshe"
},
"לשיטתו": {
"id": "he-lshitaso"
},
"מתרץ": {
"id": "he-mesaretz"
},
"הולכי רגל": {
"id": "he-holchei-regel"
},
"מחיוב": {
"id": "he-mechiyuv"
},
"זקני העיר": {
"id": "he-ziknei-hair"
},
"בורא פרי האדמה": {
"id": "he-borei-pri-haadama"
},
"גזירה משום שחיקת סממנים": {
"id": "he-gezeira-mishum-shchikas-samemanim"
},
"טוחן": {
"id": "he-tochen"
},
"איסורי שבת": {
"id": "he-issurei-shabbos"
},
"לחזק מזגו": {
"id": "he-lchazek-mezago"
},
"איסור מדרבנן": {
"id": "he-issur-miderabbanan"
},
"רוח רעה": {
"id": "he-ruach-raah"
},
"מו\"ר": {
"id": "he-mori-vrabi"
},
"ראוי לחינוך": {
"id": "he-raui-lchinuch"
},
"בעל שכל": {
"id": "he-baal-seichel"
},
"גבורה": {
"id": "he-gevurah"
},
"דקדוק": {
"id": "he-dikduk"
},
"נקודות": {
"id": "he-nekudos"
},
"סגל": {
"id": "he-segol-2"
},
"ארץ": {
"id": "he-eretz"
},
"אתנחתא": {
"id": "he-esnachta"
},
"גבורות": {
"id": "he-gevuros"
},
"שמני\"ע": {
"id": "he-shemoneh-esrei"
},
"המון עם": {
"id": "he-hamon-am"
},
"הסכמה": {
"id": "haskamah"
},
"גשמיות": {
"id": "he-gashmiyus"
},
"נוסח התפילה": {
"id": "he-nusach-hatefilla"
},
"מכלכל חיים בחסד": {
"id": "he-mechalkel-chaim-bchesed"
},
"לוי": {
"id": "he-levi"
},
"אמוראים": {
"id": "he-amoraim"
},
"שער הכוונות": {
"id": "he-shaar-hakavanos"
},
"ספירות": {
"id": "he-sefiros"
},
"נביאים": {
"id": "he-neviim"
},
"עולה למפטיר": {
"id": "he-oleh-lmaftir"
},
"מאה ברכות": {
"id": "he-meah-brachos"
},
"בין גברא לגברא": {
"id": "he-bein-gavra-lgavra"
},
"גדול בישראל": {
"id": "he-gadol-byisroel"
},
"הגאון": {
"id": "he-hagaon"
},
"מוחזק בתולעים": {
"id": "he-muchzak-btolaim"
},
"רוב עם": {
"id": "he-rov-am"
},
"נבואה": {
"id": "he-nevuah"
},
"ישוב ארץ ישראל": {
"id": "he-yishuv-eretz-yisroel"
},
"דשמא יחזור בו": {
"id": "he-dshema-yachzor-bo"
},
"דירת אראי": {
"id": "he-diras-arai"
},
"ערה\"ש": {
"id": "he-aruch-hashulchan-2"
},
"ממשמש בידיו": {
"id": "he-memashmesh-byadav"
},
"מוסר ישראל ביד עכו\"ם": {
"id": "he-moser-yisroel-byad-akum"
},
"לימודי קודש": {
"id": "he-limudei-kodesh"
},
"קדושת ספר": {
"id": "he-kedushas-sefer"
},
"לגניזה": {
"id": "he-lgeniza"
},
"אוי לרשע אוי לשכנו": {
"id": "he-oy-lrasha-oy-lishcheino"
},
"שותפות": {
"id": "he-shutfus"
},
"אנכי ה' אלקך": {
"id": "he-anochi-hashem-elokecha"
},
"לא תחנם": {
"id": "he-lo-sechanem"
},
"נוי עבודה זרה": {
"id": "he-noi-avodah-zarah"
},
"תקרובות עבודה זרה": {
"id": "he-takroves-avodah-zarah"
},
"משמשי עבודה זרה": {
"id": "he-meshamshei-avodah-zarah"
},
"מראות עין": {
"id": "he-maris-ayin"
},
"רב חנינא סגן הכהנים": {
"id": "he-r-chanina-segan-hakohanim"
},
"עשרה הרוגי מלכות": {
"id": "he-asara-harugei-malchus"
},
"מתפלל בשלומה של מלכות": {
"id": "he-mispallel-bishlomah-shel-malchus"
},
"עומר": {
"id": "he-omer"
},
"בעלי הברית": {
"id": "he-baalei-habris"
},
"לכבוד": {
"id": "he-lichvod"
},
"נעילת הסנדל": {
"id": "he-neilas-hasandal"
},
"כל שכן": {
"id": "he-kol-shekein-2"
},
"המבדיל": {
"id": "he-hamavdil"
},
"בורא מאורי האש": {
"id": "borei-meorei-haeish"
},
"פחות מכשיעור": {
"id": "he-pachos-mikshiur"
},
"פאר": {
"id": "he-peer"
},
"אבלות של יום": {
"id": "he-aveilus-shel-yom"
},
"מצוה קיומית": {
"id": "he-mitzvah-kiyumis"
},
"מצוה חיובית": {
"id": "he-mitzvah-chiyuvis"
},
"צריך": {
"id": "he-tzarich"
},
"שתורתם אומנתם": {
"id": "he-shetorasam-umanusam"
},
"רושם": {
"id": "he-roshem"
},
"שניתן בסיני": {
"id": "he-shenitan-bsinai"
},
"ראשון": {
"id": "he-rishon"
},
"אונקלוס": {
"id": "he-onkelos"
},
"על פי רוח הקודש": {
"id": "he-al-pi-ruach-hakodesh"
},
"תרגום ירושלמי": {
"id": "he-targum-yerushalmi"
},
"שלה": {
"id": "he-shelah"
},
"בגדר קריאה": {
"id": "he-bgeder-kriah"
},
"בגדר לימוד": {
"id": "he-bgeder-limud"
},
"פתוחה או סתומה": {
"id": "he-pesuchah-o-stumah"
},
"ודעביד כמר עביד": {
"id": "he-udavid-kmar-avid"
},
"לעומר": {
"id": "he-laomer"
},
"בעומר": {
"id": "he-baomer"
},
"נוסחאות": {
"id": "he-nuschaos"
},
"בציבור": {
"id": "he-btzibbur"
},
"זמן": {
"id": "he-zman"
},
"ברכת המפיל": {
"id": "he-birkas-hamapil"
},
"לצורך שינה": {
"id": "he-ltzorech-sheinah"
},
"שירה בפה": {
"id": "he-shirah-bfeh"
},
"מראת עין": {
"id": "he-maras-ayin"
},
"זמן ספירה": {
"id": "he-zman-sefirah"
},
"מצות אינם צריכים כוונה": {
"id": "he-mitzvos-einam-tzrichos-kavanah"
},
"כוונה להיפך": {
"id": "he-kavanah-lhefech"
},
"הוקצה למצותו": {
"id": "he-huktza-lmitzvaso"
},
"שיעור הדלקה": {
"id": "he-shiur-hadlakah"
},
"שלא בדרך בזיון": {
"id": "he-shelo-bderech-bizayon"
},
"פסולי המוקדשין": {
"id": "he-pesulei-hamukdashin"
},
"זאת חנוכה": {
"id": "he-zos-chanukah"
},
"שמא יבוא לידי תקלה": {
"id": "he-shema-yavo-lyedei-takalah"
},
"הזמנה לאו מילתא היא": {
"id": "he-hazmanah-lav-milsa-hi"
},
"שריפת השמן והפתילות": {
"id": "he-sereifas-hashemen-vhapesilos"
},
"אור הגנוז": {
"id": "he-or-haganuz"
},
"ספרי קבלה וחסידות": {
"id": "he-sifrei-kabbalah-vchassidus"
},
"מעמד ברוב עם": {
"id": "he-maamad-brov-am"
},
"זמירות": {
"id": "he-zemiros"
},
"פרקי תהילים": {
"id": "he-pirkei-tehillim"
},
"סידור האריז״ל": {
"id": "he-siddur-haarizal"
},
"שמנים ופתילות": {
"id": "he-shemanim-ufesilos"
},
"הדלקת המנורה": {
"id": "he-hadlakas-hamenorah"
},
"הכנה למצוה": {
"id": "he-hachanah-lmitzvah"
},
"קטן בכמות": {
"id": "he-katan-bkamus"
},
"גדול באיכות": {
"id": "he-gadol-beichus"
},
"מפיס מורסא": {
"id": "he-mefis-mursa"
},
"פתח": {
"id": "he-pesach-opening"
},
"מלאכה שאינה צריכה לגופה": {
"id": "he-melacha-sheeinah-tzrichah-lgufah"
},
"במקום צער": {
"id": "he-bmakom-tzaar"
},
"שלא במקום צער": {
"id": "he-shelo-bmakom-tzaar"
},
"צד להקל": {
"id": "he-tzad-lhakel"
},
"משום חובל": {
"id": "he-mishum-chovel"
},
"שלום זכר": {
"id": "he-shalom-zachor"
},
"ישוע הבן": {
"id": "he-yeshua-haben"
},
"דרישה": {
"id": "he-derishah"
},
"זכירה": {
"id": "he-zechirah"
},
"משל": {
"id": "he-mashal"
},
"מטרונה": {
"id": "he-matronah"
},
"בריתו של אברהם אבינו": {
"id": "he-briso-shel-avraham-avinu"
},
"צדיק": {
"id": "he-tzaddik"
},
"אחדות": {
"id": "he-achdus"
},
"הודאה להקב״ה": {
"id": "he-hodaah-lahakbh"
},
"תרומת הדשן": {
"id": "he-terumas-hadeshen"
},
"נפקא מינה": {
"id": "he-nafka-minah"
},
"ארבעס": {
"id": "he-arbes"
},
"עולם הגשמי": {
"id": "he-olam-hagashmi"
},
"קטניות": {
"id": "he-kitniyos"
},
"אוצר דינים ומנהגים": {
"id": "he-otzar-dinim-uminhagim"
},
"פה": {
"id": "he-peh"
},
"אות ברית קודש": {
"id": "he-os-bris-kodesh"
},
"בדרך צחות": {
"id": "he-bderech-tzachus"
},
"חומוס": {
"id": "he-chumus"
},
"ק״כ": {
"id": "he-kuf-chaf"
},
"אריכות ימים": {
"id": "he-arichus-yamim"
},
"ז״ל": {
"id": "he-zal"
},
"ועד ארבע ארצות": {
"id": "he-vaad-arba-aratzos"
},
"רמ״א": {
"id": "he-rema"
},
"לכתחילה ולמהדרין": {
"id": "he-lchatchilah-ulmehadrin"
},
"שבח והודאה": {
"id": "he-shevach-vhodaah"
}
};
})();
