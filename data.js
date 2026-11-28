// Al-Manhaj al-Alamiy — Ma'lumotlar bazasi (data.js & datas.js mos)
const VAHDA1_EXTRA_DRILLS = [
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
    "grammarHint": "O‘rin-joy bildirish uchun فِي предлоги qo‘llanadi."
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
    "grammarHint": "بِ предлогига qo‘shilgan olmosh ـكِ bo‘ladi."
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

const PLATFORM_DATA = {
  "books": [
    {
      "level": "A1",
      "title": "Al-Manhaj al-Alamiy (1-kitob)",
      "active": true,
      "vahdas": [
        {
          "id": 1,
          "uzTitle": "Salomlashish va tanishish",
          "arTitle": "التَّحِيَّةُ وَالتَّعَارُفُ",
          "vocab": [
            {
              "ar": "مَرْحَبًا",
              "uz": "Salom"
            },
            {
              "ar": "أَهْلًا وَسَهْلًا",
              "uz": "Xush kelibsiz"
            },
            {
              "ar": "أَهْلًا بِكَ / بِكِ",
              "uz": "Xush ko'rdik"
            },
            {
              "ar": "صَبَاحُ الْخَيْرِ",
              "uz": "Xayrli tong"
            },
            {
              "ar": "صَبَاحُ النُّورِ",
              "uz": "Xayrli tong (javob)"
            },
            {
              "ar": "مَسَاءُ الْخَيْرِ",
              "uz": "Xayrli kech"
            },
            {
              "ar": "مَسَاءُ النُّورِ",
              "uz": "Xayrli kech (javob)"
            },
            {
              "ar": "كَيْفَ حَالُكَ / حَالُكِ؟",
              "uz": "Ahvolingiz qanday?"
            },
            {
              "ar": "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ",
              "uz": "Yaxshi, Allohga shukr"
            },
            {
              "ar": "مَا اسْمُكَ / اسْمُكِ؟",
              "uz": "Ismingiz nima?"
            },
            {
              "ar": "اسْمِي...",
              "uz": "Mening ismim..."
            },
            {
              "ar": "مِنْ أَيْنَ أَنْتَ / أَنْتِ؟",
              "uz": "Qayerdansiz?"
            },
            {
              "ar": "مَا عَمَلُكَ / عَمَلُكِ؟",
              "uz": "Nima ish qilasiz?"
            },
            {
              "ar": "مَاذَا تَعْمَلُ / تَعْمَلِينَ؟",
              "uz": "Nima ish qilasiz?"
            },
            {
              "ar": "أَعْمَلُ",
              "uz": "Ishlayman"
            },
            {
              "ar": "مُعَلِّمٌ / مُعَلِّمَةٌ",
              "uz": "O'qituvchi / Muallima"
            },
            {
              "ar": "طَالِبٌ / طَالِبَةٌ",
              "uz": "Talaba yigit / Talaba qiz"
            },
            {
              "ar": "طَبِيبٌ / طَبِيبَةٌ",
              "uz": "Shifokor (erkak / ayol)"
            },
            {
              "ar": "مُهَنْدِسٌ / مُهَنْدِسَةٌ",
              "uz": "Muhandis (erkak / ayol)"
            },
            {
              "ar": "مُدِيرٌ / مُدِيرَةٌ",
              "uz": "Direktor / Mudira"
            },
            {
              "ar": "رَبَّةُ بَيْتٍ",
              "uz": "Uy bekasi"
            },
            {
              "ar": "جَامِعَةٌ",
              "uz": "Universitet"
            },
            {
              "ar": "مَدْرَسَةٌ",
              "uz": "Maktab"
            },
            {
              "ar": "مُسْتَشْفَى",
              "uz": "Kasalxona"
            },
            {
              "ar": "صَدِيقٌ / صَدِيقَتِي",
              "uz": "Do'st / Dugonam"
            },
            {
              "ar": "سَعِيدٌ بِلِقَائِكَ",
              "uz": "Siz bilan uchrashganimdan xursandman"
            },
            {
              "ar": "تَشَرَّفْتُ بِكَ / بِكِ",
              "uz": "Tanishganimdan mamnunman"
            },
            {
              "ar": "مَعَ السَّلَامَةِ",
              "uz": "Salomat bo'ling"
            },
            {
              "ar": "إِلَى اللِّقَاءِ",
              "uz": "Uchrashguncha"
            }
          ],
          "tests": [
            {
              "q": "«مَرْحَبًا» so'zining o'zbekcha ma'nosi qaysi?",
              "options": [
                "Salom",
                "Xayr",
                "Rahmat",
                "Kechirasiz"
              ],
              "ans": 0,
              "exp": "«مَرْحَبًا» — salomlashish so'zi bo'lib, «Salom» ma'nosini bildiradi."
            },
            {
              "q": "«صَبَاحُ الْخَيْرِ» salomlashuviga qaysi javob mos keladi?",
              "options": [
                "مَسَاءُ النُّورِ",
                "صَبَاحُ النُّورِ",
                "مَعَ السَّلَامَةِ",
                "أَهْلًا بِكَ"
              ],
              "ans": 1,
              "exp": "Ertalabki «صَبَاحُ الْخَيْرِ» (Xayrli tong) iborasiga «صَبَاحُ النُّورِ» deb javob qaytariladi."
            },
            {
              "q": "«مَسَاءُ الْخَيْرِ» iborasiga to'g'ri javob qaysi?",
              "options": [
                "صَبَاحُ النُّورِ",
                "إِلَى اللِّقَاءِ",
                "مَسَاءُ النُّورِ",
                "بِخَيْرٍ"
              ],
              "ans": 2,
              "exp": "Kechki salomlashuv «مَسَاءُ الْخَيْرِ» ga «مَسَاءُ النُّورِ» deb javob beriladi."
            },
            {
              "q": "«السَّلَامُ عَلَيْكُمْ» iborasining to'liq javobi qaysi?",
              "options": [
                "أَهْلًا وَسَهْلًا",
                "وَعَلَيْكُمُ السَّلَامُ",
                "صَبَاحُ الْخَيْرِ",
                "تَشَرَّفْتُ بِكَ"
              ],
              "ans": 1,
              "exp": "«السَّلَامُ عَلَيْكُمْ» ga «وَعَلَيْكُمُ السَّلَامُ» deb javob beriladi."
            },
            {
              "q": "«أَهْلًا وَسَهْلًا» iborasiga qaysi javob mos tushadi?",
              "options": [
                "أَهْلًا بِكَ",
                "إِلَى اللِّقَاءِ",
                "مَا اسْمُكَ",
                "صَبَاحُ النُّورِ"
              ],
              "ans": 0,
              "exp": "«أَهْلًا وَسَهْلًا» (Xush kelibsiz) ga «أَهْلًا بِكَ» deb javob beriladi."
            },
            {
              "q": "«كَيْفَ حَالُكَ؟» savolining ma'nosi nima?",
              "options": [
                "Ismingiz nima?",
                "Qayerdansiz?",
                "Ahvolingiz qanday?",
                "Nima ish qilasiz?"
              ],
              "ans": 2,
              "exp": "«كَيْفَ حَالُكَ؟» — «Ahvolingiz qanday?» degani."
            },
            {
              "q": "«بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ» iborasi nimani anglatadi?",
              "options": [
                "Siz bilan uchrashganimdan xursandman",
                "Yaxshi, Allohga shukr",
                "Salomat bo'ling",
                "Xush kelibsiz"
              ],
              "ans": 1,
              "exp": "Hol-ahvol so'ralganda «بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ» (Yaxshi, Allohga shukr) deyiladi."
            },
            {
              "q": "«سَعِيدٌ بِلِقَائِكَ» iborasining tarjimasi qaysi?",
              "options": [
                "Uchrashguncha",
                "Salomat bo'ling",
                "Siz bilan uchrashganimdan xursandman",
                "Xayrli kech"
              ],
              "ans": 2,
              "exp": "«سَعِيدٌ بِلِقَائِكَ» — «Siz bilan uchrashganimdan xursandman»."
            },
            {
              "q": "«تَشَرَّفْتُ بِكَ» iborasi qaysi ma'noda qo'llanadi?",
              "options": [
                "Tanishganimdan mamnunman",
                "Ahvolingiz qanday?",
                "Qayerda ishlaysiz?",
                "Ismim Ahmad"
              ],
              "ans": 0,
              "exp": "«تَشَرَّفْتُ بِكَ» — tanishuvda «Tanishganimdan mamnunman / sharaf topdim» degani."
            },
            {
              "q": "«مَعَ السَّلَامَةِ» iborasi qachon ishlatiladi?",
              "options": [
                "Ertalab uyg'onganda",
                "Xayrlashayotganda (Salomat bo'ling)",
                "Ism so'raganda",
                "Mehmon kutib olganda"
              ],
              "ans": 1,
              "exp": "«مَعَ السَّلَامَةِ» — xayrlashish iborasi: «Salomat bo'ling»."
            },
            {
              "q": "«إِلَى اللِّقَاءِ» ning ma'nosi nima?",
              "options": [
                "Uchrashguncha",
                "Xush kelibsiz",
                "Yaxshi",
                "Shahar"
              ],
              "ans": 0,
              "exp": "«إِلَى اللِّقَاءِ» — «Uchrashguncha / Ko'rishguncha»."
            },
            {
              "q": "«وَأَنَا أَيْضًا» iborasining ma'nosi qaysi?",
              "options": [
                "Men ham",
                "U ham",
                "Sizchi?",
                "Men Misrdanman"
              ],
              "ans": 0,
              "exp": "«وَأَنَا أَيْضًا» — «Va men ham» degan ma'noni beradi."
            },
            {
              "q": "«فِي أَمَانِ اللَّهِ» iborasi qaysi guruhga mansub?",
              "options": [
                "Xayrlashuv iboralari",
                "Kasb nomlari",
                "So'roq so'zlari",
                "Shahar nomlari"
              ],
              "ans": 0,
              "exp": "Darslikdagi suhbat bo'limida «فِي أَمَانِ اللَّهِ» xayrlashuv javobi sifatida berilgan."
            },
            {
              "q": "«مُعَلِّمَةٌ» so'zining to'g'ri ma'nosi qaysi?",
              "options": [
                "O'qituvchi erkak",
                "Muallima (o'qituvchi ayol)",
                "Talaba qiz",
                "Shifokor ayol"
              ],
              "ans": 1,
              "exp": "«مُعَلِّمَةٌ» — muannas shakldagi «muallima»."
            },
            {
              "q": "«طَالِبَةٌ» so'zi nimani bildiradi?",
              "options": [
                "Talaba qiz",
                "Maktab",
                "Universitet",
                "Direktor"
              ],
              "ans": 0,
              "exp": "«طَالِبَةٌ» — talaba qiz."
            },
            {
              "q": "«طَبِيبٌ» so'zining ma'nosi nima?",
              "options": [
                "Muhandis",
                "Shifokor",
                "Oshpaz",
                "O'qituvchi"
              ],
              "ans": 1,
              "exp": "«طَبِيبٌ» — shifokor (erkak)."
            },
            {
              "q": "«مُدِيرٌ» so'zi qaysi ma'noni anglatadi?",
              "options": [
                "Do'st",
                "Direktor / mudir",
                "Shahar",
                "Talaba"
              ],
              "ans": 1,
              "exp": "«مُدِيرٌ» — direktor, rahbar."
            },
            {
              "q": "«صَدِيقٌ» so'zining tarjimasi qaysi?",
              "options": [
                "Do'st",
                "Dushman",
                "Ustoz",
                "Qo'shni"
              ],
              "ans": 0,
              "exp": "«صَدِيقٌ» — do'st (erkak), «صَدِيقَتِي» — dugonam."
            },
            {
              "q": "«مَدِينَةٌ» so'zining ma'nosi nima?",
              "options": [
                "Davlat",
                "Shahar",
                "Qishloq",
                "Maktab"
              ],
              "ans": 1,
              "exp": "«مَدِينَةٌ» — shahar."
            },
            {
              "q": "«جَامِعَةٌ» va «مَدْرَسَةٌ» so'zlarining ma'nosi qaysi javobda to'g'ri berilgan?",
              "options": [
                "Universitet va maktab",
                "Kasalxona va restoran",
                "Shahar va uy",
                "Kitob va qalam"
              ],
              "ans": 0,
              "exp": "«جَامِعَةٌ» — universitet, «مَدْرَسَةٌ» — maktab."
            },
            {
              "q": "Zayid va Mahmud suhbati kunning qaysi vaqtida bo'lib o'tadi?",
              "options": [
                "Ertalab (الصباح)",
                "Peshinda (الظهر)",
                "Kechqurun (المساء)",
                "Tunda (الليل)"
              ],
              "ans": 0,
              "exp": "Suhbat «صَبَاحُ الْخَيْرِ» (Xayrli tong) bilan boshlanadi, demak ertalab."
            },
            {
              "q": "Zayid qaysi davlatdan?",
              "options": [
                "Iordaniya",
                "Birlashgan Arab Amirliklari (الإمارات)",
                "Misr",
                "Suriya"
              ],
              "ans": 1,
              "exp": "Zayid: «وَأَنَا مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَي» deydi."
            },
            {
              "q": "Zayid qaysi shaharda yashaydi?",
              "options": [
                "Amman",
                "Qohira",
                "Dubay",
                "Damashq"
              ],
              "ans": 2,
              "exp": "Zayid Dubay shahridan («مِنْ مَدِينَةِ دُبَي»)."
            },
            {
              "q": "Mahmud qaysi davlatdan?",
              "options": [
                "Iordaniya (الأردن)",
                "Misr",
                "Sudan",
                "Tunis"
              ],
              "ans": 0,
              "exp": "Mahmud: «أَنَا مِنَ الْأُرْدُنِّ، مِنْ مَدِينَةِ عَمَّانَ» deydi."
            },
            {
              "q": "Mahmud qaysi shahardan?",
              "options": [
                "Ar-Riyod",
                "Amman",
                "Dubay",
                "Quddus"
              ],
              "ans": 1,
              "exp": "Amman — Iordaniya poytaxti, Mahmud shu shahardan."
            },
            {
              "q": "Zayidning do'stining ismi nima?",
              "options": [
                "Qosim",
                "Kamol",
                "Yasir",
                "Omir"
              ],
              "ans": 2,
              "exp": "Zayid: «هَذَا صَدِيقِي يَاسِرٌ» deydi."
            },
            {
              "q": "Yasir qaysi mamlakatdan?",
              "options": [
                "Misr",
                "Iordaniya",
                "Suriya",
                "Saudiya"
              ],
              "ans": 0,
              "exp": "Zayid: «هُوَ مِنْ مِصْرَ» (U Misrdan) deb tanishtiradi."
            },
            {
              "q": "«مَدِينَةُ الْقَاهِرَةِ» qaysi davlatda joylashgan?",
              "options": [
                "Misrda",
                "Suriyada",
                "Iroqda",
                "Quvaytda"
              ],
              "ans": 0,
              "exp": "Qohira (القاهرة) — Misrning poytaxti."
            },
            {
              "q": "Tinglash matnida Ahmad qayerlik ekanligini aytadi?",
              "options": [
                "Misrlik",
                "Suriyalik (سوري)",
                "Iordaniyalik",
                "Sudanlik"
              ],
              "ans": 1,
              "exp": "Matnda Ahmad: «اسْمِي أَحْمَدُ... أَنَا سُورِيٌّ» deydi."
            },
            {
              "q": "Tinglash matnida Qosim qayerlik?",
              "options": [
                "Misrlik (مصري)",
                "Suriyalik",
                "Iroqlik",
                "Livanlik"
              ],
              "ans": 0,
              "exp": "Qosim: «وَأَنَا اسْمِي قَاسِمٌ... وَأَنَا مِصْرِيٌّ» deydi."
            },
            {
              "q": "Zaynab qaysi davlatdan?",
              "options": [
                "Saudiya Arabistoni (السعودية)",
                "Misr",
                "Suriya",
                "Sudan"
              ],
              "ans": 0,
              "exp": "Matnda Zaynab: «أَنَا سُعُودِيَّةٌ» deydi."
            },
            {
              "q": "Zaynab qaysi shahardan?",
              "options": [
                "Halab",
                "Ar-Riyod (الرياض)",
                "Makka",
                "Qohira"
              ],
              "ans": 1,
              "exp": "Zaynab: «أَنَا مِنْ مَدِينَةِ الرِّيَاضِ» deydi."
            },
            {
              "q": "Zaynabning yoshi nechada?",
              "options": [
                "25 yoshda",
                "30 yoshda (ثلاثون عامًا)",
                "35 yoshda",
                "40 yoshda"
              ],
              "ans": 1,
              "exp": "Zaynab: «عُمْرِي ثَلَاثُونَ عَامًا» (Yoshim o'ttizda) deydi."
            },
            {
              "q": "Zaynab kim bo'lib ishlaydi?",
              "options": [
                "Hamshira",
                "Shifokor (طبيبة)",
                "Muallima",
                "Muhandis"
              ],
              "ans": 1,
              "exp": "Zaynab: «أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى» (Kasalxonada shifokor bo'lib ishlayman) deydi."
            },
            {
              "q": "Zaynab har kuni necha soat ishlaydi?",
              "options": [
                "5 soat (خمس ساعات)",
                "7 soat",
                "8 soat",
                "4 soat"
              ],
              "ans": 0,
              "exp": "Matnda: «أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ» (Har kuni besh soat ishlayman) deyilgan."
            },
            {
              "q": "Oysha va Nur suhbatida Oysha qayerlik?",
              "options": [
                "Misr, Qohira",
                "Suriya, Damashq",
                "Iordaniya, Amman",
                "Sudan, Xartum"
              ],
              "ans": 0,
              "exp": "Oysha: «أَنَا مِنْ مِصْرَ، مِنَ الْقَاهِرَةِ» deydi."
            },
            {
              "q": "Nur qaysi davlat va shahardan?",
              "options": [
                "Suriya, Damashq (دمشق)",
                "Misr, Qohira",
                "Iordaniya, Amman",
                "BAA, Dubay"
              ],
              "ans": 0,
              "exp": "Nur: «أَنَا مِنْ سُورِيَا، مِنْ دِمَشْقَ» deydi."
            },
            {
              "q": "Oysha qayerda va kim bo'lib ishlaydi?",
              "options": [
                "Maktabda muallima",
                "Universitetda talaba",
                "Kasalxonada shifokor",
                "Maktabda mudira"
              ],
              "ans": 0,
              "exp": "Oysha: «أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ» deydi."
            },
            {
              "q": "Nur qayerda o'qiydi?",
              "options": [
                "Maktabda",
                "Universitetda (في الجامعة)",
                "Institutda",
                "Litseyda"
              ],
              "ans": 1,
              "exp": "Nur: «أَنَا طَالِبَةٌ فِي الْجَامِعَةِ» deydi."
            },
            {
              "q": "Nur universitetda nechanchi kursda o'qiydi?",
              "options": [
                "1-kursda",
                "2-kursda",
                "3-kursda (السنة الثالثة)",
                "4-kursda"
              ],
              "ans": 2,
              "exp": "Nur: «فِي السَّنَةِ الثَّالِثَةِ» (Uchinchi kursda) deb aytadi."
            },
            {
              "q": "Kartochkaga ko'ra, Kamol Abdullohning yoshi nechada?",
              "options": [
                "30 yoshda",
                "40 yoshda",
                "35 yoshda",
                "38 yoshda"
              ],
              "ans": 0,
              "exp": "Kamolning kartochkasida «العُمْرُ: ٣٠ عَامًا» deb yozilgan."
            },
            {
              "q": "Kamol Abdulloh kim bo'lib ishlaydi va u qayerdan?",
              "options": [
                "O'qituvchi, Suriyadan",
                "Shifokor, Iordaniyadan",
                "Mudir, Misrdan",
                "Muhandis, Sudandan"
              ],
              "ans": 0,
              "exp": "Kamol: «العَمَلُ: مُعَلِّمٌ، البَلَدُ: سُورِيَا»."
            },
            {
              "q": "Ahmad Sobirning kasbi va yoshi qaysi?",
              "options": [
                "Shifokor, 40 yoshda",
                "O'qituvchi, 30 yoshda",
                "Shifokor, 35 yoshda",
                "Direktor, 38 yoshda"
              ],
              "ans": 0,
              "exp": "Ahmad Sobir kartochkasida: «العُمْرُ: ٤٠ عَامًا، العَمَلُ: طَبِيبٌ، البَلَدُ: الْأُرْدُنُّ»."
            },
            {
              "q": "Fotima Muhammad al-Bakriy kim va qayerdan?",
              "options": [
                "Uy bekasi (رَبَّةُ بَيْتٍ), Misrdan",
                "Maktab mudirasi, Sudandan",
                "Muallima, Suriyadan",
                "Shifokor, Iordaniyadan"
              ],
              "ans": 0,
              "exp": "Fotima: «العَمَلُ: رَبَّةُ بَيْتٍ، البَلَدُ: مِصْرُ، العُمْرُ: ٣٥ عَامًا»."
            },
            {
              "q": "Roviya Hamadning kasbi va davlati qaysi?",
              "options": [
                "Maktab mudirasi (مُدِيرَةُ مَدْرَسَةٍ), Sudandan",
                "Uy bekasi, Misrdan",
                "Muallima, Iordaniyadan",
                "Talaba, Suriyadan"
              ],
              "ans": 0,
              "exp": "Roviya Hamad: «العَمَلُ: مُدِيرَةُ مَدْرَسَةٍ، البَلَدُ: السُّودَانُ، العُمْرُ: ٣٨ عَامًا»."
            },
            {
              "q": "Quyidagi guruhdan «غَرِيبَة» (boshqa toifadagi) so'zni toping: جَامِعَةٌ — مَدْرَسَةٌ — مَطْعَمٌ — مَعْهَدٌ.",
              "options": [
                "جَامِعَةٌ",
                "مَدْرَسَةٌ",
                "مَطْعَمٌ",
                "مَعْهَدٌ"
              ],
              "ans": 2,
              "exp": "«مَطْعَمٌ» (restoran) ovqatlanish joyi, qolgan uchtasi ta'lim muassasalari."
            },
            {
              "q": "Ortiqcha so'zni toping: مُعَلِّمَةٌ — رَبَّةُ بَيْتٍ — طَبِيبَةٌ — مُهَنْدِسَةٌ.",
              "options": [
                "مُعَلِّمَةٌ",
                "رَبَّةُ بَيْتٍ",
                "طَبِيبَةٌ",
                "مُهَنْدِسَةٌ"
              ],
              "ans": 1,
              "exp": "«رَبَّةُ بَيْتٍ» (uy bekasi), qolganlari muassasalardagi mutaxassislik kasblari."
            },
            {
              "q": "Ortiqcha so'zni toping: الْفُنْدُقُ — الْقَاهِرَةُ — دِمَشْقُ — الْقُدْسُ.",
              "options": [
                "الْفُنْدُقُ",
                "الْقَاهِرَةُ",
                "دِمَشْقُ",
                "الْقُدْسُ"
              ],
              "ans": 0,
              "exp": "«الْفُنْدُقُ» (mehmonxona), qolgan uchtasi mashhur shahar nomlari."
            },
            {
              "q": "Ortiqcha so'zni toping: أَنَا — أَنْتَ — هُوَ — هَذَا.",
              "options": [
                "أَنَا",
                "أَنْتَ",
                "هُوَ",
                "هَذَا"
              ],
              "ans": 3,
              "exp": "«هَذَا» ko'rsatish olmoshi, qolgan uchtasi kishilik olmoshlari."
            },
            {
              "q": "«الْقُدْسُ» so'zi qaysi shaharni bildiradi?",
              "options": [
                "Quddus",
                "Makka",
                "Dubay",
                "Qohira"
              ],
              "ans": 0,
              "exp": "«الْقُدْسُ» — Quddus shahri."
            },
            {
              "q": "«رَبَّةُ بَيْتٍ» iborasining o'zbekcha ma'nosi nima?",
              "options": [
                "Uy bekasi",
                "Maktab mudirasi",
                "Talaba qiz",
                "Hamshira"
              ],
              "ans": 0,
              "exp": "«رَبَّةُ بَيْتٍ» — uy bekasi."
            },
            {
              "q": "«مُهَنْدِسَةٌ» so'zining ma'nosi qaysi?",
              "options": [
                "Ayol muhandis",
                "Ayol shifokor",
                "Ayol o'qituvchi",
                "Ayol direktor"
              ],
              "ans": 0,
              "exp": "«مُهَنْدِسَةٌ» — muhandis ayol/qiz."
            },
            {
              "q": "«مَعْهَدٌ» so'zining ma'nosi nima?",
              "options": [
                "Institut / bilim yurti",
                "Kasalxona",
                "Mehmonxona",
                "Restoran"
              ],
              "ans": 0,
              "exp": "«مَعْهَدٌ» — institut."
            },
            {
              "q": "«الْفُنْدُقُ» so'zining tarjimasi qaysi?",
              "options": [
                "Mehmonxona",
                "Universitet",
                "Maktab",
                "Uy"
              ],
              "ans": 0,
              "exp": "«الْفُنْدُقُ» — mehmonxona."
            },
            {
              "q": "«ذَكَرٌ» va «أُنْثَى» so'zlari nimani anglatadi?",
              "options": [
                "Erkak va ayol (jins)",
                "Katta va kichik",
                "Ertalab va kechqurun",
                "Shahar va qishloq"
              ],
              "ans": 0,
              "exp": "«ذَكَرٌ» — erkak jinsi, «أُنْثَى» — ayol jinsi."
            },
            {
              "q": "«الْعُمْرُ» so'zining ma'nosi nima?",
              "options": [
                "Yosh (umr)",
                "Ism",
                "Kasb",
                "Davlat"
              ],
              "ans": 0,
              "exp": "«الْعُمْرُ» — yosh."
            },
            {
              "q": "«الْبَلَدُ» so'zi qaysi ma'noni bildiradi?",
              "options": [
                "Mamlakat / davlat",
                "Shahar",
                "Kasb",
                "Jins"
              ],
              "ans": 0,
              "exp": "«الْبَلَدُ» — mamlakat, yurt."
            },
            {
              "q": "«الْعَمَلُ» so'zining ma'nosi nima?",
              "options": [
                "Ish / kasb",
                "Ism",
                "Yosh",
                "Salomlashish"
              ],
              "ans": 0,
              "exp": "«الْعَمَلُ» — ish, kasb."
            },
            {
              "q": "«بِطَاقَةٌ تَعْرِيفِيَّةٌ» birikmasi nimani anglatadi?",
              "options": [
                "Tanishtiruvchi kartochka (anketa)",
                "Dars jadvali",
                "Lug'at kitobi",
                "Suhbat matni"
              ],
              "ans": 0,
              "exp": "«بِطَاقَةٌ تَعْرِيفِيَّةٌ» — shaxsiy tanishtiruv kartochkasi."
            },
            {
              "q": "«أَدَوَاتُ الِاسْتِفْهَامِ» nima degani?",
              "options": [
                "So'roq so'zlari (yuklamalari)",
                "Ko'rsatish olmoshlari",
                "Kishilik olmoshlari",
                "Salomlashish iboralari"
              ],
              "ans": 0,
              "exp": "«أَدَوَاتُ الِاسْتِفْهَامِ» — so'roq vositalari / so'roq so'zlari."
            },
            {
              "q": "Muzakkar (erkak jinsi) birlik uchun qaysi ko'rsatish olmoshi ishlatiladi?",
              "options": [
                "هَذَا",
                "هَذِهِ",
                "هِيَ",
                "أَنْتِ"
              ],
              "ans": 0,
              "exp": "Muzakkar birlik uchun «هَذَا» ishlatiladi (masalan: هَذَا رَجُلٌ)."
            },
            {
              "q": "Muannas (ayol jinsi) birlik uchun qaysi ko'rsatish olmoshi ishlatiladi?",
              "options": [
                "هَذَا",
                "هَذِهِ",
                "هُوَ",
                "أَنْتَ"
              ],
              "ans": 1,
              "exp": "Muannas birlik uchun «هَذِهِ» ishlatiladi (masalan: هَذِهِ امْرَأَةٌ)."
            },
            {
              "q": "«...... رَجُلٌ» — bo'sh joyni to'ldiring.",
              "options": [
                "هَذِهِ",
                "هَذَا",
                "هِيَ",
                "أَنْتِ"
              ],
              "ans": 1,
              "exp": "«رَجُلٌ» (kishi/erkak) muzakkar birlik bo'lgani uchun «هَذَا» keladi."
            },
            {
              "q": "«...... امْرَأَةٌ» — to'g'ri ko'rsatish olmoshini tanlang.",
              "options": [
                "هَذَا",
                "هَذِهِ",
                "هُوَ",
                "أَنْتَ"
              ],
              "ans": 1,
              "exp": "«امْرَأَةٌ» (ayol) muannas birlik bo'lgani uchun «هَذِهِ» ishlatiladi."
            },
            {
              "q": "«...... قَلَمٌ» iborasiga qaysi olmosh mos?",
              "options": [
                "هَذِهِ",
                "هَذَا",
                "هِيَ",
                "أَنْتِ"
              ],
              "ans": 1,
              "exp": "«قَلَمٌ» (qalam) muzakkar birlik so'z: «هَذَا قَلَمٌ»."
            },
            {
              "q": "«...... حَقِيبَةٌ» gapida qaysi shakl to'g'ri?",
              "options": [
                "هَذَا",
                "هَذِهِ",
                "هُوَ",
                "أَنْتَ"
              ],
              "ans": 1,
              "exp": "«حَقِيبَةٌ» (sumka) oxirida «ـةٌ» bo'lgan muannas so'z: «هَذِهِ حَقِيبَةٌ»."
            },
            {
              "q": "«...... سَبُّورَةٌ» iborasini to'g'ri to'ldiring.",
              "options": [
                "هَذَا",
                "هَذِهِ",
                "هُوَ",
                "أَنْتَ"
              ],
              "ans": 1,
              "exp": "«سَبُّورَةٌ» (doska) muannas so'z, shuning uchun «هَذِهِ سَبُّورَةٌ»."
            },
            {
              "q": "«...... بَيْتٌ» gapida qaysi ko'rsatish olmoshi ishlatiladi?",
              "options": [
                "هَذِهِ",
                "هَذَا",
                "هِيَ",
                "أَنْتِ"
              ],
              "ans": 1,
              "exp": "«بَيْتٌ» (uy) muzakkar birlik so'z: «هَذَا بَيْتٌ»."
            },
            {
              "q": "«...... كِتَابٌ» — bo'sh o'ringa qaysi so'z mos?",
              "options": [
                "هَذِهِ",
                "هَذَا",
                "هِيَ",
                "أَنْتِ"
              ],
              "ans": 1,
              "exp": "«كِتَابٌ» (kitob) muzakkar birlik: «هَذَا كِتَابٌ»."
            },
            {
              "q": "«...... صَدِيقَتِي» iborasida qaysi ko'rsatish olmoshi to'g'ri?",
              "options": [
                "هَذَا",
                "هَذِهِ",
                "هُوَ",
                "أَنْتَ"
              ],
              "ans": 1,
              "exp": "«صَدِيقَتِي» (mening dugonam) muannas bo'lgani uchun «هَذِهِ صَدِيقَتِي»."
            },
            {
              "q": "«أَنَا» olmoshi kimlar uchun ishlatiladi?",
              "options": [
                "Faqat erkaklar uchun",
                "Faqat ayollar uchun",
                "Ham muzakkar, ham muannas (1-shaxs birlik) uchun",
                "Faqat 3-shaxs uchun"
              ],
              "ans": 2,
              "exp": "«أَنَا» — mutakallim (1-shaxs birlik), erkak va ayol uchun bir xil ishlatiladi (أَنَا طَالِبٌ / أَنَا طَالِبَةٌ)."
            },
            {
              "q": "«أَنْتَ» va «أَنْتِ» olmoshlarining farqi nimada?",
              "options": [
                "أَنْتَ — muzakkar (sen erkak), أَنْتِ — muannas (sen ayol)",
                "Ikkalasi ham ko'plik",
                "أَنْتَ — 3-shaxs, أَنْتِ — 1-shaxs",
                "Farqi yo'q"
              ],
              "ans": 0,
              "exp": "«أَنْتَ» fatha bilan muzakkar muxotabga, «أَنْتِ» kasra bilan muannas muxotabga aytiladi."
            },
            {
              "q": "«...... طَبِيبَةٌ مُجْتَهِدَةٌ» gapiga qaysi olmosh mos?",
              "options": [
                "أَنْتَ",
                "أَنْتِ",
                "هُوَ",
                "هَذَا"
              ],
              "ans": 1,
              "exp": "«طَبِيبَةٌ مُجْتَهِدَةٌ» muannas birlik bo'lgani uchun «أَنْتِ» (yoki «هِيَ») mos keladi."
            },
            {
              "q": "«...... لَاعِبٌ مَاهِرٌ» (U mohir o'yinchi) — qaysi g'oyib olmoshi to'g'ri?",
              "options": [
                "هِيَ",
                "هُوَ",
                "أَنْتِ",
                "هَذِهِ"
              ],
              "ans": 1,
              "exp": "G'oyib muzakkar birlik uchun «هُوَ» ishlatiladi."
            },
            {
              "q": "«...... طَالِبَةٌ ذَكِيَّةٌ» (U aqlli talaba qiz) — g'oyib olmoshini tanlang.",
              "options": [
                "هُوَ",
                "هِيَ",
                "أَنْتَ",
                "هَذَا"
              ],
              "ans": 1,
              "exp": "G'oyib muannas birlik uchun «هِيَ» ishlatiladi."
            },
            {
              "q": "«...... مُهَنْدِسَةٌ نَشِيطَةٌ» — to'g'ri olmoshni toping.",
              "options": [
                "هُوَ",
                "أَنْتَ",
                "هِيَ",
                "هَذَا"
              ],
              "ans": 2,
              "exp": "«مُهَنْدِسَةٌ نَشِيطَةٌ» muannas bo'lgani uchun «هِيَ» to'g'ri."
            },
            {
              "q": "«...... رَجُلٌ قَوِيٌّ» gapini to'ldiring.",
              "options": [
                "هِيَ",
                "أَنْتِ",
                "هُوَ",
                "هَذِهِ"
              ],
              "ans": 2,
              "exp": "«رَجُلٌ قَوِيٌّ» muzakkar birlik bo'lgani uchun «هُوَ» mos keladi."
            },
            {
              "q": "«...... مُعَلِّمٌ نَشِيطٌ» — muxotab (2-shaxs muzakkar) olmoshini tanlang.",
              "options": [
                "أَنْتَ",
                "أَنْتِ",
                "هِيَ",
                "هَذِهِ"
              ],
              "ans": 0,
              "exp": "Muzakkar 2-shaxs uchun «أَنْتَ» ishlatiladi."
            },
            {
              "q": "«...... اسْمِي مُحَمَّدٌ» gapining boshiga qaysi olmosh keladi?",
              "options": [
                "أَنَا",
                "أَنْتَ",
                "هُوَ",
                "هِيَ"
              ],
              "ans": 0,
              "exp": "O'z ismini aytganda «أَنَا اسْمِي مُحَمَّدٌ» deyiladi."
            },
            {
              "q": "«...... اسْمُكَ عَامِرٌ» gapiga qaysi olmosh mos?",
              "options": [
                "أَنَا",
                "أَنْتَ",
                "هِيَ",
                "أَنْتِ"
              ],
              "ans": 1,
              "exp": "«اسْمُكَ» (sening isming — muzakkar) bilan «أَنْتَ» mos keladi."
            },
            {
              "q": "Shaxslar haqida «Kim?» deb so'rash uchun qaysi so'roq so'zi ishlatiladi?",
              "options": [
                "مَا",
                "مَنْ",
                "أَيْنَ",
                "كَيْفَ"
              ],
              "ans": 1,
              "exp": "Oqil (shaxs) haqida so'rash uchun «مَنْ» ishlatiladi (مَنْ هَذَا؟)."
            },
            {
              "q": "Narsa-buyumlar haqida «Nima?» deb so'rash uchun qaysi so'roq so'zi ishlatiladi?",
              "options": [
                "مَنْ",
                "مَا",
                "أَيْنَ",
                "كَيْفَ"
              ],
              "ans": 1,
              "exp": "Narsa-buyumlar uchun «مَا» ishlatiladi (مَا هَذَا؟ — هَذَا كِتَابٌ)."
            },
            {
              "q": "Joy/makon haqida «Qayerda?» deb so'rash uchun qaysi so'z qo'llanadi?",
              "options": [
                "مَنْ",
                "مَا",
                "أَيْنَ",
                "كَيْفَ"
              ],
              "ans": 2,
              "exp": "Makon haqida «أَيْنَ» bilan so'raladi (أَيْنَ تَعْمَلُ؟)."
            },
            {
              "q": "Holat haqida «Qanday?» deb so'rash uchun qaysi so'z ishlatiladi?",
              "options": [
                "كَيْفَ",
                "أَيْنَ",
                "مَنْ",
                "مَاذَا"
              ],
              "ans": 0,
              "exp": "Holatni so'rash uchun «كَيْفَ» ishlatiladi (كَيْفَ حَالُكَ؟)."
            },
            {
              "q": "«...... تَعْمَلُ؟ — أَعْمَلُ مُعَلِّمًا.» savoliga qaysi so'roq so'zi mos?",
              "options": [
                "مَنْ",
                "أَيْنَ",
                "مَاذَا",
                "كَيْفَ"
              ],
              "ans": 2,
              "exp": "Nima ish qilishini so'rashda «مَاذَا تَعْمَلُ؟» ishlatiladi."
            },
            {
              "q": "«...... الطُّلَّابُ؟ — الطُّلَّابُ فِي الصَّفِّ.» bo'sh joyni to'ldiring.",
              "options": [
                "مَنْ",
                "مَا",
                "أَيْنَ",
                "كَيْفَ"
              ],
              "ans": 2,
              "exp": "Javobda joy («فِي الصَّفِّ» — sinfda) aytilgani uchun savolda «أَيْنَ» (Qayerda?) keladi."
            },
            {
              "q": "«...... هَذِهِ؟ — هَذِهِ مُعَلِّمَةٌ.» savoliga qaysi so'roq so'zi mos?",
              "options": [
                "مَا",
                "مَنْ",
                "أَيْنَ",
                "كَيْفَ"
              ],
              "ans": 1,
              "exp": "«مُعَلِّمَةٌ» shaxs bo'lgani uchun «مَنْ هَذِهِ؟» (Bu kim?) deb so'raladi."
            },
            {
              "q": "«...... تَدْرُسُ؟ — أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.» savolida qaysi so'z to'g'ri?",
              "options": [
                "مَنْ",
                "أَيْنَ",
                "مَاذَا",
                "كَيْفَ"
              ],
              "ans": 2,
              "exp": "«مَاذَا تَدْرُسُ؟» — «Nimani o'rganasiz / o'qiysiz?»."
            },
            {
              "q": "«...... هَذَا؟ — هَذَا كِتَابٌ.» savolida qaysi so'roq so'zi ishlatiladi?",
              "options": [
                "مَنْ",
                "مَا",
                "أَيْنَ",
                "كَيْفَ"
              ],
              "ans": 1,
              "exp": "«كِتَابٌ» narsa bo'lgani uchun «مَا هَذَا؟» (Bu nima?) deb so'raladi."
            },
            {
              "q": "«مِنْ أَيْنَ أَنْتِ؟» savoliga qaysi javob to'g'ri?",
              "options": [
                "أَنَا مِنْ أُوزْبَكِسْتَانَ",
                "اسْمِي نُورُ",
                "أَعْمَلُ طَبِيبَةً",
                "بِخَيْرٍ وَالْحَمْدُ لِلَّهِ"
              ],
              "ans": 0,
              "exp": "«مِنْ أَيْنَ أَنْتِ؟» (Qayerdansiz?) savoliga davlat/shahar nomi bilan javob beriladi."
            },
            {
              "q": "So'zlardan to'g'ri gap tuzing: «مُعَلِّمًا - فِي - أَعْمَلُ - الْجَامِعَةِ».",
              "options": [
                "أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ",
                "فِي أَعْمَلُ الْجَامِعَةِ مُعَلِّمًا",
                "الْجَامِعَةِ مُعَلِّمًا أَعْمَلُ فِي",
                "مُعَلِّمًا الْجَامِعَةِ فِي أَعْمَلُ"
              ],
              "ans": 0,
              "exp": "To'g'ri tartib: «أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ» (Men universitetda o'qituvchi bo'lib ishlayman)."
            },
            {
              "q": "So'zlardan to'g'ri gap tuzing: «مَرْحَبًا - عَادِلٌ - اسْمِي - بِكُمْ».",
              "options": [
                "مَرْحَبًا بِكُمْ، اسْمِي عَادِلٌ",
                "عَادِلٌ مَرْحَبًا اسْمِي بِكُمْ",
                "اسْمِي بِكُمْ مَرْحَبًا عَادِلٌ",
                "بِكُمْ عَادِلٌ مَرْحَبًا اسْمِي"
              ],
              "ans": 0,
              "exp": "To'g'ri tartib: «مَرْحَبًا بِكُمْ، اسْمِي عَادِلٌ» (Xush kelibsiz, mening ismim Odil)."
            },
            {
              "q": "So'zlardan to'g'ri gap tuzing: «مِصْرِيٌّ - أَنَا - الْقَاهِرَةِ - مَدِينَةِ - مِنْ».",
              "options": [
                "أَنَا مِصْرِيٌّ مِنْ مَدِينَةِ الْقَاهِرَةِ",
                "مِنْ أَنَا مِصْرِيٌّ الْقَاهِرَةِ مَدِينَةِ",
                "مَدِينَةِ مِصْرِيٌّ أَنَا مِنْ الْقَاهِرَةِ",
                "الْقَاهِرَةِ أَنَا مِنْ مِصْرِيٌّ مَدِينَةِ"
              ],
              "ans": 0,
              "exp": "To'g'ri tartib: «أَنَا مِصْرِيٌّ مِنْ مَدِينَةِ الْقَاهِرَةِ» (Men Qohira shahridan bo'lgan misrlikman)."
            },
            {
              "q": "Quyidagi imlo shakllaridan qaysi biri to'g'ri?",
              "options": [
                "مرحبن",
                "مَرْحَبَن",
                "مَرْحَبًا",
                "مرحبا ن"
              ],
              "ans": 2,
              "exp": "Tanvin fatha alif ustiga qo'yiladi: «مَرْحَبًا»."
            },
            {
              "q": "«أَهْلًا وَسَهْلًا» iborasining imlo jihatdan to'g'ri shakli qaysi?",
              "options": [
                "أَهْلَن وَسَهْلَن",
                "أَهْلًا وَسَهْلًا",
                "أَهْلَان وَسَهْلَان",
                "اهل وسهل"
              ],
              "ans": 1,
              "exp": "Tanvin fatha bilan «أَهْلًا وَسَهْلًا» shaklida yoziladi."
            },
            {
              "q": "«حَالُكَ» so'zining to'g'ri yozilishi qaysi?",
              "options": [
                "هَالُكَ",
                "حَلُكَ",
                "حَالُكَ",
                "خَالُكَ"
              ],
              "ans": 2,
              "exp": "«ح» harfi va cho'ziq alif bilan «حَالُكَ» yoziladi."
            },
            {
              "q": "«السَّلَامُ عَلَيْكُمْ» iborasining to'g'ri imlosi qaysi?",
              "options": [
                "اسْلَامُ أَلَيْكُم",
                "السَّلَامُ عَلَيْكُمْ",
                "السَّلَمُ عَلَيْكُمْ",
                "الصَّلَامُ عَلَيْكُمْ"
              ],
              "ans": 1,
              "exp": "To'g'ri imlo: «السَّلَامُ عَلَيْكُمْ»."
            },
            {
              "q": "1-vahda oxiridagi Hujurot surasi 13-oyatida insonlarning xalqlar va qabilalar qilib yaratilishidan maqsad nima deb aytilgan?",
              "options": [
                "O'zaro tanishishlari uchun (لِتَعَارَفُوا)",
                "Boylik to'plashlari uchun",
                "Sayohat qilishlari uchun",
                "Musobaqalashishlari uchun"
              ],
              "ans": 0,
              "exp": "Oyatda «وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا» — «o'zaro tanishishingiz uchun» deyilgan."
            },
            {
              "q": "«شُعُوبًا وَقَبَائِلَ» so'zlarining ma'nosi nima?",
              "options": [
                "Xalqlar va qabilalar",
                "Shaharlar va qishloqlar",
                "Maktablar va universitetlar",
                "Do'stlar va qo'shnilar"
              ],
              "ans": 0,
              "exp": "«شُعُوبًا» — xalqlar, «قَبَائِلَ» — qabilalar."
            },
            {
              "q": "«وَعِشْرُونَ عَامًا» iborasi necha yoshni bildiradi?",
              "options": [
                "20 yosh",
                "30 yosh",
                "12 yosh",
                "25 yosh"
              ],
              "ans": 0,
              "exp": "«عِشْرُونَ عَامًا» — yigirma yosh."
            },
            {
              "q": "«مَرْحَبًا بِكُمْ» iborasi kimga nisbatan aytiladi?",
              "options": [
                "Ko‘pchilikka (Xush kelibsizlar)",
                "Faqat bir ayolga",
                "Faqat ustozga",
                "Faqat xayrlashganda"
              ],
              "ans": 0,
              "exp": "«ـكُمْ» ko‘plik olmoshi bo‘lib, bir necha kishiga murojaatni bildiradi."
            },
            {
              "q": "«صَبَاحُ النُّورِ» birikmasida «النُّورِ» so‘zi qaysi kelishikda (e’robda)?",
              "options": [
                "Majrur (kasra bilan)",
                "Marfu’ (damma bilan)",
                "Mansub (fatha bilan)",
                "Majzum"
              ],
              "ans": 0,
              "exp": "Izofaning ikkinchi qismi (muzof ilayh) doimo majrur (kasra) bo‘ladi."
            },
            {
              "q": "«أَعْمَلُ مُعَلِّمًا» gapida «مُعَلِّمًا» nima uchun tanvin fatha olgan?",
              "options": [
                "Hol (kasb-hunar holati) bo‘lgani uchun mansub",
                "Mubtado bo‘lgani uchun",
                "Predlogdan keyin kelgani uchun",
                "Ko‘plik bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "«أَعْمَلُ مُعَلِّمًا» (O‘qituvchi bo‘lib ishlayman) birikmasida kasb nomi mansub bo‘ladi."
            },
            {
              "q": "«مِنَ السُّودَانِ» birikmasida «مِنْ» nima uchun «مِنَ» shaklida fatha oldi?",
              "options": [
                "Ikki sukun yonma-yon kelishini oldini olish uchun",
                "Ko‘plik bo‘lgani uchun",
                "Muannas bo‘lgani uchun",
                "Savol gap bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "«مِنْ» sukunli, «السُّودَانِ» alif-lomi sukunli bo‘lgani uchun «مِنَ» deb o‘qiladi."
            },
            {
              "q": "«مِنْ مِصْرَ» birikmasida «مِصْرَ» nima uchun kasra emas, fatha olgan?",
              "options": [
                "G‘ayri munsarif (tanvin va kasra olmaydigan) atoqli ot bo‘lgani uchun",
                "Mubtado bo‘lgani uchun",
                "Fe’l bo‘lgani uchun",
                "Sifat bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "«مِصْرُ» g‘ayri munsarif ism bo‘lgani uchun jar holatida kasra o‘rniga fatha oladi: «مِنْ مِصْرَ»."
            },
            {
              "q": "«مِنْ مَكَّةَ» birikmasida «مَكَّةَ» oxiridagi harakat qaysi?",
              "options": [
                "Fatha (مَكَّةَ)",
                "Tanvin kasra (مَكَّةٍ)",
                "Damma (مَكَّةُ)",
                "Sukun (مَكَّةْ)"
              ],
              "ans": 0,
              "exp": "Shahar nomlari (muannas atoqli otlar) g‘ayri munsarif bo‘lib, jar holatida fatha oladi: «مِنْ مَكَّةَ»."
            },
            {
              "q": "«مِنْ دِمَشْقَ» birikmasining to‘g‘ri talaffuzi va harakati qaysi?",
              "options": [
                "مِنْ دِمَشْقَ",
                "مِنْ دِمَشْقٍ",
                "مِنْ دِمَشْقُ",
                "مِنْ دَمَشْقِ"
              ],
              "ans": 0,
              "exp": "«دِمَشْقُ» g‘ayri munsarif bo‘lgani uchun «مِنْ دِمَشْقَ» deb o‘qiladi."
            },
            {
              "q": "«هَذَا» so‘zida cho‘ziq «ا» (alif) yozuvda tushib qolsa-da, qayerda talaffuz qilinadi?",
              "options": [
                "هـ harfidan keyin (hādhā)",
                "ذ harfidan keyin",
                "Oxirida",
                "Umuman cho‘zilmaydi"
              ],
              "ans": 0,
              "exp": "«هَذَا» va «هَذِهِ» so‘zlarida هـ dan keyin cho‘ziq «ā» talaffuz qilinadi, lekin alif yozilmaydi."
            },
            {
              "q": "«مَا اسْمُكَ؟» iborasini qo‘shib o‘qiganda «ا» (vasla hamzasi) qanday o‘qiladi?",
              "options": [
                "Tushib qoladi: masmuka",
                "Aniq o‘qiladi: mā ismuka",
                "U bo‘lib o‘qiladi",
                "I bo‘lib o‘qiladi"
              ],
              "ans": 0,
              "exp": "«اسْمٌ» so‘zidagi alif hamzatul-vasl bo‘lib, oldingi so‘zga ulanib o‘qilganda tushib qoladi: «مَاسْمُكَ»."
            },
            {
              "q": "«مُدِيرَةُ مَدْرَسَةٍ» birikmasida «مُدِيرَةُ» nima uchun tanvin olmayapti?",
              "options": [
                "Muzof (izofaning birinchi qismi) bo‘lgani uchun",
                "Fe’l bo‘lgani uchun",
                "Olmosh bo‘lgani uchun",
                "Predlog bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "Izofa birikmasida birinchi so‘z (muzof) hech qachon «ال» va tanvin olmaydi."
            },
            {
              "q": "«خَمْسَ سَاعَاتٍ» birikmasida «سَاعَاتٍ» qaysi shaklda kelgan?",
              "options": [
                "Muannas ko‘plik, majrur (tanvin kasra)",
                "Birlik, marfu’",
                "Ikkilik, mansub",
                "Muzakkar ko‘plik"
              ],
              "ans": 0,
              "exp": "3 dan 10 gacha bo‘lgan sonlardan keyin sanalmish ko‘plik va majrur bo‘ladi."
            },
            {
              "q": "«السَّنَةِ الثَّالِثَةِ» birikmasining grammatik bog‘lanishi qanday?",
              "options": [
                "Mavsuf va sifat (ikkalasi ham aniq, muannas va majrur)",
                "Izofa birikmasi",
                "Mubtado va xabar",
                "Fe’l va foil"
              ],
              "ans": 0,
              "exp": "Ikkala so‘z ham «ال» olgan, muannas va majrur: moslashgan sifatlovchi aniqlovchi."
            },
            {
              "q": "«أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ» gapida «اللُّغَةَ» qaysi gap bo‘lagi?",
              "options": [
                "Maf’ul bih (to‘ldiruvchi — mansub)",
                "Foil (ega)",
                "Xabar",
                "Muzof ilayh"
              ],
              "ans": 0,
              "exp": "«Nimani o‘qiyman?» — «اللُّغَةَ» maf’ul bih bo‘lgani uchun fatha (mansub) olgan."
            },
            {
              "q": "«يَا أُسْتَاذُ» nido birikmasida «أُسْتَاذُ» oxirida nima uchun tanvin yo‘q?",
              "options": [
                "«يَا» nido yuklamasidan keyin kelgan aniq murojaat (munodo) bo‘lgani uchun",
                "Fe’l bo‘lgani uchun",
                "Izofa bo‘lgani uchun",
                "G‘ayri munsarif bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "«يَا» dan keyin kelgan yakka aniq munodo bir damma bilan tugaydi: «يَا أُسْتَاذُ»."
            },
            {
              "q": "«نَحْنُ طُلَّابٌ» gapida «نَحْنُ» qaysi shaxs olmoshi?",
              "options": [
                "1-shaxs ko‘plik (Biz)",
                "2-shaxs ko‘plik (Sizlar)",
                "3-shaxs ko‘plik (Ular)",
                "1-shaxs birlik (Men)"
              ],
              "ans": 0,
              "exp": "«نَحْنُ» — 1-shaxs ko‘plik (ham muzakkar, ham muannas uchun bir xil)."
            },
            {
              "q": "«هُمْ فِي الصَّفِّ» gapida «هُمْ» kimlar uchun ishlatiladi?",
              "options": [
                "3-shaxs muzakkar ko‘plik (Ular — erkaklar/aralash)",
                "3-shaxs muannas ko‘plik",
                "2-shaxs ko‘plik",
                "1-shaxs ko‘plik"
              ],
              "ans": 0,
              "exp": "«هُمْ» — 3-shaxs muzakkar ko‘plik olmoshi."
            },
            {
              "q": "«تَعْمَلِينَ» fe’li qaysi shaxs va jinsni bildiradi?",
              "options": [
                "2-shaxs birlik muannas (Sen ayol ishlaysan)",
                "2-shaxs birlik muzakkar",
                "3-shaxs birlik muannas",
                "1-shaxs birlik"
              ],
              "ans": 0,
              "exp": "Oldida «تـ» va oxirida «ـينَ» qo‘shimchasi 2-shaxs birlik muannas belgisidir."
            },
            {
              "q": "«تَذْهَبُ» fe’li «هِيَ تَذْهَبُ» gapida qaysi shaxsni bildiradi?",
              "options": [
                "3-shaxs birlik muannas (U ayol boradi)",
                "3-shaxs birlik muzakkar",
                "1-shaxs ko‘plik",
                "3-shaxs ko‘plik"
              ],
              "ans": 0,
              "exp": "«هِيَ» bilan kelgan «تَذْهَبُ» 3-shaxs birlik muannasni bildiradi."
            },
            {
              "q": "«عُمْرُهُ» va «عُمْرُهَا» so‘zlaridagi «ـهُ» hamda «ـهَا» nimani bildiradi?",
              "options": [
                "Uning (erkak) va uning (ayol) egalik qo‘shimchalari",
                "Mening va sening",
                "Bizning va ularning",
                "Savol yuklamalari"
              ],
              "ans": 0,
              "exp": "«ـهُ» — muzakkar 3-shaxs, «ـهَا» — muannas 3-shaxs muttasil olmoshi."
            },
            {
              "q": "«لِتَعَارَفُوا» fe’lidagi «لِـ» qo‘shimchasi qanday ma’no beradi?",
              "options": [
                "Maqsad («...uchun» — tanishishlari uchun)",
                "Egalik («...niki»)",
                "Inkorni",
                "O‘tgan zamonni"
              ],
              "ans": 0,
              "exp": "Lomut-ta’lil (لِـ) maqsadni bildiradi: «o‘zaro tanishishingiz uchun»."
            },
            {
              "q": "«كُلَّ يَوْمٍ» birikmasida «يَوْمٍ» nima uchun tanvin kasra olgan?",
              "options": [
                "«كُلَّ» so‘zidan keyin muzof ilayh bo‘lib kelgani uchun",
                "Predlogdan keyin kelgani uchun",
                "Sifat bo‘lgani uchun",
                "Mubtado bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "«كُلّ» so‘zidan keyin keladigan ot izofa qoidasiga ko‘ra majrur bo‘ladi."
            },
            {
              "q": "«الْقُدْسُ» so‘zidagi «ال» artikli qaysi turdagi harf bilan birikkan?",
              "options": [
                "Qamariya harfi (ق) — «ل» aniq o‘qiladi",
                "Shamsiya harfi — «ل» ikkilanadi",
                "Tanvinli harf",
                "Hamza"
              ],
              "ans": 0,
              "exp": "«ق» qamariya harfi bo‘lgani uchun «الْقُدْسُ» da «ل» sukun bilan aniq o‘qiladi."
            },
            {
              "q": "«الرِّيَاضُ» so‘zida «ر» harfi qaysi turga kiradi?",
              "options": [
                "Shamsiya harfi (ل o‘qilmay, ر shadda oladi)",
                "Qamariya harfi",
                "Unli harf",
                "Sukunli harf"
              ],
              "ans": 0,
              "exp": "«ر» shamsiya harfi: «الرِّيَاضُ» (ar-Riyāḍu) tarzida o‘qiladi."
            },
            {
              "q": "«شُعُوبٌ» va «قَبَائِلُ» so‘zlarining birlik shakllari qaysi javobda to‘g‘ri berilgan?",
              "options": [
                "شَعْبٌ va قَبِيلَةٌ",
                "شَاعِبٌ va قَابِلٌ",
                "شُعْبَةٌ va قَبْلٌ",
                "شَعِيبٌ va قَبُولٌ"
              ],
              "ans": 0,
              "exp": "«شَعْبٌ» (xalq) → «شُعُوبٌ», «قَبِيلَةٌ» (qabila) → «قَبَائِلُ»."
            },
            {
              "q": "«بِطَاقَةٌ تَعْرِيفِيَّةٌ» birikmasida nima uchun «تَعْرِيفِيَّةٌ» oxirida «ـةٌ» bor?",
              "options": [
                "Mavsuf (بِطَاقَةٌ) muannas bo‘lgani uchun sifat ham muannasda moslashgan",
                "Ko‘plik bo‘lgani uchun",
                "Atoqli ot bo‘lgani uchun",
                "Fe’l bo‘lgani uchun"
              ],
              "ans": 0,
              "exp": "Sifat jinsda mavsufga moslashadi: «بِطَاقَةٌ» muannas → «تَعْرِيفِيَّةٌ» muannas."
            }
          ],
          "translations": [
            {
              "uz": "Assalomu alaykum! Ahvolingiz qanday?",
              "ar": "السَّلَامُ عَلَيْكُمْ! كَيْفَ حَالُكَ؟",
              "hint": [
                "السَّلَامُ عَلَيْكُمْ — Assalomu alaykum",
                "كَيْفَ حَالُكَ — ahvolingiz qanday"
              ]
            },
            {
              "uz": "Va alaykum assalom! Yaxshi, Allohga shukr.",
              "ar": "وَعَلَيْكُمُ السَّلَامُ! بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ.",
              "hint": [
                "وَعَلَيْكُمُ السَّلَامُ — Va alaykum assalom",
                "بِخَيْرٍ — yaxshi",
                "وَالْحَمْدُ لِلَّهِ — Allohga shukr"
              ]
            },
            {
              "uz": "Xayrli tong, do'stim!",
              "ar": "صَبَاحُ الْخَيْرِ يَا صَدِيقِي!",
              "hint": [
                "صَبَاحُ الْخَيْرِ — xayrli tong",
                "يَا صَدِيقِي — ey do'stim"
              ]
            },
            {
              "uz": "Xayrli tong! Siz bilan uchrashganimdan xursandman.",
              "ar": "صَبَاحُ النُّورِ! سَعِيدٌ بِلِقَائِكَ.",
              "hint": [
                "صَبَاحُ النُّورِ — xayrli tong (javob)",
                "سَعِيدٌ بِلِقَائِكَ — uchrashganimdan xursandman"
              ]
            },
            {
              "uz": "Xayrli kech! Xush kelibsiz.",
              "ar": "مَسَاءُ الْخَيْرِ! أَهْلًا وَسَهْلًا.",
              "hint": [
                "مَسَاءُ الْخَيْرِ — xayrli kech",
                "أَهْلًا وَسَهْلًا — xush kelibsiz"
              ]
            },
            {
              "uz": "Xayrli kech! Xush ko'rdik.",
              "ar": "مَسَاءُ النُّورِ! أَهْلًا بِكَ.",
              "hint": [
                "مَسَاءُ النُّورِ — xayrli kech (javob)",
                "أَهْلًا بِكَ — xush ko'rdik"
              ]
            },
            {
              "uz": "Salom, mening ismim Zayid.",
              "ar": "مَرْحَبًا، اسْمِي زَايِدٌ.",
              "hint": [
                "مَرْحَبًا — salom",
                "اسْمِي — mening ismim"
              ]
            },
            {
              "uz": "Ismingiz nima?",
              "ar": "مَا اسْمُكَ؟",
              "hint": [
                "مَا — nima",
                "اسْمُكَ — ismingiz"
              ]
            },
            {
              "uz": "Mening ismim Mahmud, sizning ismingiz nima?",
              "ar": "اسْمِي مَحْمُودٌ، وَمَا اسْمُكَ أَنْتَ؟",
              "hint": [
                "اسْمِي — ismim",
                "وَأَنْتَ — va siz-chi"
              ]
            },
            {
              "uz": "Qayerdansiz, ey Mahmud?",
              "ar": "مِنْ أَيْنَ أَنْتَ يَا مَحْمُودُ؟",
              "hint": [
                "مِنْ أَيْنَ — qayerdan",
                "أَنْتَ — siz (muzakkar)"
              ]
            },
            {
              "uz": "Men Iordaniyadanman, Amman shahridan.",
              "ar": "أَنَا مِنَ الْأُرْدُنِّ، مِنْ مَدِينَةِ عَمَّانَ.",
              "hint": [
                "الْأُرْدُنُّ — Iordaniya",
                "مَدِينَةُ عَمَّانَ — Amman shahri"
              ]
            },
            {
              "uz": "Men esa Birlashgan Arab Amirliklaridanman, Dubay shahridan.",
              "ar": "وَأَنَا مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَيَّ.",
              "hint": [
                "الْإِمَارَاتُ — Amirliklar",
                "مَدِينَةُ دُبَيَّ — Dubay shahri"
              ]
            },
            {
              "uz": "Bu kim? Bu mening do'stim Yasir.",
              "ar": "مَنْ هَذَا؟ هَذَا صَدِيقِي يَاسِرٌ.",
              "hint": [
                "مَنْ هَذَا — bu kim",
                "صَدِيقِي — mening do'stim"
              ]
            },
            {
              "uz": "U Misrdan, Qohira shahridan.",
              "ar": "هُوَ مِنْ مِصْرَ، مِنْ مَدِينَةِ الْقَاهِرَةِ.",
              "hint": [
                "هُوَ — u (muzakkar)",
                "مِصْرُ — Misr",
                "الْقَاهِرَةُ — Qohira"
              ]
            },
            {
              "uz": "Tanishganimdan mamnunman. Salomat bo'ling!",
              "ar": "تَشَرَّفْتُ بِكَ. مَعَ السَّلَامَةِ!",
              "hint": [
                "تَشَرَّفْتُ بِكَ — tanishganimdan mamnunman",
                "مَعَ السَّلَامَةِ — salomat bo'ling"
              ]
            },
            {
              "uz": "Men ham! Uchrashguncha.",
              "ar": "وَأَنَا أَيْضًا! إِلَى اللِّقَاءِ.",
              "hint": [
                "وَأَنَا أَيْضًا — va men ham",
                "إِلَى اللِّقَاءِ — uchrashguncha"
              ]
            },
            {
              "uz": "Salom, mening ismim Oysha.",
              "ar": "مَرْحَبًا، اسْمِي عَائِشَةُ.",
              "hint": [
                "مَرْحَبًا — salom",
                "اسْمِي — ismim"
              ]
            },
            {
              "uz": "Ahvolingiz qanday, ey Nur?",
              "ar": "كَيْفَ حَالُكِ يَا نُورُ؟",
              "hint": [
                "كَيْفَ حَالُكِ — ahvolingiz qanday (ayolga)",
                "يَا — ey"
              ]
            },
            {
              "uz": "Men yaxshiman, Allohga shukr. Siz-chi?",
              "ar": "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. وَأَنْتِ؟",
              "hint": [
                "بِخَيْرٍ — yaxshi",
                "وَأَنْتِ — va siz-chi (ayolga)"
              ]
            },
            {
              "uz": "Qayerdansiz, ey Oysha?",
              "ar": "مِنْ أَيْنَ أَنْتِ يَا عَائِشَةُ؟",
              "hint": [
                "مِنْ أَيْنَ — qayerdan",
                "أَنْتِ — siz (muannas)"
              ]
            },
            {
              "uz": "Men Misrdanman, Qohira shahridan.",
              "ar": "أَنَا مِنْ مِصْرَ، مِنَ الْقَاهِرَةِ.",
              "hint": [
                "مِنْ مِصْرَ — Misrdan",
                "الْقَاهِرَةُ — Qohira"
              ]
            },
            {
              "uz": "Men Suriyadanman, Damashq shahridan.",
              "ar": "أَنَا مِنْ سُورِيَا، مِنْ دِمَشْقَ.",
              "hint": [
                "سُورِيَا — Suriya",
                "دِمَشْقُ — Damashq"
              ]
            },
            {
              "uz": "Nima ish qilasiz?",
              "ar": "مَا عَمَلُكِ؟",
              "hint": [
                "مَا — nima",
                "عَمَلُكِ — ishingiz (ayolga)"
              ]
            },
            {
              "uz": "Men maktabda muallima bo'lib ishlayman.",
              "ar": "أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ.",
              "hint": [
                "أَعْمَلُ — ishlayman",
                "مُعَلِّمَةً — muallima",
                "الْمَدْرَسَةُ — maktab"
              ]
            },
            {
              "uz": "Men universitetda uchinchi kurs talabasiman.",
              "ar": "أَنَا طَالِبَةٌ فِي الْجَامِعَةِ، فِي السَّنَةِ الثَّالِثَةِ.",
              "hint": [
                "طَالِبَةٌ — talaba qiz",
                "الْجَامِعَةُ — universitet",
                "السَّنَةُ الثَّالِثَةُ — uchinchi yil/kurs"
              ]
            },
            {
              "uz": "Siz bilan uchrashganimdan xursandman, ey Nur.",
              "ar": "أَنَا سَعِيدَةٌ بِلِقَائِكِ يَا نُورُ.",
              "hint": [
                "سَعِيدَةٌ بِلِقَائِكِ — uchrashganimdan xursandman (ayol)"
              ]
            },
            {
              "uz": "Salom, mening ismim Zaynab, men saudiyalikman.",
              "ar": "مَرْحَبًا، اسْمِي زَيْنَبُ، أَنَا سُعُودِيَّةٌ.",
              "hint": [
                "سُعُودِيَّةٌ — saudiyalik ayol"
              ]
            },
            {
              "uz": "Men Ar-Riyod shahridanman.",
              "ar": "أَنَا مِنْ مَدِينَةِ الرِّيَاضِ.",
              "hint": [
                "مَدِينَةُ الرِّيَاضِ — Ar-Riyod shahri"
              ]
            },
            {
              "uz": "Mening yoshim o'ttizda.",
              "ar": "عُمْرِي ثَلَاثُونَ عَامًا.",
              "hint": [
                "عُمْرِي — mening yoshim",
                "ثَلَاثُونَ عَامًا — o'ttiz yosh"
              ]
            },
            {
              "uz": "Men kasalxonada shifokor bo'lib ishlayman.",
              "ar": "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى.",
              "hint": [
                "طَبِيبَةً — ayol shifokor",
                "الْمُسْتَشْفَى — kasalxona"
              ]
            },
            {
              "uz": "Men har kuni besh soat ishlayman.",
              "ar": "أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ.",
              "hint": [
                "خَمْسَ سَاعَاتٍ — besh soat",
                "كُلَّ يَوْمٍ — har kuni"
              ]
            },
            {
              "uz": "Mening ismim Ahmad, men suriyalikman.",
              "ar": "اسْمِي أَحْمَدُ، أَنَا سُورِيٌّ.",
              "hint": [
                "سُورِيٌّ — suriyalik erkak"
              ]
            },
            {
              "uz": "Mening ismim Qosim, men misrlikman.",
              "ar": "اسْمِي قَاسِمٌ، أَنَا مِصْرِيٌّ.",
              "hint": [
                "مِصْرِيٌّ — misrlik erkak"
              ]
            },
            {
              "uz": "Men O'zbekistondanman, Toshkent shahridan.",
              "ar": "أَنَا مِنْ أُوزْبَكِسْتَانَ، مِنْ مَدِينَةِ طَشْقَنْدَ.",
              "hint": [
                "أُوزْبَكِسْتَانُ — O'zbekiston",
                "مَدِينَةُ طَشْقَنْدَ — Toshkent shahri"
              ]
            },
            {
              "uz": "Men o'zbekistonlik talabaman.",
              "ar": "أَنَا طَالِبٌ أُوزْبَكِيٌّ.",
              "hint": [
                "طَالِبٌ — talaba",
                "أُوزْبَكِيٌّ — o'zbekistonlik"
              ]
            },
            {
              "uz": "Men universitetda arab tilini o'rganaman.",
              "ar": "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْجَامِعَةِ.",
              "hint": [
                "أَدْرُسُ — o'rganaman / o'qiyman",
                "اللُّغَةُ الْعَرَبِيَّةُ — arab tili"
              ]
            },
            {
              "uz": "Bu talaba yigitdir.",
              "ar": "هَذَا طَالِبٌ.",
              "hint": [
                "هَذَا — bu (muzakkar)",
                "طَالِبٌ — talaba yigit"
              ]
            },
            {
              "uz": "Bu talaba qizdir.",
              "ar": "هَذِهِ طَالِبَةٌ.",
              "hint": [
                "هَذِهِ — bu (muannas)",
                "طَالِبَةٌ — talaba qiz"
              ]
            },
            {
              "uz": "Bu o'qituvchi (erkak)dir.",
              "ar": "هَذَا مُعَلِّمٌ.",
              "hint": [
                "هَذَا — bu",
                "مُعَلِّمٌ — o'qituvchi"
              ]
            },
            {
              "uz": "Bu muallima (o'qituvchi ayol)dir.",
              "ar": "هَذِهِ مُعَلِّمَةٌ.",
              "hint": [
                "هَذِهِ — bu",
                "مُعَلِّمَةٌ — muallima"
              ]
            },
            {
              "uz": "Bu kishi (erkak)dir.",
              "ar": "هَذَا رَجُلٌ.",
              "hint": [
                "رَجُلٌ — kishi, erkak"
              ]
            },
            {
              "uz": "Bu ayoldir.",
              "ar": "هَذِهِ امْرَأَةٌ.",
              "hint": [
                "امْرَأَةٌ — ayol"
              ]
            },
            {
              "uz": "Bu nima? Bu qalamdir.",
              "ar": "مَا هَذَا؟ هَذَا قَلَمٌ.",
              "hint": [
                "مَا هَذَا — bu nima",
                "قَلَمٌ — qalam"
              ]
            },
            {
              "uz": "Bu nima? Bu sumkadir.",
              "ar": "مَا هَذِهِ؟ هَذِهِ حَقِيبَةٌ.",
              "hint": [
                "مَا هَذِهِ — bu nima (muannas)",
                "حَقِيبَةٌ — sumka"
              ]
            },
            {
              "uz": "Bu nima? Bu doskadir.",
              "ar": "مَا هَذِهِ؟ هَذِهِ سَبُّورَةٌ.",
              "hint": [
                "سَبُّورَةٌ — doska"
              ]
            },
            {
              "uz": "Bu nima? Bu maktabdir.",
              "ar": "مَا هَذِهِ؟ هَذِهِ مَدْرَسَةٌ.",
              "hint": [
                "مَدْرَسَةٌ — maktab"
              ]
            },
            {
              "uz": "Bu nima? Bu kitobdir.",
              "ar": "مَا هَذَا؟ هَذَا كِتَابٌ.",
              "hint": [
                "كِتَابٌ — kitob"
              ]
            },
            {
              "uz": "Bu nima? Bu uydir.",
              "ar": "مَا هَذَا؟ هَذَا بَيْتٌ.",
              "hint": [
                "بَيْتٌ — uy"
              ]
            },
            {
              "uz": "Bu nima? Bu bayroqdir.",
              "ar": "مَا هَذَا؟ هَذَا عَلَمٌ.",
              "hint": [
                "عَلَمٌ — bayroq"
              ]
            },
            {
              "uz": "Bu mening dugonam.",
              "ar": "هَذِهِ صَدِيقَتِي.",
              "hint": [
                "هَذِهِ — bu (muannas)",
                "صَدِيقَتِي — mening dugonam"
              ]
            },
            {
              "uz": "Sen tirishqoq talabasan (erkak).",
              "ar": "أَنْتَ طَالِبٌ مُجْتَهِدٌ.",
              "hint": [
                "أَنْتَ — sen (muzakkar)",
                "مُجْتَهِدٌ — tirishqoq"
              ]
            },
            {
              "uz": "Sen aqlli talaba qizsan.",
              "ar": "أَنْتِ طَالِبَةٌ ذَكِيَّةٌ.",
              "hint": [
                "أَنْتِ — sen (muannas)",
                "ذَكِيَّةٌ — aqlli"
              ]
            },
            {
              "uz": "Sen faol o'qituvchisan.",
              "ar": "أَنْتَ مُعَلِّمٌ نَشِيطٌ.",
              "hint": [
                "نَشِيطٌ — faol, g'ayratli"
              ]
            },
            {
              "uz": "Sen tirishqoq shifokorsan (ayol).",
              "ar": "أَنْتِ طَبِيبَةٌ مُجْتَهِدَةٌ.",
              "hint": [
                "طَبِيبَةٌ — shifokor ayol",
                "مُجْتَهِدَةٌ — tirishqoq"
              ]
            },
            {
              "uz": "U mohir o'yinchidir.",
              "ar": "هُوَ لَاعِبٌ مَاهِرٌ.",
              "hint": [
                "هُوَ — u (muzakkar)",
                "لَاعِبٌ مَاهِرٌ — mohir o'yinchi"
              ]
            },
            {
              "uz": "U faol muhandis ayoldir.",
              "ar": "هِيَ مُهَنْدِسَةٌ نَشِيطَةٌ.",
              "hint": [
                "هِيَ — u (muannas)",
                "مُهَنْدِسَةٌ نَشِيطَةٌ — faol muhandis ayol"
              ]
            },
            {
              "uz": "U kuchli kishidir.",
              "ar": "هُوَ رَجُلٌ قَوِيٌّ.",
              "hint": [
                "رَجُلٌ قَوِيٌّ — kuchli kishi"
              ]
            },
            {
              "uz": "U maktab mudirasidir.",
              "ar": "هِيَ مُدِيرَةُ مَدْرَسَةٍ.",
              "hint": [
                "مُدِيرَةُ مَدْرَسَةٍ — maktab mudirasi"
              ]
            },
            {
              "uz": "U uy bekasidir.",
              "ar": "هِيَ رَبَّةُ بَيْتٍ.",
              "hint": [
                "رَبَّةُ بَيْتٍ — uy bekasi"
              ]
            },
            {
              "uz": "U kichkina qizaloqdir.",
              "ar": "هِيَ بِنْتٌ صَغِيرَةٌ.",
              "hint": [
                "بِنْتٌ صَغِيرَةٌ — kichkina qiz"
              ]
            },
            {
              "uz": "U mohir oshpazdir.",
              "ar": "هُوَ طَبَّاخٌ مَاهِرٌ.",
              "hint": [
                "طَبَّاخٌ مَاهِرٌ — mohir oshpaz"
              ]
            },
            {
              "uz": "Sening isming Omir.",
              "ar": "أَنْتَ اسْمُكَ عَامِرٌ.",
              "hint": [
                "اسْمُكَ — sening isming"
              ]
            },
            {
              "uz": "Mening ismim Muhammad.",
              "ar": "أَنَا اسْمِي مُحَمَّدٌ.",
              "hint": [
                "أَنَا — men",
                "اسْمِي — mening ismim"
              ]
            },
            {
              "uz": "Qayerda ishlaysiz?",
              "ar": "أَيْنَ تَعْمَلُ؟",
              "hint": [
                "أَيْنَ — qayerda",
                "تَعْمَلُ — ishlaysiz"
              ]
            },
            {
              "uz": "Men universitetda ishlayman.",
              "ar": "أَعْمَلُ فِي الْجَامِعَةِ.",
              "hint": [
                "أَعْمَلُ — ishlayman",
                "فِي الْجَامِعَةِ — universitetda"
              ]
            },
            {
              "uz": "Nima ish qilasiz? Men o'qituvchi bo'lib ishlayman.",
              "ar": "مَاذَا تَعْمَلُ؟ أَعْمَلُ مُعَلِّمًا.",
              "hint": [
                "مَاذَا تَعْمَلُ — nima ish qilasiz",
                "مُعَلِّمًا — o'qituvchi bo'lib"
              ]
            },
            {
              "uz": "Talabalar qayerda? Talabalar sinfda.",
              "ar": "أَيْنَ الطُّلَّابُ؟ الطُّلَّابُ فِي الصَّفِّ.",
              "hint": [
                "الطُّلَّابُ — talabalar",
                "فِي الصَّفِّ — sinfda"
              ]
            },
            {
              "uz": "Bu kim? Bu muallimadir.",
              "ar": "مَنْ هَذِهِ؟ هَذِهِ مُعَلِّمَةٌ.",
              "hint": [
                "مَنْ هَذِهِ — bu kim (muannas)"
              ]
            },
            {
              "uz": "Nimani o'qiysiz? Arab tilini o'qiyman.",
              "ar": "مَاذَا تَدْرُسُ؟ أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ.",
              "hint": [
                "مَاذَا تَدْرُسُ — nimani o'qiysiz"
              ]
            },
            {
              "uz": "U qayerdan? U Quddusdan.",
              "ar": "مِنْ أَيْنَ هُوَ؟ هُوَ مِنَ الْقُدْسِ.",
              "hint": [
                "مِنْ أَيْنَ هُوَ — u qayerdan",
                "الْقُدْسُ — Quddus"
              ]
            },
            {
              "uz": "U qayerdan? U Makkadan.",
              "ar": "مِنْ أَيْنَ هِيَ؟ هِيَ مِنْ مَكَّةَ.",
              "hint": [
                "مِنْ أَيْنَ هِيَ — u qayerdan (muannas)",
                "مَكَّةُ — Makka"
              ]
            },
            {
              "uz": "Kamolning yoshi o'ttizda, u o'qituvchi bo'lib ishlaydi.",
              "ar": "كَمَالٌ عُمُرُهُ ثَلَاثُونَ عَامًا، هُوَ يَعْمَلُ مُعَلِّمًا.",
              "hint": [
                "عُمُرُهُ — uning yoshi",
                "يَعْمَلُ مُعَلِّمًا — o'qituvchi bo'lib ishlaydi"
              ]
            },
            {
              "uz": "U Suriyadan.",
              "ar": "هُوَ مِنْ سُورِيَا.",
              "hint": [
                "مِنْ سُورِيَا — Suriyadan"
              ]
            },
            {
              "uz": "Ahmadning yoshi qirqda, u shifokor bo'lib ishlaydi.",
              "ar": "أَحْمَدُ عُمُرُهُ أَرْبَعُونَ عَامًا، هُوَ يَعْمَلُ طَبِيبًا.",
              "hint": [
                "أَرْبَعُونَ عَامًا — qirq yosh",
                "طَبِيبًا — shifokor bo'lib"
              ]
            },
            {
              "uz": "Fotimaning yoshi o'ttiz beshda, u uy bekasi.",
              "ar": "فَاطِمَةُ عُمُرُهَا خَمْسَةٌ وَثَلَاثُونَ عَامًا، هِيَ رَبَّةُ بَيْتٍ.",
              "hint": [
                "عُمُرُهَا — uning yoshi (ayol)",
                "خَمْسَةٌ وَثَلَاثُونَ — o'ttiz besh"
              ]
            },
            {
              "uz": "Roviyaning yoshi o'ttiz sakkizda, u maktab mudirasi.",
              "ar": "رَاوِيَةُ عُمُرُهَا ثَمَانِيَةٌ وَثَلَاثُونَ عَامًا، هِيَ مُدِيرَةُ مَدْرَسَةٍ.",
              "hint": [
                "ثَمَانِيَةٌ وَثَلَاثُونَ — o'ttiz sakkiz"
              ]
            },
            {
              "uz": "Xush kelibsiz, mening ismim Odil.",
              "ar": "مَرْحَبًا بِكُمْ، اسْمِي عَادِلٌ.",
              "hint": [
                "مَرْحَبًا بِكُمْ — xush kelibsiz (ko'plik)",
                "عَادِلٌ — Odil"
              ]
            },
            {
              "uz": "Mening yoshim yigirmada.",
              "ar": "عُمْرِي عِشْرُونَ عَامًا.",
              "hint": [
                "عِشْرُونَ عَامًا — yigirma yosh"
              ]
            },
            {
              "uz": "Men Qohira shahridan bo'lgan misrlikman.",
              "ar": "أَنَا مِصْرِيٌّ مِنْ مَدِينَةِ الْقَاهِرَةِ.",
              "hint": [
                "مِصْرِيٌّ — misrlik",
                "مَدِينَةُ الْقَاهِرَةِ — Qohira shahri"
              ]
            },
            {
              "uz": "Alloh panohida bo'ling!",
              "ar": "فِي أَمَانِ اللَّهِ!",
              "hint": [
                "فِي أَمَانِ اللَّهِ — Alloh panohida bo'ling"
              ]
            },
            {
              "uz": "Men universitetda o'qituvchi bo'lib ishlayman.",
              "ar": "أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ.",
              "hint": [
                "مُعَلِّمًا — o'qituvchi",
                "فِي الْجَامِعَةِ — universitetda"
              ]
            },
            {
              "uz": "Bu mening do'stim, u Sudandan.",
              "ar": "هَذَا صَدِيقِي، هُوَ مِنَ السُّودَانِ.",
              "hint": [
                "السُّودَانُ — Sudan"
              ]
            },
            {
              "uz": "Bu mening dugonam, u Tunisdan.",
              "ar": "هَذِهِ صَدِيقَتِي، هِيَ مِنْ تُونِسَ.",
              "hint": [
                "صَدِيقَتِي — dugonam",
                "تُونِسُ — Tunis"
              ]
            },
            {
              "uz": "Men institutda talabaman.",
              "ar": "أَنَا طَالِبٌ فِي الْمَعْهَدِ.",
              "hint": [
                "الْمَعْهَدُ — institut"
              ]
            },
            {
              "uz": "U mehmonxonada ishlaydi.",
              "ar": "هُوَ يَعْمَلُ فِي الْفُنْدُقِ.",
              "hint": [
                "الْفُنْدُقُ — mehmonxona"
              ]
            },
            {
              "uz": "U restoranda ishlaydi.",
              "ar": "هُوَ يَعْمَلُ فِي الْمَطْعَمِ.",
              "hint": [
                "الْمَطْعَمُ — restoran"
              ]
            },
            {
              "uz": "Sening isming nima, ey do'stim?",
              "ar": "مَا اسْمُكَ يَا صَدِيقِي؟",
              "hint": [
                "مَا اسْمُكَ — isming nima",
                "يَا صَدِيقِي — ey do'stim"
              ]
            },
            {
              "uz": "Mening ismim Karima, men o'qituvchiman.",
              "ar": "اسْمِي كَرِيمَةُ، أَنَا مُعَلِّمَةٌ.",
              "hint": [
                "مُعَلِّمَةٌ — muallima"
              ]
            },
            {
              "uz": "Siz qayerdansiz? Men Iroqdanman.",
              "ar": "مِنْ أَيْنَ أَنْتَ؟ أَنَا مِنَ الْعِرَاقِ.",
              "hint": [
                "الْعِرَاقُ — Iroq"
              ]
            },
            {
              "uz": "U Quvaytdan.",
              "ar": "هُوَ مِنَ الْكُوَيْتِ.",
              "hint": [
                "الْكُوَيْتُ — Quvayt"
              ]
            },
            {
              "uz": "Bu maktab direktori.",
              "ar": "هَذَا مُدِيرُ الْمَدْرَسَةِ.",
              "hint": [
                "مُدِيرُ الْمَدْرَسَةِ — maktab direktori"
              ]
            },
            {
              "uz": "Bu mening do'stimning kitobi.",
              "ar": "هَذَا كِتَابُ صَدِيقِي.",
              "hint": [
                "كِتَابُ صَدِيقِي — do'stimning kitobi"
              ]
            },
            {
              "uz": "Men arab tilini yaxshi ko'raman.",
              "ar": "أُحِبُّ اللُّغَةَ الْعَرَبِيَّةَ.",
              "hint": [
                "أُحِبُّ — yaxshi ko'raman",
                "اللُّغَةُ الْعَرَبِيَّةُ — arab tili"
              ]
            },
            {
              "uz": "Biz universitetda talabalarmiz.",
              "ar": "نَحْنُ طُلَّابٌ فِي الْجَامِعَةِ.",
              "hint": [
                "نَحْنُ — biz",
                "طُلَّابٌ — talabalar"
              ]
            },
            {
              "uz": "Ular sinfda.",
              "ar": "هُمْ فِي الصَّفِّ.",
              "hint": [
                "هُمْ — ular",
                "فِي الصَّفِّ — sinfda"
              ]
            },
            {
              "uz": "Xayrli tong, ustoz!",
              "ar": "صَبَاحُ الْخَيْرِ يَا أُسْتَاذُ!",
              "hint": [
                "يَا أُسْتَاذُ — ey ustoz"
              ]
            },
            {
              "uz": "Xush kelibsiz, ustoz!",
              "ar": "أَهْلًا وَسَهْلًا يَا أُسْتَاذُ!",
              "hint": [
                "أَهْلًا وَسَهْلًا — xush kelibsiz"
              ]
            },
            {
              "uz": "Men har kuni maktabga boraman.",
              "ar": "أَذْهَبُ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ.",
              "hint": [
                "أَذْهَبُ إِلَى — ga boraman",
                "كُلَّ يَوْمٍ — har kuni"
              ]
            },
            {
              "uz": "U har kuni kasalxonaga boradi.",
              "ar": "هِيَ تَذْهَبُ إِلَى الْمُسْتَشْفَى كُلَّ يَوْمٍ.",
              "hint": [
                "تَذْهَبُ إِلَى — ga boradi (ayol)",
                "الْمُسْتَشْفَى — kasalxona"
              ]
            },
            {
              "uz": "Siz bilan tanishganimdan juda xursandman. Uchrashguncha!",
              "ar": "سَعِيدٌ جِدًّا بِلِقَائِكَ. إِلَى اللِّقَاءِ!",
              "hint": [
                "سَعِيدٌ جِدًّا — juda xursandman",
                "إِلَى اللِّقَاءِ — uchrashguncha"
              ]
            },
            {
              "uz": "Assalomu alaykum, ustoz! Ahvolingiz qanday?",
              "ar": "السَّلَامُ عَلَيْكُمْ يَا أُسْتَاذُ! كَيْفَ حَالُكَ؟",
              "hint": [
                "السَّلَامُ عَلَيْكُمْ — Assalomu alaykum",
                "يَا أُسْتَاذُ — ey ustoz",
                "كَيْفَ حَالُكَ — ahvolingiz qanday"
              ]
            },
            {
              "uz": "Va alaykum assalom! Xush kelibsiz, ey talabalar!",
              "ar": "وَعَلَيْكُمُ السَّلَامُ! أَهْلًا وَسَهْلًا يَا طُلَّابُ!",
              "hint": [
                "أَهْلًا وَسَهْلًا — xush kelibsiz",
                "يَا طُلَّابُ — ey talabalar"
              ]
            },
            {
              "uz": "Xayrli tong, ey muallima!",
              "ar": "صَبَاحُ الْخَيْرِ يَا مُعَلِّمَةُ!",
              "hint": [
                "صَبَاحُ الْخَيْرِ — xayrli tong",
                "يَا مُعَلِّمَةُ — ey muallima"
              ]
            },
            {
              "uz": "Xayrli kech, ey dugonam!",
              "ar": "مَسَاءُ الْخَيْرِ يَا صَدِيقَتِي!",
              "hint": [
                "مَسَاءُ الْخَيْرِ — xayrli kech",
                "يَا صَدِيقَتِي — ey dugonam"
              ]
            },
            {
              "uz": "Ismingiz nima, ey singlim (qiz)?",
              "ar": "مَا اسْمُكِ يَا بِنْتُ؟",
              "hint": [
                "مَا اسْمُكِ — ismingiz nima (ayolga)",
                "يَا بِنْتُ — ey qiz"
              ]
            },
            {
              "uz": "Mening ismim Maryam, men o‘zbekistonlik talaba qizman.",
              "ar": "اسْمِي مَرْيَمُ، أَنَا طَالِبَةٌ أُوزْبَكِيَّةٌ.",
              "hint": [
                "طَالِبَةٌ — talaba qiz",
                "أُوزْبَكِيَّةٌ — o‘zbekistonlik (muannas)"
              ]
            },
            {
              "uz": "Qayerdansiz, ey do‘stim? Men Samarqand shahridanman.",
              "ar": "مِنْ أَيْنَ أَنْتَ يَا صَدِيقِي؟ أَنَا مِنْ مَدِينَةِ سَمَرْقَنْدَ.",
              "hint": [
                "مِنْ أَيْنَ أَنْتَ — qayerdansan",
                "مَدِينَةِ سَمَرْقَنْدَ — Samarqand shahri"
              ]
            },
            {
              "uz": "Bu mening do‘stim Bilol, u Buxoro shahridan.",
              "ar": "هَذَا صَدِيقِي بِلَالٌ، هُوَ مِنْ مَدِينَةِ بُخَارَى.",
              "hint": [
                "هَذَا صَدِيقِي — bu mening do‘stim",
                "بُخَارَى — Buxoro"
              ]
            },
            {
              "uz": "Bu mening dugonam Salma, u Damashq shahridan.",
              "ar": "هَذِهِ صَدِيقَتِي سَلْمَى، هِيَ مِنْ مَدِينَةِ دِمَشْقَ.",
              "hint": [
                "هَذِهِ صَدِيقَتِي — bu mening dugonam",
                "دِمَشْقَ — Damashq"
              ]
            },
            {
              "uz": "Nima ish qilasiz, ey Odil? Men muhandis bo‘lib ishlayman.",
              "ar": "مَاذَا تَعْمَلُ يَا عَادِلُ؟ أَعْمَلُ مُهَنْدِسًا.",
              "hint": [
                "مَاذَا تَعْمَلُ — nima ish qilasiz",
                "مُهَنْدِسًا — muhandis bo‘lib"
              ]
            },
            {
              "uz": "Nima ish qilasiz, ey Karima? Men shifokor bo‘lib ishlayman.",
              "ar": "مَاذَا تَعْمَلِينَ يَا كَرِيمَةُ؟ أَعْمَلُ طَبِيبَةً.",
              "hint": [
                "مَاذَا تَعْمَلِينَ — nima ish qilasiz (ayolga)",
                "طَبِيبَةً — ayol shifokor"
              ]
            },
            {
              "uz": "Qayerda ishlaysiz, ey Zaynab? Kasalxonada ishlayman.",
              "ar": "أَيْنَ تَعْمَلِينَ يَا زَيْنَبُ؟ أَعْمَلُ فِي الْمُسْتَشْفَى.",
              "hint": [
                "أَيْنَ تَعْمَلِينَ — qayerda ishlaysiz (ayolga)",
                "فِي الْمُسْتَشْفَى — kasalxonada"
              ]
            },
            {
              "uz": "Universitetda kim ishlaydi? Ustoz universitetda ishlaydi.",
              "ar": "مَنْ يَعْمَلُ فِي الْجَامِعَةِ؟ الْأُسْتَاذُ يَعْمَلُ فِي الْجَامِعَةِ.",
              "hint": [
                "مَنْ يَعْمَلُ — kim ishlaydi",
                "الْأُسْتَاذُ — ustoz"
              ]
            },
            {
              "uz": "Bu nima? Bu katta universitetdir.",
              "ar": "مَا هَذِهِ؟ هَذِهِ جَامِعَةٌ كَبِيرَةٌ.",
              "hint": [
                "مَا هَذِهِ — bu nima (muannas)",
                "جَامِعَةٌ كَبِيرَةٌ — katta universitet"
              ]
            },
            {
              "uz": "Bu nima? Bu kichkina maktabdir.",
              "ar": "مَا هَذِهِ؟ هَذِهِ مَدْرَسَةٌ صَغِيرَةٌ.",
              "hint": [
                "مَدْرَسَةٌ صَغِيرَةٌ — kichkina maktab"
              ]
            },
            {
              "uz": "Bu kim? Bu mohir shifokor (erkak)dir.",
              "ar": "مَنْ هَذَا؟ هَذَا طَبِيبٌ مَاهِرٌ.",
              "hint": [
                "مَنْ هَذَا — bu kim",
                "طَبِيبٌ مَاهِرٌ — mohir shifokor"
              ]
            },
            {
              "uz": "Bu kim? Bu tirishqoq muallimadir.",
              "ar": "مَنْ هَذِهِ؟ هَذِهِ مُعَلِّمَةٌ مُجْتَهِدَةٌ.",
              "hint": [
                "مَنْ هَذِهِ — bu kim (muannas)",
                "مُعَلِّمَةٌ مُجْتَهِدَةٌ — tirishqoq muallima"
              ]
            },
            {
              "uz": "Sen faol muhandissan (erkak).",
              "ar": "أَنْتَ مُهَنْدِسٌ نَشِيطٌ.",
              "hint": [
                "أَنْتَ — sen (muzakkar)",
                "مُهَنْدِسٌ نَشِيطٌ — faol muhandis"
              ]
            },
            {
              "uz": "Sen aqlli talabasan (erkak).",
              "ar": "أَنْتَ طَالِبٌ ذَكِيٌّ.",
              "hint": [
                "طَالِبٌ ذَكِيٌّ — aqlli talaba"
              ]
            },
            {
              "uz": "U Iordaniyadan bo‘lgan shifokordir.",
              "ar": "هُوَ طَبِيبٌ مِنَ الْأُرْدُنِّ.",
              "hint": [
                "طَبِيبٌ — shifokor",
                "مِنَ الْأُرْدُنِّ — Iordaniyadan"
              ]
            },
            {
              "uz": "U Sudandan bo‘lgan maktab mudirasidir.",
              "ar": "هِيَ مُدِيرَةُ مَدْرَسَةٍ مِنَ السُّودَانِ.",
              "hint": [
                "مُدِيرَةُ مَدْرَسَةٍ — maktab mudirasi",
                "مِنَ السُّودَانِ — Sudandan"
              ]
            },
            {
              "uz": "Men har kuni universitetda arab tilini o‘rganaman.",
              "ar": "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْجَامِعَةِ كُلَّ يَوْمٍ.",
              "hint": [
                "أَدْرُسُ — o‘rganaman",
                "كُلَّ يَوْمٍ — har kuni"
              ]
            },
            {
              "uz": "Talaba qizlar sinfda, muallima esa maktabda.",
              "ar": "الطَّالِبَاتُ فِي الصَّفِّ وَالْمُعَلِّمَةُ فِي الْمَدْرَسَةِ.",
              "hint": [
                "الطَّالِبَاتُ — talaba qizlar",
                "فِي الصَّفِّ — sinfda"
              ]
            },
            {
              "uz": "Tanishganimdan mamnunman, ey Nur! Salomat bo‘ling!",
              "ar": "تَشَرَّفْتُ بِكِ يَا نُورُ! مَعَ السَّلَامَةِ!",
              "hint": [
                "تَشَرَّفْتُ بِكِ — tanishganimdan mamnunman (ayolga)",
                "مَعَ السَّلَامَةِ — salomat bo‘ling"
              ]
            },
            {
              "uz": "Men ham siz bilan uchrashganimdan xursandman. Alloh panohida bo‘ling!",
              "ar": "وَأَنَا أَيْضًا سَعِيدٌ بِلِقَائِكَ. فِي أَمَانِ اللَّهِ!",
              "hint": [
                "وَأَنَا أَيْضًا — va men ham",
                "فِي أَمَانِ اللَّهِ — Alloh panohida bo‘ling"
              ]
            }
          ],
          "extraDrills": [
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
              "grammarHint": "O‘rin-joy bildirish uchun فِي предлоги qo‘llanadi."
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
              "grammarHint": "بِ предлогига qo‘shilgan olmosh ـكِ bo‘ladi."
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
          ]
        },
        {
          "id": 2,
          "uzTitle": "Oila",
          "arTitle": "الأُسْرَةُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 3,
          "uzTitle": "Uy-joy va yashash",
          "arTitle": "السَّكَنُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 4,
          "uzTitle": "Kundalik hayot",
          "arTitle": "الحَيَاةُ اليَوْمِيَّةُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 5,
          "uzTitle": "Taom va ichimliklar",
          "arTitle": "الطَّعَامُ وَالشَّرَابُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 6,
          "uzTitle": "Namoz va ibodat",
          "arTitle": "الصَّلَاةُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 7,
          "uzTitle": "O'qish va ta'lim",
          "arTitle": "الدِّرَاسَةُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 8,
          "uzTitle": "Ish va kasblar",
          "arTitle": "العَمَلُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 9,
          "uzTitle": "Bozor va xarid",
          "arTitle": "التَّسَوُّقُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 10,
          "uzTitle": "Ob-havo",
          "arTitle": "الجَوُّ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 11,
          "uzTitle": "Odamlar va joylar",
          "arTitle": "النَّاسُ وَالأَمَاكِنُ",
          "vocab": [],
          "tests": [],
          "translations": []
        },
        {
          "id": 12,
          "uzTitle": "Sevimli mashg'ulotlar",
          "arTitle": "الهِوَايَاتُ",
          "vocab": [],
          "tests": [],
          "translations": []
        }
      ]
    },
    {
      "level": "A2",
      "title": "Al-Manhaj al-Alamiy (2-kitob)",
      "active": false,
      "vahdas": []
    },
    {
      "level": "B1",
      "title": "Al-Manhaj al-Alamiy (3-kitob)",
      "active": false,
      "vahdas": []
    },
    {
      "level": "B2",
      "title": "Al-Manhaj al-Alamiy (4-kitob)",
      "active": false,
      "vahdas": []
    },
    {
      "level": "C1",
      "title": "Al-Manhaj al-Alamiy (5-kitob)",
      "active": false,
      "vahdas": []
    },
    {
      "level": "C2",
      "title": "Al-Manhaj al-Alamiy (6-kitob)",
      "active": false,
      "vahdas": []
    }
  ]
};
