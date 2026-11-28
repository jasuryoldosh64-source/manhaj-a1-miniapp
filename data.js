// Al-Minhaj Al-A1 — 1-Vahda: التَّحِيَّةُ وَالتَّعَارُفُ
// 100 ta Test Savoli va 100 ta O'zbekcha -> Arabcha Gap Tarjimasi Bazasi

const VAHDA1_TESTS = [
  {
    "id": 1,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مَرْحَبًا» so‘zining o‘zbekcha ma’nosi nima?",
    "options": [
      "Salom / Xush kelibsiz",
      "Xayr / Xayrlashuv",
      "Ismingiz nima?",
      "Yaxshiman"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مَرْحَبًا",
        "uz": "salom / xush kelibsiz"
      },
      {
        "ar": "مَعَ السَّلَامَةِ",
        "uz": "salomat bo‘ling"
      }
    ],
    "hint": "«مَرْحَبًا» — tanishuv va salomlashishda ishlatiladigan asosiy so‘z.",
    "explanation": "«مَرْحَبًا» odatda salomlashish va xush kelibsiz ma’nosida keladi."
  },
  {
    "id": 2,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«صَبَاحُ الْخَيْرِ» ga mos javob qaysi?",
    "options": [
      "مَسَاءُ النُّورِ",
      "صَبَاحُ النُّورِ",
      "إِلَى اللِّقَاءِ",
      "مِنْ أَيْنَ أَنْتَ؟"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "صَبَاحُ الْخَيْرِ",
        "uz": "xayrli tong"
      },
      {
        "ar": "صَبَاحُ النُّورِ",
        "uz": "xayrli tong (javob)"
      }
    ],
    "hint": "Ertalabki salomlashuv «صَبَاحُ الْخَيْرِ» ga «صَبَاحُ النُّورِ» bilan javob beriladi.",
    "explanation": "Tonggi salomlashuvda «الْخَيْرِ» ga «النُّورِ» mos keladi."
  },
  {
    "id": 3,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مَسَاءُ الْخَيْرِ» iborasining javobi qaysi?",
    "options": [
      "صَبَاحُ النُّورِ",
      "مَسَاءُ النُّورِ",
      "أَهْلًا بِكَ",
      "شُكْرًا لَكَ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَسَاءُ الْخَيْرِ",
        "uz": "xayrli kech"
      },
      {
        "ar": "مَسَاءُ النُّورِ",
        "uz": "xayrli kech (javob)"
      }
    ],
    "hint": "Kechki salomlashuv «مَسَاءُ الْخَيْرِ» ga «مَسَاءُ النُّورِ» javob bo‘ladi.",
    "explanation": "«الْمَسَاءُ» — kechki payt."
  },
  {
    "id": 4,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«كَيْفَ حَالُكَ؟» savolining ma’nosi nima?",
    "options": [
      "Qayerdansiz?",
      "Ismingiz nima?",
      "Ahvolingiz qanday? (erkakka)",
      "Nima ish qilasiz?"
    ],
    "answer": 2,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "كَيْفَ",
        "uz": "qanday"
      },
      {
        "ar": "حَالُكَ",
        "uz": "ahvoling (erkak)"
      }
    ],
    "hint": "«حَالُكَ» oxiridagi «ـكَ» zamiri muhattab erkakka qaratilgan.",
    "explanation": "«كَيْفَ حَالُكَ؟» — erkak kishidan hol-ahvol so‘rash."
  },
  {
    "id": 5,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«كَيْفَ حَالُكِ؟» kim uchun ishlatiladi?",
    "options": [
      "Ayol / qiz kishi uchun",
      "Erkak kishi uchun",
      "Ko‘plik uchun",
      "Narsa uchun"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "حَالُكِ",
        "uz": "ahvoling (ayol)"
      },
      {
        "ar": "أَنْتِ",
        "uz": "sen (ayol)"
      }
    ],
    "hint": "Oxiridagi kasrali «ـِكِ» muhattab muannas (ayol/qiz) ga tegishli.",
    "explanation": "«ـِكِ» qo‘shimchasiga e’tibor bering."
  },
  {
    "id": 6,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ» iborasining ma’nosi nima?",
    "options": [
      "Men Misrdanman",
      "Yaxshi, Allohga shukr",
      "Uchrashguncha",
      "Men o‘qituvchiman"
    ],
    "answer": 1,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "بِخَيْرٍ",
        "uz": "yaxshi"
      },
      {
        "ar": "الْحَمْدُ لِلَّهِ",
        "uz": "Allohga shukr"
      }
    ],
    "hint": "Hol-ahvol so‘ralganda beriladigan an’anaviy javob.",
    "explanation": "«خَيْرٌ» — yaxshilik."
  },
  {
    "id": 7,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«سَعِيدٌ بِلِقَائِكَ» qanday tarjima qilinadi?",
    "options": [
      "Siz bilan uchrashganimdan xursandman",
      "Salomat bo‘ling",
      "Qayerda ishlaysiz?",
      "Bu yangi kitob"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "سَعِيدٌ",
        "uz": "xursand"
      },
      {
        "ar": "لِقَائِكَ",
        "uz": "sen bilan uchrashish"
      }
    ],
    "hint": "«سَعِيدٌ» — xursand (muzokkar shakli).",
    "explanation": "«لِقَاءٌ» — uchrashuv."
  },
  {
    "id": 8,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "Ayol kishi «Siz bilan uchrashganimdan xursandman» desa, qaysi shakl to‘g‘ri?",
    "options": [
      "سَعِيدٌ بِلِقَائِكَ",
      "سَعِيدَةٌ بِلِقَائِكِ",
      "سَعِيدٌ بِلِقَائِهَا",
      "سَعِيدَةٌ بِلِقَائِهِ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "سَعِيدَةٌ",
        "uz": "xursand (ayol)"
      },
      {
        "ar": "بِلِقَائِكِ",
        "uz": "sen bilan uchrashish (ayol)"
      }
    ],
    "hint": "Ayol kishi o‘zi haqida «سَعِيدَةٌ» (to‘g‘ri ta bilan) deydi va ayolga «بِلِقَائِكِ» deydi.",
    "explanation": "Jins mosligini (muannas) tekshiring."
  },
  {
    "id": 9,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مَعَ السَّلَامَةِ» qachon aytiladi?",
    "options": [
      "Xayrlashayotganda",
      "Uyg‘onganda",
      "Tanishganda",
      "Ovqatlanganda"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مَعَ السَّلَامَةِ",
        "uz": "salomat bo‘ling / xayr"
      }
    ],
    "hint": "Xayrlashish ifodasi.",
    "explanation": "Xayrlashish so‘zini toping."
  },
  {
    "id": 10,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«إِلَى اللِّقَاءِ» ning ma’nosi nima?",
    "options": [
      "Xush kelibsiz",
      "Uchrashguncha / Ko‘rishguncha",
      "Men talabaman",
      "Bu shahar"
    ],
    "answer": 1,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "إِلَى",
        "uz": "gacha"
      },
      {
        "ar": "اللِّقَاءِ",
        "uz": "uchrashuv"
      }
    ],
    "hint": "«إِلَى اللِّقَاءِ» — ko‘rishguncha / uchrashguncha.",
    "explanation": "«لِقَاءٌ» so‘zining ma’nosini eslang."
  },
  {
    "id": 11,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مَدِينَةٌ» so‘zining o‘zbekcha tarjimasi nima?",
    "options": [
      "Qishloq",
      "Shahar",
      "Maktab",
      "Davlat"
    ],
    "answer": 1,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مَدِينَةٌ",
        "uz": "shahar"
      },
      {
        "ar": "بَلَدٌ",
        "uz": "davlat / yurt"
      }
    ],
    "hint": "Matnda: «مِنْ مَدِينَةِ عَمَّانَ» — Amman shahridan.",
    "explanation": "Shahar bildiruvchi otni tanlang."
  },
  {
    "id": 12,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«جَامِعَةٌ» nimani anglatadi?",
    "options": [
      "Universitet",
      "Kasalxona",
      "Bozor",
      "Mehmonxona"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "جَامِعَةٌ",
        "uz": "universitet"
      },
      {
        "ar": "مَدْرَسَةٌ",
        "uz": "maktab"
      }
    ],
    "hint": "Talabalar o‘qiydigan oliy o‘quv yurti — «جَامِعَةٌ».",
    "explanation": "Oliy o‘quv yurti ma’nosidagi so‘z."
  },
  {
    "id": 13,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مَدْرَسَةٌ» so‘zining tarjimasi nima?",
    "options": [
      "Maktab",
      "Universitet",
      "Shifoxona",
      "Uy"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مَدْرَسَةٌ",
        "uz": "maktab"
      },
      {
        "ar": "مُعَلِّمَةٌ",
        "uz": "o‘qituvchi ayol"
      }
    ],
    "hint": "«مَدْرَسَةٌ» — maktab.",
    "explanation": "Maktab so‘zini toping."
  },
  {
    "id": 14,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«طَبِيبٌ» so‘zining ma’nosi nima?",
    "options": [
      "O‘qituvchi",
      "Shifokor (erkak)",
      "Direktor",
      "Do‘st"
    ],
    "answer": 1,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "طَبِيبٌ",
        "uz": "shifokor (erkak)"
      },
      {
        "ar": "طَبِيبَةٌ",
        "uz": "shifokor (ayol)"
      }
    ],
    "hint": "«طَبِيبٌ» — shifokor.",
    "explanation": "Kasb nomini aniqlang."
  },
  {
    "id": 15,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مُعَلِّمَةٌ» qanday tarjima qilinadi?",
    "options": [
      "Talaba qiz",
      "O‘qituvchi ayol",
      "Direktor ayol",
      "Dugona"
    ],
    "answer": 1,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مُعَلِّمَةٌ",
        "uz": "o‘qituvchi ayol"
      },
      {
        "ar": "مُعَلِّمٌ",
        "uz": "o‘qituvchi erkak"
      }
    ],
    "hint": "Oxiridagi «ـةٌ» muannas belgisidir.",
    "explanation": "«عَلَّمَ» ildizidan yasalgan kasb nomi."
  },
  {
    "id": 16,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«طَالِبَةٌ» so‘zining ma’nosi nima?",
    "options": [
      "Talaba qiz",
      "O‘qituvchi",
      "Shifokor",
      "Shahar"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      },
      {
        "ar": "طَالِبٌ",
        "uz": "talaba yigit"
      }
    ],
    "hint": "«طَالِبَةٌ» — talaba qiz.",
    "explanation": "Ta’lim olayotgan qiz/ayol."
  },
  {
    "id": 17,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«صَدِيقٌ» nimani anglatadi?",
    "options": [
      "Do‘st (erkak)",
      "Ustoz",
      "Qo‘shni",
      "Mehmon"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "صَدِيقٌ",
        "uz": "do‘st"
      },
      {
        "ar": "صَدِيقَتِي",
        "uz": "mening dugonam"
      }
    ],
    "hint": "«صَدِيقٌ» — do‘st.",
    "explanation": "Yaqin o‘rtoq / do‘st."
  },
  {
    "id": 18,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مُدِيرٌ» so‘zining o‘zbekcha ma’nosi nima?",
    "options": [
      "Direktor / rahbar",
      "Shifokor",
      "O‘quvchi",
      "Sayohat"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مُدِيرٌ",
        "uz": "direktor / mudir"
      },
      {
        "ar": "مُدِيرَةُ مَدْرَسَةٍ",
        "uz": "maktab direktori (ayol)"
      }
    ],
    "hint": "«مُدِيرٌ» — mudir, direktor.",
    "explanation": "Rahbar / boshqaruvchi ma’nosidagi so‘z."
  },
  {
    "id": 19,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«أَعْمَلُ» fe’lining ma’nosi nima?",
    "options": [
      "Men o‘qiyman",
      "Men ishlayman",
      "Men yashayman",
      "Men boraman"
    ],
    "answer": 1,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "أَعْمَلُ",
        "uz": "men ishlayman"
      },
      {
        "ar": "عَمَلٌ",
        "uz": "ish / kasb"
      }
    ],
    "hint": "1-shaxs birlik muzori’ fe’li: «أَعْمَلُ» — men ishlayman.",
    "explanation": "«عَمِلَ — يَعْمَلُ» fe’lidan."
  },
  {
    "id": 20,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«يَسْكُنُ» fe’lining ma’nosi nima?",
    "options": [
      "U yashaydi / istiqomat qiladi",
      "U ishlaydi",
      "U so‘raydi",
      "U keladi"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "يَسْكُنُ",
        "uz": "u yashaydi (erkak)"
      },
      {
        "ar": "سَكَنَ",
        "uz": "yashamoq"
      }
    ],
    "hint": "Matnda: «يَسْكُنُ زَايِدٌ فِي مَدِينَةِ...» — Zayid shaharda yashaydi.",
    "explanation": "Yashash / istiqomat qilish ma’nosi."
  },
  {
    "id": 21,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مِنْ أَيْنَ أَنْتَ؟» savolining ma’nosi nima?",
    "options": [
      "Sen qayerdansan? (erkakka)",
      "Isming nima?",
      "Nechta yoshdasan?",
      "Qayerga ketyapsan?"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مِنْ أَيْنَ",
        "uz": "qayerdan"
      },
      {
        "ar": "أَنْتَ",
        "uz": "sen (erkak)"
      }
    ],
    "hint": "Kelib chiqish yoki mamlakat/shaharni so‘rashda ishlatiladi.",
    "explanation": "«مِنْ» (dan) va «أَيْنَ» (qayer) so‘zlari birikkan."
  },
  {
    "id": 22,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مَا اسْمُكَ؟» qanday tarjima qilinadi?",
    "options": [
      "Ismingiz nima? (erkakka)",
      "Qayerdansiz?",
      "Ahvolingiz qanday?",
      "Kasbingiz nima?"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "اسْمُكَ",
        "uz": "isming (erkak)"
      }
    ],
    "hint": "«اسْمُ» — ism, «ـكَ» — sening (erkak).",
    "explanation": "Ism so‘rash savoli."
  },
  {
    "id": 23,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«أَهْلًا وَسَهْلًا» ga mos javob qaysi?",
    "options": [
      "أَهْلًا بِكَ",
      "إِلَى اللِّقَاءِ",
      "صَبَاحُ النُّورِ",
      "مِنْ أَيْنَ؟"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَهْلًا وَسَهْلًا",
        "uz": "xush kelibsiz"
      },
      {
        "ar": "أَهْلًا بِكَ",
        "uz": "xush ko‘rdik (erkakka)"
      }
    ],
    "hint": "«أَهْلًا وَسَهْلًا» ga «أَهْلًا بِكَ» (yoki «أَهْلًا بِكِ» / «أَهْلًا بِكُمْ») javob bo‘ladi.",
    "explanation": "Xush kelibsiz ifodasiga javob."
  },
  {
    "id": 24,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«رَبَّةُ بَيْتٍ» nimani anglatadi?",
    "options": [
      "Uy bekasi",
      "Talaba",
      "Shifokor",
      "Muxandis"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "رَبَّةُ بَيْتٍ",
        "uz": "uy bekasi"
      },
      {
        "ar": "بَيْتٌ",
        "uz": "uy"
      }
    ],
    "hint": "14-betdagi kartochkalarda uchraydigan kasb/holat.",
    "explanation": "«بَيْتٌ» so‘zi uy ma’nosini bildiradi."
  },
  {
    "id": 25,
    "category": "vocab",
    "categoryLabel": "Lug‘at va Iboralar",
    "question": "«مُمَرِّضَةٌ» so‘zining ma’nosi nima?",
    "options": [
      "Hamshira (ayol)",
      "O‘qituvchi",
      "Direktor",
      "Mehmon"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مُمَرِّضَةٌ",
        "uz": "hamshira"
      },
      {
        "ar": "مُسْتَشْفَى",
        "uz": "shifoxona"
      }
    ],
    "hint": "Tinglash mashqida Zaynab «مُمَرِّضَةٌ» bo‘lib ishlaydi.",
    "explanation": "Tibbiyot sohasidagi ayol kasbi."
  },
  {
    "id": 26,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Muzakkar birlikdagi «طَالِبٌ» (talaba yigit) uchun qaysi ishora olmoshi to‘g‘ri?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هِيَ",
      "أَنْتِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu (muzakkar)"
      },
      {
        "ar": "طَالِبٌ",
        "uz": "talaba"
      }
    ],
    "hint": "Muzakkar (erkak jinsli) birlik ot oldidan «هَذَا» keladi.",
    "explanation": "«طَالِبٌ» muzakkar ot."
  },
  {
    "id": 27,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Muannas birlikdagi «طَالِبَةٌ» (talaba qiz) uchun qaysi ishora olmoshi to‘g‘ri?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هُوَ",
      "أَنْتَ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (muannas)"
      },
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      }
    ],
    "hint": "Muannas (ayol jinsli) birlik ot oldidan «هَذِهِ» keladi.",
    "explanation": "«طَالِبَةٌ» oxirida «ة» bor."
  },
  {
    "id": 28,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ كِتَابٌ» (Bu kitob) gapida bo‘sh o‘ringa nima qo‘yiladi?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هِيَ",
      "أَنْتِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذَا كِتَابٌ",
        "uz": "bu kitob"
      },
      {
        "ar": "كِتَابٌ",
        "uz": "kitob (muzakkar)"
      }
    ],
    "hint": "«كِتَابٌ» arab tilida muzakkar hisoblanadi.",
    "explanation": "«كِتَابٌ» muzakkar ot."
  },
  {
    "id": 29,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ حَقِيبَةٌ» (Bu sumka) gapida bo‘sh o‘ringa qaysi so‘z mos?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هُوَ",
      "مَنْ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذِهِ حَقِيبَةٌ",
        "uz": "bu sumka"
      },
      {
        "ar": "حَقِيبَةٌ",
        "uz": "sumka (muannas)"
      }
    ],
    "hint": "«حَقِيبَةٌ» muannas ot bo‘lgani uchun «هَذِهِ» ishlatiladi.",
    "explanation": "«حَقِيبَةٌ» oxirida «ة» bor."
  },
  {
    "id": 30,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ سَبُّورَةٌ» (Bu doska) uchun qaysi ishora olmoshi to‘g‘ri?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هُوَ",
      "أَنْتَ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذِهِ سَبُّورَةٌ",
        "uz": "bu doska"
      },
      {
        "ar": "سَبُّورَةٌ",
        "uz": "doska"
      }
    ],
    "hint": "«سَبُّورَةٌ» muannas birlik ot.",
    "explanation": "Muannas ishora olmoshini tanlang."
  },
  {
    "id": 31,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ بَيْتٌ» (Bu uy) uchun qaysi ishora olmoshi to‘g‘ri?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هِيَ",
      "أَنْتِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذَا بَيْتٌ",
        "uz": "bu uy"
      },
      {
        "ar": "بَيْتٌ",
        "uz": "uy (muzakkar)"
      }
    ],
    "hint": "«بَيْتٌ» muzakkar ot.",
    "explanation": "Muzakkar birlik uchun ishora olmoshi."
  },
  {
    "id": 32,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ قَلَمٌ» (Bu ruchka/qalam) uchun qaysi so‘z to‘g‘ri?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هِيَ",
      "أَنْتِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذَا قَلَمٌ",
        "uz": "bu qalam"
      },
      {
        "ar": "قَلَمٌ",
        "uz": "qalam (muzakkar)"
      }
    ],
    "hint": "«قَلَمٌ» muzakkar birlik ot.",
    "explanation": "«قَلَمٌ» muzakkar."
  },
  {
    "id": 33,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ مَدْرَسَةٌ» (Bu maktab) uchun qaysi so‘z mos?",
    "options": [
      "هَذَا",
      "هَذِهِ",
      "هُوَ",
      "أَنْتَ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذِهِ مَدْرَسَةٌ",
        "uz": "bu maktab"
      },
      {
        "ar": "مَدْرَسَةٌ",
        "uz": "maktab"
      }
    ],
    "hint": "«مَدْرَسَةٌ» muannas birlik ot.",
    "explanation": "Muannas birlik ishora olmoshini qo‘ying."
  },
  {
    "id": 34,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Shaxs haqida «Bu kim?» deb so‘rashda qaysi so‘roq olmoshi ishlatiladi?",
    "options": [
      "مَنْ",
      "مَا",
      "أَيْنَ",
      "كَيْفَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَنْ هَذَا؟",
        "uz": "bu kim? (erkak)"
      },
      {
        "ar": "مَنْ هَذِهِ؟",
        "uz": "bu kim? (ayol)"
      }
    ],
    "hint": "Aqlli shaxsni so‘rashda «مَنْ» ishlatiladi.",
    "explanation": "Kim? — «مَنْ»."
  },
  {
    "id": 35,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Narsa yoki ta’rifni so‘rashda «Bu nima?» qanday aytiladi?",
    "options": [
      "مَنْ هَذَا؟",
      "مَا هَذَا؟",
      "أَيْنَ هَذَا؟",
      "كَيْفَ هَذَا؟"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَا هَذَا؟",
        "uz": "bu nima?"
      },
      {
        "ar": "مَا",
        "uz": "nima"
      }
    ],
    "hint": "Narsa-buyumni so‘rashda «مَا» ishlatiladi.",
    "explanation": "Nima? — «مَا»."
  },
  {
    "id": 36,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ طَالِبَةٌ ذَكِيَّةٌ» (U aqlli talaba qiz) gapiga mos olmosh qaysi?",
    "options": [
      "هُوَ",
      "هِيَ",
      "أَنْتَ",
      "أَنَا"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (muannas)"
      },
      {
        "ar": "طَالِبَةٌ ذَكِيَّةٌ",
        "uz": "aqlli talaba qiz"
      }
    ],
    "hint": "G‘oyib (3-shaxs) muannas birlik olmoshi — «هِيَ».",
    "explanation": "3-shaxs ayol/qiz olmoshi."
  },
  {
    "id": 37,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ لَاعِبٌ مَاهِرٌ» (U mohir o‘yinchi) gapiga mos olmosh qaysi?",
    "options": [
      "هُوَ",
      "هِيَ",
      "أَنْتِ",
      "أَنَا"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (muzakkar)"
      },
      {
        "ar": "مَاهِرٌ",
        "uz": "mohir"
      }
    ],
    "hint": "G‘oyib (3-shaxs) muzakkar birlik olmoshi — «هُوَ».",
    "explanation": "3-shaxs erkak olmoshi."
  },
  {
    "id": 38,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ طَبِيبَةٌ مُجْتَهِدَةٌ» (Sen tirishqoq shifokor ayolsan) uchun qaysi olmosh mos?",
    "options": [
      "أَنْتَ",
      "أَنْتِ",
      "هُوَ",
      "هِيَ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَنْتِ",
        "uz": "sen (muannas)"
      },
      {
        "ar": "مُجْتَهِدَةٌ",
        "uz": "tirishqoq (ayol)"
      }
    ],
    "hint": "Muhattab muannas (ayol) ga qarata «أَنْتِ» deyiladi.",
    "explanation": "2-shaxs birlik ayol olmoshi."
  },
  {
    "id": 39,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ مُعَلِّمٌ نَشِيطٌ» (Sen faol o‘qituvchisan) erkakka qaratilganda qaysi olmosh keladi?",
    "options": [
      "أَنْتَ",
      "أَنْتِ",
      "هِيَ",
      "نَحْنُ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَنْتَ",
        "uz": "sen (muzakkar)"
      },
      {
        "ar": "نَشِيطٌ",
        "uz": "faol (erkak)"
      }
    ],
    "hint": "Muhattab muzakkar (erkak) ga qarata «أَنْتَ» ishlatiladi.",
    "explanation": "2-shaxs birlik erkak olmoshi."
  },
  {
    "id": 40,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ أَطْبُخُ الطَّعَامَ» (Men taom pishiraman) gapida qaysi olmosh keladi?",
    "options": [
      "أَنَا",
      "هُوَ",
      "هِيَ",
      "أَنْتَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "أَطْبُخُ",
        "uz": "men pishiraman"
      }
    ],
    "hint": "Mutakallim (1-shaxs birlik) olmoshi — «أَنَا».",
    "explanation": "Men — «أَنَا»."
  },
  {
    "id": 41,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ تَعْمَلُ؟» (Qayerda ishlaysiz?) savolida qaysi so‘roq so‘zi keladi?",
    "options": [
      "أَيْنَ",
      "مَنْ",
      "مَا",
      "كَيْفَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَيْنَ تَعْمَلُ؟",
        "uz": "qayerda ishlaysiz?"
      },
      {
        "ar": "أَيْنَ",
        "uz": "qayerda"
      }
    ],
    "hint": "Joy/manzilni so‘rashda «أَيْنَ» ishlatiladi.",
    "explanation": "Qayerda? — «أَيْنَ»."
  },
  {
    "id": 42,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ حَالُكَ؟» (Ahvolingiz qanday?) savolida qaysi so‘roq so‘zi keladi?",
    "options": [
      "كَيْفَ",
      "أَيْنَ",
      "مَنْ",
      "مَا"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "كَيْفَ حَالُكَ؟",
        "uz": "ahvolingiz qanday?"
      },
      {
        "ar": "كَيْفَ",
        "uz": "qanday"
      }
    ],
    "hint": "Holat va tarzni so‘rashda «كَيْفَ» ishlatiladi.",
    "explanation": "Qanday? — «كَيْفَ»."
  },
  {
    "id": 43,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«_____ تَدْرُسُ؟» javobi «أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ» (Arab tilini o‘qiyman) bo‘lsa, savol nima?",
    "options": [
      "مَاذَا",
      "أَيْنَ",
      "مَنْ",
      "كَيْفَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَاذَا",
        "uz": "nimani"
      },
      {
        "ar": "اللُّغَةُ الْعَرَبِيَّةُ",
        "uz": "arab tili"
      }
    ],
    "hint": "Nimani o‘rganishni so‘rashda «مَاذَا» to‘g‘ri keladi.",
    "explanation": "Nimani? — «مَاذَا»."
  },
  {
    "id": 44,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«مِنْ أَيْنَ هِيَ؟» savoliga to‘g‘ri javob qaysi?",
    "options": [
      "هِيَ مِنْ مَكَّةَ",
      "هُوَ مِنْ مَكَّةَ",
      "أَنَا مِنْ مَكَّةَ",
      "أَنْتَ مِنْ مَكَّةَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "مِنْ مَكَّةَ",
        "uz": "Makkadan"
      }
    ],
    "hint": "Savoldagi «هِيَ» ga javobda ham «هِيَ» keladi.",
    "explanation": "«هِيَ» olmoshini saqlang."
  },
  {
    "id": 45,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«مِنْ أَيْنَ هُوَ؟» savoliga to‘g‘ri javob qaysi?",
    "options": [
      "هُوَ مِنَ الْقُدْسِ",
      "هِيَ مِنَ الْقُدْسِ",
      "أَنْتِ مِنَ الْقُدْسِ",
      "أَنَا مُعَلِّمٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (erkak)"
      },
      {
        "ar": "الْقُدْسُ",
        "uz": "Quddus"
      }
    ],
    "hint": "Savoldagi «هُوَ» ga javobda «هُوَ» bilan javob beriladi.",
    "explanation": "«هُوَ» olmoshini saqlang."
  },
  {
    "id": 46,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«مِنْ أَيْنَ أَنْتِ؟» savoliga javob berayotgan qiz qanday aytadi?",
    "options": [
      "أَنَا مِنْ أُوزْبَاكِسْتَانَ",
      "هُوَ مِنْ أُوزْبَاكِسْتَانَ",
      "أَنْتَ مِنْ أُوزْبَاكِسْتَانَ",
      "هِيَ مِنْ أُوزْبَاكِسْتَانَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "مِنْ أُوزْبَاكِسْتَانَ",
        "uz": "O‘zbekistondan"
      }
    ],
    "hint": "O‘zi haqida gapirganda «أَنَا» ishlatiladi.",
    "explanation": "Men — «أَنَا»."
  },
  {
    "id": 47,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Quyidagi so‘zlardan qaysi biri «غَرِيبَةٌ» (ortiqcha / boshqa turkum)?",
    "options": [
      "أَنَا",
      "أَنْتَ",
      "هُوَ",
      "هَذَا"
    ],
    "answer": 3,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَنَا / أَنْتَ / هُوَ",
        "uz": "shaxs olmoshlari"
      },
      {
        "ar": "هَذَا",
        "uz": "ishora olmoshi"
      }
    ],
    "hint": "«أَنَا», «أَنْتَ», «هُوَ» shaxs olmoshlari, «هَذَا» esa ishora olmoshi.",
    "explanation": "19-betdagi «الْكَلِمَةُ الْغَرِيبَةُ» mashqini eslang."
  },
  {
    "id": 48,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Quyidagi guruhdan qaysi so‘z ortiqcha (shahar emas)?",
    "options": [
      "الْقَاهِرَةُ",
      "دِمَشْقُ",
      "الْقُدْسُ",
      "الْفُنْدُقُ"
    ],
    "answer": 3,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "الْقَاهِرَةُ",
        "uz": "Qohira (shahar)"
      },
      {
        "ar": "الْفُنْدُقُ",
        "uz": "mehmonxona"
      }
    ],
    "hint": "Qohira, Damashq va Quddus shahar nomlari; «الْفُنْدُقُ» — mehmonxona.",
    "explanation": "Shahar nomidan farqli so‘zni toping."
  },
  {
    "id": 49,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Quyidagi guruhdan qaysi so‘z ortiqcha (ta’lim/ish joyi emas)?",
    "options": [
      "جَامِعَةٌ",
      "مَدْرَسَةٌ",
      "مَعْهَدٌ",
      "مُعَلِّمَةٌ"
    ],
    "answer": 3,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "جَامِعَةٌ / مَدْرَسَةٌ / مَعْهَدٌ",
        "uz": "o‘quv muassasalari"
      },
      {
        "ar": "مُعَلِّمَةٌ",
        "uz": "o‘qituvchi (shaxs/kasb)"
      }
    ],
    "hint": "Universitet, maktab va institut joy nomlari; «مُعَلِّمَةٌ» — shaxs.",
    "explanation": "Joy nomidan farqli so‘zni toping."
  },
  {
    "id": 50,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Quyidagi guruhdan qaysi so‘z ortiqcha (joy nomi emas)?",
    "options": [
      "مَطْعَمٌ",
      "مُهَنْدِسَةٌ",
      "جَامِعَةٌ",
      "مَدْرَسَةٌ"
    ],
    "answer": 1,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَطْعَمٌ",
        "uz": "restoran/oshxona"
      },
      {
        "ar": "مُهَنْدِسَةٌ",
        "uz": "muhandis ayol"
      }
    ],
    "hint": "«مُهَنْدِسَةٌ» kasb nomi, qolganlari joy nomlari.",
    "explanation": "Kasb nomini aniqlang."
  },
  {
    "id": 51,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«أَعْمَلُ - فِي - مُعَلِّمًا - الْجَامِعَةِ» so‘zlaridan to‘g‘ri gap qaysi?",
    "options": [
      "أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ",
      "فِي مُعَلِّمًا أَعْمَلُ الْجَامِعَةِ",
      "الْجَامِعَةِ أَعْمَلُ فِي مُعَلِّمًا",
      "مُعَلِّمًا الْجَامِعَةِ أَعْمَلُ فِي"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ",
        "uz": "men universitetda o‘qituvchi bo‘lib ishlayman"
      }
    ],
    "hint": "Ma’no tartibi: «أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ».",
    "explanation": "21-betdagi tartiblash mashqi."
  },
  {
    "id": 52,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«مَرْحَبًا - بِكُمْ - اسْمِي - عَادِلٌ» so‘zlaridan to‘g‘ri ibora qaysi?",
    "options": [
      "مَرْحَبًا بِكُمْ، اسْمِي عَادِلٌ",
      "اسْمِي بِكُمْ عَادِلٌ مَرْحَبًا",
      "بِكُمْ عَادِلٌ اسْمِي مَرْحَبًا",
      "عَادِلٌ مَرْحَبًا اسْمِي بِكُمْ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَرْحَبًا بِكُمْ",
        "uz": "xush kelibsiz"
      },
      {
        "ar": "اسْمِي عَادِلٌ",
        "uz": "mening ismim Odil"
      }
    ],
    "hint": "Avval xush kelibsiz, keyin tanishtiruv keladi.",
    "explanation": "21-betdagi ikkinchi jumla."
  },
  {
    "id": 53,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«عُمْرِي عِشْرُونَ عَامًا» gapining ma’nosi nima?",
    "options": [
      "Mening yoshim yigirmada",
      "Men yigirma kunda kelaman",
      "Mening yigirmata kitobim bor",
      "Men Qohirada yashayman"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "عُمْرِي",
        "uz": "mening yoshim"
      },
      {
        "ar": "عِشْرُونَ عَامًا",
        "uz": "yigirma yil"
      }
    ],
    "hint": "Yoshni bildirishda «عُمْرِي + son + عَامًا» ishlatiladi.",
    "explanation": "«عُمْرٌ» — yosh, «عَامٌ» — yil."
  },
  {
    "id": 54,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Quyidagi imlo shakllaridan qaysisi TO‘G‘RI?",
    "options": [
      "مَرْحَبًا",
      "مَرْحَبَن",
      "مَرْحَبَنَّ",
      "مَرْحَبَاً"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَرْحَبًا",
        "uz": "to‘g‘ri tanvin fathali imlo"
      }
    ],
    "hint": "Tanvin fatha «ـًا» (alif bilan) yoziladi.",
    "explanation": "21-betdagi imlo mashqini eslang."
  },
  {
    "id": 55,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "Quyidagi imlo shakllaridan qaysisi TO‘G‘RI?",
    "options": [
      "أَهْلًا وَسَهْلًا",
      "أَهْلَن وَسَهْلَن",
      "أَهْلَان وَسَهْلَان",
      "اهلا و سهلا"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَهْلًا وَسَهْلًا",
        "uz": "xush kelibsiz (to‘g‘ri imlo)"
      }
    ],
    "hint": "Ikkala so‘z ham tanvin fatha «ـًا» bilan yoziladi.",
    "explanation": "Tanvin fatha imlosiga e’tibor bering."
  },
  {
    "id": 56,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«السَّلَامُ عَلَيْكُمْ» ning to‘g‘ri imlosi qaysi?",
    "options": [
      "السَّلَامُ عَلَيْكُمْ",
      "اسلام أَلَيكُم",
      "السلم عليكم",
      "السلام عليكمم"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "السَّلَامُ عَلَيْكُمْ",
        "uz": "sizga tinchlik/salom bo‘lsin"
      }
    ],
    "hint": "«السَّلَامُ» al-lam bilan, «عَلَيْكُمْ» ‘ayn bilan yoziladi.",
    "explanation": "21-betdagi salomlashuv imlosi."
  },
  {
    "id": 57,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«هَذَا صَدِيقِي» gapida «ـي» qo‘shimchasi nimani bildiradi?",
    "options": [
      "Mening (mutakallim egalik)",
      "Sening (erkak)",
      "Uning (erkak)",
      "Bizning"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "صَدِيقِي",
        "uz": "mening do‘stim"
      }
    ],
    "hint": "Otga qo‘shilgan «ـي» «mening» ma’nosini beradi.",
    "explanation": "«اسْمِي» va «صَدِيقِي» so‘zlaridagi oxirgi harf."
  },
  {
    "id": 58,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«هَذِهِ صَدِيقَتِي» gapining ma’nosi nima?",
    "options": [
      "Bu mening dugonam",
      "Bu mening do‘stim",
      "Bu mening maktabim",
      "Bu yangi kitob"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (muannas)"
      },
      {
        "ar": "صَدِيقَتِي",
        "uz": "mening dugonam"
      }
    ],
    "hint": "«هَذِهِ» va «صَدِيقَتِي» muannas shaklda moslashgan.",
    "explanation": "18-betdagi rasmga mos gap."
  },
  {
    "id": 59,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«مَا هَذِهِ؟» savoliga qaysi javob mos keladi?",
    "options": [
      "هَذِهِ سَبُّورَةٌ",
      "هَذَا كِتَابٌ",
      "هَذَا بَيْتٌ",
      "هَذَا قَلَمٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذِهِ سَبُّورَةٌ",
        "uz": "bu doska"
      }
    ],
    "hint": "Savolda «هَذِهِ» kelsa, javobda ham muannas «هَذِهِ» mos keladi.",
    "explanation": "Jins mosligini tekshiring."
  },
  {
    "id": 60,
    "category": "grammar",
    "categoryLabel": "Qoidalar (هذا/هذه/الضمائر)",
    "question": "«مَا هَذَا؟» savoliga qaysi javob mos keladi?",
    "options": [
      "هَذَا كِتَابٌ",
      "هَذِهِ حَقِيبَةٌ",
      "هَذِهِ مَدْرَسَةٌ",
      "هَذِهِ سَبُّورَةٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هَذَا كِتَابٌ",
        "uz": "bu kitob"
      }
    ],
    "hint": "«هَذَا» muzakkar ishora olmoshi «كِتَابٌ» bilan mos keladi.",
    "explanation": "Muzakkar otli javobni toping."
  },
  {
    "id": 61,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Matnga ko‘ra Zayid qayerdan?",
    "options": [
      "الْإِمَارَاتِ (دُبَي)",
      "الْأُرْدُنِّ (عَمَّانَ)",
      "مِصْرَ (الْقَاهِرَةِ)",
      "سُورِيَا (دِمَشْقَ)"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "الْإِمَارَاتُ",
        "uz": "Amirliklar"
      },
      {
        "ar": "دُبَي",
        "uz": "Dubay"
      }
    ],
    "hint": "10-betdagi matnda Zayid BAAning Dubay shahridan.",
    "explanation": "Zayid «مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَي» deydi."
  },
  {
    "id": 62,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Matnga ko‘ra Mahmud qayerdan?",
    "options": [
      "الْأُرْدُنِّ (عَمَّانَ)",
      "الْإِمَارَاتِ (دُبَي)",
      "السُّعُودِيَّةِ",
      "مِصْرَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "الْأُرْدُنُّ",
        "uz": "Iordaniya"
      },
      {
        "ar": "عَمَّانُ",
        "uz": "Amman"
      }
    ],
    "hint": "Mahmud «مِنَ الْأُرْدُنِّ، مِنْ مَدِينَةِ عَمَّانَ» deydi.",
    "explanation": "10-betdagi dialogga qarang."
  },
  {
    "id": 63,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Zayidning do‘sti Yosir qayerlik?",
    "options": [
      "مِصْرَ",
      "الْأُرْدُنِّ",
      "الْإِمَارَاتِ",
      "سُورِيَا"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "صَدِيقِي يَاسِرٌ",
        "uz": "do‘stim Yosir"
      },
      {
        "ar": "مِصْرُ",
        "uz": "Misr"
      }
    ],
    "hint": "Matnda: «هَذَا صَدِيقِي يَاسِرٌ، هُوَ مِنْ مِصْرَ».",
    "explanation": "Yosir Misrdan."
  },
  {
    "id": 64,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "13-betdagi matnga ko‘ra Oysha qayerlik?",
    "options": [
      "مِصْرَ (الْقَاهِرَةِ)",
      "سُورِيَا (دِمَشْقَ)",
      "الْأُرْدُنِّ",
      "السُّعُودِيَّةِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "عَائِشَةُ",
        "uz": "Oysha"
      },
      {
        "ar": "الْقَاهِرَةُ",
        "uz": "Qohira"
      }
    ],
    "hint": "Oysha Misrdan, Qohira shahridan.",
    "explanation": "13-betdagi «القراءة والفهم» matnini eslang."
  },
  {
    "id": 65,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "13-betdagi matnga ko‘ra Oysha qayerda ishlaydi?",
    "options": [
      "فِي الْمَدْرَسَةِ",
      "فِي الْجَامِعَةِ",
      "فِي الْمُسْتَشْفَى",
      "فِي الْفُنْدُقِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مُعَلِّمَةٌ",
        "uz": "o‘qituvchi ayol"
      },
      {
        "ar": "الْمَدْرَسَةُ",
        "uz": "maktab"
      }
    ],
    "hint": "Oysha maktabda o‘qituvchi bo‘lib ishlaydi.",
    "explanation": "«أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ»."
  },
  {
    "id": 66,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "13-betdagi matnga ko‘ra Nur kim va qayerda o‘qiydi?",
    "options": [
      "طَالِبَةٌ فِي الْجَامِعَةِ",
      "مُعَلِّمَةٌ فِي الْمَدْرَسَةِ",
      "طَبِيبَةٌ فِي الْمُسْتَشْفَى",
      "مُدِيرَةٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      },
      {
        "ar": "الْجَامِعَةُ",
        "uz": "universitet"
      }
    ],
    "hint": "Nur universitetning 3-kursida o‘qiydigan talaba qiz.",
    "explanation": "«أَنَا طَالِبَةٌ فِي الْجَامِعَةِ، فِي السَّنَةِ الثَّالِثَةِ»."
  },
  {
    "id": 67,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Nur qaysi shahardan?",
    "options": [
      "دِمَشْقَ (سُورِيَا)",
      "الْقَاهِرَةِ (مِصْرَ)",
      "عَمَّانَ (الْأُرْدُنِّ)",
      "دُبَي"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "سُورِيَا",
        "uz": "Suriya"
      },
      {
        "ar": "دِمَشْقُ",
        "uz": "Damashq"
      }
    ],
    "hint": "Nur Suriyaning Damashq shahridan.",
    "explanation": "«أَنَا مِنْ سُورِيَا، مِنْ دِمَشْقَ»."
  },
  {
    "id": 68,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "14-betdagi kartochkaga ko‘ra Kamol Abdulohning yoshi nechada?",
    "options": [
      "30 yosh (ثَلَاثُونَ عَامًا)",
      "40 yosh",
      "35 yosh",
      "38 yosh"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "كَمَالٌ عَبْدُ اللَّهِ",
        "uz": "Kamol Abduloh"
      },
      {
        "ar": "ثَلَاثُونَ عَامًا",
        "uz": "o‘ttiz yil"
      }
    ],
    "hint": "Kamol 30 yoshda va o‘qituvchi.",
    "explanation": "14-betdagi 1-kartochka."
  },
  {
    "id": 69,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Ahmad Sobir qaysi davlatdan va kasbi nima?",
    "options": [
      "الْأُرْدُنُّ — طَبِيبٌ",
      "سُورِيَا — مُعَلِّمٌ",
      "مِصْرُ — رَبَّةُ بَيْتٍ",
      "السُّودَانُ — مُدِيرَةٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَحْمَدُ صَابِرُ",
        "uz": "Ahmad Sobir"
      },
      {
        "ar": "طَبِيبٌ",
        "uz": "shifokor"
      }
    ],
    "hint": "Ahmad Sobir 40 yoshda, iordaniyalik shifokor.",
    "explanation": "14-betdagi 2-kartochka."
  },
  {
    "id": 70,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Fotima Muhammad al-Bakriyning kasbi nima?",
    "options": [
      "رَبَّةُ بَيْتٍ",
      "مُدِيرَةُ مَدْرَسَةٍ",
      "طَبِيبَةٌ",
      "طَالِبَةٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "فَاطِمَةُ",
        "uz": "Fotima"
      },
      {
        "ar": "رَبَّةُ بَيْتٍ",
        "uz": "uy bekasi"
      }
    ],
    "hint": "Fotima 35 yoshda, misrlik, uy bekasi.",
    "explanation": "14-betdagi 3-kartochka."
  },
  {
    "id": 71,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "Roviya Hammod qayerdan va kasbi nima?",
    "options": [
      "السُّودَانُ — مُدِيرَةُ مَدْرَسَةٍ",
      "مِصْرُ — رَبَّةُ بَيْتٍ",
      "الْأُرْدُنُّ — طَبِيبٌ",
      "سُورِيَا — مُعَلِّمٌ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "رَاوِيَةُ حَمَّادُ",
        "uz": "Roviya Hammod"
      },
      {
        "ar": "مُدِيرَةُ مَدْرَسَةٍ",
        "uz": "maktab direktori"
      }
    ],
    "hint": "Roviya 38 yoshda, sudanlik, maktab direktori.",
    "explanation": "14-betdagi 4-kartochka."
  },
  {
    "id": 72,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "12-betdagi tinglash matniga ko‘ra Zaynab qayerda ishlaydi?",
    "options": [
      "فِي الْمُسْتَشْفَى",
      "فِي الْمَدْرَسَةِ",
      "فِي الْجَامِعَةِ",
      "فِي الْمَطْعَمِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "الْمُسْتَشْفَى",
        "uz": "shifoxona"
      },
      {
        "ar": "طَبِيبَةً",
        "uz": "shifokor"
      }
    ],
    "hint": "Zaynab shifoxonada ishlaydi.",
    "explanation": "«أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى»."
  },
  {
    "id": 73,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "12-betdagi tinglash matniga ko‘ra Zaynab qaysi shahardan?",
    "options": [
      "الرِّيَاضِ",
      "الْقَاهِرَةِ",
      "دِمَشْقَ",
      "عَمَّانَ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "سَعُودِيَّةٌ",
        "uz": "saudiyalik"
      },
      {
        "ar": "الرِّيَاضُ",
        "uz": "Ar-Riyod"
      }
    ],
    "hint": "Zaynab Saudiya Arabistonining Ar-Riyod shahridan.",
    "explanation": "«أَنَا مِنْ مَدِينَةِ الرِّيَاضِ»."
  },
  {
    "id": 74,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "12-betdagi tinglash matniga ko‘ra Zaynab har kuni necha soat ishlaydi?",
    "options": [
      "خَمْسَ سَاعَاتٍ",
      "سَبْعَ سَاعَاتٍ",
      "ثَمَانِيَ سَاعَاتٍ",
      "عَشْرَ سَاعَاتٍ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "خَمْسَ سَاعَاتٍ",
        "uz": "besh soat"
      },
      {
        "ar": "كُلَّ يَوْمٍ",
        "uz": "har kuni"
      }
    ],
    "hint": "Zaynab har kuni 5 soat ishlaydi.",
    "explanation": "«أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ»."
  },
  {
    "id": 75,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "16-betdagi rasmlarda qaysi joylar aks etgan?",
    "options": [
      "مِصْرُ، مَكَّةُ، دُبَي، الْقُدْسُ",
      "لَنْدَنُ، بَارِيسُ، طُوكْيُو",
      "تَاشْقَنْدُ، سَمَرْقَنْدُ",
      "تُونِسُ، الْمَغْرِبُ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَكَّةُ",
        "uz": "Makka"
      },
      {
        "ar": "الْقُدْسُ",
        "uz": "Quddus"
      }
    ],
    "hint": "16-betning beshinchi mashqida piramidalar, Makka, Dubay va Quddus rasmlari bor.",
    "explanation": "16-betdagi «خَامِسًا» mashqini eslang."
  },
  {
    "id": 76,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "21-betdagi Qur’on oyatida (الحجرات: 13) insonlar nimadan yaratilgan?",
    "options": [
      "مِنْ ذَكَرٍ وَأُنْثَى",
      "مِنَ النُّورِ",
      "مِنَ الْبَحْرِ",
      "مِنَ الشَّجَرِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "ذَكَرٍ",
        "uz": "erkak"
      },
      {
        "ar": "أُنْثَى",
        "uz": "ayol"
      }
    ],
    "hint": "«إِنَّا خَلَقْنَاكُمْ مِنْ ذَكَرٍ وَأُنْثَى».",
    "explanation": "21-betning oxiridagi oyatga qarang."
  },
  {
    "id": 77,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "O‘sha oyatda (الحجرات: 13) xalqlar va qabilalar qilinishining maqsadi nima?",
    "options": [
      "لِتَعَارَفُوا (o‘zaro tanishish uchun)",
      "لِتَسَافِرُوا",
      "لِتَكْتُبُوا",
      "لِتَلْعَبُوا"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "لِتَعَارَفُوا",
        "uz": "tanishishingiz uchun"
      }
    ],
    "hint": "«وَجَعَلْنَاكُمْ شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا».",
    "explanation": "1-vahdaning mavzusi ham «التَّعَارُفُ» (tanishish)."
  },
  {
    "id": 78,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَنَا سُورِيٌّ» gapini aytayotgan shaxs kim?",
    "options": [
      "Suriyalik erkak",
      "Suriyalik ayol",
      "Misrlik erkak",
      "Iordaniyalik ayol"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "سُورِيٌّ",
        "uz": "suriyalik (erkak)"
      },
      {
        "ar": "سُورِيَّةٌ",
        "uz": "suriyalik (ayol)"
      }
    ],
    "hint": "«سُورِيٌّ» muzakkar nisbat olmoshi.",
    "explanation": "Ayol kishi «أَنَا سُورِيَّةٌ» deydi."
  },
  {
    "id": 79,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَنَا مِصْرِيَّةٌ» gapini kim aytadi?",
    "options": [
      "Misrlik ayol",
      "Misrlik erkak",
      "Qohiralik yigit",
      "Riyodlik erkak"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مِصْرِيَّةٌ",
        "uz": "misrlik (ayol)"
      }
    ],
    "hint": "Oxiridagi «ـةٌ» muannas belgisidir.",
    "explanation": "«مِصْرِيَّةٌ» ayol kishiga tegishli."
  },
  {
    "id": 80,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَنَا سَعُودِيَّةٌ» gapining ma’nosi nima?",
    "options": [
      "Men saudiyalikman (ayol)",
      "Men saudiyalikman (erkak)",
      "Men misrlikman",
      "Men talabaman"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "سَعُودِيَّةٌ",
        "uz": "saudiyalik (ayol)"
      }
    ],
    "hint": "12-betdagi Zaynab o‘zini shunday tanishtiradi.",
    "explanation": "«السُّعُودِيَّةُ» — Saudiya Arabistoni."
  },
  {
    "id": 81,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَنَا مِنْ مَدِينَةِ عَمَّانَ» gapida «مِنْ» harfi jarrining ma’nosi nima?",
    "options": [
      "-dan",
      "-ga",
      "-da",
      "bilan"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مِنْ",
        "uz": "-dan"
      },
      {
        "ar": "مَدِينَةِ عَمَّانَ",
        "uz": "Amman shahri"
      }
    ],
    "hint": "Qayerdan kelganini ko‘rsatishda «مِنْ» ishlatiladi.",
    "explanation": "«مِنْ» — chiqish/kelib chiqish ma’nosi."
  },
  {
    "id": 82,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَعْمَلُ فِي الْمَدْرَسَةِ» gapida «فِي» harfi jarrining ma’nosi nima?",
    "options": [
      "-da / ichida",
      "-dan",
      "-ga",
      "uchun"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "فِي",
        "uz": "-da"
      },
      {
        "ar": "الْمَدْرَسَةِ",
        "uz": "maktab"
      }
    ],
    "hint": "Ish yoki o‘qish joyini ko‘rsatishda «فِي» ishlatiladi.",
    "explanation": "«فِي» — o‘rin-payt ma’nosi."
  },
  {
    "id": 83,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«وَأَنْتَ؟» iborasining ma’nosi nima?",
    "options": [
      "Va sen-chi? (erkakka)",
      "Va u-chi?",
      "Va men-chi?",
      "Va ular-chi?"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "وَأَنْتَ",
        "uz": "va sen-chi (erkak)"
      },
      {
        "ar": "وَأَنْتِ",
        "uz": "va sen-chi (ayol)"
      }
    ],
    "hint": "Suhbatdoshga o‘sha savolni qaytarishda ishlatiladi.",
    "explanation": "«وَ» (va) + «أَنْتَ» (sen)."
  },
  {
    "id": 84,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«وَأَنْتِ؟» kim uchun aytiladi?",
    "options": [
      "Ayol / qiz suhbatdoshga",
      "Erkak suhbatdoshga",
      "Ikki kishiga",
      "Ko‘pchilikka"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "وَأَنْتِ",
        "uz": "va sen-chi (ayol)"
      }
    ],
    "hint": "13-betda Oysha va Nur bir-biriga «وَأَنْتِ؟» deydi.",
    "explanation": "Ayol kishiga qaratilgan «sen»."
  },
  {
    "id": 85,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«وَأَنَا أَيْضًا» iborasining ma’nosi nima?",
    "options": [
      "Va men ham",
      "Men esa yo‘q",
      "Men hozir kelaman",
      "Men uyda emasman"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "وَأَنَا",
        "uz": "va men"
      },
      {
        "ar": "أَيْضًا",
        "uz": "ham"
      }
    ],
    "hint": "«سَعِيدٌ بِلِقَائِكَ» ga javoban «وَأَنَا أَيْضًا» deyiladi.",
    "explanation": "«أَيْضًا» — ham, shuningdek."
  },
  {
    "id": 86,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«اسْمِي زَايِدٌ» gapining so‘zma-so‘z tarjimasi nima?",
    "options": [
      "Mening ismim Zayid",
      "Sening isming Zayid",
      "Uning ismi Zayid",
      "Bizning ismlarimiz"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "اسْمِي",
        "uz": "mening ismim"
      }
    ],
    "hint": "«اسْمُ» + «ي» = mening ismim.",
    "explanation": "O‘z ismini aytish kalipi."
  },
  {
    "id": 87,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«مَا عَمَلُكِ؟» savolining ma’nosi nima?",
    "options": [
      "Kasbingiz / ishingiz nima? (ayolga)",
      "Qayerda turasiz?",
      "Ismingiz nima?",
      "Nechta kitobingiz bor?"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "عَمَلُكِ",
        "uz": "ishing/kasbing (ayol)"
      }
    ],
    "hint": "13-betdagi dialogda Nur O‘yshadan kasbini so‘raydi.",
    "explanation": "«عَمَلٌ» — ish, kasb."
  },
  {
    "id": 88,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«مَاذَا تَعْمَلُ؟» savoliga mos javob qaysi?",
    "options": [
      "أَعْمَلُ مُعَلِّمًا",
      "اسْمِي مَحْمُودٌ",
      "أَنَا مِنْ مِصْرَ",
      "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَاذَا تَعْمَلُ؟",
        "uz": "nima ish qilasiz?"
      },
      {
        "ar": "أَعْمَلُ مُعَلِّمًا",
        "uz": "o‘qituvchi bo‘lib ishlayman"
      }
    ],
    "hint": "20-betdagi jadvalda «مَاذَا تَعْمَلُ؟» javobi «أَعْمَلُ مُعَلِّمًا».",
    "explanation": "Kasb/ish haqidagi savolga javob."
  },
  {
    "id": 89,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَيْنَ تَعْمَلُ؟» savoliga mos javob qaysi?",
    "options": [
      "أَعْمَلُ فِي الْجَامِعَةِ",
      "اسْمِي عَادِلٌ",
      "عُمْرِي ثَلَاثُونَ عَامًا",
      "مَرْحَبًا بِكُمْ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "أَيْنَ تَعْمَلُ؟",
        "uz": "qayerda ishlaysiz?"
      },
      {
        "ar": "أَعْمَلُ فِي الْجَامِعَةِ",
        "uz": "universitetda ishlayman"
      }
    ],
    "hint": "Joy so‘ralganda «فِي + joy nomi» bilan javob beriladi.",
    "explanation": "20-betdagi «أَيْنَ تَعْمَلُ؟» namunasiga qarang."
  },
  {
    "id": 90,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«تَشَرَّفْتُ بِكَ» ifodasining ma’nosi nima?",
    "options": [
      "Siz bilan tanishganimdan sharaflandi/xursand bo‘ldim",
      "Xayr, salomat bo‘ling",
      "Qayerdansiz?",
      "Bu yangi maktab"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "تَشَرَّفْتُ بِكَ",
        "uz": "tanishganimdan xursandman (erkakka)"
      }
    ],
    "hint": "12-betdagi tinglash mashqida uchraydi.",
    "explanation": "Tanishuvdagi xushmuomalalik iborasi."
  },
  {
    "id": 91,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«هَذَا صَدِيقِي يَاسِرٌ» gapida «يَاسِرٌ» qanday vazifada kelgan?",
    "options": [
      "Badal / aniqlovchi (do‘stim kimligini aniqlaydi)",
      "Fe’l",
      "Harf",
      "So‘roq so‘zi"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "صَدِيقِي يَاسِرٌ",
        "uz": "do‘stim Yosir"
      }
    ],
    "hint": "«صَدِيقِي» kimligini «يَاسِرٌ» aniqlab kelmoqda.",
    "explanation": "10-betdagi dialogda Zayid do‘stini tanishtiradi."
  },
  {
    "id": 92,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«فِي السَّنَةِ الثَّالِثَةِ» iborasining ma’nosi nima?",
    "options": [
      "Uchinchi kursda / uchinchi yilda",
      "Birinchi sinfda",
      "Beshinchi kuni",
      "O‘ninchi uyda"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "السَّنَةُ",
        "uz": "yil / kurs"
      },
      {
        "ar": "الثَّالِثَةُ",
        "uz": "uchinchi"
      }
    ],
    "hint": "13-betda Nur universitetning 3-yilida o‘qishini aytadi.",
    "explanation": "«ثَلَاثَةٌ» — uch, «الثَّالِثَةُ» — uchinchi."
  },
  {
    "id": 93,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«كُلَّ يَوْمٍ» iborasining ma’nosi nima?",
    "options": [
      "Har kuni",
      "Har hafta",
      "Har oyda",
      "Ba’zan"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "كُلَّ يَوْمٍ",
        "uz": "har kuni"
      },
      {
        "ar": "يَوْمٌ",
        "uz": "kun"
      }
    ],
    "hint": "12-betda Zaynab har kuni ishlashini aytadi.",
    "explanation": "«كُلُّ» + «يَوْمٍ» = har kuni."
  },
  {
    "id": 94,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«فِي أَمَانِ اللَّهِ» iborasi qaysi iboraga yaqin ma’noda ishlatiladi?",
    "options": [
      "مَعَ السَّلَامَةِ (xayrlashuv)",
      "صَبَاحُ الْخَيْرِ",
      "مَا اسْمُكَ؟",
      "مَنْ هَذَا؟"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "فِي أَمَانِ اللَّهِ",
        "uz": "Allohning omonligida bo‘ling"
      }
    ],
    "hint": "15-betdagi suhbat jadvalida xayrlashuv javobi sifatida berilgan.",
    "explanation": "Xayrlashuv iboralarini solishtiring."
  },
  {
    "id": 95,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«مَا اسْمُكِ؟» savoliga to‘g‘ri javob qaysi?",
    "options": [
      "اسْمِي نُورُ",
      "أَنَا مِنْ دِمَشْقَ",
      "أَعْمَلُ فِي الْمَدْرَسَةِ",
      "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "مَا اسْمُكِ؟",
        "uz": "ismingiz nima?"
      },
      {
        "ar": "اسْمِي",
        "uz": "mening ismim"
      }
    ],
    "hint": "Ism so‘ralganda «اسْمِي + ism» shaklida javob beriladi.",
    "explanation": "13-betdagi dialogga qarang."
  },
  {
    "id": 96,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«مِنْ أَيْنَ أَنْتَ يَا مَحْمُودُ؟» gapida «يَا» nima?",
    "options": [
      "Nido harfi (ey / ...)",
      "So‘roq olmoshi",
      "Ismo‘i ishora",
      "Fe’l"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "يَا مَحْمُودُ",
        "uz": "ey Mahmud / Mahmud"
      }
    ],
    "hint": "Biror shaxsga murojaat qilishda «يَا» ishlatiladi.",
    "explanation": "Murojaat qaratilgan shaxs oldidan keladi."
  },
  {
    "id": 97,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَنَا طَالِبٌ» va «أَنَا طَالِبَةٌ» o‘rtasidagi farq nimada?",
    "options": [
      "Jinsda: muzakkar vs muannas",
      "Sonda: birlik vs ko‘plik",
      "Zamonda: o‘tgan vs kelasi",
      "Ma’noda: shifokor vs o‘qituvchi"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "طَالِبٌ",
        "uz": "talaba yigit"
      },
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      }
    ],
    "hint": "«أَنَا» ikkala jins uchun bir xil, lekin xabar «طَالِبٌ» yoki «طَالِبَةٌ» bo‘ladi.",
    "explanation": "18-betdagi «ضَمَائِرُ الْمُفْرَدِ» jadvaliga qarang."
  },
  {
    "id": 98,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«هُوَ طَالِبٌ» va «هِيَ طَالِبَةٌ» o‘rtasidagi farq nimada?",
    "options": [
      "3-shaxs birlikda erkak (هُوَ) va ayol (هِيَ) farqi",
      "Faqat shahar nomi farqi",
      "Faqat so‘roq farqi",
      "Farqi yo‘q"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "هُوَ طَالِبٌ",
        "uz": "u talaba (yigit)"
      },
      {
        "ar": "هِيَ طَالِبَةٌ",
        "uz": "u talaba (qiz)"
      }
    ],
    "hint": "3-shaxs birlikda erkak uchun «هُوَ», ayol uchun «هِيَ» ishlatiladi.",
    "explanation": "18-betdagi rasmga qarang."
  },
  {
    "id": 99,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "«أَنْتَ طَالِبٌ» va «أَنْتِ طَالِبَةٌ» qachon ishlatiladi?",
    "options": [
      "2-shaxs birlikda bevosita qarshi tomonga murojaatda",
      "Uzoqdagi uchinchi shaxs haqida",
      "O‘zi haqida",
      "Ko‘plikda"
    ],
    "answer": 0,
    "isArabicOptions": false,
    "vocab": [
      {
        "ar": "أَنْتَ طَالِبٌ",
        "uz": "sen talabasan (erkak)"
      },
      {
        "ar": "أَنْتِ طَالِبَةٌ",
        "uz": "sen talabasan (qiz)"
      }
    ],
    "hint": "Suhbatdoshga qaratilgan «sen» olmoshlari.",
    "explanation": "18-betdagi ko‘rsatkich rasmlariga e’tibor bering."
  },
  {
    "id": 100,
    "category": "reading",
    "categoryLabel": "Matn va Tushunish",
    "question": "1-vahdaning asosiy mavzusi nima?",
    "options": [
      "التَّحِيَّةُ وَالتَّعَارُفُ (Salomlashish va Tanishish)",
      "السَّفَرُ وَالْمُوَاصَلَاتُ",
      "السَّكَنُ وَالْأَثَاثُ",
      "الطَّعَامُ وَالشَّرَابُ"
    ],
    "answer": 0,
    "isArabicOptions": true,
    "vocab": [
      {
        "ar": "التَّحِيَّةُ",
        "uz": "salomlashish"
      },
      {
        "ar": "التَّعَارُفُ",
        "uz": "tanishish"
      }
    ],
    "hint": "Kitobning 1-vahdasi «التَّحِيَّةُ وَالتَّعَارُفُ» deb nomlangan.",
    "explanation": "10-betdagi vahda sarlavhasini eslang."
  }
];

const VAHDA1_TRANSLATIONS = [
  {
    "id": 1,
    "uzbek": "Assalomu alaykum.",
    "arabic": "السَّلَامُ عَلَيْكُمْ",
    "accepted": [
      "السَّلَامُ عَلَيْكُمْ",
      "السلام عليكم"
    ],
    "translit": "As-salamu ‘alaykum",
    "note": "An’anaviy arabcha salomlashuv.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "السَّلَامُ",
        "uz": "tinchlik / salom"
      },
      {
        "ar": "عَلَيْكُمْ",
        "uz": "sizlarga"
      }
    ],
    "hint": "«السَّلَامُ عَلَيْكُمْ» iborasini yozing."
  },
  {
    "id": 2,
    "uzbek": "Va alaykum assalom.",
    "arabic": "وَعَلَيْكُمُ السَّلَامُ",
    "accepted": [
      "وَعَلَيْكُمُ السَّلَامُ",
      "وعليكم السلام"
    ],
    "translit": "Wa ‘alaykumu s-salam",
    "note": "Salomga javob iborasi.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "وَعَلَيْكُمُ",
        "uz": "va sizlarga ham"
      },
      {
        "ar": "السَّلَامُ",
        "uz": "salom"
      }
    ],
    "hint": "«وَعَلَيْكُمُ السَّلَامُ» shaklida yozing."
  },
  {
    "id": 3,
    "uzbek": "Salom / Xush kelibsiz.",
    "arabic": "مَرْحَبًا",
    "accepted": [
      "مَرْحَبًا",
      "مرحبا"
    ],
    "translit": "Marhaban",
    "note": "Oddiy va keng tarqalgan salomlashuv.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "مَرْحَبًا",
        "uz": "salom / xush kelibsiz"
      }
    ],
    "hint": "«مَرْحَبًا» so‘zini tanvin fatha bilan yozing."
  },
  {
    "id": 4,
    "uzbek": "Xush kelibsiz.",
    "arabic": "أَهْلًا وَسَهْلًا",
    "accepted": [
      "أَهْلًا وَسَهْلًا",
      "أهلا وسهلا",
      "اهلا و سهلا"
    ],
    "translit": "Ahlan wa sahlan",
    "note": "Mehmon yoki suhbatdoshni kutib olish iborasi.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "أَهْلًا",
        "uz": "ahil/yaqin bo‘ling"
      },
      {
        "ar": "وَسَهْلًا",
        "uz": "va oson/qulay bo‘lsin"
      }
    ],
    "hint": "Ikkala so‘z ham «ـًا» bilan tugaydi."
  },
  {
    "id": 5,
    "uzbek": "Xayrli tong.",
    "arabic": "صَبَاحُ الْخَيْرِ",
    "accepted": [
      "صَبَاحُ الْخَيْرِ",
      "صباح الخير"
    ],
    "translit": "Sabahu l-khayr",
    "note": "Ertalabki salomlashuv.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "صَبَاحُ",
        "uz": "tong"
      },
      {
        "ar": "الْخَيْرِ",
        "uz": "yaxshilik"
      }
    ],
    "hint": "«صَبَاحُ الْخَيْرِ» birikmasini yozing."
  },
  {
    "id": 6,
    "uzbek": "Xayrli tong (javob).",
    "arabic": "صَبَاحُ النُّورِ",
    "accepted": [
      "صَبَاحُ النُّورِ",
      "صباح النور"
    ],
    "translit": "Sabahu n-nur",
    "note": "«صَبَاحُ الْخَيْرِ» ga javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "صَبَاحُ",
        "uz": "tong"
      },
      {
        "ar": "النُّورِ",
        "uz": "nur"
      }
    ],
    "hint": "«الْخَيْرِ» o‘rniga «النُّورِ» qo‘ying."
  },
  {
    "id": 7,
    "uzbek": "Xayrli kech.",
    "arabic": "مَسَاءُ الْخَيْرِ",
    "accepted": [
      "مَسَاءُ الْخَيْرِ",
      "مساء الخير"
    ],
    "translit": "Masa’u l-khayr",
    "note": "Kechki salomlashuv.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "مَسَاءُ",
        "uz": "kech"
      },
      {
        "ar": "الْخَيْرِ",
        "uz": "yaxshilik"
      }
    ],
    "hint": "«مَسَاءُ الْخَيْرِ» birikmasini yozing."
  },
  {
    "id": 8,
    "uzbek": "Xayrli kech (javob).",
    "arabic": "مَسَاءُ النُّورِ",
    "accepted": [
      "مَسَاءُ النُّورِ",
      "مساء النور"
    ],
    "translit": "Masa’u n-nur",
    "note": "«مَسَاءُ الْخَيْرِ» ga javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "مَسَاءُ",
        "uz": "kech"
      },
      {
        "ar": "النُّورِ",
        "uz": "nur"
      }
    ],
    "hint": "«مَسَاءُ النُّورِ» shaklida yozing."
  },
  {
    "id": 9,
    "uzbek": "Ahvolingiz qanday? (erkakka)",
    "arabic": "كَيْفَ حَالُكَ؟",
    "accepted": [
      "كَيْفَ حَالُكَ؟",
      "كيف حالك؟",
      "كيف حالك"
    ],
    "translit": "Kayfa haluka?",
    "note": "Erkak kishidan hol-ahvol so‘rash.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "كَيْفَ",
        "uz": "qanday"
      },
      {
        "ar": "حَالُكَ",
        "uz": "ahvoling (erkak)"
      }
    ],
    "hint": "Oxirida «ـكَ» bo‘lsin."
  },
  {
    "id": 10,
    "uzbek": "Ahvolingiz qanday? (ayolga)",
    "arabic": "كَيْفَ حَالُكِ؟",
    "accepted": [
      "كَيْفَ حَالُكِ؟",
      "كيف حالك؟",
      "كيف حالك"
    ],
    "translit": "Kayfa haluki?",
    "note": "Ayol kishidan hol-ahvol so‘rash.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "كَيْفَ",
        "uz": "qanday"
      },
      {
        "ar": "حَالُكِ",
        "uz": "ahvoling (ayol)"
      }
    ],
    "hint": "Ayolga qaratilganda «ـِكِ» ishlatiladi."
  },
  {
    "id": 11,
    "uzbek": "Yaxshi, Allohga shukr.",
    "arabic": "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ",
    "accepted": [
      "بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ",
      "بخير والحمد لله",
      "بخير، والحمد لله"
    ],
    "translit": "Bi-khayrin wa l-hamdu lillah",
    "note": "Hol-ahvol so‘ralganda beriladigan javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "بِخَيْرٍ",
        "uz": "yaxshi"
      },
      {
        "ar": "الْحَمْدُ لِلَّهِ",
        "uz": "Allohga shukr"
      }
    ],
    "hint": "«بِخَيْرٍ» va «وَالْحَمْدُ لِلَّهِ» ni birlashtiring."
  },
  {
    "id": 12,
    "uzbek": "Va siz-chi? (erkakka)",
    "arabic": "وَأَنْتَ؟",
    "accepted": [
      "وَأَنْتَ؟",
      "وأنت؟",
      "وانت"
    ],
    "translit": "Wa anta?",
    "note": "Savolni erkak suhbatdoshga qaytarish.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "وَ",
        "uz": "va"
      },
      {
        "ar": "أَنْتَ",
        "uz": "sen (erkak)"
      }
    ],
    "hint": "«وَ» + «أَنْتَ»."
  },
  {
    "id": 13,
    "uzbek": "Va siz-chi? (ayolga)",
    "arabic": "وَأَنْتِ؟",
    "accepted": [
      "وَأَنْتِ؟",
      "وأنتِ؟",
      "وانت"
    ],
    "translit": "Wa anti?",
    "note": "Savolni ayol suhbatdoshga qaytarish.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "وَ",
        "uz": "va"
      },
      {
        "ar": "أَنْتِ",
        "uz": "sen (ayol)"
      }
    ],
    "hint": "«وَ» + «أَنْتِ»."
  },
  {
    "id": 14,
    "uzbek": "Men yaxshiman, Allohga shukr.",
    "arabic": "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ",
    "accepted": [
      "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ",
      "أنا بخير والحمد لله"
    ],
    "translit": "Ana bi-khayrin wa l-hamdu lillah",
    "note": "«أَنَا» olmoshi bilan to‘liq javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "بِخَيْرٍ",
        "uz": "yaxshi"
      }
    ],
    "hint": "«أَنَا بِخَيْرٍ» + «وَالْحَمْدُ لِلَّهِ»."
  },
  {
    "id": 15,
    "uzbek": "Salomat bo‘ling / Xayr.",
    "arabic": "مَعَ السَّلَامَةِ",
    "accepted": [
      "مَعَ السَّلَامَةِ",
      "مع السلامة"
    ],
    "translit": "Ma‘a s-salamah",
    "note": "Xayrlashish iborasi.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "مَعَ",
        "uz": "bilan"
      },
      {
        "ar": "السَّلَامَةِ",
        "uz": "salomatlik"
      }
    ],
    "hint": "«مَعَ السَّلَامَةِ» deb yozing."
  },
  {
    "id": 16,
    "uzbek": "Uchrashguncha / Ko‘rishguncha.",
    "arabic": "إِلَى اللِّقَاءِ",
    "accepted": [
      "إِلَى اللِّقَاءِ",
      "إلى اللقاء",
      "الى اللقاء"
    ],
    "translit": "Ila l-liqa’",
    "note": "Xayrlashishda ishlatiladi.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "إِلَى",
        "uz": "gacha"
      },
      {
        "ar": "اللِّقَاءِ",
        "uz": "uchrashuv"
      }
    ],
    "hint": "«إِلَى اللِّقَاءِ» birikmasini yozing."
  },
  {
    "id": 17,
    "uzbek": "Siz bilan uchrashganimdan xursandman (erkakka).",
    "arabic": "سَعِيدٌ بِلِقَائِكَ",
    "accepted": [
      "سَعِيدٌ بِلِقَائِكَ",
      "سعيد بلقائك"
    ],
    "translit": "Sa‘idun bi-liqa’ika",
    "note": "Erkak kishi erkakka aytadigan ibora.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "سَعِيدٌ",
        "uz": "xursand"
      },
      {
        "ar": "بِلِقَائِكَ",
        "uz": "sen bilan uchrashganimdan"
      }
    ],
    "hint": "«سَعِيدٌ بِلِقَائِكَ»."
  },
  {
    "id": 18,
    "uzbek": "Siz bilan uchrashganimdan xursandman (ayolga, ayol kishi aytadi).",
    "arabic": "سَعِيدَةٌ بِلِقَائِكِ",
    "accepted": [
      "سَعِيدَةٌ بِلِقَائِكِ",
      "سعيدة بلقائك"
    ],
    "translit": "Sa‘idatun bi-liqa’iki",
    "note": "Ikkala so‘z ham muannas shaklida.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "سَعِيدَةٌ",
        "uz": "xursand (ayol)"
      },
      {
        "ar": "بِلِقَائِكِ",
        "uz": "sen bilan uchrashganimdan (ayol)"
      }
    ],
    "hint": "«سَعِيدَةٌ» va «بِلِقَائِكِ»."
  },
  {
    "id": 19,
    "uzbek": "Va men ham.",
    "arabic": "وَأَنَا أَيْضًا",
    "accepted": [
      "وَأَنَا أَيْضًا",
      "وأنا أيضا"
    ],
    "translit": "Wa ana aydan",
    "note": "«سَعِيدٌ بِلِقَائِكَ» ga javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "وَأَنَا",
        "uz": "va men"
      },
      {
        "ar": "أَيْضًا",
        "uz": "ham"
      }
    ],
    "hint": "«وَأَنَا أَيْضًا» deb yozing."
  },
  {
    "id": 20,
    "uzbek": "Allohning omonligida bo‘ling.",
    "arabic": "فِي أَمَانِ اللَّهِ",
    "accepted": [
      "فِي أَمَانِ اللَّهِ",
      "في أمان الله",
      "في امان الله"
    ],
    "translit": "Fi amani llah",
    "note": "15-betdagi xayrlashuv javobi.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "فِي",
        "uz": "-da"
      },
      {
        "ar": "أَمَانِ اللَّهِ",
        "uz": "Allohning omonligi"
      }
    ],
    "hint": "«فِي أَمَانِ اللَّهِ»."
  },
  {
    "id": 21,
    "uzbek": "Xush kelibsiz (erkakka javob).",
    "arabic": "أَهْلًا بِكَ",
    "accepted": [
      "أَهْلًا بِكَ",
      "أهلا بك",
      "اهلا بك"
    ],
    "translit": "Ahlan bika",
    "note": "«أَهْلًا وَسَهْلًا» ga erkakka javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "أَهْلًا بِكَ",
        "uz": "xush ko‘rdik (erkak)"
      }
    ],
    "hint": "«أَهْلًا بِكَ»."
  },
  {
    "id": 22,
    "uzbek": "Xush kelibsiz (ayolga javob).",
    "arabic": "أَهْلًا بِكِ",
    "accepted": [
      "أَهْلًا بِكِ",
      "أهلا بك",
      "اهلا بكِ"
    ],
    "translit": "Ahlan biki",
    "note": "«أَهْلًا وَسَهْلًا» ga ayolga javob.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "أَهْلًا بِكِ",
        "uz": "xush ko‘rdik (ayol)"
      }
    ],
    "hint": "«أَهْلًا بِكِ»."
  },
  {
    "id": 23,
    "uzbek": "Siz bilan tanishganimdan xursandman (erkakka).",
    "arabic": "تَشَرَّفْتُ بِكَ",
    "accepted": [
      "تَشَرَّفْتُ بِكَ",
      "تشرفت بك"
    ],
    "translit": "Tasharraftu bika",
    "note": "12-betdagi tanishuv iborasi.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "تَشَرَّفْتُ",
        "uz": "sharaflandi/xursand bo‘ldim"
      },
      {
        "ar": "بِكَ",
        "uz": "sen bilan (erkak)"
      }
    ],
    "hint": "«تَشَرَّفْتُ بِكَ»."
  },
  {
    "id": 24,
    "uzbek": "Siz bilan tanishganimdan xursandman (ayolga).",
    "arabic": "تَشَرَّفْتُ بِكِ",
    "accepted": [
      "تَشَرَّفْتُ بِكِ",
      "تشرفت بك",
      "تشرفت بكِ"
    ],
    "translit": "Tasharraftu biki",
    "note": "Ayolga qaratilgan shakl.",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "تَشَرَّفْتُ",
        "uz": "xursand bo‘ldim"
      },
      {
        "ar": "بِكِ",
        "uz": "sen bilan (ayol)"
      }
    ],
    "hint": "«تَشَرَّفْتُ بِكِ»."
  },
  {
    "id": 25,
    "uzbek": "Assalomu alaykum, ey Mahmud.",
    "arabic": "السَّلَامُ عَلَيْكُمْ يَا مَحْمُودُ",
    "accepted": [
      "السَّلَامُ عَلَيْكُمْ يَا مَحْمُودُ",
      "السلام عليكم يا محمود"
    ],
    "translit": "As-salamu ‘alaykum ya Mahmud",
    "note": "Salomlashuv + murojaat «يَا مَحْمُودُ».",
    "category": "salom",
    "categoryLabel": "Salomlashish",
    "vocab": [
      {
        "ar": "السَّلَامُ عَلَيْكُمْ",
        "uz": "assalomu alaykum"
      },
      {
        "ar": "يَا مَحْمُودُ",
        "uz": "ey Mahmud"
      }
    ],
    "hint": "«السَّلَامُ عَلَيْكُمْ يَا مَحْمُودُ»."
  },
  {
    "id": 26,
    "uzbek": "Ismingiz nima? (erkakka)",
    "arabic": "مَا اسْمُكَ؟",
    "accepted": [
      "مَا اسْمُكَ؟",
      "ما اسمك؟",
      "ما اسمك"
    ],
    "translit": "Ma ismuka?",
    "note": "Erkak kishidan ismini so‘rash.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "اسْمُكَ",
        "uz": "isming (erkak)"
      }
    ],
    "hint": "«مَا اسْمُكَ؟»."
  },
  {
    "id": 27,
    "uzbek": "Ismingiz nima? (ayolga)",
    "arabic": "مَا اسْمُكِ؟",
    "accepted": [
      "مَا اسْمُكِ؟",
      "ما اسمك؟",
      "ما اسمكِ"
    ],
    "translit": "Ma ismuki?",
    "note": "Ayol kishidan ismini so‘rash.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "اسْمُكِ",
        "uz": "isming (ayol)"
      }
    ],
    "hint": "«مَا اسْمُكِ؟»."
  },
  {
    "id": 28,
    "uzbek": "Mening ismim Zayid.",
    "arabic": "اسْمِي زَايِدٌ",
    "accepted": [
      "اسْمِي زَايِدٌ",
      "اسمي زايد",
      "إسمي زايد"
    ],
    "translit": "Ismi Zayidun",
    "note": "10-betdagi dialogdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "اسْمِي",
        "uz": "mening ismim"
      },
      {
        "ar": "زَايِدٌ",
        "uz": "Zayid"
      }
    ],
    "hint": "«اسْمِي» + ism."
  },
  {
    "id": 29,
    "uzbek": "Mening ismim Mahmud.",
    "arabic": "اسْمِي مَحْمُودٌ",
    "accepted": [
      "اسْمِي مَحْمُودٌ",
      "اسمي محمود"
    ],
    "translit": "Ismi Mahmudun",
    "note": "10-betdagi dialogdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "اسْمِي",
        "uz": "mening ismim"
      },
      {
        "ar": "مَحْمُودٌ",
        "uz": "Mahmud"
      }
    ],
    "hint": "«اسْمِي مَحْمُودٌ»."
  },
  {
    "id": 30,
    "uzbek": "Mening ismim Nur.",
    "arabic": "اسْمِي نُورُ",
    "accepted": [
      "اسْمِي نُورُ",
      "اسمي نور"
    ],
    "translit": "Ismi Nuru",
    "note": "13-betdagi dialogdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "اسْمِي",
        "uz": "mening ismim"
      },
      {
        "ar": "نُورُ",
        "uz": "Nur"
      }
    ],
    "hint": "«اسْمِي نُورُ»."
  },
  {
    "id": 31,
    "uzbek": "Mening ismim Oysha.",
    "arabic": "اسْمِي عَائِشَةُ",
    "accepted": [
      "اسْمِي عَائِشَةُ",
      "اسمي عائشة"
    ],
    "translit": "Ismi ‘A’ishatu",
    "note": "13-betdagi dialogdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "اسْمِي",
        "uz": "mening ismim"
      },
      {
        "ar": "عَائِشَةُ",
        "uz": "Oysha"
      }
    ],
    "hint": "«اسْمِي عَائِشَةُ»."
  },
  {
    "id": 32,
    "uzbek": "Qayerdansiz? (erkakka)",
    "arabic": "مِنْ أَيْنَ أَنْتَ؟",
    "accepted": [
      "مِنْ أَيْنَ أَنْتَ؟",
      "من أين أنت؟",
      "من اين انت"
    ],
    "translit": "Min ayna anta?",
    "note": "Qayerdan kelganini so‘rash.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مِنْ أَيْنَ",
        "uz": "qayerdan"
      },
      {
        "ar": "أَنْتَ",
        "uz": "sen (erkak)"
      }
    ],
    "hint": "«مِنْ أَيْنَ أَنْتَ؟»."
  },
  {
    "id": 33,
    "uzbek": "Qayerdansiz? (ayolga)",
    "arabic": "مِنْ أَيْنَ أَنْتِ؟",
    "accepted": [
      "مِنْ أَيْنَ أَنْتِ؟",
      "من أين أنتِ؟",
      "من اين انت"
    ],
    "translit": "Min ayna anti?",
    "note": "Ayol kishidan qayerdanligini so‘rash.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مِنْ أَيْنَ",
        "uz": "qayerdan"
      },
      {
        "ar": "أَنْتِ",
        "uz": "sen (ayol)"
      }
    ],
    "hint": "«مِنْ أَيْنَ أَنْتِ؟»."
  },
  {
    "id": 34,
    "uzbek": "Men Iordaniyadanman.",
    "arabic": "أَنَا مِنَ الْأُرْدُنِّ",
    "accepted": [
      "أَنَا مِنَ الْأُرْدُنِّ",
      "أنا من الأردن",
      "انا من الاردن"
    ],
    "translit": "Ana mina l-Urdunni",
    "note": "10-betdagi ibora.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "الْأُرْدُنُّ",
        "uz": "Iordaniya"
      }
    ],
    "hint": "«أَنَا مِنَ الْأُرْدُنِّ»."
  },
  {
    "id": 35,
    "uzbek": "Men Amman shahridanman.",
    "arabic": "أَنَا مِنْ مَدِينَةِ عَمَّانَ",
    "accepted": [
      "أَنَا مِنْ مَدِينَةِ عَمَّانَ",
      "أنا من مدينة عمان"
    ],
    "translit": "Ana min madinati ‘Ammana",
    "note": "Shahar bilan ifodalash.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مِنْ",
        "uz": "-dan"
      },
      {
        "ar": "مَدِينَةِ عَمَّانَ",
        "uz": "Amman shahri"
      }
    ],
    "hint": "«أَنَا مِنْ مَدِينَةِ عَمَّانَ»."
  },
  {
    "id": 36,
    "uzbek": "Men Amirliklardanman, Dubay shahridan.",
    "arabic": "أَنَا مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَي",
    "accepted": [
      "أَنَا مِنَ الْإِمَارَاتِ، مِنْ مَدِينَةِ دُبَي",
      "أنا من الإمارات من مدينة دبي"
    ],
    "translit": "Ana mina l-Imarati min madinati Dubay",
    "note": "10-betdagi Zayidning gapi.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "الْإِمَارَاتُ",
        "uz": "Amirliklar"
      },
      {
        "ar": "دُبَي",
        "uz": "Dubay"
      }
    ],
    "hint": "«الْإِمَارَاتِ» va «دُبَي»."
  },
  {
    "id": 37,
    "uzbek": "U Misrdan (erkak).",
    "arabic": "هُوَ مِنْ مِصْرَ",
    "accepted": [
      "هُوَ مِنْ مِصْرَ",
      "هو من مصر"
    ],
    "translit": "Huwa min Misra",
    "note": "Yosir haqidagi gap.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (erkak)"
      },
      {
        "ar": "مِصْرُ",
        "uz": "Misr"
      }
    ],
    "hint": "«هُوَ مِنْ مِصْرَ»."
  },
  {
    "id": 38,
    "uzbek": "Men Suriyadanman, Damashq shahridan.",
    "arabic": "أَنَا مِنْ سُورِيَا، مِنْ دِمَشْقَ",
    "accepted": [
      "أَنَا مِنْ سُورِيَا، مِنْ دِمَشْقَ",
      "أنا من سوريا من دمشق"
    ],
    "translit": "Ana min Suriya min Dimashqa",
    "note": "13-betdagi Nurning gapi.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "سُورِيَا",
        "uz": "Suriya"
      },
      {
        "ar": "دِمَشْقُ",
        "uz": "Damashq"
      }
    ],
    "hint": "«سُورِيَا» va «دِمَشْقَ»."
  },
  {
    "id": 39,
    "uzbek": "Men Misrdanman, Qohira shahridan.",
    "arabic": "أَنَا مِنْ مِصْرَ، مِنَ الْقَاهِرَةِ",
    "accepted": [
      "أَنَا مِنْ مِصْرَ، مِنَ الْقَاهِرَةِ",
      "أنا من مصر من القاهرة"
    ],
    "translit": "Ana min Misra mina l-Qahirah",
    "note": "13-betdagi Oyshaning gapi.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مِصْرُ",
        "uz": "Misr"
      },
      {
        "ar": "الْقَاهِرَةُ",
        "uz": "Qohira"
      }
    ],
    "hint": "«مِصْرَ» va «الْقَاهِرَةِ»."
  },
  {
    "id": 40,
    "uzbek": "Men Ar-Riyod shahridanman.",
    "arabic": "أَنَا مِنْ مَدِينَةِ الرِّيَاضِ",
    "accepted": [
      "أَنَا مِنْ مَدِينَةِ الرِّيَاضِ",
      "أنا من مدينة الرياض"
    ],
    "translit": "Ana min madinati r-Riyad",
    "note": "12-betdagi tinglash matnidan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "مَدِينَةٌ",
        "uz": "shahar"
      },
      {
        "ar": "الرِّيَاضُ",
        "uz": "Ar-Riyod"
      }
    ],
    "hint": "«أَنَا مِنْ مَدِينَةِ الرِّيَاضِ»."
  },
  {
    "id": 41,
    "uzbek": "Men saudiyalikman (ayol).",
    "arabic": "أَنَا سَعُودِيَّةٌ",
    "accepted": [
      "أَنَا سَعُودِيَّةٌ",
      "أنا سعودية"
    ],
    "translit": "Ana Sa‘udiyyatun",
    "note": "Nisbat olmoshi muannas shaklda.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "سَعُودِيَّةٌ",
        "uz": "saudiyalik (ayol)"
      }
    ],
    "hint": "«سَعُودِيَّةٌ» oxirida «ةٌ» bo‘lsin."
  },
  {
    "id": 42,
    "uzbek": "Men suriyalikman (erkak).",
    "arabic": "أَنَا سُورِيٌّ",
    "accepted": [
      "أَنَا سُورِيٌّ",
      "أنا سوري"
    ],
    "translit": "Ana Suriyyun",
    "note": "12-betdagi matndan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "سُورِيٌّ",
        "uz": "suriyalik (erkak)"
      }
    ],
    "hint": "«أَنَا سُورِيٌّ»."
  },
  {
    "id": 43,
    "uzbek": "Men misrlikman (erkak).",
    "arabic": "أَنَا مِصْرِيٌّ",
    "accepted": [
      "أَنَا مِصْرِيٌّ",
      "أنا مصري"
    ],
    "translit": "Ana Misriyyun",
    "note": "12-betdagi matndan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "مِصْرِيٌّ",
        "uz": "misrlik (erkak)"
      }
    ],
    "hint": "«أَنَا مِصْرِيٌّ»."
  },
  {
    "id": 44,
    "uzbek": "U Quddusdan (erkak).",
    "arabic": "هُوَ مِنَ الْقُدْسِ",
    "accepted": [
      "هُوَ مِنَ الْقُدْسِ",
      "هو من القدس"
    ],
    "translit": "Huwa mina l-Qudsi",
    "note": "20-betdagi mashqdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (erkak)"
      },
      {
        "ar": "الْقُدْسُ",
        "uz": "Quddus"
      }
    ],
    "hint": "«هُوَ مِنَ الْقُدْسِ»."
  },
  {
    "id": 45,
    "uzbek": "U Makkadan (ayol).",
    "arabic": "هِيَ مِنْ مَكَّةَ",
    "accepted": [
      "هِيَ مِنْ مَكَّةَ",
      "هي من مكة"
    ],
    "translit": "Hiya min Makkata",
    "note": "20-betdagi mashqdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "مَكَّةُ",
        "uz": "Makka"
      }
    ],
    "hint": "«هِيَ مِنْ مَكَّةَ»."
  },
  {
    "id": 46,
    "uzbek": "Men O‘zbekistondanman.",
    "arabic": "أَنَا مِنْ أُوزْبَاكِسْتَانَ",
    "accepted": [
      "أَنَا مِنْ أُوزْبَاكِسْتَانَ",
      "أنا من أوزباكستان",
      "أنا من أوزبكستان"
    ],
    "translit": "Ana min Uzbakistana",
    "note": "20-betdagi mashq asosida.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "مِنْ",
        "uz": "-dan"
      }
    ],
    "hint": "«أَنَا مِنْ أُوزْبَاكِسْتَانَ»."
  },
  {
    "id": 47,
    "uzbek": "Zayid shaharda yashaydi.",
    "arabic": "يَسْكُنُ زَايِدٌ فِي الْمَدِينَةِ",
    "accepted": [
      "يَسْكُنُ زَايِدٌ فِي الْمَدِينَةِ",
      "يسكن زايد في المدينة"
    ],
    "translit": "Yaskunu Zayidun fi l-madinah",
    "note": "11-betdagi «يَسْكُنُ زَايِدٌ فِي مَدِينَةِ...» gapiga tayangan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "يَسْكُنُ",
        "uz": "yashaydi"
      },
      {
        "ar": "الْمَدِينَةُ",
        "uz": "shahar"
      }
    ],
    "hint": "«يَسْكُنُ زَايِدٌ فِي...»."
  },
  {
    "id": 48,
    "uzbek": "Zayid Mahmud bilan gaplashdi.",
    "arabic": "تَحَدَّثَ زَايِدٌ مَعَ مَحْمُودٍ",
    "accepted": [
      "تَحَدَّثَ زَايِدٌ مَعَ مَحْمُودٍ",
      "تحدث زايد مع محمود"
    ],
    "translit": "Tahaddatha Zayidun ma‘a Mahmudin",
    "note": "11-betdagi 1-savolga asoslangan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "تَحَدَّثَ",
        "uz": "gaplashdi/suhbatlashdi"
      },
      {
        "ar": "مَعَ",
        "uz": "bilan"
      }
    ],
    "hint": "«تَحَدَّثَ زَايِدٌ مَعَ مَحْمُودٍ»."
  },
  {
    "id": 49,
    "uzbek": "Bu mening do‘stim Yosir.",
    "arabic": "هَذَا صَدِيقِي يَاسِرٌ",
    "accepted": [
      "هَذَا صَدِيقِي يَاسِرٌ",
      "هذا صديقي ياسر"
    ],
    "translit": "Hadha sadiqi Yasirun",
    "note": "10-betdagi tanishtiruv gapi.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "صَدِيقِي",
        "uz": "mening do‘stim"
      }
    ],
    "hint": "«هَذَا صَدِيقِي يَاسِرٌ»."
  },
  {
    "id": 50,
    "uzbek": "Xalqlar va qabilalar tanishish uchun.",
    "arabic": "شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا",
    "accepted": [
      "شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا",
      "شعوبا وقبائل لتعارفوا"
    ],
    "translit": "Shu‘uban wa qaba’ila li-ta‘arafu",
    "note": "21-betdagi oyatdan.",
    "category": "tanishuv",
    "categoryLabel": "Ism va Davlat",
    "vocab": [
      {
        "ar": "شُعُوبًا",
        "uz": "xalqlar"
      },
      {
        "ar": "لِتَعَارَفُوا",
        "uz": "tanishishingiz uchun"
      }
    ],
    "hint": "«شُعُوبًا وَقَبَائِلَ لِتَعَارَفُوا»."
  },
  {
    "id": 51,
    "uzbek": "Nima ish qilasiz? (erkakka)",
    "arabic": "مَاذَا تَعْمَلُ؟",
    "accepted": [
      "مَاذَا تَعْمَلُ؟",
      "ماذا تعمل؟",
      "ماذا تعمل"
    ],
    "translit": "Madha ta‘malu?",
    "note": "20-betdagi so‘roq kalipi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "مَاذَا",
        "uz": "nima"
      },
      {
        "ar": "تَعْمَلُ",
        "uz": "ishlaysiz/qilasiz"
      }
    ],
    "hint": "«مَاذَا تَعْمَلُ؟»."
  },
  {
    "id": 52,
    "uzbek": "Kasbingiz nima? (ayolga)",
    "arabic": "مَا عَمَلُكِ؟",
    "accepted": [
      "مَا عَمَلُكِ؟",
      "ما عملك؟",
      "ما عملكِ"
    ],
    "translit": "Ma ‘amaluki?",
    "note": "13-betdagi savol.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "عَمَلُكِ",
        "uz": "ishing/kasbing (ayol)"
      }
    ],
    "hint": "«مَا عَمَلُكِ؟»."
  },
  {
    "id": 53,
    "uzbek": "Men maktabda o‘qituvchi bo‘lib ishlayman (ayol).",
    "arabic": "أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ",
    "accepted": [
      "أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ",
      "أعمل معلمة في المدرسة"
    ],
    "translit": "A‘malu mu‘allimatan fi l-madrasah",
    "note": "13-betdagi Oyshaning javobi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَعْمَلُ",
        "uz": "men ishlayman"
      },
      {
        "ar": "مُعَلِّمَةً",
        "uz": "o‘qituvchi (ayol)"
      }
    ],
    "hint": "«أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ»."
  },
  {
    "id": 54,
    "uzbek": "Men universitetda o‘qituvchi bo‘lib ishlayman (erkak).",
    "arabic": "أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ",
    "accepted": [
      "أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ",
      "أعمل معلما في الجامعة"
    ],
    "translit": "A‘malu mu‘alliman fi l-jami‘ah",
    "note": "21-betdagi tartiblash mashqi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَعْمَلُ",
        "uz": "men ishlayman"
      },
      {
        "ar": "مُعَلِّمًا",
        "uz": "o‘qituvchi (erkak)"
      }
    ],
    "hint": "«أَعْمَلُ مُعَلِّمًا فِي الْجَامِعَةِ»."
  },
  {
    "id": 55,
    "uzbek": "Men universitetda ishlayman.",
    "arabic": "أَعْمَلُ فِي الْجَامِعَةِ",
    "accepted": [
      "أَعْمَلُ فِي الْجَامِعَةِ",
      "أعمل في الجامعة"
    ],
    "translit": "A‘malu fi l-jami‘ah",
    "note": "20-betdagi javob namunasi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَعْمَلُ",
        "uz": "men ishlayman"
      },
      {
        "ar": "الْجَامِعَةُ",
        "uz": "universitet"
      }
    ],
    "hint": "«أَعْمَلُ فِي الْجَامِعَةِ»."
  },
  {
    "id": 56,
    "uzbek": "Men o‘qituvchi bo‘lib ishlayman (erkak).",
    "arabic": "أَعْمَلُ مُعَلِّمًا",
    "accepted": [
      "أَعْمَلُ مُعَلِّمًا",
      "أعمل معلما"
    ],
    "translit": "A‘malu mu‘alliman",
    "note": "20-betdagi javob.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَعْمَلُ",
        "uz": "men ishlayman"
      },
      {
        "ar": "مُعَلِّمًا",
        "uz": "o‘qituvchi"
      }
    ],
    "hint": "«أَعْمَلُ مُعَلِّمًا»."
  },
  {
    "id": 57,
    "uzbek": "Men shifoxonada shifokor bo‘lib ishlayman (ayol).",
    "arabic": "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى",
    "accepted": [
      "أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى",
      "أعمل طبيبة في المستشفى"
    ],
    "translit": "A‘malu tabibatan fi l-mustashfa",
    "note": "12-betdagi tinglash matnidan.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "طَبِيبَةً",
        "uz": "shifokor (ayol)"
      },
      {
        "ar": "الْمُسْتَشْفَى",
        "uz": "shifoxona"
      }
    ],
    "hint": "«أَعْمَلُ طَبِيبَةً فِي الْمُسْتَشْفَى»."
  },
  {
    "id": 58,
    "uzbek": "Men universitetda talaba qizman.",
    "arabic": "أَنَا طَالِبَةٌ فِي الْجَامِعَةِ",
    "accepted": [
      "أَنَا طَالِبَةٌ فِي الْجَامِعَةِ",
      "أنا طالبة في الجامعة"
    ],
    "translit": "Ana talibatun fi l-jami‘ah",
    "note": "13-betdagi Nurning gapi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      }
    ],
    "hint": "«أَنَا طَالِبَةٌ فِي الْجَامِعَةِ»."
  },
  {
    "id": 59,
    "uzbek": "Uchinchi yilda / kursda.",
    "arabic": "فِي السَّنَةِ الثَّالِثَةِ",
    "accepted": [
      "فِي السَّنَةِ الثَّالِثَةِ",
      "في السنة الثالثة"
    ],
    "translit": "Fi s-sanati th-thalithah",
    "note": "13-betdagi ibora.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "السَّنَةُ",
        "uz": "yil/kurs"
      },
      {
        "ar": "الثَّالِثَةُ",
        "uz": "uchinchi"
      }
    ],
    "hint": "«فِي السَّنَةِ الثَّالِثَةِ»."
  },
  {
    "id": 60,
    "uzbek": "Mening yoshim o‘ttizda.",
    "arabic": "عُمْرِي ثَلَاثُونَ عَامًا",
    "accepted": [
      "عُمْرِي ثَلَاثُونَ عَامًا",
      "عمري ثلاثون عاما"
    ],
    "translit": "‘Umri thalathuna ‘aman",
    "note": "12- va 14-betlardagi yosh ifodasi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "عُمْرِي",
        "uz": "mening yoshim"
      },
      {
        "ar": "ثَلَاثُونَ عَامًا",
        "uz": "o‘ttiz yil"
      }
    ],
    "hint": "«عُمْرِي ثَلَاثُونَ عَامًا»."
  },
  {
    "id": 61,
    "uzbek": "Mening yoshim yigirmada.",
    "arabic": "عُمْرِي عِشْرُونَ عَامًا",
    "accepted": [
      "عُمْرِي عِشْرُونَ عَامًا",
      "عمري عشرون عاما"
    ],
    "translit": "‘Umri ‘ishruna ‘aman",
    "note": "21-betdagi gapdan.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "عُمْرِي",
        "uz": "mening yoshim"
      },
      {
        "ar": "عِشْرُونَ عَامًا",
        "uz": "yigirma yil"
      }
    ],
    "hint": "«عُمْرِي عِشْرُونَ عَامًا»."
  },
  {
    "id": 62,
    "uzbek": "Uning yoshi qirqda (erkak).",
    "arabic": "عُمْرُهُ أَرْبَعُونَ عَامًا",
    "accepted": [
      "عُمْرُهُ أَرْبَعُونَ عَامًا",
      "عمره أربعون عاما",
      "عمره اربعون عاما"
    ],
    "translit": "‘Umruhu arba‘una ‘aman",
    "note": "14-betdagi Ahmad Sobir kartochkasidan.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "عُمْرُهُ",
        "uz": "uning yoshi (erkak)"
      },
      {
        "ar": "أَرْبَعُونَ عَامًا",
        "uz": "qirq yil"
      }
    ],
    "hint": "«عُمْرُهُ أَرْبَعُونَ عَامًا»."
  },
  {
    "id": 63,
    "uzbek": "Uning yoshi o‘ttiz beshda (ayol).",
    "arabic": "عُمْرُهَا خَمْسَةٌ وَثَلَاثُونَ عَامًا",
    "accepted": [
      "عُمْرُهَا خَمْسَةٌ وَثَلَاثُونَ عَامًا",
      "عمرها خمسة وثلاثون عاما"
    ],
    "translit": "‘Umruha khamsatun wa thalathuna ‘aman",
    "note": "14-betdagi Fotima kartochkasidan.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "عُمْرُهَا",
        "uz": "uning yoshi (ayol)"
      },
      {
        "ar": "خَمْسَةٌ وَثَلَاثُونَ",
        "uz": "o‘ttiz besh"
      }
    ],
    "hint": "«عُمْرُهَا خَمْسَةٌ وَثَلَاثُونَ عَامًا»."
  },
  {
    "id": 64,
    "uzbek": "Uning yoshi o‘ttiz sakkizda (ayol).",
    "arabic": "عُمْرُهَا ثَمَانِيَةٌ وَثَلَاثُونَ عَامًا",
    "accepted": [
      "عُمْرُهَا ثَمَانِيَةٌ وَثَلَاثُونَ عَامًا",
      "عمرها ثمانية وثلاثون عاما"
    ],
    "translit": "‘Umruha thamaniyatun wa thalathuna ‘aman",
    "note": "14-betdagi Roviya kartochkasidan.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "عُمْرُهَا",
        "uz": "uning yoshi (ayol)"
      },
      {
        "ar": "ثَمَانِيَةٌ وَثَلَاثُونَ",
        "uz": "o‘ttiz sakkiz"
      }
    ],
    "hint": "«عُمْرُهَا ثَمَانِيَةٌ وَثَلَاثُونَ عَامًا»."
  },
  {
    "id": 65,
    "uzbek": "U o‘qituvchi bo‘lib ishlaydi (erkak).",
    "arabic": "هُوَ يَعْمَلُ مُعَلِّمًا",
    "accepted": [
      "هُوَ يَعْمَلُ مُعَلِّمًا",
      "هو يعمل معلما"
    ],
    "translit": "Huwa ya‘malu mu‘alliman",
    "note": "14-betdagi kartochka javobi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (erkak)"
      },
      {
        "ar": "يَعْمَلُ",
        "uz": "ishlaydi"
      }
    ],
    "hint": "«هُوَ يَعْمَلُ مُعَلِّمًا»."
  },
  {
    "id": 66,
    "uzbek": "U shifokor bo‘lib ishlaydi (erkak).",
    "arabic": "هُوَ يَعْمَلُ طَبِيبًا",
    "accepted": [
      "هُوَ يَعْمَلُ طَبِيبًا",
      "هو يعمل طبيبا"
    ],
    "translit": "Huwa ya‘malu tabiban",
    "note": "14-betdagi kartochka javobi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u"
      },
      {
        "ar": "طَبِيبًا",
        "uz": "shifokor"
      }
    ],
    "hint": "«هُوَ يَعْمَلُ طَبِيبًا»."
  },
  {
    "id": 67,
    "uzbek": "U uy bekasi bo‘lib ishlaydi (ayol).",
    "arabic": "هِيَ تَعْمَلُ رَبَّةَ بَيْتٍ",
    "accepted": [
      "هِيَ تَعْمَلُ رَبَّةَ بَيْتٍ",
      "هي تعمل ربة بيت"
    ],
    "translit": "Hiya ta‘malu rabbata baytin",
    "note": "14-betdagi kartochka javobi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "تَعْمَلُ",
        "uz": "ishlaydi"
      }
    ],
    "hint": "«هِيَ تَعْمَلُ رَبَّةَ بَيْتٍ»."
  },
  {
    "id": 68,
    "uzbek": "U maktab direktori bo‘lib ishlaydi (ayol).",
    "arabic": "هِيَ تَعْمَلُ مُدِيرَةَ مَدْرَسَةٍ",
    "accepted": [
      "هِيَ تَعْمَلُ مُدِيرَةَ مَدْرَسَةٍ",
      "هي تعمل مديرة مدرسة"
    ],
    "translit": "Hiya ta‘malu mudirata madrasatin",
    "note": "14-betdagi kartochka javobi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "مُدِيرَةُ مَدْرَسَةٍ",
        "uz": "maktab direktori"
      }
    ],
    "hint": "«هِيَ تَعْمَلُ مُدِيرَةَ مَدْرَسَةٍ»."
  },
  {
    "id": 69,
    "uzbek": "Har kuni besh soat ishlayman.",
    "arabic": "أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ",
    "accepted": [
      "أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ",
      "أعمل خمس ساعات كل يوم"
    ],
    "translit": "A‘malu khamsa sa‘atin kulla yawmin",
    "note": "12-betdagi Zaynabning gapi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "خَمْسَ سَاعَاتٍ",
        "uz": "besh soat"
      },
      {
        "ar": "كُلَّ يَوْمٍ",
        "uz": "har kuni"
      }
    ],
    "hint": "«أَعْمَلُ خَمْسَ سَاعَاتٍ كُلَّ يَوْمٍ»."
  },
  {
    "id": 70,
    "uzbek": "Qayerda ishlaysiz? (erkakka)",
    "arabic": "أَيْنَ تَعْمَلُ؟",
    "accepted": [
      "أَيْنَ تَعْمَلُ؟",
      "أين تعمل؟",
      "اين تعمل"
    ],
    "translit": "Ayna ta‘malu?",
    "note": "20-betdagi savol.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَيْنَ",
        "uz": "qayerda"
      },
      {
        "ar": "تَعْمَلُ",
        "uz": "ishlaysiz"
      }
    ],
    "hint": "«أَيْنَ تَعْمَلُ؟»."
  },
  {
    "id": 71,
    "uzbek": "Arab tilini o‘qiyman.",
    "arabic": "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ",
    "accepted": [
      "أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ",
      "أدرس اللغة العربية"
    ],
    "translit": "Adrusu l-lughata l-‘arabiyyah",
    "note": "20-betdagi javob namunasi.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَدْرُسُ",
        "uz": "men o‘qiyman"
      },
      {
        "ar": "اللُّغَةُ الْعَرَبِيَّةُ",
        "uz": "arab tili"
      }
    ],
    "hint": "«أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ»."
  },
  {
    "id": 72,
    "uzbek": "Nimani o‘rganasiz?",
    "arabic": "مَاذَا تَدْرُسُ؟",
    "accepted": [
      "مَاذَا تَدْرُسُ؟",
      "ماذا تدرس؟",
      "ماذا تدرس"
    ],
    "translit": "Madha tadrusu?",
    "note": "20-betdagi mashqdan.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "مَاذَا",
        "uz": "nimani"
      },
      {
        "ar": "تَدْرُسُ",
        "uz": "o‘qiysiz/o‘rganasiz"
      }
    ],
    "hint": "«مَاذَا تَدْرُسُ؟»."
  },
  {
    "id": 73,
    "uzbek": "U shifokor (erkak).",
    "arabic": "هُوَ طَبِيبٌ",
    "accepted": [
      "هُوَ طَبِيبٌ",
      "هو طبيب"
    ],
    "translit": "Huwa tabibun",
    "note": "Oddiy ism gap (mubtado + xabar).",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u"
      },
      {
        "ar": "طَبِيبٌ",
        "uz": "shifokor"
      }
    ],
    "hint": "«هُوَ طَبِيبٌ»."
  },
  {
    "id": 74,
    "uzbek": "U o‘qituvchi (ayol).",
    "arabic": "هِيَ مُعَلِّمَةٌ",
    "accepted": [
      "هِيَ مُعَلِّمَةٌ",
      "هي معلمة"
    ],
    "translit": "Hiya mu‘allimatun",
    "note": "Muannas ism gap.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "مُعَلِّمَةٌ",
        "uz": "o‘qituvchi (ayol)"
      }
    ],
    "hint": "«هِيَ مُعَلِّمَةٌ»."
  },
  {
    "id": 75,
    "uzbek": "Men talabaman (yigit).",
    "arabic": "أَنَا طَالِبٌ",
    "accepted": [
      "أَنَا طَالِبٌ",
      "أنا طالب"
    ],
    "translit": "Ana talibun",
    "note": "18-betdagi namuna.",
    "category": "kasb",
    "categoryLabel": "Kasb va Yosh",
    "vocab": [
      {
        "ar": "أَنَا",
        "uz": "men"
      },
      {
        "ar": "طَالِبٌ",
        "uz": "talaba (yigit)"
      }
    ],
    "hint": "«أَنَا طَالِبٌ»."
  },
  {
    "id": 76,
    "uzbek": "Bu kim? (erkakka ishora)",
    "arabic": "مَنْ هَذَا؟",
    "accepted": [
      "مَنْ هَذَا؟",
      "من هذا؟",
      "من هذا"
    ],
    "translit": "Man hadha?",
    "note": "10- va 17-betlardagi savol.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "مَنْ",
        "uz": "kim"
      },
      {
        "ar": "هَذَا",
        "uz": "bu (erkak)"
      }
    ],
    "hint": "«مَنْ هَذَا؟»."
  },
  {
    "id": 77,
    "uzbek": "Bu kim? (ayolga ishora)",
    "arabic": "مَنْ هَذِهِ؟",
    "accepted": [
      "مَنْ هَذِهِ؟",
      "من هذه؟",
      "من هذه"
    ],
    "translit": "Man hadhihi?",
    "note": "17- va 18-betlardagi savol.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "مَنْ",
        "uz": "kim"
      },
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      }
    ],
    "hint": "«مَنْ هَذِهِ؟»."
  },
  {
    "id": 78,
    "uzbek": "Bu nima? (muzakkar uchun)",
    "arabic": "مَا هَذَا؟",
    "accepted": [
      "مَا هَذَا؟",
      "ما هذا؟",
      "ما هذا"
    ],
    "translit": "Ma hadha?",
    "note": "17- va 20-betlardagi savol.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "هَذَا",
        "uz": "bu"
      }
    ],
    "hint": "«مَا هَذَا؟»."
  },
  {
    "id": 79,
    "uzbek": "Bu nima? (muannas uchun)",
    "arabic": "مَا هَذِهِ؟",
    "accepted": [
      "مَا هَذِهِ؟",
      "ما هذه؟",
      "ما هذه"
    ],
    "translit": "Ma hadhihi?",
    "note": "17- va 18-betlardagi savol.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "مَا",
        "uz": "nima"
      },
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      }
    ],
    "hint": "«مَا هَذِهِ؟»."
  },
  {
    "id": 80,
    "uzbek": "Bu erkak / kishi.",
    "arabic": "هَذَا رَجُلٌ",
    "accepted": [
      "هَذَا رَجُلٌ",
      "هذا رجل"
    ],
    "translit": "Hadha rajulun",
    "note": "17-betdagi qoida namunasi.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "رَجُلٌ",
        "uz": "erkak kishi"
      }
    ],
    "hint": "«هَذَا رَجُلٌ»."
  },
  {
    "id": 81,
    "uzbek": "Bu ayol.",
    "arabic": "هَذِهِ امْرَأَةٌ",
    "accepted": [
      "هَذِهِ امْرَأَةٌ",
      "هذه امرأة",
      "هذه امراة"
    ],
    "translit": "Hadhihi imra’atun",
    "note": "17-betdagi qoida namunasi.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "امْرَأَةٌ",
        "uz": "ayol"
      }
    ],
    "hint": "«هَذِهِ امْرَأَةٌ»."
  },
  {
    "id": 82,
    "uzbek": "Bu talaba (yigit).",
    "arabic": "هَذَا طَالِبٌ",
    "accepted": [
      "هَذَا طَالِبٌ",
      "هذا طالب"
    ],
    "translit": "Hadha talibun",
    "note": "17-betdagi mashqdan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "طَالِبٌ",
        "uz": "talaba"
      }
    ],
    "hint": "«هَذَا طَالِبٌ»."
  },
  {
    "id": 83,
    "uzbek": "Bu talaba (qiz).",
    "arabic": "هَذِهِ طَالِبَةٌ",
    "accepted": [
      "هَذِهِ طَالِبَةٌ",
      "هذه طالبة"
    ],
    "translit": "Hadhihi talibatun",
    "note": "17-betdagi mashqdan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      }
    ],
    "hint": "«هَذِهِ طَالِبَةٌ»."
  },
  {
    "id": 84,
    "uzbek": "Bu o‘qituvchi (erkak).",
    "arabic": "هَذَا مُعَلِّمٌ",
    "accepted": [
      "هَذَا مُعَلِّمٌ",
      "هذا معلم"
    ],
    "translit": "Hadha mu‘allimun",
    "note": "17-betdagi mashqdan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "مُعَلِّمٌ",
        "uz": "o‘qituvchi"
      }
    ],
    "hint": "«هَذَا مُعَلِّمٌ»."
  },
  {
    "id": 85,
    "uzbek": "Bu o‘qituvchi (ayol).",
    "arabic": "هَذِهِ مُعَلِّمَةٌ",
    "accepted": [
      "هَذِهِ مُعَلِّمَةٌ",
      "هذه معلمة"
    ],
    "translit": "Hadhihi mu‘allimatun",
    "note": "17-betdagi mashqdan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "مُعَلِّمَةٌ",
        "uz": "o‘qituvchi (ayol)"
      }
    ],
    "hint": "«هَذِهِ مُعَلِّمَةٌ»."
  },
  {
    "id": 86,
    "uzbek": "Bu kitob.",
    "arabic": "هَذَا كِتَابٌ",
    "accepted": [
      "هَذَا كِتَابٌ",
      "هذا كتاب"
    ],
    "translit": "Hadha kitabun",
    "note": "17- va 20-betlardagi namuna.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "كِتَابٌ",
        "uz": "kitob"
      }
    ],
    "hint": "«هَذَا كِتَابٌ»."
  },
  {
    "id": 87,
    "uzbek": "Bu qalam / ruchka.",
    "arabic": "هَذَا قَلَمٌ",
    "accepted": [
      "هَذَا قَلَمٌ",
      "هذا قلم"
    ],
    "translit": "Hadha qalamun",
    "note": "17-betdagi namuna.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "قَلَمٌ",
        "uz": "qalam"
      }
    ],
    "hint": "«هَذَا قَلَمٌ»."
  },
  {
    "id": 88,
    "uzbek": "Bu sumka.",
    "arabic": "هَذِهِ حَقِيبَةٌ",
    "accepted": [
      "هَذِهِ حَقِيبَةٌ",
      "هذه حقيبة"
    ],
    "translit": "Hadhihi haqibatun",
    "note": "17-betdagi namuna.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "حَقِيبَةٌ",
        "uz": "sumka"
      }
    ],
    "hint": "«هَذِهِ حَقِيبَةٌ»."
  },
  {
    "id": 89,
    "uzbek": "Bu maktab.",
    "arabic": "هَذِهِ مَدْرَسَةٌ",
    "accepted": [
      "هَذِهِ مَدْرَسَةٌ",
      "هذه مدرسة"
    ],
    "translit": "Hadhihi madrasatun",
    "note": "17-betdagi namuna.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "مَدْرَسَةٌ",
        "uz": "maktab"
      }
    ],
    "hint": "«هَذِهِ مَدْرَسَةٌ»."
  },
  {
    "id": 90,
    "uzbek": "Bu doska.",
    "arabic": "هَذِهِ سَبُّورَةٌ",
    "accepted": [
      "هَذِهِ سَبُّورَةٌ",
      "هذه سبورة"
    ],
    "translit": "Hadhihi sabburatun",
    "note": "18-betdagi rasm mashqidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "سَبُّورَةٌ",
        "uz": "doska"
      }
    ],
    "hint": "«هَذِهِ سَبُّورَةٌ»."
  },
  {
    "id": 91,
    "uzbek": "Bu uy.",
    "arabic": "هَذَا بَيْتٌ",
    "accepted": [
      "هَذَا بَيْتٌ",
      "هذا بيت"
    ],
    "translit": "Hadha baytun",
    "note": "18-betdagi rasm mashqidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذَا",
        "uz": "bu"
      },
      {
        "ar": "بَيْتٌ",
        "uz": "uy"
      }
    ],
    "hint": "«هَذَا بَيْتٌ»."
  },
  {
    "id": 92,
    "uzbek": "Bu mening dugonam.",
    "arabic": "هَذِهِ صَدِيقَتِي",
    "accepted": [
      "هَذِهِ صَدِيقَتِي",
      "هذه صديقتي"
    ],
    "translit": "Hadhihi sadiqati",
    "note": "18-betdagi rasm mashqidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هَذِهِ",
        "uz": "bu (ayol)"
      },
      {
        "ar": "صَدِيقَتِي",
        "uz": "mening dugonam"
      }
    ],
    "hint": "«هَذِهِ صَدِيقَتِي»."
  },
  {
    "id": 93,
    "uzbek": "Sen talabasan (yigit).",
    "arabic": "أَنْتَ طَالِبٌ",
    "accepted": [
      "أَنْتَ طَالِبٌ",
      "أنت طالب",
      "انت طالب"
    ],
    "translit": "Anta talibun",
    "note": "18-betdagi olmosh jadvalidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "أَنْتَ",
        "uz": "sen (erkak)"
      },
      {
        "ar": "طَالِبٌ",
        "uz": "talaba"
      }
    ],
    "hint": "«أَنْتَ طَالِبٌ»."
  },
  {
    "id": 94,
    "uzbek": "Sen talabasan (qiz).",
    "arabic": "أَنْتِ طَالِبَةٌ",
    "accepted": [
      "أَنْتِ طَالِبَةٌ",
      "أنتِ طالبة",
      "أنت طالبة"
    ],
    "translit": "Anti talibatun",
    "note": "18-betdagi olmosh jadvalidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "أَنْتِ",
        "uz": "sen (ayol)"
      },
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      }
    ],
    "hint": "«أَنْتِ طَالِبَةٌ»."
  },
  {
    "id": 95,
    "uzbek": "U talaba (yigit).",
    "arabic": "هُوَ طَالِبٌ",
    "accepted": [
      "هُوَ طَالِبٌ",
      "هو طالب"
    ],
    "translit": "Huwa talibun",
    "note": "18-betdagi olmosh jadvalidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (erkak)"
      },
      {
        "ar": "طَالِبٌ",
        "uz": "talaba"
      }
    ],
    "hint": "«هُوَ طَالِبٌ»."
  },
  {
    "id": 96,
    "uzbek": "U talaba (qiz).",
    "arabic": "هِيَ طَالِبَةٌ",
    "accepted": [
      "هِيَ طَالِبَةٌ",
      "هي طالبة"
    ],
    "translit": "Hiya talibatun",
    "note": "18-betdagi olmosh jadvalidan.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "طَالِبَةٌ",
        "uz": "talaba qiz"
      }
    ],
    "hint": "«هِيَ طَالِبَةٌ»."
  },
  {
    "id": 97,
    "uzbek": "Sen faol o‘qituvchisan (erkak).",
    "arabic": "أَنْتَ مُعَلِّمٌ نَشِيطٌ",
    "accepted": [
      "أَنْتَ مُعَلِّمٌ نَشِيطٌ",
      "أنت معلم نشيط"
    ],
    "translit": "Anta mu‘allimun nashitun",
    "note": "19-betdagi mashq asosida.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "أَنْتَ",
        "uz": "sen (erkak)"
      },
      {
        "ar": "نَشِيطٌ",
        "uz": "faol"
      }
    ],
    "hint": "«أَنْتَ مُعَلِّمٌ نَشِيطٌ»."
  },
  {
    "id": 98,
    "uzbek": "U tirishqoq shifokor ayol.",
    "arabic": "هِيَ طَبِيبَةٌ مُجْتَهِدَةٌ",
    "accepted": [
      "هِيَ طَبِيبَةٌ مُجْتَهِدَةٌ",
      "هي طبيبة مجتهدة"
    ],
    "translit": "Hiya tabibatun mujtahidatun",
    "note": "19-betdagi mashq asosida.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "مُجْتَهِدَةٌ",
        "uz": "tirishqoq (ayol)"
      }
    ],
    "hint": "«هِيَ طَبِيبَةٌ مُجْتَهِدَةٌ»."
  },
  {
    "id": 99,
    "uzbek": "U mohir o‘yinchi (erkak).",
    "arabic": "هُوَ لَاعِبٌ مَاهِرٌ",
    "accepted": [
      "هُوَ لَاعِبٌ مَاهِرٌ",
      "هو لاعب ماهر"
    ],
    "translit": "Huwa la‘ibun mahirun",
    "note": "19-betdagi mashq asosida.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هُوَ",
        "uz": "u (erkak)"
      },
      {
        "ar": "مَاهِرٌ",
        "uz": "mohir"
      }
    ],
    "hint": "«هُوَ لَاعِبٌ مَاهِرٌ»."
  },
  {
    "id": 100,
    "uzbek": "U aqlli talaba qiz.",
    "arabic": "هِيَ طَالِبَةٌ ذَكِيَّةٌ",
    "accepted": [
      "هِيَ طَالِبَةٌ ذَكِيَّةٌ",
      "هي طالبة ذكية"
    ],
    "translit": "Hiya talibatun dhakiyyatun",
    "note": "19-betdagi mashq asosida.",
    "category": "ishora",
    "categoryLabel": "Ishora va Olmosh",
    "vocab": [
      {
        "ar": "هِيَ",
        "uz": "u (ayol)"
      },
      {
        "ar": "ذَكِيَّةٌ",
        "uz": "aqlli (ayol)"
      }
    ],
    "hint": "«هِيَ طَالِبَةٌ ذَكِيَّةٌ»."
  }
];
