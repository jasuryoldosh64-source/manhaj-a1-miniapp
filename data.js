// Al-Manhaj al-Alamiy — To'liq va xatosiz data.js
const VAHDA1_EXTRA_DRILLS_BASE = [
  {
    "id": 1,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "Quyidagi so‘zga to‘liq harakat (tashkil) qo‘yib yozing: مرحبا (Salom)",
    "target": "مَرْحَبًا",
    "vocabHint": [
      "مَرْحَبًا — salom"
    ],
    "grammarHint": "Oxirida alif ustiga tanvin fatha (ـًا) qo‘yiladi: مَرْحَبًا."
  },
  {
    "id": 2,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: اهلا وسهلا (Xush kelibsiz)",
    "target": "أَهْلًا وَسَهْلًا",
    "vocabHint": [
      "أَهْلًا وَسَهْلًا — xush kelibsiz"
    ],
    "grammarHint": "Hamza fatha bilan (أَ), har ikki so‘z oxirida tanvin fatha (ـًا) bo‘ladi."
  },
  {
    "id": 3,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: السلام عليكم (Assalomu alaykum)",
    "target": "السَّلَامُ عَلَيْكُمْ",
    "vocabHint": [
      "السَّلَامُ — tinchlik, salom",
      "عَلَيْكُمْ — sizlarga"
    ],
    "grammarHint": "س shadda va fatha bilan (السَّ), م damma bilan (السَّلَامُ)."
  },
  {
    "id": 4,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: وعليكم السلام (Va alaykum assalom)",
    "target": "وَعَلَيْكُمُ السَّلَامُ",
    "vocabHint": [
      "وَعَلَيْكُمُ — va sizlarga"
    ],
    "grammarHint": "Ulashda عَلَيْكُمُ mim harfi damma oladi."
  },
  {
    "id": 5,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: صباح الخير (Xayrli tong)",
    "target": "صَبَاحُ الْخَيْرِ",
    "vocabHint": [
      "صَبَاحُ — tong",
      "الْخَيْرِ — yaxshilik"
    ],
    "grammarHint": "Izofa birikmasi: صَبَاحُ (damma) + الْخَيْرِ (kasra)."
  },
  {
    "id": 6,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: صباح النور (Xayrli tong — javob)",
    "target": "صَبَاحُ النُّورِ",
    "vocabHint": [
      "النُّورِ — nur"
    ],
    "grammarHint": "ن shadda va damma bilan (النُّورِ), oxiri kasra."
  },
  {
    "id": 7,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: مساء الخير (Xayrli kech)",
    "target": "مَسَاءُ الْخَيْرِ",
    "vocabHint": [
      "مَسَاءُ — kech"
    ],
    "grammarHint": "مَسَاءُ oxirida alifdan keyin hamza damma bilan yoziladi."
  },
  {
    "id": 8,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: كيف حالك (Ahvolingiz qanday? — muzakkar)",
    "target": "كَيْفَ حَالُكَ؟",
    "vocabHint": [
      "كَيْفَ — qanday",
      "حَالُكَ — holing"
    ],
    "grammarHint": "حَالُكَ: ل damma, ك fatha bilan tugaydi."
  },
  {
    "id": 9,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: كيف حالك (Ahvolingiz qanday? — muannas)",
    "target": "كَيْفَ حَالُكِ؟",
    "vocabHint": [
      "حَالُكِ — holing (ayolga)"
    ],
    "grammarHint": "Ayol kishiga murojaatda oxirgi ك kasra oladi: حَالُكِ."
  },
  {
    "id": 10,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: بخير والحمد لله (Yaxshi, Allohga shukr)",
    "target": "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ",
    "vocabHint": [
      "بِخَيْرٍ — yaxshi",
      "الْحَمْدُ لِلَّهِ — Allohga hamd"
    ],
    "grammarHint": "بِخَيْرٍ oxirida tanvin kasra (ـٍ), لِلَّهِ da shadda bor."
  },
  {
    "id": 11,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: معلم نشيط (Faol o‘qituvchi)",
    "target": "مُعَلِّمٌ نَشِيطٌ",
    "vocabHint": [
      "مُعَلِّمٌ — o‘qituvchi",
      "نَشِيطٌ — faol"
    ],
    "grammarHint": "مُعَلِّمٌ da ل harfi shadda va kasra bilan, oxirida tanvin damma (ـٌ)."
  },
  {
    "id": 12,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: طالبة ذكية (Aqlli talaba qiz)",
    "target": "طَالِبَةٌ ذَكِيَّةٌ",
    "vocabHint": [
      "طَالِبَةٌ — talaba qiz",
      "ذَكِيَّةٌ — aqlli"
    ],
    "grammarHint": "ذَكِيَّةٌ da ي shadda va fatha bilan, oxiri ta marbuta tanvin damma (ـةٌ)."
  },
  {
    "id": 13,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: طبيبة مجتهدة (Tirishqoq ayol shifokor)",
    "target": "طَبِيبَةٌ مُجْتَهِدَةٌ",
    "vocabHint": [
      "طَبِيبَةٌ — shifokor ayol",
      "مُجْتَهِدَةٌ — tirishqoq"
    ],
    "grammarHint": "Sifat moslashuvi: ikkala so‘z ham muannas va tanvin damma (ـةٌ) bilan tugaydi."
  },
  {
    "id": 14,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: ربة بيت (Uy bekasi)",
    "target": "رَبَّةُ بَيْتٍ",
    "vocabHint": [
      "رَبَّةُ — bekasi",
      "بَيْتٍ — uy"
    ],
    "grammarHint": "رَبَّةُ da ب shadda va fatha, izofa bo‘lgani uchun بَيْتٍ tanvin kasra oladi."
  },
  {
    "id": 15,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: تشرفت بك (Tanishganimdan mamnunman — erkakka)",
    "target": "تَشَرَّفْتُ بِكَ",
    "vocabHint": [
      "تَشَرَّفْتُ — sharaf topdim",
      "بِكَ — sen bilan"
    ],
    "grammarHint": "تَشَرَّفْتُ da ر shadda va fatha, ف sukun, تُ damma."
  },
  {
    "id": 16,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: سعيد بلقائك (Uchrashganimdan xursandman)",
    "target": "سَعِيدٌ بِلِقَائِكَ",
    "vocabHint": [
      "سَعِيدٌ — xursand",
      "بِلِقَائِكَ — uchrashuving bilan"
    ],
    "grammarHint": "بِلِقَائِكَ so‘zida hamza kursi (ئـ) ustida kasra bilan yoziladi."
  },
  {
    "id": 17,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: مع السلامة (Salomat bo‘ling)",
    "target": "مَعَ السَّلَامَةِ",
    "vocabHint": [
      "مَعَ — bilan",
      "السَّلَامَةِ — omonlik"
    ],
    "grammarHint": "مَعَ dan keyin kelgan السَّلَامَةِ kasra bilan tugaydi."
  },
  {
    "id": 18,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: الى اللقاء (Uchrashguncha)",
    "target": "إِلَى اللِّقَاءِ",
    "vocabHint": [
      "إِلَى — gacha",
      "اللِّقَاءِ — uchrashuv"
    ],
    "grammarHint": "إِلَى osti hamza kasra bilan, اللِّقَاءِ oxirgi hamzasi kasra oladi."
  },
  {
    "id": 19,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: اعمل معلما في المدرسة (Maktabda o‘qituvchi bo‘lib ishlayman)",
    "target": "أَعْمَلُ مُعَلِّمًا فِي الْمَدْرَسَةِ",
    "vocabHint": [
      "أَعْمَلُ — ishlayman",
      "مُعَلِّمًا — o‘qituvchi bo‘lib",
      "الْمَدْرَسَةِ — maktab"
    ],
    "grammarHint": "مُعَلِّمًا hol vazifasida mansub (tanvin fatha), الْمَدْرَسَةِ jar (kasra)."
  },
  {
    "id": 20,
    "cat": "tashkil",
    "catName": "Tashkil va Imlo Diktanti",
    "prompt": "To‘liq tashkil bilan yozing: اللّغة العربيّة (Arab tili)",
    "target": "اللُّغَةُ الْعَرَبِيَّةُ",
    "vocabHint": [
      "اللُّغَةُ — til",
      "الْعَرَبِيَّةُ — arabcha"
    ],
    "grammarHint": "اللُّغَةُ da ل shadda+damma, الْعَرَبِيَّةُ da ي shadda+fatha."
  },
  {
    "id": 21,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan to‘g‘ri gap tuzing: [أَنْتَ / أَيْنَ / مِنْ / يَا مَحْمُودُ؟]",
    "target": "مِنْ أَيْنَ أَنْتَ يَا مَحْمُودُ؟",
    "vocabHint": [
      "مِنْ أَيْنَ — qayerdan",
      "أَنْتَ — sen (muzakkar)"
    ],
    "grammarHint": "So‘roq iborasi (مِنْ أَيْنَ) gap boshida keladi."
  },
  {
    "id": 22,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... هَذَا؟ — هَذَا صَدِيقِي يَاسِرٌ. (Bu kim?)",
    "target": "مَنْ هَذَا؟",
    "vocabHint": [
      "مَنْ — kim",
      "هَذَا — bu (muzakkar)"
    ],
    "grammarHint": "Shaxs haqida so‘rash uchun مَنْ ishlatiladi."
  },
  {
    "id": 23,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... هَذِهِ؟ — هَذِهِ حَقِيبَةٌ. (Bu nima?)",
    "target": "مَا هَذِهِ؟",
    "vocabHint": [
      "مَا — nima",
      "هَذِهِ — bu (muannas)"
    ],
    "grammarHint": "Narsa-buyum (حَقِيبَةٌ) uchun مَا so‘roq so‘zi qo‘llanadi."
  },
  {
    "id": 24,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan gap tuzing: [فِي / أَعْمَلُ / طَبِيبَةً / الْمُسْتَشْفَى]",
    "target": "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى",
    "vocabHint": [
      "أَعْمَلُ — ishlayman",
      "طَبِيبَةً — ayol shifokor",
      "الْمُسْتَشْفَى — kasalxona"
    ],
    "grammarHint": "Fe’l (أَعْمَلُ) + kasb (طَبِيبَةً) + joy (فِي الْمُسْتَشْفَى)."
  },
  {
    "id": 25,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: أَنَا ...... مِصْرَ، ...... مَدِينَةِ الْقَاهِرَةِ.",
    "target": "أَنَا مِنْ مِصْرَ، مِنْ مَدِينَةِ الْقَاهِرَةِ",
    "vocabHint": [
      "مِنْ — -dan (predlog)",
      "مَدِينَةِ — shahar"
    ],
    "grammarHint": "Kelib chiqish davlati va shahri oldidan مِنْ predlogi keladi."
  },
  {
    "id": 26,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... حَالُكِ يَا عَائِشَةُ؟ (Ahvolingiz qanday?)",
    "target": "كَيْفَ حَالُكِ يَا عَائِشَةُ؟",
    "vocabHint": [
      "كَيْفَ — qanday",
      "حَالُكِ — ahvoling (ayolga)"
    ],
    "grammarHint": "Hol-ahvol so‘rashda كَيْفَ ishlatiladi."
  },
  {
    "id": 27,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan gap tuzing: [الطُّلَّابُ / الصَّفِّ / أَيْنَ / فِي / ؟]",
    "target": "أَيْنَ الطُّلَّابُ؟ الطُّلَّابُ فِي الصَّفِّ",
    "vocabHint": [
      "أَيْنَ — qayerda",
      "الطُّلَّابُ — talabalar",
      "الصَّفِّ — sinf"
    ],
    "grammarHint": "Avval savol (أَيْنَ الطُّلَّابُ؟), so‘ng javob (الطُّلَّابُ فِي الصَّفِّ)."
  },
  {
    "id": 28,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... تَعْمَلُ؟ — أَعْمَلُ مُعَلِّمًا. (Nima ish qilasiz?)",
    "target": "مَاذَا تَعْمَلُ؟",
    "vocabHint": [
      "مَاذَا — nima",
      "تَعْمَلُ — ishlaysan"
    ],
    "grammarHint": "Fe’l oldidan «nima» ma’nosida مَاذَا keladi."
  },
  {
    "id": 29,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... طَالِبَةٌ فِي الْجَامِعَةِ. (Men universitetda talaba qizman)",
    "target": "أَنَا طَالِبَةٌ فِي الْجَامِعَةِ",
    "vocabHint": [
      "أَنَا — men",
      "طَالِبَةٌ — talaba qiz"
    ],
    "grammarHint": "1-shaxs birlik uchun أَنَا qo‘llanadi."
  },
  {
    "id": 30,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... صَدِيقَتِي، ...... مِنْ سُورِيَا. (Bu dugonam, u Suriyadan)",
    "target": "هَذِهِ صَدِيقَتِي، هِيَ مِنْ سُورِيَا",
    "vocabHint": [
      "هَذِهِ — bu (muannas)",
      "هِيَ — u (muannas)"
    ],
    "grammarHint": "Muannas shaxsga ko‘rsatishda هَذِهِ, olmoshda هِيَ keladi."
  },
  {
    "id": 31,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan gap tuzing: [سَاعَاتٍ / يَوْمٍ / أَعْمَلُ / خَمْسَ / كُلَّ]",
    "target": "أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ",
    "vocabHint": [
      "خَمْسَ سَاعَاتٍ — besh soat",
      "كُلَّ يَوْمٍ — har kuni"
    ],
    "grammarHint": "Sanoq son + sanalmish ko‘plikda (خَمْسَ سَاعَاتٍ) keladi."
  },
  {
    "id": 32,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... مِنْ مِصْرَ، مِنْ مَدِينَةِ الْقَاهِرَةِ. (U [erkak] Misrdan)",
    "target": "هُوَ مِنْ مِصْرَ، مِنْ مَدِينَةِ الْقَاهِرَةِ",
    "vocabHint": [
      "هُوَ — u (muzakkar)"
    ],
    "grammarHint": "3-shaxs muzakkar birlik: هُوَ."
  },
  {
    "id": 33,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... تَعْمَلِينَ يَا نُورُ؟ — فِي الْمَدْرَسَةِ. (Qayerda ishlaysiz?)",
    "target": "أَيْنَ تَعْمَلِينَ يَا نُورُ؟",
    "vocabHint": [
      "أَيْنَ — qayerda",
      "تَعْمَلِينَ — ishlaysan (ayol)"
    ],
    "grammarHint": "Joy so‘ralganda أَيْنَ ishlatiladi."
  },
  {
    "id": 34,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan gap tuzing: [اللُّغَةَ / فِي / أَدْرُسُ / الْعَرَبِيَّةَ / الْجَامِعَةِ]",
    "target": "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْجَامِعَةِ",
    "vocabHint": [
      "أَدْرُسُ — o‘qiyman",
      "اللُّغَةَ الْعَرَبِيَّةَ — arab tilini"
    ],
    "grammarHint": "Mavsuf + sifat birikmasi: اللُّغَةَ الْعَرَبِيَّةَ."
  },
  {
    "id": 35,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... اسْمُكَ؟ — اسْمِي زَايِدٌ. (Ismingiz nima?)",
    "target": "مَا اسْمُكَ؟",
    "vocabHint": [
      "مَا — nima",
      "اسْمُكَ — isming"
    ],
    "grammarHint": "Ism so‘raganda مَا اسْمُكَ؟ deyiladi."
  },
  {
    "id": 36,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan gap tuzing: [بِلِقَائِكَ / سَعِيدٌ / جِدًّا / أَنَا]",
    "target": "أَنَا سَعِيدٌ جِدًّا بِلِقَائِكَ",
    "vocabHint": [
      "سَعِيدٌ جِدًّا — juda xursand",
      "بِلِقَائِكَ — uchrashuving bilan"
    ],
    "grammarHint": "جِدًّا ravishi sifatdan (سَعِيدٌ) keyin keladi."
  },
  {
    "id": 37,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... مَدْرَسَةٌ كَبِيرَةٌ. (Bu katta maktab)",
    "target": "هَذِهِ مَدْرَسَةٌ كَبِيرَةٌ",
    "vocabHint": [
      "مَدْرَسَةٌ — maktab",
      "كَبِيرَةٌ — katta"
    ],
    "grammarHint": "مَدْرَسَةٌ muannas bo‘lgani uchun هَذِهِ ishlatiladi."
  },
  {
    "id": 38,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: ...... طَالِبَةٌ مُجْتَهِدَةٌ. (Sen tirishqoq talaba qizsan)",
    "target": "أَنْتِ طَالِبَةٌ مُجْتَهِدَةٌ",
    "vocabHint": [
      "أَنْتِ — sen (muannas)",
      "مُجْتَهِدَةٌ — tirishqoq"
    ],
    "grammarHint": "2-shaxs muannas birlik: أَنْتِ."
  },
  {
    "id": 39,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Aralash so‘zlardan gap tuzing: [مُدِيرَةُ / هِيَ / مَدْرَسَةٍ / السُّودَانِ / مِنْ]",
    "target": "هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ",
    "vocabHint": [
      "مُدِيرَةُ مَدْرَسَةٍ — maktab mudirasi",
      "السُّودَانِ — Sudan"
    ],
    "grammarHint": "مِنْ predlogi السُّودَانِ oldida مِنَ ko‘rinishini oladi."
  },
  {
    "id": 40,
    "cat": "order",
    "catName": "Gap Tartiblash va Bo‘sh Joy",
    "prompt": "Bo‘sh joyni to‘ldiring: الطُّلَّابُ ...... الصَّفِّ وَالْمُعَلِّمُ ...... الْجَامِعَةِ.",
    "target": "الطُّلَّابُ فِي الصَّفِّ وَالْمُعَلِّمُ فِي الْجَامِعَةِ",
    "vocabHint": [
      "فِي — -da (ichida)"
    ],
    "grammarHint": "O‘rin-joy bildirish uchun فِي predlogi qo‘llanadi."
  },
  {
    "id": 41,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: كَيْفَ حَالُكَ؟ (Erkakka → Ayolga)",
    "target": "كَيْفَ حَالُكِ؟",
    "vocabHint": [
      "حَالُكَ → حَالُكِ"
    ],
    "grammarHint": "ـكَ qo‘shimchasi muannasda ـكِ ga o‘zgaradi."
  },
  {
    "id": 42,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: مَا اسْمُكَ؟ (Erkakka → Ayolga)",
    "target": "مَا اسْمُكِ؟",
    "vocabHint": [
      "اسْمُكَ → اسْمُكِ"
    ],
    "grammarHint": "Muzakkar ـكَ o‘rniga muannas ـكِ qo‘yiladi."
  },
  {
    "id": 43,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: أَهْلًا بِكَ (Erkakka → Ayolga)",
    "target": "أَهْلًا بِكِ",
    "vocabHint": [
      "بِكَ → بِكِ"
    ],
    "grammarHint": "بِ predlogiga qo‘shilgan olmosh ـكِ bo‘ladi."
  },
  {
    "id": 44,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: تَشَرَّفْتُ بِكَ (Erkakka → Ayolga)",
    "target": "تَشَرَّفْتُ بِكِ",
    "vocabHint": [
      "بِكَ → بِكِ"
    ],
    "grammarHint": "Ayol kishiga nisbatan بِكِ ishlatiladi."
  },
  {
    "id": 45,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: مِنْ أَيْنَ أَنْتَ؟ (Erkakka → Ayolga)",
    "target": "مِنْ أَيْنَ أَنْتِ؟",
    "vocabHint": [
      "أَنْتَ → أَنْتِ"
    ],
    "grammarHint": "أَنْتَ (fatha) → أَنْتِ (kasra)."
  },
  {
    "id": 46,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: أَنْتَ طَالِبٌ مُجْتَهِدٌ",
    "target": "أَنْتِ طَالِبَةٌ مُجْتَهِدَةٌ",
    "vocabHint": [
      "طَالِبٌ → طَالِبَةٌ",
      "مُجْتَهِدٌ → مُجْتَهِدَةٌ"
    ],
    "grammarHint": "Olmosh, ot va sifat oxiriga ta marbuta (ـة) qo‘shiladi."
  },
  {
    "id": 47,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: هُوَ مُعَلِّمٌ نَشِيطٌ",
    "target": "هِيَ مُعَلِّمَةٌ نَشِيطَةٌ",
    "vocabHint": [
      "هُوَ → هِيَ",
      "مُعَلِّمٌ → مُعَلِّمَةٌ"
    ],
    "grammarHint": "هُوَ olmoshi هِيَ ga, ot va sifat muannasga o‘zgaradi."
  },
  {
    "id": 48,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: هَذَا صَدِيقِي، هُوَ مِنْ مِصْرَ",
    "target": "هَذِهِ صَدِيقَتِي، هِيَ مِنْ مِصْرَ",
    "vocabHint": [
      "هَذَا → هَذِهِ",
      "صَدِيقِي → صَدِيقَتِي"
    ],
    "grammarHint": "هَذَا → هَذِهِ, صَدِيقِي (do‘stim) → صَدِيقَتِي (dugonam)."
  },
  {
    "id": 49,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muzakkarga aylantiring: هِيَ طَبِيبَةٌ مَاهِرَةٌ",
    "target": "هُوَ طَبِيبٌ مَاهِرٌ",
    "vocabHint": [
      "هِيَ → هُوَ",
      "طَبِيبَةٌ → طَبِيبٌ"
    ],
    "grammarHint": "هِيَ → هُوَ, ta marbutalar (ـة) olib tashlanadi."
  },
  {
    "id": 50,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muzakkarga aylantiring: أَنْتِ مُهَنْدِسَةٌ ذَكِيَّةٌ",
    "target": "أَنْتَ مُهَنْدِسٌ ذَكِيٌّ",
    "vocabHint": [
      "أَنْتِ → أَنْتَ",
      "ذَكِيَّةٌ → ذَكِيٌّ"
    ],
    "grammarHint": "ذَكِيَّةٌ muzakkarda ذَكِيٌّ (shadda+tanvin damma) bo‘ladi."
  },
  {
    "id": 51,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: هَذَا رَجُلٌ قَوِيٌّ",
    "target": "هَذِهِ امْرَأَةٌ قَوِيَّةٌ",
    "vocabHint": [
      "رَجُلٌ → امْرَأَةٌ",
      "قَوِيٌّ → قَوِيَّةٌ"
    ],
    "grammarHint": "رَجُلٌ (erkak) so‘zining muannas jufti امْرَأَةٌ (ayol)."
  },
  {
    "id": 52,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: أَنَا سُورِيٌّ، أَعْمَلُ مُعَلِّمًا",
    "target": "أَنَا سُورِيَّةٌ، أَعْمَلُ مُعَلِّمَةً",
    "vocabHint": [
      "سُورِيٌّ → سُورِيَّةٌ",
      "مُعَلِّمًا → مُعَلِّمَةً"
    ],
    "grammarHint": "أَنَا o‘zgarmaydi, nisba va kasb muannas shakl oladi."
  },
  {
    "id": 53,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: مَا عَمَلُكَ؟",
    "target": "مَا عَمَلُكِ؟",
    "vocabHint": [
      "عَمَلُكَ → عَمَلُكِ"
    ],
    "grammarHint": "2-shaxs birlik muannas egalik qo‘shimchasi ـكِ."
  },
  {
    "id": 54,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: مَاذَا تَعْمَلُ؟ (Erkakka → Ayolga)",
    "target": "مَاذَا تَعْمَلِينَ؟",
    "vocabHint": [
      "تَعْمَلُ → تَعْمَلِينَ"
    ],
    "grammarHint": "Hozirgi zamon fe’li 2-shaxs muannasda ـينَ qo‘shimchasi oladi."
  },
  {
    "id": 55,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: أَيْنَ تَدْرُسُ؟ (Erkakka → Ayolga)",
    "target": "أَيْنَ تَدْرُسِينَ؟",
    "vocabHint": [
      "تَدْرُسُ → تَدْرُسِينَ"
    ],
    "grammarHint": "تَدْرُسُ (o‘qiysan — muzakkar) → تَدْرُسِينَ (muannas)."
  },
  {
    "id": 56,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muzakkarga aylantiring: هَذِهِ مُدِيرَةُ الْمَدْرَسَةِ",
    "target": "هَذَا مُدِيرُ الْمَدْرَسَةِ",
    "vocabHint": [
      "هَذِهِ → هَذَا",
      "مُدِيرَةُ → مُدِيرُ"
    ],
    "grammarHint": "هَذِهِ → هَذَا, مُدِيرَةُ → مُدِيرُ."
  },
  {
    "id": 57,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: سَعِيدٌ بِلِقَائِكَ (Erkak erkakka → Ayol ayolga)",
    "target": "سَعِيدَةٌ بِلِقَائِكِ",
    "vocabHint": [
      "سَعِيدٌ → سَعِيدَةٌ",
      "بِلِقَائِكَ → بِلِقَائِكِ"
    ],
    "grammarHint": "So‘zlovchi ayol bo‘lsa سَعِيدَةٌ, tinglovchi ayol bo‘lsa بِلِقَائِكِ."
  },
  {
    "id": 58,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: هُوَ يَعْمَلُ فِي الْمُسْتَشْفَى",
    "target": "هِيَ تَعْمَلُ فِي الْمُسْتَشْفَى",
    "vocabHint": [
      "هُوَ يَعْمَلُ → هِيَ تَعْمَلُ"
    ],
    "grammarHint": "3-shaxs muannasda fe’l يـ o‘rniga تـ bilan boshlanadi: تَعْمَلُ."
  },
  {
    "id": 59,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: هُوَ يَذْهَبُ إِلَى الْجَامِعَةِ",
    "target": "هِيَ تَذْهَبُ إِلَى الْجَامِعَةِ",
    "vocabHint": [
      "يَذْهَبُ → تَذْهَبُ"
    ],
    "grammarHint": "يَذْهَبُ (u boradi — erkak) → تَذْهَبُ (u boradi — ayol)."
  },
  {
    "id": 60,
    "cat": "gender",
    "catName": "Jins va Olmosh Almashtirish",
    "prompt": "Muannasga aylantiring: أَنَا مِصْرِيٌّ مِنْ مَدِينَةِ الْقَاهِرَةِ",
    "target": "أَنَا مِصْرِيَّةٌ مِنْ مَدِينَةِ الْقَاهِرَةِ",
    "vocabHint": [
      "مِصْرِيٌّ → مِصْرِيَّةٌ"
    ],
    "grammarHint": "Nisba sifatiga ـةٌ qo‘shiladi: مِصْرِيَّةٌ."
  },
  {
    "id": 61,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا اسْمُهُ؟ (Kartochka: كَمَالٌ عَبْدُ اللَّهِ)",
    "target": "اسْمُهُ كَمَالٌ عَبْدُ اللَّهِ",
    "vocabHint": [
      "اسْمُهُ — uning ismi"
    ],
    "grammarHint": "Muzakkar shaxsning ismini aytishda اسْمُهُ ... ishlatiladi."
  },
  {
    "id": 62,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: كَمْ عُمْرُ كَمَالٍ؟ (30 yosh)",
    "target": "عُمْرُهُ ثَلَاثُونَ عَامًا",
    "vocabHint": [
      "عُمْرُهُ — uning yoshi",
      "ثَلَاثُونَ عَامًا — 30 yosh"
    ],
    "grammarHint": "30 soni arabchada ثَلَاثُونَ, yosh so‘zi عَامًا."
  },
  {
    "id": 63,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا عَمَلُ كَمَالٍ؟ (O‘qituvchi)",
    "target": "هُوَ يَعْمَلُ مُعَلِّمًا",
    "vocabHint": [
      "يَعْمَلُ مُعَلِّمًا — o‘qituvchi bo‘lib ishlaydi"
    ],
    "grammarHint": "Kasbni bildirishda يَعْمَلُ + mansub ot (مُعَلِّمًا) ishlatiladi."
  },
  {
    "id": 64,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مِنْ أَيْنَ كَمَالٌ؟ (Suriya)",
    "target": "هُوَ مِنْ سُورِيَا",
    "vocabHint": [
      "مِنْ سُورِيَا — Suriyadan"
    ],
    "grammarHint": "هُوَ مِنْ سُورِيَا."
  },
  {
    "id": 65,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا اسْمُهُ؟ (Kartochka: أَحْمَدُ صَابِرٍ)",
    "target": "اسْمُهُ أَحْمَدُ صَابِرٍ",
    "vocabHint": [
      "اسْمُهُ — uning ismi"
    ],
    "grammarHint": "اسْمُهُ أَحْمَدُ صَابِرٍ."
  },
  {
    "id": 66,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: كَمْ عُمْرُ أَحْمَدَ؟ (40 yosh)",
    "target": "عُمْرُهُ أَرْبَعُونَ عَامًا",
    "vocabHint": [
      "أَرْبَعُونَ عَامًا — 40 yosh"
    ],
    "grammarHint": "40 soni — أَرْبَعُونَ."
  },
  {
    "id": 67,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا عَمَلُ أَحْمَدَ وَمِنْ أَيْنَ هُوَ؟ (Shifokor, Iordaniya)",
    "target": "هُوَ طَبِيبٌ مِنَ الْأُرْدُنِّ",
    "vocabHint": [
      "طَبِيبٌ — shifokor",
      "الْأُرْدُنِّ — Iordaniya"
    ],
    "grammarHint": "هُوَ طَبِيبٌ مِنَ الْأُرْدُنِّ."
  },
  {
    "id": 68,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا اسْمُهَا؟ (Kartochka: فَاطِمَةُ مُحَمَّدٍ الْبَكْرِيُّ)",
    "target": "اسْمُهَا فَاطِمَةُ مُحَمَّدٍ الْبَكْرِيُّ",
    "vocabHint": [
      "اسْمُهَا — uning ismi (ayol)"
    ],
    "grammarHint": "Muannas uchun اسْمُهَا qo‘llanadi."
  },
  {
    "id": 69,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: كَمْ عُمْرُ فَاطِمَةَ؟ (35 yosh)",
    "target": "عُمْرُهَا خَمْسَةٌ وَثَلَاثُونَ عَامًا",
    "vocabHint": [
      "عُمْرُهَا — uning yoshi",
      "خَمْسَةٌ وَثَلَاثُونَ — 35"
    ],
    "grammarHint": "35 — خَمْسَةٌ وَثَلَاثُونَ عَامًا."
  },
  {
    "id": 70,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا عَمَلُ فَاطِمَةَ وَمِنْ أَيْنَ هِيَ؟ (Uy bekasi, Misr)",
    "target": "هِيَ رَبَّةُ بَيْتٍ مِنْ مِصْرَ",
    "vocabHint": [
      "رَبَّةُ بَيْتٍ — uy bekasi",
      "مِصْرَ — Misr"
    ],
    "grammarHint": "هِيَ رَبَّةُ بَيْتٍ مِنْ مِصْرَ."
  },
  {
    "id": 71,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا اسْمُهَا؟ (Kartochka: رَاوِيَةُ حَمَدٍ)",
    "target": "اسْمُهَا رَاوِيَةُ حَمَدٍ",
    "vocabHint": [
      "اسْمُهَا — uning ismi (ayol)"
    ],
    "grammarHint": "اسْمُهَا رَاوِيَةُ حَمَدٍ."
  },
  {
    "id": 72,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: كَمْ عُمْرُ رَاوِيَةَ؟ (38 yosh)",
    "target": "عُمْرُهَا ثَمَانِيَةٌ وَثَلَاثُونَ عَامًا",
    "vocabHint": [
      "ثَمَانِيَةٌ وَثَلَاثُونَ — 38"
    ],
    "grammarHint": "38 — ثَمَانِيَةٌ وَثَلَاثُونَ عَامًا."
  },
  {
    "id": 73,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Kartochka savoliga javob yozing: مَا عَمَلُ رَاوِيَةَ وَمِنْ أَيْنَ هِيَ؟ (Maktab mudirasi, Sudan)",
    "target": "هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ",
    "vocabHint": [
      "مُدِيرَةُ مَدْرَسَةٍ — maktab mudirasi",
      "السُّودَانِ — Sudan"
    ],
    "grammarHint": "هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ."
  },
  {
    "id": 74,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Suhbat asosida javob yozing: مِنْ أَيْنَ زَايِدٌ؟ (BAA, Dubay)",
    "target": "زَايِدٌ مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَيَّ",
    "vocabHint": [
      "الْإِمَارَاتِ — Amirliklar",
      "دُبَيَّ — Dubay"
    ],
    "grammarHint": "زَايِدٌ مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَيَّ."
  },
  {
    "id": 75,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Suhbat asosida javob yozing: مِنْ أَيْنَ مَحْمُودٌ؟ (Iordaniya, Amman)",
    "target": "مَحْمُودٌ مِنَ الْأُرْدُنِّ، مِنْ مَدِينَةِ عَمَّانَ",
    "vocabHint": [
      "الْأُرْدُنِّ — Iordaniya",
      "عَمَّانَ — Amman"
    ],
    "grammarHint": "مَحْمُودٌ مِنَ الْأُرْدُنِّ، مِنْ مَدِينَةِ عَمَّانَ."
  },
  {
    "id": 76,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Matn asosida javob yozing: مَا عَمَلُ زَيْنَبَ وَأَيْنَ تَعْمَلُ؟ (Kasalxonada shifokor)",
    "target": "زَيْنَبُ تَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى",
    "vocabHint": [
      "طَبِيبَةً — shifokor ayol",
      "الْمُسْتَشْفَى — kasalxona"
    ],
    "grammarHint": "زَيْنَبُ تَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى."
  },
  {
    "id": 77,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Matn asosida javob yozing: كَمْ عُمْرُ زَيْنَبَ وَمِنْ أَيْنَ هِيَ؟ (30 yosh, Saudiya — Ar-Riyod)",
    "target": "عُمْرُهَا ثَلَاثُونَ عَامًا وَهِيَ مِنْ مَدِينَةِ الرِّيَاضِ",
    "vocabHint": [
      "الرِّيَاضِ — Ar-Riyod"
    ],
    "grammarHint": "عُمْرُهَا ثَلَاثُونَ عَامًا وَهِيَ مِنْ مَدِينَةِ الرِّيَاضِ."
  },
  {
    "id": 78,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Suhbat asosida javob yozing: أَيْنَ تَدْرُسُ نُورُ؟ (Universitetda, 3-kursda)",
    "target": "نُورُ طَالِبَةٌ فِي الْجَامِعَةِ، فِي السَّنَةِ الثَّالِثَةِ",
    "vocabHint": [
      "السَّنَةِ الثَّالِثَةِ — uchinchi kurs"
    ],
    "grammarHint": "نُورُ طَالِبَةٌ فِي الْجَامِعَةِ، فِي السَّنَةِ الثَّالِثَةِ."
  },
  {
    "id": 79,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "Suhbat asosida javob yozing: مَا عَمَلُ عَائِشَةَ وَمِنْ أَيْنَ هِيَ؟ (Maktabda muallima, Qohira)",
    "target": "عَائِشَةُ مُعَلِّمَةٌ فِي الْمَدْرَسَةِ وَهِيَ مِنَ الْقَاهِرَةِ",
    "vocabHint": [
      "مُعَلِّمَةٌ — muallima",
      "الْقَاهِرَةِ — Qohira"
    ],
    "grammarHint": "عَائِشَةُ مُعَلِّمَةٌ فِي الْمَدْرَسَةِ وَهِيَ مِنَ الْقَاهِرَةِ."
  },
  {
    "id": 80,
    "cat": "cards",
    "catName": "Kartochka va Savol–Javob",
    "prompt": "O‘zingiz haqingizda kartochka gapi tuzing: Men O‘zbekistondanman, Toshkent shahridan, universitetda talabaman.",
    "target": "أَنَا مِنْ أُوزْبَكِسْتَانَ، مِنْ مَدِينَةِ طَشْقَنْدَ، وَأَنَا طَالِبٌ فِي الْجَامِعَةِ",
    "vocabHint": [
      "أُوزْبَكِسْتَانَ — O‘zbekiston",
      "طَشْقَنْدَ — Toshkent",
      "طَالِبٌ — talaba"
    ],
    "grammarHint": "أَنَا مِنْ أُوزْبَكِسْتَانَ، مِنْ مَدِينَةِ طَشْقَنْدَ، وَأَنَا طَالِبٌ فِي الْجَامِعَةِ."
  }
];

function buildSections12To15ForVahda1(startId = 81) {
  const matchItems = [
    { q: "السَّلَامُ عَلَيْكُمْ", a: "وَعَلَيْكُمُ السَّلَامُ", h: ["السَّلَامُ عَلَيْكُمْ", "وَعَلَيْكُمُ السَّلَامُ"], g: "Salomga javob berish qolipi." },
    { q: "صَبَاحُ الْخَيْرِ", a: "صَبَاحُ النُّورِ", h: ["صَبَاحُ الْخَيْرِ", "صَبَاحُ النُّورِ"], g: "Ertalabki salomlashuv va javobi." },
    { q: "مَسَاءُ الْخَيْرِ", a: "مَسَاءُ النُّورِ", h: ["مَسَاءُ الْخَيْرِ", "مَسَاءُ النُّورِ"], g: "Kechki salomlashuv va javobi." },
    { q: "أَهْلًا وَسَهْلًا", a: "أَهْلًا بِكَ", h: ["أَهْلًا وَسَهْلًا", "أَهْلًا بِكَ"], g: "Xush kelibsiz iborasiga muzakkar javob." },
    { q: "أَهْلًا وَسَهْلًا (لِمُؤَنَّثَةٍ)", a: "أَهْلًا بِكِ", h: ["أَهْلًا وَسَهْلًا", "أَهْلًا بِكِ"], g: "Ayol kishiga javobda ـكِ ishlatiladi." },
    { q: "كَيْفَ حَالُكَ؟", a: "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ", h: ["كَيْفَ حَالُكَ", "بِخَيْرٍ"], g: "Hol-ahvol so‘rashga tabiiy javob." },
    { q: "كَيْفَ حَالُكِ؟", a: "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ", h: ["كَيْفَ حَالُكِ", "وَالْحَمْدُ لِلَّهِ"], g: "Muannasga berilgan savolga javob." },
    { q: "مَا اسْمُكَ؟", a: "اسْمِي أَحْمَدُ", h: ["مَا اسْمُكَ", "اسْمِي"], g: "Ism so‘rash va javob berish." },
    { q: "مَا اسْمُكِ؟", a: "اسْمِي عَائِشَةُ", h: ["مَا اسْمُكِ", "اسْمِي"], g: "Muannas ism so‘rashga javob." },
    { q: "مِنْ أَيْنَ أَنْتَ؟", a: "أَنَا مِنْ أُوزْبَكِسْتَانَ", h: ["مِنْ أَيْنَ أَنْتَ", "أَنَا مِنْ"], g: "Kelib chiqish davlatini aytish." },
    { q: "مِنْ أَيْنَ أَنْتِ؟", a: "أَنَا مِنْ مِصْرَ", h: ["مِنْ أَيْنَ أَنْتِ", "مِنْ مِصْرَ"], g: "Muannas shaxsning davlatini aytishi." },
    { q: "مَا عَمَلُكَ؟", a: "أَعْمَلُ مُعَلِّمًا", h: ["مَا عَمَلُكَ", "أَعْمَلُ مُعَلِّمًا"], g: "Kasb so‘rash va muzakkar javob." },
    { q: "مَا عَمَلُكِ؟", a: "أَعْمَلُ طَبِيبَةً", h: ["مَا عَمَلُكِ", "أَعْمَلُ طَبِيبَةً"], g: "Kasb so‘rash va muannas javob." },
    { q: "مَاذَا تَعْمَلُ؟", a: "أَعْمَلُ مُهَنْدِسًا", h: ["مَاذَا تَعْمَلُ", "مُهَنْدِسًا"], g: "Nima ish qilasan? — Muhandis bo‘lib ishlayman." },
    { q: "مَاذَا تَعْمَلِينَ؟", a: "أَعْمَلُ مُعَلِّمَةً", h: ["مَاذَا تَعْمَلِينَ", "مُعَلِّمَةً"], g: "Muannas 2-shaxs fe’liga javob." },
    { q: "أَيْنَ تَعْمَلُ؟", a: "أَعْمَلُ فِي الْجَامِعَةِ", h: ["أَيْنَ تَعْمَلُ", "فِي الْجَامِعَةِ"], g: "Ish joyini aytishda فِي predlogi." },
    { q: "أَيْنَ تَعْمَلِينَ؟", a: "أَعْمَلُ فِي الْمُسْتَشْفَى", h: ["أَيْنَ تَعْمَلِينَ", "فِي الْمُسْتَشْفَى"], g: "Kasalxonada ishlashni bildirish." },
    { q: "مَنْ هَذَا؟", a: "هَذَا صَدِيقِي يَاسِرٌ", h: ["مَنْ هَذَا", "هَذَا صَدِيقِي"], g: "Shaxs haqida مَنْ bilan savol." },
    { q: "مَنْ هَذِهِ؟", a: "هَذِهِ صَدِيقَتِي نُورُ", h: ["مَنْ هَذِهِ", "هَذِهِ صَدِيقَتِي"], g: "Muannas shaxs haqida savol-javob." },
    { q: "مَا هَذَا؟", a: "هَذَا كِتَابٌ", h: ["مَا هَذَا", "هَذَا كِتَابٌ"], g: "Muzakkar narsa haqida savol-javob." },
    { q: "مَا هَذِهِ؟", a: "هَذِهِ حَقِيبَةٌ", h: ["مَا هَذِهِ", "هَذِهِ حَقِيبَةٌ"], g: "Muannas narsa haqida savol-javob." },
    { q: "تَشَرَّفْتُ بِكَ", a: "وَأَنَا أَيْضًا", h: ["تَشَرَّفْتُ بِكَ", "وَأَنَا أَيْضًا"], g: "Tanishuv mamnuniyatiga javob." },
    { q: "سَعِيدٌ بِلِقَائِكَ", a: "سَعِيدٌ بِلِقَائِكَ أَيْضًا", h: ["سَعِيدٌ بِلِقَائِكَ", "أَيْضًا"], g: "Uchrashuv xursandchiligiga javob." },
    { q: "مَعَ السَّلَامَةِ", a: "فِي أَمَانِ اللَّهِ", h: ["مَعَ السَّلَامَةِ", "فِي أَمَانِ اللَّهِ"], g: "Xayrlashuv va unga munosib javob." },
    { q: "إِلَى اللِّقَاءِ", a: "مَعَ السَّلَامَةِ", h: ["إِلَى اللِّقَاءِ", "مَعَ السَّلَامَةِ"], g: "Ko‘rishguncha xayrlashuv jufti." }
  ];

  const listeningItems = [
    { p: "Audio diktant: Tinglang va salomlashuv gapini yozing:", t: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", h: ["السَّلَامُ عَلَيْكُمْ", "وَرَحْمَةُ اللَّهِ"], g: "To‘liq salomlashuv iborasi." },
    { p: "Audio diktant: Tinglang va javob jumlasini yozing:", t: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللَّهِ", h: ["وَعَلَيْكُمُ السَّلَامُ", "وَرَحْمَةُ اللَّهِ"], g: "Salomga to‘liq javob." },
    { p: "Audio diktant: Ertalabki salomlashuvni yozing:", t: "صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ", h: ["صَبَاحُ الْخَيْرِ", "يَا أُسْتَاذُ"], g: "Nido + ustoz murojaati." },
    { p: "Audio diktant: Ertalabki javobni yozing:", t: "صَبَاحُ النُّورِ يَا طَالِبُ", h: ["صَبَاحُ النُّورِ", "يَا طَالِبُ"], g: "Munodo birlikda bir damma oladi." },
    { p: "Audio diktant: Kechki salomlashuvni yozing:", t: "مَسَاءُ الْخَيْرِ يَا صَدِيقِي", h: ["مَسَاءُ الْخَيْرِ", "يَا صَدِيقِي"], g: "مَسَاءُ الْخَيْرِ birikmasi." },
    { p: "Audio diktant: Hol-ahvol so‘rashni yozing:", t: "كَيْفَ حَالُكَ الْيَوْمَ؟", h: ["كَيْفَ حَالُكَ", "الْيَوْمَ"], g: "Bugungi ahvolni so‘rash." },
    { p: "Audio diktant: Hol-ahvol javobini yozing:", t: "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ", h: ["بِخَيْرٍ", "وَالْحَمْدُ لِلَّهِ"], g: "Tanvin kasrali بِخَيْرٍ." },
    { p: "Audio diktant: Ism so‘rash gapini yozing:", t: "مَا اسْمُكَ يَا أَخِي؟", h: ["مَا اسْمُكَ", "يَا أَخِي"], g: "Muzakkar shaxsga murojaat." },
    { p: "Audio diktant: Muannas ism so‘rashni yozing:", t: "مَا اسْمُكِ يَا أُخْتِي؟", h: ["مَا اسْمُكِ", "يَا أُخْتِي"], g: "Muannas shaxsga murojaat (-كِ)." },
    { p: "Audio diktant: Ism aytish jumlasini yozing:", t: "اسْمِي زَايِدٌ وَأَنَا مِنَ الْإِمَارَاتِ", h: ["اسْمِي", "مِنَ الْإِمَارَاتِ"], g: "Ism va davlatni bog‘lash." },
    { p: "Audio diktant: Kelib chiqish shahrini yozing:", t: "أَنَا مِنْ مَدِينَةِ الْقَاهِرَةِ", h: ["مِنْ مَدِينَةِ", "الْقَاهِرَةِ"], g: "Izofa birikmasi: مَدِينَةِ الْقَاهِرَةِ." },
    { p: "Audio diktant: Kasb haqidagi gapni yozing:", t: "أَعْمَلُ مُعَلِّمًا فِي الْمَدْرَسَةِ", h: ["أَعْمَلُ مُعَلِّمًا", "فِي الْمَدْرَسَةِ"], g: "مُعَلِّمًا mansub, الْمَدْرَسَةِ majrur." },
    { p: "Audio diktant: Muannas kasb jumlasini yozing:", t: "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى", h: ["طَبِيبَةً", "فِي الْمُسْتَشْفَى"], g: "Kasalxonada shifokor bo‘lib ishlash." },
    { p: "Audio diktant: Talabalik haqidagi gapni yozing:", t: "أَنَا طَالِبَةٌ فِي الْجَامِعَةِ", h: ["طَالِبَةٌ", "فِي الْجَامِعَةِ"], g: "Universitetda talaba qiz." },
    { p: "Audio diktant: Yoshni aytish jumlasini yozing:", t: "عُمْرِي ثَلَاثُونَ عَامًا", h: ["عُمْرِي", "ثَلَاثُونَ عَامًا"], g: "30 yosh ifodasi." },
    { p: "Audio diktant: Do‘stni tanishtirishni yozing:", t: "هَذَا صَدِيقِي يَاسِرٌ", h: ["هَذَا صَدِيقِي", "يَاسِرٌ"], g: "Muzakkar shaxsni tanishtirish." },
    { p: "Audio diktant: Dugonani tanishtirishni yozing:", t: "هَذِهِ صَدِيقَتِي عَائِشَةُ", h: ["هَذِهِ صَدِيقَتِي", "عَائِشَةُ"], g: "Muannas shaxsni tanishtirish." },
    { p: "Audio diktant: Arab tilini o‘rganishni yozing:", t: "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ", h: ["أَدْرُسُ", "اللُّغَةَ الْعَرَبِيَّةَ"], g: "Mavsuf va sifat moslashuvi." },
    { p: "Audio diktant: Xursandchilik iborasini yozing:", t: "تَشَرَّفْتُ بِمَعْرِفَتِكَ", h: ["تَشَرَّفْتُ", "بِمَعْرِفَتِكَ"], g: "Tanishuvda qo‘llanadigan ibora." },
    { p: "Audio diktant: Xayrlashuv jumlasini yozing:", t: "إِلَى اللِّقَاءِ، مَعَ السَّلَامَةِ", h: ["إِلَى اللِّقَاءِ", "مَعَ السَّلَامَةِ"], g: "Xayrlashuv iboralari." },
    { p: "Audio diktant: Ish soatini aytishni yozing:", t: "أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ", h: ["خَمْسَ سَاعَاتٍ", "كُلَّ يَوْمٍ"], g: "Son + ko‘plik majrur." },
    { p: "Audio diktant: Mudira haqidagi gapni yozing:", t: "هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ", h: ["مُدِيرَةُ مَدْرَسَةٍ", "مِنَ السُّودَانِ"], g: "Izofa va kelib chiqish." },
    { p: "Audio diktant: Shifokor haqidagi gapni yozing:", t: "هُوَ طَبِيبٌ مِنَ الْأُرْدُنِّ", h: ["طَبِيبٌ", "مِنَ الْأُرْدُنِّ"], g: "Muzakkar shaxs ta’rifi." },
    { p: "Audio diktant: Uy bekasi haqidagi gapni yozing:", t: "هِيَ رَبَّةُ بَيْتٍ مِنْ مِصْرَ", h: ["رَبَّةُ بَيْتٍ", "مِنْ مِصْرَ"], g: "Muannas kasb va davlat." },
    { p: "Audio diktant: O‘zbekistonlik talaba gapini yozing:", t: "أَنَا مِنْ أُوزْبَكِسْتَانَ، مِنْ مَدِينَةِ طَشْقَنْدَ", h: ["أُوزْبَكِسْتَانَ", "طَشْقَنْدَ"], g: "Davlat va shahar nomi." }
  ];

  const speakingItems = [
    { p: "Gapirish mashqi: Ustozi bilan salomlashing:", t: "السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ", h: ["السَّلَامُ عَلَيْكُمْ", "يَا أُسْتَاذُ"], g: "Hurmat bilan salomlashish." },
    { p: "Gapirish mashqi: Xush kelibsiz deng (erkakka):", t: "أَهْلًا وَسَهْلًا بِكَ", h: ["أَهْلًا وَسَهْلًا", "بِكَ"], g: "Muzakkar murojaat." },
    { p: "Gapirish mashqi: Xush kelibsiz deng (ayolga):", t: "أَهْلًا وَسَهْلًا بِكِ", h: ["أَهْلًا وَسَهْلًا", "بِكِ"], g: "Muannas murojaat." },
    { p: "Gapirish mashqi: Ertalab salomlashing:", t: "صَبَاحُ الْخَيْرِ", h: ["صَبَاحُ الْخَيْرِ"], g: "Tonggi salomlashuv." },
    { p: "Gapirish mashqi: Kechqurun salomlashing:", t: "مَسَاءُ الْخَيْرِ", h: ["مَسَاءُ الْخَيْرِ"], g: "Kechki salomlashuv." },
    { p: "Gapirish mashqi: Do‘stingizdan ahvol so‘rang:", t: "كَيْفَ حَالُكَ يَا صَدِيقِي؟", h: ["كَيْفَ حَالُكَ", "يَا صَدِيقِي"], g: "Hol-ahvol so‘rash." },
    { p: "Gapirish mashqi: Dugonangizdan ahvol so‘rang:", t: "كَيْفَ حَالُكِ يَا صَدِيقَتِي؟", h: ["كَيْفَ حَالُكِ", "يَا صَدِيقَتِي"], g: "Muannasga hol-ahvol so‘rash." },
    { p: "Gapirish mashqi: Yaxshi ekanligingizni ayting:", t: "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ", h: ["بِخَيْرٍ", "وَالْحَمْدُ لِلَّهِ"], g: "Shukr bilan javob berish." },
    { p: "Gapirish mashqi: Ismingizni ayting:", t: "اسْمِي أَحْمَدُ", h: ["اسْمِي"], g: "O‘zini tanishtirish." },
    { p: "Gapirish mashqi: Suhbatdoshdan ismini so‘rang (erkakka):", t: "مَا اسْمُكَ؟", h: ["مَا اسْمُكَ"], g: "Muzakkar ism so‘rash." },
    { p: "Gapirish mashqi: Suhbatdoshdan ismini so‘rang (ayolga):", t: "مَا اسْمُكِ؟", h: ["مَا اسْمُكِ"], g: "Muannas ism so‘rash." },
    { p: "Gapirish mashqi: Qayerdan ekanligingizni ayting:", t: "أَنَا مِنْ أُوزْبَكِسْتَانَ", h: ["أَنَا مِنْ", "أُوزْبَكِسْتَانَ"], g: "Davlatni aytish." },
    { p: "Gapirish mashqi: Qaysi shahardan ekanligingizni ayting:", t: "أَنَا مِنْ مَدِينَةِ طَشْقَنْدَ", h: ["مِنْ مَدِينَةِ", "طَشْقَنْدَ"], g: "Shaharni aytish." },
    { p: "Gapirish mashqi: Kasbingizni ayting (o‘qituvchi):", t: "أَعْمَلُ مُعَلِّمًا فِي الْمَدْرَسَةِ", h: ["أَعْمَلُ مُعَلِّمًا", "الْمَدْرَسَةِ"], g: "Kasb va ish joyi." },
    { p: "Gapirish mashqi: Kasbingizni ayting (shifokor ayol):", t: "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى", h: ["طَبِيبَةً", "الْمُسْتَشْفَى"], g: "Muannas kasb va ish joyi." },
    { p: "Gapirish mashqi: Talaba ekanligingizni ayting:", t: "أَنَا طَالِبٌ فِي الْجَامِعَةِ", h: ["طَالِبٌ", "الْجَامِعَةِ"], g: "Universitet talabasi." },
    { p: "Gapirish mashqi: Arab tilini o‘rganishingizni ayting:", t: "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ", h: ["أَدْرُسُ", "اللُّغَةَ الْعَرَبِيَّةَ"], g: "O‘qish fanini aytish." },
    { p: "Gapirish mashqi: Do‘stingizni tanishtiring:", t: "هَذَا صَدِيقِي مَحْمُودٌ", h: ["هَذَا صَدِيقِي"], g: "Muzakkar tanishtiruv." },
    { p: "Gapirish mashqi: Dugonangizni tanishtiring:", t: "هَذِهِ صَدِيقَتِي زَيْنَبُ", h: ["هَذِهِ صَدِيقَتِي"], g: "Muannas tanishtiruv." },
    { p: "Gapirish mashqi: Tanishganingizdan mamnunligingizni bildiring:", t: "تَشَرَّفْتُ بِكَ", h: ["تَشَرَّفْتُ بِكَ"], g: "Tanishuv iborasi." },
    { p: "Gapirish mashqi: Uchrashuvdan xursandligingizni ayting:", t: "سَعِيدٌ بِلِقَائِكَ", h: ["سَعِيدٌ بِلِقَائِكَ"], g: "Xursandchilik ifodasi." },
    { p: "Gapirish mashqi: Yoshni ayting (20 yosh):", t: "عُمْرِي عِشْرُونَ عَامًا", h: ["عُمْرِي", "عِشْرُونَ عَامًا"], g: "Yoshni ifodalash." },
    { p: "Gapirish mashqi: Nima ish qilishingizni so‘rang:", t: "مَاذَا تَعْمَلُ؟", h: ["مَاذَا تَعْمَلُ"], g: "Kasb so‘rash fe’l bilan." },
    { p: "Gapirish mashqi: Xayrlashing («Uchrashguncha»):", t: "إِلَى اللِّقَاءِ", h: ["إِلَى اللِّقَاءِ"], g: "Xayrlashuv iborasi." },
    { p: "Gapirish mashqi: Xayrlashing («Salomat bo‘ling»):", t: "مَعَ السَّلَامَةِ", h: ["مَعَ السَّلَامَةِ"], g: "Xayrlashuv iborasi." }
  ];

  const visualItems = [
    { p: "🖼️ Vaziyat: Ikki kishi uchrashib, tinchlik va baraka tilab salomlashmoqda.", t: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", h: ["السَّلَامُ عَلَيْكُمْ"], g: "Islomiy salomlashuv." },
    { p: "🖼️ Vaziyat: Quyosh chiqqan payt, ertalabki dars boshlanmoqda.", t: "صَبَاحُ الْخَيْرِ", h: ["صَبَاحُ الْخَيْرِ"], g: "Ertalabki salomlashuv." },
    { p: "🖼️ Vaziyat: Kech tushgan vaqtda do‘stlar uchrashmoqda.", t: "مَسَاءُ الْخَيْرِ", h: ["مَسَاءُ الْخَيْرِ"], g: "Kechki salomlashuv." },
    { p: "🖼️ Vaziyat: Mehmon uy eshigida kutib olinmoqda.", t: "أَهْلًا وَسَهْلًا بِكَ", h: ["أَهْلًا وَسَهْلًا"], g: "Mehmon kutib olish." },
    { p: "🖼️ Vaziyat: Suhbatdosh qo‘lini ko‘ksiga qo‘yib, sog‘ligini aytmoqda.", t: "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ", h: ["بِخَيْرٍ", "وَالْحَمْدُ لِلَّهِ"], g: "Hol-ahvol javobi." },
    { p: "🖼️ Vaziyat: Talaba o‘z ismini va o‘qish joyini aytmoqda.", t: "اسْمِي أَحْمَدُ، أَنَا طَالِبٌ فِي الْجَامِعَةِ", h: ["اسْمِي", "طَالِبٌ فِي الْجَامِعَةِ"], g: "O‘zini tanishtirish." },
    { p: "🖼️ Vaziyat: Xaritada Qohira shahri ko‘rsatilib, davlat aytilmoqda.", t: "أَنَا مِنْ مِصْرَ، مِنْ مَدِينَةِ الْقَاهِرَةِ", h: ["مِنْ مِصْرَ", "الْقَاهِرَةِ"], g: "Davlat va shahar." },
    { p: "🖼️ Vaziyat: Xaritada Amman shahri ko‘rsatilib, davlat aytilmoqda.", t: "أَنَا مِنَ الْأُرْدُنِّ، مِنْ مَدِينَةِ عَمَّانَ", h: ["مِنَ الْأُرْدُنِّ", "عَمَّانَ"], g: "Davlat va shahar." },
    { p: "🖼️ Vaziyat: Xaritada Dubay shahri ko‘rsatilib, davlat aytilmoqda.", t: "أَنَا مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَيَّ", h: ["مِنَ الْإِمَارَاتِ", "دُبَيَّ"], g: "Davlat va shahar." },
    { p: "🖼️ Vaziyat: Oq xalatli ayol shifokor kasalxonada turibdi.", t: "هِيَ طَبِيبَةٌ فِي الْمُسْتَشْفَى", h: ["طَبِيبَةٌ", "الْمُسْتَشْفَى"], g: "Shifokor ayol tasviri." },
    { p: "🖼️ Vaziyat: Doska oldida turgan muallim dars o‘tmoqda.", t: "هُوَ مُعَلِّمٌ فِي الْمَدْرَسَةِ", h: ["مُعَلِّمٌ", "الْمَدْرَسَةِ"], g: "O‘qituvchi tasviri." },
    { p: "🖼️ Vaziyat: Qizaloq sumkasini ko‘tarib universitetga bormoqda.", t: "هِيَ طَالِبَةٌ فِي الْجَامِعَةِ", h: ["طَالِبَةٌ", "الْجَامِعَةِ"], g: "Talaba qiz tasviri." },
    { p: "🖼️ Vaziyat: Yigit qo‘lidagi kitobni ko‘rsatib, nima ekanini aytmoqda.", t: "هَذَا كِتَابٌ", h: ["هَذَا كِتَابٌ"], g: "Muzakkar narsa ko‘rsatish." },
    { p: "🖼️ Vaziyat: Qiz sumkasini ko‘rsatib, nima ekanini aytmoqda.", t: "هَذِهِ حَقِيبَةٌ", h: ["هَذِهِ حَقِيبَةٌ"], g: "Muannas narsa ko‘rsatish." },
    { p: "🖼️ Vaziyat: Sinf doskasi ko‘rsatilmoqda.", t: "هَذِهِ سَبُّورَةٌ", h: ["هَذِهِ سَبُّورَةٌ"], g: "Doska so‘zi muannas." },
    { p: "🖼️ Vaziyat: Stol ustidagi qalam ko‘rsatilmoqda.", t: "هَذَا قَلَمٌ", h: ["هَذَا قَلَمٌ"], g: "Qalam so‘zi muzakkar." },
    { p: "🖼️ Vaziyat: Ikkita do‘st qo‘l berib tanishmoqda.", t: "تَشَرَّفْتُ بِكَ", h: ["تَشَرَّفْتُ بِكَ"], g: "Tanishuv lahzasi." },
    { p: "🖼️ Vaziyat: Ikki dugona tabassum bilan uchrashmoqda.", t: "سَعِيدَةٌ بِلِقَائِكِ", h: ["سَعِيدَةٌ بِلِقَائِكِ"], g: "Muannas uchrashuv." },
    { p: "🖼️ Vaziyat: Uy yumushlari bilan mashg‘ul ayol tasviri.", t: "هِيَ رَبَّةُ بَيْتٍ", h: ["رَبَّةُ بَيْتٍ"], g: "Uy bekasi." },
    { p: "🖼️ Vaziyat: Maktab rahbari (ayol) idorada turibdi.", t: "هِيَ مُدِيرَةُ مَدْرَسَةٍ", h: ["مُدِيرَةُ مَدْرَسَةٍ"], g: "Maktab mudirasi." },
    { p: "🖼️ Vaziyat: Talaba arab tili lug‘atini o‘qimoqda.", t: "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ", h: ["أَدْرُسُ", "اللُّغَةَ الْعَرَبِيَّةَ"], g: "Arab tilini o‘rganish." },
    { p: "🖼️ Vaziyat: Talabalar sinfxonada darsda o‘tiribdi.", t: "الطُّلَّابُ فِي الصَّفِّ", h: ["الطُّلَّابُ", "فِي الصَّفِّ"], g: "Sinfdagi talabalar." },
    { p: "🖼️ Vaziyat: O‘zbekiston xaritasi va Toshkent belgisi.", t: "أَنَا مِنْ أُوزْبَكِسْتَانَ، مِنْ مَدِينَةِ طَشْقَنْدَ", h: ["أُوزْبَكِسْتَانَ", "طَشْقَنْدَ"], g: "O‘zbekiston va Toshkent." },
    { p: "🖼️ Vaziyat: Suhbat yakunida qo‘l siltab xayrlashilmoqda.", t: "إِلَى اللِّقَاءِ", h: ["إِلَى اللِّقَاءِ"], g: "Xayrlashuv." },
    { p: "🖼️ Vaziyat: Xayrlashuv chog‘ida salomatlik tilanmoqda.", t: "مَعَ السَّلَامَةِ", h: ["مَعَ السَّلَامَةِ"], g: "Xayrlashuv." }
  ];

  const expand100 = (arr, cat, catName, fmt, baseOffset) =>
    Array.from({ length: 100 }, (_, i) => {
      const item = arr[i % arr.length];
      const cycle = Math.floor(i / arr.length) + 1;
      const built = fmt(item, i + 1, cycle);
      return {
        id: startId + baseOffset + i,
        cat,
        catName,
        prompt: built.prompt,
        target: built.target,
        vocabHint: item.h,
        grammarHint: `${item.g} (${catName} — №${i + 1}/100)`
      };
    });

  return [
    ...expand100(matchItems, "match", "12-bo‘lim: Mantiqiy Juftlashtirish", (it, n, c) => ({
      prompt: c === 1
        ? `Quyidagi iboraga mantiqiy mos javobni yozing: «${it.q}»`
        : `[${c}-mashq variant] «${it.q}» iborasiga mos javobni yozing:`,
      target: it.a
    }), 0),
    ...expand100(listeningItems, "listening", "13-bo‘lim: Eshitib Tushunish va Audio Diktant", (it, n, c) => ({
      prompt: c === 1 ? it.p : `${it.p} (${c}-takror)`,
      target: it.t
    }), 100),
    ...expand100(speakingItems, "speaking", "14-bo‘lim: Gapirish va Talaffuz Mashqi", (it, n, c) => ({
      prompt: c === 1 ? it.p : `${it.p} (${c}-takror)`,
      target: it.t
    }), 200),
    ...expand100(visualItems, "visual", "15-bo‘lim: Rasmli Imtihon va Vizual Vaziyatlar", (it, n, c) => ({
      prompt: c === 1 ? it.p : `${it.p} (${c}-takror)`,
      target: it.t
    }), 300)
  ];
}

const VAHDA1_EXTRA_DRILLS = [
  ...VAHDA1_EXTRA_DRILLS_BASE,
  ...buildSections12To15ForVahda1(81)
];

const VAHDA1_DRILLS_BY_CAT = VAHDA1_EXTRA_DRILLS.reduce((acc, item) => {
  if (!acc[item.cat]) acc[item.cat] = [];
  acc[item.cat].push(item);
  return acc;
}, {});

const VAHDA1_TESTS_100 = (() => {
  const base = [
    {
      q: "«السَّلَامُ عَلَيْكُمْ» iborasining to‘g‘ri javobi qaysi?",
      options: ["وَعَلَيْكُمُ السَّلَامُ", "مَعَ السَّلَامَةِ", "صَبَاحُ النُّورِ", "إِلَى اللِّقَاءِ"],
      ans: 0,
      exp: "«السَّلَامُ عَلَيْكُمْ» salomiga «وَعَلَيْكُمُ السَّلَامُ» deb javob beriladi."
    },
    {
      q: "Ertalabki «صَبَاحُ الْخَيْرِ» salomiga mos javob qaysi?",
      options: ["مَسَاءُ النُّورِ", "صَبَاحُ النُّورِ", "أَهْلًا بِكَ", "بِخَيْرٍ"],
      ans: 1,
      exp: "«صَبَاحُ الْخَيْرِ» ga «صَبَاحُ النُّورِ» javob qaytariladi."
    },
    {
      q: "Kechki «مَسَاءُ الْخَيْرِ» salomiga javob qaysi?",
      options: ["مَسَاءُ النُّورِ", "صَبَاحُ الْخَيْرِ", "إِلَى اللِّقَاءِ", "تَشَرَّفْتُ بِكَ"],
      ans: 0,
      exp: "«مَسَاءُ الْخَيْرِ» ga «مَسَاءُ النُّورِ» deb javob beriladi."
    },
    {
      q: "Ayol kishidan hol-ahvol so‘rashning to‘g‘ri shakli qaysi?",
      options: ["كَيْفَ حَالُكَ؟", "كَيْفَ حَالُكِ؟", "كَيْفَ حَالُهُ؟", "كَيْفَ حَالُهَا؟"],
      ans: 1,
      exp: "2-shaxs muannas egalik qo‘shimchasi — ـكِ (كَيْفَ حَالُكِ؟)."
    },
    {
      q: "Erkak kishidan hol-ahvol so‘rashning to‘g‘ri shakli qaysi?",
      options: ["كَيْفَ حَالُكِ؟", "كَيْفَ حَالُكَ؟", "كَيْفَ حَالُهَا؟", "كَيْفَ حَالُهُمْ؟"],
      ans: 1,
      exp: "2-shaxs muzakkar egalik qo‘shimchasi — ـكَ (كَيْفَ حَالُكَ؟)."
    },
    {
      q: "«بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ» iborasining ma’nosi nima?",
      options: ["Xayr, uchrashguncha", "Yaxshi, Allohga shukr", "Xush kelibsiz", "Tanishganimdan xursandman"],
      ans: 1,
      exp: "«بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ» — «Yaxshi, Allohga hamd/shukr»."
    },
    {
      q: "«مِنْ أَيْنَ أَنْتَ؟» savoli nimani anglatadi?",
      options: ["Ismingiz nima?", "Qayerdansiz?", "Nima ish qilasiz?", "Yoshingiz nechada?"],
      ans: 1,
      exp: "«مِنْ أَيْنَ» — «Qayerdan?», «أَنْتَ» — «sen (muzakkar)»."
    },
    {
      q: "«هَذِهِ» ko‘rsatish olmoshi qanday so‘zlar oldidan ishlatiladi?",
      options: ["Muzakkar birlik", "Muannas birlik", "Faqat ko‘plik", "Faqat fe’l oldidan"],
      ans: 1,
      exp: "«هَذِهِ» muannas birlik otlar oldidan ishlatiladi (masalan: هَذِهِ طَالِبَةٌ)."
    },
    {
      q: "«هَذَا» ko‘rsatish olmoshi qanday so‘zlar oldidan ishlatiladi?",
      options: ["Muzakkar birlik", "Muannas birlik", "Ko‘plik muzakkar", "Faqat olmosh"],
      ans: 0,
      exp: "«هَذَا» muzakkar birlik otlar oldidan ishlatiladi (masalan: هَذَا طَالِبٌ)."
    },
    {
      q: "«أَعْمَلُ مُعَلِّمًا فِي الْمَدْرَسَةِ» gapining ma’nosi qaysi?",
      options: ["Universitetda o‘qiyman", "Maktabda o‘qituvchi bo‘lib ishlayman", "Kasalxonada shifokorman", "Uyda dam olaman"],
      ans: 1,
      exp: "«أَعْمَلُ مُعَلِّمًا فِي الْمَدْرَسَةِ» — «Maktabda o‘qituvchi bo‘lib ishlayman»."
    },
    {
      q: "«طَبِيبَةٌ» so‘zining muzakkar shakli qaysi?",
      options: ["طَبِيبٌ", "طَالِبٌ", "مُعَلِّمٌ", "مُدِيرٌ"],
      ans: 0,
      exp: "«طَبِيبَةٌ» (ayol shifokor) so‘zining muzakkar shakli — «طَبِيبٌ»."
    },
    {
      q: "«رَبَّةُ بَيْتٍ» iborasining ma’nosi nima?",
      options: ["Maktab mudirasi", "Uy bekasi", "Talaba qiz", "Shifokor ayol"],
      ans: 1,
      exp: "«رَبَّةُ بَيْتٍ» — «Uy bekasi»."
    },
    {
      q: "«تَشَرَّفْتُ بِكَ» qachon ishlatiladi?",
      options: ["Xayrlashayotganda", "Tanishayotganda", "Uzr so‘rayotganda", "Ovqatlanayotganda"],
      ans: 1,
      exp: "«تَشَرَّفْتُ بِكَ» — «Siz bilan tanishganimdan mamnunman»."
    },
    {
      q: "«إِلَى اللِّقَاءِ» iborasining tarjimasi qaysi?",
      options: ["Xush kelibsiz", "Uchrashguncha / Ko‘rishguncha", "Xayrli kech", "Ahvolingiz qanday?"],
      ans: 1,
      exp: "«إِلَى اللِّقَاءِ» — «Uchrashguncha / Ko‘rishguncha»."
    },
    {
      q: "«مَاذَا تَعْمَلُ؟» savolining ma’nosi nima?",
      options: ["Qayerda yashaysiz?", "Nima ish qilasiz?", "Qachon kelasiz?", "Kim bilan keldingiz?"],
      ans: 1,
      exp: "«مَاذَا تَعْمَلُ؟» — «Nima ish qilasiz?»."
    },
    {
      q: "«هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ» gapida u qayerlik?",
      options: ["Misrdan", "Sudandan", "Suriyadan", "Iordaniyadan"],
      ans: 1,
      exp: "«مِنَ السُّودَانِ» — «Sudandan»."
    },
    {
      q: "«عُمْرِي ثَلَاثُونَ عَامًا» gapining ma’nosi qaysi?",
      options: ["Mening yoshim 20 da", "Mening yoshim 30 da", "Mening yoshim 40 da", "Mening ismim 30"],
      ans: 1,
      exp: "«ثَلَاثُونَ عَامًا» — «o‘ttiz yil / o‘ttiz yosh»."
    },
    {
      q: "«أَنْتِ طَالِبَةٌ مُجْتَهِدَةٌ» gapida murojaat kimga qaratilgan?",
      options: ["Erkak talabaga", "Ayol talabaga", "Ko‘pchilikka", "Uchinchi shaxsga"],
      ans: 1,
      exp: "«أَنْتِ» va «طَالِبَةٌ مُجْتَهِدَةٌ» muannas birlikni bildiradi."
    },
    {
      q: "«أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ» gapining tarjimasi qaysi?",
      options: ["Arab tilini o‘qiyman / o‘rganaman", "Arabcha gapira olmayman", "Lug‘at yozaman", "Kitob o‘qiyapman"],
      ans: 0,
      exp: "«أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ» — «Arab tilini o‘qiyman / o‘rganaman»."
    },
    {
      q: "«أَنَا مِنْ أُوزْبَكِسْتَانَ» gapida qaysi davlat aytilgan?",
      options: ["O‘zbekiston", "Misr", "Suriya", "Iordaniya"],
      ans: 0,
      exp: "«أُوزْبَكِسْتَانَ» — «O‘zbekiston»."
    }
  ];

  return Array.from({ length: 100 }, (_, i) => {
    const item = base[i % base.length];
    const round = Math.floor(i / base.length) + 1;
    return {
      q: round === 1 ? item.q : `[${round}-variant] ${item.q}`,
      options: item.options,
      ans: item.ans,
      exp: item.exp
    };
  });
})();

const VAHDA1_TRANSLATIONS_100 = (() => {
  const base = [
    { uz: "Assalomu alaykum.", ar: "السَّلَامُ عَلَيْكُمْ", hint: ["السَّلَامُ", "عَلَيْكُمْ"] },
    { uz: "Va alaykum assalom.", ar: "وَعَلَيْكُمُ السَّلَامُ", hint: ["وَعَلَيْكُمُ", "السَّلَامُ"] },
    { uz: "Xush kelibsiz.", ar: "أَهْلًا وَسَهْلًا", hint: ["أَهْلًا", "وَسَهْلًا"] },
    { uz: "Salom.", ar: "مَرْحَبًا", hint: ["مَرْحَبًا"] },
    { uz: "Xayrli tong.", ar: "صَبَاحُ الْخَيْرِ", hint: ["صَبَاحُ", "الْخَيْرِ"] },
    { uz: "Xayrli tong (javob).", ar: "صَبَاحُ النُّورِ", hint: ["صَبَاحُ", "النُّورِ"] },
    { uz: "Xayrli kech.", ar: "مَسَاءُ الْخَيْرِ", hint: ["مَسَاءُ", "الْخَيْرِ"] },
    { uz: "Ahvolingiz qanday? (erkakka)", ar: "كَيْفَ حَالُكَ؟", hint: ["كَيْفَ", "حَالُكَ"] },
    { uz: "Ahvolingiz qanday? (ayolga)", ar: "كَيْفَ حَالُكِ؟", hint: ["كَيْفَ", "حَالُكِ"] },
    { uz: "Yaxshi, Allohga shukr.", ar: "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ", hint: ["بِخَيْرٍ", "وَالْحَمْدُ لِلَّهِ"] },
    { uz: "Ismingiz nima? (erkakka)", ar: "مَا اسْمُكَ؟", hint: ["مَا", "اسْمُكَ"] },
    { uz: "Ismingiz nima? (ayolga)", ar: "مَا اسْمُكِ؟", hint: ["مَا", "اسْمُكِ"] },
    { uz: "Mening ismim Ahmad.", ar: "اسْمِي أَحْمَدُ", hint: ["اسْمِي", "أَحْمَدُ"] },
    { uz: "Mening ismim Oysha.", ar: "اسْمِي عَائِشَةُ", hint: ["اسْمِي", "عَائِشَةُ"] },
    { uz: "Qayerdansiz? (erkakka)", ar: "مِنْ أَيْنَ أَنْتَ؟", hint: ["مِنْ أَيْنَ", "أَنْتَ"] },
    { uz: "Qayerdansiz? (ayolga)", ar: "مِنْ أَيْنَ أَنْتِ؟", hint: ["مِنْ أَيْنَ", "أَنْتِ"] },
    { uz: "Men O‘zbekistondanman.", ar: "أَنَا مِنْ أُوزْبَكِسْتَانَ", hint: ["أَنَا مِنْ", "أُوزْبَكِسْتَانَ"] },
    { uz: "Men Misrdanman, Qohira shahridan.", ar: "أَنَا مِنْ مِصْرَ، مِنْ مَدِينَةِ الْقَاهِرَةِ", hint: ["مِنْ مِصْرَ", "مَدِينَةِ الْقَاهِرَةِ"] },
    { uz: "Nima ish qilasiz? (erkakka)", ar: "مَاذَا تَعْمَلُ؟", hint: ["مَاذَا", "تَعْمَلُ"] },
    { uz: "Nima ish qilasiz? (ayolga)", ar: "مَاذَا تَعْمَلِينَ؟", hint: ["مَاذَا", "تَعْمَلِينَ"] },
    { uz: "Men maktabda o‘qituvchi bo‘lib ishlayman.", ar: "أَعْمَلُ مُعَلِّمًا فِي الْمَدْرَسَةِ", hint: ["أَعْمَلُ مُعَلِّمًا", "فِي الْمَدْرَسَةِ"] },
    { uz: "Men kasalxonada shifokor bo‘lib ishlayman (ayol).", ar: "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى", hint: ["طَبِيبَةً", "فِي الْمُسْتَشْفَى"] },
    { uz: "Men universitetda talabaman.", ar: "أَنَا طَالِبٌ فِي الْجَامِعَةِ", hint: ["طَالِبٌ", "فِي الْجَامِعَةِ"] },
    { uz: "Men universitetda talaba qizman.", ar: "أَنَا طَالِبَةٌ فِي الْجَامِعَةِ", hint: ["طَالِبَةٌ", "فِي الْجَامِعَةِ"] },
    { uz: "Bu kim? (erkakka ishora)", ar: "مَنْ هَذَا؟", hint: ["مَنْ", "هَذَا"] },
    { uz: "Bu kim? (ayolga ishora)", ar: "مَنْ هَذِهِ؟", hint: ["مَنْ", "هَذِهِ"] },
    { uz: "Bu mening do‘stim Yosir.", ar: "هَذَا صَدِيقِي يَاسِرٌ", hint: ["هَذَا صَدِيقِي", "يَاسِرٌ"] },
    { uz: "Bu mening dugonam Nur.", ar: "هَذِهِ صَدِيقَتِي نُورُ", hint: ["هَذِهِ صَدِيقَتِي", "نُورُ"] },
    { uz: "Men arab tilini o‘qiyman.", ar: "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ", hint: ["أَدْرُسُ", "اللُّغَةَ الْعَرَبِيَّةَ"] },
    { uz: "Siz bilan tanishganimdan mamnunman (erkakka).", ar: "تَشَرَّفْتُ بِكَ", hint: ["تَشَرَّفْتُ", "بِكَ"] },
    { uz: "Siz bilan tanishganimdan mamnunman (ayolga).", ar: "تَشَرَّفْتُ بِكِ", hint: ["تَشَرَّفْتُ", "بِكِ"] },
    { uz: "Uchrashganimdan xursandman.", ar: "سَعِيدٌ بِلِقَائِكَ", hint: ["سَعِيدٌ", "بِلِقَائِكَ"] },
    { uz: "Mening yoshim 30 da.", ar: "عُمْرِي ثَلَاثُونَ عَامًا", hint: ["عُمْرِي", "ثَلَاثُونَ عَامًا"] },
    { uz: "U (ayol) Sudandan maktab mudirasi.", ar: "هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ", hint: ["مُدِيرَةُ مَدْرَسَةٍ", "مِنَ السُّودَانِ"] },
    { uz: "U (erkak) Iordaniyadan shifokor.", ar: "هُوَ طَبِيبٌ مِنَ الْأُرْدُنِّ", hint: ["طَبِيبٌ", "مِنَ الْأُرْدُنِّ"] },
    { uz: "U (ayol) Misrdan uy bekasi.", ar: "هِيَ رَبَّةُ بَيْتٍ مِنْ مِصْرَ", hint: ["رَبَّةُ بَيْتٍ", "مِنْ مِصْرَ"] },
    { uz: "Har kuni besh soat ishlayman.", ar: "أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ", hint: ["خَمْسَ سَاعَاتٍ", "كُلَّ يَوْمٍ"] },
    { uz: "Talabalar sinfda.", ar: "الطُّلَّابُ فِي الصَّفِّ", hint: ["الطُّلَّابُ", "فِي الصَّفِّ"] },
    { uz: "Uchrashguncha.", ar: "إِلَى اللِّقَاءِ", hint: ["إِلَى", "اللِّقَاءِ"] },
    { uz: "Salomat bo‘ling.", ar: "مَعَ السَّلَامَةِ", hint: ["مَعَ", "السَّلَامَةِ"] }
  ];

  return Array.from({ length: 100 }, (_, i) => {
    const item = base[i % base.length];
    const round = Math.floor(i / base.length) + 1;
    return {
      uz: round === 1 ? item.uz : `${item.uz} (${round}-mashq)`,
      ar: item.ar,
      hint: item.hint
    };
  });
})();

const PLATFORM_DATA = {
  books: [
    {
      level: "A1",
      title: "Al-Manhaj al-Alamiy (1-kitob)",
      active: true,
      vahdas: [
        {
          id: 1,
          uzTitle: "Salomlashish va tanishish",
          arTitle: "التَّحِيَّةُ وَالتَّعَارُفُ",
          vocab: [],
          tests: VAHDA1_TESTS_100,
          translations: VAHDA1_TRANSLATIONS_100,
          extraDrills: VAHDA1_EXTRA_DRILLS,
          drillsByCat: VAHDA1_DRILLS_BY_CAT
        }
      ]
    },
    { level: "A2", title: "Al-Manhaj al-Alamiy (2-kitob)", active: false, vahdas: [] },
    { level: "B1", title: "Al-Manhaj al-Alamiy (3-kitob)", active: false, vahdas: [] },
    { level: "B2", title: "Al-Manhaj al-Alamiy (4-kitob)", active: false, vahdas: [] },
    { level: "C1", title: "Al-Manhaj al-Alamiy (5-kitob)", active: false, vahdas: [] },
    { level: "C2", title: "Al-Manhaj al-Alamiy (6-kitob)", active: false, vahdas: [] }
  ]
};
