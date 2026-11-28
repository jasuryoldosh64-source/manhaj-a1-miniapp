// Al-Manhaj al-Alamiy A1 (1-12 Vahdalar: 1200 Test + 1200 Tarjima)
const MANHAJ_A1_DB = {
  "vahda_1": {
    "title": "1-vahda: التَّحِيَّةُ وَالتَّعَارُفُ (Salomlashish va tanishish)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ طَالِبٌ ______ .",
        "options": [
          "أُوزْبَاكِسْتَانِيٌّ",
          "أُوزْبَاكِسْتَانِيَّةٌ",
          "مُدَرِّسَةٌ",
          "طَبِيبَةٌ"
        ],
        "correct": 0,
        "rule": "«طَالِبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أُوزْبَاكِسْتَانِيٌّ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ طَالِبَةٌ ______ .",
        "options": [
          "أُوزْبَاكِسْتَانِيٌّ",
          "أُوزْبَاكِسْتَانِيَّةٌ",
          "مُدَرِّسٌ",
          "طَبِيبٌ"
        ],
        "correct": 1,
        "rule": "«طَالِبَةٌ» muannas birlik bo'lgani uchun mos shakl «أُوزْبَاكِسْتَانِيَّةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«طَالِبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "o'qituvchi",
          "shifokor",
          "talaba",
          "muhandis"
        ],
        "correct": 2,
        "rule": "«طَالِبٌ» so'zining lug'aviy ma'nosi — «talaba»."
      },
      {
        "id": 4,
        "q": "______ طَالِبَةٌ أُوزْبَاكِسْتَانِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«طَالِبَةٌ أُوزْبَاكِسْتَانِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ طَالِبٌ أُوزْبَاكِسْتَانِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَالِبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ طَالِبَةٌ أُوزْبَاكِسْتَانِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«طَالِبَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ أَحْمَدُ، وَهٰذَا ______ أُوزْبَاكِسْتَانِيٌّ.",
        "options": [
          "طَالِبَةٌ",
          "مُدَرِّسٌ",
          "طَالِبٌ",
          "أُوزْبَاكِسْتَانِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أُوزْبَاكِسْتَانِيٌّ» muzakkar birlik bo'lgani uchun «طَالِبٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "أَحْمَدُ وَفَاطِمَةُ فِي ______ .",
        "options": [
          "أُوزْبَاكِسْتَانِيٌّ",
          "أُوزْبَاكِسْتَانِيَّةٌ",
          "مُدَرِّسٌ",
          "أُوزْبَاكِسْتَانُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «أُوزْبَاكِسْتَانُ» (O'zbekiston) keladi."
      },
      {
        "id": 9,
        "q": "«السَّلَامُ عَلَيْكُمْ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَعَلَيْكُمُ السَّلَامُ",
          "صَبَاحُ النُّورِ",
          "مَسَاءُ النُّورِ",
          "أَهْلًا بِكَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «السَّلَامُ عَلَيْكُمْ — وَعَلَيْكُمُ السَّلَامُ» (Assalomu alaykum — Va alaykum assalom)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَالِبٌ أُوزْبَاكِسْتَانِيَّةٌ",
          "طَالِبَةٌ أُوزْبَاكِسْتَانِيَّةٌ",
          "طَالِبَةٌ أُوزْبَاكِسْتَانِيٌّ",
          "هِيَ طَالِبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «طَالِبَةٌ» bilan muannas shakl «أُوزْبَاكِسْتَانِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ مُدَرِّسٌ ______ .",
        "options": [
          "مِصْرِيٌّ",
          "مِصْرِيَّةٌ",
          "طَبِيبَةٌ",
          "مُهَنْدِسَةٌ"
        ],
        "correct": 0,
        "rule": "«مُدَرِّسٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مِصْرِيٌّ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ مُدَرِّسَةٌ ______ .",
        "options": [
          "مِصْرِيٌّ",
          "مِصْرِيَّةٌ",
          "طَبِيبٌ",
          "مُهَنْدِسٌ"
        ],
        "correct": 1,
        "rule": "«مُدَرِّسَةٌ» muannas birlik bo'lgani uchun mos shakl «مِصْرِيَّةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«مُدَرِّسٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "shifokor",
          "muhandis",
          "o'qituvchi",
          "xodim"
        ],
        "correct": 2,
        "rule": "«مُدَرِّسٌ» so'zining lug'aviy ma'nosi — «o'qituvchi»."
      },
      {
        "id": 14,
        "q": "______ مُدَرِّسَةٌ مِصْرِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُدَرِّسَةٌ مِصْرِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ مُدَرِّسٌ مِصْرِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُدَرِّسٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ مُدَرِّسَةٌ مِصْرِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُدَرِّسَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ عُمَرُ، وَهٰذَا ______ مِصْرِيٌّ.",
        "options": [
          "مُدَرِّسَةٌ",
          "طَبِيبٌ",
          "مُدَرِّسٌ",
          "مِصْرِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مِصْرِيٌّ» muzakkar birlik bo'lgani uchun «مُدَرِّسٌ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "عُمَرُ وَخَدِيجَةُ فِي ______ .",
        "options": [
          "مِصْرِيٌّ",
          "مِصْرِيَّةٌ",
          "طَبِيبٌ",
          "مِصْرُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «مِصْرُ» (Misr) keladi."
      },
      {
        "id": 19,
        "q": "«صَبَاحُ الْخَيْرِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "صَبَاحُ النُّورِ",
          "مَسَاءُ النُّورِ",
          "أَهْلًا بِكَ",
          "بِخَيْرٍ، الْحَمْدُ لِلَّهِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «صَبَاحُ الْخَيْرِ — صَبَاحُ النُّورِ» (Xayrli tong — Xayrli tong)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُدَرِّسٌ مِصْرِيَّةٌ",
          "مُدَرِّسَةٌ مِصْرِيَّةٌ",
          "مُدَرِّسَةٌ مِصْرِيٌّ",
          "هِيَ مُدَرِّسٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُدَرِّسَةٌ» bilan muannas shakl «مِصْرِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ طَبِيبٌ ______ .",
        "options": [
          "تُرْكِيٌّ",
          "تُرْكِيَّةٌ",
          "مُهَنْدِسَةٌ",
          "مُوَظَّفَةٌ"
        ],
        "correct": 0,
        "rule": "«طَبِيبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «تُرْكِيٌّ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ طَبِيبَةٌ ______ .",
        "options": [
          "تُرْكِيٌّ",
          "تُرْكِيَّةٌ",
          "مُهَنْدِسٌ",
          "مُوَظَّفٌ"
        ],
        "correct": 1,
        "rule": "«طَبِيبَةٌ» muannas birlik bo'lgani uchun mos shakl «تُرْكِيَّةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«طَبِيبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "muhandis",
          "xodim",
          "shifokor",
          "do'st"
        ],
        "correct": 2,
        "rule": "«طَبِيبٌ» so'zining lug'aviy ma'nosi — «shifokor»."
      },
      {
        "id": 24,
        "q": "______ طَبِيبَةٌ تُرْكِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«طَبِيبَةٌ تُرْكِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ طَبِيبٌ تُرْكِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَبِيبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ طَبِيبَةٌ تُرْكِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«طَبِيبَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ يُوسُفُ، وَهٰذَا ______ تُرْكِيٌّ.",
        "options": [
          "طَبِيبَةٌ",
          "مُهَنْدِسٌ",
          "طَبِيبٌ",
          "تُرْكِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «تُرْكِيٌّ» muzakkar birlik bo'lgani uchun «طَبِيبٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "يُوسُفُ وَمَرْيَمُ فِي ______ .",
        "options": [
          "تُرْكِيٌّ",
          "تُرْكِيَّةٌ",
          "مُهَنْدِسٌ",
          "تُرْكِيَا"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «تُرْكِيَا» (Turkiya) keladi."
      },
      {
        "id": 29,
        "q": "«مَسَاءُ الْخَيْرِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مَسَاءُ النُّورِ",
          "أَهْلًا بِكَ",
          "بِخَيْرٍ، الْحَمْدُ لِلَّهِ",
          "الشَّرَفُ لِي"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «مَسَاءُ الْخَيْرِ — مَسَاءُ النُّورِ» (Xayrli kech — Xayrli kech)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَبِيبٌ تُرْكِيَّةٌ",
          "طَبِيبَةٌ تُرْكِيَّةٌ",
          "طَبِيبَةٌ تُرْكِيٌّ",
          "هِيَ طَبِيبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «طَبِيبَةٌ» bilan muannas shakl «تُرْكِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ مُهَنْدِسٌ ______ .",
        "options": [
          "سُورِيٌّ",
          "سُورِيَّةٌ",
          "مُوَظَّفَةٌ",
          "صَدِيقَةٌ"
        ],
        "correct": 0,
        "rule": "«مُهَنْدِسٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سُورِيٌّ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ مُهَنْدِسَةٌ ______ .",
        "options": [
          "سُورِيٌّ",
          "سُورِيَّةٌ",
          "مُوَظَّفٌ",
          "صَدِيقٌ"
        ],
        "correct": 1,
        "rule": "«مُهَنْدِسَةٌ» muannas birlik bo'lgani uchun mos shakl «سُورِيَّةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«مُهَنْدِسٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "xodim",
          "do'st",
          "muhandis",
          "birodar/opa-singil"
        ],
        "correct": 2,
        "rule": "«مُهَنْدِسٌ» so'zining lug'aviy ma'nosi — «muhandis»."
      },
      {
        "id": 34,
        "q": "______ مُهَنْدِسَةٌ سُورِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُهَنْدِسَةٌ سُورِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ مُهَنْدِسٌ سُورِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُهَنْدِسٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ مُهَنْدِسَةٌ سُورِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُهَنْدِسَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ خَالِدٌ، وَهٰذَا ______ سُورِيٌّ.",
        "options": [
          "مُهَنْدِسَةٌ",
          "مُوَظَّفٌ",
          "مُهَنْدِسٌ",
          "سُورِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سُورِيٌّ» muzakkar birlik bo'lgani uchun «مُهَنْدِسٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "خَالِدٌ وَعَائِشَةُ فِي ______ .",
        "options": [
          "سُورِيٌّ",
          "سُورِيَّةٌ",
          "مُوَظَّفٌ",
          "سُورِيَا"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «سُورِيَا» (Suriya) keladi."
      },
      {
        "id": 39,
        "q": "«أَهْلًا وَسَهْلًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَهْلًا بِكَ",
          "بِخَيْرٍ، الْحَمْدُ لِلَّهِ",
          "الشَّرَفُ لِي",
          "مَعَ السَّلَامَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَهْلًا وَسَهْلًا — أَهْلًا بِكَ» (Xush kelibsiz — Xush ko'rdik)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُهَنْدِسٌ سُورِيَّةٌ",
          "مُهَنْدِسَةٌ سُورِيَّةٌ",
          "مُهَنْدِسَةٌ سُورِيٌّ",
          "هِيَ مُهَنْدِسٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُهَنْدِسَةٌ» bilan muannas shakl «سُورِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ مُوَظَّفٌ ______ .",
        "options": [
          "أُرْدُنِّيٌّ",
          "أُرْدُنِّيَّةٌ",
          "صَدِيقَةٌ",
          "أُخْتٌ"
        ],
        "correct": 0,
        "rule": "«مُوَظَّفٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أُرْدُنِّيٌّ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ مُوَظَّفَةٌ ______ .",
        "options": [
          "أُرْدُنِّيٌّ",
          "أُرْدُنِّيَّةٌ",
          "صَدِيقٌ",
          "أَخٌ"
        ],
        "correct": 1,
        "rule": "«مُوَظَّفَةٌ» muannas birlik bo'lgani uchun mos shakl «أُرْدُنِّيَّةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«مُوَظَّفٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "do'st",
          "birodar/opa-singil",
          "xodim",
          "muallim"
        ],
        "correct": 2,
        "rule": "«مُوَظَّفٌ» so'zining lug'aviy ma'nosi — «xodim»."
      },
      {
        "id": 44,
        "q": "______ مُوَظَّفَةٌ أُرْدُنِّيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُوَظَّفَةٌ أُرْدُنِّيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ مُوَظَّفٌ أُرْدُنِّيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُوَظَّفٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ مُوَظَّفَةٌ أُرْدُنِّيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُوَظَّفَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ عَلِيٌّ، وَهٰذَا ______ أُرْدُنِّيٌّ.",
        "options": [
          "مُوَظَّفَةٌ",
          "صَدِيقٌ",
          "مُوَظَّفٌ",
          "أُرْدُنِّيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أُرْدُنِّيٌّ» muzakkar birlik bo'lgani uchun «مُوَظَّفٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "عَلِيٌّ وَزَيْنَبُ فِي ______ .",
        "options": [
          "أُرْدُنِّيٌّ",
          "أُرْدُنِّيَّةٌ",
          "صَدِيقٌ",
          "الْأُرْدُنُّ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْأُرْدُنُّ» (Iordaniya) keladi."
      },
      {
        "id": 49,
        "q": "«كَيْفَ حَالُكَ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "بِخَيْرٍ، الْحَمْدُ لِلَّهِ",
          "الشَّرَفُ لِي",
          "مَعَ السَّلَامَةِ",
          "عَفْوًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «كَيْفَ حَالُكَ؟ — بِخَيْرٍ، الْحَمْدُ لِلَّهِ» (Ahvolingiz qalay? — Yaxshiman, Alhamdulillah)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُوَظَّفٌ أُرْدُنِّيَّةٌ",
          "مُوَظَّفَةٌ أُرْدُنِّيَّةٌ",
          "مُوَظَّفَةٌ أُرْدُنِّيٌّ",
          "هِيَ مُوَظَّفٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُوَظَّفَةٌ» bilan muannas shakl «أُرْدُنِّيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ صَدِيقٌ ______ .",
        "options": [
          "تُونِسِيٌّ",
          "تُونِسِيَّةٌ",
          "أُخْتٌ",
          "مُعَلِّمَةٌ"
        ],
        "correct": 0,
        "rule": "«صَدِيقٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «تُونِسِيٌّ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ صَدِيقَةٌ ______ .",
        "options": [
          "تُونِسِيٌّ",
          "تُونِسِيَّةٌ",
          "أَخٌ",
          "مُعَلِّمٌ"
        ],
        "correct": 1,
        "rule": "«صَدِيقَةٌ» muannas birlik bo'lgani uchun mos shakl «تُونِسِيَّةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«صَدِيقٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "birodar/opa-singil",
          "muallim",
          "do'st",
          "savdogar"
        ],
        "correct": 2,
        "rule": "«صَدِيقٌ» so'zining lug'aviy ma'nosi — «do'st»."
      },
      {
        "id": 54,
        "q": "______ صَدِيقَةٌ تُونِسِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«صَدِيقَةٌ تُونِسِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ صَدِيقٌ تُونِسِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«صَدِيقٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ صَدِيقَةٌ تُونِسِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«صَدِيقَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ عَزِيزٌ، وَهٰذَا ______ تُونِسِيٌّ.",
        "options": [
          "صَدِيقَةٌ",
          "أَخٌ",
          "صَدِيقٌ",
          "تُونِسِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «تُونِسِيٌّ» muzakkar birlik bo'lgani uchun «صَدِيقٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "عَزِيزٌ وَلَيْلَى فِي ______ .",
        "options": [
          "تُونِسِيٌّ",
          "تُونِسِيَّةٌ",
          "أَخٌ",
          "تُونِسُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «تُونِسُ» (Tunis) keladi."
      },
      {
        "id": 59,
        "q": "«تَشَرَّفْنَا» iborasiga mos javob/davom qaysi?",
        "options": [
          "الشَّرَفُ لِي",
          "مَعَ السَّلَامَةِ",
          "عَفْوًا",
          "اِسْمِي أَحْمَدُ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «تَشَرَّفْنَا — الشَّرَفُ لِي» (Tanishganimdan xursandman — Sharaf menga tegishli)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "صَدِيقٌ تُونِسِيَّةٌ",
          "صَدِيقَةٌ تُونِسِيَّةٌ",
          "صَدِيقَةٌ تُونِسِيٌّ",
          "هِيَ صَدِيقٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «صَدِيقَةٌ» bilan muannas shakl «تُونِسِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ أَخٌ ______ .",
        "options": [
          "مَغْرِبِيٌّ",
          "مَغْرِبِيَّةٌ",
          "مُعَلِّمَةٌ",
          "تَاجِرَةٌ"
        ],
        "correct": 0,
        "rule": "«أَخٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَغْرِبِيٌّ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ أُخْتٌ ______ .",
        "options": [
          "مَغْرِبِيٌّ",
          "مَغْرِبِيَّةٌ",
          "مُعَلِّمٌ",
          "تَاجِرٌ"
        ],
        "correct": 1,
        "rule": "«أُخْتٌ» muannas birlik bo'lgani uchun mos shakl «مَغْرِبِيَّةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«أَخٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "muallim",
          "savdogar",
          "birodar/opa-singil",
          "jurnalist"
        ],
        "correct": 2,
        "rule": "«أَخٌ» so'zining lug'aviy ma'nosi — «birodar/opa-singil»."
      },
      {
        "id": 64,
        "q": "______ أُخْتٌ مَغْرِبِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُخْتٌ مَغْرِبِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ أَخٌ مَغْرِبِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَخٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ أُخْتٌ مَغْرِبِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُخْتٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ بِلَالٌ، وَهٰذَا ______ مَغْرِبِيٌّ.",
        "options": [
          "أُخْتٌ",
          "مُعَلِّمٌ",
          "أَخٌ",
          "مَغْرِبِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَغْرِبِيٌّ» muzakkar birlik bo'lgani uchun «أَخٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "بِلَالٌ وَسَلْمَى فِي ______ .",
        "options": [
          "مَغْرِبِيٌّ",
          "مَغْرِبِيَّةٌ",
          "مُعَلِّمٌ",
          "الْمَغْرِبُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَغْرِبُ» (Marokash) keladi."
      },
      {
        "id": 69,
        "q": "«إِلَى اللِّقَاءِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مَعَ السَّلَامَةِ",
          "عَفْوًا",
          "اِسْمِي أَحْمَدُ",
          "أَنَا مِنْ أُوزْبَاكِسْتَانَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «إِلَى اللِّقَاءِ — مَعَ السَّلَامَةِ» (Ko'rishguncha — Omonlikda boring)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَخٌ مَغْرِبِيَّةٌ",
          "أُخْتٌ مَغْرِبِيَّةٌ",
          "أُخْتٌ مَغْرِبِيٌّ",
          "هِيَ أَخٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُخْتٌ» bilan muannas shakl «مَغْرِبِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ مُعَلِّمٌ ______ .",
        "options": [
          "عِرَاقِيٌّ",
          "عِرَاقِيَّةٌ",
          "تَاجِرَةٌ",
          "صَحَفِيَّةٌ"
        ],
        "correct": 0,
        "rule": "«مُعَلِّمٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «عِرَاقِيٌّ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ مُعَلِّمَةٌ ______ .",
        "options": [
          "عِرَاقِيٌّ",
          "عِرَاقِيَّةٌ",
          "تَاجِرٌ",
          "صَحَفِيٌّ"
        ],
        "correct": 1,
        "rule": "«مُعَلِّمَةٌ» muannas birlik bo'lgani uchun mos shakl «عِرَاقِيَّةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«مُعَلِّمٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "savdogar",
          "jurnalist",
          "muallim",
          "talaba"
        ],
        "correct": 2,
        "rule": "«مُعَلِّمٌ» so'zining lug'aviy ma'nosi — «muallim»."
      },
      {
        "id": 74,
        "q": "______ مُعَلِّمَةٌ عِرَاقِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُعَلِّمَةٌ عِرَاقِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ مُعَلِّمٌ عِرَاقِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُعَلِّمٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ مُعَلِّمَةٌ عِرَاقِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُعَلِّمَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ سَعِيدٌ، وَهٰذَا ______ عِرَاقِيٌّ.",
        "options": [
          "مُعَلِّمَةٌ",
          "تَاجِرٌ",
          "مُعَلِّمٌ",
          "عِرَاقِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «عِرَاقِيٌّ» muzakkar birlik bo'lgani uchun «مُعَلِّمٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "سَعِيدٌ وَهُدَى فِي ______ .",
        "options": [
          "عِرَاقِيٌّ",
          "عِرَاقِيَّةٌ",
          "تَاجِرٌ",
          "الْعِرَاقُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعِرَاقُ» (Iroq) keladi."
      },
      {
        "id": 79,
        "q": "«شُكْرًا جَزِيلًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "عَفْوًا",
          "اِسْمِي أَحْمَدُ",
          "أَنَا مِنْ أُوزْبَاكِسْتَانَ",
          "وَعَلَيْكُمُ السَّلَامُ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «شُكْرًا جَزِيلًا — عَفْوًا» (Katta rahmat — Arzimaydi)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُعَلِّمٌ عِرَاقِيَّةٌ",
          "مُعَلِّمَةٌ عِرَاقِيَّةٌ",
          "مُعَلِّمَةٌ عِرَاقِيٌّ",
          "هِيَ مُعَلِّمٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُعَلِّمَةٌ» bilan muannas shakl «عِرَاقِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ تَاجِرٌ ______ .",
        "options": [
          "لُبْنَانِيٌّ",
          "لُبْنَانِيَّةٌ",
          "صَحَفِيَّةٌ",
          "طَالِبَةٌ"
        ],
        "correct": 0,
        "rule": "«تَاجِرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «لُبْنَانِيٌّ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ تَاجِرَةٌ ______ .",
        "options": [
          "لُبْنَانِيٌّ",
          "لُبْنَانِيَّةٌ",
          "صَحَفِيٌّ",
          "طَالِبٌ"
        ],
        "correct": 1,
        "rule": "«تَاجِرَةٌ» muannas birlik bo'lgani uchun mos shakl «لُبْنَانِيَّةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«تَاجِرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "jurnalist",
          "talaba",
          "savdogar",
          "o'qituvchi"
        ],
        "correct": 2,
        "rule": "«تَاجِرٌ» so'zining lug'aviy ma'nosi — «savdogar»."
      },
      {
        "id": 84,
        "q": "______ تَاجِرَةٌ لُبْنَانِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«تَاجِرَةٌ لُبْنَانِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ تَاجِرٌ لُبْنَانِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«تَاجِرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ تَاجِرَةٌ لُبْنَانِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«تَاجِرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ طَارِقٌ، وَهٰذَا ______ لُبْنَانِيٌّ.",
        "options": [
          "تَاجِرَةٌ",
          "صَحَفِيٌّ",
          "تَاجِرٌ",
          "لُبْنَانِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «لُبْنَانِيٌّ» muzakkar birlik bo'lgani uchun «تَاجِرٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "طَارِقٌ وَنُورُ فِي ______ .",
        "options": [
          "لُبْنَانِيٌّ",
          "لُبْنَانِيَّةٌ",
          "صَحَفِيٌّ",
          "لُبْنَانُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «لُبْنَانُ» (Livan) keladi."
      },
      {
        "id": 89,
        "q": "«مَا اسْمُكَ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "اِسْمِي أَحْمَدُ",
          "أَنَا مِنْ أُوزْبَاكِسْتَانَ",
          "وَعَلَيْكُمُ السَّلَامُ",
          "صَبَاحُ النُّورِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «مَا اسْمُكَ؟ — اِسْمِي أَحْمَدُ» (Ismingiz nima? — Ismim Ahmad)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "تَاجِرٌ لُبْنَانِيَّةٌ",
          "تَاجِرَةٌ لُبْنَانِيَّةٌ",
          "تَاجِرَةٌ لُبْنَانِيٌّ",
          "هِيَ تَاجِرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «تَاجِرَةٌ» bilan muannas shakl «لُبْنَانِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ صَحَفِيٌّ ______ .",
        "options": [
          "سُعُودِيٌّ",
          "سُعُودِيَّةٌ",
          "طَالِبَةٌ",
          "مُدَرِّسَةٌ"
        ],
        "correct": 0,
        "rule": "«صَحَفِيٌّ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سُعُودِيٌّ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ صَحَفِيَّةٌ ______ .",
        "options": [
          "سُعُودِيٌّ",
          "سُعُودِيَّةٌ",
          "طَالِبٌ",
          "مُدَرِّسٌ"
        ],
        "correct": 1,
        "rule": "«صَحَفِيَّةٌ» muannas birlik bo'lgani uchun mos shakl «سُعُودِيَّةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«صَحَفِيٌّ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "talaba",
          "o'qituvchi",
          "jurnalist",
          "shifokor"
        ],
        "correct": 2,
        "rule": "«صَحَفِيٌّ» so'zining lug'aviy ma'nosi — «jurnalist»."
      },
      {
        "id": 94,
        "q": "______ صَحَفِيَّةٌ سُعُودِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«صَحَفِيَّةٌ سُعُودِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ صَحَفِيٌّ سُعُودِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«صَحَفِيٌّ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ صَحَفِيَّةٌ سُعُودِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«صَحَفِيَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ حَسَنٌ، وَهٰذَا ______ سُعُودِيٌّ.",
        "options": [
          "صَحَفِيَّةٌ",
          "طَالِبٌ",
          "صَحَفِيٌّ",
          "سُعُودِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سُعُودِيٌّ» muzakkar birlik bo'lgani uchun «صَحَفِيٌّ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "حَسَنٌ وَأَمِينَةُ فِي ______ .",
        "options": [
          "سُعُودِيٌّ",
          "سُعُودِيَّةٌ",
          "طَالِبٌ",
          "السُّعُودِيَّةُ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السُّعُودِيَّةُ» (Saudiya) keladi."
      },
      {
        "id": 99,
        "q": "«مِنْ أَيْنَ أَنْتَ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَنَا مِنْ أُوزْبَاكِسْتَانَ",
          "وَعَلَيْكُمُ السَّلَامُ",
          "صَبَاحُ النُّورِ",
          "مَسَاءُ النُّورِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنْ أُوزْبَاكِسْتَانَ» (Qayerdansiz? — Men O'zbekistondanman)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "صَحَفِيٌّ سُعُودِيَّةٌ",
          "صَحَفِيَّةٌ سُعُودِيَّةٌ",
          "صَحَفِيَّةٌ سُعُودِيٌّ",
          "هِيَ صَحَفِيٌّ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «صَحَفِيَّةٌ» bilan muannas shakl «سُعُودِيَّةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (talaba — muzakkar) va u O'zbekistonda.",
        "ar": "هٰذَا طَالِبٌ وَهُوَ فِي أُوزْبَاكِسْتَانُ."
      },
      {
        "id": 2,
        "uz": "Bu (talaba — muannas) va u O'zbekistonda.",
        "ar": "هٰذِهِ طَالِبَةٌ وَهِيَ فِي أُوزْبَاكِسْتَانُ."
      },
      {
        "id": 3,
        "uz": "أَحْمَدُ (talaba) va u juda yaxshi.",
        "ar": "أَحْمَدُ طَالِبٌ وَهُوَ أُوزْبَاكِسْتَانِيٌّ جِدًّا."
      },
      {
        "id": 4,
        "uz": "فَاطِمَةُ (talaba — muannas) va u O'zbekistonda.",
        "ar": "فَاطِمَةُ طَالِبَةٌ أُوزْبَاكِسْتَانِيَّةٌ فِي أُوزْبَاكِسْتَانُ."
      },
      {
        "id": 5,
        "uz": "Men (talaba — muzakkar), sen esa (o'qituvchi — muannas).",
        "ar": "أَنَا طَالِبٌ، وَأَنْتِ مُدَرِّسَةٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) O'zbekistonda, u (qiz) ham O'zbekistonda.",
        "ar": "هُوَ فِي أُوزْبَاكِسْتَانُ، وَهِيَ فِي أُوزْبَاكِسْتَانُ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Assalomu alaykum — Va alaykum assalom.",
        "ar": "السَّلَامُ عَلَيْكُمْ وَعَلَيْكُمُ السَّلَامُ."
      },
      {
        "id": 8,
        "uz": "Bu talaba (muzakkar)mi? — Ha, bu talaba.",
        "ar": "هَلْ هٰذَا طَالِبٌ؟ — نَعَمْ، هٰذَا طَالِبٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) o'qituvchimi? — Yo'q, u (talaba).",
        "ar": "هَلْ هِيَ مُدَرِّسَةٌ؟ — لَا، هِيَ طَالِبَةٌ."
      },
      {
        "id": 10,
        "uz": "أَحْمَدُ va فَاطِمَةُ har kuni O'zbekistonda.",
        "ar": "أَحْمَدُ وَفَاطِمَةُ فِي أُوزْبَاكِسْتَانُ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (o'qituvchi — muzakkar) va u Misrda.",
        "ar": "هٰذَا مُدَرِّسٌ وَهُوَ فِي مِصْرُ."
      },
      {
        "id": 12,
        "uz": "Bu (o'qituvchi — muannas) va u Misrda.",
        "ar": "هٰذِهِ مُدَرِّسَةٌ وَهِيَ فِي مِصْرُ."
      },
      {
        "id": 13,
        "uz": "عُمَرُ (o'qituvchi) va u juda yaxshi.",
        "ar": "عُمَرُ مُدَرِّسٌ وَهُوَ مِصْرِيٌّ جِدًّا."
      },
      {
        "id": 14,
        "uz": "خَدِيجَةُ (o'qituvchi — muannas) va u Misrda.",
        "ar": "خَدِيجَةُ مُدَرِّسَةٌ مِصْرِيَّةٌ فِي مِصْرُ."
      },
      {
        "id": 15,
        "uz": "Men (o'qituvchi — muzakkar), sen esa (shifokor — muannas).",
        "ar": "أَنَا مُدَرِّسٌ، وَأَنْتِ طَبِيبَةٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) Misrda, u (qiz) ham Misrda.",
        "ar": "هُوَ فِي مِصْرُ، وَهِيَ فِي مِصْرُ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Xayrli tong — Xayrli tong.",
        "ar": "صَبَاحُ الْخَيْرِ صَبَاحُ النُّورِ."
      },
      {
        "id": 18,
        "uz": "Bu o'qituvchi (muzakkar)mi? — Ha, bu o'qituvchi.",
        "ar": "هَلْ هٰذَا مُدَرِّسٌ؟ — نَعَمْ، هٰذَا مُدَرِّسٌ."
      },
      {
        "id": 19,
        "uz": "U (qiz) shifokormi? — Yo'q, u (o'qituvchi).",
        "ar": "هَلْ هِيَ طَبِيبَةٌ؟ — لَا، هِيَ مُدَرِّسَةٌ."
      },
      {
        "id": 20,
        "uz": "عُمَرُ va خَدِيجَةُ har kuni Misrda.",
        "ar": "عُمَرُ وَخَدِيجَةُ فِي مِصْرُ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (shifokor — muzakkar) va u Turkiyada.",
        "ar": "هٰذَا طَبِيبٌ وَهُوَ فِي تُرْكِيَا."
      },
      {
        "id": 22,
        "uz": "Bu (shifokor — muannas) va u Turkiyada.",
        "ar": "هٰذِهِ طَبِيبَةٌ وَهِيَ فِي تُرْكِيَا."
      },
      {
        "id": 23,
        "uz": "يُوسُفُ (shifokor) va u juda yaxshi.",
        "ar": "يُوسُفُ طَبِيبٌ وَهُوَ تُرْكِيٌّ جِدًّا."
      },
      {
        "id": 24,
        "uz": "مَرْيَمُ (shifokor — muannas) va u Turkiyada.",
        "ar": "مَرْيَمُ طَبِيبَةٌ تُرْكِيَّةٌ فِي تُرْكِيَا."
      },
      {
        "id": 25,
        "uz": "Men (shifokor — muzakkar), sen esa (muhandis — muannas).",
        "ar": "أَنَا طَبِيبٌ، وَأَنْتِ مُهَنْدِسَةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) Turkiyada, u (qiz) ham Turkiyada.",
        "ar": "هُوَ فِي تُرْكِيَا، وَهِيَ فِي تُرْكِيَا أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Xayrli kech — Xayrli kech.",
        "ar": "مَسَاءُ الْخَيْرِ مَسَاءُ النُّورِ."
      },
      {
        "id": 28,
        "uz": "Bu shifokor (muzakkar)mi? — Ha, bu shifokor.",
        "ar": "هَلْ هٰذَا طَبِيبٌ؟ — نَعَمْ، هٰذَا طَبِيبٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) muhandismi? — Yo'q, u (shifokor).",
        "ar": "هَلْ هِيَ مُهَنْدِسَةٌ؟ — لَا، هِيَ طَبِيبَةٌ."
      },
      {
        "id": 30,
        "uz": "يُوسُفُ va مَرْيَمُ har kuni Turkiyada.",
        "ar": "يُوسُفُ وَمَرْيَمُ فِي تُرْكِيَا كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (muhandis — muzakkar) va u Suriyada.",
        "ar": "هٰذَا مُهَنْدِسٌ وَهُوَ فِي سُورِيَا."
      },
      {
        "id": 32,
        "uz": "Bu (muhandis — muannas) va u Suriyada.",
        "ar": "هٰذِهِ مُهَنْدِسَةٌ وَهِيَ فِي سُورِيَا."
      },
      {
        "id": 33,
        "uz": "خَالِدٌ (muhandis) va u juda yaxshi.",
        "ar": "خَالِدٌ مُهَنْدِسٌ وَهُوَ سُورِيٌّ جِدًّا."
      },
      {
        "id": 34,
        "uz": "عَائِشَةُ (muhandis — muannas) va u Suriyada.",
        "ar": "عَائِشَةُ مُهَنْدِسَةٌ سُورِيَّةٌ فِي سُورِيَا."
      },
      {
        "id": 35,
        "uz": "Men (muhandis — muzakkar), sen esa (xodim — muannas).",
        "ar": "أَنَا مُهَنْدِسٌ، وَأَنْتِ مُوَظَّفَةٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) Suriyada, u (qiz) ham Suriyada.",
        "ar": "هُوَ فِي سُورِيَا، وَهِيَ فِي سُورِيَا أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Xush kelibsiz — Xush ko'rdik.",
        "ar": "أَهْلًا وَسَهْلًا أَهْلًا بِكَ."
      },
      {
        "id": 38,
        "uz": "Bu muhandis (muzakkar)mi? — Ha, bu muhandis.",
        "ar": "هَلْ هٰذَا مُهَنْدِسٌ؟ — نَعَمْ، هٰذَا مُهَنْدِسٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) xodimmi? — Yo'q, u (muhandis).",
        "ar": "هَلْ هِيَ مُوَظَّفَةٌ؟ — لَا، هِيَ مُهَنْدِسَةٌ."
      },
      {
        "id": 40,
        "uz": "خَالِدٌ va عَائِشَةُ har kuni Suriyada.",
        "ar": "خَالِدٌ وَعَائِشَةُ فِي سُورِيَا كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (xodim — muzakkar) va u Iordaniyada.",
        "ar": "هٰذَا مُوَظَّفٌ وَهُوَ فِي الْأُرْدُنُّ."
      },
      {
        "id": 42,
        "uz": "Bu (xodim — muannas) va u Iordaniyada.",
        "ar": "هٰذِهِ مُوَظَّفَةٌ وَهِيَ فِي الْأُرْدُنُّ."
      },
      {
        "id": 43,
        "uz": "عَلِيٌّ (xodim) va u juda yaxshi.",
        "ar": "عَلِيٌّ مُوَظَّفٌ وَهُوَ أُرْدُنِّيٌّ جِدًّا."
      },
      {
        "id": 44,
        "uz": "زَيْنَبُ (xodim — muannas) va u Iordaniyada.",
        "ar": "زَيْنَبُ مُوَظَّفَةٌ أُرْدُنِّيَّةٌ فِي الْأُرْدُنُّ."
      },
      {
        "id": 45,
        "uz": "Men (xodim — muzakkar), sen esa (do'st — muannas).",
        "ar": "أَنَا مُوَظَّفٌ، وَأَنْتِ صَدِيقَةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) Iordaniyada, u (qiz) ham Iordaniyada.",
        "ar": "هُوَ فِي الْأُرْدُنُّ، وَهِيَ فِي الْأُرْدُنُّ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Ahvolingiz qalay? — Yaxshiman, Alhamdulillah.",
        "ar": "كَيْفَ حَالُكَ؟ بِخَيْرٍ، الْحَمْدُ لِلَّهِ."
      },
      {
        "id": 48,
        "uz": "Bu xodim (muzakkar)mi? — Ha, bu xodim.",
        "ar": "هَلْ هٰذَا مُوَظَّفٌ؟ — نَعَمْ، هٰذَا مُوَظَّفٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) do'stmi? — Yo'q, u (xodim).",
        "ar": "هَلْ هِيَ صَدِيقَةٌ؟ — لَا، هِيَ مُوَظَّفَةٌ."
      },
      {
        "id": 50,
        "uz": "عَلِيٌّ va زَيْنَبُ har kuni Iordaniyada.",
        "ar": "عَلِيٌّ وَزَيْنَبُ فِي الْأُرْدُنُّ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (do'st — muzakkar) va u Tunisda.",
        "ar": "هٰذَا صَدِيقٌ وَهُوَ فِي تُونِسُ."
      },
      {
        "id": 52,
        "uz": "Bu (do'st — muannas) va u Tunisda.",
        "ar": "هٰذِهِ صَدِيقَةٌ وَهِيَ فِي تُونِسُ."
      },
      {
        "id": 53,
        "uz": "عَزِيزٌ (do'st) va u juda yaxshi.",
        "ar": "عَزِيزٌ صَدِيقٌ وَهُوَ تُونِسِيٌّ جِدًّا."
      },
      {
        "id": 54,
        "uz": "لَيْلَى (do'st — muannas) va u Tunisda.",
        "ar": "لَيْلَى صَدِيقَةٌ تُونِسِيَّةٌ فِي تُونِسُ."
      },
      {
        "id": 55,
        "uz": "Men (do'st — muzakkar), sen esa (birodar/opa-singil — muannas).",
        "ar": "أَنَا صَدِيقٌ، وَأَنْتِ أُخْتٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) Tunisda, u (qiz) ham Tunisda.",
        "ar": "هُوَ فِي تُونِسُ، وَهِيَ فِي تُونِسُ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Tanishganimdan xursandman — Sharaf menga tegishli.",
        "ar": "تَشَرَّفْنَا الشَّرَفُ لِي."
      },
      {
        "id": 58,
        "uz": "Bu do'st (muzakkar)mi? — Ha, bu do'st.",
        "ar": "هَلْ هٰذَا صَدِيقٌ؟ — نَعَمْ، هٰذَا صَدِيقٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) birodar/opa-singilmi? — Yo'q, u (do'st).",
        "ar": "هَلْ هِيَ أُخْتٌ؟ — لَا، هِيَ صَدِيقَةٌ."
      },
      {
        "id": 60,
        "uz": "عَزِيزٌ va لَيْلَى har kuni Tunisda.",
        "ar": "عَزِيزٌ وَلَيْلَى فِي تُونِسُ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (birodar/opa-singil — muzakkar) va u Marokashda.",
        "ar": "هٰذَا أَخٌ وَهُوَ فِي الْمَغْرِبُ."
      },
      {
        "id": 62,
        "uz": "Bu (birodar/opa-singil — muannas) va u Marokashda.",
        "ar": "هٰذِهِ أُخْتٌ وَهِيَ فِي الْمَغْرِبُ."
      },
      {
        "id": 63,
        "uz": "بِلَالٌ (birodar/opa-singil) va u juda yaxshi.",
        "ar": "بِلَالٌ أَخٌ وَهُوَ مَغْرِبِيٌّ جِدًّا."
      },
      {
        "id": 64,
        "uz": "سَلْمَى (birodar/opa-singil — muannas) va u Marokashda.",
        "ar": "سَلْمَى أُخْتٌ مَغْرِبِيَّةٌ فِي الْمَغْرِبُ."
      },
      {
        "id": 65,
        "uz": "Men (birodar/opa-singil — muzakkar), sen esa (muallim — muannas).",
        "ar": "أَنَا أَخٌ، وَأَنْتِ مُعَلِّمَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) Marokashda, u (qiz) ham Marokashda.",
        "ar": "هُوَ فِي الْمَغْرِبُ، وَهِيَ فِي الْمَغْرِبُ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Ko'rishguncha — Omonlikda boring.",
        "ar": "إِلَى اللِّقَاءِ مَعَ السَّلَامَةِ."
      },
      {
        "id": 68,
        "uz": "Bu birodar/opa-singil (muzakkar)mi? — Ha, bu birodar/opa-singil.",
        "ar": "هَلْ هٰذَا أَخٌ؟ — نَعَمْ، هٰذَا أَخٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) muallimmi? — Yo'q, u (birodar/opa-singil).",
        "ar": "هَلْ هِيَ مُعَلِّمَةٌ؟ — لَا، هِيَ أُخْتٌ."
      },
      {
        "id": 70,
        "uz": "بِلَالٌ va سَلْمَى har kuni Marokashda.",
        "ar": "بِلَالٌ وَسَلْمَى فِي الْمَغْرِبُ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (muallim — muzakkar) va u Iroqda.",
        "ar": "هٰذَا مُعَلِّمٌ وَهُوَ فِي الْعِرَاقُ."
      },
      {
        "id": 72,
        "uz": "Bu (muallim — muannas) va u Iroqda.",
        "ar": "هٰذِهِ مُعَلِّمَةٌ وَهِيَ فِي الْعِرَاقُ."
      },
      {
        "id": 73,
        "uz": "سَعِيدٌ (muallim) va u juda yaxshi.",
        "ar": "سَعِيدٌ مُعَلِّمٌ وَهُوَ عِرَاقِيٌّ جِدًّا."
      },
      {
        "id": 74,
        "uz": "هُدَى (muallim — muannas) va u Iroqda.",
        "ar": "هُدَى مُعَلِّمَةٌ عِرَاقِيَّةٌ فِي الْعِرَاقُ."
      },
      {
        "id": 75,
        "uz": "Men (muallim — muzakkar), sen esa (savdogar — muannas).",
        "ar": "أَنَا مُعَلِّمٌ، وَأَنْتِ تَاجِرَةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) Iroqda, u (qiz) ham Iroqda.",
        "ar": "هُوَ فِي الْعِرَاقُ، وَهِيَ فِي الْعِرَاقُ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Katta rahmat — Arzimaydi.",
        "ar": "شُكْرًا جَزِيلًا عَفْوًا."
      },
      {
        "id": 78,
        "uz": "Bu muallim (muzakkar)mi? — Ha, bu muallim.",
        "ar": "هَلْ هٰذَا مُعَلِّمٌ؟ — نَعَمْ، هٰذَا مُعَلِّمٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) savdogarmi? — Yo'q, u (muallim).",
        "ar": "هَلْ هِيَ تَاجِرَةٌ؟ — لَا، هِيَ مُعَلِّمَةٌ."
      },
      {
        "id": 80,
        "uz": "سَعِيدٌ va هُدَى har kuni Iroqda.",
        "ar": "سَعِيدٌ وَهُدَى فِي الْعِرَاقُ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (savdogar — muzakkar) va u Livanda.",
        "ar": "هٰذَا تَاجِرٌ وَهُوَ فِي لُبْنَانُ."
      },
      {
        "id": 82,
        "uz": "Bu (savdogar — muannas) va u Livanda.",
        "ar": "هٰذِهِ تَاجِرَةٌ وَهِيَ فِي لُبْنَانُ."
      },
      {
        "id": 83,
        "uz": "طَارِقٌ (savdogar) va u juda yaxshi.",
        "ar": "طَارِقٌ تَاجِرٌ وَهُوَ لُبْنَانِيٌّ جِدًّا."
      },
      {
        "id": 84,
        "uz": "نُورُ (savdogar — muannas) va u Livanda.",
        "ar": "نُورُ تَاجِرَةٌ لُبْنَانِيَّةٌ فِي لُبْنَانُ."
      },
      {
        "id": 85,
        "uz": "Men (savdogar — muzakkar), sen esa (jurnalist — muannas).",
        "ar": "أَنَا تَاجِرٌ، وَأَنْتِ صَحَفِيَّةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) Livanda, u (qiz) ham Livanda.",
        "ar": "هُوَ فِي لُبْنَانُ، وَهِيَ فِي لُبْنَانُ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Ismingiz nima? — Ismim Ahmad.",
        "ar": "مَا اسْمُكَ؟ اِسْمِي أَحْمَدُ."
      },
      {
        "id": 88,
        "uz": "Bu savdogar (muzakkar)mi? — Ha, bu savdogar.",
        "ar": "هَلْ هٰذَا تَاجِرٌ؟ — نَعَمْ، هٰذَا تَاجِرٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) jurnalistmi? — Yo'q, u (savdogar).",
        "ar": "هَلْ هِيَ صَحَفِيَّةٌ؟ — لَا، هِيَ تَاجِرَةٌ."
      },
      {
        "id": 90,
        "uz": "طَارِقٌ va نُورُ har kuni Livanda.",
        "ar": "طَارِقٌ وَنُورُ فِي لُبْنَانُ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (jurnalist — muzakkar) va u Saudiyada.",
        "ar": "هٰذَا صَحَفِيٌّ وَهُوَ فِي السُّعُودِيَّةُ."
      },
      {
        "id": 92,
        "uz": "Bu (jurnalist — muannas) va u Saudiyada.",
        "ar": "هٰذِهِ صَحَفِيَّةٌ وَهِيَ فِي السُّعُودِيَّةُ."
      },
      {
        "id": 93,
        "uz": "حَسَنٌ (jurnalist) va u juda yaxshi.",
        "ar": "حَسَنٌ صَحَفِيٌّ وَهُوَ سُعُودِيٌّ جِدًّا."
      },
      {
        "id": 94,
        "uz": "أَمِينَةُ (jurnalist — muannas) va u Saudiyada.",
        "ar": "أَمِينَةُ صَحَفِيَّةٌ سُعُودِيَّةٌ فِي السُّعُودِيَّةُ."
      },
      {
        "id": 95,
        "uz": "Men (jurnalist — muzakkar), sen esa (talaba — muannas).",
        "ar": "أَنَا صَحَفِيٌّ، وَأَنْتِ طَالِبَةٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) Saudiyada, u (qiz) ham Saudiyada.",
        "ar": "هُوَ فِي السُّعُودِيَّةُ، وَهِيَ فِي السُّعُودِيَّةُ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Qayerdansiz? — Men O'zbekistondanman.",
        "ar": "مِنْ أَيْنَ أَنْتَ؟ أَنَا مِنْ أُوزْبَاكِسْتَانَ."
      },
      {
        "id": 98,
        "uz": "Bu jurnalist (muzakkar)mi? — Ha, bu jurnalist.",
        "ar": "هَلْ هٰذَا صَحَفِيٌّ؟ — نَعَمْ، هٰذَا صَحَفِيٌّ."
      },
      {
        "id": 99,
        "uz": "U (qiz) talabami? — Yo'q, u (jurnalist).",
        "ar": "هَلْ هِيَ طَالِبَةٌ؟ — لَا، هِيَ صَحَفِيَّةٌ."
      },
      {
        "id": 100,
        "uz": "حَسَنٌ va أَمِينَةُ har kuni Saudiyada.",
        "ar": "حَسَنٌ وَأَمِينَةُ فِي السُّعُودِيَّةُ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_2": {
    "title": "2-vahda: الْأُسْرَةُ (Oila)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ أَبٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "جَدَّةٌ",
          "اِبْنَةٌ"
        ],
        "correct": 0,
        "rule": "«أَبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَبِيرٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ أُمٌّ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "جَدٌّ",
          "اِبْنٌ"
        ],
        "correct": 1,
        "rule": "«أُمٌّ» muannas birlik bo'lgani uchun mos shakl «كَبِيرَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«أَبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bobo / buvi",
          "o'g'il / qiz",
          "ota / ona",
          "amaki / amma"
        ],
        "correct": 2,
        "rule": "«أَبٌ» so'zining lug'aviy ma'nosi — «ota / ona»."
      },
      {
        "id": 4,
        "q": "______ أُمٌّ كَبِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُمٌّ كَبِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ أَبٌ كَبِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ أُمٌّ كَبِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُمٌّ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ إِبْرَاهِيمُ، وَهٰذَا ______ كَبِيرٌ.",
        "options": [
          "أُمٌّ",
          "جَدٌّ",
          "أَبٌ",
          "كَبِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَبِيرٌ» muzakkar birlik bo'lgani uchun «أَبٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "إِبْرَاهِيمُ وَسَارَةُ فِي ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "جَدٌّ",
          "الْبَيْتِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْبَيْتِ» (uy) keladi."
      },
      {
        "id": 9,
        "q": "«هٰذَا أَبِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَهٰذِهِ أُمِّي",
          "وَأُخْتٌ وَاحِدَةٌ",
          "وَسَعِيدَةٌ جِدًّا",
          "فِي الْقَرْيَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «هٰذَا أَبِي — وَهٰذِهِ أُمِّي» (Bu mening otam — va bu mening onam)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَبٌ كَبِيرَةٌ",
          "أُمٌّ كَبِيرَةٌ",
          "أُمٌّ كَبِيرٌ",
          "هِيَ أَبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُمٌّ» bilan muannas shakl «كَبِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ جَدٌّ ______ .",
        "options": [
          "طَيِّبٌ",
          "طَيِّبَةٌ",
          "اِبْنَةٌ",
          "عَمَّةٌ"
        ],
        "correct": 0,
        "rule": "«جَدٌّ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «طَيِّبٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ جَدَّةٌ ______ .",
        "options": [
          "طَيِّبٌ",
          "طَيِّبَةٌ",
          "اِبْنٌ",
          "عَمٌّ"
        ],
        "correct": 1,
        "rule": "«جَدَّةٌ» muannas birlik bo'lgani uchun mos shakl «طَيِّبَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«جَدٌّ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "o'g'il / qiz",
          "amaki / amma",
          "bobo / buvi",
          "tog'a / xola"
        ],
        "correct": 2,
        "rule": "«جَدٌّ» so'zining lug'aviy ma'nosi — «bobo / buvi»."
      },
      {
        "id": 14,
        "q": "______ جَدَّةٌ طَيِّبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جَدَّةٌ طَيِّبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ جَدٌّ طَيِّبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«جَدٌّ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ جَدَّةٌ طَيِّبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جَدَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ مُحَمَّدٌ، وَهٰذَا ______ طَيِّبٌ.",
        "options": [
          "جَدَّةٌ",
          "اِبْنٌ",
          "جَدٌّ",
          "طَيِّبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «طَيِّبٌ» muzakkar birlik bo'lgani uchun «جَدٌّ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "مُحَمَّدٌ وَهَاجَرُ فِي ______ .",
        "options": [
          "طَيِّبٌ",
          "طَيِّبَةٌ",
          "اِبْنٌ",
          "الْقَرْيَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْقَرْيَةِ» (qishloq) keladi."
      },
      {
        "id": 19,
        "q": "«لِي أَخَوَانِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَأُخْتٌ وَاحِدَةٌ",
          "وَسَعِيدَةٌ جِدًّا",
          "فِي الْقَرْيَةِ",
          "مُهَنْدِسًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «لِي أَخَوَانِ — وَأُخْتٌ وَاحِدَةٌ» (Mening ikki akam bor — va bitta opam)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "جَدٌّ طَيِّبَةٌ",
          "جَدَّةٌ طَيِّبَةٌ",
          "جَدَّةٌ طَيِّبٌ",
          "هِيَ جَدٌّ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جَدَّةٌ» bilan muannas shakl «طَيِّبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ اِبْنٌ ______ .",
        "options": [
          "مُجْتَهِدٌ",
          "مُجْتَهِدَةٌ",
          "عَمَّةٌ",
          "خَالَةٌ"
        ],
        "correct": 0,
        "rule": "«اِبْنٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُجْتَهِدٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ اِبْنَةٌ ______ .",
        "options": [
          "مُجْتَهِدٌ",
          "مُجْتَهِدَةٌ",
          "عَمٌّ",
          "خَالٌ"
        ],
        "correct": 1,
        "rule": "«اِبْنَةٌ» muannas birlik bo'lgani uchun mos shakl «مُجْتَهِدَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«اِبْنٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "amaki / amma",
          "tog'a / xola",
          "o'g'il / qiz",
          "er / xotin"
        ],
        "correct": 2,
        "rule": "«اِبْنٌ» so'zining lug'aviy ma'nosi — «o'g'il / qiz»."
      },
      {
        "id": 24,
        "q": "______ اِبْنَةٌ مُجْتَهِدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«اِبْنَةٌ مُجْتَهِدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ اِبْنٌ مُجْتَهِدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«اِبْنٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ اِبْنَةٌ مُجْتَهِدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«اِبْنَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ عَبْدُ اللَّهِ، وَهٰذَا ______ مُجْتَهِدٌ.",
        "options": [
          "اِبْنَةٌ",
          "عَمٌّ",
          "اِبْنٌ",
          "مُجْتَهِدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُجْتَهِدٌ» muzakkar birlik bo'lgani uchun «اِبْنٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "عَبْدُ اللَّهِ وَرُقَيَّةُ فِي ______ .",
        "options": [
          "مُجْتَهِدٌ",
          "مُجْتَهِدَةٌ",
          "عَمٌّ",
          "الْمَدْرَسَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدْرَسَةِ» (maktab) keladi."
      },
      {
        "id": 29,
        "q": "«أُسْرَتِي كَبِيرَةٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَسَعِيدَةٌ جِدًّا",
          "فِي الْقَرْيَةِ",
          "مُهَنْدِسًا",
          "تُحِبُّ أَوْلَادَهَا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُسْرَتِي كَبِيرَةٌ — وَسَعِيدَةٌ جِدًّا» (Oilam katta — va juda baxtli)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "اِبْنٌ مُجْتَهِدَةٌ",
          "اِبْنَةٌ مُجْتَهِدَةٌ",
          "اِبْنَةٌ مُجْتَهِدٌ",
          "هِيَ اِبْنٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «اِبْنَةٌ» bilan muannas shakl «مُجْتَهِدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ عَمٌّ ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "خَالَةٌ",
          "زَوْجَةٌ"
        ],
        "correct": 0,
        "rule": "«عَمٌّ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «نَشِيطٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ عَمَّةٌ ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "خَالٌ",
          "زَوْجٌ"
        ],
        "correct": 1,
        "rule": "«عَمَّةٌ» muannas birlik bo'lgani uchun mos shakl «نَشِيطَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«عَمٌّ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tog'a / xola",
          "er / xotin",
          "amaki / amma",
          "nabira (o'g'il / qiz)"
        ],
        "correct": 2,
        "rule": "«عَمٌّ» so'zining lug'aviy ma'nosi — «amaki / amma»."
      },
      {
        "id": 34,
        "q": "______ عَمَّةٌ نَشِيطَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«عَمَّةٌ نَشِيطَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ عَمٌّ نَشِيطٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«عَمٌّ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ عَمَّةٌ نَشِيطَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«عَمَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ مَحْمُودٌ، وَهٰذَا ______ نَشِيطٌ.",
        "options": [
          "عَمَّةٌ",
          "خَالٌ",
          "عَمٌّ",
          "نَشِيطَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «نَشِيطٌ» muzakkar birlik bo'lgani uchun «عَمٌّ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "مَحْمُودٌ وَأَسْمَاءُ فِي ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "خَالٌ",
          "الْمَدِينَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدِينَةِ» (shahar) keladi."
      },
      {
        "id": 39,
        "q": "«جَدِّي يَسْكُنُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الْقَرْيَةِ",
          "مُهَنْدِسًا",
          "تُحِبُّ أَوْلَادَهَا",
          "لِي ثَلَاثَةُ إِخْوَةٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «جَدِّي يَسْكُنُ — فِي الْقَرْيَةِ» (Bobom yashaydi — qishloqda)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "عَمٌّ نَشِيطَةٌ",
          "عَمَّةٌ نَشِيطَةٌ",
          "عَمَّةٌ نَشِيطٌ",
          "هِيَ عَمٌّ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «عَمَّةٌ» bilan muannas shakl «نَشِيطَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ خَالٌ ______ .",
        "options": [
          "مَاهِرٌ",
          "مَاهِرَةٌ",
          "زَوْجَةٌ",
          "حَفِيدَةٌ"
        ],
        "correct": 0,
        "rule": "«خَالٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَاهِرٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ خَالَةٌ ______ .",
        "options": [
          "مَاهِرٌ",
          "مَاهِرَةٌ",
          "زَوْجٌ",
          "حَفِيدٌ"
        ],
        "correct": 1,
        "rule": "«خَالَةٌ» muannas birlik bo'lgani uchun mos shakl «مَاهِرَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«خَالٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "er / xotin",
          "nabira (o'g'il / qiz)",
          "tog'a / xola",
          "aka / opa"
        ],
        "correct": 2,
        "rule": "«خَالٌ» so'zining lug'aviy ma'nosi — «tog'a / xola»."
      },
      {
        "id": 44,
        "q": "______ خَالَةٌ مَاهِرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«خَالَةٌ مَاهِرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ خَالٌ مَاهِرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«خَالٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ خَالَةٌ مَاهِرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«خَالَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ سُلَيْمَانُ، وَهٰذَا ______ مَاهِرٌ.",
        "options": [
          "خَالَةٌ",
          "زَوْجٌ",
          "خَالٌ",
          "مَاهِرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَاهِرٌ» muzakkar birlik bo'lgani uchun «خَالٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "سُلَيْمَانُ وَحَفْصَةُ فِي ______ .",
        "options": [
          "مَاهِرٌ",
          "مَاهِرَةٌ",
          "زَوْجٌ",
          "الشَّرِكَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الشَّرِكَةِ» (kompaniya) keladi."
      },
      {
        "id": 49,
        "q": "«أَبِي يَعْمَلُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مُهَنْدِسًا",
          "تُحِبُّ أَوْلَادَهَا",
          "لِي ثَلَاثَةُ إِخْوَةٍ",
          "يَوْمَ الْعُطْلَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَبِي يَعْمَلُ — مُهَنْدِسًا» (Otam ishlaydi — muhandis bo'lib)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "خَالٌ مَاهِرَةٌ",
          "خَالَةٌ مَاهِرَةٌ",
          "خَالَةٌ مَاهِرٌ",
          "هِيَ خَالٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «خَالَةٌ» bilan muannas shakl «مَاهِرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ زَوْجٌ ______ .",
        "options": [
          "لَطِيفٌ",
          "لَطِيفَةٌ",
          "حَفِيدَةٌ",
          "أُخْتٌ كَبِيرَةٌ"
        ],
        "correct": 0,
        "rule": "«زَوْجٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «لَطِيفٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ زَوْجَةٌ ______ .",
        "options": [
          "لَطِيفٌ",
          "لَطِيفَةٌ",
          "حَفِيدٌ",
          "أَخٌ كَبِيرٌ"
        ],
        "correct": 1,
        "rule": "«زَوْجَةٌ» muannas birlik bo'lgani uchun mos shakl «لَطِيفَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«زَوْجٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "nabira (o'g'il / qiz)",
          "aka / opa",
          "er / xotin",
          "uka / singil"
        ],
        "correct": 2,
        "rule": "«زَوْجٌ» so'zining lug'aviy ma'nosi — «er / xotin»."
      },
      {
        "id": 54,
        "q": "______ زَوْجَةٌ لَطِيفَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«زَوْجَةٌ لَطِيفَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ زَوْجٌ لَطِيفٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«زَوْجٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ زَوْجَةٌ لَطِيفَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«زَوْجَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ يَعْقُوبُ، وَهٰذَا ______ لَطِيفٌ.",
        "options": [
          "زَوْجَةٌ",
          "حَفِيدٌ",
          "زَوْجٌ",
          "لَطِيفَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «لَطِيفٌ» muzakkar birlik bo'lgani uchun «زَوْجٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "يَعْقُوبُ وَسُمَيَّةُ فِي ______ .",
        "options": [
          "لَطِيفٌ",
          "لَطِيفَةٌ",
          "حَفِيدٌ",
          "الْمُسْتَشْفَى"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمُسْتَشْفَى» (shifoxona) keladi."
      },
      {
        "id": 59,
        "q": "«أُمِّي رَبَّةُ بَيْتٍ» iborasiga mos javob/davom qaysi?",
        "options": [
          "تُحِبُّ أَوْلَادَهَا",
          "لِي ثَلَاثَةُ إِخْوَةٍ",
          "يَوْمَ الْعُطْلَةِ",
          "كُلَّ أُسْبُوعٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُمِّي رَبَّةُ بَيْتٍ — تُحِبُّ أَوْلَادَهَا» (Onam uy bekasi — farzandlarini yaxshi ko'radi)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "زَوْجٌ لَطِيفَةٌ",
          "زَوْجَةٌ لَطِيفَةٌ",
          "زَوْجَةٌ لَطِيفٌ",
          "هِيَ زَوْجٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «زَوْجَةٌ» bilan muannas shakl «لَطِيفَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ حَفِيدٌ ______ .",
        "options": [
          "صَغِيرٌ",
          "صَغِيرَةٌ",
          "أُخْتٌ كَبِيرَةٌ",
          "أُخْتٌ صَغِيرَةٌ"
        ],
        "correct": 0,
        "rule": "«حَفِيدٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «صَغِيرٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ حَفِيدَةٌ ______ .",
        "options": [
          "صَغِيرٌ",
          "صَغِيرَةٌ",
          "أَخٌ كَبِيرٌ",
          "أَخٌ صَغِيرٌ"
        ],
        "correct": 1,
        "rule": "«حَفِيدَةٌ» muannas birlik bo'lgani uchun mos shakl «صَغِيرَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«حَفِيدٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "aka / opa",
          "uka / singil",
          "nabira (o'g'il / qiz)",
          "ota / ona (volid)"
        ],
        "correct": 2,
        "rule": "«حَفِيدٌ» so'zining lug'aviy ma'nosi — «nabira (o'g'il / qiz)»."
      },
      {
        "id": 64,
        "q": "______ حَفِيدَةٌ صَغِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَفِيدَةٌ صَغِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ حَفِيدٌ صَغِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَفِيدٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ حَفِيدَةٌ صَغِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَفِيدَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ إِسْمَاعِيلُ، وَهٰذَا ______ صَغِيرٌ.",
        "options": [
          "حَفِيدَةٌ",
          "أَخٌ كَبِيرٌ",
          "حَفِيدٌ",
          "صَغِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «صَغِيرٌ» muzakkar birlik bo'lgani uchun «حَفِيدٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "إِسْمَاعِيلُ وَصَفِيَّةُ فِي ______ .",
        "options": [
          "صَغِيرٌ",
          "صَغِيرَةٌ",
          "أَخٌ كَبِيرٌ",
          "الْحَدِيقَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَدِيقَةِ» (bog') keladi."
      },
      {
        "id": 69,
        "q": "«كَمْ أَخًا لَكَ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "لِي ثَلَاثَةُ إِخْوَةٍ",
          "يَوْمَ الْعُطْلَةِ",
          "كُلَّ أُسْبُوعٍ",
          "أُسْرَتِي الْكَرِيمَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «كَمْ أَخًا لَكَ؟ — لِي ثَلَاثَةُ إِخْوَةٍ» (Nechta akangiz bor? — Uchta aka-ukam bor)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَفِيدٌ صَغِيرَةٌ",
          "حَفِيدَةٌ صَغِيرَةٌ",
          "حَفِيدَةٌ صَغِيرٌ",
          "هِيَ حَفِيدٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَفِيدَةٌ» bilan muannas shakl «صَغِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ أَخٌ كَبِيرٌ ______ .",
        "options": [
          "ذَكِيٌّ",
          "ذَكِيَّةٌ",
          "أُخْتٌ صَغِيرَةٌ",
          "وَالِدَةٌ"
        ],
        "correct": 0,
        "rule": "«أَخٌ كَبِيرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «ذَكِيٌّ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ أُخْتٌ كَبِيرَةٌ ______ .",
        "options": [
          "ذَكِيٌّ",
          "ذَكِيَّةٌ",
          "أَخٌ صَغِيرٌ",
          "وَالِدٌ"
        ],
        "correct": 1,
        "rule": "«أُخْتٌ كَبِيرَةٌ» muannas birlik bo'lgani uchun mos shakl «ذَكِيَّةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«أَخٌ كَبِيرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "uka / singil",
          "ota / ona (volid)",
          "aka / opa",
          "ota / ona"
        ],
        "correct": 2,
        "rule": "«أَخٌ كَبِيرٌ» so'zining lug'aviy ma'nosi — «aka / opa»."
      },
      {
        "id": 74,
        "q": "______ أُخْتٌ كَبِيرَةٌ ذَكِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُخْتٌ كَبِيرَةٌ ذَكِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ أَخٌ كَبِيرٌ ذَكِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَخٌ كَبِيرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ أُخْتٌ كَبِيرَةٌ ذَكِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُخْتٌ كَبِيرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ نُوحٌ، وَهٰذَا ______ ذَكِيٌّ.",
        "options": [
          "أُخْتٌ كَبِيرَةٌ",
          "أَخٌ صَغِيرٌ",
          "أَخٌ كَبِيرٌ",
          "ذَكِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «ذَكِيٌّ» muzakkar birlik bo'lgani uchun «أَخٌ كَبِيرٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "نُوحٌ وَرَحْمَةُ فِي ______ .",
        "options": [
          "ذَكِيٌّ",
          "ذَكِيَّةٌ",
          "أَخٌ صَغِيرٌ",
          "الْجَامِعَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْجَامِعَةِ» (universitet) keladi."
      },
      {
        "id": 79,
        "q": "«نَجْتَمِعُ مَعًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "يَوْمَ الْعُطْلَةِ",
          "كُلَّ أُسْبُوعٍ",
          "أُسْرَتِي الْكَرِيمَةِ",
          "وَهٰذِهِ أُمِّي"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «نَجْتَمِعُ مَعًا — يَوْمَ الْعُطْلَةِ» (Birga yig'ilamiz — dam olish kuni)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَخٌ كَبِيرٌ ذَكِيَّةٌ",
          "أُخْتٌ كَبِيرَةٌ ذَكِيَّةٌ",
          "أُخْتٌ كَبِيرَةٌ ذَكِيٌّ",
          "هِيَ أَخٌ كَبِيرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُخْتٌ كَبِيرَةٌ» bilan muannas shakl «ذَكِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ أَخٌ صَغِيرٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "وَالِدَةٌ",
          "أُمٌّ"
        ],
        "correct": 0,
        "rule": "«أَخٌ صَغِيرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَمِيلٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ أُخْتٌ صَغِيرَةٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "وَالِدٌ",
          "أَبٌ"
        ],
        "correct": 1,
        "rule": "«أُخْتٌ صَغِيرَةٌ» muannas birlik bo'lgani uchun mos shakl «جَمِيلَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«أَخٌ صَغِيرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ota / ona (volid)",
          "ota / ona",
          "uka / singil",
          "bobo / buvi"
        ],
        "correct": 2,
        "rule": "«أَخٌ صَغِيرٌ» so'zining lug'aviy ma'nosi — «uka / singil»."
      },
      {
        "id": 84,
        "q": "______ أُخْتٌ صَغِيرَةٌ جَمِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُخْتٌ صَغِيرَةٌ جَمِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ أَخٌ صَغِيرٌ جَمِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَخٌ صَغِيرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ أُخْتٌ صَغِيرَةٌ جَمِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُخْتٌ صَغِيرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ دَاوُدُ، وَهٰذَا ______ جَمِيلٌ.",
        "options": [
          "أُخْتٌ صَغِيرَةٌ",
          "وَالِدٌ",
          "أَخٌ صَغِيرٌ",
          "جَمِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَمِيلٌ» muzakkar birlik bo'lgani uchun «أَخٌ صَغِيرٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "دَاوُدُ وَبُشْرَى فِي ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "وَالِدٌ",
          "الْغُرْفَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْغُرْفَةِ» (xona) keladi."
      },
      {
        "id": 89,
        "q": "«أَزُورُ جَدِّي» iborasiga mos javob/davom qaysi?",
        "options": [
          "كُلَّ أُسْبُوعٍ",
          "أُسْرَتِي الْكَرِيمَةِ",
          "وَهٰذِهِ أُمِّي",
          "وَأُخْتٌ وَاحِدَةٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَزُورُ جَدِّي — كُلَّ أُسْبُوعٍ» (Bobomni ziyorat qilaman — har hafta)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَخٌ صَغِيرٌ جَمِيلَةٌ",
          "أُخْتٌ صَغِيرَةٌ جَمِيلَةٌ",
          "أُخْتٌ صَغِيرَةٌ جَمِيلٌ",
          "هِيَ أَخٌ صَغِيرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُخْتٌ صَغِيرَةٌ» bilan muannas shakl «جَمِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ وَالِدٌ ______ .",
        "options": [
          "كَرِيمٌ",
          "كَرِيمَةٌ",
          "أُمٌّ",
          "جَدَّةٌ"
        ],
        "correct": 0,
        "rule": "«وَالِدٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَرِيمٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ وَالِدَةٌ ______ .",
        "options": [
          "كَرِيمٌ",
          "كَرِيمَةٌ",
          "أَبٌ",
          "جَدٌّ"
        ],
        "correct": 1,
        "rule": "«وَالِدَةٌ» muannas birlik bo'lgani uchun mos shakl «كَرِيمَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«وَالِدٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ota / ona",
          "bobo / buvi",
          "ota / ona (volid)",
          "o'g'il / qiz"
        ],
        "correct": 2,
        "rule": "«وَالِدٌ» so'zining lug'aviy ma'nosi — «ota / ona (volid)»."
      },
      {
        "id": 94,
        "q": "______ وَالِدَةٌ كَرِيمَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«وَالِدَةٌ كَرِيمَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ وَالِدٌ كَرِيمٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«وَالِدٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ وَالِدَةٌ كَرِيمَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«وَالِدَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ مُوسَى، وَهٰذَا ______ كَرِيمٌ.",
        "options": [
          "وَالِدَةٌ",
          "أَبٌ",
          "وَالِدٌ",
          "كَرِيمَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَرِيمٌ» muzakkar birlik bo'lgani uchun «وَالِدٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "مُوسَى وَإِيمَانُ فِي ______ .",
        "options": [
          "كَرِيمٌ",
          "كَرِيمَةٌ",
          "أَبٌ",
          "الْمَكْتَبِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَكْتَبِ» (ofis) keladi."
      },
      {
        "id": 99,
        "q": "«هٰذِهِ صُورَةُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "أُسْرَتِي الْكَرِيمَةِ",
          "وَهٰذِهِ أُمِّي",
          "وَأُخْتٌ وَاحِدَةٌ",
          "وَسَعِيدَةٌ جِدًّا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «هٰذِهِ صُورَةُ — أُسْرَتِي الْكَرِيمَةِ» (Bu surat — hurmatli oilamning)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "وَالِدٌ كَرِيمَةٌ",
          "وَالِدَةٌ كَرِيمَةٌ",
          "وَالِدَةٌ كَرِيمٌ",
          "هِيَ وَالِدٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «وَالِدَةٌ» bilan muannas shakl «كَرِيمَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (ota / ona — muzakkar) va u uyda.",
        "ar": "هٰذَا أَبٌ وَهُوَ فِي الْبَيْتِ."
      },
      {
        "id": 2,
        "uz": "Bu (ota / ona — muannas) va u uyda.",
        "ar": "هٰذِهِ أُمٌّ وَهِيَ فِي الْبَيْتِ."
      },
      {
        "id": 3,
        "uz": "إِبْرَاهِيمُ (ota / ona) va u juda yaxshi.",
        "ar": "إِبْرَاهِيمُ أَبٌ وَهُوَ كَبِيرٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "سَارَةُ (ota / ona — muannas) va u uyda.",
        "ar": "سَارَةُ أُمٌّ كَبِيرَةٌ فِي الْبَيْتِ."
      },
      {
        "id": 5,
        "uz": "Men (ota / ona — muzakkar), sen esa (bobo / buvi — muannas).",
        "ar": "أَنَا أَبٌ، وَأَنْتِ جَدَّةٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) uyda, u (qiz) ham uyda.",
        "ar": "هُوَ فِي الْبَيْتِ، وَهِيَ فِي الْبَيْتِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Bu mening otam — va bu mening onam.",
        "ar": "هٰذَا أَبِي وَهٰذِهِ أُمِّي."
      },
      {
        "id": 8,
        "uz": "Bu ota / ona (muzakkar)mi? — Ha, bu ota / ona.",
        "ar": "هَلْ هٰذَا أَبٌ؟ — نَعَمْ، هٰذَا أَبٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) bobo / buvimi? — Yo'q, u (ota / ona).",
        "ar": "هَلْ هِيَ جَدَّةٌ؟ — لَا، هِيَ أُمٌّ."
      },
      {
        "id": 10,
        "uz": "إِبْرَاهِيمُ va سَارَةُ har kuni uyda.",
        "ar": "إِبْرَاهِيمُ وَسَارَةُ فِي الْبَيْتِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (bobo / buvi — muzakkar) va u qishloqda.",
        "ar": "هٰذَا جَدٌّ وَهُوَ فِي الْقَرْيَةِ."
      },
      {
        "id": 12,
        "uz": "Bu (bobo / buvi — muannas) va u qishloqda.",
        "ar": "هٰذِهِ جَدَّةٌ وَهِيَ فِي الْقَرْيَةِ."
      },
      {
        "id": 13,
        "uz": "مُحَمَّدٌ (bobo / buvi) va u juda yaxshi.",
        "ar": "مُحَمَّدٌ جَدٌّ وَهُوَ طَيِّبٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "هَاجَرُ (bobo / buvi — muannas) va u qishloqda.",
        "ar": "هَاجَرُ جَدَّةٌ طَيِّبَةٌ فِي الْقَرْيَةِ."
      },
      {
        "id": 15,
        "uz": "Men (bobo / buvi — muzakkar), sen esa (o'g'il / qiz — muannas).",
        "ar": "أَنَا جَدٌّ، وَأَنْتِ اِبْنَةٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) qishloqda, u (qiz) ham qishloqda.",
        "ar": "هُوَ فِي الْقَرْيَةِ، وَهِيَ فِي الْقَرْيَةِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Mening ikki akam bor — va bitta opam.",
        "ar": "لِي أَخَوَانِ وَأُخْتٌ وَاحِدَةٌ."
      },
      {
        "id": 18,
        "uz": "Bu bobo / buvi (muzakkar)mi? — Ha, bu bobo / buvi.",
        "ar": "هَلْ هٰذَا جَدٌّ؟ — نَعَمْ، هٰذَا جَدٌّ."
      },
      {
        "id": 19,
        "uz": "U (qiz) o'g'il / qizmi? — Yo'q, u (bobo / buvi).",
        "ar": "هَلْ هِيَ اِبْنَةٌ؟ — لَا، هِيَ جَدَّةٌ."
      },
      {
        "id": 20,
        "uz": "مُحَمَّدٌ va هَاجَرُ har kuni qishloqda.",
        "ar": "مُحَمَّدٌ وَهَاجَرُ فِي الْقَرْيَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (o'g'il / qiz — muzakkar) va u maktabda.",
        "ar": "هٰذَا اِبْنٌ وَهُوَ فِي الْمَدْرَسَةِ."
      },
      {
        "id": 22,
        "uz": "Bu (o'g'il / qiz — muannas) va u maktabda.",
        "ar": "هٰذِهِ اِبْنَةٌ وَهِيَ فِي الْمَدْرَسَةِ."
      },
      {
        "id": 23,
        "uz": "عَبْدُ اللَّهِ (o'g'il / qiz) va u juda yaxshi.",
        "ar": "عَبْدُ اللَّهِ اِبْنٌ وَهُوَ مُجْتَهِدٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "رُقَيَّةُ (o'g'il / qiz — muannas) va u maktabda.",
        "ar": "رُقَيَّةُ اِبْنَةٌ مُجْتَهِدَةٌ فِي الْمَدْرَسَةِ."
      },
      {
        "id": 25,
        "uz": "Men (o'g'il / qiz — muzakkar), sen esa (amaki / amma — muannas).",
        "ar": "أَنَا اِبْنٌ، وَأَنْتِ عَمَّةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) maktabda, u (qiz) ham maktabda.",
        "ar": "هُوَ فِي الْمَدْرَسَةِ، وَهِيَ فِي الْمَدْرَسَةِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Oilam katta — va juda baxtli.",
        "ar": "أُسْرَتِي كَبِيرَةٌ وَسَعِيدَةٌ جِدًّا."
      },
      {
        "id": 28,
        "uz": "Bu o'g'il / qiz (muzakkar)mi? — Ha, bu o'g'il / qiz.",
        "ar": "هَلْ هٰذَا اِبْنٌ؟ — نَعَمْ، هٰذَا اِبْنٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) amaki / ammami? — Yo'q, u (o'g'il / qiz).",
        "ar": "هَلْ هِيَ عَمَّةٌ؟ — لَا، هِيَ اِبْنَةٌ."
      },
      {
        "id": 30,
        "uz": "عَبْدُ اللَّهِ va رُقَيَّةُ har kuni maktabda.",
        "ar": "عَبْدُ اللَّهِ وَرُقَيَّةُ فِي الْمَدْرَسَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (amaki / amma — muzakkar) va u shaharda.",
        "ar": "هٰذَا عَمٌّ وَهُوَ فِي الْمَدِينَةِ."
      },
      {
        "id": 32,
        "uz": "Bu (amaki / amma — muannas) va u shaharda.",
        "ar": "هٰذِهِ عَمَّةٌ وَهِيَ فِي الْمَدِينَةِ."
      },
      {
        "id": 33,
        "uz": "مَحْمُودٌ (amaki / amma) va u juda yaxshi.",
        "ar": "مَحْمُودٌ عَمٌّ وَهُوَ نَشِيطٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "أَسْمَاءُ (amaki / amma — muannas) va u shaharda.",
        "ar": "أَسْمَاءُ عَمَّةٌ نَشِيطَةٌ فِي الْمَدِينَةِ."
      },
      {
        "id": 35,
        "uz": "Men (amaki / amma — muzakkar), sen esa (tog'a / xola — muannas).",
        "ar": "أَنَا عَمٌّ، وَأَنْتِ خَالَةٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) shaharda, u (qiz) ham shaharda.",
        "ar": "هُوَ فِي الْمَدِينَةِ، وَهِيَ فِي الْمَدِينَةِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Bobom yashaydi — qishloqda.",
        "ar": "جَدِّي يَسْكُنُ فِي الْقَرْيَةِ."
      },
      {
        "id": 38,
        "uz": "Bu amaki / amma (muzakkar)mi? — Ha, bu amaki / amma.",
        "ar": "هَلْ هٰذَا عَمٌّ؟ — نَعَمْ، هٰذَا عَمٌّ."
      },
      {
        "id": 39,
        "uz": "U (qiz) tog'a / xolami? — Yo'q, u (amaki / amma).",
        "ar": "هَلْ هِيَ خَالَةٌ؟ — لَا، هِيَ عَمَّةٌ."
      },
      {
        "id": 40,
        "uz": "مَحْمُودٌ va أَسْمَاءُ har kuni shaharda.",
        "ar": "مَحْمُودٌ وَأَسْمَاءُ فِي الْمَدِينَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (tog'a / xola — muzakkar) va u kompaniyada.",
        "ar": "هٰذَا خَالٌ وَهُوَ فِي الشَّرِكَةِ."
      },
      {
        "id": 42,
        "uz": "Bu (tog'a / xola — muannas) va u kompaniyada.",
        "ar": "هٰذِهِ خَالَةٌ وَهِيَ فِي الشَّرِكَةِ."
      },
      {
        "id": 43,
        "uz": "سُلَيْمَانُ (tog'a / xola) va u juda yaxshi.",
        "ar": "سُلَيْمَانُ خَالٌ وَهُوَ مَاهِرٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "حَفْصَةُ (tog'a / xola — muannas) va u kompaniyada.",
        "ar": "حَفْصَةُ خَالَةٌ مَاهِرَةٌ فِي الشَّرِكَةِ."
      },
      {
        "id": 45,
        "uz": "Men (tog'a / xola — muzakkar), sen esa (er / xotin — muannas).",
        "ar": "أَنَا خَالٌ، وَأَنْتِ زَوْجَةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) kompaniyada, u (qiz) ham kompaniyada.",
        "ar": "هُوَ فِي الشَّرِكَةِ، وَهِيَ فِي الشَّرِكَةِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Otam ishlaydi — muhandis bo'lib.",
        "ar": "أَبِي يَعْمَلُ مُهَنْدِسًا."
      },
      {
        "id": 48,
        "uz": "Bu tog'a / xola (muzakkar)mi? — Ha, bu tog'a / xola.",
        "ar": "هَلْ هٰذَا خَالٌ؟ — نَعَمْ، هٰذَا خَالٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) er / xotinmi? — Yo'q, u (tog'a / xola).",
        "ar": "هَلْ هِيَ زَوْجَةٌ؟ — لَا، هِيَ خَالَةٌ."
      },
      {
        "id": 50,
        "uz": "سُلَيْمَانُ va حَفْصَةُ har kuni kompaniyada.",
        "ar": "سُلَيْمَانُ وَحَفْصَةُ فِي الشَّرِكَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (er / xotin — muzakkar) va u shifoxonada.",
        "ar": "هٰذَا زَوْجٌ وَهُوَ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 52,
        "uz": "Bu (er / xotin — muannas) va u shifoxonada.",
        "ar": "هٰذِهِ زَوْجَةٌ وَهِيَ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 53,
        "uz": "يَعْقُوبُ (er / xotin) va u juda yaxshi.",
        "ar": "يَعْقُوبُ زَوْجٌ وَهُوَ لَطِيفٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "سُمَيَّةُ (er / xotin — muannas) va u shifoxonada.",
        "ar": "سُمَيَّةُ زَوْجَةٌ لَطِيفَةٌ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 55,
        "uz": "Men (er / xotin — muzakkar), sen esa (nabira (o'g'il / qiz) — muannas).",
        "ar": "أَنَا زَوْجٌ، وَأَنْتِ حَفِيدَةٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) shifoxonada, u (qiz) ham shifoxonada.",
        "ar": "هُوَ فِي الْمُسْتَشْفَى، وَهِيَ فِي الْمُسْتَشْفَى أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Onam uy bekasi — farzandlarini yaxshi ko'radi.",
        "ar": "أُمِّي رَبَّةُ بَيْتٍ تُحِبُّ أَوْلَادَهَا."
      },
      {
        "id": 58,
        "uz": "Bu er / xotin (muzakkar)mi? — Ha, bu er / xotin.",
        "ar": "هَلْ هٰذَا زَوْجٌ؟ — نَعَمْ، هٰذَا زَوْجٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) nabira (o'g'il / qiz)mi? — Yo'q, u (er / xotin).",
        "ar": "هَلْ هِيَ حَفِيدَةٌ؟ — لَا، هِيَ زَوْجَةٌ."
      },
      {
        "id": 60,
        "uz": "يَعْقُوبُ va سُمَيَّةُ har kuni shifoxonada.",
        "ar": "يَعْقُوبُ وَسُمَيَّةُ فِي الْمُسْتَشْفَى كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (nabira (o'g'il / qiz) — muzakkar) va u bog'da.",
        "ar": "هٰذَا حَفِيدٌ وَهُوَ فِي الْحَدِيقَةِ."
      },
      {
        "id": 62,
        "uz": "Bu (nabira (o'g'il / qiz) — muannas) va u bog'da.",
        "ar": "هٰذِهِ حَفِيدَةٌ وَهِيَ فِي الْحَدِيقَةِ."
      },
      {
        "id": 63,
        "uz": "إِسْمَاعِيلُ (nabira (o'g'il / qiz)) va u juda yaxshi.",
        "ar": "إِسْمَاعِيلُ حَفِيدٌ وَهُوَ صَغِيرٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "صَفِيَّةُ (nabira (o'g'il / qiz) — muannas) va u bog'da.",
        "ar": "صَفِيَّةُ حَفِيدَةٌ صَغِيرَةٌ فِي الْحَدِيقَةِ."
      },
      {
        "id": 65,
        "uz": "Men (nabira (o'g'il / qiz) — muzakkar), sen esa (aka / opa — muannas).",
        "ar": "أَنَا حَفِيدٌ، وَأَنْتِ أُخْتٌ كَبِيرَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) bog'da, u (qiz) ham bog'da.",
        "ar": "هُوَ فِي الْحَدِيقَةِ، وَهِيَ فِي الْحَدِيقَةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Nechta akangiz bor? — Uchta aka-ukam bor.",
        "ar": "كَمْ أَخًا لَكَ؟ لِي ثَلَاثَةُ إِخْوَةٍ."
      },
      {
        "id": 68,
        "uz": "Bu nabira (o'g'il / qiz) (muzakkar)mi? — Ha, bu nabira (o'g'il / qiz).",
        "ar": "هَلْ هٰذَا حَفِيدٌ؟ — نَعَمْ، هٰذَا حَفِيدٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) aka / opami? — Yo'q, u (nabira (o'g'il / qiz)).",
        "ar": "هَلْ هِيَ أُخْتٌ كَبِيرَةٌ؟ — لَا، هِيَ حَفِيدَةٌ."
      },
      {
        "id": 70,
        "uz": "إِسْمَاعِيلُ va صَفِيَّةُ har kuni bog'da.",
        "ar": "إِسْمَاعِيلُ وَصَفِيَّةُ فِي الْحَدِيقَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (aka / opa — muzakkar) va u universitetda.",
        "ar": "هٰذَا أَخٌ كَبِيرٌ وَهُوَ فِي الْجَامِعَةِ."
      },
      {
        "id": 72,
        "uz": "Bu (aka / opa — muannas) va u universitetda.",
        "ar": "هٰذِهِ أُخْتٌ كَبِيرَةٌ وَهِيَ فِي الْجَامِعَةِ."
      },
      {
        "id": 73,
        "uz": "نُوحٌ (aka / opa) va u juda yaxshi.",
        "ar": "نُوحٌ أَخٌ كَبِيرٌ وَهُوَ ذَكِيٌّ جِدًّا."
      },
      {
        "id": 74,
        "uz": "رَحْمَةُ (aka / opa — muannas) va u universitetda.",
        "ar": "رَحْمَةُ أُخْتٌ كَبِيرَةٌ ذَكِيَّةٌ فِي الْجَامِعَةِ."
      },
      {
        "id": 75,
        "uz": "Men (aka / opa — muzakkar), sen esa (uka / singil — muannas).",
        "ar": "أَنَا أَخٌ كَبِيرٌ، وَأَنْتِ أُخْتٌ صَغِيرَةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) universitetda, u (qiz) ham universitetda.",
        "ar": "هُوَ فِي الْجَامِعَةِ، وَهِيَ فِي الْجَامِعَةِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Birga yig'ilamiz — dam olish kuni.",
        "ar": "نَجْتَمِعُ مَعًا يَوْمَ الْعُطْلَةِ."
      },
      {
        "id": 78,
        "uz": "Bu aka / opa (muzakkar)mi? — Ha, bu aka / opa.",
        "ar": "هَلْ هٰذَا أَخٌ كَبِيرٌ؟ — نَعَمْ، هٰذَا أَخٌ كَبِيرٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) uka / singilmi? — Yo'q, u (aka / opa).",
        "ar": "هَلْ هِيَ أُخْتٌ صَغِيرَةٌ؟ — لَا، هِيَ أُخْتٌ كَبِيرَةٌ."
      },
      {
        "id": 80,
        "uz": "نُوحٌ va رَحْمَةُ har kuni universitetda.",
        "ar": "نُوحٌ وَرَحْمَةُ فِي الْجَامِعَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (uka / singil — muzakkar) va u xonada.",
        "ar": "هٰذَا أَخٌ صَغِيرٌ وَهُوَ فِي الْغُرْفَةِ."
      },
      {
        "id": 82,
        "uz": "Bu (uka / singil — muannas) va u xonada.",
        "ar": "هٰذِهِ أُخْتٌ صَغِيرَةٌ وَهِيَ فِي الْغُرْفَةِ."
      },
      {
        "id": 83,
        "uz": "دَاوُدُ (uka / singil) va u juda yaxshi.",
        "ar": "دَاوُدُ أَخٌ صَغِيرٌ وَهُوَ جَمِيلٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "بُشْرَى (uka / singil — muannas) va u xonada.",
        "ar": "بُشْرَى أُخْتٌ صَغِيرَةٌ جَمِيلَةٌ فِي الْغُرْفَةِ."
      },
      {
        "id": 85,
        "uz": "Men (uka / singil — muzakkar), sen esa (ota / ona (volid) — muannas).",
        "ar": "أَنَا أَخٌ صَغِيرٌ، وَأَنْتِ وَالِدَةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) xonada, u (qiz) ham xonada.",
        "ar": "هُوَ فِي الْغُرْفَةِ، وَهِيَ فِي الْغُرْفَةِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Bobomni ziyorat qilaman — har hafta.",
        "ar": "أَزُورُ جَدِّي كُلَّ أُسْبُوعٍ."
      },
      {
        "id": 88,
        "uz": "Bu uka / singil (muzakkar)mi? — Ha, bu uka / singil.",
        "ar": "هَلْ هٰذَا أَخٌ صَغِيرٌ؟ — نَعَمْ، هٰذَا أَخٌ صَغِيرٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) ota / ona (volid)mi? — Yo'q, u (uka / singil).",
        "ar": "هَلْ هِيَ وَالِدَةٌ؟ — لَا، هِيَ أُخْتٌ صَغِيرَةٌ."
      },
      {
        "id": 90,
        "uz": "دَاوُدُ va بُشْرَى har kuni xonada.",
        "ar": "دَاوُدُ وَبُشْرَى فِي الْغُرْفَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (ota / ona (volid) — muzakkar) va u ofisda.",
        "ar": "هٰذَا وَالِدٌ وَهُوَ فِي الْمَكْتَبِ."
      },
      {
        "id": 92,
        "uz": "Bu (ota / ona (volid) — muannas) va u ofisda.",
        "ar": "هٰذِهِ وَالِدَةٌ وَهِيَ فِي الْمَكْتَبِ."
      },
      {
        "id": 93,
        "uz": "مُوسَى (ota / ona (volid)) va u juda yaxshi.",
        "ar": "مُوسَى وَالِدٌ وَهُوَ كَرِيمٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "إِيمَانُ (ota / ona (volid) — muannas) va u ofisda.",
        "ar": "إِيمَانُ وَالِدَةٌ كَرِيمَةٌ فِي الْمَكْتَبِ."
      },
      {
        "id": 95,
        "uz": "Men (ota / ona (volid) — muzakkar), sen esa (ota / ona — muannas).",
        "ar": "أَنَا وَالِدٌ، وَأَنْتِ أُمٌّ."
      },
      {
        "id": 96,
        "uz": "U (yigit) ofisda, u (qiz) ham ofisda.",
        "ar": "هُوَ فِي الْمَكْتَبِ، وَهِيَ فِي الْمَكْتَبِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Bu surat — hurmatli oilamning.",
        "ar": "هٰذِهِ صُورَةُ أُسْرَتِي الْكَرِيمَةِ."
      },
      {
        "id": 98,
        "uz": "Bu ota / ona (volid) (muzakkar)mi? — Ha, bu ota / ona (volid).",
        "ar": "هَلْ هٰذَا وَالِدٌ؟ — نَعَمْ، هٰذَا وَالِدٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) ota / onami? — Yo'q, u (ota / ona (volid)).",
        "ar": "هَلْ هِيَ أُمٌّ؟ — لَا، هِيَ وَالِدَةٌ."
      },
      {
        "id": 100,
        "uz": "مُوسَى va إِيمَانُ har kuni ofisda.",
        "ar": "مُوسَى وَإِيمَانُ فِي الْمَكْتَبِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_3": {
    "title": "3-vahda: السَّكَنُ وَالْبَيْتُ (Turar joy va uy)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ بَيْتٌ ______ .",
        "options": [
          "وَاسِعٌ",
          "وَاسِعَةٌ",
          "غُرْفَةُ الْجُلُوسِ",
          "حَمَّامٌ"
        ],
        "correct": 0,
        "rule": "«بَيْتٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «وَاسِعٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ شَقَّةٌ ______ .",
        "options": [
          "وَاسِعٌ",
          "وَاسِعَةٌ",
          "غُرْفَةُ النَّوْمِ",
          "مَطْبَخٌ"
        ],
        "correct": 1,
        "rule": "«شَقَّةٌ» muannas birlik bo'lgani uchun mos shakl «وَاسِعَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«بَيْتٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "yotoqxona / mehmonxona",
          "oshxona / hammom",
          "uy / kvartira",
          "karavot / shkaf"
        ],
        "correct": 2,
        "rule": "«بَيْتٌ» so'zining lug'aviy ma'nosi — «uy / kvartira»."
      },
      {
        "id": 4,
        "q": "______ شَقَّةٌ وَاسِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«شَقَّةٌ وَاسِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ بَيْتٌ وَاسِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«بَيْتٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ شَقَّةٌ وَاسِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«شَقَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ عُثْمَانُ، وَهٰذَا ______ وَاسِعٌ.",
        "options": [
          "شَقَّةٌ",
          "غُرْفَةُ النَّوْمِ",
          "بَيْتٌ",
          "وَاسِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «وَاسِعٌ» muzakkar birlik bo'lgani uchun «بَيْتٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "عُثْمَانُ وَنَادِيَةُ فِي ______ .",
        "options": [
          "وَاسِعٌ",
          "وَاسِعَةٌ",
          "غُرْفَةُ النَّوْمِ",
          "الْحَيِّ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَيِّ» (mahalla) keladi."
      },
      {
        "id": 9,
        "q": "«أَسْكُنُ فِي شَقَّةٍ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الطَّابِقِ الثَّالِثِ",
          "أَرْبَعُ غُرَفٍ",
          "مِنَ الْمَسْجِدِ",
          "وَنَظِيفٌ جِدًّا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَسْكُنُ فِي شَقَّةٍ — فِي الطَّابِقِ الثَّالِثِ» (Kvartirada yashayman — uchinchi qavatda)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "بَيْتٌ وَاسِعَةٌ",
          "شَقَّةٌ وَاسِعَةٌ",
          "شَقَّةٌ وَاسِعٌ",
          "هِيَ بَيْتٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «شَقَّةٌ» bilan muannas shakl «وَاسِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ غُرْفَةُ النَّوْمِ ______ .",
        "options": [
          "نَظِيفٌ",
          "نَظِيفَةٌ",
          "حَمَّامٌ",
          "خِزَانَةٌ"
        ],
        "correct": 0,
        "rule": "«غُرْفَةُ النَّوْمِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «نَظِيفٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ غُرْفَةُ الْجُلُوسِ ______ .",
        "options": [
          "نَظِيفٌ",
          "نَظِيفَةٌ",
          "مَطْبَخٌ",
          "سَرِيرٌ"
        ],
        "correct": 1,
        "rule": "«غُرْفَةُ الْجُلُوسِ» muannas birlik bo'lgani uchun mos shakl «نَظِيفَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«غُرْفَةُ النَّوْمِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "oshxona / hammom",
          "karavot / shkaf",
          "yotoqxona / mehmonxona",
          "stol / stul"
        ],
        "correct": 2,
        "rule": "«غُرْفَةُ النَّوْمِ» so'zining lug'aviy ma'nosi — «yotoqxona / mehmonxona»."
      },
      {
        "id": 14,
        "q": "______ غُرْفَةُ الْجُلُوسِ نَظِيفَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«غُرْفَةُ الْجُلُوسِ نَظِيفَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ غُرْفَةُ النَّوْمِ نَظِيفٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«غُرْفَةُ النَّوْمِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ غُرْفَةُ الْجُلُوسِ نَظِيفَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«غُرْفَةُ الْجُلُوسِ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ حَمْزَةُ، وَهٰذَا ______ نَظِيفٌ.",
        "options": [
          "غُرْفَةُ الْجُلُوسِ",
          "مَطْبَخٌ",
          "غُرْفَةُ النَّوْمِ",
          "نَظِيفَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «نَظِيفٌ» muzakkar birlik bo'lgani uchun «غُرْفَةُ النَّوْمِ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "حَمْزَةُ وَسَمِيرَةُ فِي ______ .",
        "options": [
          "نَظِيفٌ",
          "نَظِيفَةٌ",
          "مَطْبَخٌ",
          "الطَّابِقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الطَّابِقِ» (qavat) keladi."
      },
      {
        "id": 19,
        "q": "«فِي الْبَيْتِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَرْبَعُ غُرَفٍ",
          "مِنَ الْمَسْجِدِ",
          "وَنَظِيفٌ جِدًّا",
          "سَرِيرٌ وَمَكْتَبٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «فِي الْبَيْتِ — أَرْبَعُ غُرَفٍ» (Uyda bor — to'rtta xona)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "غُرْفَةُ النَّوْمِ نَظِيفَةٌ",
          "غُرْفَةُ الْجُلُوسِ نَظِيفَةٌ",
          "غُرْفَةُ الْجُلُوسِ نَظِيفٌ",
          "هِيَ غُرْفَةُ النَّوْمِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «غُرْفَةُ الْجُلُوسِ» bilan muannas shakl «نَظِيفَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ مَطْبَخٌ ______ .",
        "options": [
          "مُرَتَّبٌ",
          "مُرَتَّبَةٌ",
          "خِزَانَةٌ",
          "كُرْسِيٌّ"
        ],
        "correct": 0,
        "rule": "«مَطْبَخٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُرَتَّبٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ حَمَّامٌ ______ .",
        "options": [
          "مُرَتَّبٌ",
          "مُرَتَّبَةٌ",
          "سَرِيرٌ",
          "طَاوِلَةٌ"
        ],
        "correct": 1,
        "rule": "«حَمَّامٌ» muannas birlik bo'lgani uchun mos shakl «مُرَتَّبَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«مَطْبَخٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "karavot / shkaf",
          "stol / stul",
          "oshxona / hammom",
          "deraza / eshik"
        ],
        "correct": 2,
        "rule": "«مَطْبَخٌ» so'zining lug'aviy ma'nosi — «oshxona / hammom»."
      },
      {
        "id": 24,
        "q": "______ حَمَّامٌ مُرَتَّبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَمَّامٌ مُرَتَّبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ مَطْبَخٌ مُرَتَّبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مَطْبَخٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ حَمَّامٌ مُرَتَّبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَمَّامٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ زَيْدٌ، وَهٰذَا ______ مُرَتَّبٌ.",
        "options": [
          "حَمَّامٌ",
          "سَرِيرٌ",
          "مَطْبَخٌ",
          "مُرَتَّبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُرَتَّبٌ» muzakkar birlik bo'lgani uchun «مَطْبَخٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "زَيْدٌ وَكَرِيمَةُ فِي ______ .",
        "options": [
          "مُرَتَّبٌ",
          "مُرَتَّبَةٌ",
          "سَرِيرٌ",
          "الشَّارِعِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الشَّارِعِ» (ko'cha) keladi."
      },
      {
        "id": 29,
        "q": "«بَيْتِي قَرِيبٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مِنَ الْمَسْجِدِ",
          "وَنَظِيفٌ جِدًّا",
          "سَرِيرٌ وَمَكْتَبٌ",
          "وَفِيهِ ثَلَّاجَةٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «بَيْتِي قَرِيبٌ — مِنَ الْمَسْجِدِ» (Uyim yaqin — masjidga)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مَطْبَخٌ مُرَتَّبَةٌ",
          "حَمَّامٌ مُرَتَّبَةٌ",
          "حَمَّامٌ مُرَتَّبٌ",
          "هِيَ مَطْبَخٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَمَّامٌ» bilan muannas shakl «مُرَتَّبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ سَرِيرٌ ______ .",
        "options": [
          "جَدِيدٌ",
          "جَدِيدَةٌ",
          "كُرْسِيٌّ",
          "بَابٌ"
        ],
        "correct": 0,
        "rule": "«سَرِيرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَدِيدٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ خِزَانَةٌ ______ .",
        "options": [
          "جَدِيدٌ",
          "جَدِيدَةٌ",
          "طَاوِلَةٌ",
          "نَافِذَةٌ"
        ],
        "correct": 1,
        "rule": "«خِزَانَةٌ» muannas birlik bo'lgani uchun mos shakl «جَدِيدَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«سَرِيرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "stol / stul",
          "deraza / eshik",
          "karavot / shkaf",
          "muzlatkich / kir mashina"
        ],
        "correct": 2,
        "rule": "«سَرِيرٌ» so'zining lug'aviy ma'nosi — «karavot / shkaf»."
      },
      {
        "id": 34,
        "q": "______ خِزَانَةٌ جَدِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«خِزَانَةٌ جَدِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ سَرِيرٌ جَدِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَرِيرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ خِزَانَةٌ جَدِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«خِزَانَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ أَنَسٌ، وَهٰذَا ______ جَدِيدٌ.",
        "options": [
          "خِزَانَةٌ",
          "طَاوِلَةٌ",
          "سَرِيرٌ",
          "جَدِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَدِيدٌ» muzakkar birlik bo'lgani uchun «سَرِيرٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "أَنَسٌ وَجَمِيلَةُ فِي ______ .",
        "options": [
          "جَدِيدٌ",
          "جَدِيدَةٌ",
          "طَاوِلَةٌ",
          "الْغُرْفَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْغُرْفَةِ» (xona) keladi."
      },
      {
        "id": 39,
        "q": "«الْحَيُّ هَادِئٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَنَظِيفٌ جِدًّا",
          "سَرِيرٌ وَمَكْتَبٌ",
          "وَفِيهِ ثَلَّاجَةٌ",
          "أَسْكُنُ فِي حَيِّ السَّلَامِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْحَيُّ هَادِئٌ — وَنَظِيفٌ جِدًّا» (Mahalla tinch — va juda toza)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَرِيرٌ جَدِيدَةٌ",
          "خِزَانَةٌ جَدِيدَةٌ",
          "خِزَانَةٌ جَدِيدٌ",
          "هِيَ سَرِيرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «خِزَانَةٌ» bilan muannas shakl «جَدِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ طَاوِلَةٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "بَابٌ",
          "غَسَّالَةٌ"
        ],
        "correct": 0,
        "rule": "«طَاوِلَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَمِيلٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ كُرْسِيٌّ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "نَافِذَةٌ",
          "ثَلَّاجَةٌ"
        ],
        "correct": 1,
        "rule": "«كُرْسِيٌّ» muannas birlik bo'lgani uchun mos shakl «جَمِيلَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«طَاوِلَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "deraza / eshik",
          "muzlatkich / kir mashina",
          "stol / stul",
          "gilam / parda"
        ],
        "correct": 2,
        "rule": "«طَاوِلَةٌ» so'zining lug'aviy ma'nosi — «stol / stul»."
      },
      {
        "id": 44,
        "q": "______ كُرْسِيٌّ جَمِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«كُرْسِيٌّ جَمِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ طَاوِلَةٌ جَمِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَاوِلَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ كُرْسِيٌّ جَمِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«كُرْسِيٌّ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ مُعَاذٌ، وَهٰذَا ______ جَمِيلٌ.",
        "options": [
          "كُرْسِيٌّ",
          "نَافِذَةٌ",
          "طَاوِلَةٌ",
          "جَمِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَمِيلٌ» muzakkar birlik bo'lgani uchun «طَاوِلَةٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "مُعَاذٌ وَحَلِيمَةُ فِي ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "نَافِذَةٌ",
          "الْمَطْبَخِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَطْبَخِ» (oshxona) keladi."
      },
      {
        "id": 49,
        "q": "«فِي غُرْفَتِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "سَرِيرٌ وَمَكْتَبٌ",
          "وَفِيهِ ثَلَّاجَةٌ",
          "أَسْكُنُ فِي حَيِّ السَّلَامِ",
          "حَدِيقَةٌ جَمِيلَةٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «فِي غُرْفَتِي — سَرِيرٌ وَمَكْتَبٌ» (Xonamda bor — karavot va yozuv stoli)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَاوِلَةٌ جَمِيلَةٌ",
          "كُرْسِيٌّ جَمِيلَةٌ",
          "كُرْسِيٌّ جَمِيلٌ",
          "هِيَ طَاوِلَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «كُرْسِيٌّ» bilan muannas shakl «جَمِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ نَافِذَةٌ ______ .",
        "options": [
          "مَفْتُوحٌ",
          "مَفْتُوحَةٌ",
          "غَسَّالَةٌ",
          "سِتَارَةٌ"
        ],
        "correct": 0,
        "rule": "«نَافِذَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَفْتُوحٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ بَابٌ ______ .",
        "options": [
          "مَفْتُوحٌ",
          "مَفْتُوحَةٌ",
          "ثَلَّاجَةٌ",
          "سَجَّادَةٌ"
        ],
        "correct": 1,
        "rule": "«بَابٌ» muannas birlik bo'lgani uchun mos shakl «مَفْتُوحَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«نَافِذَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "muzlatkich / kir mashina",
          "gilam / parda",
          "deraza / eshik",
          "divan / ko'zgu"
        ],
        "correct": 2,
        "rule": "«نَافِذَةٌ» so'zining lug'aviy ma'nosi — «deraza / eshik»."
      },
      {
        "id": 54,
        "q": "______ بَابٌ مَفْتُوحَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«بَابٌ مَفْتُوحَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ نَافِذَةٌ مَفْتُوحٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«نَافِذَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ بَابٌ مَفْتُوحَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«بَابٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ سَالِمٌ، وَهٰذَا ______ مَفْتُوحٌ.",
        "options": [
          "بَابٌ",
          "ثَلَّاجَةٌ",
          "نَافِذَةٌ",
          "مَفْتُوحَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَفْتُوحٌ» muzakkar birlik bo'lgani uchun «نَافِذَةٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "سَالِمٌ وَرَشِيدَةُ فِي ______ .",
        "options": [
          "مَفْتُوحٌ",
          "مَفْتُوحَةٌ",
          "ثَلَّاجَةٌ",
          "الْبَيْتِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْبَيْتِ» (uy) keladi."
      },
      {
        "id": 59,
        "q": "«الْمَطْبَخُ وَاسِعٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَفِيهِ ثَلَّاجَةٌ",
          "أَسْكُنُ فِي حَيِّ السَّلَامِ",
          "حَدِيقَةٌ جَمِيلَةٌ",
          "مَفْتُوحَةٌ صَبَاحًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْمَطْبَخُ وَاسِعٌ — وَفِيهِ ثَلَّاجَةٌ» (Oshxona keng — va unda muzlatkich bor)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "نَافِذَةٌ مَفْتُوحَةٌ",
          "بَابٌ مَفْتُوحَةٌ",
          "بَابٌ مَفْتُوحٌ",
          "هِيَ نَافِذَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «بَابٌ» bilan muannas shakl «مَفْتُوحَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ ثَلَّاجَةٌ ______ .",
        "options": [
          "حَدِيثٌ",
          "حَدِيثَةٌ",
          "سِتَارَةٌ",
          "مِرْآةٌ"
        ],
        "correct": 0,
        "rule": "«ثَلَّاجَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «حَدِيثٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ غَسَّالَةٌ ______ .",
        "options": [
          "حَدِيثٌ",
          "حَدِيثَةٌ",
          "سَجَّادَةٌ",
          "أَرِيكَةٌ"
        ],
        "correct": 1,
        "rule": "«غَسَّالَةٌ» muannas birlik bo'lgani uchun mos shakl «حَدِيثَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«ثَلَّاجَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "gilam / parda",
          "divan / ko'zgu",
          "muzlatkich / kir mashina",
          "bog' / balkon"
        ],
        "correct": 2,
        "rule": "«ثَلَّاجَةٌ» so'zining lug'aviy ma'nosi — «muzlatkich / kir mashina»."
      },
      {
        "id": 64,
        "q": "______ غَسَّالَةٌ حَدِيثَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«غَسَّالَةٌ حَدِيثَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ ثَلَّاجَةٌ حَدِيثٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«ثَلَّاجَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ غَسَّالَةٌ حَدِيثَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«غَسَّالَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ نَاصِرٌ، وَهٰذَا ______ حَدِيثٌ.",
        "options": [
          "غَسَّالَةٌ",
          "سَجَّادَةٌ",
          "ثَلَّاجَةٌ",
          "حَدِيثَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «حَدِيثٌ» muzakkar birlik bo'lgani uchun «ثَلَّاجَةٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "نَاصِرٌ وَلَطِيفَةُ فِي ______ .",
        "options": [
          "حَدِيثٌ",
          "حَدِيثَةٌ",
          "سَجَّادَةٌ",
          "الْمَنْزِلِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَنْزِلِ» (xonadon) keladi."
      },
      {
        "id": 69,
        "q": "«أَيْنَ تَسْكُنُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَسْكُنُ فِي حَيِّ السَّلَامِ",
          "حَدِيقَةٌ جَمِيلَةٌ",
          "مَفْتُوحَةٌ صَبَاحًا",
          "كُلَّ يَوْمٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَيْنَ تَسْكُنُ؟ — أَسْكُنُ فِي حَيِّ السَّلَامِ» (Qayerda yashaysiz? — Salom mahallasida yashayman)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "ثَلَّاجَةٌ حَدِيثَةٌ",
          "غَسَّالَةٌ حَدِيثَةٌ",
          "غَسَّالَةٌ حَدِيثٌ",
          "هِيَ ثَلَّاجَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «غَسَّالَةٌ» bilan muannas shakl «حَدِيثَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ سَجَّادَةٌ ______ .",
        "options": [
          "مُلَوَّنٌ",
          "مُلَوَّنَةٌ",
          "مِرْآةٌ",
          "شُرْفَةٌ"
        ],
        "correct": 0,
        "rule": "«سَجَّادَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُلَوَّنٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ سِتَارَةٌ ______ .",
        "options": [
          "مُلَوَّنٌ",
          "مُلَوَّنَةٌ",
          "أَرِيكَةٌ",
          "حَدِيقَةٌ"
        ],
        "correct": 1,
        "rule": "«سِتَارَةٌ» muannas birlik bo'lgani uchun mos shakl «مُلَوَّنَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«سَجَّادَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "divan / ko'zgu",
          "bog' / balkon",
          "gilam / parda",
          "uy / kvartira"
        ],
        "correct": 2,
        "rule": "«سَجَّادَةٌ» so'zining lug'aviy ma'nosi — «gilam / parda»."
      },
      {
        "id": 74,
        "q": "______ سِتَارَةٌ مُلَوَّنَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«سِتَارَةٌ مُلَوَّنَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ سَجَّادَةٌ مُلَوَّنٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَجَّادَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ سِتَارَةٌ مُلَوَّنَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«سِتَارَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ فَيْصَلٌ، وَهٰذَا ______ مُلَوَّنٌ.",
        "options": [
          "سِتَارَةٌ",
          "أَرِيكَةٌ",
          "سَجَّادَةٌ",
          "مُلَوَّنَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُلَوَّنٌ» muzakkar birlik bo'lgani uchun «سَجَّادَةٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "فَيْصَلٌ وَمُنَى فِي ______ .",
        "options": [
          "مُلَوَّنٌ",
          "مُلَوَّنَةٌ",
          "أَرِيكَةٌ",
          "الصَّالَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصَّالَةِ» (zal) keladi."
      },
      {
        "id": 79,
        "q": "«بِجِوَارِ الْبَيْتِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "حَدِيقَةٌ جَمِيلَةٌ",
          "مَفْتُوحَةٌ صَبَاحًا",
          "كُلَّ يَوْمٍ",
          "فِي الطَّابِقِ الثَّالِثِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «بِجِوَارِ الْبَيْتِ — حَدِيقَةٌ جَمِيلَةٌ» (Uyning yonida — chiroyli bog' bor)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَجَّادَةٌ مُلَوَّنَةٌ",
          "سِتَارَةٌ مُلَوَّنَةٌ",
          "سِتَارَةٌ مُلَوَّنٌ",
          "هِيَ سَجَّادَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «سِتَارَةٌ» bilan muannas shakl «مُلَوَّنَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ أَرِيكَةٌ ______ .",
        "options": [
          "مُرِيحٌ",
          "مُرِيحَةٌ",
          "شُرْفَةٌ",
          "شَقَّةٌ"
        ],
        "correct": 0,
        "rule": "«أَرِيكَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُرِيحٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ مِرْآةٌ ______ .",
        "options": [
          "مُرِيحٌ",
          "مُرِيحَةٌ",
          "حَدِيقَةٌ",
          "بَيْتٌ"
        ],
        "correct": 1,
        "rule": "«مِرْآةٌ» muannas birlik bo'lgani uchun mos shakl «مُرِيحَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«أَرِيكَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bog' / balkon",
          "uy / kvartira",
          "divan / ko'zgu",
          "yotoqxona / mehmonxona"
        ],
        "correct": 2,
        "rule": "«أَرِيكَةٌ» so'zining lug'aviy ma'nosi — «divan / ko'zgu»."
      },
      {
        "id": 84,
        "q": "______ مِرْآةٌ مُرِيحَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مِرْآةٌ مُرِيحَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ أَرِيكَةٌ مُرِيحٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَرِيكَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ مِرْآةٌ مُرِيحَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مِرْآةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ مَاجِدٌ، وَهٰذَا ______ مُرِيحٌ.",
        "options": [
          "مِرْآةٌ",
          "حَدِيقَةٌ",
          "أَرِيكَةٌ",
          "مُرِيحَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُرِيحٌ» muzakkar birlik bo'lgani uchun «أَرِيكَةٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "مَاجِدٌ وَسُعَادُ فِي ______ .",
        "options": [
          "مُرِيحٌ",
          "مُرِيحَةٌ",
          "حَدِيقَةٌ",
          "الْحَمَّامِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَمَّامِ» (hammom) keladi."
      },
      {
        "id": 89,
        "q": "«نَافِذَةُ الْغُرْفَةِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مَفْتُوحَةٌ صَبَاحًا",
          "كُلَّ يَوْمٍ",
          "فِي الطَّابِقِ الثَّالِثِ",
          "أَرْبَعُ غُرَفٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «نَافِذَةُ الْغُرْفَةِ — مَفْتُوحَةٌ صَبَاحًا» (Xona derazasi — ertalab ochiq)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَرِيكَةٌ مُرِيحَةٌ",
          "مِرْآةٌ مُرِيحَةٌ",
          "مِرْآةٌ مُرِيحٌ",
          "هِيَ أَرِيكَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مِرْآةٌ» bilan muannas shakl «مُرِيحَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ حَدِيقَةٌ ______ .",
        "options": [
          "قَرِيبٌ",
          "قَرِيبَةٌ",
          "شَقَّةٌ",
          "غُرْفَةُ الْجُلُوسِ"
        ],
        "correct": 0,
        "rule": "«حَدِيقَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «قَرِيبٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ شُرْفَةٌ ______ .",
        "options": [
          "قَرِيبٌ",
          "قَرِيبَةٌ",
          "بَيْتٌ",
          "غُرْفَةُ النَّوْمِ"
        ],
        "correct": 1,
        "rule": "«شُرْفَةٌ» muannas birlik bo'lgani uchun mos shakl «قَرِيبَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«حَدِيقَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "uy / kvartira",
          "yotoqxona / mehmonxona",
          "bog' / balkon",
          "oshxona / hammom"
        ],
        "correct": 2,
        "rule": "«حَدِيقَةٌ» so'zining lug'aviy ma'nosi — «bog' / balkon»."
      },
      {
        "id": 94,
        "q": "______ شُرْفَةٌ قَرِيبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«شُرْفَةٌ قَرِيبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ حَدِيقَةٌ قَرِيبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَدِيقَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ شُرْفَةٌ قَرِيبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«شُرْفَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ رَاشِدٌ، وَهٰذَا ______ قَرِيبٌ.",
        "options": [
          "شُرْفَةٌ",
          "بَيْتٌ",
          "حَدِيقَةٌ",
          "قَرِيبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «قَرِيبٌ» muzakkar birlik bo'lgani uchun «حَدِيقَةٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "رَاشِدٌ وَوفاء فِي ______ .",
        "options": [
          "قَرِيبٌ",
          "قَرِيبَةٌ",
          "بَيْتٌ",
          "الْعِمَارَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعِمَارَةِ» (bino) keladi."
      },
      {
        "id": 99,
        "q": "«أُرَتِّبُ غُرْفَتِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "كُلَّ يَوْمٍ",
          "فِي الطَّابِقِ الثَّالِثِ",
          "أَرْبَعُ غُرَفٍ",
          "مِنَ الْمَسْجِدِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُرَتِّبُ غُرْفَتِي — كُلَّ يَوْمٍ» (Xonamni tartiblayman — har kuni)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَدِيقَةٌ قَرِيبَةٌ",
          "شُرْفَةٌ قَرِيبَةٌ",
          "شُرْفَةٌ قَرِيبٌ",
          "هِيَ حَدِيقَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «شُرْفَةٌ» bilan muannas shakl «قَرِيبَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (uy / kvartira — muzakkar) va u mahallada.",
        "ar": "هٰذَا بَيْتٌ وَهُوَ فِي الْحَيِّ."
      },
      {
        "id": 2,
        "uz": "Bu (uy / kvartira — muannas) va u mahallada.",
        "ar": "هٰذِهِ شَقَّةٌ وَهِيَ فِي الْحَيِّ."
      },
      {
        "id": 3,
        "uz": "عُثْمَانُ (uy / kvartira) va u juda yaxshi.",
        "ar": "عُثْمَانُ بَيْتٌ وَهُوَ وَاسِعٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "نَادِيَةُ (uy / kvartira — muannas) va u mahallada.",
        "ar": "نَادِيَةُ شَقَّةٌ وَاسِعَةٌ فِي الْحَيِّ."
      },
      {
        "id": 5,
        "uz": "Men (uy / kvartira — muzakkar), sen esa (yotoqxona / mehmonxona — muannas).",
        "ar": "أَنَا بَيْتٌ، وَأَنْتِ غُرْفَةُ الْجُلُوسِ."
      },
      {
        "id": 6,
        "uz": "U (yigit) mahallada, u (qiz) ham mahallada.",
        "ar": "هُوَ فِي الْحَيِّ، وَهِيَ فِي الْحَيِّ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Kvartirada yashayman — uchinchi qavatda.",
        "ar": "أَسْكُنُ فِي شَقَّةٍ فِي الطَّابِقِ الثَّالِثِ."
      },
      {
        "id": 8,
        "uz": "Bu uy / kvartira (muzakkar)mi? — Ha, bu uy / kvartira.",
        "ar": "هَلْ هٰذَا بَيْتٌ؟ — نَعَمْ، هٰذَا بَيْتٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) yotoqxona / mehmonxonami? — Yo'q, u (uy / kvartira).",
        "ar": "هَلْ هِيَ غُرْفَةُ الْجُلُوسِ؟ — لَا، هِيَ شَقَّةٌ."
      },
      {
        "id": 10,
        "uz": "عُثْمَانُ va نَادِيَةُ har kuni mahallada.",
        "ar": "عُثْمَانُ وَنَادِيَةُ فِي الْحَيِّ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (yotoqxona / mehmonxona — muzakkar) va u qavatda.",
        "ar": "هٰذَا غُرْفَةُ النَّوْمِ وَهُوَ فِي الطَّابِقِ."
      },
      {
        "id": 12,
        "uz": "Bu (yotoqxona / mehmonxona — muannas) va u qavatda.",
        "ar": "هٰذِهِ غُرْفَةُ الْجُلُوسِ وَهِيَ فِي الطَّابِقِ."
      },
      {
        "id": 13,
        "uz": "حَمْزَةُ (yotoqxona / mehmonxona) va u juda yaxshi.",
        "ar": "حَمْزَةُ غُرْفَةُ النَّوْمِ وَهُوَ نَظِيفٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "سَمِيرَةُ (yotoqxona / mehmonxona — muannas) va u qavatda.",
        "ar": "سَمِيرَةُ غُرْفَةُ الْجُلُوسِ نَظِيفَةٌ فِي الطَّابِقِ."
      },
      {
        "id": 15,
        "uz": "Men (yotoqxona / mehmonxona — muzakkar), sen esa (oshxona / hammom — muannas).",
        "ar": "أَنَا غُرْفَةُ النَّوْمِ، وَأَنْتِ حَمَّامٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) qavatda, u (qiz) ham qavatda.",
        "ar": "هُوَ فِي الطَّابِقِ، وَهِيَ فِي الطَّابِقِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Uyda bor — to'rtta xona.",
        "ar": "فِي الْبَيْتِ أَرْبَعُ غُرَفٍ."
      },
      {
        "id": 18,
        "uz": "Bu yotoqxona / mehmonxona (muzakkar)mi? — Ha, bu yotoqxona / mehmonxona.",
        "ar": "هَلْ هٰذَا غُرْفَةُ النَّوْمِ؟ — نَعَمْ، هٰذَا غُرْفَةُ النَّوْمِ."
      },
      {
        "id": 19,
        "uz": "U (qiz) oshxona / hammommi? — Yo'q, u (yotoqxona / mehmonxona).",
        "ar": "هَلْ هِيَ حَمَّامٌ؟ — لَا، هِيَ غُرْفَةُ الْجُلُوسِ."
      },
      {
        "id": 20,
        "uz": "حَمْزَةُ va سَمِيرَةُ har kuni qavatda.",
        "ar": "حَمْزَةُ وَسَمِيرَةُ فِي الطَّابِقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (oshxona / hammom — muzakkar) va u ko'chada.",
        "ar": "هٰذَا مَطْبَخٌ وَهُوَ فِي الشَّارِعِ."
      },
      {
        "id": 22,
        "uz": "Bu (oshxona / hammom — muannas) va u ko'chada.",
        "ar": "هٰذِهِ حَمَّامٌ وَهِيَ فِي الشَّارِعِ."
      },
      {
        "id": 23,
        "uz": "زَيْدٌ (oshxona / hammom) va u juda yaxshi.",
        "ar": "زَيْدٌ مَطْبَخٌ وَهُوَ مُرَتَّبٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "كَرِيمَةُ (oshxona / hammom — muannas) va u ko'chada.",
        "ar": "كَرِيمَةُ حَمَّامٌ مُرَتَّبَةٌ فِي الشَّارِعِ."
      },
      {
        "id": 25,
        "uz": "Men (oshxona / hammom — muzakkar), sen esa (karavot / shkaf — muannas).",
        "ar": "أَنَا مَطْبَخٌ، وَأَنْتِ خِزَانَةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) ko'chada, u (qiz) ham ko'chada.",
        "ar": "هُوَ فِي الشَّارِعِ، وَهِيَ فِي الشَّارِعِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Uyim yaqin — masjidga.",
        "ar": "بَيْتِي قَرِيبٌ مِنَ الْمَسْجِدِ."
      },
      {
        "id": 28,
        "uz": "Bu oshxona / hammom (muzakkar)mi? — Ha, bu oshxona / hammom.",
        "ar": "هَلْ هٰذَا مَطْبَخٌ؟ — نَعَمْ، هٰذَا مَطْبَخٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) karavot / shkafmi? — Yo'q, u (oshxona / hammom).",
        "ar": "هَلْ هِيَ خِزَانَةٌ؟ — لَا، هِيَ حَمَّامٌ."
      },
      {
        "id": 30,
        "uz": "زَيْدٌ va كَرِيمَةُ har kuni ko'chada.",
        "ar": "زَيْدٌ وَكَرِيمَةُ فِي الشَّارِعِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (karavot / shkaf — muzakkar) va u xonada.",
        "ar": "هٰذَا سَرِيرٌ وَهُوَ فِي الْغُرْفَةِ."
      },
      {
        "id": 32,
        "uz": "Bu (karavot / shkaf — muannas) va u xonada.",
        "ar": "هٰذِهِ خِزَانَةٌ وَهِيَ فِي الْغُرْفَةِ."
      },
      {
        "id": 33,
        "uz": "أَنَسٌ (karavot / shkaf) va u juda yaxshi.",
        "ar": "أَنَسٌ سَرِيرٌ وَهُوَ جَدِيدٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "جَمِيلَةُ (karavot / shkaf — muannas) va u xonada.",
        "ar": "جَمِيلَةُ خِزَانَةٌ جَدِيدَةٌ فِي الْغُرْفَةِ."
      },
      {
        "id": 35,
        "uz": "Men (karavot / shkaf — muzakkar), sen esa (stol / stul — muannas).",
        "ar": "أَنَا سَرِيرٌ، وَأَنْتِ كُرْسِيٌّ."
      },
      {
        "id": 36,
        "uz": "U (yigit) xonada, u (qiz) ham xonada.",
        "ar": "هُوَ فِي الْغُرْفَةِ، وَهِيَ فِي الْغُرْفَةِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Mahalla tinch — va juda toza.",
        "ar": "الْحَيُّ هَادِئٌ وَنَظِيفٌ جِدًّا."
      },
      {
        "id": 38,
        "uz": "Bu karavot / shkaf (muzakkar)mi? — Ha, bu karavot / shkaf.",
        "ar": "هَلْ هٰذَا سَرِيرٌ؟ — نَعَمْ، هٰذَا سَرِيرٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) stol / stulmi? — Yo'q, u (karavot / shkaf).",
        "ar": "هَلْ هِيَ كُرْسِيٌّ؟ — لَا، هِيَ خِزَانَةٌ."
      },
      {
        "id": 40,
        "uz": "أَنَسٌ va جَمِيلَةُ har kuni xonada.",
        "ar": "أَنَسٌ وَجَمِيلَةُ فِي الْغُرْفَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (stol / stul — muzakkar) va u oshxonada.",
        "ar": "هٰذَا طَاوِلَةٌ وَهُوَ فِي الْمَطْبَخِ."
      },
      {
        "id": 42,
        "uz": "Bu (stol / stul — muannas) va u oshxonada.",
        "ar": "هٰذِهِ كُرْسِيٌّ وَهِيَ فِي الْمَطْبَخِ."
      },
      {
        "id": 43,
        "uz": "مُعَاذٌ (stol / stul) va u juda yaxshi.",
        "ar": "مُعَاذٌ طَاوِلَةٌ وَهُوَ جَمِيلٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "حَلِيمَةُ (stol / stul — muannas) va u oshxonada.",
        "ar": "حَلِيمَةُ كُرْسِيٌّ جَمِيلَةٌ فِي الْمَطْبَخِ."
      },
      {
        "id": 45,
        "uz": "Men (stol / stul — muzakkar), sen esa (deraza / eshik — muannas).",
        "ar": "أَنَا طَاوِلَةٌ، وَأَنْتِ بَابٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) oshxonada, u (qiz) ham oshxonada.",
        "ar": "هُوَ فِي الْمَطْبَخِ، وَهِيَ فِي الْمَطْبَخِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Xonamda bor — karavot va yozuv stoli.",
        "ar": "فِي غُرْفَتِي سَرِيرٌ وَمَكْتَبٌ."
      },
      {
        "id": 48,
        "uz": "Bu stol / stul (muzakkar)mi? — Ha, bu stol / stul.",
        "ar": "هَلْ هٰذَا طَاوِلَةٌ؟ — نَعَمْ، هٰذَا طَاوِلَةٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) deraza / eshikmi? — Yo'q, u (stol / stul).",
        "ar": "هَلْ هِيَ بَابٌ؟ — لَا، هِيَ كُرْسِيٌّ."
      },
      {
        "id": 50,
        "uz": "مُعَاذٌ va حَلِيمَةُ har kuni oshxonada.",
        "ar": "مُعَاذٌ وَحَلِيمَةُ فِي الْمَطْبَخِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (deraza / eshik — muzakkar) va u uyda.",
        "ar": "هٰذَا نَافِذَةٌ وَهُوَ فِي الْبَيْتِ."
      },
      {
        "id": 52,
        "uz": "Bu (deraza / eshik — muannas) va u uyda.",
        "ar": "هٰذِهِ بَابٌ وَهِيَ فِي الْبَيْتِ."
      },
      {
        "id": 53,
        "uz": "سَالِمٌ (deraza / eshik) va u juda yaxshi.",
        "ar": "سَالِمٌ نَافِذَةٌ وَهُوَ مَفْتُوحٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "رَشِيدَةُ (deraza / eshik — muannas) va u uyda.",
        "ar": "رَشِيدَةُ بَابٌ مَفْتُوحَةٌ فِي الْبَيْتِ."
      },
      {
        "id": 55,
        "uz": "Men (deraza / eshik — muzakkar), sen esa (muzlatkich / kir mashina — muannas).",
        "ar": "أَنَا نَافِذَةٌ، وَأَنْتِ غَسَّالَةٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) uyda, u (qiz) ham uyda.",
        "ar": "هُوَ فِي الْبَيْتِ، وَهِيَ فِي الْبَيْتِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Oshxona keng — va unda muzlatkich bor.",
        "ar": "الْمَطْبَخُ وَاسِعٌ وَفِيهِ ثَلَّاجَةٌ."
      },
      {
        "id": 58,
        "uz": "Bu deraza / eshik (muzakkar)mi? — Ha, bu deraza / eshik.",
        "ar": "هَلْ هٰذَا نَافِذَةٌ؟ — نَعَمْ، هٰذَا نَافِذَةٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) muzlatkich / kir mashinami? — Yo'q, u (deraza / eshik).",
        "ar": "هَلْ هِيَ غَسَّالَةٌ؟ — لَا، هِيَ بَابٌ."
      },
      {
        "id": 60,
        "uz": "سَالِمٌ va رَشِيدَةُ har kuni uyda.",
        "ar": "سَالِمٌ وَرَشِيدَةُ فِي الْبَيْتِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (muzlatkich / kir mashina — muzakkar) va u xonadonda.",
        "ar": "هٰذَا ثَلَّاجَةٌ وَهُوَ فِي الْمَنْزِلِ."
      },
      {
        "id": 62,
        "uz": "Bu (muzlatkich / kir mashina — muannas) va u xonadonda.",
        "ar": "هٰذِهِ غَسَّالَةٌ وَهِيَ فِي الْمَنْزِلِ."
      },
      {
        "id": 63,
        "uz": "نَاصِرٌ (muzlatkich / kir mashina) va u juda yaxshi.",
        "ar": "نَاصِرٌ ثَلَّاجَةٌ وَهُوَ حَدِيثٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "لَطِيفَةُ (muzlatkich / kir mashina — muannas) va u xonadonda.",
        "ar": "لَطِيفَةُ غَسَّالَةٌ حَدِيثَةٌ فِي الْمَنْزِلِ."
      },
      {
        "id": 65,
        "uz": "Men (muzlatkich / kir mashina — muzakkar), sen esa (gilam / parda — muannas).",
        "ar": "أَنَا ثَلَّاجَةٌ، وَأَنْتِ سِتَارَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) xonadonda, u (qiz) ham xonadonda.",
        "ar": "هُوَ فِي الْمَنْزِلِ، وَهِيَ فِي الْمَنْزِلِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Qayerda yashaysiz? — Salom mahallasida yashayman.",
        "ar": "أَيْنَ تَسْكُنُ؟ أَسْكُنُ فِي حَيِّ السَّلَامِ."
      },
      {
        "id": 68,
        "uz": "Bu muzlatkich / kir mashina (muzakkar)mi? — Ha, bu muzlatkich / kir mashina.",
        "ar": "هَلْ هٰذَا ثَلَّاجَةٌ؟ — نَعَمْ، هٰذَا ثَلَّاجَةٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) gilam / pardami? — Yo'q, u (muzlatkich / kir mashina).",
        "ar": "هَلْ هِيَ سِتَارَةٌ؟ — لَا، هِيَ غَسَّالَةٌ."
      },
      {
        "id": 70,
        "uz": "نَاصِرٌ va لَطِيفَةُ har kuni xonadonda.",
        "ar": "نَاصِرٌ وَلَطِيفَةُ فِي الْمَنْزِلِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (gilam / parda — muzakkar) va u zalda.",
        "ar": "هٰذَا سَجَّادَةٌ وَهُوَ فِي الصَّالَةِ."
      },
      {
        "id": 72,
        "uz": "Bu (gilam / parda — muannas) va u zalda.",
        "ar": "هٰذِهِ سِتَارَةٌ وَهِيَ فِي الصَّالَةِ."
      },
      {
        "id": 73,
        "uz": "فَيْصَلٌ (gilam / parda) va u juda yaxshi.",
        "ar": "فَيْصَلٌ سَجَّادَةٌ وَهُوَ مُلَوَّنٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "مُنَى (gilam / parda — muannas) va u zalda.",
        "ar": "مُنَى سِتَارَةٌ مُلَوَّنَةٌ فِي الصَّالَةِ."
      },
      {
        "id": 75,
        "uz": "Men (gilam / parda — muzakkar), sen esa (divan / ko'zgu — muannas).",
        "ar": "أَنَا سَجَّادَةٌ، وَأَنْتِ مِرْآةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) zalda, u (qiz) ham zalda.",
        "ar": "هُوَ فِي الصَّالَةِ، وَهِيَ فِي الصَّالَةِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Uyning yonida — chiroyli bog' bor.",
        "ar": "بِجِوَارِ الْبَيْتِ حَدِيقَةٌ جَمِيلَةٌ."
      },
      {
        "id": 78,
        "uz": "Bu gilam / parda (muzakkar)mi? — Ha, bu gilam / parda.",
        "ar": "هَلْ هٰذَا سَجَّادَةٌ؟ — نَعَمْ، هٰذَا سَجَّادَةٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) divan / ko'zgumi? — Yo'q, u (gilam / parda).",
        "ar": "هَلْ هِيَ مِرْآةٌ؟ — لَا، هِيَ سِتَارَةٌ."
      },
      {
        "id": 80,
        "uz": "فَيْصَلٌ va مُنَى har kuni zalda.",
        "ar": "فَيْصَلٌ وَمُنَى فِي الصَّالَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (divan / ko'zgu — muzakkar) va u hammomda.",
        "ar": "هٰذَا أَرِيكَةٌ وَهُوَ فِي الْحَمَّامِ."
      },
      {
        "id": 82,
        "uz": "Bu (divan / ko'zgu — muannas) va u hammomda.",
        "ar": "هٰذِهِ مِرْآةٌ وَهِيَ فِي الْحَمَّامِ."
      },
      {
        "id": 83,
        "uz": "مَاجِدٌ (divan / ko'zgu) va u juda yaxshi.",
        "ar": "مَاجِدٌ أَرِيكَةٌ وَهُوَ مُرِيحٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "سُعَادُ (divan / ko'zgu — muannas) va u hammomda.",
        "ar": "سُعَادُ مِرْآةٌ مُرِيحَةٌ فِي الْحَمَّامِ."
      },
      {
        "id": 85,
        "uz": "Men (divan / ko'zgu — muzakkar), sen esa (bog' / balkon — muannas).",
        "ar": "أَنَا أَرِيكَةٌ، وَأَنْتِ شُرْفَةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) hammomda, u (qiz) ham hammomda.",
        "ar": "هُوَ فِي الْحَمَّامِ، وَهِيَ فِي الْحَمَّامِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Xona derazasi — ertalab ochiq.",
        "ar": "نَافِذَةُ الْغُرْفَةِ مَفْتُوحَةٌ صَبَاحًا."
      },
      {
        "id": 88,
        "uz": "Bu divan / ko'zgu (muzakkar)mi? — Ha, bu divan / ko'zgu.",
        "ar": "هَلْ هٰذَا أَرِيكَةٌ؟ — نَعَمْ، هٰذَا أَرِيكَةٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) bog' / balkonmi? — Yo'q, u (divan / ko'zgu).",
        "ar": "هَلْ هِيَ شُرْفَةٌ؟ — لَا، هِيَ مِرْآةٌ."
      },
      {
        "id": 90,
        "uz": "مَاجِدٌ va سُعَادُ har kuni hammomda.",
        "ar": "مَاجِدٌ وَسُعَادُ فِي الْحَمَّامِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (bog' / balkon — muzakkar) va u binoda.",
        "ar": "هٰذَا حَدِيقَةٌ وَهُوَ فِي الْعِمَارَةِ."
      },
      {
        "id": 92,
        "uz": "Bu (bog' / balkon — muannas) va u binoda.",
        "ar": "هٰذِهِ شُرْفَةٌ وَهِيَ فِي الْعِمَارَةِ."
      },
      {
        "id": 93,
        "uz": "رَاشِدٌ (bog' / balkon) va u juda yaxshi.",
        "ar": "رَاشِدٌ حَدِيقَةٌ وَهُوَ قَرِيبٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "وفاء (bog' / balkon — muannas) va u binoda.",
        "ar": "وفاء شُرْفَةٌ قَرِيبَةٌ فِي الْعِمَارَةِ."
      },
      {
        "id": 95,
        "uz": "Men (bog' / balkon — muzakkar), sen esa (uy / kvartira — muannas).",
        "ar": "أَنَا حَدِيقَةٌ، وَأَنْتِ شَقَّةٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) binoda, u (qiz) ham binoda.",
        "ar": "هُوَ فِي الْعِمَارَةِ، وَهِيَ فِي الْعِمَارَةِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Xonamni tartiblayman — har kuni.",
        "ar": "أُرَتِّبُ غُرْفَتِي كُلَّ يَوْمٍ."
      },
      {
        "id": 98,
        "uz": "Bu bog' / balkon (muzakkar)mi? — Ha, bu bog' / balkon.",
        "ar": "هَلْ هٰذَا حَدِيقَةٌ؟ — نَعَمْ، هٰذَا حَدِيقَةٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) uy / kvartirami? — Yo'q, u (bog' / balkon).",
        "ar": "هَلْ هِيَ شَقَّةٌ؟ — لَا، هِيَ شُرْفَةٌ."
      },
      {
        "id": 100,
        "uz": "رَاشِدٌ va وفاء har kuni binoda.",
        "ar": "رَاشِدٌ وَوفاء فِي الْعِمَارَةِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_4": {
    "title": "4-vahda: الْمِهَنُ وَالْأَعْمَالُ (Kasblar va ishlar)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ طَيَّارٌ ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "حَلَّاقَةٌ",
          "طَبَّاخَةٌ"
        ],
        "correct": 0,
        "rule": "«طَيَّارٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُمْتِعٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ طَيَّارَةٌ ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "حَلَّاقٌ",
          "طَبَّاخٌ"
        ],
        "correct": 1,
        "rule": "«طَيَّارَةٌ» muannas birlik bo'lgani uchun mos shakl «مُمْتِعَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«طَيَّارٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "sartarosh",
          "oshpaz",
          "uchuvchi",
          "dehqon"
        ],
        "correct": 2,
        "rule": "«طَيَّارٌ» so'zining lug'aviy ma'nosi — «uchuvchi»."
      },
      {
        "id": 4,
        "q": "______ طَيَّارَةٌ مُمْتِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«طَيَّارَةٌ مُمْتِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ طَيَّارٌ مُمْتِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَيَّارٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ طَيَّارَةٌ مُمْتِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«طَيَّارَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ سَمِيرٌ، وَهٰذَا ______ مُمْتِعٌ.",
        "options": [
          "طَيَّارَةٌ",
          "حَلَّاقٌ",
          "طَيَّارٌ",
          "مُمْتِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُمْتِعٌ» muzakkar birlik bo'lgani uchun «طَيَّارٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "سَمِيرٌ وَحَفْصَةُ فِي ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "حَلَّاقٌ",
          "شَرِكَةِ الطَّيَرَانِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «شَرِكَةِ الطَّيَرَانِ» (aviakompaniya) keladi."
      },
      {
        "id": 9,
        "q": "«مَاذَا تَعْمَلُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَعْمَلُ مُهَنْدِسًا",
          "فِي شَرِكَةٍ خَاصَّةٍ",
          "ثَمَانِيَ سَاعَاتٍ",
          "السَّاعَةَ الثَّامِنَةَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «مَاذَا تَعْمَلُ؟ — أَعْمَلُ مُهَنْدِسًا» (Nima ish qilasiz? — Muhandis bo'lib ishlayman)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَيَّارٌ مُمْتِعَةٌ",
          "طَيَّارَةٌ مُمْتِعَةٌ",
          "طَيَّارَةٌ مُمْتِعٌ",
          "هِيَ طَيَّارٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «طَيَّارَةٌ» bilan muannas shakl «مُمْتِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ حَلَّاقٌ ______ .",
        "options": [
          "صَعْبٌ",
          "صَعْبَةٌ",
          "طَبَّاخَةٌ",
          "فَلَّاحَةٌ"
        ],
        "correct": 0,
        "rule": "«حَلَّاقٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «صَعْبٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ حَلَّاقَةٌ ______ .",
        "options": [
          "صَعْبٌ",
          "صَعْبَةٌ",
          "طَبَّاخٌ",
          "فَلَّاحٌ"
        ],
        "correct": 1,
        "rule": "«حَلَّاقَةٌ» muannas birlik bo'lgani uchun mos shakl «صَعْبَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«حَلَّاقٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "oshpaz",
          "dehqon",
          "sartarosh",
          "duradgor"
        ],
        "correct": 2,
        "rule": "«حَلَّاقٌ» so'zining lug'aviy ma'nosi — «sartarosh»."
      },
      {
        "id": 14,
        "q": "______ حَلَّاقَةٌ صَعْبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَلَّاقَةٌ صَعْبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ حَلَّاقٌ صَعْبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَلَّاقٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ حَلَّاقَةٌ صَعْبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَلَّاقَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ كَرَمٌ، وَهٰذَا ______ صَعْبٌ.",
        "options": [
          "حَلَّاقَةٌ",
          "طَبَّاخٌ",
          "حَلَّاقٌ",
          "صَعْبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «صَعْبٌ» muzakkar birlik bo'lgani uchun «حَلَّاقٌ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "كَرَمٌ وَهُدَى فِي ______ .",
        "options": [
          "صَعْبٌ",
          "صَعْبَةٌ",
          "طَبَّاخٌ",
          "صَالُونِ الْحِلَاقَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «صَالُونِ الْحِلَاقَةِ» (sartaroshxona) keladi."
      },
      {
        "id": 19,
        "q": "«أَيْنَ تَعْمَلُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي شَرِكَةٍ خَاصَّةٍ",
          "ثَمَانِيَ سَاعَاتٍ",
          "السَّاعَةَ الثَّامِنَةَ",
          "فِي السَّاعَةِ الْخَامِسَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَيْنَ تَعْمَلُ؟ — فِي شَرِكَةٍ خَاصَّةٍ» (Qayerda ishlaysiz? — Xususiy kompaniyada)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَلَّاقٌ صَعْبَةٌ",
          "حَلَّاقَةٌ صَعْبَةٌ",
          "حَلَّاقَةٌ صَعْبٌ",
          "هِيَ حَلَّاقٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَلَّاقَةٌ» bilan muannas shakl «صَعْبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ طَبَّاخٌ ______ .",
        "options": [
          "مُنَاسِبٌ",
          "مُنَاسِبَةٌ",
          "فَلَّاحَةٌ",
          "نَجَّارَةٌ"
        ],
        "correct": 0,
        "rule": "«طَبَّاخٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُنَاسِبٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ طَبَّاخَةٌ ______ .",
        "options": [
          "مُنَاسِبٌ",
          "مُنَاسِبَةٌ",
          "فَلَّاحٌ",
          "نَجَّارٌ"
        ],
        "correct": 1,
        "rule": "«طَبَّاخَةٌ» muannas birlik bo'lgani uchun mos shakl «مُنَاسِبَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«طَبَّاخٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "dehqon",
          "duradgor",
          "oshpaz",
          "tikuvchi"
        ],
        "correct": 2,
        "rule": "«طَبَّاخٌ» so'zining lug'aviy ma'nosi — «oshpaz»."
      },
      {
        "id": 24,
        "q": "______ طَبَّاخَةٌ مُنَاسِبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«طَبَّاخَةٌ مُنَاسِبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ طَبَّاخٌ مُنَاسِبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَبَّاخٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ طَبَّاخَةٌ مُنَاسِبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«طَبَّاخَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ مَسْعُودٌ، وَهٰذَا ______ مُنَاسِبٌ.",
        "options": [
          "طَبَّاخَةٌ",
          "فَلَّاحٌ",
          "طَبَّاخٌ",
          "مُنَاسِبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُنَاسِبٌ» muzakkar birlik bo'lgani uchun «طَبَّاخٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "مَسْعُودٌ وَسَمَرُ فِي ______ .",
        "options": [
          "مُنَاسِبٌ",
          "مُنَاسِبَةٌ",
          "فَلَّاحٌ",
          "الْفُنْدُقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْفُنْدُقِ» (mehmonxona) keladi."
      },
      {
        "id": 29,
        "q": "«كَمْ سَاعَةً تَعْمَلُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "ثَمَانِيَ سَاعَاتٍ",
          "السَّاعَةَ الثَّامِنَةَ",
          "فِي السَّاعَةِ الْخَامِسَةِ",
          "السَّبْتِ وَالْأَحَدِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «كَمْ سَاعَةً تَعْمَلُ؟ — ثَمَانِيَ سَاعَاتٍ» (Necha soat ishlaysiz? — Sakkiz soat)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَبَّاخٌ مُنَاسِبَةٌ",
          "طَبَّاخَةٌ مُنَاسِبَةٌ",
          "طَبَّاخَةٌ مُنَاسِبٌ",
          "هِيَ طَبَّاخٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «طَبَّاخَةٌ» bilan muannas shakl «مُنَاسِبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ فَلَّاحٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "نَجَّارَةٌ",
          "خَيَّاطَةٌ"
        ],
        "correct": 0,
        "rule": "«فَلَّاحٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُفِيدٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ فَلَّاحَةٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "نَجَّارٌ",
          "خَيَّاطٌ"
        ],
        "correct": 1,
        "rule": "«فَلَّاحَةٌ» muannas birlik bo'lgani uchun mos shakl «مُفِيدَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«فَلَّاحٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "duradgor",
          "tikuvchi",
          "dehqon",
          "hisobchi"
        ],
        "correct": 2,
        "rule": "«فَلَّاحٌ» so'zining lug'aviy ma'nosi — «dehqon»."
      },
      {
        "id": 34,
        "q": "______ فَلَّاحَةٌ مُفِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«فَلَّاحَةٌ مُفِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ فَلَّاحٌ مُفِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«فَلَّاحٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ فَلَّاحَةٌ مُفِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«فَلَّاحَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ فَهْدٌ، وَهٰذَا ______ مُفِيدٌ.",
        "options": [
          "فَلَّاحَةٌ",
          "نَجَّارٌ",
          "فَلَّاحٌ",
          "مُفِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُفِيدٌ» muzakkar birlik bo'lgani uchun «فَلَّاحٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "فَهْدٌ وَرِيمُ فِي ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "نَجَّارٌ",
          "الْقَرْيَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْقَرْيَةِ» (qishloq) keladi."
      },
      {
        "id": 39,
        "q": "«يَبْدَأُ عَمَلِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "السَّاعَةَ الثَّامِنَةَ",
          "فِي السَّاعَةِ الْخَامِسَةِ",
          "السَّبْتِ وَالْأَحَدِ",
          "وَعَمَلِي مُمْتِعٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «يَبْدَأُ عَمَلِي — السَّاعَةَ الثَّامِنَةَ» (Ishim boshlanadi — soat sakkizda)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "فَلَّاحٌ مُفِيدَةٌ",
          "فَلَّاحَةٌ مُفِيدَةٌ",
          "فَلَّاحَةٌ مُفِيدٌ",
          "هِيَ فَلَّاحٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «فَلَّاحَةٌ» bilan muannas shakl «مُفِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ نَجَّارٌ ______ .",
        "options": [
          "مَاهِرٌ",
          "مَاهِرَةٌ",
          "خَيَّاطَةٌ",
          "مُحَاسِبَةٌ"
        ],
        "correct": 0,
        "rule": "«نَجَّارٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَاهِرٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ نَجَّارَةٌ ______ .",
        "options": [
          "مَاهِرٌ",
          "مَاهِرَةٌ",
          "خَيَّاطٌ",
          "مُحَاسِبٌ"
        ],
        "correct": 1,
        "rule": "«نَجَّارَةٌ» muannas birlik bo'lgani uchun mos shakl «مَاهِرَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«نَجَّارٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tikuvchi",
          "hisobchi",
          "duradgor",
          "styuard / styuardessa"
        ],
        "correct": 2,
        "rule": "«نَجَّارٌ» so'zining lug'aviy ma'nosi — «duradgor»."
      },
      {
        "id": 44,
        "q": "______ نَجَّارَةٌ مَاهِرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«نَجَّارَةٌ مَاهِرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ نَجَّارٌ مَاهِرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«نَجَّارٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ نَجَّارَةٌ مَاهِرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«نَجَّارَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ رِضَا، وَهٰذَا ______ مَاهِرٌ.",
        "options": [
          "نَجَّارَةٌ",
          "خَيَّاطٌ",
          "نَجَّارٌ",
          "مَاهِرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَاهِرٌ» muzakkar birlik bo'lgani uchun «نَجَّارٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "رِضَا وَدَالِيَا فِي ______ .",
        "options": [
          "مَاهِرٌ",
          "مَاهِرَةٌ",
          "خَيَّاطٌ",
          "الْمَصْنَعِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَصْنَعِ» (zavod) keladi."
      },
      {
        "id": 49,
        "q": "«وَيَنْتَهِي الْعَمَلُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي السَّاعَةِ الْخَامِسَةِ",
          "السَّبْتِ وَالْأَحَدِ",
          "وَعَمَلِي مُمْتِعٌ",
          "طِوَالَ الْوَقْتِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «وَيَنْتَهِي الْعَمَلُ — فِي السَّاعَةِ الْخَامِسَةِ» (Va ish tugaydi — soat beshda)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "نَجَّارٌ مَاهِرَةٌ",
          "نَجَّارَةٌ مَاهِرَةٌ",
          "نَجَّارَةٌ مَاهِرٌ",
          "هِيَ نَجَّارٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «نَجَّارَةٌ» bilan muannas shakl «مَاهِرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ خَيَّاطٌ ______ .",
        "options": [
          "سَهْلٌ",
          "سَهْلَةٌ",
          "مُحَاسِبَةٌ",
          "مُضِيفَةٌ"
        ],
        "correct": 0,
        "rule": "«خَيَّاطٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سَهْلٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ خَيَّاطَةٌ ______ .",
        "options": [
          "سَهْلٌ",
          "سَهْلَةٌ",
          "مُحَاسِبٌ",
          "مُضِيفٌ"
        ],
        "correct": 1,
        "rule": "«خَيَّاطَةٌ» muannas birlik bo'lgani uchun mos shakl «سَهْلَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«خَيَّاطٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "hisobchi",
          "styuard / styuardessa",
          "tikuvchi",
          "haydovchi"
        ],
        "correct": 2,
        "rule": "«خَيَّاطٌ» so'zining lug'aviy ma'nosi — «tikuvchi»."
      },
      {
        "id": 54,
        "q": "______ خَيَّاطَةٌ سَهْلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«خَيَّاطَةٌ سَهْلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ خَيَّاطٌ سَهْلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«خَيَّاطٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ خَيَّاطَةٌ سَهْلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«خَيَّاطَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ عَادِلٌ، وَهٰذَا ______ سَهْلٌ.",
        "options": [
          "خَيَّاطَةٌ",
          "مُحَاسِبٌ",
          "خَيَّاطٌ",
          "سَهْلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سَهْلٌ» muzakkar birlik bo'lgani uchun «خَيَّاطٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "عَادِلٌ وَرَانِيَا فِي ______ .",
        "options": [
          "سَهْلٌ",
          "سَهْلَةٌ",
          "مُحَاسِبٌ",
          "الدُّكَّانِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الدُّكَّانِ» (do'kon) keladi."
      },
      {
        "id": 59,
        "q": "«عُطْلَتِي يَوْمَا» iborasiga mos javob/davom qaysi?",
        "options": [
          "السَّبْتِ وَالْأَحَدِ",
          "وَعَمَلِي مُمْتِعٌ",
          "طِوَالَ الْوَقْتِ",
          "وَأَعَانَكَ اللَّهُ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «عُطْلَتِي يَوْمَا — السَّبْتِ وَالْأَحَدِ» (Dam olish kunlarim — shanba va yakshanba)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "خَيَّاطٌ سَهْلَةٌ",
          "خَيَّاطَةٌ سَهْلَةٌ",
          "خَيَّاطَةٌ سَهْلٌ",
          "هِيَ خَيَّاطٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «خَيَّاطَةٌ» bilan muannas shakl «سَهْلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ مُحَاسِبٌ ______ .",
        "options": [
          "كَثِيرٌ",
          "كَثِيرَةٌ",
          "مُضِيفَةٌ",
          "سَائِقَةٌ"
        ],
        "correct": 0,
        "rule": "«مُحَاسِبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَثِيرٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ مُحَاسِبَةٌ ______ .",
        "options": [
          "كَثِيرٌ",
          "كَثِيرَةٌ",
          "مُضِيفٌ",
          "سَائِقٌ"
        ],
        "correct": 1,
        "rule": "«مُحَاسِبَةٌ» muannas birlik bo'lgani uchun mos shakl «كَثِيرَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«مُحَاسِبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "styuard / styuardessa",
          "haydovchi",
          "hisobchi",
          "sotuvchi"
        ],
        "correct": 2,
        "rule": "«مُحَاسِبٌ» so'zining lug'aviy ma'nosi — «hisobchi»."
      },
      {
        "id": 64,
        "q": "______ مُحَاسِبَةٌ كَثِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُحَاسِبَةٌ كَثِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ مُحَاسِبٌ كَثِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُحَاسِبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ مُحَاسِبَةٌ كَثِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُحَاسِبَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ نَبِيلٌ، وَهٰذَا ______ كَثِيرٌ.",
        "options": [
          "مُحَاسِبَةٌ",
          "مُضِيفٌ",
          "مُحَاسِبٌ",
          "كَثِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَثِيرٌ» muzakkar birlik bo'lgani uchun «مُحَاسِبٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "نَبِيلٌ وَمَيْسَاءُ فِي ______ .",
        "options": [
          "كَثِيرٌ",
          "كَثِيرَةٌ",
          "مُضِيفٌ",
          "الشَّرِكَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الشَّرِكَةِ» (kompaniya) keladi."
      },
      {
        "id": 69,
        "q": "«رَاتِبِي مُمْتَازٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَعَمَلِي مُمْتِعٌ",
          "طِوَالَ الْوَقْتِ",
          "وَأَعَانَكَ اللَّهُ",
          "وَأَرْعَى الْحَيَوَانَاتِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «رَاتِبِي مُمْتَازٌ — وَعَمَلِي مُمْتِعٌ» (Maoshim a'lo — va ishim maroqli)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُحَاسِبٌ كَثِيرَةٌ",
          "مُحَاسِبَةٌ كَثِيرَةٌ",
          "مُحَاسِبَةٌ كَثِيرٌ",
          "هِيَ مُحَاسِبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُحَاسِبَةٌ» bilan muannas shakl «كَثِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ مُضِيفٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "سَائِقَةٌ",
          "بَائِعَةٌ"
        ],
        "correct": 0,
        "rule": "«مُضِيفٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَمِيلٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ مُضِيفَةٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "سَائِقٌ",
          "بَائِعٌ"
        ],
        "correct": 1,
        "rule": "«مُضِيفَةٌ» muannas birlik bo'lgani uchun mos shakl «جَمِيلَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«مُضِيفٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "haydovchi",
          "sotuvchi",
          "styuard / styuardessa",
          "uchuvchi"
        ],
        "correct": 2,
        "rule": "«مُضِيفٌ» so'zining lug'aviy ma'nosi — «styuard / styuardessa»."
      },
      {
        "id": 74,
        "q": "______ مُضِيفَةٌ جَمِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُضِيفَةٌ جَمِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ مُضِيفٌ جَمِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُضِيفٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ مُضِيفَةٌ جَمِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُضِيفَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ هَاشِمٌ، وَهٰذَا ______ جَمِيلٌ.",
        "options": [
          "مُضِيفَةٌ",
          "سَائِقٌ",
          "مُضِيفٌ",
          "جَمِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَمِيلٌ» muzakkar birlik bo'lgani uchun «مُضِيفٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "هَاشِمٌ وَنَوَالُ فِي ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "سَائِقٌ",
          "الطَّائِرَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الطَّائِرَةِ» (samolyot) keladi."
      },
      {
        "id": 79,
        "q": "«أَقِفُ فِي الْعَمَلِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "طِوَالَ الْوَقْتِ",
          "وَأَعَانَكَ اللَّهُ",
          "وَأَرْعَى الْحَيَوَانَاتِ",
          "أَعْمَلُ مُهَنْدِسًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَقِفُ فِي الْعَمَلِ — طِوَالَ الْوَقْتِ» (Ishda tik turaman — vaqt mobaynida)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُضِيفٌ جَمِيلَةٌ",
          "مُضِيفَةٌ جَمِيلَةٌ",
          "مُضِيفَةٌ جَمِيلٌ",
          "هِيَ مُضِيفٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُضِيفَةٌ» bilan muannas shakl «جَمِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ سَائِقٌ ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "بَائِعَةٌ",
          "طَيَّارَةٌ"
        ],
        "correct": 0,
        "rule": "«سَائِقٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «نَشِيطٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ سَائِقَةٌ ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "بَائِعٌ",
          "طَيَّارٌ"
        ],
        "correct": 1,
        "rule": "«سَائِقَةٌ» muannas birlik bo'lgani uchun mos shakl «نَشِيطَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«سَائِقٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "sotuvchi",
          "uchuvchi",
          "haydovchi",
          "sartarosh"
        ],
        "correct": 2,
        "rule": "«سَائِقٌ» so'zining lug'aviy ma'nosi — «haydovchi»."
      },
      {
        "id": 84,
        "q": "______ سَائِقَةٌ نَشِيطَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«سَائِقَةٌ نَشِيطَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ سَائِقٌ نَشِيطٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَائِقٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ سَائِقَةٌ نَشِيطَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«سَائِقَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ جَمَالٌ، وَهٰذَا ______ نَشِيطٌ.",
        "options": [
          "سَائِقَةٌ",
          "بَائِعٌ",
          "سَائِقٌ",
          "نَشِيطَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «نَشِيطٌ» muzakkar birlik bo'lgani uchun «سَائِقٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "جَمَالٌ وَسِهَامُ فِي ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "بَائِعٌ",
          "الشَّارِعِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الشَّارِعِ» (ko'cha) keladi."
      },
      {
        "id": 89,
        "q": "«يَسَّرَ اللَّهُ لَكَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَأَعَانَكَ اللَّهُ",
          "وَأَرْعَى الْحَيَوَانَاتِ",
          "أَعْمَلُ مُهَنْدِسًا",
          "فِي شَرِكَةٍ خَاصَّةٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «يَسَّرَ اللَّهُ لَكَ — وَأَعَانَكَ اللَّهُ» (Alloh senga oson qilsin — va yordam bersin)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَائِقٌ نَشِيطَةٌ",
          "سَائِقَةٌ نَشِيطَةٌ",
          "سَائِقَةٌ نَشِيطٌ",
          "هِيَ سَائِقٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «سَائِقَةٌ» bilan muannas shakl «نَشِيطَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ بَائِعٌ ______ .",
        "options": [
          "مُمْتَازٌ",
          "مُمْتَازَةٌ",
          "طَيَّارَةٌ",
          "حَلَّاقَةٌ"
        ],
        "correct": 0,
        "rule": "«بَائِعٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُمْتَازٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ بَائِعَةٌ ______ .",
        "options": [
          "مُمْتَازٌ",
          "مُمْتَازَةٌ",
          "طَيَّارٌ",
          "حَلَّاقٌ"
        ],
        "correct": 1,
        "rule": "«بَائِعَةٌ» muannas birlik bo'lgani uchun mos shakl «مُمْتَازَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«بَائِعٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "uchuvchi",
          "sartarosh",
          "sotuvchi",
          "oshpaz"
        ],
        "correct": 2,
        "rule": "«بَائِعٌ» so'zining lug'aviy ma'nosi — «sotuvchi»."
      },
      {
        "id": 94,
        "q": "______ بَائِعَةٌ مُمْتَازَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«بَائِعَةٌ مُمْتَازَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ بَائِعٌ مُمْتَازٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«بَائِعٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ بَائِعَةٌ مُمْتَازَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«بَائِعَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ كَمَالٌ، وَهٰذَا ______ مُمْتَازٌ.",
        "options": [
          "بَائِعَةٌ",
          "طَيَّارٌ",
          "بَائِعٌ",
          "مُمْتَازَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُمْتَازٌ» muzakkar birlik bo'lgani uchun «بَائِعٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "كَمَالٌ وَعَبِيرُ فِي ______ .",
        "options": [
          "مُمْتَازٌ",
          "مُمْتَازَةٌ",
          "طَيَّارٌ",
          "السُّوقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السُّوقِ» (bozor) keladi."
      },
      {
        "id": 99,
        "q": "«أَزْرَعُ الْأَرْضَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَأَرْعَى الْحَيَوَانَاتِ",
          "أَعْمَلُ مُهَنْدِسًا",
          "فِي شَرِكَةٍ خَاصَّةٍ",
          "ثَمَانِيَ سَاعَاتٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَزْرَعُ الْأَرْضَ — وَأَرْعَى الْحَيَوَانَاتِ» (Yerga ekin ekaman — va hayvonlarni boqaman)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "بَائِعٌ مُمْتَازَةٌ",
          "بَائِعَةٌ مُمْتَازَةٌ",
          "بَائِعَةٌ مُمْتَازٌ",
          "هِيَ بَائِعٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «بَائِعَةٌ» bilan muannas shakl «مُمْتَازَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (uchuvchi — muzakkar) va u aviakompaniyada.",
        "ar": "هٰذَا طَيَّارٌ وَهُوَ فِي شَرِكَةِ الطَّيَرَانِ."
      },
      {
        "id": 2,
        "uz": "Bu (uchuvchi — muannas) va u aviakompaniyada.",
        "ar": "هٰذِهِ طَيَّارَةٌ وَهِيَ فِي شَرِكَةِ الطَّيَرَانِ."
      },
      {
        "id": 3,
        "uz": "سَمِيرٌ (uchuvchi) va u juda yaxshi.",
        "ar": "سَمِيرٌ طَيَّارٌ وَهُوَ مُمْتِعٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "حَفْصَةُ (uchuvchi — muannas) va u aviakompaniyada.",
        "ar": "حَفْصَةُ طَيَّارَةٌ مُمْتِعَةٌ فِي شَرِكَةِ الطَّيَرَانِ."
      },
      {
        "id": 5,
        "uz": "Men (uchuvchi — muzakkar), sen esa (sartarosh — muannas).",
        "ar": "أَنَا طَيَّارٌ، وَأَنْتِ حَلَّاقَةٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) aviakompaniyada, u (qiz) ham aviakompaniyada.",
        "ar": "هُوَ فِي شَرِكَةِ الطَّيَرَانِ، وَهِيَ فِي شَرِكَةِ الطَّيَرَانِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Nima ish qilasiz? — Muhandis bo'lib ishlayman.",
        "ar": "مَاذَا تَعْمَلُ؟ أَعْمَلُ مُهَنْدِسًا."
      },
      {
        "id": 8,
        "uz": "Bu uchuvchi (muzakkar)mi? — Ha, bu uchuvchi.",
        "ar": "هَلْ هٰذَا طَيَّارٌ؟ — نَعَمْ، هٰذَا طَيَّارٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) sartaroshmi? — Yo'q, u (uchuvchi).",
        "ar": "هَلْ هِيَ حَلَّاقَةٌ؟ — لَا، هِيَ طَيَّارَةٌ."
      },
      {
        "id": 10,
        "uz": "سَمِيرٌ va حَفْصَةُ har kuni aviakompaniyada.",
        "ar": "سَمِيرٌ وَحَفْصَةُ فِي شَرِكَةِ الطَّيَرَانِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (sartarosh — muzakkar) va u sartaroshxonada.",
        "ar": "هٰذَا حَلَّاقٌ وَهُوَ فِي صَالُونِ الْحِلَاقَةِ."
      },
      {
        "id": 12,
        "uz": "Bu (sartarosh — muannas) va u sartaroshxonada.",
        "ar": "هٰذِهِ حَلَّاقَةٌ وَهِيَ فِي صَالُونِ الْحِلَاقَةِ."
      },
      {
        "id": 13,
        "uz": "كَرَمٌ (sartarosh) va u juda yaxshi.",
        "ar": "كَرَمٌ حَلَّاقٌ وَهُوَ صَعْبٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "هُدَى (sartarosh — muannas) va u sartaroshxonada.",
        "ar": "هُدَى حَلَّاقَةٌ صَعْبَةٌ فِي صَالُونِ الْحِلَاقَةِ."
      },
      {
        "id": 15,
        "uz": "Men (sartarosh — muzakkar), sen esa (oshpaz — muannas).",
        "ar": "أَنَا حَلَّاقٌ، وَأَنْتِ طَبَّاخَةٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) sartaroshxonada, u (qiz) ham sartaroshxonada.",
        "ar": "هُوَ فِي صَالُونِ الْحِلَاقَةِ، وَهِيَ فِي صَالُونِ الْحِلَاقَةِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Qayerda ishlaysiz? — Xususiy kompaniyada.",
        "ar": "أَيْنَ تَعْمَلُ؟ فِي شَرِكَةٍ خَاصَّةٍ."
      },
      {
        "id": 18,
        "uz": "Bu sartarosh (muzakkar)mi? — Ha, bu sartarosh.",
        "ar": "هَلْ هٰذَا حَلَّاقٌ؟ — نَعَمْ، هٰذَا حَلَّاقٌ."
      },
      {
        "id": 19,
        "uz": "U (qiz) oshpazmi? — Yo'q, u (sartarosh).",
        "ar": "هَلْ هِيَ طَبَّاخَةٌ؟ — لَا، هِيَ حَلَّاقَةٌ."
      },
      {
        "id": 20,
        "uz": "كَرَمٌ va هُدَى har kuni sartaroshxonada.",
        "ar": "كَرَمٌ وَهُدَى فِي صَالُونِ الْحِلَاقَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (oshpaz — muzakkar) va u mehmonxonada.",
        "ar": "هٰذَا طَبَّاخٌ وَهُوَ فِي الْفُنْدُقِ."
      },
      {
        "id": 22,
        "uz": "Bu (oshpaz — muannas) va u mehmonxonada.",
        "ar": "هٰذِهِ طَبَّاخَةٌ وَهِيَ فِي الْفُنْدُقِ."
      },
      {
        "id": 23,
        "uz": "مَسْعُودٌ (oshpaz) va u juda yaxshi.",
        "ar": "مَسْعُودٌ طَبَّاخٌ وَهُوَ مُنَاسِبٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "سَمَرُ (oshpaz — muannas) va u mehmonxonada.",
        "ar": "سَمَرُ طَبَّاخَةٌ مُنَاسِبَةٌ فِي الْفُنْدُقِ."
      },
      {
        "id": 25,
        "uz": "Men (oshpaz — muzakkar), sen esa (dehqon — muannas).",
        "ar": "أَنَا طَبَّاخٌ، وَأَنْتِ فَلَّاحَةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) mehmonxonada, u (qiz) ham mehmonxonada.",
        "ar": "هُوَ فِي الْفُنْدُقِ، وَهِيَ فِي الْفُنْدُقِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Necha soat ishlaysiz? — Sakkiz soat.",
        "ar": "كَمْ سَاعَةً تَعْمَلُ؟ ثَمَانِيَ سَاعَاتٍ."
      },
      {
        "id": 28,
        "uz": "Bu oshpaz (muzakkar)mi? — Ha, bu oshpaz.",
        "ar": "هَلْ هٰذَا طَبَّاخٌ؟ — نَعَمْ، هٰذَا طَبَّاخٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) dehqonmi? — Yo'q, u (oshpaz).",
        "ar": "هَلْ هِيَ فَلَّاحَةٌ؟ — لَا، هِيَ طَبَّاخَةٌ."
      },
      {
        "id": 30,
        "uz": "مَسْعُودٌ va سَمَرُ har kuni mehmonxonada.",
        "ar": "مَسْعُودٌ وَسَمَرُ فِي الْفُنْدُقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (dehqon — muzakkar) va u qishloqda.",
        "ar": "هٰذَا فَلَّاحٌ وَهُوَ فِي الْقَرْيَةِ."
      },
      {
        "id": 32,
        "uz": "Bu (dehqon — muannas) va u qishloqda.",
        "ar": "هٰذِهِ فَلَّاحَةٌ وَهِيَ فِي الْقَرْيَةِ."
      },
      {
        "id": 33,
        "uz": "فَهْدٌ (dehqon) va u juda yaxshi.",
        "ar": "فَهْدٌ فَلَّاحٌ وَهُوَ مُفِيدٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "رِيمُ (dehqon — muannas) va u qishloqda.",
        "ar": "رِيمُ فَلَّاحَةٌ مُفِيدَةٌ فِي الْقَرْيَةِ."
      },
      {
        "id": 35,
        "uz": "Men (dehqon — muzakkar), sen esa (duradgor — muannas).",
        "ar": "أَنَا فَلَّاحٌ، وَأَنْتِ نَجَّارَةٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) qishloqda, u (qiz) ham qishloqda.",
        "ar": "هُوَ فِي الْقَرْيَةِ، وَهِيَ فِي الْقَرْيَةِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Ishim boshlanadi — soat sakkizda.",
        "ar": "يَبْدَأُ عَمَلِي السَّاعَةَ الثَّامِنَةَ."
      },
      {
        "id": 38,
        "uz": "Bu dehqon (muzakkar)mi? — Ha, bu dehqon.",
        "ar": "هَلْ هٰذَا فَلَّاحٌ؟ — نَعَمْ، هٰذَا فَلَّاحٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) duradgormi? — Yo'q, u (dehqon).",
        "ar": "هَلْ هِيَ نَجَّارَةٌ؟ — لَا، هِيَ فَلَّاحَةٌ."
      },
      {
        "id": 40,
        "uz": "فَهْدٌ va رِيمُ har kuni qishloqda.",
        "ar": "فَهْدٌ وَرِيمُ فِي الْقَرْيَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (duradgor — muzakkar) va u zavodda.",
        "ar": "هٰذَا نَجَّارٌ وَهُوَ فِي الْمَصْنَعِ."
      },
      {
        "id": 42,
        "uz": "Bu (duradgor — muannas) va u zavodda.",
        "ar": "هٰذِهِ نَجَّارَةٌ وَهِيَ فِي الْمَصْنَعِ."
      },
      {
        "id": 43,
        "uz": "رِضَا (duradgor) va u juda yaxshi.",
        "ar": "رِضَا نَجَّارٌ وَهُوَ مَاهِرٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "دَالِيَا (duradgor — muannas) va u zavodda.",
        "ar": "دَالِيَا نَجَّارَةٌ مَاهِرَةٌ فِي الْمَصْنَعِ."
      },
      {
        "id": 45,
        "uz": "Men (duradgor — muzakkar), sen esa (tikuvchi — muannas).",
        "ar": "أَنَا نَجَّارٌ، وَأَنْتِ خَيَّاطَةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) zavodda, u (qiz) ham zavodda.",
        "ar": "هُوَ فِي الْمَصْنَعِ، وَهِيَ فِي الْمَصْنَعِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Va ish tugaydi — soat beshda.",
        "ar": "وَيَنْتَهِي الْعَمَلُ فِي السَّاعَةِ الْخَامِسَةِ."
      },
      {
        "id": 48,
        "uz": "Bu duradgor (muzakkar)mi? — Ha, bu duradgor.",
        "ar": "هَلْ هٰذَا نَجَّارٌ؟ — نَعَمْ، هٰذَا نَجَّارٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) tikuvchimi? — Yo'q, u (duradgor).",
        "ar": "هَلْ هِيَ خَيَّاطَةٌ؟ — لَا، هِيَ نَجَّارَةٌ."
      },
      {
        "id": 50,
        "uz": "رِضَا va دَالِيَا har kuni zavodda.",
        "ar": "رِضَا وَدَالِيَا فِي الْمَصْنَعِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (tikuvchi — muzakkar) va u do'konda.",
        "ar": "هٰذَا خَيَّاطٌ وَهُوَ فِي الدُّكَّانِ."
      },
      {
        "id": 52,
        "uz": "Bu (tikuvchi — muannas) va u do'konda.",
        "ar": "هٰذِهِ خَيَّاطَةٌ وَهِيَ فِي الدُّكَّانِ."
      },
      {
        "id": 53,
        "uz": "عَادِلٌ (tikuvchi) va u juda yaxshi.",
        "ar": "عَادِلٌ خَيَّاطٌ وَهُوَ سَهْلٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "رَانِيَا (tikuvchi — muannas) va u do'konda.",
        "ar": "رَانِيَا خَيَّاطَةٌ سَهْلَةٌ فِي الدُّكَّانِ."
      },
      {
        "id": 55,
        "uz": "Men (tikuvchi — muzakkar), sen esa (hisobchi — muannas).",
        "ar": "أَنَا خَيَّاطٌ، وَأَنْتِ مُحَاسِبَةٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) do'konda, u (qiz) ham do'konda.",
        "ar": "هُوَ فِي الدُّكَّانِ، وَهِيَ فِي الدُّكَّانِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Dam olish kunlarim — shanba va yakshanba.",
        "ar": "عُطْلَتِي يَوْمَا السَّبْتِ وَالْأَحَدِ."
      },
      {
        "id": 58,
        "uz": "Bu tikuvchi (muzakkar)mi? — Ha, bu tikuvchi.",
        "ar": "هَلْ هٰذَا خَيَّاطٌ؟ — نَعَمْ، هٰذَا خَيَّاطٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) hisobchimi? — Yo'q, u (tikuvchi).",
        "ar": "هَلْ هِيَ مُحَاسِبَةٌ؟ — لَا، هِيَ خَيَّاطَةٌ."
      },
      {
        "id": 60,
        "uz": "عَادِلٌ va رَانِيَا har kuni do'konda.",
        "ar": "عَادِلٌ وَرَانِيَا فِي الدُّكَّانِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (hisobchi — muzakkar) va u kompaniyada.",
        "ar": "هٰذَا مُحَاسِبٌ وَهُوَ فِي الشَّرِكَةِ."
      },
      {
        "id": 62,
        "uz": "Bu (hisobchi — muannas) va u kompaniyada.",
        "ar": "هٰذِهِ مُحَاسِبَةٌ وَهِيَ فِي الشَّرِكَةِ."
      },
      {
        "id": 63,
        "uz": "نَبِيلٌ (hisobchi) va u juda yaxshi.",
        "ar": "نَبِيلٌ مُحَاسِبٌ وَهُوَ كَثِيرٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "مَيْسَاءُ (hisobchi — muannas) va u kompaniyada.",
        "ar": "مَيْسَاءُ مُحَاسِبَةٌ كَثِيرَةٌ فِي الشَّرِكَةِ."
      },
      {
        "id": 65,
        "uz": "Men (hisobchi — muzakkar), sen esa (styuard / styuardessa — muannas).",
        "ar": "أَنَا مُحَاسِبٌ، وَأَنْتِ مُضِيفَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) kompaniyada, u (qiz) ham kompaniyada.",
        "ar": "هُوَ فِي الشَّرِكَةِ، وَهِيَ فِي الشَّرِكَةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Maoshim a'lo — va ishim maroqli.",
        "ar": "رَاتِبِي مُمْتَازٌ وَعَمَلِي مُمْتِعٌ."
      },
      {
        "id": 68,
        "uz": "Bu hisobchi (muzakkar)mi? — Ha, bu hisobchi.",
        "ar": "هَلْ هٰذَا مُحَاسِبٌ؟ — نَعَمْ، هٰذَا مُحَاسِبٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) styuard / styuardessami? — Yo'q, u (hisobchi).",
        "ar": "هَلْ هِيَ مُضِيفَةٌ؟ — لَا، هِيَ مُحَاسِبَةٌ."
      },
      {
        "id": 70,
        "uz": "نَبِيلٌ va مَيْسَاءُ har kuni kompaniyada.",
        "ar": "نَبِيلٌ وَمَيْسَاءُ فِي الشَّرِكَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (styuard / styuardessa — muzakkar) va u samolyotda.",
        "ar": "هٰذَا مُضِيفٌ وَهُوَ فِي الطَّائِرَةِ."
      },
      {
        "id": 72,
        "uz": "Bu (styuard / styuardessa — muannas) va u samolyotda.",
        "ar": "هٰذِهِ مُضِيفَةٌ وَهِيَ فِي الطَّائِرَةِ."
      },
      {
        "id": 73,
        "uz": "هَاشِمٌ (styuard / styuardessa) va u juda yaxshi.",
        "ar": "هَاشِمٌ مُضِيفٌ وَهُوَ جَمِيلٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "نَوَالُ (styuard / styuardessa — muannas) va u samolyotda.",
        "ar": "نَوَالُ مُضِيفَةٌ جَمِيلَةٌ فِي الطَّائِرَةِ."
      },
      {
        "id": 75,
        "uz": "Men (styuard / styuardessa — muzakkar), sen esa (haydovchi — muannas).",
        "ar": "أَنَا مُضِيفٌ، وَأَنْتِ سَائِقَةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) samolyotda, u (qiz) ham samolyotda.",
        "ar": "هُوَ فِي الطَّائِرَةِ، وَهِيَ فِي الطَّائِرَةِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Ishda tik turaman — vaqt mobaynida.",
        "ar": "أَقِفُ فِي الْعَمَلِ طِوَالَ الْوَقْتِ."
      },
      {
        "id": 78,
        "uz": "Bu styuard / styuardessa (muzakkar)mi? — Ha, bu styuard / styuardessa.",
        "ar": "هَلْ هٰذَا مُضِيفٌ؟ — نَعَمْ، هٰذَا مُضِيفٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) haydovchimi? — Yo'q, u (styuard / styuardessa).",
        "ar": "هَلْ هِيَ سَائِقَةٌ؟ — لَا، هِيَ مُضِيفَةٌ."
      },
      {
        "id": 80,
        "uz": "هَاشِمٌ va نَوَالُ har kuni samolyotda.",
        "ar": "هَاشِمٌ وَنَوَالُ فِي الطَّائِرَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (haydovchi — muzakkar) va u ko'chada.",
        "ar": "هٰذَا سَائِقٌ وَهُوَ فِي الشَّارِعِ."
      },
      {
        "id": 82,
        "uz": "Bu (haydovchi — muannas) va u ko'chada.",
        "ar": "هٰذِهِ سَائِقَةٌ وَهِيَ فِي الشَّارِعِ."
      },
      {
        "id": 83,
        "uz": "جَمَالٌ (haydovchi) va u juda yaxshi.",
        "ar": "جَمَالٌ سَائِقٌ وَهُوَ نَشِيطٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "سِهَامُ (haydovchi — muannas) va u ko'chada.",
        "ar": "سِهَامُ سَائِقَةٌ نَشِيطَةٌ فِي الشَّارِعِ."
      },
      {
        "id": 85,
        "uz": "Men (haydovchi — muzakkar), sen esa (sotuvchi — muannas).",
        "ar": "أَنَا سَائِقٌ، وَأَنْتِ بَائِعَةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) ko'chada, u (qiz) ham ko'chada.",
        "ar": "هُوَ فِي الشَّارِعِ، وَهِيَ فِي الشَّارِعِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Alloh senga oson qilsin — va yordam bersin.",
        "ar": "يَسَّرَ اللَّهُ لَكَ وَأَعَانَكَ اللَّهُ."
      },
      {
        "id": 88,
        "uz": "Bu haydovchi (muzakkar)mi? — Ha, bu haydovchi.",
        "ar": "هَلْ هٰذَا سَائِقٌ؟ — نَعَمْ، هٰذَا سَائِقٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) sotuvchimi? — Yo'q, u (haydovchi).",
        "ar": "هَلْ هِيَ بَائِعَةٌ؟ — لَا، هِيَ سَائِقَةٌ."
      },
      {
        "id": 90,
        "uz": "جَمَالٌ va سِهَامُ har kuni ko'chada.",
        "ar": "جَمَالٌ وَسِهَامُ فِي الشَّارِعِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (sotuvchi — muzakkar) va u bozorda.",
        "ar": "هٰذَا بَائِعٌ وَهُوَ فِي السُّوقِ."
      },
      {
        "id": 92,
        "uz": "Bu (sotuvchi — muannas) va u bozorda.",
        "ar": "هٰذِهِ بَائِعَةٌ وَهِيَ فِي السُّوقِ."
      },
      {
        "id": 93,
        "uz": "كَمَالٌ (sotuvchi) va u juda yaxshi.",
        "ar": "كَمَالٌ بَائِعٌ وَهُوَ مُمْتَازٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "عَبِيرُ (sotuvchi — muannas) va u bozorda.",
        "ar": "عَبِيرُ بَائِعَةٌ مُمْتَازَةٌ فِي السُّوقِ."
      },
      {
        "id": 95,
        "uz": "Men (sotuvchi — muzakkar), sen esa (uchuvchi — muannas).",
        "ar": "أَنَا بَائِعٌ، وَأَنْتِ طَيَّارَةٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) bozorda, u (qiz) ham bozorda.",
        "ar": "هُوَ فِي السُّوقِ، وَهِيَ فِي السُّوقِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Yerga ekin ekaman — va hayvonlarni boqaman.",
        "ar": "أَزْرَعُ الْأَرْضَ وَأَرْعَى الْحَيَوَانَاتِ."
      },
      {
        "id": 98,
        "uz": "Bu sotuvchi (muzakkar)mi? — Ha, bu sotuvchi.",
        "ar": "هَلْ هٰذَا بَائِعٌ؟ — نَعَمْ، هٰذَا بَائِعٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) uchuvchimi? — Yo'q, u (sotuvchi).",
        "ar": "هَلْ هِيَ طَيَّارَةٌ؟ — لَا، هِيَ بَائِعَةٌ."
      },
      {
        "id": 100,
        "uz": "كَمَالٌ va عَبِيرُ har kuni bozorda.",
        "ar": "كَمَالٌ وَعَبِيرُ فِي السُّوقِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_5": {
    "title": "5-vahda: الدِّرَاسَةُ وَالْجَامِعَةُ (O'qish va universitet)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ كُلِّيَّةٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "مُخْتَبَرٌ",
          "صَفٌّ"
        ],
        "correct": 0,
        "rule": "«كُلِّيَّةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَبِيرٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ جَامِعَةٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "مَكْتَبَةٌ",
          "قَاعَةٌ"
        ],
        "correct": 1,
        "rule": "«جَامِعَةٌ» muannas birlik bo'lgani uchun mos shakl «كَبِيرَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«كُلِّيَّةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "kutubxona / laboratoriya",
          "zal / sinfxona",
          "fakultet / universitet",
          "kompyuter / doska"
        ],
        "correct": 2,
        "rule": "«كُلِّيَّةٌ» so'zining lug'aviy ma'nosi — «fakultet / universitet»."
      },
      {
        "id": 4,
        "q": "______ جَامِعَةٌ كَبِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جَامِعَةٌ كَبِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ كُلِّيَّةٌ كَبِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«كُلِّيَّةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ جَامِعَةٌ كَبِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جَامِعَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ مُصْطَفَى، وَهٰذَا ______ كَبِيرٌ.",
        "options": [
          "جَامِعَةٌ",
          "مَكْتَبَةٌ",
          "كُلِّيَّةٌ",
          "كَبِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَبِيرٌ» muzakkar birlik bo'lgani uchun «كُلِّيَّةٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "مُصْطَفَى وَسَكِينَةُ فِي ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "مَكْتَبَةٌ",
          "الْجَامِعَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْجَامِعَةِ» (universitet) keladi."
      },
      {
        "id": 9,
        "q": "«أَدْرُسُ فِي كُلِّيَّةِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "اللُّغَاتِ الشَّرْقِيَّةِ",
          "فِي السَّاعَةِ الثَّامِنَةِ",
          "أَرْبَعُ مُحَاضَرَاتٍ",
          "فِي الْمَكْتَبَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَدْرُسُ فِي كُلِّيَّةِ — اللُّغَاتِ الشَّرْقِيَّةِ» (Fakultetida o'qiyman — Sharq tillari)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "كُلِّيَّةٌ كَبِيرَةٌ",
          "جَامِعَةٌ كَبِيرَةٌ",
          "جَامِعَةٌ كَبِيرٌ",
          "هِيَ كُلِّيَّةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جَامِعَةٌ» bilan muannas shakl «كَبِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ مَكْتَبَةٌ ______ .",
        "options": [
          "وَاسِعٌ",
          "وَاسِعَةٌ",
          "صَفٌّ",
          "سَبُّورَةٌ"
        ],
        "correct": 0,
        "rule": "«مَكْتَبَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «وَاسِعٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ مُخْتَبَرٌ ______ .",
        "options": [
          "وَاسِعٌ",
          "وَاسِعَةٌ",
          "قَاعَةٌ",
          "حَاسُوبٌ"
        ],
        "correct": 1,
        "rule": "«مُخْتَبَرٌ» muannas birlik bo'lgani uchun mos shakl «وَاسِعَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«مَكْتَبَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "zal / sinfxona",
          "kompyuter / doska",
          "kutubxona / laboratoriya",
          "daftar / sumka"
        ],
        "correct": 2,
        "rule": "«مَكْتَبَةٌ» so'zining lug'aviy ma'nosi — «kutubxona / laboratoriya»."
      },
      {
        "id": 14,
        "q": "______ مُخْتَبَرٌ وَاسِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُخْتَبَرٌ وَاسِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ مَكْتَبَةٌ وَاسِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مَكْتَبَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ مُخْتَبَرٌ وَاسِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُخْتَبَرٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ يَحْيَى، وَهٰذَا ______ وَاسِعٌ.",
        "options": [
          "مُخْتَبَرٌ",
          "قَاعَةٌ",
          "مَكْتَبَةٌ",
          "وَاسِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «وَاسِعٌ» muzakkar birlik bo'lgani uchun «مَكْتَبَةٌ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "يَحْيَى وَرَيْحَانَةُ فِي ______ .",
        "options": [
          "وَاسِعٌ",
          "وَاسِعَةٌ",
          "قَاعَةٌ",
          "الْكُلِّيَّةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْكُلِّيَّةِ» (fakultet) keladi."
      },
      {
        "id": 19,
        "q": "«أَذْهَبُ إِلَى الْجَامِعَةِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي السَّاعَةِ الثَّامِنَةِ",
          "أَرْبَعُ مُحَاضَرَاتٍ",
          "فِي الْمَكْتَبَةِ",
          "فِي الدَّفْتَرِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَذْهَبُ إِلَى الْجَامِعَةِ — فِي السَّاعَةِ الثَّامِنَةِ» (Universitetga boraman — soat sakkizda)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مَكْتَبَةٌ وَاسِعَةٌ",
          "مُخْتَبَرٌ وَاسِعَةٌ",
          "مُخْتَبَرٌ وَاسِعٌ",
          "هِيَ مَكْتَبَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُخْتَبَرٌ» bilan muannas shakl «وَاسِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ قَاعَةٌ ______ .",
        "options": [
          "مُجَهَّزٌ",
          "مُجَهَّزَةٌ",
          "سَبُّورَةٌ",
          "حَقِيبَةٌ"
        ],
        "correct": 0,
        "rule": "«قَاعَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُجَهَّزٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ صَفٌّ ______ .",
        "options": [
          "مُجَهَّزٌ",
          "مُجَهَّزَةٌ",
          "حَاسُوبٌ",
          "دَفْتَرٌ"
        ],
        "correct": 1,
        "rule": "«صَفٌّ» muannas birlik bo'lgani uchun mos shakl «مُجَهَّزَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«قَاعَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "kompyuter / doska",
          "daftar / sumka",
          "zal / sinfxona",
          "ruchka / o'chirg'ich"
        ],
        "correct": 2,
        "rule": "«قَاعَةٌ» so'zining lug'aviy ma'nosi — «zal / sinfxona»."
      },
      {
        "id": 24,
        "q": "______ صَفٌّ مُجَهَّزَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«صَفٌّ مُجَهَّزَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ قَاعَةٌ مُجَهَّزٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«قَاعَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ صَفٌّ مُجَهَّزَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«صَفٌّ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ زَكَرِيَّا، وَهٰذَا ______ مُجَهَّزٌ.",
        "options": [
          "صَفٌّ",
          "حَاسُوبٌ",
          "قَاعَةٌ",
          "مُجَهَّزَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُجَهَّزٌ» muzakkar birlik bo'lgani uchun «قَاعَةٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "زَكَرِيَّا وَجُوَيْرِيَةُ فِي ______ .",
        "options": [
          "مُجَهَّزٌ",
          "مُجَهَّزَةٌ",
          "حَاسُوبٌ",
          "الْمَدْرَسَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدْرَسَةِ» (maktab) keladi."
      },
      {
        "id": 29,
        "q": "«عِنْدِي الْيَوْمَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَرْبَعُ مُحَاضَرَاتٍ",
          "فِي الْمَكْتَبَةِ",
          "فِي الدَّفْتَرِ",
          "فِي الصَّبَاحِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «عِنْدِي الْيَوْمَ — أَرْبَعُ مُحَاضَرَاتٍ» (Bugun menda bor — to'rtta ma'ruza)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "قَاعَةٌ مُجَهَّزَةٌ",
          "صَفٌّ مُجَهَّزَةٌ",
          "صَفٌّ مُجَهَّزٌ",
          "هِيَ قَاعَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «صَفٌّ» bilan muannas shakl «مُجَهَّزَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ حَاسُوبٌ ______ .",
        "options": [
          "حَدِيثٌ",
          "حَدِيثَةٌ",
          "حَقِيبَةٌ",
          "مِمْحَاةٌ"
        ],
        "correct": 0,
        "rule": "«حَاسُوبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «حَدِيثٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ سَبُّورَةٌ ______ .",
        "options": [
          "حَدِيثٌ",
          "حَدِيثَةٌ",
          "دَفْتَرٌ",
          "قَلَمٌ"
        ],
        "correct": 1,
        "rule": "«سَبُّورَةٌ» muannas birlik bo'lgani uchun mos shakl «حَدِيثَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«حَاسُوبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "daftar / sumka",
          "ruchka / o'chirg'ich",
          "kompyuter / doska",
          "imtihon / uy vazifasi"
        ],
        "correct": 2,
        "rule": "«حَاسُوبٌ» so'zining lug'aviy ma'nosi — «kompyuter / doska»."
      },
      {
        "id": 34,
        "q": "______ سَبُّورَةٌ حَدِيثَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«سَبُّورَةٌ حَدِيثَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ حَاسُوبٌ حَدِيثٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَاسُوبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ سَبُّورَةٌ حَدِيثَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«سَبُّورَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ أَيُّوبُ، وَهٰذَا ______ حَدِيثٌ.",
        "options": [
          "سَبُّورَةٌ",
          "دَفْتَرٌ",
          "حَاسُوبٌ",
          "حَدِيثَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «حَدِيثٌ» muzakkar birlik bo'lgani uchun «حَاسُوبٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "أَيُّوبُ وَمَيْمُونَةُ فِي ______ .",
        "options": [
          "حَدِيثٌ",
          "حَدِيثَةٌ",
          "دَفْتَرٌ",
          "الصَّفِّ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصَّفِّ» (sinf) keladi."
      },
      {
        "id": 39,
        "q": "«أَقْرَأُ الْكُتُبَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الْمَكْتَبَةِ",
          "فِي الدَّفْتَرِ",
          "فِي الصَّبَاحِ",
          "الْعَرَبِيَّةَ بِاجْتِهَادٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَقْرَأُ الْكُتُبَ — فِي الْمَكْتَبَةِ» (Kitoblarni o'qiyman — kutubxonada)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَاسُوبٌ حَدِيثَةٌ",
          "سَبُّورَةٌ حَدِيثَةٌ",
          "سَبُّورَةٌ حَدِيثٌ",
          "هِيَ حَاسُوبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «سَبُّورَةٌ» bilan muannas shakl «حَدِيثَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ دَفْتَرٌ ______ .",
        "options": [
          "جَدِيدٌ",
          "جَدِيدَةٌ",
          "مِمْحَاةٌ",
          "وَاجِبٌ"
        ],
        "correct": 0,
        "rule": "«دَفْتَرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَدِيدٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ حَقِيبَةٌ ______ .",
        "options": [
          "جَدِيدٌ",
          "جَدِيدَةٌ",
          "قَلَمٌ",
          "اِمْتِحَانٌ"
        ],
        "correct": 1,
        "rule": "«حَقِيبَةٌ» muannas birlik bo'lgani uchun mos shakl «جَدِيدَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«دَفْتَرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ruchka / o'chirg'ich",
          "imtihon / uy vazifasi",
          "daftar / sumka",
          "lug'at / jurnal"
        ],
        "correct": 2,
        "rule": "«دَفْتَرٌ» so'zining lug'aviy ma'nosi — «daftar / sumka»."
      },
      {
        "id": 44,
        "q": "______ حَقِيبَةٌ جَدِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَقِيبَةٌ جَدِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ دَفْتَرٌ جَدِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«دَفْتَرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ حَقِيبَةٌ جَدِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَقِيبَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ عِمْرَانُ، وَهٰذَا ______ جَدِيدٌ.",
        "options": [
          "حَقِيبَةٌ",
          "قَلَمٌ",
          "دَفْتَرٌ",
          "جَدِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَدِيدٌ» muzakkar birlik bo'lgani uchun «دَفْتَرٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "عِمْرَانُ وَأُمَيْمَةُ فِي ______ .",
        "options": [
          "جَدِيدٌ",
          "جَدِيدَةٌ",
          "قَلَمٌ",
          "الطَّالِبِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الطَّالِبِ» (talaba) keladi."
      },
      {
        "id": 49,
        "q": "«أَكْتُبُ الْوَاجِبَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الدَّفْتَرِ",
          "فِي الصَّبَاحِ",
          "الْعَرَبِيَّةَ بِاجْتِهَادٍ",
          "مِنَ الْمَكْتَبَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَكْتُبُ الْوَاجِبَ — فِي الدَّفْتَرِ» (Vazifani yozaman — daftarga)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "دَفْتَرٌ جَدِيدَةٌ",
          "حَقِيبَةٌ جَدِيدَةٌ",
          "حَقِيبَةٌ جَدِيدٌ",
          "هِيَ دَفْتَرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَقِيبَةٌ» bilan muannas shakl «جَدِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ قَلَمٌ ______ .",
        "options": [
          "أَزْرَقُ",
          "زَرْقَاءُ",
          "وَاجِبٌ",
          "مَجَلَّةٌ"
        ],
        "correct": 0,
        "rule": "«قَلَمٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أَزْرَقُ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ مِمْحَاةٌ ______ .",
        "options": [
          "أَزْرَقُ",
          "زَرْقَاءُ",
          "اِمْتِحَانٌ",
          "قَامُوسٌ"
        ],
        "correct": 1,
        "rule": "«مِمْحَاةٌ» muannas birlik bo'lgani uchun mos shakl «زَرْقَاءُ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«قَلَمٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "imtihon / uy vazifasi",
          "lug'at / jurnal",
          "ruchka / o'chirg'ich",
          "professor / ustoz"
        ],
        "correct": 2,
        "rule": "«قَلَمٌ» so'zining lug'aviy ma'nosi — «ruchka / o'chirg'ich»."
      },
      {
        "id": 54,
        "q": "______ مِمْحَاةٌ زَرْقَاءُ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مِمْحَاةٌ زَرْقَاءُ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ قَلَمٌ أَزْرَقُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«قَلَمٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ مِمْحَاةٌ زَرْقَاءُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مِمْحَاةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ لُقْمَانُ، وَهٰذَا ______ أَزْرَقُ.",
        "options": [
          "مِمْحَاةٌ",
          "اِمْتِحَانٌ",
          "قَلَمٌ",
          "زَرْقَاءُ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أَزْرَقُ» muzakkar birlik bo'lgani uchun «قَلَمٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "لُقْمَانُ وَشَيْمَاءُ فِي ______ .",
        "options": [
          "أَزْرَقُ",
          "زَرْقَاءُ",
          "اِمْتِحَانٌ",
          "الطَّاوِلَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الطَّاوِلَةِ» (stol) keladi."
      },
      {
        "id": 59,
        "q": "«الِامْتِحَانُ غَدًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الصَّبَاحِ",
          "الْعَرَبِيَّةَ بِاجْتِهَادٍ",
          "مِنَ الْمَكْتَبَةِ",
          "الدَّرْسَ عَلَى السَّبُّورَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الِامْتِحَانُ غَدًا — فِي الصَّبَاحِ» (Imtihon ertaga — ertalab)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "قَلَمٌ زَرْقَاءُ",
          "مِمْحَاةٌ زَرْقَاءُ",
          "مِمْحَاةٌ أَزْرَقُ",
          "هِيَ قَلَمٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مِمْحَاةٌ» bilan muannas shakl «زَرْقَاءُ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ اِمْتِحَانٌ ______ .",
        "options": [
          "صَعْبٌ",
          "صَعْبَةٌ",
          "مَجَلَّةٌ",
          "أُسْتَاذَةٌ"
        ],
        "correct": 0,
        "rule": "«اِمْتِحَانٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «صَعْبٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ وَاجِبٌ ______ .",
        "options": [
          "صَعْبٌ",
          "صَعْبَةٌ",
          "قَامُوسٌ",
          "أُسْتَاذٌ"
        ],
        "correct": 1,
        "rule": "«وَاجِبٌ» muannas birlik bo'lgani uchun mos shakl «صَعْبَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«اِمْتِحَانٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "lug'at / jurnal",
          "professor / ustoz",
          "imtihon / uy vazifasi",
          "kursdosh (o'g'il / qiz)"
        ],
        "correct": 2,
        "rule": "«اِمْتِحَانٌ» so'zining lug'aviy ma'nosi — «imtihon / uy vazifasi»."
      },
      {
        "id": 64,
        "q": "______ وَاجِبٌ صَعْبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«وَاجِبٌ صَعْبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ اِمْتِحَانٌ صَعْبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«اِمْتِحَانٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ وَاجِبٌ صَعْبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«وَاجِبٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ مَرْوَانُ، وَهٰذَا ______ صَعْبٌ.",
        "options": [
          "وَاجِبٌ",
          "قَامُوسٌ",
          "اِمْتِحَانٌ",
          "صَعْبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «صَعْبٌ» muzakkar birlik bo'lgani uchun «اِمْتِحَانٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "مَرْوَانُ وَآسِيَةُ فِي ______ .",
        "options": [
          "صَعْبٌ",
          "صَعْبَةٌ",
          "قَامُوسٌ",
          "الدَّرْسِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الدَّرْسِ» (dars) keladi."
      },
      {
        "id": 69,
        "q": "«أَتَعَلَّمُ اللُّغَةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْعَرَبِيَّةَ بِاجْتِهَادٍ",
          "مِنَ الْمَكْتَبَةِ",
          "الدَّرْسَ عَلَى السَّبُّورَةِ",
          "الِامْتِحَانِ بِتَفَوُّقٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَتَعَلَّمُ اللُّغَةَ — الْعَرَبِيَّةَ بِاجْتِهَادٍ» (Tilni o'rganaman — arab tilini qunt bilan)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "اِمْتِحَانٌ صَعْبَةٌ",
          "وَاجِبٌ صَعْبَةٌ",
          "وَاجِبٌ صَعْبٌ",
          "هِيَ اِمْتِحَانٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «وَاجِبٌ» bilan muannas shakl «صَعْبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ قَامُوسٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "أُسْتَاذَةٌ",
          "زَمِيلَةٌ"
        ],
        "correct": 0,
        "rule": "«قَامُوسٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُفِيدٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ مَجَلَّةٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "أُسْتَاذٌ",
          "زَمِيلٌ"
        ],
        "correct": 1,
        "rule": "«مَجَلَّةٌ» muannas birlik bo'lgani uchun mos shakl «مُفِيدَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«قَامُوسٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "professor / ustoz",
          "kursdosh (o'g'il / qiz)",
          "lug'at / jurnal",
          "fakultet / universitet"
        ],
        "correct": 2,
        "rule": "«قَامُوسٌ» so'zining lug'aviy ma'nosi — «lug'at / jurnal»."
      },
      {
        "id": 74,
        "q": "______ مَجَلَّةٌ مُفِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مَجَلَّةٌ مُفِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ قَامُوسٌ مُفِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«قَامُوسٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ مَجَلَّةٌ مُفِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مَجَلَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ سُفْيَانُ، وَهٰذَا ______ مُفِيدٌ.",
        "options": [
          "مَجَلَّةٌ",
          "أُسْتَاذٌ",
          "قَامُوسٌ",
          "مُفِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُفِيدٌ» muzakkar birlik bo'lgani uchun «قَامُوسٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "سُفْيَانُ وَمَلَكُ فِي ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "أُسْتَاذٌ",
          "الْمَكْتَبَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَكْتَبَةِ» (kutubxona) keladi."
      },
      {
        "id": 79,
        "q": "«أَسْتَعِيرُ كِتَابًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "مِنَ الْمَكْتَبَةِ",
          "الدَّرْسَ عَلَى السَّبُّورَةِ",
          "الِامْتِحَانِ بِتَفَوُّقٍ",
          "اللُّغَاتِ الشَّرْقِيَّةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَسْتَعِيرُ كِتَابًا — مِنَ الْمَكْتَبَةِ» (Kitob ijaraga olaman — kutubxonadan)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "قَامُوسٌ مُفِيدَةٌ",
          "مَجَلَّةٌ مُفِيدَةٌ",
          "مَجَلَّةٌ مُفِيدٌ",
          "هِيَ قَامُوسٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مَجَلَّةٌ» bilan muannas shakl «مُفِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ أُسْتَاذٌ ______ .",
        "options": [
          "مُحْتَرَمٌ",
          "مُحْتَرَمَةٌ",
          "زَمِيلَةٌ",
          "جَامِعَةٌ"
        ],
        "correct": 0,
        "rule": "«أُسْتَاذٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُحْتَرَمٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ أُسْتَاذَةٌ ______ .",
        "options": [
          "مُحْتَرَمٌ",
          "مُحْتَرَمَةٌ",
          "زَمِيلٌ",
          "كُلِّيَّةٌ"
        ],
        "correct": 1,
        "rule": "«أُسْتَاذَةٌ» muannas birlik bo'lgani uchun mos shakl «مُحْتَرَمَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«أُسْتَاذٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "kursdosh (o'g'il / qiz)",
          "fakultet / universitet",
          "professor / ustoz",
          "kutubxona / laboratoriya"
        ],
        "correct": 2,
        "rule": "«أُسْتَاذٌ» so'zining lug'aviy ma'nosi — «professor / ustoz»."
      },
      {
        "id": 84,
        "q": "______ أُسْتَاذَةٌ مُحْتَرَمَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُسْتَاذَةٌ مُحْتَرَمَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ أُسْتَاذٌ مُحْتَرَمٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أُسْتَاذٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ أُسْتَاذَةٌ مُحْتَرَمَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُسْتَاذَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ حُذَيْفَةُ، وَهٰذَا ______ مُحْتَرَمٌ.",
        "options": [
          "أُسْتَاذَةٌ",
          "زَمِيلٌ",
          "أُسْتَاذٌ",
          "مُحْتَرَمَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُحْتَرَمٌ» muzakkar birlik bo'lgani uchun «أُسْتَاذٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "حُذَيْفَةُ وَرَوْضَةُ فِي ______ .",
        "options": [
          "مُحْتَرَمٌ",
          "مُحْتَرَمَةٌ",
          "زَمِيلٌ",
          "الْقِسْمِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْقِسْمِ» (bo'lim) keladi."
      },
      {
        "id": 89,
        "q": "«الْمُعَلِّمُ يَشْرَحُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الدَّرْسَ عَلَى السَّبُّورَةِ",
          "الِامْتِحَانِ بِتَفَوُّقٍ",
          "اللُّغَاتِ الشَّرْقِيَّةِ",
          "فِي السَّاعَةِ الثَّامِنَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْمُعَلِّمُ يَشْرَحُ — الدَّرْسَ عَلَى السَّبُّورَةِ» (O'qituvchi tushuntiradi — darsni doskada)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أُسْتَاذٌ مُحْتَرَمَةٌ",
          "أُسْتَاذَةٌ مُحْتَرَمَةٌ",
          "أُسْتَاذَةٌ مُحْتَرَمٌ",
          "هِيَ أُسْتَاذٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُسْتَاذَةٌ» bilan muannas shakl «مُحْتَرَمَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ زَمِيلٌ ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "جَامِعَةٌ",
          "مُخْتَبَرٌ"
        ],
        "correct": 0,
        "rule": "«زَمِيلٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «نَشِيطٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ زَمِيلَةٌ ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "كُلِّيَّةٌ",
          "مَكْتَبَةٌ"
        ],
        "correct": 1,
        "rule": "«زَمِيلَةٌ» muannas birlik bo'lgani uchun mos shakl «نَشِيطَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«زَمِيلٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "fakultet / universitet",
          "kutubxona / laboratoriya",
          "kursdosh (o'g'il / qiz)",
          "zal / sinfxona"
        ],
        "correct": 2,
        "rule": "«زَمِيلٌ» so'zining lug'aviy ma'nosi — «kursdosh (o'g'il / qiz)»."
      },
      {
        "id": 94,
        "q": "______ زَمِيلَةٌ نَشِيطَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«زَمِيلَةٌ نَشِيطَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ زَمِيلٌ نَشِيطٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«زَمِيلٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ زَمِيلَةٌ نَشِيطَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«زَمِيلَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ عَبَّاسٌ، وَهٰذَا ______ نَشِيطٌ.",
        "options": [
          "زَمِيلَةٌ",
          "كُلِّيَّةٌ",
          "زَمِيلٌ",
          "نَشِيطَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «نَشِيطٌ» muzakkar birlik bo'lgani uchun «زَمِيلٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "عَبَّاسٌ وَتَسْنِيمُ فِي ______ .",
        "options": [
          "نَشِيطٌ",
          "نَشِيطَةٌ",
          "كُلِّيَّةٌ",
          "الْفَصْلِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْفَصْلِ» (guruh) keladi."
      },
      {
        "id": 99,
        "q": "«نَجَحْتُ فِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "الِامْتِحَانِ بِتَفَوُّقٍ",
          "اللُّغَاتِ الشَّرْقِيَّةِ",
          "فِي السَّاعَةِ الثَّامِنَةِ",
          "أَرْبَعُ مُحَاضَرَاتٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «نَجَحْتُ فِي — الِامْتِحَانِ بِتَفَوُّقٍ» (Muvaffaqiyatli o'tdim — imtihondan a'lo bahoga)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "زَمِيلٌ نَشِيطَةٌ",
          "زَمِيلَةٌ نَشِيطَةٌ",
          "زَمِيلَةٌ نَشِيطٌ",
          "هِيَ زَمِيلٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «زَمِيلَةٌ» bilan muannas shakl «نَشِيطَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (fakultet / universitet — muzakkar) va u universitetda.",
        "ar": "هٰذَا كُلِّيَّةٌ وَهُوَ فِي الْجَامِعَةِ."
      },
      {
        "id": 2,
        "uz": "Bu (fakultet / universitet — muannas) va u universitetda.",
        "ar": "هٰذِهِ جَامِعَةٌ وَهِيَ فِي الْجَامِعَةِ."
      },
      {
        "id": 3,
        "uz": "مُصْطَفَى (fakultet / universitet) va u juda yaxshi.",
        "ar": "مُصْطَفَى كُلِّيَّةٌ وَهُوَ كَبِيرٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "سَكِينَةُ (fakultet / universitet — muannas) va u universitetda.",
        "ar": "سَكِينَةُ جَامِعَةٌ كَبِيرَةٌ فِي الْجَامِعَةِ."
      },
      {
        "id": 5,
        "uz": "Men (fakultet / universitet — muzakkar), sen esa (kutubxona / laboratoriya — muannas).",
        "ar": "أَنَا كُلِّيَّةٌ، وَأَنْتِ مُخْتَبَرٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) universitetda, u (qiz) ham universitetda.",
        "ar": "هُوَ فِي الْجَامِعَةِ، وَهِيَ فِي الْجَامِعَةِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Fakultetida o'qiyman — Sharq tillari.",
        "ar": "أَدْرُسُ فِي كُلِّيَّةِ اللُّغَاتِ الشَّرْقِيَّةِ."
      },
      {
        "id": 8,
        "uz": "Bu fakultet / universitet (muzakkar)mi? — Ha, bu fakultet / universitet.",
        "ar": "هَلْ هٰذَا كُلِّيَّةٌ؟ — نَعَمْ، هٰذَا كُلِّيَّةٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) kutubxona / laboratoriyami? — Yo'q, u (fakultet / universitet).",
        "ar": "هَلْ هِيَ مُخْتَبَرٌ؟ — لَا، هِيَ جَامِعَةٌ."
      },
      {
        "id": 10,
        "uz": "مُصْطَفَى va سَكِينَةُ har kuni universitetda.",
        "ar": "مُصْطَفَى وَسَكِينَةُ فِي الْجَامِعَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (kutubxona / laboratoriya — muzakkar) va u fakultetda.",
        "ar": "هٰذَا مَكْتَبَةٌ وَهُوَ فِي الْكُلِّيَّةِ."
      },
      {
        "id": 12,
        "uz": "Bu (kutubxona / laboratoriya — muannas) va u fakultetda.",
        "ar": "هٰذِهِ مُخْتَبَرٌ وَهِيَ فِي الْكُلِّيَّةِ."
      },
      {
        "id": 13,
        "uz": "يَحْيَى (kutubxona / laboratoriya) va u juda yaxshi.",
        "ar": "يَحْيَى مَكْتَبَةٌ وَهُوَ وَاسِعٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "رَيْحَانَةُ (kutubxona / laboratoriya — muannas) va u fakultetda.",
        "ar": "رَيْحَانَةُ مُخْتَبَرٌ وَاسِعَةٌ فِي الْكُلِّيَّةِ."
      },
      {
        "id": 15,
        "uz": "Men (kutubxona / laboratoriya — muzakkar), sen esa (zal / sinfxona — muannas).",
        "ar": "أَنَا مَكْتَبَةٌ، وَأَنْتِ صَفٌّ."
      },
      {
        "id": 16,
        "uz": "U (yigit) fakultetda, u (qiz) ham fakultetda.",
        "ar": "هُوَ فِي الْكُلِّيَّةِ، وَهِيَ فِي الْكُلِّيَّةِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Universitetga boraman — soat sakkizda.",
        "ar": "أَذْهَبُ إِلَى الْجَامِعَةِ فِي السَّاعَةِ الثَّامِنَةِ."
      },
      {
        "id": 18,
        "uz": "Bu kutubxona / laboratoriya (muzakkar)mi? — Ha, bu kutubxona / laboratoriya.",
        "ar": "هَلْ هٰذَا مَكْتَبَةٌ؟ — نَعَمْ، هٰذَا مَكْتَبَةٌ."
      },
      {
        "id": 19,
        "uz": "U (qiz) zal / sinfxonami? — Yo'q, u (kutubxona / laboratoriya).",
        "ar": "هَلْ هِيَ صَفٌّ؟ — لَا، هِيَ مُخْتَبَرٌ."
      },
      {
        "id": 20,
        "uz": "يَحْيَى va رَيْحَانَةُ har kuni fakultetda.",
        "ar": "يَحْيَى وَرَيْحَانَةُ فِي الْكُلِّيَّةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (zal / sinfxona — muzakkar) va u maktabda.",
        "ar": "هٰذَا قَاعَةٌ وَهُوَ فِي الْمَدْرَسَةِ."
      },
      {
        "id": 22,
        "uz": "Bu (zal / sinfxona — muannas) va u maktabda.",
        "ar": "هٰذِهِ صَفٌّ وَهِيَ فِي الْمَدْرَسَةِ."
      },
      {
        "id": 23,
        "uz": "زَكَرِيَّا (zal / sinfxona) va u juda yaxshi.",
        "ar": "زَكَرِيَّا قَاعَةٌ وَهُوَ مُجَهَّزٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "جُوَيْرِيَةُ (zal / sinfxona — muannas) va u maktabda.",
        "ar": "جُوَيْرِيَةُ صَفٌّ مُجَهَّزَةٌ فِي الْمَدْرَسَةِ."
      },
      {
        "id": 25,
        "uz": "Men (zal / sinfxona — muzakkar), sen esa (kompyuter / doska — muannas).",
        "ar": "أَنَا قَاعَةٌ، وَأَنْتِ سَبُّورَةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) maktabda, u (qiz) ham maktabda.",
        "ar": "هُوَ فِي الْمَدْرَسَةِ، وَهِيَ فِي الْمَدْرَسَةِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Bugun menda bor — to'rtta ma'ruza.",
        "ar": "عِنْدِي الْيَوْمَ أَرْبَعُ مُحَاضَرَاتٍ."
      },
      {
        "id": 28,
        "uz": "Bu zal / sinfxona (muzakkar)mi? — Ha, bu zal / sinfxona.",
        "ar": "هَلْ هٰذَا قَاعَةٌ؟ — نَعَمْ، هٰذَا قَاعَةٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) kompyuter / doskami? — Yo'q, u (zal / sinfxona).",
        "ar": "هَلْ هِيَ سَبُّورَةٌ؟ — لَا، هِيَ صَفٌّ."
      },
      {
        "id": 30,
        "uz": "زَكَرِيَّا va جُوَيْرِيَةُ har kuni maktabda.",
        "ar": "زَكَرِيَّا وَجُوَيْرِيَةُ فِي الْمَدْرَسَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (kompyuter / doska — muzakkar) va u sinfda.",
        "ar": "هٰذَا حَاسُوبٌ وَهُوَ فِي الصَّفِّ."
      },
      {
        "id": 32,
        "uz": "Bu (kompyuter / doska — muannas) va u sinfda.",
        "ar": "هٰذِهِ سَبُّورَةٌ وَهِيَ فِي الصَّفِّ."
      },
      {
        "id": 33,
        "uz": "أَيُّوبُ (kompyuter / doska) va u juda yaxshi.",
        "ar": "أَيُّوبُ حَاسُوبٌ وَهُوَ حَدِيثٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "مَيْمُونَةُ (kompyuter / doska — muannas) va u sinfda.",
        "ar": "مَيْمُونَةُ سَبُّورَةٌ حَدِيثَةٌ فِي الصَّفِّ."
      },
      {
        "id": 35,
        "uz": "Men (kompyuter / doska — muzakkar), sen esa (daftar / sumka — muannas).",
        "ar": "أَنَا حَاسُوبٌ، وَأَنْتِ حَقِيبَةٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) sinfda, u (qiz) ham sinfda.",
        "ar": "هُوَ فِي الصَّفِّ، وَهِيَ فِي الصَّفِّ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Kitoblarni o'qiyman — kutubxonada.",
        "ar": "أَقْرَأُ الْكُتُبَ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 38,
        "uz": "Bu kompyuter / doska (muzakkar)mi? — Ha, bu kompyuter / doska.",
        "ar": "هَلْ هٰذَا حَاسُوبٌ؟ — نَعَمْ، هٰذَا حَاسُوبٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) daftar / sumkami? — Yo'q, u (kompyuter / doska).",
        "ar": "هَلْ هِيَ حَقِيبَةٌ؟ — لَا، هِيَ سَبُّورَةٌ."
      },
      {
        "id": 40,
        "uz": "أَيُّوبُ va مَيْمُونَةُ har kuni sinfda.",
        "ar": "أَيُّوبُ وَمَيْمُونَةُ فِي الصَّفِّ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (daftar / sumka — muzakkar) va u talabada.",
        "ar": "هٰذَا دَفْتَرٌ وَهُوَ فِي الطَّالِبِ."
      },
      {
        "id": 42,
        "uz": "Bu (daftar / sumka — muannas) va u talabada.",
        "ar": "هٰذِهِ حَقِيبَةٌ وَهِيَ فِي الطَّالِبِ."
      },
      {
        "id": 43,
        "uz": "عِمْرَانُ (daftar / sumka) va u juda yaxshi.",
        "ar": "عِمْرَانُ دَفْتَرٌ وَهُوَ جَدِيدٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "أُمَيْمَةُ (daftar / sumka — muannas) va u talabada.",
        "ar": "أُمَيْمَةُ حَقِيبَةٌ جَدِيدَةٌ فِي الطَّالِبِ."
      },
      {
        "id": 45,
        "uz": "Men (daftar / sumka — muzakkar), sen esa (ruchka / o'chirg'ich — muannas).",
        "ar": "أَنَا دَفْتَرٌ، وَأَنْتِ مِمْحَاةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) talabada, u (qiz) ham talabada.",
        "ar": "هُوَ فِي الطَّالِبِ، وَهِيَ فِي الطَّالِبِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Vazifani yozaman — daftarga.",
        "ar": "أَكْتُبُ الْوَاجِبَ فِي الدَّفْتَرِ."
      },
      {
        "id": 48,
        "uz": "Bu daftar / sumka (muzakkar)mi? — Ha, bu daftar / sumka.",
        "ar": "هَلْ هٰذَا دَفْتَرٌ؟ — نَعَمْ، هٰذَا دَفْتَرٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) ruchka / o'chirg'ichmi? — Yo'q, u (daftar / sumka).",
        "ar": "هَلْ هِيَ مِمْحَاةٌ؟ — لَا، هِيَ حَقِيبَةٌ."
      },
      {
        "id": 50,
        "uz": "عِمْرَانُ va أُمَيْمَةُ har kuni talabada.",
        "ar": "عِمْرَانُ وَأُمَيْمَةُ فِي الطَّالِبِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (ruchka / o'chirg'ich — muzakkar) va u stolda.",
        "ar": "هٰذَا قَلَمٌ وَهُوَ فِي الطَّاوِلَةِ."
      },
      {
        "id": 52,
        "uz": "Bu (ruchka / o'chirg'ich — muannas) va u stolda.",
        "ar": "هٰذِهِ مِمْحَاةٌ وَهِيَ فِي الطَّاوِلَةِ."
      },
      {
        "id": 53,
        "uz": "لُقْمَانُ (ruchka / o'chirg'ich) va u juda yaxshi.",
        "ar": "لُقْمَانُ قَلَمٌ وَهُوَ أَزْرَقُ جِدًّا."
      },
      {
        "id": 54,
        "uz": "شَيْمَاءُ (ruchka / o'chirg'ich — muannas) va u stolda.",
        "ar": "شَيْمَاءُ مِمْحَاةٌ زَرْقَاءُ فِي الطَّاوِلَةِ."
      },
      {
        "id": 55,
        "uz": "Men (ruchka / o'chirg'ich — muzakkar), sen esa (imtihon / uy vazifasi — muannas).",
        "ar": "أَنَا قَلَمٌ، وَأَنْتِ وَاجِبٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) stolda, u (qiz) ham stolda.",
        "ar": "هُوَ فِي الطَّاوِلَةِ، وَهِيَ فِي الطَّاوِلَةِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Imtihon ertaga — ertalab.",
        "ar": "الِامْتِحَانُ غَدًا فِي الصَّبَاحِ."
      },
      {
        "id": 58,
        "uz": "Bu ruchka / o'chirg'ich (muzakkar)mi? — Ha, bu ruchka / o'chirg'ich.",
        "ar": "هَلْ هٰذَا قَلَمٌ؟ — نَعَمْ، هٰذَا قَلَمٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) imtihon / uy vazifasimi? — Yo'q, u (ruchka / o'chirg'ich).",
        "ar": "هَلْ هِيَ وَاجِبٌ؟ — لَا، هِيَ مِمْحَاةٌ."
      },
      {
        "id": 60,
        "uz": "لُقْمَانُ va شَيْمَاءُ har kuni stolda.",
        "ar": "لُقْمَانُ وَشَيْمَاءُ فِي الطَّاوِلَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (imtihon / uy vazifasi — muzakkar) va u darsda.",
        "ar": "هٰذَا اِمْتِحَانٌ وَهُوَ فِي الدَّرْسِ."
      },
      {
        "id": 62,
        "uz": "Bu (imtihon / uy vazifasi — muannas) va u darsda.",
        "ar": "هٰذِهِ وَاجِبٌ وَهِيَ فِي الدَّرْسِ."
      },
      {
        "id": 63,
        "uz": "مَرْوَانُ (imtihon / uy vazifasi) va u juda yaxshi.",
        "ar": "مَرْوَانُ اِمْتِحَانٌ وَهُوَ صَعْبٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "آسِيَةُ (imtihon / uy vazifasi — muannas) va u darsda.",
        "ar": "آسِيَةُ وَاجِبٌ صَعْبَةٌ فِي الدَّرْسِ."
      },
      {
        "id": 65,
        "uz": "Men (imtihon / uy vazifasi — muzakkar), sen esa (lug'at / jurnal — muannas).",
        "ar": "أَنَا اِمْتِحَانٌ، وَأَنْتِ مَجَلَّةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) darsda, u (qiz) ham darsda.",
        "ar": "هُوَ فِي الدَّرْسِ، وَهِيَ فِي الدَّرْسِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Tilni o'rganaman — arab tilini qunt bilan.",
        "ar": "أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ بِاجْتِهَادٍ."
      },
      {
        "id": 68,
        "uz": "Bu imtihon / uy vazifasi (muzakkar)mi? — Ha, bu imtihon / uy vazifasi.",
        "ar": "هَلْ هٰذَا اِمْتِحَانٌ؟ — نَعَمْ، هٰذَا اِمْتِحَانٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) lug'at / jurnalmi? — Yo'q, u (imtihon / uy vazifasi).",
        "ar": "هَلْ هِيَ مَجَلَّةٌ؟ — لَا، هِيَ وَاجِبٌ."
      },
      {
        "id": 70,
        "uz": "مَرْوَانُ va آسِيَةُ har kuni darsda.",
        "ar": "مَرْوَانُ وَآسِيَةُ فِي الدَّرْسِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (lug'at / jurnal — muzakkar) va u kutubxonada.",
        "ar": "هٰذَا قَامُوسٌ وَهُوَ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 72,
        "uz": "Bu (lug'at / jurnal — muannas) va u kutubxonada.",
        "ar": "هٰذِهِ مَجَلَّةٌ وَهِيَ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 73,
        "uz": "سُفْيَانُ (lug'at / jurnal) va u juda yaxshi.",
        "ar": "سُفْيَانُ قَامُوسٌ وَهُوَ مُفِيدٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "مَلَكُ (lug'at / jurnal — muannas) va u kutubxonada.",
        "ar": "مَلَكُ مَجَلَّةٌ مُفِيدَةٌ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 75,
        "uz": "Men (lug'at / jurnal — muzakkar), sen esa (professor / ustoz — muannas).",
        "ar": "أَنَا قَامُوسٌ، وَأَنْتِ أُسْتَاذَةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) kutubxonada, u (qiz) ham kutubxonada.",
        "ar": "هُوَ فِي الْمَكْتَبَةِ، وَهِيَ فِي الْمَكْتَبَةِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Kitob ijaraga olaman — kutubxonadan.",
        "ar": "أَسْتَعِيرُ كِتَابًا مِنَ الْمَكْتَبَةِ."
      },
      {
        "id": 78,
        "uz": "Bu lug'at / jurnal (muzakkar)mi? — Ha, bu lug'at / jurnal.",
        "ar": "هَلْ هٰذَا قَامُوسٌ؟ — نَعَمْ، هٰذَا قَامُوسٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) professor / ustozmi? — Yo'q, u (lug'at / jurnal).",
        "ar": "هَلْ هِيَ أُسْتَاذَةٌ؟ — لَا، هِيَ مَجَلَّةٌ."
      },
      {
        "id": 80,
        "uz": "سُفْيَانُ va مَلَكُ har kuni kutubxonada.",
        "ar": "سُفْيَانُ وَمَلَكُ فِي الْمَكْتَبَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (professor / ustoz — muzakkar) va u bo'limda.",
        "ar": "هٰذَا أُسْتَاذٌ وَهُوَ فِي الْقِسْمِ."
      },
      {
        "id": 82,
        "uz": "Bu (professor / ustoz — muannas) va u bo'limda.",
        "ar": "هٰذِهِ أُسْتَاذَةٌ وَهِيَ فِي الْقِسْمِ."
      },
      {
        "id": 83,
        "uz": "حُذَيْفَةُ (professor / ustoz) va u juda yaxshi.",
        "ar": "حُذَيْفَةُ أُسْتَاذٌ وَهُوَ مُحْتَرَمٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "رَوْضَةُ (professor / ustoz — muannas) va u bo'limda.",
        "ar": "رَوْضَةُ أُسْتَاذَةٌ مُحْتَرَمَةٌ فِي الْقِسْمِ."
      },
      {
        "id": 85,
        "uz": "Men (professor / ustoz — muzakkar), sen esa (kursdosh (o'g'il / qiz) — muannas).",
        "ar": "أَنَا أُسْتَاذٌ، وَأَنْتِ زَمِيلَةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) bo'limda, u (qiz) ham bo'limda.",
        "ar": "هُوَ فِي الْقِسْمِ، وَهِيَ فِي الْقِسْمِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: O'qituvchi tushuntiradi — darsni doskada.",
        "ar": "الْمُعَلِّمُ يَشْرَحُ الدَّرْسَ عَلَى السَّبُّورَةِ."
      },
      {
        "id": 88,
        "uz": "Bu professor / ustoz (muzakkar)mi? — Ha, bu professor / ustoz.",
        "ar": "هَلْ هٰذَا أُسْتَاذٌ؟ — نَعَمْ، هٰذَا أُسْتَاذٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) kursdosh (o'g'il / qiz)mi? — Yo'q, u (professor / ustoz).",
        "ar": "هَلْ هِيَ زَمِيلَةٌ؟ — لَا، هِيَ أُسْتَاذَةٌ."
      },
      {
        "id": 90,
        "uz": "حُذَيْفَةُ va رَوْضَةُ har kuni bo'limda.",
        "ar": "حُذَيْفَةُ وَرَوْضَةُ فِي الْقِسْمِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (kursdosh (o'g'il / qiz) — muzakkar) va u guruhda.",
        "ar": "هٰذَا زَمِيلٌ وَهُوَ فِي الْفَصْلِ."
      },
      {
        "id": 92,
        "uz": "Bu (kursdosh (o'g'il / qiz) — muannas) va u guruhda.",
        "ar": "هٰذِهِ زَمِيلَةٌ وَهِيَ فِي الْفَصْلِ."
      },
      {
        "id": 93,
        "uz": "عَبَّاسٌ (kursdosh (o'g'il / qiz)) va u juda yaxshi.",
        "ar": "عَبَّاسٌ زَمِيلٌ وَهُوَ نَشِيطٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "تَسْنِيمُ (kursdosh (o'g'il / qiz) — muannas) va u guruhda.",
        "ar": "تَسْنِيمُ زَمِيلَةٌ نَشِيطَةٌ فِي الْفَصْلِ."
      },
      {
        "id": 95,
        "uz": "Men (kursdosh (o'g'il / qiz) — muzakkar), sen esa (fakultet / universitet — muannas).",
        "ar": "أَنَا زَمِيلٌ، وَأَنْتِ جَامِعَةٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) guruhda, u (qiz) ham guruhda.",
        "ar": "هُوَ فِي الْفَصْلِ، وَهِيَ فِي الْفَصْلِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Muvaffaqiyatli o'tdim — imtihondan a'lo bahoga.",
        "ar": "نَجَحْتُ فِي الِامْتِحَانِ بِتَفَوُّقٍ."
      },
      {
        "id": 98,
        "uz": "Bu kursdosh (o'g'il / qiz) (muzakkar)mi? — Ha, bu kursdosh (o'g'il / qiz).",
        "ar": "هَلْ هٰذَا زَمِيلٌ؟ — نَعَمْ، هٰذَا زَمِيلٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) fakultet / universitetmi? — Yo'q, u (kursdosh (o'g'il / qiz)).",
        "ar": "هَلْ هِيَ جَامِعَةٌ؟ — لَا، هِيَ زَمِيلَةٌ."
      },
      {
        "id": 100,
        "uz": "عَبَّاسٌ va تَسْنِيمُ har kuni guruhda.",
        "ar": "عَبَّاسٌ وَتَسْنِيمُ فِي الْفَصْلِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_6": {
    "title": "6-vahda: الطَّعَامُ وَالشَّرَابُ (Ovqat va ichimliklar)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ خُبْزٌ ______ .",
        "options": [
          "طَازَجٌ",
          "طَازَجَةٌ",
          "لَحْمٌ",
          "دَجَاجٌ"
        ],
        "correct": 0,
        "rule": "«خُبْزٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «طَازَجٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ جُبْنٌ ______ .",
        "options": [
          "طَازَجٌ",
          "طَازَجَةٌ",
          "أَرُزٌّ",
          "سَمَكٌ"
        ],
        "correct": 1,
        "rule": "«جُبْنٌ» muannas birlik bo'lgani uchun mos shakl «طَازَجَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«خُبْزٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "guruch / go'sht",
          "baliq / tovuq go'shti",
          "non / pishloq",
          "olma / apelsin"
        ],
        "correct": 2,
        "rule": "«خُبْزٌ» so'zining lug'aviy ma'nosi — «non / pishloq»."
      },
      {
        "id": 4,
        "q": "______ جُبْنٌ طَازَجَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جُبْنٌ طَازَجَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ خُبْزٌ طَازَجٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«خُبْزٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ جُبْنٌ طَازَجَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جُبْنٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ وَلِيدٌ، وَهٰذَا ______ طَازَجٌ.",
        "options": [
          "جُبْنٌ",
          "أَرُزٌّ",
          "خُبْزٌ",
          "طَازَجَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «طَازَجٌ» muzakkar birlik bo'lgani uchun «خُبْزٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "وَلِيدٌ وَلَمْيَاءُ فِي ______ .",
        "options": [
          "طَازَجٌ",
          "طَازَجَةٌ",
          "أَرُزٌّ",
          "الْفَطُورِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْفَطُورِ» (nonushta) keladi."
      },
      {
        "id": 9,
        "q": "«أَتَنَاوَلُ الْفَطُورَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي السَّاعَةِ السَّابِعَةِ",
          "بَعْدَ الطَّعَامِ",
          "الْبُرْتُقَالِ الطَّازَجِ",
          "وَسَاخِنٌ جِدًّا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَتَنَاوَلُ الْفَطُورَ — فِي السَّاعَةِ السَّابِعَةِ» (Nonushta qilaman — soat yettida)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "خُبْزٌ طَازَجَةٌ",
          "جُبْنٌ طَازَجَةٌ",
          "جُبْنٌ طَازَجٌ",
          "هِيَ خُبْزٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جُبْنٌ» bilan muannas shakl «طَازَجَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ أَرُزٌّ ______ .",
        "options": [
          "لَذِيذٌ",
          "لَذِيذَةٌ",
          "دَجَاجٌ",
          "بُرْتُقَالٌ"
        ],
        "correct": 0,
        "rule": "«أَرُزٌّ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «لَذِيذٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ لَحْمٌ ______ .",
        "options": [
          "لَذِيذٌ",
          "لَذِيذَةٌ",
          "سَمَكٌ",
          "تُفَّاحٌ"
        ],
        "correct": 1,
        "rule": "«لَحْمٌ» muannas birlik bo'lgani uchun mos shakl «لَذِيذَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«أَرُزٌّ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "baliq / tovuq go'shti",
          "olma / apelsin",
          "guruch / go'sht",
          "pomidor / bodring"
        ],
        "correct": 2,
        "rule": "«أَرُزٌّ» so'zining lug'aviy ma'nosi — «guruch / go'sht»."
      },
      {
        "id": 14,
        "q": "______ لَحْمٌ لَذِيذَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«لَحْمٌ لَذِيذَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ أَرُزٌّ لَذِيذٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَرُزٌّ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ لَحْمٌ لَذِيذَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«لَحْمٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ بَاسِمٌ، وَهٰذَا ______ لَذِيذٌ.",
        "options": [
          "لَحْمٌ",
          "سَمَكٌ",
          "أَرُزٌّ",
          "لَذِيذَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «لَذِيذٌ» muzakkar birlik bo'lgani uchun «أَرُزٌّ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "بَاسِمٌ وَنِهَالُ فِي ______ .",
        "options": [
          "لَذِيذٌ",
          "لَذِيذَةٌ",
          "سَمَكٌ",
          "الْغَدَاءِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْغَدَاءِ» (tushlik) keladi."
      },
      {
        "id": 19,
        "q": "«أَشْرَبُ الشَّايَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "بَعْدَ الطَّعَامِ",
          "الْبُرْتُقَالِ الطَّازَجِ",
          "وَسَاخِنٌ جِدًّا",
          "قَبْلَ الْأَكْلِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَشْرَبُ الشَّايَ — بَعْدَ الطَّعَامِ» (Choy ichaman — ovqatdan keyin)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَرُزٌّ لَذِيذَةٌ",
          "لَحْمٌ لَذِيذَةٌ",
          "لَحْمٌ لَذِيذٌ",
          "هِيَ أَرُزٌّ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «لَحْمٌ» bilan muannas shakl «لَذِيذَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ سَمَكٌ ______ .",
        "options": [
          "مَشْوِيٌّ",
          "مَشْوِيَّةٌ",
          "بُرْتُقَالٌ",
          "خِيَارٌ"
        ],
        "correct": 0,
        "rule": "«سَمَكٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَشْوِيٌّ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ دَجَاجٌ ______ .",
        "options": [
          "مَشْوِيٌّ",
          "مَشْوِيَّةٌ",
          "تُفَّاحٌ",
          "طَمَاطِمُ"
        ],
        "correct": 1,
        "rule": "«دَجَاجٌ» muannas birlik bo'lgani uchun mos shakl «مَشْوِيَّةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«سَمَكٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "olma / apelsin",
          "pomidor / bodring",
          "baliq / tovuq go'shti",
          "choy / qahva"
        ],
        "correct": 2,
        "rule": "«سَمَكٌ» so'zining lug'aviy ma'nosi — «baliq / tovuq go'shti»."
      },
      {
        "id": 24,
        "q": "______ دَجَاجٌ مَشْوِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«دَجَاجٌ مَشْوِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ سَمَكٌ مَشْوِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَمَكٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ دَجَاجٌ مَشْوِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«دَجَاجٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ أَمْجَدُ، وَهٰذَا ______ مَشْوِيٌّ.",
        "options": [
          "دَجَاجٌ",
          "تُفَّاحٌ",
          "سَمَكٌ",
          "مَشْوِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَشْوِيٌّ» muzakkar birlik bo'lgani uchun «سَمَكٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "أَمْجَدُ وَغَادَةُ فِي ______ .",
        "options": [
          "مَشْوِيٌّ",
          "مَشْوِيَّةٌ",
          "تُفَّاحٌ",
          "الْمَطْعَمِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَطْعَمِ» (restoran) keladi."
      },
      {
        "id": 29,
        "q": "«أُفَضِّلُ عَصِيرَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْبُرْتُقَالِ الطَّازَجِ",
          "وَسَاخِنٌ جِدًّا",
          "قَبْلَ الْأَكْلِ",
          "أُرِيدُ أَرُزًّا وَدَجَاجًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُفَضِّلُ عَصِيرَ — الْبُرْتُقَالِ الطَّازَجِ» (Afzal ko'raman — yangi apelsin sharbatini)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَمَكٌ مَشْوِيَّةٌ",
          "دَجَاجٌ مَشْوِيَّةٌ",
          "دَجَاجٌ مَشْوِيٌّ",
          "هِيَ سَمَكٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «دَجَاجٌ» bilan muannas shakl «مَشْوِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ تُفَّاحٌ ______ .",
        "options": [
          "حُلْوٌ",
          "حُلْوَةٌ",
          "خِيَارٌ",
          "قَهْوَةٌ"
        ],
        "correct": 0,
        "rule": "«تُفَّاحٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «حُلْوٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ بُرْتُقَالٌ ______ .",
        "options": [
          "حُلْوٌ",
          "حُلْوَةٌ",
          "طَمَاطِمُ",
          "شَايٌ"
        ],
        "correct": 1,
        "rule": "«بُرْتُقَالٌ» muannas birlik bo'lgani uchun mos shakl «حُلْوَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«تُفَّاحٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "pomidor / bodring",
          "choy / qahva",
          "olma / apelsin",
          "suv / sharbat"
        ],
        "correct": 2,
        "rule": "«تُفَّاحٌ» so'zining lug'aviy ma'nosi — «olma / apelsin»."
      },
      {
        "id": 34,
        "q": "______ بُرْتُقَالٌ حُلْوَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«بُرْتُقَالٌ حُلْوَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ تُفَّاحٌ حُلْوٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«تُفَّاحٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ بُرْتُقَالٌ حُلْوَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«بُرْتُقَالٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ مُهَنَّدٌ، وَهٰذَا ______ حُلْوٌ.",
        "options": [
          "بُرْتُقَالٌ",
          "طَمَاطِمُ",
          "تُفَّاحٌ",
          "حُلْوَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «حُلْوٌ» muzakkar birlik bo'lgani uchun «تُفَّاحٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "مُهَنَّدٌ وَرَغَدُ فِي ______ .",
        "options": [
          "حُلْوٌ",
          "حُلْوَةٌ",
          "طَمَاطِمُ",
          "السُّوقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السُّوقِ» (bozor) keladi."
      },
      {
        "id": 39,
        "q": "«الطَّعَامُ لَذِيذٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَسَاخِنٌ جِدًّا",
          "قَبْلَ الْأَكْلِ",
          "أُرِيدُ أَرُزًّا وَدَجَاجًا",
          "لِصِحَّةِ الْإِنْسَانِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الطَّعَامُ لَذِيذٌ — وَسَاخِنٌ جِدًّا» (Ovqat mazali — va juda issiq)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "تُفَّاحٌ حُلْوَةٌ",
          "بُرْتُقَالٌ حُلْوَةٌ",
          "بُرْتُقَالٌ حُلْوٌ",
          "هِيَ تُفَّاحٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «بُرْتُقَالٌ» bilan muannas shakl «حُلْوَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ طَمَاطِمُ ______ .",
        "options": [
          "طَازَجٌ",
          "طَازَجَةٌ",
          "قَهْوَةٌ",
          "عَصِيرٌ"
        ],
        "correct": 0,
        "rule": "«طَمَاطِمُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «طَازَجٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ خِيَارٌ ______ .",
        "options": [
          "طَازَجٌ",
          "طَازَجَةٌ",
          "شَايٌ",
          "مَاءٌ"
        ],
        "correct": 1,
        "rule": "«خِيَارٌ» muannas birlik bo'lgani uchun mos shakl «طَازَجَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«طَمَاطِمُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "choy / qahva",
          "suv / sharbat",
          "pomidor / bodring",
          "sut / asal"
        ],
        "correct": 2,
        "rule": "«طَمَاطِمُ» so'zining lug'aviy ma'nosi — «pomidor / bodring»."
      },
      {
        "id": 44,
        "q": "______ خِيَارٌ طَازَجَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«خِيَارٌ طَازَجَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ طَمَاطِمُ طَازَجٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَمَاطِمُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ خِيَارٌ طَازَجَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«خِيَارٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ رَامِي، وَهٰذَا ______ طَازَجٌ.",
        "options": [
          "خِيَارٌ",
          "شَايٌ",
          "طَمَاطِمُ",
          "طَازَجَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «طَازَجٌ» muzakkar birlik bo'lgani uchun «طَمَاطِمُ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "رَامِي وَسُهَى فِي ______ .",
        "options": [
          "طَازَجٌ",
          "طَازَجَةٌ",
          "شَايٌ",
          "السَّلَطَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السَّلَطَةِ» (salat) keladi."
      },
      {
        "id": 49,
        "q": "«أَغْسِلُ يَدَيَّ» iborasiga mos javob/davom qaysi?",
        "options": [
          "قَبْلَ الْأَكْلِ",
          "أُرِيدُ أَرُزًّا وَدَجَاجًا",
          "لِصِحَّةِ الْإِنْسَانِ",
          "مَائِدَةِ الْعَشَاءِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَغْسِلُ يَدَيَّ — قَبْلَ الْأَكْلِ» (Qo'llarimni yuvaman — ovqatlanishdan oldin)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَمَاطِمُ طَازَجَةٌ",
          "خِيَارٌ طَازَجَةٌ",
          "خِيَارٌ طَازَجٌ",
          "هِيَ طَمَاطِمُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «خِيَارٌ» bilan muannas shakl «طَازَجَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ شَايٌ ______ .",
        "options": [
          "سَاخِنٌ",
          "سَاخِنَةٌ",
          "عَصِيرٌ",
          "عَسَلٌ"
        ],
        "correct": 0,
        "rule": "«شَايٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سَاخِنٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ قَهْوَةٌ ______ .",
        "options": [
          "سَاخِنٌ",
          "سَاخِنَةٌ",
          "مَاءٌ",
          "حَلِيبٌ"
        ],
        "correct": 1,
        "rule": "«قَهْوَةٌ» muannas birlik bo'lgani uchun mos shakl «سَاخِنَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«شَايٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "suv / sharbat",
          "sut / asal",
          "choy / qahva",
          "tuxum / sariyog'"
        ],
        "correct": 2,
        "rule": "«شَايٌ» so'zining lug'aviy ma'nosi — «choy / qahva»."
      },
      {
        "id": 54,
        "q": "______ قَهْوَةٌ سَاخِنَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«قَهْوَةٌ سَاخِنَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ شَايٌ سَاخِنٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«شَايٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ قَهْوَةٌ سَاخِنَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«قَهْوَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ شَادِي، وَهٰذَا ______ سَاخِنٌ.",
        "options": [
          "قَهْوَةٌ",
          "مَاءٌ",
          "شَايٌ",
          "سَاخِنَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سَاخِنٌ» muzakkar birlik bo'lgani uchun «شَايٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "شَادِي وَبَسْمَةُ فِي ______ .",
        "options": [
          "سَاخِنٌ",
          "سَاخِنَةٌ",
          "مَاءٌ",
          "الْمَقْهَى"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَقْهَى» (qahvaxona) keladi."
      },
      {
        "id": 59,
        "q": "«مَاذَا تَطْلُبُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "أُرِيدُ أَرُزًّا وَدَجَاجًا",
          "لِصِحَّةِ الْإِنْسَانِ",
          "مَائِدَةِ الْعَشَاءِ",
          "فِي الْمَسَاءِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «مَاذَا تَطْلُبُ؟ — أُرِيدُ أَرُزًّا وَدَجَاجًا» (Nima buyurasiz? — Guruch va tovuq xohlayman)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "شَايٌ سَاخِنَةٌ",
          "قَهْوَةٌ سَاخِنَةٌ",
          "قَهْوَةٌ سَاخِنٌ",
          "هِيَ شَايٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «قَهْوَةٌ» bilan muannas shakl «سَاخِنَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ مَاءٌ ______ .",
        "options": [
          "بَارِدٌ",
          "بَارِدَةٌ",
          "عَسَلٌ",
          "زُبْدَةٌ"
        ],
        "correct": 0,
        "rule": "«مَاءٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «بَارِدٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ عَصِيرٌ ______ .",
        "options": [
          "بَارِدٌ",
          "بَارِدَةٌ",
          "حَلِيبٌ",
          "بَيْضٌ"
        ],
        "correct": 1,
        "rule": "«عَصِيرٌ» muannas birlik bo'lgani uchun mos shakl «بَارِدَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«مَاءٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "sut / asal",
          "tuxum / sariyog'",
          "suv / sharbat",
          "sho'rva / meva"
        ],
        "correct": 2,
        "rule": "«مَاءٌ» so'zining lug'aviy ma'nosi — «suv / sharbat»."
      },
      {
        "id": 64,
        "q": "______ عَصِيرٌ بَارِدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«عَصِيرٌ بَارِدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ مَاءٌ بَارِدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مَاءٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ عَصِيرٌ بَارِدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«عَصِيرٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ نَادِرٌ، وَهٰذَا ______ بَارِدٌ.",
        "options": [
          "عَصِيرٌ",
          "حَلِيبٌ",
          "مَاءٌ",
          "بَارِدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «بَارِدٌ» muzakkar birlik bo'lgani uchun «مَاءٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "نَادِرٌ وَهَالَةُ فِي ______ .",
        "options": [
          "بَارِدٌ",
          "بَارِدَةٌ",
          "حَلِيبٌ",
          "الثَّلَّاجَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الثَّلَّاجَةِ» (muzlatkich) keladi."
      },
      {
        "id": 69,
        "q": "«الْفَاكِهَةُ مُفِيدَةٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "لِصِحَّةِ الْإِنْسَانِ",
          "مَائِدَةِ الْعَشَاءِ",
          "فِي الْمَسَاءِ",
          "شُكْرًا لَكَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْفَاكِهَةُ مُفِيدَةٌ — لِصِحَّةِ الْإِنْسَانِ» (Meva foydali — inson salomatligi uchun)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مَاءٌ بَارِدَةٌ",
          "عَصِيرٌ بَارِدَةٌ",
          "عَصِيرٌ بَارِدٌ",
          "هِيَ مَاءٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «عَصِيرٌ» bilan muannas shakl «بَارِدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ حَلِيبٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "زُبْدَةٌ",
          "فَاكِهَةٌ"
        ],
        "correct": 0,
        "rule": "«حَلِيبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُفِيدٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ عَسَلٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "بَيْضٌ",
          "حَسَاءٌ"
        ],
        "correct": 1,
        "rule": "«عَسَلٌ» muannas birlik bo'lgani uchun mos shakl «مُفِيدَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«حَلِيبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tuxum / sariyog'",
          "sho'rva / meva",
          "sut / asal",
          "non / pishloq"
        ],
        "correct": 2,
        "rule": "«حَلِيبٌ» so'zining lug'aviy ma'nosi — «sut / asal»."
      },
      {
        "id": 74,
        "q": "______ عَسَلٌ مُفِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«عَسَلٌ مُفِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ حَلِيبٌ مُفِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَلِيبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ عَسَلٌ مُفِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«عَسَلٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ مُنِيرٌ، وَهٰذَا ______ مُفِيدٌ.",
        "options": [
          "عَسَلٌ",
          "بَيْضٌ",
          "حَلِيبٌ",
          "مُفِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُفِيدٌ» muzakkar birlik bo'lgani uchun «حَلِيبٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "مُنِيرٌ وَمَرْوَةُ فِي ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "بَيْضٌ",
          "الصَّبَاحِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصَّبَاحِ» (ertalab) keladi."
      },
      {
        "id": 79,
        "q": "«نَجْلِسُ حَوْلَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مَائِدَةِ الْعَشَاءِ",
          "فِي الْمَسَاءِ",
          "شُكْرًا لَكَ",
          "فِي السَّاعَةِ السَّابِعَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «نَجْلِسُ حَوْلَ — مَائِدَةِ الْعَشَاءِ» (Atrofida o'tiramiz — kechki ovqat dasturxonining)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَلِيبٌ مُفِيدَةٌ",
          "عَسَلٌ مُفِيدَةٌ",
          "عَسَلٌ مُفِيدٌ",
          "هِيَ حَلِيبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «عَسَلٌ» bilan muannas shakl «مُفِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ بَيْضٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "فَاكِهَةٌ",
          "جُبْنٌ"
        ],
        "correct": 0,
        "rule": "«بَيْضٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَبِيرٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ زُبْدَةٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "حَسَاءٌ",
          "خُبْزٌ"
        ],
        "correct": 1,
        "rule": "«زُبْدَةٌ» muannas birlik bo'lgani uchun mos shakl «كَبِيرَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«بَيْضٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "sho'rva / meva",
          "non / pishloq",
          "tuxum / sariyog'",
          "guruch / go'sht"
        ],
        "correct": 2,
        "rule": "«بَيْضٌ» so'zining lug'aviy ma'nosi — «tuxum / sariyog'»."
      },
      {
        "id": 84,
        "q": "______ زُبْدَةٌ كَبِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«زُبْدَةٌ كَبِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ بَيْضٌ كَبِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«بَيْضٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ زُبْدَةٌ كَبِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«زُبْدَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ حَازِمٌ، وَهٰذَا ______ كَبِيرٌ.",
        "options": [
          "زُبْدَةٌ",
          "حَسَاءٌ",
          "بَيْضٌ",
          "كَبِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَبِيرٌ» muzakkar birlik bo'lgani uchun «بَيْضٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "حَازِمٌ وَيَاسَمِينُ فِي ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "حَسَاءٌ",
          "الْمَائِدَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَائِدَةِ» (dasturxon) keladi."
      },
      {
        "id": 89,
        "q": "«لَا أَشْرَبُ الْقَهْوَةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الْمَسَاءِ",
          "شُكْرًا لَكَ",
          "فِي السَّاعَةِ السَّابِعَةِ",
          "بَعْدَ الطَّعَامِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «لَا أَشْرَبُ الْقَهْوَةَ — فِي الْمَسَاءِ» (Qahva ichmayman — kechqurun)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "بَيْضٌ كَبِيرَةٌ",
          "زُبْدَةٌ كَبِيرَةٌ",
          "زُبْدَةٌ كَبِيرٌ",
          "هِيَ بَيْضٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «زُبْدَةٌ» bilan muannas shakl «كَبِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ حَسَاءٌ ______ .",
        "options": [
          "شَهِيٌّ",
          "شَهِيَّةٌ",
          "جُبْنٌ",
          "لَحْمٌ"
        ],
        "correct": 0,
        "rule": "«حَسَاءٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «شَهِيٌّ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ فَاكِهَةٌ ______ .",
        "options": [
          "شَهِيٌّ",
          "شَهِيَّةٌ",
          "خُبْزٌ",
          "أَرُزٌّ"
        ],
        "correct": 1,
        "rule": "«فَاكِهَةٌ» muannas birlik bo'lgani uchun mos shakl «شَهِيَّةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«حَسَاءٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "non / pishloq",
          "guruch / go'sht",
          "sho'rva / meva",
          "baliq / tovuq go'shti"
        ],
        "correct": 2,
        "rule": "«حَسَاءٌ» so'zining lug'aviy ma'nosi — «sho'rva / meva»."
      },
      {
        "id": 94,
        "q": "______ فَاكِهَةٌ شَهِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«فَاكِهَةٌ شَهِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ حَسَاءٌ شَهِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَسَاءٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ فَاكِهَةٌ شَهِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«فَاكِهَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ عِصَامٌ، وَهٰذَا ______ شَهِيٌّ.",
        "options": [
          "فَاكِهَةٌ",
          "خُبْزٌ",
          "حَسَاءٌ",
          "شَهِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «شَهِيٌّ» muzakkar birlik bo'lgani uchun «حَسَاءٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "عِصَامٌ وَدُنْيَا فِي ______ .",
        "options": [
          "شَهِيٌّ",
          "شَهِيَّةٌ",
          "خُبْزٌ",
          "الْعَشَاءِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعَشَاءِ» (kechki ovqat) keladi."
      },
      {
        "id": 99,
        "q": "«بِالْهَنَاءِ وَالشِّفَاءِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "شُكْرًا لَكَ",
          "فِي السَّاعَةِ السَّابِعَةِ",
          "بَعْدَ الطَّعَامِ",
          "الْبُرْتُقَالِ الطَّازَجِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «بِالْهَنَاءِ وَالشِّفَاءِ — شُكْرًا لَكَ» (Osh bo'lsin — rahmat senga)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَسَاءٌ شَهِيَّةٌ",
          "فَاكِهَةٌ شَهِيَّةٌ",
          "فَاكِهَةٌ شَهِيٌّ",
          "هِيَ حَسَاءٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «فَاكِهَةٌ» bilan muannas shakl «شَهِيَّةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (non / pishloq — muzakkar) va u nonushtada.",
        "ar": "هٰذَا خُبْزٌ وَهُوَ فِي الْفَطُورِ."
      },
      {
        "id": 2,
        "uz": "Bu (non / pishloq — muannas) va u nonushtada.",
        "ar": "هٰذِهِ جُبْنٌ وَهِيَ فِي الْفَطُورِ."
      },
      {
        "id": 3,
        "uz": "وَلِيدٌ (non / pishloq) va u juda yaxshi.",
        "ar": "وَلِيدٌ خُبْزٌ وَهُوَ طَازَجٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "لَمْيَاءُ (non / pishloq — muannas) va u nonushtada.",
        "ar": "لَمْيَاءُ جُبْنٌ طَازَجَةٌ فِي الْفَطُورِ."
      },
      {
        "id": 5,
        "uz": "Men (non / pishloq — muzakkar), sen esa (guruch / go'sht — muannas).",
        "ar": "أَنَا خُبْزٌ، وَأَنْتِ لَحْمٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) nonushtada, u (qiz) ham nonushtada.",
        "ar": "هُوَ فِي الْفَطُورِ، وَهِيَ فِي الْفَطُورِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Nonushta qilaman — soat yettida.",
        "ar": "أَتَنَاوَلُ الْفَطُورَ فِي السَّاعَةِ السَّابِعَةِ."
      },
      {
        "id": 8,
        "uz": "Bu non / pishloq (muzakkar)mi? — Ha, bu non / pishloq.",
        "ar": "هَلْ هٰذَا خُبْزٌ؟ — نَعَمْ، هٰذَا خُبْزٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) guruch / go'shtmi? — Yo'q, u (non / pishloq).",
        "ar": "هَلْ هِيَ لَحْمٌ؟ — لَا، هِيَ جُبْنٌ."
      },
      {
        "id": 10,
        "uz": "وَلِيدٌ va لَمْيَاءُ har kuni nonushtada.",
        "ar": "وَلِيدٌ وَلَمْيَاءُ فِي الْفَطُورِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (guruch / go'sht — muzakkar) va u tushlikda.",
        "ar": "هٰذَا أَرُزٌّ وَهُوَ فِي الْغَدَاءِ."
      },
      {
        "id": 12,
        "uz": "Bu (guruch / go'sht — muannas) va u tushlikda.",
        "ar": "هٰذِهِ لَحْمٌ وَهِيَ فِي الْغَدَاءِ."
      },
      {
        "id": 13,
        "uz": "بَاسِمٌ (guruch / go'sht) va u juda yaxshi.",
        "ar": "بَاسِمٌ أَرُزٌّ وَهُوَ لَذِيذٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "نِهَالُ (guruch / go'sht — muannas) va u tushlikda.",
        "ar": "نِهَالُ لَحْمٌ لَذِيذَةٌ فِي الْغَدَاءِ."
      },
      {
        "id": 15,
        "uz": "Men (guruch / go'sht — muzakkar), sen esa (baliq / tovuq go'shti — muannas).",
        "ar": "أَنَا أَرُزٌّ، وَأَنْتِ دَجَاجٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) tushlikda, u (qiz) ham tushlikda.",
        "ar": "هُوَ فِي الْغَدَاءِ، وَهِيَ فِي الْغَدَاءِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Choy ichaman — ovqatdan keyin.",
        "ar": "أَشْرَبُ الشَّايَ بَعْدَ الطَّعَامِ."
      },
      {
        "id": 18,
        "uz": "Bu guruch / go'sht (muzakkar)mi? — Ha, bu guruch / go'sht.",
        "ar": "هَلْ هٰذَا أَرُزٌّ؟ — نَعَمْ، هٰذَا أَرُزٌّ."
      },
      {
        "id": 19,
        "uz": "U (qiz) baliq / tovuq go'shtimi? — Yo'q, u (guruch / go'sht).",
        "ar": "هَلْ هِيَ دَجَاجٌ؟ — لَا، هِيَ لَحْمٌ."
      },
      {
        "id": 20,
        "uz": "بَاسِمٌ va نِهَالُ har kuni tushlikda.",
        "ar": "بَاسِمٌ وَنِهَالُ فِي الْغَدَاءِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (baliq / tovuq go'shti — muzakkar) va u restoranda.",
        "ar": "هٰذَا سَمَكٌ وَهُوَ فِي الْمَطْعَمِ."
      },
      {
        "id": 22,
        "uz": "Bu (baliq / tovuq go'shti — muannas) va u restoranda.",
        "ar": "هٰذِهِ دَجَاجٌ وَهِيَ فِي الْمَطْعَمِ."
      },
      {
        "id": 23,
        "uz": "أَمْجَدُ (baliq / tovuq go'shti) va u juda yaxshi.",
        "ar": "أَمْجَدُ سَمَكٌ وَهُوَ مَشْوِيٌّ جِدًّا."
      },
      {
        "id": 24,
        "uz": "غَادَةُ (baliq / tovuq go'shti — muannas) va u restoranda.",
        "ar": "غَادَةُ دَجَاجٌ مَشْوِيَّةٌ فِي الْمَطْعَمِ."
      },
      {
        "id": 25,
        "uz": "Men (baliq / tovuq go'shti — muzakkar), sen esa (olma / apelsin — muannas).",
        "ar": "أَنَا سَمَكٌ، وَأَنْتِ بُرْتُقَالٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) restoranda, u (qiz) ham restoranda.",
        "ar": "هُوَ فِي الْمَطْعَمِ، وَهِيَ فِي الْمَطْعَمِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Afzal ko'raman — yangi apelsin sharbatini.",
        "ar": "أُفَضِّلُ عَصِيرَ الْبُرْتُقَالِ الطَّازَجِ."
      },
      {
        "id": 28,
        "uz": "Bu baliq / tovuq go'shti (muzakkar)mi? — Ha, bu baliq / tovuq go'shti.",
        "ar": "هَلْ هٰذَا سَمَكٌ؟ — نَعَمْ، هٰذَا سَمَكٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) olma / apelsinmi? — Yo'q, u (baliq / tovuq go'shti).",
        "ar": "هَلْ هِيَ بُرْتُقَالٌ؟ — لَا، هِيَ دَجَاجٌ."
      },
      {
        "id": 30,
        "uz": "أَمْجَدُ va غَادَةُ har kuni restoranda.",
        "ar": "أَمْجَدُ وَغَادَةُ فِي الْمَطْعَمِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (olma / apelsin — muzakkar) va u bozorda.",
        "ar": "هٰذَا تُفَّاحٌ وَهُوَ فِي السُّوقِ."
      },
      {
        "id": 32,
        "uz": "Bu (olma / apelsin — muannas) va u bozorda.",
        "ar": "هٰذِهِ بُرْتُقَالٌ وَهِيَ فِي السُّوقِ."
      },
      {
        "id": 33,
        "uz": "مُهَنَّدٌ (olma / apelsin) va u juda yaxshi.",
        "ar": "مُهَنَّدٌ تُفَّاحٌ وَهُوَ حُلْوٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "رَغَدُ (olma / apelsin — muannas) va u bozorda.",
        "ar": "رَغَدُ بُرْتُقَالٌ حُلْوَةٌ فِي السُّوقِ."
      },
      {
        "id": 35,
        "uz": "Men (olma / apelsin — muzakkar), sen esa (pomidor / bodring — muannas).",
        "ar": "أَنَا تُفَّاحٌ، وَأَنْتِ خِيَارٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) bozorda, u (qiz) ham bozorda.",
        "ar": "هُوَ فِي السُّوقِ، وَهِيَ فِي السُّوقِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Ovqat mazali — va juda issiq.",
        "ar": "الطَّعَامُ لَذِيذٌ وَسَاخِنٌ جِدًّا."
      },
      {
        "id": 38,
        "uz": "Bu olma / apelsin (muzakkar)mi? — Ha, bu olma / apelsin.",
        "ar": "هَلْ هٰذَا تُفَّاحٌ؟ — نَعَمْ، هٰذَا تُفَّاحٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) pomidor / bodringmi? — Yo'q, u (olma / apelsin).",
        "ar": "هَلْ هِيَ خِيَارٌ؟ — لَا، هِيَ بُرْتُقَالٌ."
      },
      {
        "id": 40,
        "uz": "مُهَنَّدٌ va رَغَدُ har kuni bozorda.",
        "ar": "مُهَنَّدٌ وَرَغَدُ فِي السُّوقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (pomidor / bodring — muzakkar) va u salatda.",
        "ar": "هٰذَا طَمَاطِمُ وَهُوَ فِي السَّلَطَةِ."
      },
      {
        "id": 42,
        "uz": "Bu (pomidor / bodring — muannas) va u salatda.",
        "ar": "هٰذِهِ خِيَارٌ وَهِيَ فِي السَّلَطَةِ."
      },
      {
        "id": 43,
        "uz": "رَامِي (pomidor / bodring) va u juda yaxshi.",
        "ar": "رَامِي طَمَاطِمُ وَهُوَ طَازَجٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "سُهَى (pomidor / bodring — muannas) va u salatda.",
        "ar": "سُهَى خِيَارٌ طَازَجَةٌ فِي السَّلَطَةِ."
      },
      {
        "id": 45,
        "uz": "Men (pomidor / bodring — muzakkar), sen esa (choy / qahva — muannas).",
        "ar": "أَنَا طَمَاطِمُ، وَأَنْتِ قَهْوَةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) salatda, u (qiz) ham salatda.",
        "ar": "هُوَ فِي السَّلَطَةِ، وَهِيَ فِي السَّلَطَةِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Qo'llarimni yuvaman — ovqatlanishdan oldin.",
        "ar": "أَغْسِلُ يَدَيَّ قَبْلَ الْأَكْلِ."
      },
      {
        "id": 48,
        "uz": "Bu pomidor / bodring (muzakkar)mi? — Ha, bu pomidor / bodring.",
        "ar": "هَلْ هٰذَا طَمَاطِمُ؟ — نَعَمْ، هٰذَا طَمَاطِمُ."
      },
      {
        "id": 49,
        "uz": "U (qiz) choy / qahvami? — Yo'q, u (pomidor / bodring).",
        "ar": "هَلْ هِيَ قَهْوَةٌ؟ — لَا، هِيَ خِيَارٌ."
      },
      {
        "id": 50,
        "uz": "رَامِي va سُهَى har kuni salatda.",
        "ar": "رَامِي وَسُهَى فِي السَّلَطَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (choy / qahva — muzakkar) va u qahvaxonada.",
        "ar": "هٰذَا شَايٌ وَهُوَ فِي الْمَقْهَى."
      },
      {
        "id": 52,
        "uz": "Bu (choy / qahva — muannas) va u qahvaxonada.",
        "ar": "هٰذِهِ قَهْوَةٌ وَهِيَ فِي الْمَقْهَى."
      },
      {
        "id": 53,
        "uz": "شَادِي (choy / qahva) va u juda yaxshi.",
        "ar": "شَادِي شَايٌ وَهُوَ سَاخِنٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "بَسْمَةُ (choy / qahva — muannas) va u qahvaxonada.",
        "ar": "بَسْمَةُ قَهْوَةٌ سَاخِنَةٌ فِي الْمَقْهَى."
      },
      {
        "id": 55,
        "uz": "Men (choy / qahva — muzakkar), sen esa (suv / sharbat — muannas).",
        "ar": "أَنَا شَايٌ، وَأَنْتِ عَصِيرٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) qahvaxonada, u (qiz) ham qahvaxonada.",
        "ar": "هُوَ فِي الْمَقْهَى، وَهِيَ فِي الْمَقْهَى أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Nima buyurasiz? — Guruch va tovuq xohlayman.",
        "ar": "مَاذَا تَطْلُبُ؟ أُرِيدُ أَرُزًّا وَدَجَاجًا."
      },
      {
        "id": 58,
        "uz": "Bu choy / qahva (muzakkar)mi? — Ha, bu choy / qahva.",
        "ar": "هَلْ هٰذَا شَايٌ؟ — نَعَمْ، هٰذَا شَايٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) suv / sharbatmi? — Yo'q, u (choy / qahva).",
        "ar": "هَلْ هِيَ عَصِيرٌ؟ — لَا، هِيَ قَهْوَةٌ."
      },
      {
        "id": 60,
        "uz": "شَادِي va بَسْمَةُ har kuni qahvaxonada.",
        "ar": "شَادِي وَبَسْمَةُ فِي الْمَقْهَى كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (suv / sharbat — muzakkar) va u muzlatkichda.",
        "ar": "هٰذَا مَاءٌ وَهُوَ فِي الثَّلَّاجَةِ."
      },
      {
        "id": 62,
        "uz": "Bu (suv / sharbat — muannas) va u muzlatkichda.",
        "ar": "هٰذِهِ عَصِيرٌ وَهِيَ فِي الثَّلَّاجَةِ."
      },
      {
        "id": 63,
        "uz": "نَادِرٌ (suv / sharbat) va u juda yaxshi.",
        "ar": "نَادِرٌ مَاءٌ وَهُوَ بَارِدٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "هَالَةُ (suv / sharbat — muannas) va u muzlatkichda.",
        "ar": "هَالَةُ عَصِيرٌ بَارِدَةٌ فِي الثَّلَّاجَةِ."
      },
      {
        "id": 65,
        "uz": "Men (suv / sharbat — muzakkar), sen esa (sut / asal — muannas).",
        "ar": "أَنَا مَاءٌ، وَأَنْتِ عَسَلٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) muzlatkichda, u (qiz) ham muzlatkichda.",
        "ar": "هُوَ فِي الثَّلَّاجَةِ، وَهِيَ فِي الثَّلَّاجَةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Meva foydali — inson salomatligi uchun.",
        "ar": "الْفَاكِهَةُ مُفِيدَةٌ لِصِحَّةِ الْإِنْسَانِ."
      },
      {
        "id": 68,
        "uz": "Bu suv / sharbat (muzakkar)mi? — Ha, bu suv / sharbat.",
        "ar": "هَلْ هٰذَا مَاءٌ؟ — نَعَمْ، هٰذَا مَاءٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) sut / asalmi? — Yo'q, u (suv / sharbat).",
        "ar": "هَلْ هِيَ عَسَلٌ؟ — لَا، هِيَ عَصِيرٌ."
      },
      {
        "id": 70,
        "uz": "نَادِرٌ va هَالَةُ har kuni muzlatkichda.",
        "ar": "نَادِرٌ وَهَالَةُ فِي الثَّلَّاجَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (sut / asal — muzakkar) va u ertalabda.",
        "ar": "هٰذَا حَلِيبٌ وَهُوَ فِي الصَّبَاحِ."
      },
      {
        "id": 72,
        "uz": "Bu (sut / asal — muannas) va u ertalabda.",
        "ar": "هٰذِهِ عَسَلٌ وَهِيَ فِي الصَّبَاحِ."
      },
      {
        "id": 73,
        "uz": "مُنِيرٌ (sut / asal) va u juda yaxshi.",
        "ar": "مُنِيرٌ حَلِيبٌ وَهُوَ مُفِيدٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "مَرْوَةُ (sut / asal — muannas) va u ertalabda.",
        "ar": "مَرْوَةُ عَسَلٌ مُفِيدَةٌ فِي الصَّبَاحِ."
      },
      {
        "id": 75,
        "uz": "Men (sut / asal — muzakkar), sen esa (tuxum / sariyog' — muannas).",
        "ar": "أَنَا حَلِيبٌ، وَأَنْتِ زُبْدَةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) ertalabda, u (qiz) ham ertalabda.",
        "ar": "هُوَ فِي الصَّبَاحِ، وَهِيَ فِي الصَّبَاحِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Atrofida o'tiramiz — kechki ovqat dasturxonining.",
        "ar": "نَجْلِسُ حَوْلَ مَائِدَةِ الْعَشَاءِ."
      },
      {
        "id": 78,
        "uz": "Bu sut / asal (muzakkar)mi? — Ha, bu sut / asal.",
        "ar": "هَلْ هٰذَا حَلِيبٌ؟ — نَعَمْ، هٰذَا حَلِيبٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) tuxum / sariyog'mi? — Yo'q, u (sut / asal).",
        "ar": "هَلْ هِيَ زُبْدَةٌ؟ — لَا، هِيَ عَسَلٌ."
      },
      {
        "id": 80,
        "uz": "مُنِيرٌ va مَرْوَةُ har kuni ertalabda.",
        "ar": "مُنِيرٌ وَمَرْوَةُ فِي الصَّبَاحِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (tuxum / sariyog' — muzakkar) va u dasturxonda.",
        "ar": "هٰذَا بَيْضٌ وَهُوَ فِي الْمَائِدَةِ."
      },
      {
        "id": 82,
        "uz": "Bu (tuxum / sariyog' — muannas) va u dasturxonda.",
        "ar": "هٰذِهِ زُبْدَةٌ وَهِيَ فِي الْمَائِدَةِ."
      },
      {
        "id": 83,
        "uz": "حَازِمٌ (tuxum / sariyog') va u juda yaxshi.",
        "ar": "حَازِمٌ بَيْضٌ وَهُوَ كَبِيرٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "يَاسَمِينُ (tuxum / sariyog' — muannas) va u dasturxonda.",
        "ar": "يَاسَمِينُ زُبْدَةٌ كَبِيرَةٌ فِي الْمَائِدَةِ."
      },
      {
        "id": 85,
        "uz": "Men (tuxum / sariyog' — muzakkar), sen esa (sho'rva / meva — muannas).",
        "ar": "أَنَا بَيْضٌ، وَأَنْتِ فَاكِهَةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) dasturxonda, u (qiz) ham dasturxonda.",
        "ar": "هُوَ فِي الْمَائِدَةِ، وَهِيَ فِي الْمَائِدَةِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Qahva ichmayman — kechqurun.",
        "ar": "لَا أَشْرَبُ الْقَهْوَةَ فِي الْمَسَاءِ."
      },
      {
        "id": 88,
        "uz": "Bu tuxum / sariyog' (muzakkar)mi? — Ha, bu tuxum / sariyog'.",
        "ar": "هَلْ هٰذَا بَيْضٌ؟ — نَعَمْ، هٰذَا بَيْضٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) sho'rva / mevami? — Yo'q, u (tuxum / sariyog').",
        "ar": "هَلْ هِيَ فَاكِهَةٌ؟ — لَا، هِيَ زُبْدَةٌ."
      },
      {
        "id": 90,
        "uz": "حَازِمٌ va يَاسَمِينُ har kuni dasturxonda.",
        "ar": "حَازِمٌ وَيَاسَمِينُ فِي الْمَائِدَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (sho'rva / meva — muzakkar) va u kechki ovqatda.",
        "ar": "هٰذَا حَسَاءٌ وَهُوَ فِي الْعَشَاءِ."
      },
      {
        "id": 92,
        "uz": "Bu (sho'rva / meva — muannas) va u kechki ovqatda.",
        "ar": "هٰذِهِ فَاكِهَةٌ وَهِيَ فِي الْعَشَاءِ."
      },
      {
        "id": 93,
        "uz": "عِصَامٌ (sho'rva / meva) va u juda yaxshi.",
        "ar": "عِصَامٌ حَسَاءٌ وَهُوَ شَهِيٌّ جِدًّا."
      },
      {
        "id": 94,
        "uz": "دُنْيَا (sho'rva / meva — muannas) va u kechki ovqatda.",
        "ar": "دُنْيَا فَاكِهَةٌ شَهِيَّةٌ فِي الْعَشَاءِ."
      },
      {
        "id": 95,
        "uz": "Men (sho'rva / meva — muzakkar), sen esa (non / pishloq — muannas).",
        "ar": "أَنَا حَسَاءٌ، وَأَنْتِ جُبْنٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) kechki ovqatda, u (qiz) ham kechki ovqatda.",
        "ar": "هُوَ فِي الْعَشَاءِ، وَهِيَ فِي الْعَشَاءِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Osh bo'lsin — rahmat senga.",
        "ar": "بِالْهَنَاءِ وَالشِّفَاءِ شُكْرًا لَكَ."
      },
      {
        "id": 98,
        "uz": "Bu sho'rva / meva (muzakkar)mi? — Ha, bu sho'rva / meva.",
        "ar": "هَلْ هٰذَا حَسَاءٌ؟ — نَعَمْ، هٰذَا حَسَاءٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) non / pishloqmi? — Yo'q, u (sho'rva / meva).",
        "ar": "هَلْ هِيَ جُبْنٌ؟ — لَا، هِيَ فَاكِهَةٌ."
      },
      {
        "id": 100,
        "uz": "عِصَامٌ va دُنْيَا har kuni kechki ovqatda.",
        "ar": "عِصَامٌ وَدُنْيَا فِي الْعَشَاءِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_7": {
    "title": "7-vahda: التَّسَوُّقُ وَالْمَلَابِسُ (Xarid qilish va kiyim-kechak)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ قَمِيصٌ ______ .",
        "options": [
          "أَبْيَضُ",
          "بَيْضَاءُ",
          "تَنُّورَةٌ",
          "جَوْرَبٌ"
        ],
        "correct": 0,
        "rule": "«قَمِيصٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أَبْيَضُ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ بِنْطَالٌ ______ .",
        "options": [
          "أَبْيَضُ",
          "بَيْضَاءُ",
          "فُسْتَانٌ",
          "حِذَاءٌ"
        ],
        "correct": 1,
        "rule": "«بِنْطَالٌ» muannas birlik bo'lgani uchun mos shakl «بَيْضَاءُ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«قَمِيصٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ko'ylak (ayollar) / yubka",
          "poyabzal / paypoq",
          "ko'ylak / shim",
          "palto / kurtka"
        ],
        "correct": 2,
        "rule": "«قَمِيصٌ» so'zining lug'aviy ma'nosi — «ko'ylak / shim»."
      },
      {
        "id": 4,
        "q": "______ بِنْطَالٌ بَيْضَاءُ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«بِنْطَالٌ بَيْضَاءُ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ قَمِيصٌ أَبْيَضُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«قَمِيصٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ بِنْطَالٌ بَيْضَاءُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«بِنْطَالٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ مُعْتَصِمٌ، وَهٰذَا ______ أَبْيَضُ.",
        "options": [
          "بِنْطَالٌ",
          "فُسْتَانٌ",
          "قَمِيصٌ",
          "بَيْضَاءُ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أَبْيَضُ» muzakkar birlik bo'lgani uchun «قَمِيصٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "مُعْتَصِمٌ وَإِسْرَاءُ فِي ______ .",
        "options": [
          "أَبْيَضُ",
          "بَيْضَاءُ",
          "فُسْتَانٌ",
          "الْمَتْجَرِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَتْجَرِ» (do'kon) keladi."
      },
      {
        "id": 9,
        "q": "«بِكَمْ هٰذَا الْقَمِيصُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "بِخَمْسِينَ دِينَارًا",
          "كَبِيرًا مِنْ فَضْلِكَ",
          "مُنَاسِبٌ لَكَ جِدًّا",
          "لَيْسَ غَالِيًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «بِكَمْ هٰذَا الْقَمِيصُ؟ — بِخَمْسِينَ دِينَارًا» (Bu ko'ylak necha pul? — Ellik dinor)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "قَمِيصٌ بَيْضَاءُ",
          "بِنْطَالٌ بَيْضَاءُ",
          "بِنْطَالٌ أَبْيَضُ",
          "هِيَ قَمِيصٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «بِنْطَالٌ» bilan muannas shakl «بَيْضَاءُ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ فُسْتَانٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "جَوْرَبٌ",
          "سُتْرَةٌ"
        ],
        "correct": 0,
        "rule": "«فُسْتَانٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَمِيلٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ تَنُّورَةٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "حِذَاءٌ",
          "مِعْطَفٌ"
        ],
        "correct": 1,
        "rule": "«تَنُّورَةٌ» muannas birlik bo'lgani uchun mos shakl «جَمِيلَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«فُسْتَانٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "poyabzal / paypoq",
          "palto / kurtka",
          "ko'ylak (ayollar) / yubka",
          "bosh kiyim / ko'zoynak"
        ],
        "correct": 2,
        "rule": "«فُسْتَانٌ» so'zining lug'aviy ma'nosi — «ko'ylak (ayollar) / yubka»."
      },
      {
        "id": 14,
        "q": "______ تَنُّورَةٌ جَمِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«تَنُّورَةٌ جَمِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ فُسْتَانٌ جَمِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«فُسْتَانٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ تَنُّورَةٌ جَمِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«تَنُّورَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ صَلَاحٌ، وَهٰذَا ______ جَمِيلٌ.",
        "options": [
          "تَنُّورَةٌ",
          "حِذَاءٌ",
          "فُسْتَانٌ",
          "جَمِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَمِيلٌ» muzakkar birlik bo'lgani uchun «فُسْتَانٌ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "صَلَاحٌ وَأَرْوَى فِي ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "حِذَاءٌ",
          "السُّوقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السُّوقِ» (bozor) keladi."
      },
      {
        "id": 19,
        "q": "«أُرِيدُ مَقَاسًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "كَبِيرًا مِنْ فَضْلِكَ",
          "مُنَاسِبٌ لَكَ جِدًّا",
          "لَيْسَ غَالِيًا",
          "لِلتَّسَوُّقِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُرِيدُ مَقَاسًا — كَبِيرًا مِنْ فَضْلِكَ» (O'lcham xohlayman — kattasini iltimos)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "فُسْتَانٌ جَمِيلَةٌ",
          "تَنُّورَةٌ جَمِيلَةٌ",
          "تَنُّورَةٌ جَمِيلٌ",
          "هِيَ فُسْتَانٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «تَنُّورَةٌ» bilan muannas shakl «جَمِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ حِذَاءٌ ______ .",
        "options": [
          "أَسْوَدُ",
          "سَوْدَاءُ",
          "سُتْرَةٌ",
          "نَظَّارَةٌ"
        ],
        "correct": 0,
        "rule": "«حِذَاءٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أَسْوَدُ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ جَوْرَبٌ ______ .",
        "options": [
          "أَسْوَدُ",
          "سَوْدَاءُ",
          "مِعْطَفٌ",
          "قُبَّعَةٌ"
        ],
        "correct": 1,
        "rule": "«جَوْرَبٌ» muannas birlik bo'lgani uchun mos shakl «سَوْدَاءُ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«حِذَاءٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "palto / kurtka",
          "bosh kiyim / ko'zoynak",
          "poyabzal / paypoq",
          "soat / sumka"
        ],
        "correct": 2,
        "rule": "«حِذَاءٌ» so'zining lug'aviy ma'nosi — «poyabzal / paypoq»."
      },
      {
        "id": 24,
        "q": "______ جَوْرَبٌ سَوْدَاءُ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جَوْرَبٌ سَوْدَاءُ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ حِذَاءٌ أَسْوَدُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حِذَاءٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ جَوْرَبٌ سَوْدَاءُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جَوْرَبٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ مُنْذِرٌ، وَهٰذَا ______ أَسْوَدُ.",
        "options": [
          "جَوْرَبٌ",
          "مِعْطَفٌ",
          "حِذَاءٌ",
          "سَوْدَاءُ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أَسْوَدُ» muzakkar birlik bo'lgani uchun «حِذَاءٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "مُنْذِرٌ وَنُهَى فِي ______ .",
        "options": [
          "أَسْوَدُ",
          "سَوْدَاءُ",
          "مِعْطَفٌ",
          "الصُّنْدُوقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصُّنْدُوقِ» (quti) keladi."
      },
      {
        "id": 29,
        "q": "«هٰذَا اللَّوْنُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مُنَاسِبٌ لَكَ جِدًّا",
          "لَيْسَ غَالِيًا",
          "لِلتَّسَوُّقِ",
          "عِنْدَ الْمُحَاسِبِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «هٰذَا اللَّوْنُ — مُنَاسِبٌ لَكَ جِدًّا» (Bu rang — senga juda mos)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حِذَاءٌ سَوْدَاءُ",
          "جَوْرَبٌ سَوْدَاءُ",
          "جَوْرَبٌ أَسْوَدُ",
          "هِيَ حِذَاءٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جَوْرَبٌ» bilan muannas shakl «سَوْدَاءُ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ مِعْطَفٌ ______ .",
        "options": [
          "دَافِئٌ",
          "دَافِئَةٌ",
          "نَظَّارَةٌ",
          "حَقِيبَةٌ"
        ],
        "correct": 0,
        "rule": "«مِعْطَفٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «دَافِئٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ سُتْرَةٌ ______ .",
        "options": [
          "دَافِئٌ",
          "دَافِئَةٌ",
          "قُبَّعَةٌ",
          "سَاعَةٌ"
        ],
        "correct": 1,
        "rule": "«سُتْرَةٌ» muannas birlik bo'lgani uchun mos shakl «دَافِئَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«مِعْطَفٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bosh kiyim / ko'zoynak",
          "soat / sumka",
          "palto / kurtka",
          "milliy kiyim / kamar"
        ],
        "correct": 2,
        "rule": "«مِعْطَفٌ» so'zining lug'aviy ma'nosi — «palto / kurtka»."
      },
      {
        "id": 34,
        "q": "______ سُتْرَةٌ دَافِئَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«سُتْرَةٌ دَافِئَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ مِعْطَفٌ دَافِئٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مِعْطَفٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ سُتْرَةٌ دَافِئَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«سُتْرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ بَدْرٌ، وَهٰذَا ______ دَافِئٌ.",
        "options": [
          "سُتْرَةٌ",
          "قُبَّعَةٌ",
          "مِعْطَفٌ",
          "دَافِئَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «دَافِئٌ» muzakkar birlik bo'lgani uchun «مِعْطَفٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "بَدْرٌ وَفَرَحُ فِي ______ .",
        "options": [
          "دَافِئٌ",
          "دَافِئَةٌ",
          "قُبَّعَةٌ",
          "الْخِزَانَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْخِزَانَةِ» (shkaf) keladi."
      },
      {
        "id": 39,
        "q": "«السِّعْرُ رَخِيصٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "لَيْسَ غَالِيًا",
          "لِلتَّسَوُّقِ",
          "عِنْدَ الْمُحَاسِبِ",
          "حِذَاءٍ أَسْوَدَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «السِّعْرُ رَخِيصٌ — لَيْسَ غَالِيًا» (Narxi arzon — qimmat emas)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مِعْطَفٌ دَافِئَةٌ",
          "سُتْرَةٌ دَافِئَةٌ",
          "سُتْرَةٌ دَافِئٌ",
          "هِيَ مِعْطَفٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «سُتْرَةٌ» bilan muannas shakl «دَافِئَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ قُبَّعَةٌ ______ .",
        "options": [
          "رَخِيصٌ",
          "رَخِيصَةٌ",
          "حَقِيبَةٌ",
          "حِزَامٌ"
        ],
        "correct": 0,
        "rule": "«قُبَّعَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «رَخِيصٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ نَظَّارَةٌ ______ .",
        "options": [
          "رَخِيصٌ",
          "رَخِيصَةٌ",
          "سَاعَةٌ",
          "ثَوْبٌ"
        ],
        "correct": 1,
        "rule": "«نَظَّارَةٌ» muannas birlik bo'lgani uchun mos shakl «رَخِيصَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«قُبَّعَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "soat / sumka",
          "milliy kiyim / kamar",
          "bosh kiyim / ko'zoynak",
          "sotuvchi / xaridor"
        ],
        "correct": 2,
        "rule": "«قُبَّعَةٌ» so'zining lug'aviy ma'nosi — «bosh kiyim / ko'zoynak»."
      },
      {
        "id": 44,
        "q": "______ نَظَّارَةٌ رَخِيصَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«نَظَّارَةٌ رَخِيصَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ قُبَّعَةٌ رَخِيصٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«قُبَّعَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ نَظَّارَةٌ رَخِيصَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«نَظَّارَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ سُهَيْلٌ، وَهٰذَا ______ رَخِيصٌ.",
        "options": [
          "نَظَّارَةٌ",
          "سَاعَةٌ",
          "قُبَّعَةٌ",
          "رَخِيصَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «رَخِيصٌ» muzakkar birlik bo'lgani uchun «قُبَّعَةٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "سُهَيْلٌ وَمَلَاكُ فِي ______ .",
        "options": [
          "رَخِيصٌ",
          "رَخِيصَةٌ",
          "سَاعَةٌ",
          "الْمَحَلِّ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَحَلِّ» (do'kon) keladi."
      },
      {
        "id": 49,
        "q": "«أَذْهَبُ إِلَى السُّوقِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "لِلتَّسَوُّقِ",
          "عِنْدَ الْمُحَاسِبِ",
          "حِذَاءٍ أَسْوَدَ",
          "نَظِيفَةً وَجَمِيلَةً"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَذْهَبُ إِلَى السُّوقِ — لِلتَّسَوُّقِ» (Bozorga boraman — xarid qilish uchun)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "قُبَّعَةٌ رَخِيصَةٌ",
          "نَظَّارَةٌ رَخِيصَةٌ",
          "نَظَّارَةٌ رَخِيصٌ",
          "هِيَ قُبَّعَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «نَظَّارَةٌ» bilan muannas shakl «رَخِيصَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ سَاعَةٌ ______ .",
        "options": [
          "غَالٍ",
          "غَالِيَةٌ",
          "حِزَامٌ",
          "مُشْتَرٍ"
        ],
        "correct": 0,
        "rule": "«سَاعَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «غَالٍ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ حَقِيبَةٌ ______ .",
        "options": [
          "غَالٍ",
          "غَالِيَةٌ",
          "ثَوْبٌ",
          "بَائِعٌ"
        ],
        "correct": 1,
        "rule": "«حَقِيبَةٌ» muannas birlik bo'lgani uchun mos shakl «غَالِيَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«سَاعَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "milliy kiyim / kamar",
          "sotuvchi / xaridor",
          "soat / sumka",
          "narx / pul"
        ],
        "correct": 2,
        "rule": "«سَاعَةٌ» so'zining lug'aviy ma'nosi — «soat / sumka»."
      },
      {
        "id": 54,
        "q": "______ حَقِيبَةٌ غَالِيَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَقِيبَةٌ غَالِيَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ سَاعَةٌ غَالٍ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَاعَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ حَقِيبَةٌ غَالِيَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَقِيبَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ قُصَيٌّ، وَهٰذَا ______ غَالٍ.",
        "options": [
          "حَقِيبَةٌ",
          "ثَوْبٌ",
          "سَاعَةٌ",
          "غَالِيَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «غَالٍ» muzakkar birlik bo'lgani uchun «سَاعَةٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "قُصَيٌّ وَسَدِيمُ فِي ______ .",
        "options": [
          "غَالٍ",
          "غَالِيَةٌ",
          "ثَوْبٌ",
          "الْمَرْكَزِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَرْكَزِ» (markaz) keladi."
      },
      {
        "id": 59,
        "q": "«أَدْفَعُ النُّقُودَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "عِنْدَ الْمُحَاسِبِ",
          "حِذَاءٍ أَسْوَدَ",
          "نَظِيفَةً وَجَمِيلَةً",
          "لَوْنٌ أَزْرَقُ؟"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَدْفَعُ النُّقُودَ — عِنْدَ الْمُحَاسِبِ» (Pulni to'layman — kassir yonida)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَاعَةٌ غَالِيَةٌ",
          "حَقِيبَةٌ غَالِيَةٌ",
          "حَقِيبَةٌ غَالٍ",
          "هِيَ سَاعَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَقِيبَةٌ» bilan muannas shakl «غَالِيَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ ثَوْبٌ ______ .",
        "options": [
          "طَوِيلٌ",
          "طَوِيلَةٌ",
          "مُشْتَرٍ",
          "نُقُودٌ"
        ],
        "correct": 0,
        "rule": "«ثَوْبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «طَوِيلٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ حِزَامٌ ______ .",
        "options": [
          "طَوِيلٌ",
          "طَوِيلَةٌ",
          "بَائِعٌ",
          "سِعْرٌ"
        ],
        "correct": 1,
        "rule": "«حِزَامٌ» muannas birlik bo'lgani uchun mos shakl «طَوِيلَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«ثَوْبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "sotuvchi / xaridor",
          "narx / pul",
          "milliy kiyim / kamar",
          "rang / o'lcham"
        ],
        "correct": 2,
        "rule": "«ثَوْبٌ» so'zining lug'aviy ma'nosi — «milliy kiyim / kamar»."
      },
      {
        "id": 64,
        "q": "______ حِزَامٌ طَوِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حِزَامٌ طَوِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ ثَوْبٌ طَوِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«ثَوْبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ حِزَامٌ طَوِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حِزَامٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ لُؤَيٌّ، وَهٰذَا ______ طَوِيلٌ.",
        "options": [
          "حِزَامٌ",
          "بَائِعٌ",
          "ثَوْبٌ",
          "طَوِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «طَوِيلٌ» muzakkar birlik bo'lgani uchun «ثَوْبٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "لُؤَيٌّ وَرِتَاجُ فِي ______ .",
        "options": [
          "طَوِيلٌ",
          "طَوِيلَةٌ",
          "بَائِعٌ",
          "الدُّكَّانِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الدُّكَّانِ» (do'kon) keladi."
      },
      {
        "id": 69,
        "q": "«أَبْحَثُ عَنْ» iborasiga mos javob/davom qaysi?",
        "options": [
          "حِذَاءٍ أَسْوَدَ",
          "نَظِيفَةً وَجَمِيلَةً",
          "لَوْنٌ أَزْرَقُ؟",
          "حُسْنِ الْمُعَامَلَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَبْحَثُ عَنْ — حِذَاءٍ أَسْوَدَ» (Qidiryapman — qora poyabzal)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "ثَوْبٌ طَوِيلَةٌ",
          "حِزَامٌ طَوِيلَةٌ",
          "حِزَامٌ طَوِيلٌ",
          "هِيَ ثَوْبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حِزَامٌ» bilan muannas shakl «طَوِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ بَائِعٌ ______ .",
        "options": [
          "لَطِيفٌ",
          "لَطِيفَةٌ",
          "نُقُودٌ",
          "مَقَاسٌ"
        ],
        "correct": 0,
        "rule": "«بَائِعٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «لَطِيفٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ مُشْتَرٍ ______ .",
        "options": [
          "لَطِيفٌ",
          "لَطِيفَةٌ",
          "سِعْرٌ",
          "لَوْنٌ"
        ],
        "correct": 1,
        "rule": "«مُشْتَرٍ» muannas birlik bo'lgani uchun mos shakl «لَطِيفَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«بَائِعٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "narx / pul",
          "rang / o'lcham",
          "sotuvchi / xaridor",
          "ko'ylak / shim"
        ],
        "correct": 2,
        "rule": "«بَائِعٌ» so'zining lug'aviy ma'nosi — «sotuvchi / xaridor»."
      },
      {
        "id": 74,
        "q": "______ مُشْتَرٍ لَطِيفَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُشْتَرٍ لَطِيفَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ بَائِعٌ لَطِيفٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«بَائِعٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ مُشْتَرٍ لَطِيفَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُشْتَرٍ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ عَدْنَانُ، وَهٰذَا ______ لَطِيفٌ.",
        "options": [
          "مُشْتَرٍ",
          "سِعْرٌ",
          "بَائِعٌ",
          "لَطِيفَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «لَطِيفٌ» muzakkar birlik bo'lgani uchun «بَائِعٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "عَدْنَانُ وَلُجَيْنُ فِي ______ .",
        "options": [
          "لَطِيفٌ",
          "لَطِيفَةٌ",
          "سِعْرٌ",
          "السُّوقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السُّوقِ» (bozor) keladi."
      },
      {
        "id": 79,
        "q": "«أَرْتَدِي مَلَابِسَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "نَظِيفَةً وَجَمِيلَةً",
          "لَوْنٌ أَزْرَقُ؟",
          "حُسْنِ الْمُعَامَلَةِ",
          "بِخَمْسِينَ دِينَارًا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَرْتَدِي مَلَابِسَ — نَظِيفَةً وَجَمِيلَةً» (Kiyimlar kiyaman — toza va chiroyli)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "بَائِعٌ لَطِيفَةٌ",
          "مُشْتَرٍ لَطِيفَةٌ",
          "مُشْتَرٍ لَطِيفٌ",
          "هِيَ بَائِعٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُشْتَرٍ» bilan muannas shakl «لَطِيفَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ سِعْرٌ ______ .",
        "options": [
          "مُنَاسِبٌ",
          "مُنَاسِبَةٌ",
          "مَقَاسٌ",
          "بِنْطَالٌ"
        ],
        "correct": 0,
        "rule": "«سِعْرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُنَاسِبٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ نُقُودٌ ______ .",
        "options": [
          "مُنَاسِبٌ",
          "مُنَاسِبَةٌ",
          "لَوْنٌ",
          "قَمِيصٌ"
        ],
        "correct": 1,
        "rule": "«نُقُودٌ» muannas birlik bo'lgani uchun mos shakl «مُنَاسِبَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«سِعْرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "rang / o'lcham",
          "ko'ylak / shim",
          "narx / pul",
          "ko'ylak (ayollar) / yubka"
        ],
        "correct": 2,
        "rule": "«سِعْرٌ» so'zining lug'aviy ma'nosi — «narx / pul»."
      },
      {
        "id": 84,
        "q": "______ نُقُودٌ مُنَاسِبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«نُقُودٌ مُنَاسِبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ سِعْرٌ مُنَاسِبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سِعْرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ نُقُودٌ مُنَاسِبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«نُقُودٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ حَسَّانُ، وَهٰذَا ______ مُنَاسِبٌ.",
        "options": [
          "نُقُودٌ",
          "لَوْنٌ",
          "سِعْرٌ",
          "مُنَاسِبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُنَاسِبٌ» muzakkar birlik bo'lgani uchun «سِعْرٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "حَسَّانُ وَجُودُ فِي ______ .",
        "options": [
          "مُنَاسِبٌ",
          "مُنَاسِبَةٌ",
          "لَوْنٌ",
          "الْمَتْجَرِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَتْجَرِ» (do'kon) keladi."
      },
      {
        "id": 89,
        "q": "«هَلْ عِنْدَكُمْ» iborasiga mos javob/davom qaysi?",
        "options": [
          "لَوْنٌ أَزْرَقُ؟",
          "حُسْنِ الْمُعَامَلَةِ",
          "بِخَمْسِينَ دِينَارًا",
          "كَبِيرًا مِنْ فَضْلِكَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «هَلْ عِنْدَكُمْ — لَوْنٌ أَزْرَقُ؟» (Sizlarda bormi — ko'k rang?)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سِعْرٌ مُنَاسِبَةٌ",
          "نُقُودٌ مُنَاسِبَةٌ",
          "نُقُودٌ مُنَاسِبٌ",
          "هِيَ سِعْرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «نُقُودٌ» bilan muannas shakl «مُنَاسِبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ لَوْنٌ ______ .",
        "options": [
          "مُتَوَسِّطٌ",
          "مُتَوَسِّطَةٌ",
          "بِنْطَالٌ",
          "تَنُّورَةٌ"
        ],
        "correct": 0,
        "rule": "«لَوْنٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُتَوَسِّطٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ مَقَاسٌ ______ .",
        "options": [
          "مُتَوَسِّطٌ",
          "مُتَوَسِّطَةٌ",
          "قَمِيصٌ",
          "فُسْتَانٌ"
        ],
        "correct": 1,
        "rule": "«مَقَاسٌ» muannas birlik bo'lgani uchun mos shakl «مُتَوَسِّطَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«لَوْنٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ko'ylak / shim",
          "ko'ylak (ayollar) / yubka",
          "rang / o'lcham",
          "poyabzal / paypoq"
        ],
        "correct": 2,
        "rule": "«لَوْنٌ» so'zining lug'aviy ma'nosi — «rang / o'lcham»."
      },
      {
        "id": 94,
        "q": "______ مَقَاسٌ مُتَوَسِّطَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مَقَاسٌ مُتَوَسِّطَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ لَوْنٌ مُتَوَسِّطٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«لَوْنٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ مَقَاسٌ مُتَوَسِّطَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مَقَاسٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ زُهَيْرٌ، وَهٰذَا ______ مُتَوَسِّطٌ.",
        "options": [
          "مَقَاسٌ",
          "قَمِيصٌ",
          "لَوْنٌ",
          "مُتَوَسِّطَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُتَوَسِّطٌ» muzakkar birlik bo'lgani uchun «لَوْنٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "زُهَيْرٌ وَلِينُ فِي ______ .",
        "options": [
          "مُتَوَسِّطٌ",
          "مُتَوَسِّطَةٌ",
          "قَمِيصٌ",
          "الْقَمِيصِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْقَمِيصِ» (ko'ylak) keladi."
      },
      {
        "id": 99,
        "q": "«شُكْرًا عَلَى» iborasiga mos javob/davom qaysi?",
        "options": [
          "حُسْنِ الْمُعَامَلَةِ",
          "بِخَمْسِينَ دِينَارًا",
          "كَبِيرًا مِنْ فَضْلِكَ",
          "مُنَاسِبٌ لَكَ جِدًّا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «شُكْرًا عَلَى — حُسْنِ الْمُعَامَلَةِ» (Rahmat — yaxshi muomala uchun)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "لَوْنٌ مُتَوَسِّطَةٌ",
          "مَقَاسٌ مُتَوَسِّطَةٌ",
          "مَقَاسٌ مُتَوَسِّطٌ",
          "هِيَ لَوْنٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مَقَاسٌ» bilan muannas shakl «مُتَوَسِّطَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (ko'ylak / shim — muzakkar) va u do'konda.",
        "ar": "هٰذَا قَمِيصٌ وَهُوَ فِي الْمَتْجَرِ."
      },
      {
        "id": 2,
        "uz": "Bu (ko'ylak / shim — muannas) va u do'konda.",
        "ar": "هٰذِهِ بِنْطَالٌ وَهِيَ فِي الْمَتْجَرِ."
      },
      {
        "id": 3,
        "uz": "مُعْتَصِمٌ (ko'ylak / shim) va u juda yaxshi.",
        "ar": "مُعْتَصِمٌ قَمِيصٌ وَهُوَ أَبْيَضُ جِدًّا."
      },
      {
        "id": 4,
        "uz": "إِسْرَاءُ (ko'ylak / shim — muannas) va u do'konda.",
        "ar": "إِسْرَاءُ بِنْطَالٌ بَيْضَاءُ فِي الْمَتْجَرِ."
      },
      {
        "id": 5,
        "uz": "Men (ko'ylak / shim — muzakkar), sen esa (ko'ylak (ayollar) / yubka — muannas).",
        "ar": "أَنَا قَمِيصٌ، وَأَنْتِ تَنُّورَةٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) do'konda, u (qiz) ham do'konda.",
        "ar": "هُوَ فِي الْمَتْجَرِ، وَهِيَ فِي الْمَتْجَرِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Bu ko'ylak necha pul? — Ellik dinor.",
        "ar": "بِكَمْ هٰذَا الْقَمِيصُ؟ بِخَمْسِينَ دِينَارًا."
      },
      {
        "id": 8,
        "uz": "Bu ko'ylak / shim (muzakkar)mi? — Ha, bu ko'ylak / shim.",
        "ar": "هَلْ هٰذَا قَمِيصٌ؟ — نَعَمْ، هٰذَا قَمِيصٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) ko'ylak (ayollar) / yubkami? — Yo'q, u (ko'ylak / shim).",
        "ar": "هَلْ هِيَ تَنُّورَةٌ؟ — لَا، هِيَ بِنْطَالٌ."
      },
      {
        "id": 10,
        "uz": "مُعْتَصِمٌ va إِسْرَاءُ har kuni do'konda.",
        "ar": "مُعْتَصِمٌ وَإِسْرَاءُ فِي الْمَتْجَرِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (ko'ylak (ayollar) / yubka — muzakkar) va u bozorda.",
        "ar": "هٰذَا فُسْتَانٌ وَهُوَ فِي السُّوقِ."
      },
      {
        "id": 12,
        "uz": "Bu (ko'ylak (ayollar) / yubka — muannas) va u bozorda.",
        "ar": "هٰذِهِ تَنُّورَةٌ وَهِيَ فِي السُّوقِ."
      },
      {
        "id": 13,
        "uz": "صَلَاحٌ (ko'ylak (ayollar) / yubka) va u juda yaxshi.",
        "ar": "صَلَاحٌ فُسْتَانٌ وَهُوَ جَمِيلٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "أَرْوَى (ko'ylak (ayollar) / yubka — muannas) va u bozorda.",
        "ar": "أَرْوَى تَنُّورَةٌ جَمِيلَةٌ فِي السُّوقِ."
      },
      {
        "id": 15,
        "uz": "Men (ko'ylak (ayollar) / yubka — muzakkar), sen esa (poyabzal / paypoq — muannas).",
        "ar": "أَنَا فُسْتَانٌ، وَأَنْتِ جَوْرَبٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) bozorda, u (qiz) ham bozorda.",
        "ar": "هُوَ فِي السُّوقِ، وَهِيَ فِي السُّوقِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: O'lcham xohlayman — kattasini iltimos.",
        "ar": "أُرِيدُ مَقَاسًا كَبِيرًا مِنْ فَضْلِكَ."
      },
      {
        "id": 18,
        "uz": "Bu ko'ylak (ayollar) / yubka (muzakkar)mi? — Ha, bu ko'ylak (ayollar) / yubka.",
        "ar": "هَلْ هٰذَا فُسْتَانٌ؟ — نَعَمْ، هٰذَا فُسْتَانٌ."
      },
      {
        "id": 19,
        "uz": "U (qiz) poyabzal / paypoqmi? — Yo'q, u (ko'ylak (ayollar) / yubka).",
        "ar": "هَلْ هِيَ جَوْرَبٌ؟ — لَا، هِيَ تَنُّورَةٌ."
      },
      {
        "id": 20,
        "uz": "صَلَاحٌ va أَرْوَى har kuni bozorda.",
        "ar": "صَلَاحٌ وَأَرْوَى فِي السُّوقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (poyabzal / paypoq — muzakkar) va u qutida.",
        "ar": "هٰذَا حِذَاءٌ وَهُوَ فِي الصُّنْدُوقِ."
      },
      {
        "id": 22,
        "uz": "Bu (poyabzal / paypoq — muannas) va u qutida.",
        "ar": "هٰذِهِ جَوْرَبٌ وَهِيَ فِي الصُّنْدُوقِ."
      },
      {
        "id": 23,
        "uz": "مُنْذِرٌ (poyabzal / paypoq) va u juda yaxshi.",
        "ar": "مُنْذِرٌ حِذَاءٌ وَهُوَ أَسْوَدُ جِدًّا."
      },
      {
        "id": 24,
        "uz": "نُهَى (poyabzal / paypoq — muannas) va u qutida.",
        "ar": "نُهَى جَوْرَبٌ سَوْدَاءُ فِي الصُّنْدُوقِ."
      },
      {
        "id": 25,
        "uz": "Men (poyabzal / paypoq — muzakkar), sen esa (palto / kurtka — muannas).",
        "ar": "أَنَا حِذَاءٌ، وَأَنْتِ سُتْرَةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) qutida, u (qiz) ham qutida.",
        "ar": "هُوَ فِي الصُّنْدُوقِ، وَهِيَ فِي الصُّنْدُوقِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Bu rang — senga juda mos.",
        "ar": "هٰذَا اللَّوْنُ مُنَاسِبٌ لَكَ جِدًّا."
      },
      {
        "id": 28,
        "uz": "Bu poyabzal / paypoq (muzakkar)mi? — Ha, bu poyabzal / paypoq.",
        "ar": "هَلْ هٰذَا حِذَاءٌ؟ — نَعَمْ، هٰذَا حِذَاءٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) palto / kurtkami? — Yo'q, u (poyabzal / paypoq).",
        "ar": "هَلْ هِيَ سُتْرَةٌ؟ — لَا، هِيَ جَوْرَبٌ."
      },
      {
        "id": 30,
        "uz": "مُنْذِرٌ va نُهَى har kuni qutida.",
        "ar": "مُنْذِرٌ وَنُهَى فِي الصُّنْدُوقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (palto / kurtka — muzakkar) va u shkafda.",
        "ar": "هٰذَا مِعْطَفٌ وَهُوَ فِي الْخِزَانَةِ."
      },
      {
        "id": 32,
        "uz": "Bu (palto / kurtka — muannas) va u shkafda.",
        "ar": "هٰذِهِ سُتْرَةٌ وَهِيَ فِي الْخِزَانَةِ."
      },
      {
        "id": 33,
        "uz": "بَدْرٌ (palto / kurtka) va u juda yaxshi.",
        "ar": "بَدْرٌ مِعْطَفٌ وَهُوَ دَافِئٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "فَرَحُ (palto / kurtka — muannas) va u shkafda.",
        "ar": "فَرَحُ سُتْرَةٌ دَافِئَةٌ فِي الْخِزَانَةِ."
      },
      {
        "id": 35,
        "uz": "Men (palto / kurtka — muzakkar), sen esa (bosh kiyim / ko'zoynak — muannas).",
        "ar": "أَنَا مِعْطَفٌ، وَأَنْتِ نَظَّارَةٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) shkafda, u (qiz) ham shkafda.",
        "ar": "هُوَ فِي الْخِزَانَةِ، وَهِيَ فِي الْخِزَانَةِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Narxi arzon — qimmat emas.",
        "ar": "السِّعْرُ رَخِيصٌ لَيْسَ غَالِيًا."
      },
      {
        "id": 38,
        "uz": "Bu palto / kurtka (muzakkar)mi? — Ha, bu palto / kurtka.",
        "ar": "هَلْ هٰذَا مِعْطَفٌ؟ — نَعَمْ، هٰذَا مِعْطَفٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) bosh kiyim / ko'zoynakmi? — Yo'q, u (palto / kurtka).",
        "ar": "هَلْ هِيَ نَظَّارَةٌ؟ — لَا، هِيَ سُتْرَةٌ."
      },
      {
        "id": 40,
        "uz": "بَدْرٌ va فَرَحُ har kuni shkafda.",
        "ar": "بَدْرٌ وَفَرَحُ فِي الْخِزَانَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (bosh kiyim / ko'zoynak — muzakkar) va u do'konda.",
        "ar": "هٰذَا قُبَّعَةٌ وَهُوَ فِي الْمَحَلِّ."
      },
      {
        "id": 42,
        "uz": "Bu (bosh kiyim / ko'zoynak — muannas) va u do'konda.",
        "ar": "هٰذِهِ نَظَّارَةٌ وَهِيَ فِي الْمَحَلِّ."
      },
      {
        "id": 43,
        "uz": "سُهَيْلٌ (bosh kiyim / ko'zoynak) va u juda yaxshi.",
        "ar": "سُهَيْلٌ قُبَّعَةٌ وَهُوَ رَخِيصٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "مَلَاكُ (bosh kiyim / ko'zoynak — muannas) va u do'konda.",
        "ar": "مَلَاكُ نَظَّارَةٌ رَخِيصَةٌ فِي الْمَحَلِّ."
      },
      {
        "id": 45,
        "uz": "Men (bosh kiyim / ko'zoynak — muzakkar), sen esa (soat / sumka — muannas).",
        "ar": "أَنَا قُبَّعَةٌ، وَأَنْتِ حَقِيبَةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) do'konda, u (qiz) ham do'konda.",
        "ar": "هُوَ فِي الْمَحَلِّ، وَهِيَ فِي الْمَحَلِّ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Bozorga boraman — xarid qilish uchun.",
        "ar": "أَذْهَبُ إِلَى السُّوقِ لِلتَّسَوُّقِ."
      },
      {
        "id": 48,
        "uz": "Bu bosh kiyim / ko'zoynak (muzakkar)mi? — Ha, bu bosh kiyim / ko'zoynak.",
        "ar": "هَلْ هٰذَا قُبَّعَةٌ؟ — نَعَمْ، هٰذَا قُبَّعَةٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) soat / sumkami? — Yo'q, u (bosh kiyim / ko'zoynak).",
        "ar": "هَلْ هِيَ حَقِيبَةٌ؟ — لَا، هِيَ نَظَّارَةٌ."
      },
      {
        "id": 50,
        "uz": "سُهَيْلٌ va مَلَاكُ har kuni do'konda.",
        "ar": "سُهَيْلٌ وَمَلَاكُ فِي الْمَحَلِّ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (soat / sumka — muzakkar) va u markazda.",
        "ar": "هٰذَا سَاعَةٌ وَهُوَ فِي الْمَرْكَزِ."
      },
      {
        "id": 52,
        "uz": "Bu (soat / sumka — muannas) va u markazda.",
        "ar": "هٰذِهِ حَقِيبَةٌ وَهِيَ فِي الْمَرْكَزِ."
      },
      {
        "id": 53,
        "uz": "قُصَيٌّ (soat / sumka) va u juda yaxshi.",
        "ar": "قُصَيٌّ سَاعَةٌ وَهُوَ غَالٍ جِدًّا."
      },
      {
        "id": 54,
        "uz": "سَدِيمُ (soat / sumka — muannas) va u markazda.",
        "ar": "سَدِيمُ حَقِيبَةٌ غَالِيَةٌ فِي الْمَرْكَزِ."
      },
      {
        "id": 55,
        "uz": "Men (soat / sumka — muzakkar), sen esa (milliy kiyim / kamar — muannas).",
        "ar": "أَنَا سَاعَةٌ، وَأَنْتِ حِزَامٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) markazda, u (qiz) ham markazda.",
        "ar": "هُوَ فِي الْمَرْكَزِ، وَهِيَ فِي الْمَرْكَزِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Pulni to'layman — kassir yonida.",
        "ar": "أَدْفَعُ النُّقُودَ عِنْدَ الْمُحَاسِبِ."
      },
      {
        "id": 58,
        "uz": "Bu soat / sumka (muzakkar)mi? — Ha, bu soat / sumka.",
        "ar": "هَلْ هٰذَا سَاعَةٌ؟ — نَعَمْ، هٰذَا سَاعَةٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) milliy kiyim / kamarmi? — Yo'q, u (soat / sumka).",
        "ar": "هَلْ هِيَ حِزَامٌ؟ — لَا، هِيَ حَقِيبَةٌ."
      },
      {
        "id": 60,
        "uz": "قُصَيٌّ va سَدِيمُ har kuni markazda.",
        "ar": "قُصَيٌّ وَسَدِيمُ فِي الْمَرْكَزِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (milliy kiyim / kamar — muzakkar) va u do'konda.",
        "ar": "هٰذَا ثَوْبٌ وَهُوَ فِي الدُّكَّانِ."
      },
      {
        "id": 62,
        "uz": "Bu (milliy kiyim / kamar — muannas) va u do'konda.",
        "ar": "هٰذِهِ حِزَامٌ وَهِيَ فِي الدُّكَّانِ."
      },
      {
        "id": 63,
        "uz": "لُؤَيٌّ (milliy kiyim / kamar) va u juda yaxshi.",
        "ar": "لُؤَيٌّ ثَوْبٌ وَهُوَ طَوِيلٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "رِتَاجُ (milliy kiyim / kamar — muannas) va u do'konda.",
        "ar": "رِتَاجُ حِزَامٌ طَوِيلَةٌ فِي الدُّكَّانِ."
      },
      {
        "id": 65,
        "uz": "Men (milliy kiyim / kamar — muzakkar), sen esa (sotuvchi / xaridor — muannas).",
        "ar": "أَنَا ثَوْبٌ، وَأَنْتِ مُشْتَرٍ."
      },
      {
        "id": 66,
        "uz": "U (yigit) do'konda, u (qiz) ham do'konda.",
        "ar": "هُوَ فِي الدُّكَّانِ، وَهِيَ فِي الدُّكَّانِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Qidiryapman — qora poyabzal.",
        "ar": "أَبْحَثُ عَنْ حِذَاءٍ أَسْوَدَ."
      },
      {
        "id": 68,
        "uz": "Bu milliy kiyim / kamar (muzakkar)mi? — Ha, bu milliy kiyim / kamar.",
        "ar": "هَلْ هٰذَا ثَوْبٌ؟ — نَعَمْ، هٰذَا ثَوْبٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) sotuvchi / xaridormi? — Yo'q, u (milliy kiyim / kamar).",
        "ar": "هَلْ هِيَ مُشْتَرٍ؟ — لَا، هِيَ حِزَامٌ."
      },
      {
        "id": 70,
        "uz": "لُؤَيٌّ va رِتَاجُ har kuni do'konda.",
        "ar": "لُؤَيٌّ وَرِتَاجُ فِي الدُّكَّانِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (sotuvchi / xaridor — muzakkar) va u bozorda.",
        "ar": "هٰذَا بَائِعٌ وَهُوَ فِي السُّوقِ."
      },
      {
        "id": 72,
        "uz": "Bu (sotuvchi / xaridor — muannas) va u bozorda.",
        "ar": "هٰذِهِ مُشْتَرٍ وَهِيَ فِي السُّوقِ."
      },
      {
        "id": 73,
        "uz": "عَدْنَانُ (sotuvchi / xaridor) va u juda yaxshi.",
        "ar": "عَدْنَانُ بَائِعٌ وَهُوَ لَطِيفٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "لُجَيْنُ (sotuvchi / xaridor — muannas) va u bozorda.",
        "ar": "لُجَيْنُ مُشْتَرٍ لَطِيفَةٌ فِي السُّوقِ."
      },
      {
        "id": 75,
        "uz": "Men (sotuvchi / xaridor — muzakkar), sen esa (narx / pul — muannas).",
        "ar": "أَنَا بَائِعٌ، وَأَنْتِ نُقُودٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) bozorda, u (qiz) ham bozorda.",
        "ar": "هُوَ فِي السُّوقِ، وَهِيَ فِي السُّوقِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Kiyimlar kiyaman — toza va chiroyli.",
        "ar": "أَرْتَدِي مَلَابِسَ نَظِيفَةً وَجَمِيلَةً."
      },
      {
        "id": 78,
        "uz": "Bu sotuvchi / xaridor (muzakkar)mi? — Ha, bu sotuvchi / xaridor.",
        "ar": "هَلْ هٰذَا بَائِعٌ؟ — نَعَمْ، هٰذَا بَائِعٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) narx / pulmi? — Yo'q, u (sotuvchi / xaridor).",
        "ar": "هَلْ هِيَ نُقُودٌ؟ — لَا، هِيَ مُشْتَرٍ."
      },
      {
        "id": 80,
        "uz": "عَدْنَانُ va لُجَيْنُ har kuni bozorda.",
        "ar": "عَدْنَانُ وَلُجَيْنُ فِي السُّوقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (narx / pul — muzakkar) va u do'konda.",
        "ar": "هٰذَا سِعْرٌ وَهُوَ فِي الْمَتْجَرِ."
      },
      {
        "id": 82,
        "uz": "Bu (narx / pul — muannas) va u do'konda.",
        "ar": "هٰذِهِ نُقُودٌ وَهِيَ فِي الْمَتْجَرِ."
      },
      {
        "id": 83,
        "uz": "حَسَّانُ (narx / pul) va u juda yaxshi.",
        "ar": "حَسَّانُ سِعْرٌ وَهُوَ مُنَاسِبٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "جُودُ (narx / pul — muannas) va u do'konda.",
        "ar": "جُودُ نُقُودٌ مُنَاسِبَةٌ فِي الْمَتْجَرِ."
      },
      {
        "id": 85,
        "uz": "Men (narx / pul — muzakkar), sen esa (rang / o'lcham — muannas).",
        "ar": "أَنَا سِعْرٌ، وَأَنْتِ مَقَاسٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) do'konda, u (qiz) ham do'konda.",
        "ar": "هُوَ فِي الْمَتْجَرِ، وَهِيَ فِي الْمَتْجَرِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Sizlarda bormi — ko'k rang?.",
        "ar": "هَلْ عِنْدَكُمْ لَوْنٌ أَزْرَقُ؟."
      },
      {
        "id": 88,
        "uz": "Bu narx / pul (muzakkar)mi? — Ha, bu narx / pul.",
        "ar": "هَلْ هٰذَا سِعْرٌ؟ — نَعَمْ، هٰذَا سِعْرٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) rang / o'lchammi? — Yo'q, u (narx / pul).",
        "ar": "هَلْ هِيَ مَقَاسٌ؟ — لَا، هِيَ نُقُودٌ."
      },
      {
        "id": 90,
        "uz": "حَسَّانُ va جُودُ har kuni do'konda.",
        "ar": "حَسَّانُ وَجُودُ فِي الْمَتْجَرِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (rang / o'lcham — muzakkar) va u ko'ylakda.",
        "ar": "هٰذَا لَوْنٌ وَهُوَ فِي الْقَمِيصِ."
      },
      {
        "id": 92,
        "uz": "Bu (rang / o'lcham — muannas) va u ko'ylakda.",
        "ar": "هٰذِهِ مَقَاسٌ وَهِيَ فِي الْقَمِيصِ."
      },
      {
        "id": 93,
        "uz": "زُهَيْرٌ (rang / o'lcham) va u juda yaxshi.",
        "ar": "زُهَيْرٌ لَوْنٌ وَهُوَ مُتَوَسِّطٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "لِينُ (rang / o'lcham — muannas) va u ko'ylakda.",
        "ar": "لِينُ مَقَاسٌ مُتَوَسِّطَةٌ فِي الْقَمِيصِ."
      },
      {
        "id": 95,
        "uz": "Men (rang / o'lcham — muzakkar), sen esa (ko'ylak / shim — muannas).",
        "ar": "أَنَا لَوْنٌ، وَأَنْتِ بِنْطَالٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) ko'ylakda, u (qiz) ham ko'ylakda.",
        "ar": "هُوَ فِي الْقَمِيصِ، وَهِيَ فِي الْقَمِيصِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Rahmat — yaxshi muomala uchun.",
        "ar": "شُكْرًا عَلَى حُسْنِ الْمُعَامَلَةِ."
      },
      {
        "id": 98,
        "uz": "Bu rang / o'lcham (muzakkar)mi? — Ha, bu rang / o'lcham.",
        "ar": "هَلْ هٰذَا لَوْنٌ؟ — نَعَمْ، هٰذَا لَوْنٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) ko'ylak / shimmi? — Yo'q, u (rang / o'lcham).",
        "ar": "هَلْ هِيَ بِنْطَالٌ؟ — لَا، هِيَ مَقَاسٌ."
      },
      {
        "id": 100,
        "uz": "زُهَيْرٌ va لِينُ har kuni ko'ylakda.",
        "ar": "زُهَيْرٌ وَلِينُ فِي الْقَمِيصِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_8": {
    "title": "8-vahda: الْجَوُّ وَالْفُصُولُ (Ob-havo va fasllar)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ الصَّيْفُ ______ .",
        "options": [
          "حَارٌّ",
          "بَارِدَةٌ",
          "الْخَرِيفُ",
          "الْقَمَرُ"
        ],
        "correct": 0,
        "rule": "«الصَّيْفُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «حَارٌّ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ الشِّتَاءُ ______ .",
        "options": [
          "حَارٌّ",
          "بَارِدَةٌ",
          "الرَّبِيعُ",
          "الشَّمْسُ"
        ],
        "correct": 1,
        "rule": "«الشِّتَاءُ» muannas birlik bo'lgani uchun mos shakl «بَارِدَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«الصَّيْفُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bahor / kuz",
          "quyosh / oy",
          "yoz / qish",
          "yomg'ir / qor"
        ],
        "correct": 2,
        "rule": "«الصَّيْفُ» so'zining lug'aviy ma'nosi — «yoz / qish»."
      },
      {
        "id": 4,
        "q": "______ الشِّتَاءُ بَارِدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الشِّتَاءُ بَارِدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ الصَّيْفُ حَارٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الصَّيْفُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ الشِّتَاءُ بَارِدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الشِّتَاءُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ رَبِيعٌ، وَهٰذَا ______ حَارٌّ.",
        "options": [
          "الشِّتَاءُ",
          "الرَّبِيعُ",
          "الصَّيْفُ",
          "بَارِدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «حَارٌّ» muzakkar birlik bo'lgani uchun «الصَّيْفُ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "رَبِيعٌ وَنَدَى فِي ______ .",
        "options": [
          "حَارٌّ",
          "بَارِدَةٌ",
          "الرَّبِيعُ",
          "السَّنَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السَّنَةِ» (yil) keladi."
      },
      {
        "id": 9,
        "q": "«كَيْفَ الْجَوُّ الْيَوْمَ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْجَوُّ مُعْتَدِلٌ",
          "يَنْزِلُ الثَّلْجُ",
          "الْجَوُّ حَارٌّ جِدًّا",
          "لِأَنَّ الْأَزْهَارَ تَتَفَتَّحُ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «كَيْفَ الْجَوُّ الْيَوْمَ؟ — الْجَوُّ مُعْتَدِلٌ» (Bugun ob-havo qanday? — Ob-havo mo'tadil)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الصَّيْفُ بَارِدَةٌ",
          "الشِّتَاءُ بَارِدَةٌ",
          "الشِّتَاءُ حَارٌّ",
          "هِيَ الصَّيْفُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الشِّتَاءُ» bilan muannas shakl «بَارِدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ الرَّبِيعُ ______ .",
        "options": [
          "مُعْتَدِلٌ",
          "مُعْتَدِلَةٌ",
          "الْقَمَرُ",
          "الثَّلْجُ"
        ],
        "correct": 0,
        "rule": "«الرَّبِيعُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُعْتَدِلٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ الْخَرِيفُ ______ .",
        "options": [
          "مُعْتَدِلٌ",
          "مُعْتَدِلَةٌ",
          "الشَّمْسُ",
          "الْمَطَرُ"
        ],
        "correct": 1,
        "rule": "«الْخَرِيفُ» muannas birlik bo'lgani uchun mos shakl «مُعْتَدِلَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«الرَّبِيعُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "quyosh / oy",
          "yomg'ir / qor",
          "bahor / kuz",
          "bulut / shamol"
        ],
        "correct": 2,
        "rule": "«الرَّبِيعُ» so'zining lug'aviy ma'nosi — «bahor / kuz»."
      },
      {
        "id": 14,
        "q": "______ الْخَرِيفُ مُعْتَدِلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الْخَرِيفُ مُعْتَدِلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ الرَّبِيعُ مُعْتَدِلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الرَّبِيعُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ الْخَرِيفُ مُعْتَدِلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الْخَرِيفُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ نَسِيمٌ، وَهٰذَا ______ مُعْتَدِلٌ.",
        "options": [
          "الْخَرِيفُ",
          "الشَّمْسُ",
          "الرَّبِيعُ",
          "مُعْتَدِلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُعْتَدِلٌ» muzakkar birlik bo'lgani uchun «الرَّبِيعُ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "نَسِيمٌ وَسَحَرُ فِي ______ .",
        "options": [
          "مُعْتَدِلٌ",
          "مُعْتَدِلَةٌ",
          "الشَّمْسُ",
          "الْفَصْلِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْفَصْلِ» (fasl) keladi."
      },
      {
        "id": 19,
        "q": "«فِي فَصْلِ الشِّتَاءِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "يَنْزِلُ الثَّلْجُ",
          "الْجَوُّ حَارٌّ جِدًّا",
          "لِأَنَّ الْأَزْهَارَ تَتَفَتَّحُ",
          "وَالشَّمْسُ سَاطِعَةٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «فِي فَصْلِ الشِّتَاءِ — يَنْزِلُ الثَّلْجُ» (Qish faslida — qor yog'adi)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الرَّبِيعُ مُعْتَدِلَةٌ",
          "الْخَرِيفُ مُعْتَدِلَةٌ",
          "الْخَرِيفُ مُعْتَدِلٌ",
          "هِيَ الرَّبِيعُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الْخَرِيفُ» bilan muannas shakl «مُعْتَدِلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ الشَّمْسُ ______ .",
        "options": [
          "سَاطِعٌ",
          "سَاطِعَةٌ",
          "الثَّلْجُ",
          "الرِّيحُ"
        ],
        "correct": 0,
        "rule": "«الشَّمْسُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سَاطِعٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ الْقَمَرُ ______ .",
        "options": [
          "سَاطِعٌ",
          "سَاطِعَةٌ",
          "الْمَطَرُ",
          "السَّحَابُ"
        ],
        "correct": 1,
        "rule": "«الْقَمَرُ» muannas birlik bo'lgani uchun mos shakl «سَاطِعَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«الشَّمْسُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "yomg'ir / qor",
          "bulut / shamol",
          "quyosh / oy",
          "soyabon / palto"
        ],
        "correct": 2,
        "rule": "«الشَّمْسُ» so'zining lug'aviy ma'nosi — «quyosh / oy»."
      },
      {
        "id": 24,
        "q": "______ الْقَمَرُ سَاطِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الْقَمَرُ سَاطِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ الشَّمْسُ سَاطِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الشَّمْسُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ الْقَمَرُ سَاطِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الْقَمَرُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ بَرْقٌ، وَهٰذَا ______ سَاطِعٌ.",
        "options": [
          "الْقَمَرُ",
          "الْمَطَرُ",
          "الشَّمْسُ",
          "سَاطِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سَاطِعٌ» muzakkar birlik bo'lgani uchun «الشَّمْسُ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "بَرْقٌ وَشَمْسُ فِي ______ .",
        "options": [
          "سَاطِعٌ",
          "سَاطِعَةٌ",
          "الْمَطَرُ",
          "السَّمَاءِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السَّمَاءِ» (osmon) keladi."
      },
      {
        "id": 29,
        "q": "«فِي فَصْلِ الصَّيْفِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْجَوُّ حَارٌّ جِدًّا",
          "لِأَنَّ الْأَزْهَارَ تَتَفَتَّحُ",
          "وَالشَّمْسُ سَاطِعَةٌ",
          "فِي فَصْلِ الْخَرِيفِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «فِي فَصْلِ الصَّيْفِ — الْجَوُّ حَارٌّ جِدًّا» (Yoz faslida — havo juda issiq)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الشَّمْسُ سَاطِعَةٌ",
          "الْقَمَرُ سَاطِعَةٌ",
          "الْقَمَرُ سَاطِعٌ",
          "هِيَ الشَّمْسُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الْقَمَرُ» bilan muannas shakl «سَاطِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ الْمَطَرُ ______ .",
        "options": [
          "غَزِيرٌ",
          "غَزِيرَةٌ",
          "الرِّيحُ",
          "مِعْطَفٌ"
        ],
        "correct": 0,
        "rule": "«الْمَطَرُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «غَزِيرٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ الثَّلْجُ ______ .",
        "options": [
          "غَزِيرٌ",
          "غَزِيرَةٌ",
          "السَّحَابُ",
          "مِظَلَّةٌ"
        ],
        "correct": 1,
        "rule": "«الثَّلْجُ» muannas birlik bo'lgani uchun mos shakl «غَزِيرَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«الْمَطَرُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bulut / shamol",
          "soyabon / palto",
          "yomg'ir / qor",
          "dengiz / tog'"
        ],
        "correct": 2,
        "rule": "«الْمَطَرُ» so'zining lug'aviy ma'nosi — «yomg'ir / qor»."
      },
      {
        "id": 34,
        "q": "______ الثَّلْجُ غَزِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الثَّلْجُ غَزِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ الْمَطَرُ غَزِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الْمَطَرُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ الثَّلْجُ غَزِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الثَّلْجُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ غَيْثٌ، وَهٰذَا ______ غَزِيرٌ.",
        "options": [
          "الثَّلْجُ",
          "السَّحَابُ",
          "الْمَطَرُ",
          "غَزِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «غَزِيرٌ» muzakkar birlik bo'lgani uchun «الْمَطَرُ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "غَيْثٌ وَقَمَرُ فِي ______ .",
        "options": [
          "غَزِيرٌ",
          "غَزِيرَةٌ",
          "السَّحَابُ",
          "الْجَوِّ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْجَوِّ» (ob-havo) keladi."
      },
      {
        "id": 39,
        "q": "«أُحِبُّ فَصْلَ الرَّبِيعِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "لِأَنَّ الْأَزْهَارَ تَتَفَتَّحُ",
          "وَالشَّمْسُ سَاطِعَةٌ",
          "فِي فَصْلِ الْخَرِيفِ",
          "عِنْدَ نُزُولِ الْمَطَرِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُحِبُّ فَصْلَ الرَّبِيعِ — لِأَنَّ الْأَزْهَارَ تَتَفَتَّحُ» (Bahor faslini yaxshi ko'raman — chunki gullar ochiladi)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الْمَطَرُ غَزِيرَةٌ",
          "الثَّلْجُ غَزِيرَةٌ",
          "الثَّلْجُ غَزِيرٌ",
          "هِيَ الْمَطَرُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الثَّلْجُ» bilan muannas shakl «غَزِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ السَّحَابُ ______ .",
        "options": [
          "قَوِيٌّ",
          "قَوِيَّةٌ",
          "مِعْطَفٌ",
          "جَبَلٌ"
        ],
        "correct": 0,
        "rule": "«السَّحَابُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «قَوِيٌّ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ الرِّيحُ ______ .",
        "options": [
          "قَوِيٌّ",
          "قَوِيَّةٌ",
          "مِظَلَّةٌ",
          "بَحْرٌ"
        ],
        "correct": 1,
        "rule": "«الرِّيحُ» muannas birlik bo'lgani uchun mos shakl «قَوِيَّةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«السَّحَابُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "soyabon / palto",
          "dengiz / tog'",
          "bulut / shamol",
          "daraxt / gul"
        ],
        "correct": 2,
        "rule": "«السَّحَابُ» so'zining lug'aviy ma'nosi — «bulut / shamol»."
      },
      {
        "id": 44,
        "q": "______ الرِّيحُ قَوِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الرِّيحُ قَوِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ السَّحَابُ قَوِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«السَّحَابُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ الرِّيحُ قَوِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الرِّيحُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ شِهَابٌ، وَهٰذَا ______ قَوِيٌّ.",
        "options": [
          "الرِّيحُ",
          "مِظَلَّةٌ",
          "السَّحَابُ",
          "قَوِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «قَوِيٌّ» muzakkar birlik bo'lgani uchun «السَّحَابُ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "شِهَابٌ وَزَهْرَةُ فِي ______ .",
        "options": [
          "قَوِيٌّ",
          "قَوِيَّةٌ",
          "مِظَلَّةٌ",
          "الْخَارِجِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْخَارِجِ» (tashqari) keladi."
      },
      {
        "id": 49,
        "q": "«السَّمَاءُ صَافِيَةٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَالشَّمْسُ سَاطِعَةٌ",
          "فِي فَصْلِ الْخَرِيفِ",
          "عِنْدَ نُزُولِ الْمَطَرِ",
          "عِشْرُونَ دَرَجَةً"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «السَّمَاءُ صَافِيَةٌ — وَالشَّمْسُ سَاطِعَةٌ» (Osmon musaffo — va quyosh charaqlab turibdi)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "السَّحَابُ قَوِيَّةٌ",
          "الرِّيحُ قَوِيَّةٌ",
          "الرِّيحُ قَوِيٌّ",
          "هِيَ السَّحَابُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الرِّيحُ» bilan muannas shakl «قَوِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ مِظَلَّةٌ ______ .",
        "options": [
          "ضَرُورِيٌّ",
          "ضَرُورِيَّةٌ",
          "جَبَلٌ",
          "زَهْرَةٌ"
        ],
        "correct": 0,
        "rule": "«مِظَلَّةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «ضَرُورِيٌّ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ مِعْطَفٌ ______ .",
        "options": [
          "ضَرُورِيٌّ",
          "ضَرُورِيَّةٌ",
          "بَحْرٌ",
          "شَجَرَةٌ"
        ],
        "correct": 1,
        "rule": "«مِعْطَفٌ» muannas birlik bo'lgani uchun mos shakl «ضَرُورِيَّةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«مِظَلَّةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "dengiz / tog'",
          "daraxt / gul",
          "soyabon / palto",
          "harorat / havo"
        ],
        "correct": 2,
        "rule": "«مِظَلَّةٌ» so'zining lug'aviy ma'nosi — «soyabon / palto»."
      },
      {
        "id": 54,
        "q": "______ مِعْطَفٌ ضَرُورِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مِعْطَفٌ ضَرُورِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ مِظَلَّةٌ ضَرُورِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مِظَلَّةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ مِعْطَفٌ ضَرُورِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مِعْطَفٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ نَجْمٌ، وَهٰذَا ______ ضَرُورِيٌّ.",
        "options": [
          "مِعْطَفٌ",
          "بَحْرٌ",
          "مِظَلَّةٌ",
          "ضَرُورِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «ضَرُورِيٌّ» muzakkar birlik bo'lgani uchun «مِظَلَّةٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "نَجْمٌ وَوَرْدَةُ فِي ______ .",
        "options": [
          "ضَرُورِيٌّ",
          "ضَرُورِيَّةٌ",
          "بَحْرٌ",
          "الْمَطَرِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَطَرِ» (yomg'ir) keladi."
      },
      {
        "id": 59,
        "q": "«يَنْزِلُ الْمَطَرُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي فَصْلِ الْخَرِيفِ",
          "عِنْدَ نُزُولِ الْمَطَرِ",
          "عِشْرُونَ دَرَجَةً",
          "فِي الصَّبَاحِ الْبَاكِرِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «يَنْزِلُ الْمَطَرُ — فِي فَصْلِ الْخَرِيفِ» (Yomg'ir yog'adi — kuz faslida)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مِظَلَّةٌ ضَرُورِيَّةٌ",
          "مِعْطَفٌ ضَرُورِيَّةٌ",
          "مِعْطَفٌ ضَرُورِيٌّ",
          "هِيَ مِظَلَّةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مِعْطَفٌ» bilan muannas shakl «ضَرُورِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ بَحْرٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "زَهْرَةٌ",
          "الْهَوَاءُ"
        ],
        "correct": 0,
        "rule": "«بَحْرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَمِيلٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ جَبَلٌ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "شَجَرَةٌ",
          "دَرَجَةُ الْحَرَارَةِ"
        ],
        "correct": 1,
        "rule": "«جَبَلٌ» muannas birlik bo'lgani uchun mos shakl «جَمِيلَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«بَحْرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "daraxt / gul",
          "harorat / havo",
          "dengiz / tog'",
          "ob-havo / havo"
        ],
        "correct": 2,
        "rule": "«بَحْرٌ» so'zining lug'aviy ma'nosi — «dengiz / tog'»."
      },
      {
        "id": 64,
        "q": "______ جَبَلٌ جَمِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جَبَلٌ جَمِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ بَحْرٌ جَمِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«بَحْرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ جَبَلٌ جَمِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جَبَلٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ بَحْرٌ، وَهٰذَا ______ جَمِيلٌ.",
        "options": [
          "جَبَلٌ",
          "شَجَرَةٌ",
          "بَحْرٌ",
          "جَمِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَمِيلٌ» muzakkar birlik bo'lgani uchun «بَحْرٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "بَحْرٌ وَيَاسَمِينُ فِي ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "شَجَرَةٌ",
          "الْعُطْلَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعُطْلَةِ» (ta'til) keladi."
      },
      {
        "id": 69,
        "q": "«أَحْمِلُ الْمِظَلَّةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "عِنْدَ نُزُولِ الْمَطَرِ",
          "عِشْرُونَ دَرَجَةً",
          "فِي الصَّبَاحِ الْبَاكِرِ",
          "الْأَشْجَارِ فِي الْخَرِيفِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَحْمِلُ الْمِظَلَّةَ — عِنْدَ نُزُولِ الْمَطَرِ» (Soyabon ko'tarib yuraman — yomg'ir yoqqanda)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "بَحْرٌ جَمِيلَةٌ",
          "جَبَلٌ جَمِيلَةٌ",
          "جَبَلٌ جَمِيلٌ",
          "هِيَ بَحْرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جَبَلٌ» bilan muannas shakl «جَمِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ شَجَرَةٌ ______ .",
        "options": [
          "أَخْضَرُ",
          "خَضْرَاءُ",
          "الْهَوَاءُ",
          "جَوٌّ"
        ],
        "correct": 0,
        "rule": "«شَجَرَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أَخْضَرُ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ زَهْرَةٌ ______ .",
        "options": [
          "أَخْضَرُ",
          "خَضْرَاءُ",
          "دَرَجَةُ الْحَرَارَةِ",
          "طَقْسٌ"
        ],
        "correct": 1,
        "rule": "«زَهْرَةٌ» muannas birlik bo'lgani uchun mos shakl «خَضْرَاءُ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«شَجَرَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "harorat / havo",
          "ob-havo / havo",
          "daraxt / gul",
          "yoz / qish"
        ],
        "correct": 2,
        "rule": "«شَجَرَةٌ» so'zining lug'aviy ma'nosi — «daraxt / gul»."
      },
      {
        "id": 74,
        "q": "______ زَهْرَةٌ خَضْرَاءُ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«زَهْرَةٌ خَضْرَاءُ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ شَجَرَةٌ أَخْضَرُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«شَجَرَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ زَهْرَةٌ خَضْرَاءُ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«زَهْرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ سَهْلٌ، وَهٰذَا ______ أَخْضَرُ.",
        "options": [
          "زَهْرَةٌ",
          "دَرَجَةُ الْحَرَارَةِ",
          "شَجَرَةٌ",
          "خَضْرَاءُ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أَخْضَرُ» muzakkar birlik bo'lgani uchun «شَجَرَةٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "سَهْلٌ وَسَمَاءُ فِي ______ .",
        "options": [
          "أَخْضَرُ",
          "خَضْرَاءُ",
          "دَرَجَةُ الْحَرَارَةِ",
          "الْحَدِيقَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَدِيقَةِ» (bog') keladi."
      },
      {
        "id": 79,
        "q": "«دَرَجَةُ الْحَرَارَةِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "عِشْرُونَ دَرَجَةً",
          "فِي الصَّبَاحِ الْبَاكِرِ",
          "الْأَشْجَارِ فِي الْخَرِيفِ",
          "الْجَوُّ مُعْتَدِلٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «دَرَجَةُ الْحَرَارَةِ — عِشْرُونَ دَرَجَةً» (Harorat darajasi — yigirma daraja)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "شَجَرَةٌ خَضْرَاءُ",
          "زَهْرَةٌ خَضْرَاءُ",
          "زَهْرَةٌ أَخْضَرُ",
          "هِيَ شَجَرَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «زَهْرَةٌ» bilan muannas shakl «خَضْرَاءُ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ دَرَجَةُ الْحَرَارَةِ ______ .",
        "options": [
          "مُرْتَفِعٌ",
          "مُرْتَفِعَةٌ",
          "جَوٌّ",
          "الشِّتَاءُ"
        ],
        "correct": 0,
        "rule": "«دَرَجَةُ الْحَرَارَةِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُرْتَفِعٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ الْهَوَاءُ ______ .",
        "options": [
          "مُرْتَفِعٌ",
          "مُرْتَفِعَةٌ",
          "طَقْسٌ",
          "الصَّيْفُ"
        ],
        "correct": 1,
        "rule": "«الْهَوَاءُ» muannas birlik bo'lgani uchun mos shakl «مُرْتَفِعَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«دَرَجَةُ الْحَرَارَةِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ob-havo / havo",
          "yoz / qish",
          "harorat / havo",
          "bahor / kuz"
        ],
        "correct": 2,
        "rule": "«دَرَجَةُ الْحَرَارَةِ» so'zining lug'aviy ma'nosi — «harorat / havo»."
      },
      {
        "id": 84,
        "q": "______ الْهَوَاءُ مُرْتَفِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الْهَوَاءُ مُرْتَفِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ دَرَجَةُ الْحَرَارَةِ مُرْتَفِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«دَرَجَةُ الْحَرَارَةِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ الْهَوَاءُ مُرْتَفِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الْهَوَاءُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ صَخْرٌ، وَهٰذَا ______ مُرْتَفِعٌ.",
        "options": [
          "الْهَوَاءُ",
          "طَقْسٌ",
          "دَرَجَةُ الْحَرَارَةِ",
          "مُرْتَفِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُرْتَفِعٌ» muzakkar birlik bo'lgani uchun «دَرَجَةُ الْحَرَارَةِ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "صَخْرٌ وَضُحَى فِي ______ .",
        "options": [
          "مُرْتَفِعٌ",
          "مُرْتَفِعَةٌ",
          "طَقْسٌ",
          "الْيَوْمِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْيَوْمِ» (bugun) keladi."
      },
      {
        "id": 89,
        "q": "«الْهَوَاءُ نَقِيٌّ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الصَّبَاحِ الْبَاكِرِ",
          "الْأَشْجَارِ فِي الْخَرِيفِ",
          "الْجَوُّ مُعْتَدِلٌ",
          "يَنْزِلُ الثَّلْجُ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْهَوَاءُ نَقِيٌّ — فِي الصَّبَاحِ الْبَاكِرِ» (Havo toza — erta tongda)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "دَرَجَةُ الْحَرَارَةِ مُرْتَفِعَةٌ",
          "الْهَوَاءُ مُرْتَفِعَةٌ",
          "الْهَوَاءُ مُرْتَفِعٌ",
          "هِيَ دَرَجَةُ الْحَرَارَةِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الْهَوَاءُ» bilan muannas shakl «مُرْتَفِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ طَقْسٌ ______ .",
        "options": [
          "صَحْوٌ",
          "صَافِيَةٌ",
          "الشِّتَاءُ",
          "الْخَرِيفُ"
        ],
        "correct": 0,
        "rule": "«طَقْسٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «صَحْوٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ جَوٌّ ______ .",
        "options": [
          "صَحْوٌ",
          "صَافِيَةٌ",
          "الصَّيْفُ",
          "الرَّبِيعُ"
        ],
        "correct": 1,
        "rule": "«جَوٌّ» muannas birlik bo'lgani uchun mos shakl «صَافِيَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«طَقْسٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "yoz / qish",
          "bahor / kuz",
          "ob-havo / havo",
          "quyosh / oy"
        ],
        "correct": 2,
        "rule": "«طَقْسٌ» so'zining lug'aviy ma'nosi — «ob-havo / havo»."
      },
      {
        "id": 94,
        "q": "______ جَوٌّ صَافِيَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جَوٌّ صَافِيَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ طَقْسٌ صَحْوٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَقْسٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ جَوٌّ صَافِيَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جَوٌّ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ وَدِيعٌ، وَهٰذَا ______ صَحْوٌ.",
        "options": [
          "جَوٌّ",
          "الصَّيْفُ",
          "طَقْسٌ",
          "صَافِيَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «صَحْوٌ» muzakkar birlik bo'lgani uchun «طَقْسٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "وَدِيعٌ وَفَجْرُ فِي ______ .",
        "options": [
          "صَحْوٌ",
          "صَافِيَةٌ",
          "الصَّيْفُ",
          "الْمَدِينَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدِينَةِ» (shahar) keladi."
      },
      {
        "id": 99,
        "q": "«تَسْقُطُ أَوْرَاقُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْأَشْجَارِ فِي الْخَرِيفِ",
          "الْجَوُّ مُعْتَدِلٌ",
          "يَنْزِلُ الثَّلْجُ",
          "الْجَوُّ حَارٌّ جِدًّا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «تَسْقُطُ أَوْرَاقُ — الْأَشْجَارِ فِي الْخَرِيفِ» (Barglari to'kiladi — daraxtlarning kuzda)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَقْسٌ صَافِيَةٌ",
          "جَوٌّ صَافِيَةٌ",
          "جَوٌّ صَحْوٌ",
          "هِيَ طَقْسٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جَوٌّ» bilan muannas shakl «صَافِيَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (yoz / qish — muzakkar) va u yilda.",
        "ar": "هٰذَا الصَّيْفُ وَهُوَ فِي السَّنَةِ."
      },
      {
        "id": 2,
        "uz": "Bu (yoz / qish — muannas) va u yilda.",
        "ar": "هٰذِهِ الشِّتَاءُ وَهِيَ فِي السَّنَةِ."
      },
      {
        "id": 3,
        "uz": "رَبِيعٌ (yoz / qish) va u juda yaxshi.",
        "ar": "رَبِيعٌ الصَّيْفُ وَهُوَ حَارٌّ جِدًّا."
      },
      {
        "id": 4,
        "uz": "نَدَى (yoz / qish — muannas) va u yilda.",
        "ar": "نَدَى الشِّتَاءُ بَارِدَةٌ فِي السَّنَةِ."
      },
      {
        "id": 5,
        "uz": "Men (yoz / qish — muzakkar), sen esa (bahor / kuz — muannas).",
        "ar": "أَنَا الصَّيْفُ، وَأَنْتِ الْخَرِيفُ."
      },
      {
        "id": 6,
        "uz": "U (yigit) yilda, u (qiz) ham yilda.",
        "ar": "هُوَ فِي السَّنَةِ، وَهِيَ فِي السَّنَةِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Bugun ob-havo qanday? — Ob-havo mo'tadil.",
        "ar": "كَيْفَ الْجَوُّ الْيَوْمَ؟ الْجَوُّ مُعْتَدِلٌ."
      },
      {
        "id": 8,
        "uz": "Bu yoz / qish (muzakkar)mi? — Ha, bu yoz / qish.",
        "ar": "هَلْ هٰذَا الصَّيْفُ؟ — نَعَمْ، هٰذَا الصَّيْفُ."
      },
      {
        "id": 9,
        "uz": "U (qiz) bahor / kuzmi? — Yo'q, u (yoz / qish).",
        "ar": "هَلْ هِيَ الْخَرِيفُ؟ — لَا، هِيَ الشِّتَاءُ."
      },
      {
        "id": 10,
        "uz": "رَبِيعٌ va نَدَى har kuni yilda.",
        "ar": "رَبِيعٌ وَنَدَى فِي السَّنَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (bahor / kuz — muzakkar) va u faslda.",
        "ar": "هٰذَا الرَّبِيعُ وَهُوَ فِي الْفَصْلِ."
      },
      {
        "id": 12,
        "uz": "Bu (bahor / kuz — muannas) va u faslda.",
        "ar": "هٰذِهِ الْخَرِيفُ وَهِيَ فِي الْفَصْلِ."
      },
      {
        "id": 13,
        "uz": "نَسِيمٌ (bahor / kuz) va u juda yaxshi.",
        "ar": "نَسِيمٌ الرَّبِيعُ وَهُوَ مُعْتَدِلٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "سَحَرُ (bahor / kuz — muannas) va u faslda.",
        "ar": "سَحَرُ الْخَرِيفُ مُعْتَدِلَةٌ فِي الْفَصْلِ."
      },
      {
        "id": 15,
        "uz": "Men (bahor / kuz — muzakkar), sen esa (quyosh / oy — muannas).",
        "ar": "أَنَا الرَّبِيعُ، وَأَنْتِ الْقَمَرُ."
      },
      {
        "id": 16,
        "uz": "U (yigit) faslda, u (qiz) ham faslda.",
        "ar": "هُوَ فِي الْفَصْلِ، وَهِيَ فِي الْفَصْلِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Qish faslida — qor yog'adi.",
        "ar": "فِي فَصْلِ الشِّتَاءِ يَنْزِلُ الثَّلْجُ."
      },
      {
        "id": 18,
        "uz": "Bu bahor / kuz (muzakkar)mi? — Ha, bu bahor / kuz.",
        "ar": "هَلْ هٰذَا الرَّبِيعُ؟ — نَعَمْ، هٰذَا الرَّبِيعُ."
      },
      {
        "id": 19,
        "uz": "U (qiz) quyosh / oymi? — Yo'q, u (bahor / kuz).",
        "ar": "هَلْ هِيَ الْقَمَرُ؟ — لَا، هِيَ الْخَرِيفُ."
      },
      {
        "id": 20,
        "uz": "نَسِيمٌ va سَحَرُ har kuni faslda.",
        "ar": "نَسِيمٌ وَسَحَرُ فِي الْفَصْلِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (quyosh / oy — muzakkar) va u osmonda.",
        "ar": "هٰذَا الشَّمْسُ وَهُوَ فِي السَّمَاءِ."
      },
      {
        "id": 22,
        "uz": "Bu (quyosh / oy — muannas) va u osmonda.",
        "ar": "هٰذِهِ الْقَمَرُ وَهِيَ فِي السَّمَاءِ."
      },
      {
        "id": 23,
        "uz": "بَرْقٌ (quyosh / oy) va u juda yaxshi.",
        "ar": "بَرْقٌ الشَّمْسُ وَهُوَ سَاطِعٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "شَمْسُ (quyosh / oy — muannas) va u osmonda.",
        "ar": "شَمْسُ الْقَمَرُ سَاطِعَةٌ فِي السَّمَاءِ."
      },
      {
        "id": 25,
        "uz": "Men (quyosh / oy — muzakkar), sen esa (yomg'ir / qor — muannas).",
        "ar": "أَنَا الشَّمْسُ، وَأَنْتِ الثَّلْجُ."
      },
      {
        "id": 26,
        "uz": "U (yigit) osmonda, u (qiz) ham osmonda.",
        "ar": "هُوَ فِي السَّمَاءِ، وَهِيَ فِي السَّمَاءِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Yoz faslida — havo juda issiq.",
        "ar": "فِي فَصْلِ الصَّيْفِ الْجَوُّ حَارٌّ جِدًّا."
      },
      {
        "id": 28,
        "uz": "Bu quyosh / oy (muzakkar)mi? — Ha, bu quyosh / oy.",
        "ar": "هَلْ هٰذَا الشَّمْسُ؟ — نَعَمْ، هٰذَا الشَّمْسُ."
      },
      {
        "id": 29,
        "uz": "U (qiz) yomg'ir / qormi? — Yo'q, u (quyosh / oy).",
        "ar": "هَلْ هِيَ الثَّلْجُ؟ — لَا، هِيَ الْقَمَرُ."
      },
      {
        "id": 30,
        "uz": "بَرْقٌ va شَمْسُ har kuni osmonda.",
        "ar": "بَرْقٌ وَشَمْسُ فِي السَّمَاءِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (yomg'ir / qor — muzakkar) va u ob-havoda.",
        "ar": "هٰذَا الْمَطَرُ وَهُوَ فِي الْجَوِّ."
      },
      {
        "id": 32,
        "uz": "Bu (yomg'ir / qor — muannas) va u ob-havoda.",
        "ar": "هٰذِهِ الثَّلْجُ وَهِيَ فِي الْجَوِّ."
      },
      {
        "id": 33,
        "uz": "غَيْثٌ (yomg'ir / qor) va u juda yaxshi.",
        "ar": "غَيْثٌ الْمَطَرُ وَهُوَ غَزِيرٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "قَمَرُ (yomg'ir / qor — muannas) va u ob-havoda.",
        "ar": "قَمَرُ الثَّلْجُ غَزِيرَةٌ فِي الْجَوِّ."
      },
      {
        "id": 35,
        "uz": "Men (yomg'ir / qor — muzakkar), sen esa (bulut / shamol — muannas).",
        "ar": "أَنَا الْمَطَرُ، وَأَنْتِ الرِّيحُ."
      },
      {
        "id": 36,
        "uz": "U (yigit) ob-havoda, u (qiz) ham ob-havoda.",
        "ar": "هُوَ فِي الْجَوِّ، وَهِيَ فِي الْجَوِّ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Bahor faslini yaxshi ko'raman — chunki gullar ochiladi.",
        "ar": "أُحِبُّ فَصْلَ الرَّبِيعِ لِأَنَّ الْأَزْهَارَ تَتَفَتَّحُ."
      },
      {
        "id": 38,
        "uz": "Bu yomg'ir / qor (muzakkar)mi? — Ha, bu yomg'ir / qor.",
        "ar": "هَلْ هٰذَا الْمَطَرُ؟ — نَعَمْ، هٰذَا الْمَطَرُ."
      },
      {
        "id": 39,
        "uz": "U (qiz) bulut / shamolmi? — Yo'q, u (yomg'ir / qor).",
        "ar": "هَلْ هِيَ الرِّيحُ؟ — لَا، هِيَ الثَّلْجُ."
      },
      {
        "id": 40,
        "uz": "غَيْثٌ va قَمَرُ har kuni ob-havoda.",
        "ar": "غَيْثٌ وَقَمَرُ فِي الْجَوِّ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (bulut / shamol — muzakkar) va u tashqarida.",
        "ar": "هٰذَا السَّحَابُ وَهُوَ فِي الْخَارِجِ."
      },
      {
        "id": 42,
        "uz": "Bu (bulut / shamol — muannas) va u tashqarida.",
        "ar": "هٰذِهِ الرِّيحُ وَهِيَ فِي الْخَارِجِ."
      },
      {
        "id": 43,
        "uz": "شِهَابٌ (bulut / shamol) va u juda yaxshi.",
        "ar": "شِهَابٌ السَّحَابُ وَهُوَ قَوِيٌّ جِدًّا."
      },
      {
        "id": 44,
        "uz": "زَهْرَةُ (bulut / shamol — muannas) va u tashqarida.",
        "ar": "زَهْرَةُ الرِّيحُ قَوِيَّةٌ فِي الْخَارِجِ."
      },
      {
        "id": 45,
        "uz": "Men (bulut / shamol — muzakkar), sen esa (soyabon / palto — muannas).",
        "ar": "أَنَا السَّحَابُ، وَأَنْتِ مِعْطَفٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) tashqarida, u (qiz) ham tashqarida.",
        "ar": "هُوَ فِي الْخَارِجِ، وَهِيَ فِي الْخَارِجِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Osmon musaffo — va quyosh charaqlab turibdi.",
        "ar": "السَّمَاءُ صَافِيَةٌ وَالشَّمْسُ سَاطِعَةٌ."
      },
      {
        "id": 48,
        "uz": "Bu bulut / shamol (muzakkar)mi? — Ha, bu bulut / shamol.",
        "ar": "هَلْ هٰذَا السَّحَابُ؟ — نَعَمْ، هٰذَا السَّحَابُ."
      },
      {
        "id": 49,
        "uz": "U (qiz) soyabon / paltomi? — Yo'q, u (bulut / shamol).",
        "ar": "هَلْ هِيَ مِعْطَفٌ؟ — لَا، هِيَ الرِّيحُ."
      },
      {
        "id": 50,
        "uz": "شِهَابٌ va زَهْرَةُ har kuni tashqarida.",
        "ar": "شِهَابٌ وَزَهْرَةُ فِي الْخَارِجِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (soyabon / palto — muzakkar) va u yomg'irda.",
        "ar": "هٰذَا مِظَلَّةٌ وَهُوَ فِي الْمَطَرِ."
      },
      {
        "id": 52,
        "uz": "Bu (soyabon / palto — muannas) va u yomg'irda.",
        "ar": "هٰذِهِ مِعْطَفٌ وَهِيَ فِي الْمَطَرِ."
      },
      {
        "id": 53,
        "uz": "نَجْمٌ (soyabon / palto) va u juda yaxshi.",
        "ar": "نَجْمٌ مِظَلَّةٌ وَهُوَ ضَرُورِيٌّ جِدًّا."
      },
      {
        "id": 54,
        "uz": "وَرْدَةُ (soyabon / palto — muannas) va u yomg'irda.",
        "ar": "وَرْدَةُ مِعْطَفٌ ضَرُورِيَّةٌ فِي الْمَطَرِ."
      },
      {
        "id": 55,
        "uz": "Men (soyabon / palto — muzakkar), sen esa (dengiz / tog' — muannas).",
        "ar": "أَنَا مِظَلَّةٌ، وَأَنْتِ جَبَلٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) yomg'irda, u (qiz) ham yomg'irda.",
        "ar": "هُوَ فِي الْمَطَرِ، وَهِيَ فِي الْمَطَرِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Yomg'ir yog'adi — kuz faslida.",
        "ar": "يَنْزِلُ الْمَطَرُ فِي فَصْلِ الْخَرِيفِ."
      },
      {
        "id": 58,
        "uz": "Bu soyabon / palto (muzakkar)mi? — Ha, bu soyabon / palto.",
        "ar": "هَلْ هٰذَا مِظَلَّةٌ؟ — نَعَمْ، هٰذَا مِظَلَّةٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) dengiz / tog'mi? — Yo'q, u (soyabon / palto).",
        "ar": "هَلْ هِيَ جَبَلٌ؟ — لَا، هِيَ مِعْطَفٌ."
      },
      {
        "id": 60,
        "uz": "نَجْمٌ va وَرْدَةُ har kuni yomg'irda.",
        "ar": "نَجْمٌ وَوَرْدَةُ فِي الْمَطَرِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (dengiz / tog' — muzakkar) va u ta'tilda.",
        "ar": "هٰذَا بَحْرٌ وَهُوَ فِي الْعُطْلَةِ."
      },
      {
        "id": 62,
        "uz": "Bu (dengiz / tog' — muannas) va u ta'tilda.",
        "ar": "هٰذِهِ جَبَلٌ وَهِيَ فِي الْعُطْلَةِ."
      },
      {
        "id": 63,
        "uz": "بَحْرٌ (dengiz / tog') va u juda yaxshi.",
        "ar": "بَحْرٌ بَحْرٌ وَهُوَ جَمِيلٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "يَاسَمِينُ (dengiz / tog' — muannas) va u ta'tilda.",
        "ar": "يَاسَمِينُ جَبَلٌ جَمِيلَةٌ فِي الْعُطْلَةِ."
      },
      {
        "id": 65,
        "uz": "Men (dengiz / tog' — muzakkar), sen esa (daraxt / gul — muannas).",
        "ar": "أَنَا بَحْرٌ، وَأَنْتِ زَهْرَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) ta'tilda, u (qiz) ham ta'tilda.",
        "ar": "هُوَ فِي الْعُطْلَةِ، وَهِيَ فِي الْعُطْلَةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Soyabon ko'tarib yuraman — yomg'ir yoqqanda.",
        "ar": "أَحْمِلُ الْمِظَلَّةَ عِنْدَ نُزُولِ الْمَطَرِ."
      },
      {
        "id": 68,
        "uz": "Bu dengiz / tog' (muzakkar)mi? — Ha, bu dengiz / tog'.",
        "ar": "هَلْ هٰذَا بَحْرٌ؟ — نَعَمْ، هٰذَا بَحْرٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) daraxt / gulmi? — Yo'q, u (dengiz / tog').",
        "ar": "هَلْ هِيَ زَهْرَةٌ؟ — لَا، هِيَ جَبَلٌ."
      },
      {
        "id": 70,
        "uz": "بَحْرٌ va يَاسَمِينُ har kuni ta'tilda.",
        "ar": "بَحْرٌ وَيَاسَمِينُ فِي الْعُطْلَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (daraxt / gul — muzakkar) va u bog'da.",
        "ar": "هٰذَا شَجَرَةٌ وَهُوَ فِي الْحَدِيقَةِ."
      },
      {
        "id": 72,
        "uz": "Bu (daraxt / gul — muannas) va u bog'da.",
        "ar": "هٰذِهِ زَهْرَةٌ وَهِيَ فِي الْحَدِيقَةِ."
      },
      {
        "id": 73,
        "uz": "سَهْلٌ (daraxt / gul) va u juda yaxshi.",
        "ar": "سَهْلٌ شَجَرَةٌ وَهُوَ أَخْضَرُ جِدًّا."
      },
      {
        "id": 74,
        "uz": "سَمَاءُ (daraxt / gul — muannas) va u bog'da.",
        "ar": "سَمَاءُ زَهْرَةٌ خَضْرَاءُ فِي الْحَدِيقَةِ."
      },
      {
        "id": 75,
        "uz": "Men (daraxt / gul — muzakkar), sen esa (harorat / havo — muannas).",
        "ar": "أَنَا شَجَرَةٌ، وَأَنْتِ الْهَوَاءُ."
      },
      {
        "id": 76,
        "uz": "U (yigit) bog'da, u (qiz) ham bog'da.",
        "ar": "هُوَ فِي الْحَدِيقَةِ، وَهِيَ فِي الْحَدِيقَةِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Harorat darajasi — yigirma daraja.",
        "ar": "دَرَجَةُ الْحَرَارَةِ عِشْرُونَ دَرَجَةً."
      },
      {
        "id": 78,
        "uz": "Bu daraxt / gul (muzakkar)mi? — Ha, bu daraxt / gul.",
        "ar": "هَلْ هٰذَا شَجَرَةٌ؟ — نَعَمْ، هٰذَا شَجَرَةٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) harorat / havomi? — Yo'q, u (daraxt / gul).",
        "ar": "هَلْ هِيَ الْهَوَاءُ؟ — لَا، هِيَ زَهْرَةٌ."
      },
      {
        "id": 80,
        "uz": "سَهْلٌ va سَمَاءُ har kuni bog'da.",
        "ar": "سَهْلٌ وَسَمَاءُ فِي الْحَدِيقَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (harorat / havo — muzakkar) va u bugunda.",
        "ar": "هٰذَا دَرَجَةُ الْحَرَارَةِ وَهُوَ فِي الْيَوْمِ."
      },
      {
        "id": 82,
        "uz": "Bu (harorat / havo — muannas) va u bugunda.",
        "ar": "هٰذِهِ الْهَوَاءُ وَهِيَ فِي الْيَوْمِ."
      },
      {
        "id": 83,
        "uz": "صَخْرٌ (harorat / havo) va u juda yaxshi.",
        "ar": "صَخْرٌ دَرَجَةُ الْحَرَارَةِ وَهُوَ مُرْتَفِعٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "ضُحَى (harorat / havo — muannas) va u bugunda.",
        "ar": "ضُحَى الْهَوَاءُ مُرْتَفِعَةٌ فِي الْيَوْمِ."
      },
      {
        "id": 85,
        "uz": "Men (harorat / havo — muzakkar), sen esa (ob-havo / havo — muannas).",
        "ar": "أَنَا دَرَجَةُ الْحَرَارَةِ، وَأَنْتِ جَوٌّ."
      },
      {
        "id": 86,
        "uz": "U (yigit) bugunda, u (qiz) ham bugunda.",
        "ar": "هُوَ فِي الْيَوْمِ، وَهِيَ فِي الْيَوْمِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Havo toza — erta tongda.",
        "ar": "الْهَوَاءُ نَقِيٌّ فِي الصَّبَاحِ الْبَاكِرِ."
      },
      {
        "id": 88,
        "uz": "Bu harorat / havo (muzakkar)mi? — Ha, bu harorat / havo.",
        "ar": "هَلْ هٰذَا دَرَجَةُ الْحَرَارَةِ؟ — نَعَمْ، هٰذَا دَرَجَةُ الْحَرَارَةِ."
      },
      {
        "id": 89,
        "uz": "U (qiz) ob-havo / havomi? — Yo'q, u (harorat / havo).",
        "ar": "هَلْ هِيَ جَوٌّ؟ — لَا، هِيَ الْهَوَاءُ."
      },
      {
        "id": 90,
        "uz": "صَخْرٌ va ضُحَى har kuni bugunda.",
        "ar": "صَخْرٌ وَضُحَى فِي الْيَوْمِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (ob-havo / havo — muzakkar) va u shaharda.",
        "ar": "هٰذَا طَقْسٌ وَهُوَ فِي الْمَدِينَةِ."
      },
      {
        "id": 92,
        "uz": "Bu (ob-havo / havo — muannas) va u shaharda.",
        "ar": "هٰذِهِ جَوٌّ وَهِيَ فِي الْمَدِينَةِ."
      },
      {
        "id": 93,
        "uz": "وَدِيعٌ (ob-havo / havo) va u juda yaxshi.",
        "ar": "وَدِيعٌ طَقْسٌ وَهُوَ صَحْوٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "فَجْرُ (ob-havo / havo — muannas) va u shaharda.",
        "ar": "فَجْرُ جَوٌّ صَافِيَةٌ فِي الْمَدِينَةِ."
      },
      {
        "id": 95,
        "uz": "Men (ob-havo / havo — muzakkar), sen esa (yoz / qish — muannas).",
        "ar": "أَنَا طَقْسٌ، وَأَنْتِ الشِّتَاءُ."
      },
      {
        "id": 96,
        "uz": "U (yigit) shaharda, u (qiz) ham shaharda.",
        "ar": "هُوَ فِي الْمَدِينَةِ، وَهِيَ فِي الْمَدِينَةِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Barglari to'kiladi — daraxtlarning kuzda.",
        "ar": "تَسْقُطُ أَوْرَاقُ الْأَشْجَارِ فِي الْخَرِيفِ."
      },
      {
        "id": 98,
        "uz": "Bu ob-havo / havo (muzakkar)mi? — Ha, bu ob-havo / havo.",
        "ar": "هَلْ هٰذَا طَقْسٌ؟ — نَعَمْ، هٰذَا طَقْسٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) yoz / qishmi? — Yo'q, u (ob-havo / havo).",
        "ar": "هَلْ هِيَ الشِّتَاءُ؟ — لَا، هِيَ جَوٌّ."
      },
      {
        "id": 100,
        "uz": "وَدِيعٌ va فَجْرُ har kuni shaharda.",
        "ar": "وَدِيعٌ وَفَجْرُ فِي الْمَدِينَةِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_9": {
    "title": "9-vahda: الصِّحَّةُ وَالْمُسْتَشْفَى (Salomatlik va shifoxona)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ مَرِيضٌ ______ .",
        "options": [
          "مُتْعَبٌ",
          "مُتْعَبَةٌ",
          "مُمَرِّضَةٌ",
          "حَبَّةٌ"
        ],
        "correct": 0,
        "rule": "«مَرِيضٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُتْعَبٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ مَرِيضَةٌ ______ .",
        "options": [
          "مُتْعَبٌ",
          "مُتْعَبَةٌ",
          "مُمَرِّضٌ",
          "دَوَاءٌ"
        ],
        "correct": 1,
        "rule": "«مَرِيضَةٌ» muannas birlik bo'lgani uchun mos shakl «مُتْعَبَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«مَرِيضٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "hamshira / tibbiyot xodimi",
          "dori / tabletka",
          "bemor",
          "bosh og'rig'i / isitma"
        ],
        "correct": 2,
        "rule": "«مَرِيضٌ» so'zining lug'aviy ma'nosi — «bemor»."
      },
      {
        "id": 4,
        "q": "______ مَرِيضَةٌ مُتْعَبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مَرِيضَةٌ مُتْعَبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ مَرِيضٌ مُتْعَبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مَرِيضٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ مَرِيضَةٌ مُتْعَبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مَرِيضَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ سَلِيمٌ، وَهٰذَا ______ مُتْعَبٌ.",
        "options": [
          "مَرِيضَةٌ",
          "مُمَرِّضٌ",
          "مَرِيضٌ",
          "مُتْعَبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُتْعَبٌ» muzakkar birlik bo'lgani uchun «مَرِيضٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "سَلِيمٌ وَشِفَاءُ فِي ______ .",
        "options": [
          "مُتْعَبٌ",
          "مُتْعَبَةٌ",
          "مُمَرِّضٌ",
          "الْمُسْتَشْفَى"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمُسْتَشْفَى» (shifoxona) keladi."
      },
      {
        "id": 9,
        "q": "«بِمَ تَشْعُرُ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَشْعُرُ بِأَلَمٍ فِي رَأْسِي",
          "وَعَافَاكَ",
          "الطَّبِيبِ لِلْفَحْصِ",
          "ثَلَاثَ مَرَّاتٍ يَوْمِيًّا"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «بِمَ تَشْعُرُ؟ — أَشْعُرُ بِأَلَمٍ فِي رَأْسِي» (Nimani his qilyapsiz? — Boshimda og'riq his qilyapman)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مَرِيضٌ مُتْعَبَةٌ",
          "مَرِيضَةٌ مُتْعَبَةٌ",
          "مَرِيضَةٌ مُتْعَبٌ",
          "هِيَ مَرِيضٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مَرِيضَةٌ» bilan muannas shakl «مُتْعَبَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ مُمَرِّضٌ ______ .",
        "options": [
          "مُخْلِصٌ",
          "مُخْلِصَةٌ",
          "حَبَّةٌ",
          "حُمَّى"
        ],
        "correct": 0,
        "rule": "«مُمَرِّضٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُخْلِصٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ مُمَرِّضَةٌ ______ .",
        "options": [
          "مُخْلِصٌ",
          "مُخْلِصَةٌ",
          "دَوَاءٌ",
          "صُدَاعٌ"
        ],
        "correct": 1,
        "rule": "«مُمَرِّضَةٌ» muannas birlik bo'lgani uchun mos shakl «مُخْلِصَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«مُمَرِّضٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "dori / tabletka",
          "bosh og'rig'i / isitma",
          "hamshira / tibbiyot xodimi",
          "og'riq / shamollash"
        ],
        "correct": 2,
        "rule": "«مُمَرِّضٌ» so'zining lug'aviy ma'nosi — «hamshira / tibbiyot xodimi»."
      },
      {
        "id": 14,
        "q": "______ مُمَرِّضَةٌ مُخْلِصَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُمَرِّضَةٌ مُخْلِصَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ مُمَرِّضٌ مُخْلِصٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُمَرِّضٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ مُمَرِّضَةٌ مُخْلِصَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُمَرِّضَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ شَافِي، وَهٰذَا ______ مُخْلِصٌ.",
        "options": [
          "مُمَرِّضَةٌ",
          "دَوَاءٌ",
          "مُمَرِّضٌ",
          "مُخْلِصَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُخْلِصٌ» muzakkar birlik bo'lgani uchun «مُمَرِّضٌ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "شَافِي وَعَافِيَةُ فِي ______ .",
        "options": [
          "مُخْلِصٌ",
          "مُخْلِصَةٌ",
          "دَوَاءٌ",
          "الْعِيَادَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعِيَادَةِ» (klinika) keladi."
      },
      {
        "id": 19,
        "q": "«شَفَاكَ اللَّهُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَعَافَاكَ",
          "الطَّبِيبِ لِلْفَحْصِ",
          "ثَلَاثَ مَرَّاتٍ يَوْمِيًّا",
          "مِنَ الصَّيْدَلِيَّةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «شَفَاكَ اللَّهُ — وَعَافَاكَ» (Alloh senga shifo bersin — va ofiyat bersin)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُمَرِّضٌ مُخْلِصَةٌ",
          "مُمَرِّضَةٌ مُخْلِصَةٌ",
          "مُمَرِّضَةٌ مُخْلِصٌ",
          "هِيَ مُمَرِّضٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُمَرِّضَةٌ» bilan muannas shakl «مُخْلِصَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ دَوَاءٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "حُمَّى",
          "زُكَامٌ"
        ],
        "correct": 0,
        "rule": "«دَوَاءٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُفِيدٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ حَبَّةٌ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "صُدَاعٌ",
          "أَلَمٌ"
        ],
        "correct": 1,
        "rule": "«حَبَّةٌ» muannas birlik bo'lgani uchun mos shakl «مُفِيدَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«دَوَاءٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bosh og'rig'i / isitma",
          "og'riq / shamollash",
          "dori / tabletka",
          "stetoskop / ukol"
        ],
        "correct": 2,
        "rule": "«دَوَاءٌ» so'zining lug'aviy ma'nosi — «dori / tabletka»."
      },
      {
        "id": 24,
        "q": "______ حَبَّةٌ مُفِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَبَّةٌ مُفِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ دَوَاءٌ مُفِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«دَوَاءٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ حَبَّةٌ مُفِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَبَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ عَافِي، وَهٰذَا ______ مُفِيدٌ.",
        "options": [
          "حَبَّةٌ",
          "صُدَاعٌ",
          "دَوَاءٌ",
          "مُفِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُفِيدٌ» muzakkar birlik bo'lgani uchun «دَوَاءٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "عَافِي وَسَلَامَةُ فِي ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "صُدَاعٌ",
          "الصَّيْدَلِيَّةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصَّيْدَلِيَّةِ» (dorixona) keladi."
      },
      {
        "id": 29,
        "q": "«أَذْهَبُ إِلَى» iborasiga mos javob/davom qaysi?",
        "options": [
          "الطَّبِيبِ لِلْفَحْصِ",
          "ثَلَاثَ مَرَّاتٍ يَوْمِيًّا",
          "مِنَ الصَّيْدَلِيَّةِ",
          "عَلَى رُؤُوسِ الْأَصِحَّاءِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَذْهَبُ إِلَى — الطَّبِيبِ لِلْفَحْصِ» (Boraman — shifokorga tekshiruv uchun)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "دَوَاءٌ مُفِيدَةٌ",
          "حَبَّةٌ مُفِيدَةٌ",
          "حَبَّةٌ مُفِيدٌ",
          "هِيَ دَوَاءٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَبَّةٌ» bilan muannas shakl «مُفِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ صُدَاعٌ ______ .",
        "options": [
          "شَدِيدٌ",
          "شَدِيدَةٌ",
          "زُكَامٌ",
          "حُقْنَةٌ"
        ],
        "correct": 0,
        "rule": "«صُدَاعٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «شَدِيدٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ حُمَّى ______ .",
        "options": [
          "شَدِيدٌ",
          "شَدِيدَةٌ",
          "أَلَمٌ",
          "سَمَّاعَةٌ"
        ],
        "correct": 1,
        "rule": "«حُمَّى» muannas birlik bo'lgani uchun mos shakl «شَدِيدَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«صُدَاعٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "og'riq / shamollash",
          "stetoskop / ukol",
          "bosh og'rig'i / isitma",
          "tez yordam / bemor karavoti"
        ],
        "correct": 2,
        "rule": "«صُدَاعٌ» so'zining lug'aviy ma'nosi — «bosh og'rig'i / isitma»."
      },
      {
        "id": 34,
        "q": "______ حُمَّى شَدِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حُمَّى شَدِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ صُدَاعٌ شَدِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«صُدَاعٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ حُمَّى شَدِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حُمَّى» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ نَعِيمٌ، وَهٰذَا ______ شَدِيدٌ.",
        "options": [
          "حُمَّى",
          "أَلَمٌ",
          "صُدَاعٌ",
          "شَدِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «شَدِيدٌ» muzakkar birlik bo'lgani uchun «صُدَاعٌ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "نَعِيمٌ وَرَحْمَةُ فِي ______ .",
        "options": [
          "شَدِيدٌ",
          "شَدِيدَةٌ",
          "أَلَمٌ",
          "الرَّأْسِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الرَّأْسِ» (bosh) keladi."
      },
      {
        "id": 39,
        "q": "«تَنَاوَلِ الدَّوَاءَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "ثَلَاثَ مَرَّاتٍ يَوْمِيًّا",
          "مِنَ الصَّيْدَلِيَّةِ",
          "عَلَى رُؤُوسِ الْأَصِحَّاءِ",
          "وَزُكَامٌ شَدِيدٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «تَنَاوَلِ الدَّوَاءَ — ثَلَاثَ مَرَّاتٍ يَوْمِيًّا» (Dorini iching — kuniga uch marta)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "صُدَاعٌ شَدِيدَةٌ",
          "حُمَّى شَدِيدَةٌ",
          "حُمَّى شَدِيدٌ",
          "هِيَ صُدَاعٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حُمَّى» bilan muannas shakl «شَدِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ أَلَمٌ ______ .",
        "options": [
          "خَفِيفٌ",
          "خَفِيفَةٌ",
          "حُقْنَةٌ",
          "سَرِيرُ الْمَرِيضِ"
        ],
        "correct": 0,
        "rule": "«أَلَمٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «خَفِيفٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ زُكَامٌ ______ .",
        "options": [
          "خَفِيفٌ",
          "خَفِيفَةٌ",
          "سَمَّاعَةٌ",
          "سَيَّارَةُ الْإِسْعَافِ"
        ],
        "correct": 1,
        "rule": "«زُكَامٌ» muannas birlik bo'lgani uchun mos shakl «خَفِيفَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«أَلَمٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "stetoskop / ukol",
          "tez yordam / bemor karavoti",
          "og'riq / shamollash",
          "retsept / tekshiruv"
        ],
        "correct": 2,
        "rule": "«أَلَمٌ» so'zining lug'aviy ma'nosi — «og'riq / shamollash»."
      },
      {
        "id": 44,
        "q": "______ زُكَامٌ خَفِيفَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«زُكَامٌ خَفِيفَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ أَلَمٌ خَفِيفٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَلَمٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ زُكَامٌ خَفِيفَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«زُكَامٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ حَكِيمٌ، وَهٰذَا ______ خَفِيفٌ.",
        "options": [
          "زُكَامٌ",
          "سَمَّاعَةٌ",
          "أَلَمٌ",
          "خَفِيفَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «خَفِيفٌ» muzakkar birlik bo'lgani uchun «أَلَمٌ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "حَكِيمٌ وَنَعِيمَةُ فِي ______ .",
        "options": [
          "خَفِيفٌ",
          "خَفِيفَةٌ",
          "سَمَّاعَةٌ",
          "الْحَلْقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَلْقِ» (tomoq) keladi."
      },
      {
        "id": 49,
        "q": "«أَشْتَرِي الدَّوَاءَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مِنَ الصَّيْدَلِيَّةِ",
          "عَلَى رُؤُوسِ الْأَصِحَّاءِ",
          "وَزُكَامٌ شَدِيدٌ",
          "تَسْتَرِيحَ فِي الْبَيْتِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَشْتَرِي الدَّوَاءَ — مِنَ الصَّيْدَلِيَّةِ» (Dori sotib olaman — dorixonadan)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَلَمٌ خَفِيفَةٌ",
          "زُكَامٌ خَفِيفَةٌ",
          "زُكَامٌ خَفِيفٌ",
          "هِيَ أَلَمٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «زُكَامٌ» bilan muannas shakl «خَفِيفَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ سَمَّاعَةٌ ______ .",
        "options": [
          "نَظِيفٌ",
          "نَظِيفَةٌ",
          "سَرِيرُ الْمَرِيضِ",
          "فَحْصٌ"
        ],
        "correct": 0,
        "rule": "«سَمَّاعَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «نَظِيفٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ حُقْنَةٌ ______ .",
        "options": [
          "نَظِيفٌ",
          "نَظِيفَةٌ",
          "سَيَّارَةُ الْإِسْعَافِ",
          "وَصْفَةٌ طِبِّيَّةٌ"
        ],
        "correct": 1,
        "rule": "«حُقْنَةٌ» muannas birlik bo'lgani uchun mos shakl «نَظِيفَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«سَمَّاعَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tez yordam / bemor karavoti",
          "retsept / tekshiruv",
          "stetoskop / ukol",
          "salomatlik / ofiyat"
        ],
        "correct": 2,
        "rule": "«سَمَّاعَةٌ» so'zining lug'aviy ma'nosi — «stetoskop / ukol»."
      },
      {
        "id": 54,
        "q": "______ حُقْنَةٌ نَظِيفَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حُقْنَةٌ نَظِيفَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ سَمَّاعَةٌ نَظِيفٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَمَّاعَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ حُقْنَةٌ نَظِيفَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حُقْنَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ أَمِينٌ، وَهٰذَا ______ نَظِيفٌ.",
        "options": [
          "حُقْنَةٌ",
          "سَيَّارَةُ الْإِسْعَافِ",
          "سَمَّاعَةٌ",
          "نَظِيفَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «نَظِيفٌ» muzakkar birlik bo'lgani uchun «سَمَّاعَةٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "أَمِينٌ وَحَكِيمَةُ فِي ______ .",
        "options": [
          "نَظِيفٌ",
          "نَظِيفَةٌ",
          "سَيَّارَةُ الْإِسْعَافِ",
          "الطَّبِيبِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الطَّبِيبِ» (shifokor) keladi."
      },
      {
        "id": 59,
        "q": "«الصِّحَّةُ تَاجٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "عَلَى رُؤُوسِ الْأَصِحَّاءِ",
          "وَزُكَامٌ شَدِيدٌ",
          "تَسْتَرِيحَ فِي الْبَيْتِ",
          "الْمَرِيضَ بِدِقَّةٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الصِّحَّةُ تَاجٌ — عَلَى رُؤُوسِ الْأَصِحَّاءِ» (Salomatlik tojdir — sog'lomlar boshidagi)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَمَّاعَةٌ نَظِيفَةٌ",
          "حُقْنَةٌ نَظِيفَةٌ",
          "حُقْنَةٌ نَظِيفٌ",
          "هِيَ سَمَّاعَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حُقْنَةٌ» bilan muannas shakl «نَظِيفَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ سَيَّارَةُ الْإِسْعَافِ ______ .",
        "options": [
          "سَرِيعٌ",
          "سَرِيعَةٌ",
          "فَحْصٌ",
          "عَافِيَةٌ"
        ],
        "correct": 0,
        "rule": "«سَيَّارَةُ الْإِسْعَافِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سَرِيعٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ سَرِيرُ الْمَرِيضِ ______ .",
        "options": [
          "سَرِيعٌ",
          "سَرِيعَةٌ",
          "وَصْفَةٌ طِبِّيَّةٌ",
          "صِحَّةٌ"
        ],
        "correct": 1,
        "rule": "«سَرِيرُ الْمَرِيضِ» muannas birlik bo'lgani uchun mos shakl «سَرِيعَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«سَيَّارَةُ الْإِسْعَافِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "retsept / tekshiruv",
          "salomatlik / ofiyat",
          "tez yordam / bemor karavoti",
          "dam olish / uyqu"
        ],
        "correct": 2,
        "rule": "«سَيَّارَةُ الْإِسْعَافِ» so'zining lug'aviy ma'nosi — «tez yordam / bemor karavoti»."
      },
      {
        "id": 64,
        "q": "______ سَرِيرُ الْمَرِيضِ سَرِيعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«سَرِيرُ الْمَرِيضِ سَرِيعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ سَيَّارَةُ الْإِسْعَافِ سَرِيعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَيَّارَةُ الْإِسْعَافِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ سَرِيرُ الْمَرِيضِ سَرِيعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«سَرِيرُ الْمَرِيضِ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ رَحِيمٌ، وَهٰذَا ______ سَرِيعٌ.",
        "options": [
          "سَرِيرُ الْمَرِيضِ",
          "وَصْفَةٌ طِبِّيَّةٌ",
          "سَيَّارَةُ الْإِسْعَافِ",
          "سَرِيعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سَرِيعٌ» muzakkar birlik bo'lgani uchun «سَيَّارَةُ الْإِسْعَافِ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "رَحِيمٌ وَأَمِينَةُ فِي ______ .",
        "options": [
          "سَرِيعٌ",
          "سَرِيعَةٌ",
          "وَصْفَةٌ طِبِّيَّةٌ",
          "الشَّارِعِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الشَّارِعِ» (ko'cha) keladi."
      },
      {
        "id": 69,
        "q": "«عِنْدِي حُمَّى» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَزُكَامٌ شَدِيدٌ",
          "تَسْتَرِيحَ فِي الْبَيْتِ",
          "الْمَرِيضَ بِدِقَّةٍ",
          "عَلَى السَّلَامَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «عِنْدِي حُمَّى — وَزُكَامٌ شَدِيدٌ» (Menda isitma bor — va kuchli shamollash)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَيَّارَةُ الْإِسْعَافِ سَرِيعَةٌ",
          "سَرِيرُ الْمَرِيضِ سَرِيعَةٌ",
          "سَرِيرُ الْمَرِيضِ سَرِيعٌ",
          "هِيَ سَيَّارَةُ الْإِسْعَافِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «سَرِيرُ الْمَرِيضِ» bilan muannas shakl «سَرِيعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ وَصْفَةٌ طِبِّيَّةٌ ______ .",
        "options": [
          "دَقِيقٌ",
          "دَقِيقَةٌ",
          "عَافِيَةٌ",
          "نَوْمٌ"
        ],
        "correct": 0,
        "rule": "«وَصْفَةٌ طِبِّيَّةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «دَقِيقٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ فَحْصٌ ______ .",
        "options": [
          "دَقِيقٌ",
          "دَقِيقَةٌ",
          "صِحَّةٌ",
          "رَاحَةٌ"
        ],
        "correct": 1,
        "rule": "«فَحْصٌ» muannas birlik bo'lgani uchun mos shakl «دَقِيقَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«وَصْفَةٌ طِبِّيَّةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "salomatlik / ofiyat",
          "dam olish / uyqu",
          "retsept / tekshiruv",
          "bemor"
        ],
        "correct": 2,
        "rule": "«وَصْفَةٌ طِبِّيَّةٌ» so'zining lug'aviy ma'nosi — «retsept / tekshiruv»."
      },
      {
        "id": 74,
        "q": "______ فَحْصٌ دَقِيقَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«فَحْصٌ دَقِيقَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ وَصْفَةٌ طِبِّيَّةٌ دَقِيقٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«وَصْفَةٌ طِبِّيَّةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ فَحْصٌ دَقِيقَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«فَحْصٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ لَبِيبٌ، وَهٰذَا ______ دَقِيقٌ.",
        "options": [
          "فَحْصٌ",
          "صِحَّةٌ",
          "وَصْفَةٌ طِبِّيَّةٌ",
          "دَقِيقَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «دَقِيقٌ» muzakkar birlik bo'lgani uchun «وَصْفَةٌ طِبِّيَّةٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "لَبِيبٌ وَفَهِيمَةُ فِي ______ .",
        "options": [
          "دَقِيقٌ",
          "دَقِيقَةٌ",
          "صِحَّةٌ",
          "الْمُسْتَشْفَى"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمُسْتَشْفَى» (shifoxona) keladi."
      },
      {
        "id": 79,
        "q": "«يَجِبُ أَنْ» iborasiga mos javob/davom qaysi?",
        "options": [
          "تَسْتَرِيحَ فِي الْبَيْتِ",
          "الْمَرِيضَ بِدِقَّةٍ",
          "عَلَى السَّلَامَةِ",
          "أَشْعُرُ بِأَلَمٍ فِي رَأْسِي"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «يَجِبُ أَنْ — تَسْتَرِيحَ فِي الْبَيْتِ» (Kerakki — uyda dam olishingiz)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "وَصْفَةٌ طِبِّيَّةٌ دَقِيقَةٌ",
          "فَحْصٌ دَقِيقَةٌ",
          "فَحْصٌ دَقِيقٌ",
          "هِيَ وَصْفَةٌ طِبِّيَّةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «فَحْصٌ» bilan muannas shakl «دَقِيقَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ صِحَّةٌ ______ .",
        "options": [
          "جَيِّدٌ",
          "جَيِّدَةٌ",
          "نَوْمٌ",
          "مَرِيضَةٌ"
        ],
        "correct": 0,
        "rule": "«صِحَّةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَيِّدٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ عَافِيَةٌ ______ .",
        "options": [
          "جَيِّدٌ",
          "جَيِّدَةٌ",
          "رَاحَةٌ",
          "مَرِيضٌ"
        ],
        "correct": 1,
        "rule": "«عَافِيَةٌ» muannas birlik bo'lgani uchun mos shakl «جَيِّدَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«صِحَّةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "dam olish / uyqu",
          "bemor",
          "salomatlik / ofiyat",
          "hamshira / tibbiyot xodimi"
        ],
        "correct": 2,
        "rule": "«صِحَّةٌ» so'zining lug'aviy ma'nosi — «salomatlik / ofiyat»."
      },
      {
        "id": 84,
        "q": "______ عَافِيَةٌ جَيِّدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«عَافِيَةٌ جَيِّدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ صِحَّةٌ جَيِّدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«صِحَّةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ عَافِيَةٌ جَيِّدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«عَافِيَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ فَهِيمٌ، وَهٰذَا ______ جَيِّدٌ.",
        "options": [
          "عَافِيَةٌ",
          "رَاحَةٌ",
          "صِحَّةٌ",
          "جَيِّدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَيِّدٌ» muzakkar birlik bo'lgani uchun «صِحَّةٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "فَهِيمٌ وَنَبِيهَةُ فِي ______ .",
        "options": [
          "جَيِّدٌ",
          "جَيِّدَةٌ",
          "رَاحَةٌ",
          "الْجِسْمِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْجِسْمِ» (tana) keladi."
      },
      {
        "id": 89,
        "q": "«الطَّبِيبُ يَفْحَصُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْمَرِيضَ بِدِقَّةٍ",
          "عَلَى السَّلَامَةِ",
          "أَشْعُرُ بِأَلَمٍ فِي رَأْسِي",
          "وَعَافَاكَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الطَّبِيبُ يَفْحَصُ — الْمَرِيضَ بِدِقَّةٍ» (Shifokor tekshiradi — bemorni aniqlik bilan)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "صِحَّةٌ جَيِّدَةٌ",
          "عَافِيَةٌ جَيِّدَةٌ",
          "عَافِيَةٌ جَيِّدٌ",
          "هِيَ صِحَّةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «عَافِيَةٌ» bilan muannas shakl «جَيِّدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ رَاحَةٌ ______ .",
        "options": [
          "كَافٍ",
          "كَافِيَةٌ",
          "مَرِيضَةٌ",
          "مُمَرِّضَةٌ"
        ],
        "correct": 0,
        "rule": "«رَاحَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَافٍ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ نَوْمٌ ______ .",
        "options": [
          "كَافٍ",
          "كَافِيَةٌ",
          "مَرِيضٌ",
          "مُمَرِّضٌ"
        ],
        "correct": 1,
        "rule": "«نَوْمٌ» muannas birlik bo'lgani uchun mos shakl «كَافِيَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«رَاحَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "bemor",
          "hamshira / tibbiyot xodimi",
          "dam olish / uyqu",
          "dori / tabletka"
        ],
        "correct": 2,
        "rule": "«رَاحَةٌ» so'zining lug'aviy ma'nosi — «dam olish / uyqu»."
      },
      {
        "id": 94,
        "q": "______ نَوْمٌ كَافِيَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«نَوْمٌ كَافِيَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ رَاحَةٌ كَافٍ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«رَاحَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ نَوْمٌ كَافِيَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«نَوْمٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ نَبِيهٌ، وَهٰذَا ______ كَافٍ.",
        "options": [
          "نَوْمٌ",
          "مَرِيضٌ",
          "رَاحَةٌ",
          "كَافِيَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَافٍ» muzakkar birlik bo'lgani uchun «رَاحَةٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "نَبِيهٌ وَسَعَادَةُ فِي ______ .",
        "options": [
          "كَافٍ",
          "كَافِيَةٌ",
          "مَرِيضٌ",
          "الْبَيْتِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْبَيْتِ» (uy) keladi."
      },
      {
        "id": 99,
        "q": "«الْحَمْدُ لِلَّهِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "عَلَى السَّلَامَةِ",
          "أَشْعُرُ بِأَلَمٍ فِي رَأْسِي",
          "وَعَافَاكَ",
          "الطَّبِيبِ لِلْفَحْصِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْحَمْدُ لِلَّهِ — عَلَى السَّلَامَةِ» (Allohga hamd bo'lsin — sog'-salomatlik uchun)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "رَاحَةٌ كَافِيَةٌ",
          "نَوْمٌ كَافِيَةٌ",
          "نَوْمٌ كَافٍ",
          "هِيَ رَاحَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «نَوْمٌ» bilan muannas shakl «كَافِيَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (bemor — muzakkar) va u shifoxonada.",
        "ar": "هٰذَا مَرِيضٌ وَهُوَ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 2,
        "uz": "Bu (bemor — muannas) va u shifoxonada.",
        "ar": "هٰذِهِ مَرِيضَةٌ وَهِيَ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 3,
        "uz": "سَلِيمٌ (bemor) va u juda yaxshi.",
        "ar": "سَلِيمٌ مَرِيضٌ وَهُوَ مُتْعَبٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "شِفَاءُ (bemor — muannas) va u shifoxonada.",
        "ar": "شِفَاءُ مَرِيضَةٌ مُتْعَبَةٌ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 5,
        "uz": "Men (bemor — muzakkar), sen esa (hamshira / tibbiyot xodimi — muannas).",
        "ar": "أَنَا مَرِيضٌ، وَأَنْتِ مُمَرِّضَةٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) shifoxonada, u (qiz) ham shifoxonada.",
        "ar": "هُوَ فِي الْمُسْتَشْفَى، وَهِيَ فِي الْمُسْتَشْفَى أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Nimani his qilyapsiz? — Boshimda og'riq his qilyapman.",
        "ar": "بِمَ تَشْعُرُ؟ أَشْعُرُ بِأَلَمٍ فِي رَأْسِي."
      },
      {
        "id": 8,
        "uz": "Bu bemor (muzakkar)mi? — Ha, bu bemor.",
        "ar": "هَلْ هٰذَا مَرِيضٌ؟ — نَعَمْ، هٰذَا مَرِيضٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) hamshira / tibbiyot xodimimi? — Yo'q, u (bemor).",
        "ar": "هَلْ هِيَ مُمَرِّضَةٌ؟ — لَا، هِيَ مَرِيضَةٌ."
      },
      {
        "id": 10,
        "uz": "سَلِيمٌ va شِفَاءُ har kuni shifoxonada.",
        "ar": "سَلِيمٌ وَشِفَاءُ فِي الْمُسْتَشْفَى كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (hamshira / tibbiyot xodimi — muzakkar) va u klinikada.",
        "ar": "هٰذَا مُمَرِّضٌ وَهُوَ فِي الْعِيَادَةِ."
      },
      {
        "id": 12,
        "uz": "Bu (hamshira / tibbiyot xodimi — muannas) va u klinikada.",
        "ar": "هٰذِهِ مُمَرِّضَةٌ وَهِيَ فِي الْعِيَادَةِ."
      },
      {
        "id": 13,
        "uz": "شَافِي (hamshira / tibbiyot xodimi) va u juda yaxshi.",
        "ar": "شَافِي مُمَرِّضٌ وَهُوَ مُخْلِصٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "عَافِيَةُ (hamshira / tibbiyot xodimi — muannas) va u klinikada.",
        "ar": "عَافِيَةُ مُمَرِّضَةٌ مُخْلِصَةٌ فِي الْعِيَادَةِ."
      },
      {
        "id": 15,
        "uz": "Men (hamshira / tibbiyot xodimi — muzakkar), sen esa (dori / tabletka — muannas).",
        "ar": "أَنَا مُمَرِّضٌ، وَأَنْتِ حَبَّةٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) klinikada, u (qiz) ham klinikada.",
        "ar": "هُوَ فِي الْعِيَادَةِ، وَهِيَ فِي الْعِيَادَةِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Alloh senga shifo bersin — va ofiyat bersin.",
        "ar": "شَفَاكَ اللَّهُ وَعَافَاكَ."
      },
      {
        "id": 18,
        "uz": "Bu hamshira / tibbiyot xodimi (muzakkar)mi? — Ha, bu hamshira / tibbiyot xodimi.",
        "ar": "هَلْ هٰذَا مُمَرِّضٌ؟ — نَعَمْ، هٰذَا مُمَرِّضٌ."
      },
      {
        "id": 19,
        "uz": "U (qiz) dori / tabletkami? — Yo'q, u (hamshira / tibbiyot xodimi).",
        "ar": "هَلْ هِيَ حَبَّةٌ؟ — لَا، هِيَ مُمَرِّضَةٌ."
      },
      {
        "id": 20,
        "uz": "شَافِي va عَافِيَةُ har kuni klinikada.",
        "ar": "شَافِي وَعَافِيَةُ فِي الْعِيَادَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (dori / tabletka — muzakkar) va u dorixonada.",
        "ar": "هٰذَا دَوَاءٌ وَهُوَ فِي الصَّيْدَلِيَّةِ."
      },
      {
        "id": 22,
        "uz": "Bu (dori / tabletka — muannas) va u dorixonada.",
        "ar": "هٰذِهِ حَبَّةٌ وَهِيَ فِي الصَّيْدَلِيَّةِ."
      },
      {
        "id": 23,
        "uz": "عَافِي (dori / tabletka) va u juda yaxshi.",
        "ar": "عَافِي دَوَاءٌ وَهُوَ مُفِيدٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "سَلَامَةُ (dori / tabletka — muannas) va u dorixonada.",
        "ar": "سَلَامَةُ حَبَّةٌ مُفِيدَةٌ فِي الصَّيْدَلِيَّةِ."
      },
      {
        "id": 25,
        "uz": "Men (dori / tabletka — muzakkar), sen esa (bosh og'rig'i / isitma — muannas).",
        "ar": "أَنَا دَوَاءٌ، وَأَنْتِ حُمَّى."
      },
      {
        "id": 26,
        "uz": "U (yigit) dorixonada, u (qiz) ham dorixonada.",
        "ar": "هُوَ فِي الصَّيْدَلِيَّةِ، وَهِيَ فِي الصَّيْدَلِيَّةِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Boraman — shifokorga tekshiruv uchun.",
        "ar": "أَذْهَبُ إِلَى الطَّبِيبِ لِلْفَحْصِ."
      },
      {
        "id": 28,
        "uz": "Bu dori / tabletka (muzakkar)mi? — Ha, bu dori / tabletka.",
        "ar": "هَلْ هٰذَا دَوَاءٌ؟ — نَعَمْ، هٰذَا دَوَاءٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) bosh og'rig'i / isitmami? — Yo'q, u (dori / tabletka).",
        "ar": "هَلْ هِيَ حُمَّى؟ — لَا، هِيَ حَبَّةٌ."
      },
      {
        "id": 30,
        "uz": "عَافِي va سَلَامَةُ har kuni dorixonada.",
        "ar": "عَافِي وَسَلَامَةُ فِي الصَّيْدَلِيَّةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (bosh og'rig'i / isitma — muzakkar) va u boshda.",
        "ar": "هٰذَا صُدَاعٌ وَهُوَ فِي الرَّأْسِ."
      },
      {
        "id": 32,
        "uz": "Bu (bosh og'rig'i / isitma — muannas) va u boshda.",
        "ar": "هٰذِهِ حُمَّى وَهِيَ فِي الرَّأْسِ."
      },
      {
        "id": 33,
        "uz": "نَعِيمٌ (bosh og'rig'i / isitma) va u juda yaxshi.",
        "ar": "نَعِيمٌ صُدَاعٌ وَهُوَ شَدِيدٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "رَحْمَةُ (bosh og'rig'i / isitma — muannas) va u boshda.",
        "ar": "رَحْمَةُ حُمَّى شَدِيدَةٌ فِي الرَّأْسِ."
      },
      {
        "id": 35,
        "uz": "Men (bosh og'rig'i / isitma — muzakkar), sen esa (og'riq / shamollash — muannas).",
        "ar": "أَنَا صُدَاعٌ، وَأَنْتِ زُكَامٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) boshda, u (qiz) ham boshda.",
        "ar": "هُوَ فِي الرَّأْسِ، وَهِيَ فِي الرَّأْسِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Dorini iching — kuniga uch marta.",
        "ar": "تَنَاوَلِ الدَّوَاءَ ثَلَاثَ مَرَّاتٍ يَوْمِيًّا."
      },
      {
        "id": 38,
        "uz": "Bu bosh og'rig'i / isitma (muzakkar)mi? — Ha, bu bosh og'rig'i / isitma.",
        "ar": "هَلْ هٰذَا صُدَاعٌ؟ — نَعَمْ، هٰذَا صُدَاعٌ."
      },
      {
        "id": 39,
        "uz": "U (qiz) og'riq / shamollashmi? — Yo'q, u (bosh og'rig'i / isitma).",
        "ar": "هَلْ هِيَ زُكَامٌ؟ — لَا، هِيَ حُمَّى."
      },
      {
        "id": 40,
        "uz": "نَعِيمٌ va رَحْمَةُ har kuni boshda.",
        "ar": "نَعِيمٌ وَرَحْمَةُ فِي الرَّأْسِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (og'riq / shamollash — muzakkar) va u tomoqda.",
        "ar": "هٰذَا أَلَمٌ وَهُوَ فِي الْحَلْقِ."
      },
      {
        "id": 42,
        "uz": "Bu (og'riq / shamollash — muannas) va u tomoqda.",
        "ar": "هٰذِهِ زُكَامٌ وَهِيَ فِي الْحَلْقِ."
      },
      {
        "id": 43,
        "uz": "حَكِيمٌ (og'riq / shamollash) va u juda yaxshi.",
        "ar": "حَكِيمٌ أَلَمٌ وَهُوَ خَفِيفٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "نَعِيمَةُ (og'riq / shamollash — muannas) va u tomoqda.",
        "ar": "نَعِيمَةُ زُكَامٌ خَفِيفَةٌ فِي الْحَلْقِ."
      },
      {
        "id": 45,
        "uz": "Men (og'riq / shamollash — muzakkar), sen esa (stetoskop / ukol — muannas).",
        "ar": "أَنَا أَلَمٌ، وَأَنْتِ حُقْنَةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) tomoqda, u (qiz) ham tomoqda.",
        "ar": "هُوَ فِي الْحَلْقِ، وَهِيَ فِي الْحَلْقِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Dori sotib olaman — dorixonadan.",
        "ar": "أَشْتَرِي الدَّوَاءَ مِنَ الصَّيْدَلِيَّةِ."
      },
      {
        "id": 48,
        "uz": "Bu og'riq / shamollash (muzakkar)mi? — Ha, bu og'riq / shamollash.",
        "ar": "هَلْ هٰذَا أَلَمٌ؟ — نَعَمْ، هٰذَا أَلَمٌ."
      },
      {
        "id": 49,
        "uz": "U (qiz) stetoskop / ukolmi? — Yo'q, u (og'riq / shamollash).",
        "ar": "هَلْ هِيَ حُقْنَةٌ؟ — لَا، هِيَ زُكَامٌ."
      },
      {
        "id": 50,
        "uz": "حَكِيمٌ va نَعِيمَةُ har kuni tomoqda.",
        "ar": "حَكِيمٌ وَنَعِيمَةُ فِي الْحَلْقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (stetoskop / ukol — muzakkar) va u shifokorda.",
        "ar": "هٰذَا سَمَّاعَةٌ وَهُوَ فِي الطَّبِيبِ."
      },
      {
        "id": 52,
        "uz": "Bu (stetoskop / ukol — muannas) va u shifokorda.",
        "ar": "هٰذِهِ حُقْنَةٌ وَهِيَ فِي الطَّبِيبِ."
      },
      {
        "id": 53,
        "uz": "أَمِينٌ (stetoskop / ukol) va u juda yaxshi.",
        "ar": "أَمِينٌ سَمَّاعَةٌ وَهُوَ نَظِيفٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "حَكِيمَةُ (stetoskop / ukol — muannas) va u shifokorda.",
        "ar": "حَكِيمَةُ حُقْنَةٌ نَظِيفَةٌ فِي الطَّبِيبِ."
      },
      {
        "id": 55,
        "uz": "Men (stetoskop / ukol — muzakkar), sen esa (tez yordam / bemor karavoti — muannas).",
        "ar": "أَنَا سَمَّاعَةٌ، وَأَنْتِ سَرِيرُ الْمَرِيضِ."
      },
      {
        "id": 56,
        "uz": "U (yigit) shifokorda, u (qiz) ham shifokorda.",
        "ar": "هُوَ فِي الطَّبِيبِ، وَهِيَ فِي الطَّبِيبِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Salomatlik tojdir — sog'lomlar boshidagi.",
        "ar": "الصِّحَّةُ تَاجٌ عَلَى رُؤُوسِ الْأَصِحَّاءِ."
      },
      {
        "id": 58,
        "uz": "Bu stetoskop / ukol (muzakkar)mi? — Ha, bu stetoskop / ukol.",
        "ar": "هَلْ هٰذَا سَمَّاعَةٌ؟ — نَعَمْ، هٰذَا سَمَّاعَةٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) tez yordam / bemor karavotimi? — Yo'q, u (stetoskop / ukol).",
        "ar": "هَلْ هِيَ سَرِيرُ الْمَرِيضِ؟ — لَا، هِيَ حُقْنَةٌ."
      },
      {
        "id": 60,
        "uz": "أَمِينٌ va حَكِيمَةُ har kuni shifokorda.",
        "ar": "أَمِينٌ وَحَكِيمَةُ فِي الطَّبِيبِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (tez yordam / bemor karavoti — muzakkar) va u ko'chada.",
        "ar": "هٰذَا سَيَّارَةُ الْإِسْعَافِ وَهُوَ فِي الشَّارِعِ."
      },
      {
        "id": 62,
        "uz": "Bu (tez yordam / bemor karavoti — muannas) va u ko'chada.",
        "ar": "هٰذِهِ سَرِيرُ الْمَرِيضِ وَهِيَ فِي الشَّارِعِ."
      },
      {
        "id": 63,
        "uz": "رَحِيمٌ (tez yordam / bemor karavoti) va u juda yaxshi.",
        "ar": "رَحِيمٌ سَيَّارَةُ الْإِسْعَافِ وَهُوَ سَرِيعٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "أَمِينَةُ (tez yordam / bemor karavoti — muannas) va u ko'chada.",
        "ar": "أَمِينَةُ سَرِيرُ الْمَرِيضِ سَرِيعَةٌ فِي الشَّارِعِ."
      },
      {
        "id": 65,
        "uz": "Men (tez yordam / bemor karavoti — muzakkar), sen esa (retsept / tekshiruv — muannas).",
        "ar": "أَنَا سَيَّارَةُ الْإِسْعَافِ، وَأَنْتِ فَحْصٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) ko'chada, u (qiz) ham ko'chada.",
        "ar": "هُوَ فِي الشَّارِعِ، وَهِيَ فِي الشَّارِعِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Menda isitma bor — va kuchli shamollash.",
        "ar": "عِنْدِي حُمَّى وَزُكَامٌ شَدِيدٌ."
      },
      {
        "id": 68,
        "uz": "Bu tez yordam / bemor karavoti (muzakkar)mi? — Ha, bu tez yordam / bemor karavoti.",
        "ar": "هَلْ هٰذَا سَيَّارَةُ الْإِسْعَافِ؟ — نَعَمْ، هٰذَا سَيَّارَةُ الْإِسْعَافِ."
      },
      {
        "id": 69,
        "uz": "U (qiz) retsept / tekshiruvmi? — Yo'q, u (tez yordam / bemor karavoti).",
        "ar": "هَلْ هِيَ فَحْصٌ؟ — لَا، هِيَ سَرِيرُ الْمَرِيضِ."
      },
      {
        "id": 70,
        "uz": "رَحِيمٌ va أَمِينَةُ har kuni ko'chada.",
        "ar": "رَحِيمٌ وَأَمِينَةُ فِي الشَّارِعِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (retsept / tekshiruv — muzakkar) va u shifoxonada.",
        "ar": "هٰذَا وَصْفَةٌ طِبِّيَّةٌ وَهُوَ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 72,
        "uz": "Bu (retsept / tekshiruv — muannas) va u shifoxonada.",
        "ar": "هٰذِهِ فَحْصٌ وَهِيَ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 73,
        "uz": "لَبِيبٌ (retsept / tekshiruv) va u juda yaxshi.",
        "ar": "لَبِيبٌ وَصْفَةٌ طِبِّيَّةٌ وَهُوَ دَقِيقٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "فَهِيمَةُ (retsept / tekshiruv — muannas) va u shifoxonada.",
        "ar": "فَهِيمَةُ فَحْصٌ دَقِيقَةٌ فِي الْمُسْتَشْفَى."
      },
      {
        "id": 75,
        "uz": "Men (retsept / tekshiruv — muzakkar), sen esa (salomatlik / ofiyat — muannas).",
        "ar": "أَنَا وَصْفَةٌ طِبِّيَّةٌ، وَأَنْتِ عَافِيَةٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) shifoxonada, u (qiz) ham shifoxonada.",
        "ar": "هُوَ فِي الْمُسْتَشْفَى، وَهِيَ فِي الْمُسْتَشْفَى أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Kerakki — uyda dam olishingiz.",
        "ar": "يَجِبُ أَنْ تَسْتَرِيحَ فِي الْبَيْتِ."
      },
      {
        "id": 78,
        "uz": "Bu retsept / tekshiruv (muzakkar)mi? — Ha, bu retsept / tekshiruv.",
        "ar": "هَلْ هٰذَا وَصْفَةٌ طِبِّيَّةٌ؟ — نَعَمْ، هٰذَا وَصْفَةٌ طِبِّيَّةٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) salomatlik / ofiyatmi? — Yo'q, u (retsept / tekshiruv).",
        "ar": "هَلْ هِيَ عَافِيَةٌ؟ — لَا، هِيَ فَحْصٌ."
      },
      {
        "id": 80,
        "uz": "لَبِيبٌ va فَهِيمَةُ har kuni shifoxonada.",
        "ar": "لَبِيبٌ وَفَهِيمَةُ فِي الْمُسْتَشْفَى كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (salomatlik / ofiyat — muzakkar) va u tanada.",
        "ar": "هٰذَا صِحَّةٌ وَهُوَ فِي الْجِسْمِ."
      },
      {
        "id": 82,
        "uz": "Bu (salomatlik / ofiyat — muannas) va u tanada.",
        "ar": "هٰذِهِ عَافِيَةٌ وَهِيَ فِي الْجِسْمِ."
      },
      {
        "id": 83,
        "uz": "فَهِيمٌ (salomatlik / ofiyat) va u juda yaxshi.",
        "ar": "فَهِيمٌ صِحَّةٌ وَهُوَ جَيِّدٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "نَبِيهَةُ (salomatlik / ofiyat — muannas) va u tanada.",
        "ar": "نَبِيهَةُ عَافِيَةٌ جَيِّدَةٌ فِي الْجِسْمِ."
      },
      {
        "id": 85,
        "uz": "Men (salomatlik / ofiyat — muzakkar), sen esa (dam olish / uyqu — muannas).",
        "ar": "أَنَا صِحَّةٌ، وَأَنْتِ نَوْمٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) tanada, u (qiz) ham tanada.",
        "ar": "هُوَ فِي الْجِسْمِ، وَهِيَ فِي الْجِسْمِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Shifokor tekshiradi — bemorni aniqlik bilan.",
        "ar": "الطَّبِيبُ يَفْحَصُ الْمَرِيضَ بِدِقَّةٍ."
      },
      {
        "id": 88,
        "uz": "Bu salomatlik / ofiyat (muzakkar)mi? — Ha, bu salomatlik / ofiyat.",
        "ar": "هَلْ هٰذَا صِحَّةٌ؟ — نَعَمْ، هٰذَا صِحَّةٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) dam olish / uyqumi? — Yo'q, u (salomatlik / ofiyat).",
        "ar": "هَلْ هِيَ نَوْمٌ؟ — لَا، هِيَ عَافِيَةٌ."
      },
      {
        "id": 90,
        "uz": "فَهِيمٌ va نَبِيهَةُ har kuni tanada.",
        "ar": "فَهِيمٌ وَنَبِيهَةُ فِي الْجِسْمِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (dam olish / uyqu — muzakkar) va u uyda.",
        "ar": "هٰذَا رَاحَةٌ وَهُوَ فِي الْبَيْتِ."
      },
      {
        "id": 92,
        "uz": "Bu (dam olish / uyqu — muannas) va u uyda.",
        "ar": "هٰذِهِ نَوْمٌ وَهِيَ فِي الْبَيْتِ."
      },
      {
        "id": 93,
        "uz": "نَبِيهٌ (dam olish / uyqu) va u juda yaxshi.",
        "ar": "نَبِيهٌ رَاحَةٌ وَهُوَ كَافٍ جِدًّا."
      },
      {
        "id": 94,
        "uz": "سَعَادَةُ (dam olish / uyqu — muannas) va u uyda.",
        "ar": "سَعَادَةُ نَوْمٌ كَافِيَةٌ فِي الْبَيْتِ."
      },
      {
        "id": 95,
        "uz": "Men (dam olish / uyqu — muzakkar), sen esa (bemor — muannas).",
        "ar": "أَنَا رَاحَةٌ، وَأَنْتِ مَرِيضَةٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) uyda, u (qiz) ham uyda.",
        "ar": "هُوَ فِي الْبَيْتِ، وَهِيَ فِي الْبَيْتِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Allohga hamd bo'lsin — sog'-salomatlik uchun.",
        "ar": "الْحَمْدُ لِلَّهِ عَلَى السَّلَامَةِ."
      },
      {
        "id": 98,
        "uz": "Bu dam olish / uyqu (muzakkar)mi? — Ha, bu dam olish / uyqu.",
        "ar": "هَلْ هٰذَا رَاحَةٌ؟ — نَعَمْ، هٰذَا رَاحَةٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) bemormi? — Yo'q, u (dam olish / uyqu).",
        "ar": "هَلْ هِيَ مَرِيضَةٌ؟ — لَا، هِيَ نَوْمٌ."
      },
      {
        "id": 100,
        "uz": "نَبِيهٌ va سَعَادَةُ har kuni uyda.",
        "ar": "نَبِيهٌ وَسَعَادَةُ فِي الْبَيْتِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_10": {
    "title": "10-vahda: السَّفَرُ وَالْمُوَاصَلَاتُ (Sayohat va transport)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ طَائِرَةٌ ______ .",
        "options": [
          "سَرِيعٌ",
          "سَرِيعَةٌ",
          "سَيَّارَةٌ",
          "دَرَّاجَةٌ"
        ],
        "correct": 0,
        "rule": "«طَائِرَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سَرِيعٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ حَافِلَةٌ ______ .",
        "options": [
          "سَرِيعٌ",
          "سَرِيعَةٌ",
          "قِطَارٌ",
          "سَفِينَةٌ"
        ],
        "correct": 1,
        "rule": "«حَافِلَةٌ» muannas birlik bo'lgani uchun mos shakl «سَرِيعَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«طَائِرَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "poyezd / mashina",
          "kema / velosiped",
          "samolyot / avtobus",
          "pasport / chipta"
        ],
        "correct": 2,
        "rule": "«طَائِرَةٌ» so'zining lug'aviy ma'nosi — «samolyot / avtobus»."
      },
      {
        "id": 4,
        "q": "______ حَافِلَةٌ سَرِيعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«حَافِلَةٌ سَرِيعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ طَائِرَةٌ سَرِيعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«طَائِرَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ حَافِلَةٌ سَرِيعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«حَافِلَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ رَحَّالٌ، وَهٰذَا ______ سَرِيعٌ.",
        "options": [
          "حَافِلَةٌ",
          "قِطَارٌ",
          "طَائِرَةٌ",
          "سَرِيعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سَرِيعٌ» muzakkar birlik bo'lgani uchun «طَائِرَةٌ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "رَحَّالٌ وَرِحَابُ فِي ______ .",
        "options": [
          "سَرِيعٌ",
          "سَرِيعَةٌ",
          "قِطَارٌ",
          "الْمَطَارِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَطَارِ» (aeroport) keladi."
      },
      {
        "id": 9,
        "q": "«أُسَافِرُ إِلَى مَكَّةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "بِالطَّائِرَةِ",
          "السَّفَرِ وَالتَّذْكِرَةُ؟",
          "إِلَى الْجَامِعَةِ",
          "مِنَ السَّيَّارَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُسَافِرُ إِلَى مَكَّةَ — بِالطَّائِرَةِ» (Makkaga safar qilaman — samolyotda)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "طَائِرَةٌ سَرِيعَةٌ",
          "حَافِلَةٌ سَرِيعَةٌ",
          "حَافِلَةٌ سَرِيعٌ",
          "هِيَ طَائِرَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «حَافِلَةٌ» bilan muannas shakl «سَرِيعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ قِطَارٌ ______ .",
        "options": [
          "مُرِيحٌ",
          "مُرِيحَةٌ",
          "دَرَّاجَةٌ",
          "تَذْكِرَةٌ"
        ],
        "correct": 0,
        "rule": "«قِطَارٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُرِيحٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ سَيَّارَةٌ ______ .",
        "options": [
          "مُرِيحٌ",
          "مُرِيحَةٌ",
          "سَفِينَةٌ",
          "جَوَازُ السَّفَرِ"
        ],
        "correct": 1,
        "rule": "«سَيَّارَةٌ» muannas birlik bo'lgani uchun mos shakl «مُرِيحَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«قِطَارٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "kema / velosiped",
          "pasport / chipta",
          "poyezd / mashina",
          "chamadon / xarita"
        ],
        "correct": 2,
        "rule": "«قِطَارٌ» so'zining lug'aviy ma'nosi — «poyezd / mashina»."
      },
      {
        "id": 14,
        "q": "______ سَيَّارَةٌ مُرِيحَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«سَيَّارَةٌ مُرِيحَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ قِطَارٌ مُرِيحٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«قِطَارٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ سَيَّارَةٌ مُرِيحَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«سَيَّارَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ طَارِقٌ، وَهٰذَا ______ مُرِيحٌ.",
        "options": [
          "سَيَّارَةٌ",
          "سَفِينَةٌ",
          "قِطَارٌ",
          "مُرِيحَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُرِيحٌ» muzakkar birlik bo'lgani uchun «قِطَارٌ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "طَارِقٌ وَسَفَرُ فِي ______ .",
        "options": [
          "مُرِيحٌ",
          "مُرِيحَةٌ",
          "سَفِينَةٌ",
          "الْمَحَطَّةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَحَطَّةِ» (vokzal) keladi."
      },
      {
        "id": 19,
        "q": "«أَيْنَ جَوَازُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "السَّفَرِ وَالتَّذْكِرَةُ؟",
          "إِلَى الْجَامِعَةِ",
          "مِنَ السَّيَّارَةِ",
          "فِي السَّاعَةِ الْعَاشِرَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَيْنَ جَوَازُ — السَّفَرِ وَالتَّذْكِرَةُ؟» (Qayerda — pasport va chipta?)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "قِطَارٌ مُرِيحَةٌ",
          "سَيَّارَةٌ مُرِيحَةٌ",
          "سَيَّارَةٌ مُرِيحٌ",
          "هِيَ قِطَارٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «سَيَّارَةٌ» bilan muannas shakl «مُرِيحَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ سَفِينَةٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "تَذْكِرَةٌ",
          "خَرِيطَةٌ"
        ],
        "correct": 0,
        "rule": "«سَفِينَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَبِيرٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ دَرَّاجَةٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "جَوَازُ السَّفَرِ",
          "حَقِيبَةُ السَّفَرِ"
        ],
        "correct": 1,
        "rule": "«دَرَّاجَةٌ» muannas birlik bo'lgani uchun mos shakl «كَبِيرَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«سَفِينَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "pasport / chipta",
          "chamadon / xarita",
          "kema / velosiped",
          "aeroport / bekat"
        ],
        "correct": 2,
        "rule": "«سَفِينَةٌ» so'zining lug'aviy ma'nosi — «kema / velosiped»."
      },
      {
        "id": 24,
        "q": "______ دَرَّاجَةٌ كَبِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«دَرَّاجَةٌ كَبِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ سَفِينَةٌ كَبِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَفِينَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ دَرَّاجَةٌ كَبِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«دَرَّاجَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ سَفَرٌ، وَهٰذَا ______ كَبِيرٌ.",
        "options": [
          "دَرَّاجَةٌ",
          "جَوَازُ السَّفَرِ",
          "سَفِينَةٌ",
          "كَبِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَبِيرٌ» muzakkar birlik bo'lgani uchun «سَفِينَةٌ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "سَفَرٌ وَمَهَا فِي ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "جَوَازُ السَّفَرِ",
          "الْبَحْرِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْبَحْرِ» (dengiz) keladi."
      },
      {
        "id": 29,
        "q": "«أَرْكَبُ الْحَافِلَةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "إِلَى الْجَامِعَةِ",
          "مِنَ السَّيَّارَةِ",
          "فِي السَّاعَةِ الْعَاشِرَةِ",
          "فِي الْفُنْدُقِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَرْكَبُ الْحَافِلَةَ — إِلَى الْجَامِعَةِ» (Avtobusga minaman — universitetga)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَفِينَةٌ كَبِيرَةٌ",
          "دَرَّاجَةٌ كَبِيرَةٌ",
          "دَرَّاجَةٌ كَبِيرٌ",
          "هِيَ سَفِينَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «دَرَّاجَةٌ» bilan muannas shakl «كَبِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ جَوَازُ السَّفَرِ ______ .",
        "options": [
          "جَاهِزٌ",
          "جَاهِزَةٌ",
          "خَرِيطَةٌ",
          "مَحَطَّةٌ"
        ],
        "correct": 0,
        "rule": "«جَوَازُ السَّفَرِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَاهِزٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ تَذْكِرَةٌ ______ .",
        "options": [
          "جَاهِزٌ",
          "جَاهِزَةٌ",
          "حَقِيبَةُ السَّفَرِ",
          "مَطَارٌ"
        ],
        "correct": 1,
        "rule": "«تَذْكِرَةٌ» muannas birlik bo'lgani uchun mos shakl «جَاهِزَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«جَوَازُ السَّفَرِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "chamadon / xarita",
          "aeroport / bekat",
          "pasport / chipta",
          "sayohatchi (erkak / ayol)"
        ],
        "correct": 2,
        "rule": "«جَوَازُ السَّفَرِ» so'zining lug'aviy ma'nosi — «pasport / chipta»."
      },
      {
        "id": 34,
        "q": "______ تَذْكِرَةٌ جَاهِزَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«تَذْكِرَةٌ جَاهِزَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ جَوَازُ السَّفَرِ جَاهِزٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«جَوَازُ السَّفَرِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ تَذْكِرَةٌ جَاهِزَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«تَذْكِرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ مَاجِدٌ، وَهٰذَا ______ جَاهِزٌ.",
        "options": [
          "تَذْكِرَةٌ",
          "حَقِيبَةُ السَّفَرِ",
          "جَوَازُ السَّفَرِ",
          "جَاهِزَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَاهِزٌ» muzakkar birlik bo'lgani uchun «جَوَازُ السَّفَرِ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "مَاجِدٌ وَرُبَى فِي ______ .",
        "options": [
          "جَاهِزٌ",
          "جَاهِزَةٌ",
          "حَقِيبَةُ السَّفَرِ",
          "الْمُسَافِرِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمُسَافِرِ» (sayohatchi) keladi."
      },
      {
        "id": 39,
        "q": "«الْقِطَارُ أَسْرَعُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مِنَ السَّيَّارَةِ",
          "فِي السَّاعَةِ الْعَاشِرَةِ",
          "فِي الْفُنْدُقِ",
          "وَعَوْدَةٌ حَمِيدَةٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْقِطَارُ أَسْرَعُ — مِنَ السَّيَّارَةِ» (Poyezd tezroq — mashinadan)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "جَوَازُ السَّفَرِ جَاهِزَةٌ",
          "تَذْكِرَةٌ جَاهِزَةٌ",
          "تَذْكِرَةٌ جَاهِزٌ",
          "هِيَ جَوَازُ السَّفَرِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «تَذْكِرَةٌ» bilan muannas shakl «جَاهِزَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ حَقِيبَةُ السَّفَرِ ______ .",
        "options": [
          "ثَقِيلٌ",
          "ثَقِيلَةٌ",
          "مَحَطَّةٌ",
          "مُسَافِرَةٌ"
        ],
        "correct": 0,
        "rule": "«حَقِيبَةُ السَّفَرِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «ثَقِيلٌ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ خَرِيطَةٌ ______ .",
        "options": [
          "ثَقِيلٌ",
          "ثَقِيلَةٌ",
          "مَطَارٌ",
          "مُسَافِرٌ"
        ],
        "correct": 1,
        "rule": "«خَرِيطَةٌ» muannas birlik bo'lgani uchun mos shakl «ثَقِيلَةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«حَقِيبَةُ السَّفَرِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "aeroport / bekat",
          "sayohatchi (erkak / ayol)",
          "chamadon / xarita",
          "viza / safar"
        ],
        "correct": 2,
        "rule": "«حَقِيبَةُ السَّفَرِ» so'zining lug'aviy ma'nosi — «chamadon / xarita»."
      },
      {
        "id": 44,
        "q": "______ خَرِيطَةٌ ثَقِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«خَرِيطَةٌ ثَقِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ حَقِيبَةُ السَّفَرِ ثَقِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«حَقِيبَةُ السَّفَرِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ خَرِيطَةٌ ثَقِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«خَرِيطَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ بَاسِلٌ، وَهٰذَا ______ ثَقِيلٌ.",
        "options": [
          "خَرِيطَةٌ",
          "مَطَارٌ",
          "حَقِيبَةُ السَّفَرِ",
          "ثَقِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «ثَقِيلٌ» muzakkar birlik bo'lgani uchun «حَقِيبَةُ السَّفَرِ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "بَاسِلٌ وَشَامُ فِي ______ .",
        "options": [
          "ثَقِيلٌ",
          "ثَقِيلَةٌ",
          "مَطَارٌ",
          "الْفُنْدُقِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْفُنْدُقِ» (mehmonxona) keladi."
      },
      {
        "id": 49,
        "q": "«تُقْلِعُ الطَّائِرَةُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي السَّاعَةِ الْعَاشِرَةِ",
          "فِي الْفُنْدُقِ",
          "وَعَوْدَةٌ حَمِيدَةٌ",
          "التَّارِيخِيَّةَ وَالْمَتَاحِفَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «تُقْلِعُ الطَّائِرَةُ — فِي السَّاعَةِ الْعَاشِرَةِ» (Samolyot uchadi — soat o'nda)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "حَقِيبَةُ السَّفَرِ ثَقِيلَةٌ",
          "خَرِيطَةٌ ثَقِيلَةٌ",
          "خَرِيطَةٌ ثَقِيلٌ",
          "هِيَ حَقِيبَةُ السَّفَرِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «خَرِيطَةٌ» bilan muannas shakl «ثَقِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ مَطَارٌ ______ .",
        "options": [
          "بَعِيدٌ",
          "بَعِيدَةٌ",
          "مُسَافِرَةٌ",
          "رِحْلَةٌ"
        ],
        "correct": 0,
        "rule": "«مَطَارٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «بَعِيدٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ مَحَطَّةٌ ______ .",
        "options": [
          "بَعِيدٌ",
          "بَعِيدَةٌ",
          "مُسَافِرٌ",
          "تَأْشِيرَةٌ"
        ],
        "correct": 1,
        "rule": "«مَحَطَّةٌ» muannas birlik bo'lgani uchun mos shakl «بَعِيدَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«مَطَارٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "sayohatchi (erkak / ayol)",
          "viza / safar",
          "aeroport / bekat",
          "ko'cha / ko'prik"
        ],
        "correct": 2,
        "rule": "«مَطَارٌ» so'zining lug'aviy ma'nosi — «aeroport / bekat»."
      },
      {
        "id": 54,
        "q": "______ مَحَطَّةٌ بَعِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مَحَطَّةٌ بَعِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ مَطَارٌ بَعِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مَطَارٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ مَحَطَّةٌ بَعِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مَحَطَّةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ غَسَّانُ، وَهٰذَا ______ بَعِيدٌ.",
        "options": [
          "مَحَطَّةٌ",
          "مُسَافِرٌ",
          "مَطَارٌ",
          "بَعِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «بَعِيدٌ» muzakkar birlik bo'lgani uchun «مَطَارٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "غَسَّانُ وَمَكَّةُ فِي ______ .",
        "options": [
          "بَعِيدٌ",
          "بَعِيدَةٌ",
          "مُسَافِرٌ",
          "الْمَدِينَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدِينَةِ» (shahar) keladi."
      },
      {
        "id": 59,
        "q": "«أَحْجِزُ غُرْفَةً» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الْفُنْدُقِ",
          "وَعَوْدَةٌ حَمِيدَةٌ",
          "التَّارِيخِيَّةَ وَالْمَتَاحِفَ",
          "الْمَطَارِ قَبْلَ سَاعَتَيْنِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَحْجِزُ غُرْفَةً — فِي الْفُنْدُقِ» (Xona band qilaman — mehmonxonada)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مَطَارٌ بَعِيدَةٌ",
          "مَحَطَّةٌ بَعِيدَةٌ",
          "مَحَطَّةٌ بَعِيدٌ",
          "هِيَ مَطَارٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مَحَطَّةٌ» bilan muannas shakl «بَعِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ مُسَافِرٌ ______ .",
        "options": [
          "سَعِيدٌ",
          "سَعِيدَةٌ",
          "رِحْلَةٌ",
          "جِسْرٌ"
        ],
        "correct": 0,
        "rule": "«مُسَافِرٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «سَعِيدٌ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ مُسَافِرَةٌ ______ .",
        "options": [
          "سَعِيدٌ",
          "سَعِيدَةٌ",
          "تَأْشِيرَةٌ",
          "شَارِعٌ"
        ],
        "correct": 1,
        "rule": "«مُسَافِرَةٌ» muannas birlik bo'lgani uchun mos shakl «سَعِيدَةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«مُسَافِرٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "viza / safar",
          "ko'cha / ko'prik",
          "sayohatchi (erkak / ayol)",
          "taksi / metro"
        ],
        "correct": 2,
        "rule": "«مُسَافِرٌ» so'zining lug'aviy ma'nosi — «sayohatchi (erkak / ayol)»."
      },
      {
        "id": 64,
        "q": "______ مُسَافِرَةٌ سَعِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُسَافِرَةٌ سَعِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ مُسَافِرٌ سَعِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُسَافِرٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ مُسَافِرَةٌ سَعِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُسَافِرَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ هَيْثَمٌ، وَهٰذَا ______ سَعِيدٌ.",
        "options": [
          "مُسَافِرَةٌ",
          "تَأْشِيرَةٌ",
          "مُسَافِرٌ",
          "سَعِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «سَعِيدٌ» muzakkar birlik bo'lgani uchun «مُسَافِرٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "هَيْثَمٌ وَمَدِينَةُ فِي ______ .",
        "options": [
          "سَعِيدٌ",
          "سَعِيدَةٌ",
          "تَأْشِيرَةٌ",
          "الطَّائِرَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الطَّائِرَةِ» (samolyot) keladi."
      },
      {
        "id": 69,
        "q": "«رِحْلَةٌ سَعِيدَةٌ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَعَوْدَةٌ حَمِيدَةٌ",
          "التَّارِيخِيَّةَ وَالْمَتَاحِفَ",
          "الْمَطَارِ قَبْلَ سَاعَتَيْنِ",
          "فَوَائِدُ كَثِيرَةٌ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «رِحْلَةٌ سَعِيدَةٌ — وَعَوْدَةٌ حَمِيدَةٌ» (Xayrli safar — va sog'-omon qaytish)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُسَافِرٌ سَعِيدَةٌ",
          "مُسَافِرَةٌ سَعِيدَةٌ",
          "مُسَافِرَةٌ سَعِيدٌ",
          "هِيَ مُسَافِرٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُسَافِرَةٌ» bilan muannas shakl «سَعِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ تَأْشِيرَةٌ ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "جِسْرٌ",
          "مِتْرُو"
        ],
        "correct": 0,
        "rule": "«تَأْشِيرَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُمْتِعٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ رِحْلَةٌ ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "شَارِعٌ",
          "سَيَّارَةُ الْأُجْرَةِ"
        ],
        "correct": 1,
        "rule": "«رِحْلَةٌ» muannas birlik bo'lgani uchun mos shakl «مُمْتِعَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«تَأْشِيرَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ko'cha / ko'prik",
          "taksi / metro",
          "viza / safar",
          "samolyot / avtobus"
        ],
        "correct": 2,
        "rule": "«تَأْشِيرَةٌ» so'zining lug'aviy ma'nosi — «viza / safar»."
      },
      {
        "id": 74,
        "q": "______ رِحْلَةٌ مُمْتِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«رِحْلَةٌ مُمْتِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ تَأْشِيرَةٌ مُمْتِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«تَأْشِيرَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ رِحْلَةٌ مُمْتِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«رِحْلَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ مُعْتَزٌّ، وَهٰذَا ______ مُمْتِعٌ.",
        "options": [
          "رِحْلَةٌ",
          "شَارِعٌ",
          "تَأْشِيرَةٌ",
          "مُمْتِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُمْتِعٌ» muzakkar birlik bo'lgani uchun «تَأْشِيرَةٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "مُعْتَزٌّ وَسُهَيْلَةُ فِي ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "شَارِعٌ",
          "السَّفَرِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «السَّفَرِ» (safar) keladi."
      },
      {
        "id": 79,
        "q": "«أَزُورُ الْأَمَاكِنَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "التَّارِيخِيَّةَ وَالْمَتَاحِفَ",
          "الْمَطَارِ قَبْلَ سَاعَتَيْنِ",
          "فَوَائِدُ كَثِيرَةٌ",
          "بِالطَّائِرَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَزُورُ الْأَمَاكِنَ — التَّارِيخِيَّةَ وَالْمَتَاحِفَ» (Ziyorat qilaman — tarixiy joylar va muzeylarni)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "تَأْشِيرَةٌ مُمْتِعَةٌ",
          "رِحْلَةٌ مُمْتِعَةٌ",
          "رِحْلَةٌ مُمْتِعٌ",
          "هِيَ تَأْشِيرَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «رِحْلَةٌ» bilan muannas shakl «مُمْتِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ شَارِعٌ ______ .",
        "options": [
          "طَوِيلٌ",
          "طَوِيلَةٌ",
          "مِتْرُو",
          "حَافِلَةٌ"
        ],
        "correct": 0,
        "rule": "«شَارِعٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «طَوِيلٌ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ جِسْرٌ ______ .",
        "options": [
          "طَوِيلٌ",
          "طَوِيلَةٌ",
          "سَيَّارَةُ الْأُجْرَةِ",
          "طَائِرَةٌ"
        ],
        "correct": 1,
        "rule": "«جِسْرٌ» muannas birlik bo'lgani uchun mos shakl «طَوِيلَةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«شَارِعٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "taksi / metro",
          "samolyot / avtobus",
          "ko'cha / ko'prik",
          "poyezd / mashina"
        ],
        "correct": 2,
        "rule": "«شَارِعٌ» so'zining lug'aviy ma'nosi — «ko'cha / ko'prik»."
      },
      {
        "id": 84,
        "q": "______ جِسْرٌ طَوِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«جِسْرٌ طَوِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ شَارِعٌ طَوِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«شَارِعٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ جِسْرٌ طَوِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«جِسْرٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ فَارِسٌ، وَهٰذَا ______ طَوِيلٌ.",
        "options": [
          "جِسْرٌ",
          "سَيَّارَةُ الْأُجْرَةِ",
          "شَارِعٌ",
          "طَوِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «طَوِيلٌ» muzakkar birlik bo'lgani uchun «شَارِعٌ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "فَارِسٌ وَنُورَانُ فِي ______ .",
        "options": [
          "طَوِيلٌ",
          "طَوِيلَةٌ",
          "سَيَّارَةُ الْأُجْرَةِ",
          "الْمَدِينَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدِينَةِ» (shahar) keladi."
      },
      {
        "id": 89,
        "q": "«نَصِلُ إِلَى» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْمَطَارِ قَبْلَ سَاعَتَيْنِ",
          "فَوَائِدُ كَثِيرَةٌ",
          "بِالطَّائِرَةِ",
          "السَّفَرِ وَالتَّذْكِرَةُ؟"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «نَصِلُ إِلَى — الْمَطَارِ قَبْلَ سَاعَتَيْنِ» (Yetib boramiz — aeroportga ikki soat oldin)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "شَارِعٌ طَوِيلَةٌ",
          "جِسْرٌ طَوِيلَةٌ",
          "جِسْرٌ طَوِيلٌ",
          "هِيَ شَارِعٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «جِسْرٌ» bilan muannas shakl «طَوِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ سَيَّارَةُ الْأُجْرَةِ ______ .",
        "options": [
          "قَرِيبٌ",
          "قَرِيبَةٌ",
          "حَافِلَةٌ",
          "سَيَّارَةٌ"
        ],
        "correct": 0,
        "rule": "«سَيَّارَةُ الْأُجْرَةِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «قَرِيبٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ مِتْرُو ______ .",
        "options": [
          "قَرِيبٌ",
          "قَرِيبَةٌ",
          "طَائِرَةٌ",
          "قِطَارٌ"
        ],
        "correct": 1,
        "rule": "«مِتْرُو» muannas birlik bo'lgani uchun mos shakl «قَرِيبَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«سَيَّارَةُ الْأُجْرَةِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "samolyot / avtobus",
          "poyezd / mashina",
          "taksi / metro",
          "kema / velosiped"
        ],
        "correct": 2,
        "rule": "«سَيَّارَةُ الْأُجْرَةِ» so'zining lug'aviy ma'nosi — «taksi / metro»."
      },
      {
        "id": 94,
        "q": "______ مِتْرُو قَرِيبَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مِتْرُو قَرِيبَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ سَيَّارَةُ الْأُجْرَةِ قَرِيبٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«سَيَّارَةُ الْأُجْرَةِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ مِتْرُو قَرِيبَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مِتْرُو» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ أُسَامَةُ، وَهٰذَا ______ قَرِيبٌ.",
        "options": [
          "مِتْرُو",
          "طَائِرَةٌ",
          "سَيَّارَةُ الْأُجْرَةِ",
          "قَرِيبَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «قَرِيبٌ» muzakkar birlik bo'lgani uchun «سَيَّارَةُ الْأُجْرَةِ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "أُسَامَةُ وَجَنَّةُ فِي ______ .",
        "options": [
          "قَرِيبٌ",
          "قَرِيبَةٌ",
          "طَائِرَةٌ",
          "الْمَدِينَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَدِينَةِ» (shahar) keladi."
      },
      {
        "id": 99,
        "q": "«السَّفَرُ فِيهِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فَوَائِدُ كَثِيرَةٌ",
          "بِالطَّائِرَةِ",
          "السَّفَرِ وَالتَّذْكِرَةُ؟",
          "إِلَى الْجَامِعَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «السَّفَرُ فِيهِ — فَوَائِدُ كَثِيرَةٌ» (Safarda bor — ko'p foydalar)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "سَيَّارَةُ الْأُجْرَةِ قَرِيبَةٌ",
          "مِتْرُو قَرِيبَةٌ",
          "مِتْرُو قَرِيبٌ",
          "هِيَ سَيَّارَةُ الْأُجْرَةِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مِتْرُو» bilan muannas shakl «قَرِيبَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (samolyot / avtobus — muzakkar) va u aeroportda.",
        "ar": "هٰذَا طَائِرَةٌ وَهُوَ فِي الْمَطَارِ."
      },
      {
        "id": 2,
        "uz": "Bu (samolyot / avtobus — muannas) va u aeroportda.",
        "ar": "هٰذِهِ حَافِلَةٌ وَهِيَ فِي الْمَطَارِ."
      },
      {
        "id": 3,
        "uz": "رَحَّالٌ (samolyot / avtobus) va u juda yaxshi.",
        "ar": "رَحَّالٌ طَائِرَةٌ وَهُوَ سَرِيعٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "رِحَابُ (samolyot / avtobus — muannas) va u aeroportda.",
        "ar": "رِحَابُ حَافِلَةٌ سَرِيعَةٌ فِي الْمَطَارِ."
      },
      {
        "id": 5,
        "uz": "Men (samolyot / avtobus — muzakkar), sen esa (poyezd / mashina — muannas).",
        "ar": "أَنَا طَائِرَةٌ، وَأَنْتِ سَيَّارَةٌ."
      },
      {
        "id": 6,
        "uz": "U (yigit) aeroportda, u (qiz) ham aeroportda.",
        "ar": "هُوَ فِي الْمَطَارِ، وَهِيَ فِي الْمَطَارِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Makkaga safar qilaman — samolyotda.",
        "ar": "أُسَافِرُ إِلَى مَكَّةَ بِالطَّائِرَةِ."
      },
      {
        "id": 8,
        "uz": "Bu samolyot / avtobus (muzakkar)mi? — Ha, bu samolyot / avtobus.",
        "ar": "هَلْ هٰذَا طَائِرَةٌ؟ — نَعَمْ، هٰذَا طَائِرَةٌ."
      },
      {
        "id": 9,
        "uz": "U (qiz) poyezd / mashinami? — Yo'q, u (samolyot / avtobus).",
        "ar": "هَلْ هِيَ سَيَّارَةٌ؟ — لَا، هِيَ حَافِلَةٌ."
      },
      {
        "id": 10,
        "uz": "رَحَّالٌ va رِحَابُ har kuni aeroportda.",
        "ar": "رَحَّالٌ وَرِحَابُ فِي الْمَطَارِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (poyezd / mashina — muzakkar) va u vokzalda.",
        "ar": "هٰذَا قِطَارٌ وَهُوَ فِي الْمَحَطَّةِ."
      },
      {
        "id": 12,
        "uz": "Bu (poyezd / mashina — muannas) va u vokzalda.",
        "ar": "هٰذِهِ سَيَّارَةٌ وَهِيَ فِي الْمَحَطَّةِ."
      },
      {
        "id": 13,
        "uz": "طَارِقٌ (poyezd / mashina) va u juda yaxshi.",
        "ar": "طَارِقٌ قِطَارٌ وَهُوَ مُرِيحٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "سَفَرُ (poyezd / mashina — muannas) va u vokzalda.",
        "ar": "سَفَرُ سَيَّارَةٌ مُرِيحَةٌ فِي الْمَحَطَّةِ."
      },
      {
        "id": 15,
        "uz": "Men (poyezd / mashina — muzakkar), sen esa (kema / velosiped — muannas).",
        "ar": "أَنَا قِطَارٌ، وَأَنْتِ دَرَّاجَةٌ."
      },
      {
        "id": 16,
        "uz": "U (yigit) vokzalda, u (qiz) ham vokzalda.",
        "ar": "هُوَ فِي الْمَحَطَّةِ، وَهِيَ فِي الْمَحَطَّةِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Qayerda — pasport va chipta?.",
        "ar": "أَيْنَ جَوَازُ السَّفَرِ وَالتَّذْكِرَةُ؟."
      },
      {
        "id": 18,
        "uz": "Bu poyezd / mashina (muzakkar)mi? — Ha, bu poyezd / mashina.",
        "ar": "هَلْ هٰذَا قِطَارٌ؟ — نَعَمْ، هٰذَا قِطَارٌ."
      },
      {
        "id": 19,
        "uz": "U (qiz) kema / velosipedmi? — Yo'q, u (poyezd / mashina).",
        "ar": "هَلْ هِيَ دَرَّاجَةٌ؟ — لَا، هِيَ سَيَّارَةٌ."
      },
      {
        "id": 20,
        "uz": "طَارِقٌ va سَفَرُ har kuni vokzalda.",
        "ar": "طَارِقٌ وَسَفَرُ فِي الْمَحَطَّةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (kema / velosiped — muzakkar) va u dengizda.",
        "ar": "هٰذَا سَفِينَةٌ وَهُوَ فِي الْبَحْرِ."
      },
      {
        "id": 22,
        "uz": "Bu (kema / velosiped — muannas) va u dengizda.",
        "ar": "هٰذِهِ دَرَّاجَةٌ وَهِيَ فِي الْبَحْرِ."
      },
      {
        "id": 23,
        "uz": "سَفَرٌ (kema / velosiped) va u juda yaxshi.",
        "ar": "سَفَرٌ سَفِينَةٌ وَهُوَ كَبِيرٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "مَهَا (kema / velosiped — muannas) va u dengizda.",
        "ar": "مَهَا دَرَّاجَةٌ كَبِيرَةٌ فِي الْبَحْرِ."
      },
      {
        "id": 25,
        "uz": "Men (kema / velosiped — muzakkar), sen esa (pasport / chipta — muannas).",
        "ar": "أَنَا سَفِينَةٌ، وَأَنْتِ تَذْكِرَةٌ."
      },
      {
        "id": 26,
        "uz": "U (yigit) dengizda, u (qiz) ham dengizda.",
        "ar": "هُوَ فِي الْبَحْرِ، وَهِيَ فِي الْبَحْرِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Avtobusga minaman — universitetga.",
        "ar": "أَرْكَبُ الْحَافِلَةَ إِلَى الْجَامِعَةِ."
      },
      {
        "id": 28,
        "uz": "Bu kema / velosiped (muzakkar)mi? — Ha, bu kema / velosiped.",
        "ar": "هَلْ هٰذَا سَفِينَةٌ؟ — نَعَمْ، هٰذَا سَفِينَةٌ."
      },
      {
        "id": 29,
        "uz": "U (qiz) pasport / chiptami? — Yo'q, u (kema / velosiped).",
        "ar": "هَلْ هِيَ تَذْكِرَةٌ؟ — لَا، هِيَ دَرَّاجَةٌ."
      },
      {
        "id": 30,
        "uz": "سَفَرٌ va مَهَا har kuni dengizda.",
        "ar": "سَفَرٌ وَمَهَا فِي الْبَحْرِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (pasport / chipta — muzakkar) va u sayohatchida.",
        "ar": "هٰذَا جَوَازُ السَّفَرِ وَهُوَ فِي الْمُسَافِرِ."
      },
      {
        "id": 32,
        "uz": "Bu (pasport / chipta — muannas) va u sayohatchida.",
        "ar": "هٰذِهِ تَذْكِرَةٌ وَهِيَ فِي الْمُسَافِرِ."
      },
      {
        "id": 33,
        "uz": "مَاجِدٌ (pasport / chipta) va u juda yaxshi.",
        "ar": "مَاجِدٌ جَوَازُ السَّفَرِ وَهُوَ جَاهِزٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "رُبَى (pasport / chipta — muannas) va u sayohatchida.",
        "ar": "رُبَى تَذْكِرَةٌ جَاهِزَةٌ فِي الْمُسَافِرِ."
      },
      {
        "id": 35,
        "uz": "Men (pasport / chipta — muzakkar), sen esa (chamadon / xarita — muannas).",
        "ar": "أَنَا جَوَازُ السَّفَرِ، وَأَنْتِ خَرِيطَةٌ."
      },
      {
        "id": 36,
        "uz": "U (yigit) sayohatchida, u (qiz) ham sayohatchida.",
        "ar": "هُوَ فِي الْمُسَافِرِ، وَهِيَ فِي الْمُسَافِرِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Poyezd tezroq — mashinadan.",
        "ar": "الْقِطَارُ أَسْرَعُ مِنَ السَّيَّارَةِ."
      },
      {
        "id": 38,
        "uz": "Bu pasport / chipta (muzakkar)mi? — Ha, bu pasport / chipta.",
        "ar": "هَلْ هٰذَا جَوَازُ السَّفَرِ؟ — نَعَمْ، هٰذَا جَوَازُ السَّفَرِ."
      },
      {
        "id": 39,
        "uz": "U (qiz) chamadon / xaritami? — Yo'q, u (pasport / chipta).",
        "ar": "هَلْ هِيَ خَرِيطَةٌ؟ — لَا، هِيَ تَذْكِرَةٌ."
      },
      {
        "id": 40,
        "uz": "مَاجِدٌ va رُبَى har kuni sayohatchida.",
        "ar": "مَاجِدٌ وَرُبَى فِي الْمُسَافِرِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (chamadon / xarita — muzakkar) va u mehmonxonada.",
        "ar": "هٰذَا حَقِيبَةُ السَّفَرِ وَهُوَ فِي الْفُنْدُقِ."
      },
      {
        "id": 42,
        "uz": "Bu (chamadon / xarita — muannas) va u mehmonxonada.",
        "ar": "هٰذِهِ خَرِيطَةٌ وَهِيَ فِي الْفُنْدُقِ."
      },
      {
        "id": 43,
        "uz": "بَاسِلٌ (chamadon / xarita) va u juda yaxshi.",
        "ar": "بَاسِلٌ حَقِيبَةُ السَّفَرِ وَهُوَ ثَقِيلٌ جِدًّا."
      },
      {
        "id": 44,
        "uz": "شَامُ (chamadon / xarita — muannas) va u mehmonxonada.",
        "ar": "شَامُ خَرِيطَةٌ ثَقِيلَةٌ فِي الْفُنْدُقِ."
      },
      {
        "id": 45,
        "uz": "Men (chamadon / xarita — muzakkar), sen esa (aeroport / bekat — muannas).",
        "ar": "أَنَا حَقِيبَةُ السَّفَرِ، وَأَنْتِ مَحَطَّةٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) mehmonxonada, u (qiz) ham mehmonxonada.",
        "ar": "هُوَ فِي الْفُنْدُقِ، وَهِيَ فِي الْفُنْدُقِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Samolyot uchadi — soat o'nda.",
        "ar": "تُقْلِعُ الطَّائِرَةُ فِي السَّاعَةِ الْعَاشِرَةِ."
      },
      {
        "id": 48,
        "uz": "Bu chamadon / xarita (muzakkar)mi? — Ha, bu chamadon / xarita.",
        "ar": "هَلْ هٰذَا حَقِيبَةُ السَّفَرِ؟ — نَعَمْ، هٰذَا حَقِيبَةُ السَّفَرِ."
      },
      {
        "id": 49,
        "uz": "U (qiz) aeroport / bekatmi? — Yo'q, u (chamadon / xarita).",
        "ar": "هَلْ هِيَ مَحَطَّةٌ؟ — لَا، هِيَ خَرِيطَةٌ."
      },
      {
        "id": 50,
        "uz": "بَاسِلٌ va شَامُ har kuni mehmonxonada.",
        "ar": "بَاسِلٌ وَشَامُ فِي الْفُنْدُقِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (aeroport / bekat — muzakkar) va u shaharda.",
        "ar": "هٰذَا مَطَارٌ وَهُوَ فِي الْمَدِينَةِ."
      },
      {
        "id": 52,
        "uz": "Bu (aeroport / bekat — muannas) va u shaharda.",
        "ar": "هٰذِهِ مَحَطَّةٌ وَهِيَ فِي الْمَدِينَةِ."
      },
      {
        "id": 53,
        "uz": "غَسَّانُ (aeroport / bekat) va u juda yaxshi.",
        "ar": "غَسَّانُ مَطَارٌ وَهُوَ بَعِيدٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "مَكَّةُ (aeroport / bekat — muannas) va u shaharda.",
        "ar": "مَكَّةُ مَحَطَّةٌ بَعِيدَةٌ فِي الْمَدِينَةِ."
      },
      {
        "id": 55,
        "uz": "Men (aeroport / bekat — muzakkar), sen esa (sayohatchi (erkak / ayol) — muannas).",
        "ar": "أَنَا مَطَارٌ، وَأَنْتِ مُسَافِرَةٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) shaharda, u (qiz) ham shaharda.",
        "ar": "هُوَ فِي الْمَدِينَةِ، وَهِيَ فِي الْمَدِينَةِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Xona band qilaman — mehmonxonada.",
        "ar": "أَحْجِزُ غُرْفَةً فِي الْفُنْدُقِ."
      },
      {
        "id": 58,
        "uz": "Bu aeroport / bekat (muzakkar)mi? — Ha, bu aeroport / bekat.",
        "ar": "هَلْ هٰذَا مَطَارٌ؟ — نَعَمْ، هٰذَا مَطَارٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) sayohatchi (erkak / ayol)mi? — Yo'q, u (aeroport / bekat).",
        "ar": "هَلْ هِيَ مُسَافِرَةٌ؟ — لَا، هِيَ مَحَطَّةٌ."
      },
      {
        "id": 60,
        "uz": "غَسَّانُ va مَكَّةُ har kuni shaharda.",
        "ar": "غَسَّانُ وَمَكَّةُ فِي الْمَدِينَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (sayohatchi (erkak / ayol) — muzakkar) va u samolyotda.",
        "ar": "هٰذَا مُسَافِرٌ وَهُوَ فِي الطَّائِرَةِ."
      },
      {
        "id": 62,
        "uz": "Bu (sayohatchi (erkak / ayol) — muannas) va u samolyotda.",
        "ar": "هٰذِهِ مُسَافِرَةٌ وَهِيَ فِي الطَّائِرَةِ."
      },
      {
        "id": 63,
        "uz": "هَيْثَمٌ (sayohatchi (erkak / ayol)) va u juda yaxshi.",
        "ar": "هَيْثَمٌ مُسَافِرٌ وَهُوَ سَعِيدٌ جِدًّا."
      },
      {
        "id": 64,
        "uz": "مَدِينَةُ (sayohatchi (erkak / ayol) — muannas) va u samolyotda.",
        "ar": "مَدِينَةُ مُسَافِرَةٌ سَعِيدَةٌ فِي الطَّائِرَةِ."
      },
      {
        "id": 65,
        "uz": "Men (sayohatchi (erkak / ayol) — muzakkar), sen esa (viza / safar — muannas).",
        "ar": "أَنَا مُسَافِرٌ، وَأَنْتِ رِحْلَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) samolyotda, u (qiz) ham samolyotda.",
        "ar": "هُوَ فِي الطَّائِرَةِ، وَهِيَ فِي الطَّائِرَةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Xayrli safar — va sog'-omon qaytish.",
        "ar": "رِحْلَةٌ سَعِيدَةٌ وَعَوْدَةٌ حَمِيدَةٌ."
      },
      {
        "id": 68,
        "uz": "Bu sayohatchi (erkak / ayol) (muzakkar)mi? — Ha, bu sayohatchi (erkak / ayol).",
        "ar": "هَلْ هٰذَا مُسَافِرٌ؟ — نَعَمْ، هٰذَا مُسَافِرٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) viza / safarmi? — Yo'q, u (sayohatchi (erkak / ayol)).",
        "ar": "هَلْ هِيَ رِحْلَةٌ؟ — لَا، هِيَ مُسَافِرَةٌ."
      },
      {
        "id": 70,
        "uz": "هَيْثَمٌ va مَدِينَةُ har kuni samolyotda.",
        "ar": "هَيْثَمٌ وَمَدِينَةُ فِي الطَّائِرَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (viza / safar — muzakkar) va u safarda.",
        "ar": "هٰذَا تَأْشِيرَةٌ وَهُوَ فِي السَّفَرِ."
      },
      {
        "id": 72,
        "uz": "Bu (viza / safar — muannas) va u safarda.",
        "ar": "هٰذِهِ رِحْلَةٌ وَهِيَ فِي السَّفَرِ."
      },
      {
        "id": 73,
        "uz": "مُعْتَزٌّ (viza / safar) va u juda yaxshi.",
        "ar": "مُعْتَزٌّ تَأْشِيرَةٌ وَهُوَ مُمْتِعٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "سُهَيْلَةُ (viza / safar — muannas) va u safarda.",
        "ar": "سُهَيْلَةُ رِحْلَةٌ مُمْتِعَةٌ فِي السَّفَرِ."
      },
      {
        "id": 75,
        "uz": "Men (viza / safar — muzakkar), sen esa (ko'cha / ko'prik — muannas).",
        "ar": "أَنَا تَأْشِيرَةٌ، وَأَنْتِ جِسْرٌ."
      },
      {
        "id": 76,
        "uz": "U (yigit) safarda, u (qiz) ham safarda.",
        "ar": "هُوَ فِي السَّفَرِ، وَهِيَ فِي السَّفَرِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Ziyorat qilaman — tarixiy joylar va muzeylarni.",
        "ar": "أَزُورُ الْأَمَاكِنَ التَّارِيخِيَّةَ وَالْمَتَاحِفَ."
      },
      {
        "id": 78,
        "uz": "Bu viza / safar (muzakkar)mi? — Ha, bu viza / safar.",
        "ar": "هَلْ هٰذَا تَأْشِيرَةٌ؟ — نَعَمْ، هٰذَا تَأْشِيرَةٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) ko'cha / ko'prikmi? — Yo'q, u (viza / safar).",
        "ar": "هَلْ هِيَ جِسْرٌ؟ — لَا، هِيَ رِحْلَةٌ."
      },
      {
        "id": 80,
        "uz": "مُعْتَزٌّ va سُهَيْلَةُ har kuni safarda.",
        "ar": "مُعْتَزٌّ وَسُهَيْلَةُ فِي السَّفَرِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (ko'cha / ko'prik — muzakkar) va u shaharda.",
        "ar": "هٰذَا شَارِعٌ وَهُوَ فِي الْمَدِينَةِ."
      },
      {
        "id": 82,
        "uz": "Bu (ko'cha / ko'prik — muannas) va u shaharda.",
        "ar": "هٰذِهِ جِسْرٌ وَهِيَ فِي الْمَدِينَةِ."
      },
      {
        "id": 83,
        "uz": "فَارِسٌ (ko'cha / ko'prik) va u juda yaxshi.",
        "ar": "فَارِسٌ شَارِعٌ وَهُوَ طَوِيلٌ جِدًّا."
      },
      {
        "id": 84,
        "uz": "نُورَانُ (ko'cha / ko'prik — muannas) va u shaharda.",
        "ar": "نُورَانُ جِسْرٌ طَوِيلَةٌ فِي الْمَدِينَةِ."
      },
      {
        "id": 85,
        "uz": "Men (ko'cha / ko'prik — muzakkar), sen esa (taksi / metro — muannas).",
        "ar": "أَنَا شَارِعٌ، وَأَنْتِ مِتْرُو."
      },
      {
        "id": 86,
        "uz": "U (yigit) shaharda, u (qiz) ham shaharda.",
        "ar": "هُوَ فِي الْمَدِينَةِ، وَهِيَ فِي الْمَدِينَةِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Yetib boramiz — aeroportga ikki soat oldin.",
        "ar": "نَصِلُ إِلَى الْمَطَارِ قَبْلَ سَاعَتَيْنِ."
      },
      {
        "id": 88,
        "uz": "Bu ko'cha / ko'prik (muzakkar)mi? — Ha, bu ko'cha / ko'prik.",
        "ar": "هَلْ هٰذَا شَارِعٌ؟ — نَعَمْ، هٰذَا شَارِعٌ."
      },
      {
        "id": 89,
        "uz": "U (qiz) taksi / metromi? — Yo'q, u (ko'cha / ko'prik).",
        "ar": "هَلْ هِيَ مِتْرُو؟ — لَا، هِيَ جِسْرٌ."
      },
      {
        "id": 90,
        "uz": "فَارِسٌ va نُورَانُ har kuni shaharda.",
        "ar": "فَارِسٌ وَنُورَانُ فِي الْمَدِينَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (taksi / metro — muzakkar) va u shaharda.",
        "ar": "هٰذَا سَيَّارَةُ الْأُجْرَةِ وَهُوَ فِي الْمَدِينَةِ."
      },
      {
        "id": 92,
        "uz": "Bu (taksi / metro — muannas) va u shaharda.",
        "ar": "هٰذِهِ مِتْرُو وَهِيَ فِي الْمَدِينَةِ."
      },
      {
        "id": 93,
        "uz": "أُسَامَةُ (taksi / metro) va u juda yaxshi.",
        "ar": "أُسَامَةُ سَيَّارَةُ الْأُجْرَةِ وَهُوَ قَرِيبٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "جَنَّةُ (taksi / metro — muannas) va u shaharda.",
        "ar": "جَنَّةُ مِتْرُو قَرِيبَةٌ فِي الْمَدِينَةِ."
      },
      {
        "id": 95,
        "uz": "Men (taksi / metro — muzakkar), sen esa (samolyot / avtobus — muannas).",
        "ar": "أَنَا سَيَّارَةُ الْأُجْرَةِ، وَأَنْتِ حَافِلَةٌ."
      },
      {
        "id": 96,
        "uz": "U (yigit) shaharda, u (qiz) ham shaharda.",
        "ar": "هُوَ فِي الْمَدِينَةِ، وَهِيَ فِي الْمَدِينَةِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Safarda bor — ko'p foydalar.",
        "ar": "السَّفَرُ فِيهِ فَوَائِدُ كَثِيرَةٌ."
      },
      {
        "id": 98,
        "uz": "Bu taksi / metro (muzakkar)mi? — Ha, bu taksi / metro.",
        "ar": "هَلْ هٰذَا سَيَّارَةُ الْأُجْرَةِ؟ — نَعَمْ، هٰذَا سَيَّارَةُ الْأُجْرَةِ."
      },
      {
        "id": 99,
        "uz": "U (qiz) samolyot / avtobusmi? — Yo'q, u (taksi / metro).",
        "ar": "هَلْ هِيَ حَافِلَةٌ؟ — لَا، هِيَ مِتْرُو."
      },
      {
        "id": 100,
        "uz": "أُسَامَةُ va جَنَّةُ har kuni shaharda.",
        "ar": "أُسَامَةُ وَجَنَّةُ فِي الْمَدِينَةِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_11": {
    "title": "11-vahda: الْهِوَايَاتُ وَالرِّيَاضَةُ (Hobbilar va sport)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ كُرَةُ الْقَدَمِ ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "الْجَرْيُ",
          "الْكِتَابَةُ"
        ],
        "correct": 0,
        "rule": "«كُرَةُ الْقَدَمِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُمْتِعٌ» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ كُرَةُ السَّلَّةِ ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "السِّبَاحَةُ",
          "الْقِرَاءَةُ"
        ],
        "correct": 1,
        "rule": "«كُرَةُ السَّلَّةِ» muannas birlik bo'lgani uchun mos shakl «مُمْتِعَةٌ» tanlanadi."
      },
      {
        "id": 3,
        "q": "«كُرَةُ الْقَدَمِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "suzish / yugurish",
          "o'qish / yozish",
          "futbol / basketbol",
          "rasm chizish / suratga olish"
        ],
        "correct": 2,
        "rule": "«كُرَةُ الْقَدَمِ» so'zining lug'aviy ma'nosi — «futbol / basketbol»."
      },
      {
        "id": 4,
        "q": "______ كُرَةُ السَّلَّةِ مُمْتِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«كُرَةُ السَّلَّةِ مُمْتِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ كُرَةُ الْقَدَمِ مُمْتِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«كُرَةُ الْقَدَمِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ كُرَةُ السَّلَّةِ مُمْتِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«كُرَةُ السَّلَّةِ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ فَارِسٌ، وَهٰذَا ______ مُمْتِعٌ.",
        "options": [
          "كُرَةُ السَّلَّةِ",
          "السِّبَاحَةُ",
          "كُرَةُ الْقَدَمِ",
          "مُمْتِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُمْتِعٌ» muzakkar birlik bo'lgani uchun «كُرَةُ الْقَدَمِ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "فَارِسٌ وَمَرْيَمُ فِي ______ .",
        "options": [
          "مُمْتِعٌ",
          "مُمْتِعَةٌ",
          "السِّبَاحَةُ",
          "الْمَلْعَبِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَلْعَبِ» (stadion) keladi."
      },
      {
        "id": 9,
        "q": "«مَا هِوَايَتُكَ؟» iborasiga mos javob/davom qaysi?",
        "options": [
          "هِوَايَتِي الْقِرَاءَةُ",
          "فِي النَّادِي كُلَّ يَوْمٍ",
          "مَعَ أَصْدِقَائِي",
          "الْجِسْمَ وَالْعَقْلَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «مَا هِوَايَتُكَ؟ — هِوَايَتِي الْقِرَاءَةُ» (Hobbingiz nima? — Mening hobbim kitob o'qish)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "كُرَةُ الْقَدَمِ مُمْتِعَةٌ",
          "كُرَةُ السَّلَّةِ مُمْتِعَةٌ",
          "كُرَةُ السَّلَّةِ مُمْتِعٌ",
          "هِيَ كُرَةُ الْقَدَمِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «كُرَةُ السَّلَّةِ» bilan muannas shakl «مُمْتِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ السِّبَاحَةُ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "الْكِتَابَةُ",
          "التَّصْوِيرُ"
        ],
        "correct": 0,
        "rule": "«السِّبَاحَةُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُفِيدٌ» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ الْجَرْيُ ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "الْقِرَاءَةُ",
          "الرَّسْمُ"
        ],
        "correct": 1,
        "rule": "«الْجَرْيُ» muannas birlik bo'lgani uchun mos shakl «مُفِيدَةٌ» tanlanadi."
      },
      {
        "id": 13,
        "q": "«السِّبَاحَةُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "o'qish / yozish",
          "rasm chizish / suratga olish",
          "suzish / yugurish",
          "shaxmat / stol tennisi"
        ],
        "correct": 2,
        "rule": "«السِّبَاحَةُ» so'zining lug'aviy ma'nosi — «suzish / yugurish»."
      },
      {
        "id": 14,
        "q": "______ الْجَرْيُ مُفِيدَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الْجَرْيُ مُفِيدَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ السِّبَاحَةُ مُفِيدٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«السِّبَاحَةُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ الْجَرْيُ مُفِيدَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الْجَرْيُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ لَيْثٌ، وَهٰذَا ______ مُفِيدٌ.",
        "options": [
          "الْجَرْيُ",
          "الْقِرَاءَةُ",
          "السِّبَاحَةُ",
          "مُفِيدَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُفِيدٌ» muzakkar birlik bo'lgani uchun «السِّبَاحَةُ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "لَيْثٌ وَلَيَانُ فِي ______ .",
        "options": [
          "مُفِيدٌ",
          "مُفِيدَةٌ",
          "الْقِرَاءَةُ",
          "النَّادِي"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «النَّادِي» (klub) keladi."
      },
      {
        "id": 19,
        "q": "«أُمَارِسُ الرِّيَاضَةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي النَّادِي كُلَّ يَوْمٍ",
          "مَعَ أَصْدِقَائِي",
          "الْجِسْمَ وَالْعَقْلَ",
          "فِي الصَّيْفِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُمَارِسُ الرِّيَاضَةَ — فِي النَّادِي كُلَّ يَوْمٍ» (Sport bilan shug'ullanaman — klubda har kuni)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "السِّبَاحَةُ مُفِيدَةٌ",
          "الْجَرْيُ مُفِيدَةٌ",
          "الْجَرْيُ مُفِيدٌ",
          "هِيَ السِّبَاحَةُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الْجَرْيُ» bilan muannas shakl «مُفِيدَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ الْقِرَاءَةُ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "التَّصْوِيرُ",
          "كُرَةُ الطَّاوِلَةِ"
        ],
        "correct": 0,
        "rule": "«الْقِرَاءَةُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَمِيلٌ» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ الْكِتَابَةُ ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "الرَّسْمُ",
          "الشِّطْرَنْجُ"
        ],
        "correct": 1,
        "rule": "«الْكِتَابَةُ» muannas birlik bo'lgani uchun mos shakl «جَمِيلَةٌ» tanlanadi."
      },
      {
        "id": 23,
        "q": "«الْقِرَاءَةُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "rasm chizish / suratga olish",
          "shaxmat / stol tennisi",
          "o'qish / yozish",
          "maydon / basseyn"
        ],
        "correct": 2,
        "rule": "«الْقِرَاءَةُ» so'zining lug'aviy ma'nosi — «o'qish / yozish»."
      },
      {
        "id": 24,
        "q": "______ الْكِتَابَةُ جَمِيلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الْكِتَابَةُ جَمِيلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ الْقِرَاءَةُ جَمِيلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الْقِرَاءَةُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ الْكِتَابَةُ جَمِيلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الْكِتَابَةُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ أَسَدٌ، وَهٰذَا ______ جَمِيلٌ.",
        "options": [
          "الْكِتَابَةُ",
          "الرَّسْمُ",
          "الْقِرَاءَةُ",
          "جَمِيلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَمِيلٌ» muzakkar birlik bo'lgani uchun «الْقِرَاءَةُ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "أَسَدٌ وَجُورِي فِي ______ .",
        "options": [
          "جَمِيلٌ",
          "جَمِيلَةٌ",
          "الرَّسْمُ",
          "الْمَكْتَبَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَكْتَبَةِ» (kutubxona) keladi."
      },
      {
        "id": 29,
        "q": "«أَلْعَبُ كُرَةَ الْقَدَمِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "مَعَ أَصْدِقَائِي",
          "الْجِسْمَ وَالْعَقْلَ",
          "فِي الصَّيْفِ",
          "أَقْرَأُ الْقِصَصَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَلْعَبُ كُرَةَ الْقَدَمِ — مَعَ أَصْدِقَائِي» (Futbol o'ynayman — do'stlarim bilan)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الْقِرَاءَةُ جَمِيلَةٌ",
          "الْكِتَابَةُ جَمِيلَةٌ",
          "الْكِتَابَةُ جَمِيلٌ",
          "هِيَ الْقِرَاءَةُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الْكِتَابَةُ» bilan muannas shakl «جَمِيلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ الرَّسْمُ ______ .",
        "options": [
          "رَائِعٌ",
          "رَائِعَةٌ",
          "كُرَةُ الطَّاوِلَةِ",
          "مَسْبَحٌ"
        ],
        "correct": 0,
        "rule": "«الرَّسْمُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «رَائِعٌ» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ التَّصْوِيرُ ______ .",
        "options": [
          "رَائِعٌ",
          "رَائِعَةٌ",
          "الشِّطْرَنْجُ",
          "مَلْعَبٌ"
        ],
        "correct": 1,
        "rule": "«التَّصْوِيرُ» muannas birlik bo'lgani uchun mos shakl «رَائِعَةٌ» tanlanadi."
      },
      {
        "id": 33,
        "q": "«الرَّسْمُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "shaxmat / stol tennisi",
          "maydon / basseyn",
          "rasm chizish / suratga olish",
          "jamoa / o'yinchi"
        ],
        "correct": 2,
        "rule": "«الرَّسْمُ» so'zining lug'aviy ma'nosi — «rasm chizish / suratga olish»."
      },
      {
        "id": 34,
        "q": "______ التَّصْوِيرُ رَائِعَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«التَّصْوِيرُ رَائِعَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ الرَّسْمُ رَائِعٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الرَّسْمُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ التَّصْوِيرُ رَائِعَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«التَّصْوِيرُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ نَمِرٌ، وَهٰذَا ______ رَائِعٌ.",
        "options": [
          "التَّصْوِيرُ",
          "الشِّطْرَنْجُ",
          "الرَّسْمُ",
          "رَائِعَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «رَائِعٌ» muzakkar birlik bo'lgani uchun «الرَّسْمُ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "نَمِرٌ وَتَالَا فِي ______ .",
        "options": [
          "رَائِعٌ",
          "رَائِعَةٌ",
          "الشِّطْرَنْجُ",
          "الْحَدِيقَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَدِيقَةِ» (bog') keladi."
      },
      {
        "id": 39,
        "q": "«الرِّيَاضَةُ تُقَوِّي» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْجِسْمَ وَالْعَقْلَ",
          "فِي الصَّيْفِ",
          "أَقْرَأُ الْقِصَصَ",
          "الْمَشْيِ فِي الْحَدِيقَةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الرِّيَاضَةُ تُقَوِّي — الْجِسْمَ وَالْعَقْلَ» (Sport mustahkamlaydi — tana va aqlni)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الرَّسْمُ رَائِعَةٌ",
          "التَّصْوِيرُ رَائِعَةٌ",
          "التَّصْوِيرُ رَائِعٌ",
          "هِيَ الرَّسْمُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «التَّصْوِيرُ» bilan muannas shakl «رَائِعَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ الشِّطْرَنْجُ ______ .",
        "options": [
          "ذَكِيٌّ",
          "ذَكِيَّةٌ",
          "مَسْبَحٌ",
          "لَاعِبٌ"
        ],
        "correct": 0,
        "rule": "«الشِّطْرَنْجُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «ذَكِيٌّ» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ كُرَةُ الطَّاوِلَةِ ______ .",
        "options": [
          "ذَكِيٌّ",
          "ذَكِيَّةٌ",
          "مَلْعَبٌ",
          "فَرِيقٌ"
        ],
        "correct": 1,
        "rule": "«كُرَةُ الطَّاوِلَةِ» muannas birlik bo'lgani uchun mos shakl «ذَكِيَّةٌ» tanlanadi."
      },
      {
        "id": 43,
        "q": "«الشِّطْرَنْجُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "maydon / basseyn",
          "jamoa / o'yinchi",
          "shaxmat / stol tennisi",
          "hobbi / sport"
        ],
        "correct": 2,
        "rule": "«الشِّطْرَنْجُ» so'zining lug'aviy ma'nosi — «shaxmat / stol tennisi»."
      },
      {
        "id": 44,
        "q": "______ كُرَةُ الطَّاوِلَةِ ذَكِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«كُرَةُ الطَّاوِلَةِ ذَكِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ الشِّطْرَنْجُ ذَكِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«الشِّطْرَنْجُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ كُرَةُ الطَّاوِلَةِ ذَكِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«كُرَةُ الطَّاوِلَةِ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ صَقْرٌ، وَهٰذَا ______ ذَكِيٌّ.",
        "options": [
          "كُرَةُ الطَّاوِلَةِ",
          "مَلْعَبٌ",
          "الشِّطْرَنْجُ",
          "ذَكِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «ذَكِيٌّ» muzakkar birlik bo'lgani uchun «الشِّطْرَنْجُ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "صَقْرٌ وَدَانَةُ فِي ______ .",
        "options": [
          "ذَكِيٌّ",
          "ذَكِيَّةٌ",
          "مَلْعَبٌ",
          "الْبَيْتِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْبَيْتِ» (uy) keladi."
      },
      {
        "id": 49,
        "q": "«أُحِبُّ السِّبَاحَةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الصَّيْفِ",
          "أَقْرَأُ الْقِصَصَ",
          "الْمَشْيِ فِي الْحَدِيقَةِ",
          "فِي الْمُبَارَاةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُحِبُّ السِّبَاحَةَ — فِي الصَّيْفِ» (Suzishni yaxshi ko'raman — yozda)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "الشِّطْرَنْجُ ذَكِيَّةٌ",
          "كُرَةُ الطَّاوِلَةِ ذَكِيَّةٌ",
          "كُرَةُ الطَّاوِلَةِ ذَكِيٌّ",
          "هِيَ الشِّطْرَنْجُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «كُرَةُ الطَّاوِلَةِ» bilan muannas shakl «ذَكِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ مَلْعَبٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "لَاعِبٌ",
          "رِيَاضَةٌ"
        ],
        "correct": 0,
        "rule": "«مَلْعَبٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «كَبِيرٌ» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ مَسْبَحٌ ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "فَرِيقٌ",
          "هِوَايَةٌ"
        ],
        "correct": 1,
        "rule": "«مَسْبَحٌ» muannas birlik bo'lgani uchun mos shakl «كَبِيرَةٌ» tanlanadi."
      },
      {
        "id": 53,
        "q": "«مَلْعَبٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "jamoa / o'yinchi",
          "hobbi / sport",
          "maydon / basseyn",
          "ot minish / piyoda yurish"
        ],
        "correct": 2,
        "rule": "«مَلْعَبٌ» so'zining lug'aviy ma'nosi — «maydon / basseyn»."
      },
      {
        "id": 54,
        "q": "______ مَسْبَحٌ كَبِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مَسْبَحٌ كَبِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ مَلْعَبٌ كَبِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مَلْعَبٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ مَسْبَحٌ كَبِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مَسْبَحٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ شُجَاعٌ، وَهٰذَا ______ كَبِيرٌ.",
        "options": [
          "مَسْبَحٌ",
          "فَرِيقٌ",
          "مَلْعَبٌ",
          "كَبِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «كَبِيرٌ» muzakkar birlik bo'lgani uchun «مَلْعَبٌ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "شُجَاعٌ وَرَغَدُ فِي ______ .",
        "options": [
          "كَبِيرٌ",
          "كَبِيرَةٌ",
          "فَرِيقٌ",
          "النَّادِي"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «النَّادِي» (klub) keladi."
      },
      {
        "id": 59,
        "q": "«فِي وَقْتِ الْفَرَاغِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "أَقْرَأُ الْقِصَصَ",
          "الْمَشْيِ فِي الْحَدِيقَةِ",
          "فِي الْمُبَارَاةِ",
          "رُكُوبَ الْخَيْلِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «فِي وَقْتِ الْفَرَاغِ — أَقْرَأُ الْقِصَصَ» (Bo'sh vaqtda — hikoyalar o'qiyman)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مَلْعَبٌ كَبِيرَةٌ",
          "مَسْبَحٌ كَبِيرَةٌ",
          "مَسْبَحٌ كَبِيرٌ",
          "هِيَ مَلْعَبٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مَسْبَحٌ» bilan muannas shakl «كَبِيرَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ فَرِيقٌ ______ .",
        "options": [
          "قَوِيٌّ",
          "قَوِيَّةٌ",
          "رِيَاضَةٌ",
          "الْمَشْيُ"
        ],
        "correct": 0,
        "rule": "«فَرِيقٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «قَوِيٌّ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ لَاعِبٌ ______ .",
        "options": [
          "قَوِيٌّ",
          "قَوِيَّةٌ",
          "هِوَايَةٌ",
          "رُكُوبُ الْخَيْلِ"
        ],
        "correct": 1,
        "rule": "«لَاعِبٌ» muannas birlik bo'lgani uchun mos shakl «قَوِيَّةٌ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«فَرِيقٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "hobbi / sport",
          "ot minish / piyoda yurish",
          "jamoa / o'yinchi",
          "musobaqa / bellashuv"
        ],
        "correct": 2,
        "rule": "«فَرِيقٌ» so'zining lug'aviy ma'nosi — «jamoa / o'yinchi»."
      },
      {
        "id": 64,
        "q": "______ لَاعِبٌ قَوِيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«لَاعِبٌ قَوِيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ فَرِيقٌ قَوِيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«فَرِيقٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ لَاعِبٌ قَوِيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«لَاعِبٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ بَطَلٌ، وَهٰذَا ______ قَوِيٌّ.",
        "options": [
          "لَاعِبٌ",
          "هِوَايَةٌ",
          "فَرِيقٌ",
          "قَوِيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «قَوِيٌّ» muzakkar birlik bo'lgani uchun «فَرِيقٌ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "بَطَلٌ وَمَيَّارُ فِي ______ .",
        "options": [
          "قَوِيٌّ",
          "قَوِيَّةٌ",
          "هِوَايَةٌ",
          "الْمُبَارَاةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمُبَارَاةِ» (o'yin) keladi."
      },
      {
        "id": 69,
        "q": "«أُمَارِسُ رِيَاضَةَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْمَشْيِ فِي الْحَدِيقَةِ",
          "فِي الْمُبَارَاةِ",
          "رُكُوبَ الْخَيْلِ",
          "فِي الْجِسْمِ السَّلِيمِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُمَارِسُ رِيَاضَةَ — الْمَشْيِ فِي الْحَدِيقَةِ» (Shug'ullanaman — bog'da piyoda yurish sporti bilan)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "فَرِيقٌ قَوِيَّةٌ",
          "لَاعِبٌ قَوِيَّةٌ",
          "لَاعِبٌ قَوِيٌّ",
          "هِيَ فَرِيقٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «لَاعِبٌ» bilan muannas shakl «قَوِيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ هِوَايَةٌ ______ .",
        "options": [
          "مُفَضَّلٌ",
          "مُفَضَّلَةٌ",
          "الْمَشْيُ",
          "مُسَابَقَةٌ"
        ],
        "correct": 0,
        "rule": "«هِوَايَةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُفَضَّلٌ» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ رِيَاضَةٌ ______ .",
        "options": [
          "مُفَضَّلٌ",
          "مُفَضَّلَةٌ",
          "رُكُوبُ الْخَيْلِ",
          "مُبَارَاةٌ"
        ],
        "correct": 1,
        "rule": "«رِيَاضَةٌ» muannas birlik bo'lgani uchun mos shakl «مُفَضَّلَةٌ» tanlanadi."
      },
      {
        "id": 73,
        "q": "«هِوَايَةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "ot minish / piyoda yurish",
          "musobaqa / bellashuv",
          "hobbi / sport",
          "futbol / basketbol"
        ],
        "correct": 2,
        "rule": "«هِوَايَةٌ» so'zining lug'aviy ma'nosi — «hobbi / sport»."
      },
      {
        "id": 74,
        "q": "______ رِيَاضَةٌ مُفَضَّلَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«رِيَاضَةٌ مُفَضَّلَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ هِوَايَةٌ مُفَضَّلٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«هِوَايَةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ رِيَاضَةٌ مُفَضَّلَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«رِيَاضَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ مَاهِرٌ، وَهٰذَا ______ مُفَضَّلٌ.",
        "options": [
          "رِيَاضَةٌ",
          "رُكُوبُ الْخَيْلِ",
          "هِوَايَةٌ",
          "مُفَضَّلَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُفَضَّلٌ» muzakkar birlik bo'lgani uchun «هِوَايَةٌ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "مَاهِرٌ وَسِدْرَةُ فِي ______ .",
        "options": [
          "مُفَضَّلٌ",
          "مُفَضَّلَةٌ",
          "رُكُوبُ الْخَيْلِ",
          "الْفَرَاغِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْفَرَاغِ» (bo'sh vaqt) keladi."
      },
      {
        "id": 79,
        "q": "«فَازَ فَرِيقُنَا» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الْمُبَارَاةِ",
          "رُكُوبَ الْخَيْلِ",
          "فِي الْجِسْمِ السَّلِيمِ",
          "هِوَايَتِي الْقِرَاءَةُ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «فَازَ فَرِيقُنَا — فِي الْمُبَارَاةِ» (Jamoamiz g'alaba qozondi — o'yinda)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "هِوَايَةٌ مُفَضَّلَةٌ",
          "رِيَاضَةٌ مُفَضَّلَةٌ",
          "رِيَاضَةٌ مُفَضَّلٌ",
          "هِيَ هِوَايَةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «رِيَاضَةٌ» bilan muannas shakl «مُفَضَّلَةٌ» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ رُكُوبُ الْخَيْلِ ______ .",
        "options": [
          "صِحِّيٌّ",
          "صِحِّيَّةٌ",
          "مُسَابَقَةٌ",
          "كُرَةُ السَّلَّةِ"
        ],
        "correct": 0,
        "rule": "«رُكُوبُ الْخَيْلِ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «صِحِّيٌّ» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ الْمَشْيُ ______ .",
        "options": [
          "صِحِّيٌّ",
          "صِحِّيَّةٌ",
          "مُبَارَاةٌ",
          "كُرَةُ الْقَدَمِ"
        ],
        "correct": 1,
        "rule": "«الْمَشْيُ» muannas birlik bo'lgani uchun mos shakl «صِحِّيَّةٌ» tanlanadi."
      },
      {
        "id": 83,
        "q": "«رُكُوبُ الْخَيْلِ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "musobaqa / bellashuv",
          "futbol / basketbol",
          "ot minish / piyoda yurish",
          "suzish / yugurish"
        ],
        "correct": 2,
        "rule": "«رُكُوبُ الْخَيْلِ» so'zining lug'aviy ma'nosi — «ot minish / piyoda yurish»."
      },
      {
        "id": 84,
        "q": "______ الْمَشْيُ صِحِّيَّةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«الْمَشْيُ صِحِّيَّةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ رُكُوبُ الْخَيْلِ صِحِّيٌّ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«رُكُوبُ الْخَيْلِ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ الْمَشْيُ صِحِّيَّةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«الْمَشْيُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ رِيَاضٌ، وَهٰذَا ______ صِحِّيٌّ.",
        "options": [
          "الْمَشْيُ",
          "مُبَارَاةٌ",
          "رُكُوبُ الْخَيْلِ",
          "صِحِّيَّةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «صِحِّيٌّ» muzakkar birlik bo'lgani uchun «رُكُوبُ الْخَيْلِ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "رِيَاضٌ وَوَتِينُ فِي ______ .",
        "options": [
          "صِحِّيٌّ",
          "صِحِّيَّةٌ",
          "مُبَارَاةٌ",
          "الصَّبَاحِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصَّبَاحِ» (ertalab) keladi."
      },
      {
        "id": 89,
        "q": "«أُرِيدُ أَنْ أَتَعَلَّمَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "رُكُوبَ الْخَيْلِ",
          "فِي الْجِسْمِ السَّلِيمِ",
          "هِوَايَتِي الْقِرَاءَةُ",
          "فِي النَّادِي كُلَّ يَوْمٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أُرِيدُ أَنْ أَتَعَلَّمَ — رُكُوبَ الْخَيْلِ» (O'rganishni xohlayman — ot minishni)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "رُكُوبُ الْخَيْلِ صِحِّيَّةٌ",
          "الْمَشْيُ صِحِّيَّةٌ",
          "الْمَشْيُ صِحِّيٌّ",
          "هِيَ رُكُوبُ الْخَيْلِ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «الْمَشْيُ» bilan muannas shakl «صِحِّيَّةٌ» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ مُبَارَاةٌ ______ .",
        "options": [
          "مُثِيرٌ",
          "مُثِيرَةٌ",
          "كُرَةُ السَّلَّةِ",
          "الْجَرْيُ"
        ],
        "correct": 0,
        "rule": "«مُبَارَاةٌ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُثِيرٌ» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ مُسَابَقَةٌ ______ .",
        "options": [
          "مُثِيرٌ",
          "مُثِيرَةٌ",
          "كُرَةُ الْقَدَمِ",
          "السِّبَاحَةُ"
        ],
        "correct": 1,
        "rule": "«مُسَابَقَةٌ» muannas birlik bo'lgani uchun mos shakl «مُثِيرَةٌ» tanlanadi."
      },
      {
        "id": 93,
        "q": "«مُبَارَاةٌ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "futbol / basketbol",
          "suzish / yugurish",
          "musobaqa / bellashuv",
          "o'qish / yozish"
        ],
        "correct": 2,
        "rule": "«مُبَارَاةٌ» so'zining lug'aviy ma'nosi — «musobaqa / bellashuv»."
      },
      {
        "id": 94,
        "q": "______ مُسَابَقَةٌ مُثِيرَةٌ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«مُسَابَقَةٌ مُثِيرَةٌ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ مُبَارَاةٌ مُثِيرٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«مُبَارَاةٌ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ مُسَابَقَةٌ مُثِيرَةٌ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«مُسَابَقَةٌ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ نَشْأَتُ، وَهٰذَا ______ مُثِيرٌ.",
        "options": [
          "مُسَابَقَةٌ",
          "كُرَةُ الْقَدَمِ",
          "مُبَارَاةٌ",
          "مُثِيرَةٌ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُثِيرٌ» muzakkar birlik bo'lgani uchun «مُبَارَاةٌ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "نَشْأَتُ وَأَلْمَى فِي ______ .",
        "options": [
          "مُثِيرٌ",
          "مُثِيرَةٌ",
          "كُرَةُ الْقَدَمِ",
          "الْمَلْعَبِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَلْعَبِ» (maydon) keladi."
      },
      {
        "id": 99,
        "q": "«الْعَقْلُ السَّلِيمُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "فِي الْجِسْمِ السَّلِيمِ",
          "هِوَايَتِي الْقِرَاءَةُ",
          "فِي النَّادِي كُلَّ يَوْمٍ",
          "مَعَ أَصْدِقَائِي"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «الْعَقْلُ السَّلِيمُ — فِي الْجِسْمِ السَّلِيمِ» (Sog'lom aql — sog'lom tanada)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "مُبَارَاةٌ مُثِيرَةٌ",
          "مُسَابَقَةٌ مُثِيرَةٌ",
          "مُسَابَقَةٌ مُثِيرٌ",
          "هِيَ مُبَارَاةٌ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «مُسَابَقَةٌ» bilan muannas shakl «مُثِيرَةٌ» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (futbol / basketbol — muzakkar) va u stadionda.",
        "ar": "هٰذَا كُرَةُ الْقَدَمِ وَهُوَ فِي الْمَلْعَبِ."
      },
      {
        "id": 2,
        "uz": "Bu (futbol / basketbol — muannas) va u stadionda.",
        "ar": "هٰذِهِ كُرَةُ السَّلَّةِ وَهِيَ فِي الْمَلْعَبِ."
      },
      {
        "id": 3,
        "uz": "فَارِسٌ (futbol / basketbol) va u juda yaxshi.",
        "ar": "فَارِسٌ كُرَةُ الْقَدَمِ وَهُوَ مُمْتِعٌ جِدًّا."
      },
      {
        "id": 4,
        "uz": "مَرْيَمُ (futbol / basketbol — muannas) va u stadionda.",
        "ar": "مَرْيَمُ كُرَةُ السَّلَّةِ مُمْتِعَةٌ فِي الْمَلْعَبِ."
      },
      {
        "id": 5,
        "uz": "Men (futbol / basketbol — muzakkar), sen esa (suzish / yugurish — muannas).",
        "ar": "أَنَا كُرَةُ الْقَدَمِ، وَأَنْتِ الْجَرْيُ."
      },
      {
        "id": 6,
        "uz": "U (yigit) stadionda, u (qiz) ham stadionda.",
        "ar": "هُوَ فِي الْمَلْعَبِ، وَهِيَ فِي الْمَلْعَبِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Hobbingiz nima? — Mening hobbim kitob o'qish.",
        "ar": "مَا هِوَايَتُكَ؟ هِوَايَتِي الْقِرَاءَةُ."
      },
      {
        "id": 8,
        "uz": "Bu futbol / basketbol (muzakkar)mi? — Ha, bu futbol / basketbol.",
        "ar": "هَلْ هٰذَا كُرَةُ الْقَدَمِ؟ — نَعَمْ، هٰذَا كُرَةُ الْقَدَمِ."
      },
      {
        "id": 9,
        "uz": "U (qiz) suzish / yugurishmi? — Yo'q, u (futbol / basketbol).",
        "ar": "هَلْ هِيَ الْجَرْيُ؟ — لَا، هِيَ كُرَةُ السَّلَّةِ."
      },
      {
        "id": 10,
        "uz": "فَارِسٌ va مَرْيَمُ har kuni stadionda.",
        "ar": "فَارِسٌ وَمَرْيَمُ فِي الْمَلْعَبِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (suzish / yugurish — muzakkar) va u klubda.",
        "ar": "هٰذَا السِّبَاحَةُ وَهُوَ فِي النَّادِي."
      },
      {
        "id": 12,
        "uz": "Bu (suzish / yugurish — muannas) va u klubda.",
        "ar": "هٰذِهِ الْجَرْيُ وَهِيَ فِي النَّادِي."
      },
      {
        "id": 13,
        "uz": "لَيْثٌ (suzish / yugurish) va u juda yaxshi.",
        "ar": "لَيْثٌ السِّبَاحَةُ وَهُوَ مُفِيدٌ جِدًّا."
      },
      {
        "id": 14,
        "uz": "لَيَانُ (suzish / yugurish — muannas) va u klubda.",
        "ar": "لَيَانُ الْجَرْيُ مُفِيدَةٌ فِي النَّادِي."
      },
      {
        "id": 15,
        "uz": "Men (suzish / yugurish — muzakkar), sen esa (o'qish / yozish — muannas).",
        "ar": "أَنَا السِّبَاحَةُ، وَأَنْتِ الْكِتَابَةُ."
      },
      {
        "id": 16,
        "uz": "U (yigit) klubda, u (qiz) ham klubda.",
        "ar": "هُوَ فِي النَّادِي، وَهِيَ فِي النَّادِي أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Sport bilan shug'ullanaman — klubda har kuni.",
        "ar": "أُمَارِسُ الرِّيَاضَةَ فِي النَّادِي كُلَّ يَوْمٍ."
      },
      {
        "id": 18,
        "uz": "Bu suzish / yugurish (muzakkar)mi? — Ha, bu suzish / yugurish.",
        "ar": "هَلْ هٰذَا السِّبَاحَةُ؟ — نَعَمْ، هٰذَا السِّبَاحَةُ."
      },
      {
        "id": 19,
        "uz": "U (qiz) o'qish / yozishmi? — Yo'q, u (suzish / yugurish).",
        "ar": "هَلْ هِيَ الْكِتَابَةُ؟ — لَا، هِيَ الْجَرْيُ."
      },
      {
        "id": 20,
        "uz": "لَيْثٌ va لَيَانُ har kuni klubda.",
        "ar": "لَيْثٌ وَلَيَانُ فِي النَّادِي كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (o'qish / yozish — muzakkar) va u kutubxonada.",
        "ar": "هٰذَا الْقِرَاءَةُ وَهُوَ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 22,
        "uz": "Bu (o'qish / yozish — muannas) va u kutubxonada.",
        "ar": "هٰذِهِ الْكِتَابَةُ وَهِيَ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 23,
        "uz": "أَسَدٌ (o'qish / yozish) va u juda yaxshi.",
        "ar": "أَسَدٌ الْقِرَاءَةُ وَهُوَ جَمِيلٌ جِدًّا."
      },
      {
        "id": 24,
        "uz": "جُورِي (o'qish / yozish — muannas) va u kutubxonada.",
        "ar": "جُورِي الْكِتَابَةُ جَمِيلَةٌ فِي الْمَكْتَبَةِ."
      },
      {
        "id": 25,
        "uz": "Men (o'qish / yozish — muzakkar), sen esa (rasm chizish / suratga olish — muannas).",
        "ar": "أَنَا الْقِرَاءَةُ، وَأَنْتِ التَّصْوِيرُ."
      },
      {
        "id": 26,
        "uz": "U (yigit) kutubxonada, u (qiz) ham kutubxonada.",
        "ar": "هُوَ فِي الْمَكْتَبَةِ، وَهِيَ فِي الْمَكْتَبَةِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Futbol o'ynayman — do'stlarim bilan.",
        "ar": "أَلْعَبُ كُرَةَ الْقَدَمِ مَعَ أَصْدِقَائِي."
      },
      {
        "id": 28,
        "uz": "Bu o'qish / yozish (muzakkar)mi? — Ha, bu o'qish / yozish.",
        "ar": "هَلْ هٰذَا الْقِرَاءَةُ؟ — نَعَمْ، هٰذَا الْقِرَاءَةُ."
      },
      {
        "id": 29,
        "uz": "U (qiz) rasm chizish / suratga olishmi? — Yo'q, u (o'qish / yozish).",
        "ar": "هَلْ هِيَ التَّصْوِيرُ؟ — لَا، هِيَ الْكِتَابَةُ."
      },
      {
        "id": 30,
        "uz": "أَسَدٌ va جُورِي har kuni kutubxonada.",
        "ar": "أَسَدٌ وَجُورِي فِي الْمَكْتَبَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (rasm chizish / suratga olish — muzakkar) va u bog'da.",
        "ar": "هٰذَا الرَّسْمُ وَهُوَ فِي الْحَدِيقَةِ."
      },
      {
        "id": 32,
        "uz": "Bu (rasm chizish / suratga olish — muannas) va u bog'da.",
        "ar": "هٰذِهِ التَّصْوِيرُ وَهِيَ فِي الْحَدِيقَةِ."
      },
      {
        "id": 33,
        "uz": "نَمِرٌ (rasm chizish / suratga olish) va u juda yaxshi.",
        "ar": "نَمِرٌ الرَّسْمُ وَهُوَ رَائِعٌ جِدًّا."
      },
      {
        "id": 34,
        "uz": "تَالَا (rasm chizish / suratga olish — muannas) va u bog'da.",
        "ar": "تَالَا التَّصْوِيرُ رَائِعَةٌ فِي الْحَدِيقَةِ."
      },
      {
        "id": 35,
        "uz": "Men (rasm chizish / suratga olish — muzakkar), sen esa (shaxmat / stol tennisi — muannas).",
        "ar": "أَنَا الرَّسْمُ، وَأَنْتِ كُرَةُ الطَّاوِلَةِ."
      },
      {
        "id": 36,
        "uz": "U (yigit) bog'da, u (qiz) ham bog'da.",
        "ar": "هُوَ فِي الْحَدِيقَةِ، وَهِيَ فِي الْحَدِيقَةِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Sport mustahkamlaydi — tana va aqlni.",
        "ar": "الرِّيَاضَةُ تُقَوِّي الْجِسْمَ وَالْعَقْلَ."
      },
      {
        "id": 38,
        "uz": "Bu rasm chizish / suratga olish (muzakkar)mi? — Ha, bu rasm chizish / suratga olish.",
        "ar": "هَلْ هٰذَا الرَّسْمُ؟ — نَعَمْ، هٰذَا الرَّسْمُ."
      },
      {
        "id": 39,
        "uz": "U (qiz) shaxmat / stol tennisimi? — Yo'q, u (rasm chizish / suratga olish).",
        "ar": "هَلْ هِيَ كُرَةُ الطَّاوِلَةِ؟ — لَا، هِيَ التَّصْوِيرُ."
      },
      {
        "id": 40,
        "uz": "نَمِرٌ va تَالَا har kuni bog'da.",
        "ar": "نَمِرٌ وَتَالَا فِي الْحَدِيقَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (shaxmat / stol tennisi — muzakkar) va u uyda.",
        "ar": "هٰذَا الشِّطْرَنْجُ وَهُوَ فِي الْبَيْتِ."
      },
      {
        "id": 42,
        "uz": "Bu (shaxmat / stol tennisi — muannas) va u uyda.",
        "ar": "هٰذِهِ كُرَةُ الطَّاوِلَةِ وَهِيَ فِي الْبَيْتِ."
      },
      {
        "id": 43,
        "uz": "صَقْرٌ (shaxmat / stol tennisi) va u juda yaxshi.",
        "ar": "صَقْرٌ الشِّطْرَنْجُ وَهُوَ ذَكِيٌّ جِدًّا."
      },
      {
        "id": 44,
        "uz": "دَانَةُ (shaxmat / stol tennisi — muannas) va u uyda.",
        "ar": "دَانَةُ كُرَةُ الطَّاوِلَةِ ذَكِيَّةٌ فِي الْبَيْتِ."
      },
      {
        "id": 45,
        "uz": "Men (shaxmat / stol tennisi — muzakkar), sen esa (maydon / basseyn — muannas).",
        "ar": "أَنَا الشِّطْرَنْجُ، وَأَنْتِ مَسْبَحٌ."
      },
      {
        "id": 46,
        "uz": "U (yigit) uyda, u (qiz) ham uyda.",
        "ar": "هُوَ فِي الْبَيْتِ، وَهِيَ فِي الْبَيْتِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Suzishni yaxshi ko'raman — yozda.",
        "ar": "أُحِبُّ السِّبَاحَةَ فِي الصَّيْفِ."
      },
      {
        "id": 48,
        "uz": "Bu shaxmat / stol tennisi (muzakkar)mi? — Ha, bu shaxmat / stol tennisi.",
        "ar": "هَلْ هٰذَا الشِّطْرَنْجُ؟ — نَعَمْ، هٰذَا الشِّطْرَنْجُ."
      },
      {
        "id": 49,
        "uz": "U (qiz) maydon / basseynmi? — Yo'q, u (shaxmat / stol tennisi).",
        "ar": "هَلْ هِيَ مَسْبَحٌ؟ — لَا، هِيَ كُرَةُ الطَّاوِلَةِ."
      },
      {
        "id": 50,
        "uz": "صَقْرٌ va دَانَةُ har kuni uyda.",
        "ar": "صَقْرٌ وَدَانَةُ فِي الْبَيْتِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (maydon / basseyn — muzakkar) va u klubda.",
        "ar": "هٰذَا مَلْعَبٌ وَهُوَ فِي النَّادِي."
      },
      {
        "id": 52,
        "uz": "Bu (maydon / basseyn — muannas) va u klubda.",
        "ar": "هٰذِهِ مَسْبَحٌ وَهِيَ فِي النَّادِي."
      },
      {
        "id": 53,
        "uz": "شُجَاعٌ (maydon / basseyn) va u juda yaxshi.",
        "ar": "شُجَاعٌ مَلْعَبٌ وَهُوَ كَبِيرٌ جِدًّا."
      },
      {
        "id": 54,
        "uz": "رَغَدُ (maydon / basseyn — muannas) va u klubda.",
        "ar": "رَغَدُ مَسْبَحٌ كَبِيرَةٌ فِي النَّادِي."
      },
      {
        "id": 55,
        "uz": "Men (maydon / basseyn — muzakkar), sen esa (jamoa / o'yinchi — muannas).",
        "ar": "أَنَا مَلْعَبٌ، وَأَنْتِ لَاعِبٌ."
      },
      {
        "id": 56,
        "uz": "U (yigit) klubda, u (qiz) ham klubda.",
        "ar": "هُوَ فِي النَّادِي، وَهِيَ فِي النَّادِي أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Bo'sh vaqtda — hikoyalar o'qiyman.",
        "ar": "فِي وَقْتِ الْفَرَاغِ أَقْرَأُ الْقِصَصَ."
      },
      {
        "id": 58,
        "uz": "Bu maydon / basseyn (muzakkar)mi? — Ha, bu maydon / basseyn.",
        "ar": "هَلْ هٰذَا مَلْعَبٌ؟ — نَعَمْ، هٰذَا مَلْعَبٌ."
      },
      {
        "id": 59,
        "uz": "U (qiz) jamoa / o'yinchimi? — Yo'q, u (maydon / basseyn).",
        "ar": "هَلْ هِيَ لَاعِبٌ؟ — لَا، هِيَ مَسْبَحٌ."
      },
      {
        "id": 60,
        "uz": "شُجَاعٌ va رَغَدُ har kuni klubda.",
        "ar": "شُجَاعٌ وَرَغَدُ فِي النَّادِي كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (jamoa / o'yinchi — muzakkar) va u o'yinda.",
        "ar": "هٰذَا فَرِيقٌ وَهُوَ فِي الْمُبَارَاةِ."
      },
      {
        "id": 62,
        "uz": "Bu (jamoa / o'yinchi — muannas) va u o'yinda.",
        "ar": "هٰذِهِ لَاعِبٌ وَهِيَ فِي الْمُبَارَاةِ."
      },
      {
        "id": 63,
        "uz": "بَطَلٌ (jamoa / o'yinchi) va u juda yaxshi.",
        "ar": "بَطَلٌ فَرِيقٌ وَهُوَ قَوِيٌّ جِدًّا."
      },
      {
        "id": 64,
        "uz": "مَيَّارُ (jamoa / o'yinchi — muannas) va u o'yinda.",
        "ar": "مَيَّارُ لَاعِبٌ قَوِيَّةٌ فِي الْمُبَارَاةِ."
      },
      {
        "id": 65,
        "uz": "Men (jamoa / o'yinchi — muzakkar), sen esa (hobbi / sport — muannas).",
        "ar": "أَنَا فَرِيقٌ، وَأَنْتِ رِيَاضَةٌ."
      },
      {
        "id": 66,
        "uz": "U (yigit) o'yinda, u (qiz) ham o'yinda.",
        "ar": "هُوَ فِي الْمُبَارَاةِ، وَهِيَ فِي الْمُبَارَاةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Shug'ullanaman — bog'da piyoda yurish sporti bilan.",
        "ar": "أُمَارِسُ رِيَاضَةَ الْمَشْيِ فِي الْحَدِيقَةِ."
      },
      {
        "id": 68,
        "uz": "Bu jamoa / o'yinchi (muzakkar)mi? — Ha, bu jamoa / o'yinchi.",
        "ar": "هَلْ هٰذَا فَرِيقٌ؟ — نَعَمْ، هٰذَا فَرِيقٌ."
      },
      {
        "id": 69,
        "uz": "U (qiz) hobbi / sportmi? — Yo'q, u (jamoa / o'yinchi).",
        "ar": "هَلْ هِيَ رِيَاضَةٌ؟ — لَا، هِيَ لَاعِبٌ."
      },
      {
        "id": 70,
        "uz": "بَطَلٌ va مَيَّارُ har kuni o'yinda.",
        "ar": "بَطَلٌ وَمَيَّارُ فِي الْمُبَارَاةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (hobbi / sport — muzakkar) va u bo'sh vaqtda.",
        "ar": "هٰذَا هِوَايَةٌ وَهُوَ فِي الْفَرَاغِ."
      },
      {
        "id": 72,
        "uz": "Bu (hobbi / sport — muannas) va u bo'sh vaqtda.",
        "ar": "هٰذِهِ رِيَاضَةٌ وَهِيَ فِي الْفَرَاغِ."
      },
      {
        "id": 73,
        "uz": "مَاهِرٌ (hobbi / sport) va u juda yaxshi.",
        "ar": "مَاهِرٌ هِوَايَةٌ وَهُوَ مُفَضَّلٌ جِدًّا."
      },
      {
        "id": 74,
        "uz": "سِدْرَةُ (hobbi / sport — muannas) va u bo'sh vaqtda.",
        "ar": "سِدْرَةُ رِيَاضَةٌ مُفَضَّلَةٌ فِي الْفَرَاغِ."
      },
      {
        "id": 75,
        "uz": "Men (hobbi / sport — muzakkar), sen esa (ot minish / piyoda yurish — muannas).",
        "ar": "أَنَا هِوَايَةٌ، وَأَنْتِ الْمَشْيُ."
      },
      {
        "id": 76,
        "uz": "U (yigit) bo'sh vaqtda, u (qiz) ham bo'sh vaqtda.",
        "ar": "هُوَ فِي الْفَرَاغِ، وَهِيَ فِي الْفَرَاغِ أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Jamoamiz g'alaba qozondi — o'yinda.",
        "ar": "فَازَ فَرِيقُنَا فِي الْمُبَارَاةِ."
      },
      {
        "id": 78,
        "uz": "Bu hobbi / sport (muzakkar)mi? — Ha, bu hobbi / sport.",
        "ar": "هَلْ هٰذَا هِوَايَةٌ؟ — نَعَمْ، هٰذَا هِوَايَةٌ."
      },
      {
        "id": 79,
        "uz": "U (qiz) ot minish / piyoda yurishmi? — Yo'q, u (hobbi / sport).",
        "ar": "هَلْ هِيَ الْمَشْيُ؟ — لَا، هِيَ رِيَاضَةٌ."
      },
      {
        "id": 80,
        "uz": "مَاهِرٌ va سِدْرَةُ har kuni bo'sh vaqtda.",
        "ar": "مَاهِرٌ وَسِدْرَةُ فِي الْفَرَاغِ كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (ot minish / piyoda yurish — muzakkar) va u ertalabda.",
        "ar": "هٰذَا رُكُوبُ الْخَيْلِ وَهُوَ فِي الصَّبَاحِ."
      },
      {
        "id": 82,
        "uz": "Bu (ot minish / piyoda yurish — muannas) va u ertalabda.",
        "ar": "هٰذِهِ الْمَشْيُ وَهِيَ فِي الصَّبَاحِ."
      },
      {
        "id": 83,
        "uz": "رِيَاضٌ (ot minish / piyoda yurish) va u juda yaxshi.",
        "ar": "رِيَاضٌ رُكُوبُ الْخَيْلِ وَهُوَ صِحِّيٌّ جِدًّا."
      },
      {
        "id": 84,
        "uz": "وَتِينُ (ot minish / piyoda yurish — muannas) va u ertalabda.",
        "ar": "وَتِينُ الْمَشْيُ صِحِّيَّةٌ فِي الصَّبَاحِ."
      },
      {
        "id": 85,
        "uz": "Men (ot minish / piyoda yurish — muzakkar), sen esa (musobaqa / bellashuv — muannas).",
        "ar": "أَنَا رُكُوبُ الْخَيْلِ، وَأَنْتِ مُسَابَقَةٌ."
      },
      {
        "id": 86,
        "uz": "U (yigit) ertalabda, u (qiz) ham ertalabda.",
        "ar": "هُوَ فِي الصَّبَاحِ، وَهِيَ فِي الصَّبَاحِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: O'rganishni xohlayman — ot minishni.",
        "ar": "أُرِيدُ أَنْ أَتَعَلَّمَ رُكُوبَ الْخَيْلِ."
      },
      {
        "id": 88,
        "uz": "Bu ot minish / piyoda yurish (muzakkar)mi? — Ha, bu ot minish / piyoda yurish.",
        "ar": "هَلْ هٰذَا رُكُوبُ الْخَيْلِ؟ — نَعَمْ، هٰذَا رُكُوبُ الْخَيْلِ."
      },
      {
        "id": 89,
        "uz": "U (qiz) musobaqa / bellashuvmi? — Yo'q, u (ot minish / piyoda yurish).",
        "ar": "هَلْ هِيَ مُسَابَقَةٌ؟ — لَا، هِيَ الْمَشْيُ."
      },
      {
        "id": 90,
        "uz": "رِيَاضٌ va وَتِينُ har kuni ertalabda.",
        "ar": "رِيَاضٌ وَوَتِينُ فِي الصَّبَاحِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (musobaqa / bellashuv — muzakkar) va u maydonda.",
        "ar": "هٰذَا مُبَارَاةٌ وَهُوَ فِي الْمَلْعَبِ."
      },
      {
        "id": 92,
        "uz": "Bu (musobaqa / bellashuv — muannas) va u maydonda.",
        "ar": "هٰذِهِ مُسَابَقَةٌ وَهِيَ فِي الْمَلْعَبِ."
      },
      {
        "id": 93,
        "uz": "نَشْأَتُ (musobaqa / bellashuv) va u juda yaxshi.",
        "ar": "نَشْأَتُ مُبَارَاةٌ وَهُوَ مُثِيرٌ جِدًّا."
      },
      {
        "id": 94,
        "uz": "أَلْمَى (musobaqa / bellashuv — muannas) va u maydonda.",
        "ar": "أَلْمَى مُسَابَقَةٌ مُثِيرَةٌ فِي الْمَلْعَبِ."
      },
      {
        "id": 95,
        "uz": "Men (musobaqa / bellashuv — muzakkar), sen esa (futbol / basketbol — muannas).",
        "ar": "أَنَا مُبَارَاةٌ، وَأَنْتِ كُرَةُ السَّلَّةِ."
      },
      {
        "id": 96,
        "uz": "U (yigit) maydonda, u (qiz) ham maydonda.",
        "ar": "هُوَ فِي الْمَلْعَبِ، وَهِيَ فِي الْمَلْعَبِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Sog'lom aql — sog'lom tanada.",
        "ar": "الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ."
      },
      {
        "id": 98,
        "uz": "Bu musobaqa / bellashuv (muzakkar)mi? — Ha, bu musobaqa / bellashuv.",
        "ar": "هَلْ هٰذَا مُبَارَاةٌ؟ — نَعَمْ، هٰذَا مُبَارَاةٌ."
      },
      {
        "id": 99,
        "uz": "U (qiz) futbol / basketbolmi? — Yo'q, u (musobaqa / bellashuv).",
        "ar": "هَلْ هِيَ كُرَةُ السَّلَّةِ؟ — لَا، هِيَ مُسَابَقَةٌ."
      },
      {
        "id": 100,
        "uz": "نَشْأَتُ va أَلْمَى har kuni maydonda.",
        "ar": "نَشْأَتُ وَأَلْمَى فِي الْمَلْعَبِ كُلَّ يَوْمٍ."
      }
    ]
  },
  "vahda_12": {
    "title": "12-vahda: الْبَرْنَامَجُ الْيَوْمِيُّ (Kundalik tartib)",
    "tests": [
      {
        "id": 1,
        "q": "هُوَ أَسْتَيْقِظُ ______ .",
        "options": [
          "مُبَكِّرًا",
          "مُبَكِّرًا",
          "أُصَلِّي",
          "أُنَظِّفُ"
        ],
        "correct": 0,
        "rule": "«أَسْتَيْقِظُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مُبَكِّرًا» bo'ladi."
      },
      {
        "id": 2,
        "q": "هِيَ أَنَامُ ______ .",
        "options": [
          "مُبَكِّرًا",
          "مُبَكِّرًا",
          "أَتَوَضَّأُ",
          "أُرتِّبُ"
        ],
        "correct": 1,
        "rule": "«أَنَامُ» muannas birlik bo'lgani uchun mos shakl «مُبَكِّرًا» tanlanadi."
      },
      {
        "id": 3,
        "q": "«أَسْتَيْقِظُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tahorat olaman / namoz o'qiyman",
          "tartiblayman / tozalayman",
          "uyg'onaman / uxlayman",
          "yuvaman / dazmollayman"
        ],
        "correct": 2,
        "rule": "«أَسْتَيْقِظُ» so'zining lug'aviy ma'nosi — «uyg'onaman / uxlayman»."
      },
      {
        "id": 4,
        "q": "______ أَنَامُ مُبَكِّرًا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَنَامُ مُبَكِّرًا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 5,
        "q": "______ أَسْتَيْقِظُ مُبَكِّرًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَسْتَيْقِظُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 6,
        "q": "______ أَنَامُ مُبَكِّرًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَنَامُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 7,
        "q": "اِسْمُهُ عَامِرٌ، وَهٰذَا ______ مُبَكِّرًا.",
        "options": [
          "أَنَامُ",
          "أَتَوَضَّأُ",
          "أَسْتَيْقِظُ",
          "مُبَكِّرًا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مُبَكِّرًا» muzakkar birlik bo'lgani uchun «أَسْتَيْقِظُ» so'zi mos keladi."
      },
      {
        "id": 8,
        "q": "عَامِرٌ وَفَاطِمَةُ فِي ______ .",
        "options": [
          "مُبَكِّرًا",
          "مُبَكِّرًا",
          "أَتَوَضَّأُ",
          "الصَّبَاحِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الصَّبَاحِ» (ertalab) keladi."
      },
      {
        "id": 9,
        "q": "«أَسْتَيْقِظُ مُبَكِّرًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "عِنْدَ صَلَاةِ الْفَجْرِ",
          "حَتَّى شُرُوقِ الشَّمْسِ",
          "قَبْلَ الذَّهَابِ إِلَى الْعَمَلِ",
          "بَعْدَ تَنَاوُلِ الْغَدَاءِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَسْتَيْقِظُ مُبَكِّرًا — عِنْدَ صَلَاةِ الْفَجْرِ» (Barvaqt uyg'onaman — bomdod namozida)."
      },
      {
        "id": 10,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَسْتَيْقِظُ مُبَكِّرًا",
          "أَنَامُ مُبَكِّرًا",
          "أَنَامُ مُبَكِّرًا",
          "هِيَ أَسْتَيْقِظُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَنَامُ» bilan muannas shakl «مُبَكِّرًا» to'g'ri moslashgan."
      },
      {
        "id": 11,
        "q": "هُوَ أَتَوَضَّأُ ______ .",
        "options": [
          "دَائِمًا",
          "دَائِمًا",
          "أُنَظِّفُ",
          "أَكْوِي"
        ],
        "correct": 0,
        "rule": "«أَتَوَضَّأُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «دَائِمًا» bo'ladi."
      },
      {
        "id": 12,
        "q": "هِيَ أُصَلِّي ______ .",
        "options": [
          "دَائِمًا",
          "دَائِمًا",
          "أُرتِّبُ",
          "أَغْسِلُ"
        ],
        "correct": 1,
        "rule": "«أُصَلِّي» muannas birlik bo'lgani uchun mos shakl «دَائِمًا» tanlanadi."
      },
      {
        "id": 13,
        "q": "«أَتَوَضَّأُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tartiblayman / tozalayman",
          "yuvaman / dazmollayman",
          "tahorat olaman / namoz o'qiyman",
          "tomosha qilaman / o'qiyman"
        ],
        "correct": 2,
        "rule": "«أَتَوَضَّأُ» so'zining lug'aviy ma'nosi — «tahorat olaman / namoz o'qiyman»."
      },
      {
        "id": 14,
        "q": "______ أُصَلِّي دَائِمًا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُصَلِّي دَائِمًا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 15,
        "q": "______ أَتَوَضَّأُ دَائِمًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَتَوَضَّأُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 16,
        "q": "______ أُصَلِّي دَائِمًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُصَلِّي» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 17,
        "q": "اِسْمُهُ غَانِمٌ، وَهٰذَا ______ دَائِمًا.",
        "options": [
          "أُصَلِّي",
          "أُرتِّبُ",
          "أَتَوَضَّأُ",
          "دَائِمًا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «دَائِمًا» muzakkar birlik bo'lgani uchun «أَتَوَضَّأُ» so'zi mos keladi."
      },
      {
        "id": 18,
        "q": "غَانِمٌ وَزَيْنَبُ فِي ______ .",
        "options": [
          "دَائِمًا",
          "دَائِمًا",
          "أُرتِّبُ",
          "الْمَسْجِدِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَسْجِدِ» (masjid) keladi."
      },
      {
        "id": 19,
        "q": "«أَقْرَأُ الْقُرْآنَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "حَتَّى شُرُوقِ الشَّمْسِ",
          "قَبْلَ الذَّهَابِ إِلَى الْعَمَلِ",
          "بَعْدَ تَنَاوُلِ الْغَدَاءِ",
          "لِلتَّسَوُّقِ بَعْدَ الظُّهْرِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَقْرَأُ الْقُرْآنَ — حَتَّى شُرُوقِ الشَّمْسِ» (Qur'on o'qiyman — quyosh chiqqunicha)."
      },
      {
        "id": 20,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَتَوَضَّأُ دَائِمًا",
          "أُصَلِّي دَائِمًا",
          "أُصَلِّي دَائِمًا",
          "هِيَ أَتَوَضَّأُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُصَلِّي» bilan muannas shakl «دَائِمًا» to'g'ri moslashgan."
      },
      {
        "id": 21,
        "q": "هُوَ أُرتِّبُ ______ .",
        "options": [
          "يَوْمِيًّا",
          "يَوْمِيًّا",
          "أَكْوِي",
          "أَقْرَأُ"
        ],
        "correct": 0,
        "rule": "«أُرتِّبُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «يَوْمِيًّا» bo'ladi."
      },
      {
        "id": 22,
        "q": "هِيَ أُنَظِّفُ ______ .",
        "options": [
          "يَوْمِيًّا",
          "يَوْمِيًّا",
          "أَغْسِلُ",
          "أُشَاهِدُ"
        ],
        "correct": 1,
        "rule": "«أُنَظِّفُ» muannas birlik bo'lgani uchun mos shakl «يَوْمِيًّا» tanlanadi."
      },
      {
        "id": 23,
        "q": "«أُرتِّبُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "yuvaman / dazmollayman",
          "tomosha qilaman / o'qiyman",
          "tartiblayman / tozalayman",
          "cho'malaman / kiyinaman"
        ],
        "correct": 2,
        "rule": "«أُرتِّبُ» so'zining lug'aviy ma'nosi — «tartiblayman / tozalayman»."
      },
      {
        "id": 24,
        "q": "______ أُنَظِّفُ يَوْمِيًّا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُنَظِّفُ يَوْمِيًّا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 25,
        "q": "______ أُرتِّبُ يَوْمِيًّا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أُرتِّبُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 26,
        "q": "______ أُنَظِّفُ يَوْمِيًّا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُنَظِّفُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 27,
        "q": "اِسْمُهُ خَالِدٌ، وَهٰذَا ______ يَوْمِيًّا.",
        "options": [
          "أُنَظِّفُ",
          "أَغْسِلُ",
          "أُرتِّبُ",
          "يَوْمِيًّا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «يَوْمِيًّا» muzakkar birlik bo'lgani uchun «أُرتِّبُ» so'zi mos keladi."
      },
      {
        "id": 28,
        "q": "خَالِدٌ وَمَرْيَمُ فِي ______ .",
        "options": [
          "يَوْمِيًّا",
          "يَوْمِيًّا",
          "أَغْسِلُ",
          "الْبَيْتِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْبَيْتِ» (uy) keladi."
      },
      {
        "id": 29,
        "q": "«أَكْوِي مَلَابِسِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "قَبْلَ الذَّهَابِ إِلَى الْعَمَلِ",
          "بَعْدَ تَنَاوُلِ الْغَدَاءِ",
          "لِلتَّسَوُّقِ بَعْدَ الظُّهْرِ",
          "وَنَتَحَدَّثُ فِي أُمُورِ الْحَيَاةِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَكْوِي مَلَابِسِي — قَبْلَ الذَّهَابِ إِلَى الْعَمَلِ» (Kiyimlarimni dazmollayman — ishga borishdan oldin)."
      },
      {
        "id": 30,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أُرتِّبُ يَوْمِيًّا",
          "أُنَظِّفُ يَوْمِيًّا",
          "أُنَظِّفُ يَوْمِيًّا",
          "هِيَ أُرتِّبُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُنَظِّفُ» bilan muannas shakl «يَوْمِيًّا» to'g'ri moslashgan."
      },
      {
        "id": 31,
        "q": "هُوَ أَغْسِلُ ______ .",
        "options": [
          "عَادَةً",
          "عَادَةً",
          "أَقْرَأُ",
          "أَرْتَدِي"
        ],
        "correct": 0,
        "rule": "«أَغْسِلُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «عَادَةً» bo'ladi."
      },
      {
        "id": 32,
        "q": "هِيَ أَكْوِي ______ .",
        "options": [
          "عَادَةً",
          "عَادَةً",
          "أُشَاهِدُ",
          "أَغْتَسِلُ"
        ],
        "correct": 1,
        "rule": "«أَكْوِي» muannas birlik bo'lgani uchun mos shakl «عَادَةً» tanlanadi."
      },
      {
        "id": 33,
        "q": "«أَغْسِلُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tomosha qilaman / o'qiyman",
          "cho'malaman / kiyinaman",
          "yuvaman / dazmollayman",
          "yordam beraman / tayyorlayman"
        ],
        "correct": 2,
        "rule": "«أَغْسِلُ» so'zining lug'aviy ma'nosi — «yuvaman / dazmollayman»."
      },
      {
        "id": 34,
        "q": "______ أَكْوِي عَادَةً.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَكْوِي عَادَةً» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 35,
        "q": "______ أَغْسِلُ عَادَةً.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَغْسِلُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 36,
        "q": "______ أَكْوِي عَادَةً.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَكْوِي» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 37,
        "q": "اِسْمُهُ مَحْمُودٌ، وَهٰذَا ______ عَادَةً.",
        "options": [
          "أَكْوِي",
          "أُشَاهِدُ",
          "أَغْسِلُ",
          "عَادَةً"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «عَادَةً» muzakkar birlik bo'lgani uchun «أَغْسِلُ» so'zi mos keladi."
      },
      {
        "id": 38,
        "q": "مَحْمُودٌ وَعَائِشَةُ فِي ______ .",
        "options": [
          "عَادَةً",
          "عَادَةً",
          "أُشَاهِدُ",
          "الْمَلَابِسِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَلَابِسِ» (kiyimlar) keladi."
      },
      {
        "id": 39,
        "q": "«أَغْسِلُ الْأَطْبَاقَ» iborasiga mos javob/davom qaysi?",
        "options": [
          "بَعْدَ تَنَاوُلِ الْغَدَاءِ",
          "لِلتَّسَوُّقِ بَعْدَ الظُّهْرِ",
          "وَنَتَحَدَّثُ فِي أُمُورِ الْحَيَاةِ",
          "الْعَاشِرَةِ مَسَاءً"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَغْسِلُ الْأَطْبَاقَ — بَعْدَ تَنَاوُلِ الْغَدَاءِ» (Idishlarni yuvaman — tushlikdan keyin)."
      },
      {
        "id": 40,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَغْسِلُ عَادَةً",
          "أَكْوِي عَادَةً",
          "أَكْوِي عَادَةً",
          "هِيَ أَغْسِلُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَكْوِي» bilan muannas shakl «عَادَةً» to'g'ri moslashgan."
      },
      {
        "id": 41,
        "q": "هُوَ أُشَاهِدُ ______ .",
        "options": [
          "أَحْيَانًا",
          "أَحْيَانًا",
          "أَرْتَدِي",
          "أُجَهِّزُ"
        ],
        "correct": 0,
        "rule": "«أُشَاهِدُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «أَحْيَانًا» bo'ladi."
      },
      {
        "id": 42,
        "q": "هِيَ أَقْرَأُ ______ .",
        "options": [
          "أَحْيَانًا",
          "أَحْيَانًا",
          "أَغْتَسِلُ",
          "أُسَاعِدُ"
        ],
        "correct": 1,
        "rule": "«أَقْرَأُ» muannas birlik bo'lgani uchun mos shakl «أَحْيَانًا» tanlanadi."
      },
      {
        "id": 43,
        "q": "«أُشَاهِدُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "cho'malaman / kiyinaman",
          "yordam beraman / tayyorlayman",
          "tomosha qilaman / o'qiyman",
          "tanovul qilaman / ichaman"
        ],
        "correct": 2,
        "rule": "«أُشَاهِدُ» so'zining lug'aviy ma'nosi — «tomosha qilaman / o'qiyman»."
      },
      {
        "id": 44,
        "q": "______ أَقْرَأُ أَحْيَانًا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَقْرَأُ أَحْيَانًا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 45,
        "q": "______ أُشَاهِدُ أَحْيَانًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أُشَاهِدُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 46,
        "q": "______ أَقْرَأُ أَحْيَانًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَقْرَأُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 47,
        "q": "اِسْمُهُ طَلْحَةُ، وَهٰذَا ______ أَحْيَانًا.",
        "options": [
          "أَقْرَأُ",
          "أَغْتَسِلُ",
          "أُشَاهِدُ",
          "أَحْيَانًا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «أَحْيَانًا» muzakkar birlik bo'lgani uchun «أُشَاهِدُ» so'zi mos keladi."
      },
      {
        "id": 48,
        "q": "طَلْحَةُ وَسُمَيَّةُ فِي ______ .",
        "options": [
          "أَحْيَانًا",
          "أَحْيَانًا",
          "أَغْتَسِلُ",
          "الْمَسَاءِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَسَاءِ» (kechqurun) keladi."
      },
      {
        "id": 49,
        "q": "«أَخْرُجُ إِلَى الْمَتْجَرِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "لِلتَّسَوُّقِ بَعْدَ الظُّهْرِ",
          "وَنَتَحَدَّثُ فِي أُمُورِ الْحَيَاةِ",
          "الْعَاشِرَةِ مَسَاءً",
          "وَيَنْتَهِي فِي الظُّهْرِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَخْرُجُ إِلَى الْمَتْجَرِ — لِلتَّسَوُّقِ بَعْدَ الظُّهْرِ» (Do'konga chiqaman — xarid qilish uchun peshindan keyin)."
      },
      {
        "id": 50,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أُشَاهِدُ أَحْيَانًا",
          "أَقْرَأُ أَحْيَانًا",
          "أَقْرَأُ أَحْيَانًا",
          "هِيَ أُشَاهِدُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَقْرَأُ» bilan muannas shakl «أَحْيَانًا» to'g'ri moslashgan."
      },
      {
        "id": 51,
        "q": "هُوَ أَغْتَسِلُ ______ .",
        "options": [
          "غَالِبًا",
          "غَالِبًا",
          "أُجَهِّزُ",
          "أَشْرَبُ"
        ],
        "correct": 0,
        "rule": "«أَغْتَسِلُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «غَالِبًا» bo'ladi."
      },
      {
        "id": 52,
        "q": "هِيَ أَرْتَدِي ______ .",
        "options": [
          "غَالِبًا",
          "غَالِبًا",
          "أُسَاعِدُ",
          "أَتَنَاوَلُ"
        ],
        "correct": 1,
        "rule": "«أَرْتَدِي» muannas birlik bo'lgani uchun mos shakl «غَالِبًا» tanlanadi."
      },
      {
        "id": 53,
        "q": "«أَغْتَسِلُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "yordam beraman / tayyorlayman",
          "tanovul qilaman / ichaman",
          "cho'malaman / kiyinaman",
          "boraman / qaytaman"
        ],
        "correct": 2,
        "rule": "«أَغْتَسِلُ» so'zining lug'aviy ma'nosi — «cho'malaman / kiyinaman»."
      },
      {
        "id": 54,
        "q": "______ أَرْتَدِي غَالِبًا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَرْتَدِي غَالِبًا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 55,
        "q": "______ أَغْتَسِلُ غَالِبًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَغْتَسِلُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 56,
        "q": "______ أَرْتَدِي غَالِبًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَرْتَدِي» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 57,
        "q": "اِسْمُهُ الزُّبَيْرُ، وَهٰذَا ______ غَالِبًا.",
        "options": [
          "أَرْتَدِي",
          "أُسَاعِدُ",
          "أَغْتَسِلُ",
          "غَالِبًا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «غَالِبًا» muzakkar birlik bo'lgani uchun «أَغْتَسِلُ» so'zi mos keladi."
      },
      {
        "id": 58,
        "q": "الزُّبَيْرُ وَخَوْلَةُ فِي ______ .",
        "options": [
          "غَالِبًا",
          "غَالِبًا",
          "أُسَاعِدُ",
          "الْحَمَّامِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْحَمَّامِ» (hammom) keladi."
      },
      {
        "id": 59,
        "q": "«نَجْلِسُ مَعًا» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَنَتَحَدَّثُ فِي أُمُورِ الْحَيَاةِ",
          "الْعَاشِرَةِ مَسَاءً",
          "وَيَنْتَهِي فِي الظُّهْرِ",
          "يَا صَدِيقِي الْعَزِيزَ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «نَجْلِسُ مَعًا — وَنَتَحَدَّثُ فِي أُمُورِ الْحَيَاةِ» (Birga o'tiramiz — va hayot ishlari haqida suhbatlashamiz)."
      },
      {
        "id": 60,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَغْتَسِلُ غَالِبًا",
          "أَرْتَدِي غَالِبًا",
          "أَرْتَدِي غَالِبًا",
          "هِيَ أَغْتَسِلُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَرْتَدِي» bilan muannas shakl «غَالِبًا» to'g'ri moslashgan."
      },
      {
        "id": 61,
        "q": "هُوَ أُسَاعِدُ ______ .",
        "options": [
          "بِسَعَادَةٍ",
          "بِسَعَادَةٍ",
          "أَشْرَبُ",
          "أَرْجِعُ"
        ],
        "correct": 0,
        "rule": "«أُسَاعِدُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «بِسَعَادَةٍ» bo'ladi."
      },
      {
        "id": 62,
        "q": "هِيَ أُجَهِّزُ ______ .",
        "options": [
          "بِسَعَادَةٍ",
          "بِسَعَادَةٍ",
          "أَتَنَاوَلُ",
          "أَذْهَبُ"
        ],
        "correct": 1,
        "rule": "«أُجَهِّزُ» muannas birlik bo'lgani uchun mos shakl «بِسَعَادَةٍ» tanlanadi."
      },
      {
        "id": 63,
        "q": "«أُسَاعِدُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "tanovul qilaman / ichaman",
          "boraman / qaytaman",
          "yordam beraman / tayyorlayman",
          "shug'ullanaman / o'tkazaman"
        ],
        "correct": 2,
        "rule": "«أُسَاعِدُ» so'zining lug'aviy ma'nosi — «yordam beraman / tayyorlayman»."
      },
      {
        "id": 64,
        "q": "______ أُجَهِّزُ بِسَعَادَةٍ.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أُجَهِّزُ بِسَعَادَةٍ» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 65,
        "q": "______ أُسَاعِدُ بِسَعَادَةٍ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أُسَاعِدُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 66,
        "q": "______ أُجَهِّزُ بِسَعَادَةٍ.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أُجَهِّزُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 67,
        "q": "اِسْمُهُ بَرَاءٌ، وَهٰذَا ______ بِسَعَادَةٍ.",
        "options": [
          "أُجَهِّزُ",
          "أَتَنَاوَلُ",
          "أُسَاعِدُ",
          "بِسَعَادَةٍ"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «بِسَعَادَةٍ» muzakkar birlik bo'lgani uchun «أُسَاعِدُ» so'zi mos keladi."
      },
      {
        "id": 68,
        "q": "بَرَاءٌ وَأَرْوَى فِي ______ .",
        "options": [
          "بِسَعَادَةٍ",
          "بِسَعَادَةٍ",
          "أَتَنَاوَلُ",
          "الْأُسْرَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْأُسْرَةِ» (oila) keladi."
      },
      {
        "id": 69,
        "q": "«أَنَامُ فِي السَّاعَةِ» iborasiga mos javob/davom qaysi?",
        "options": [
          "الْعَاشِرَةِ مَسَاءً",
          "وَيَنْتَهِي فِي الظُّهْرِ",
          "يَا صَدِيقِي الْعَزِيزَ",
          "بِشَكْلٍ مُنَظَّمٍ وَمُفِيدٍ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَنَامُ فِي السَّاعَةِ — الْعَاشِرَةِ مَسَاءً» (Uxlayman soat — o'nda kechqurun)."
      },
      {
        "id": 70,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أُسَاعِدُ بِسَعَادَةٍ",
          "أُجَهِّزُ بِسَعَادَةٍ",
          "أُجَهِّزُ بِسَعَادَةٍ",
          "هِيَ أُسَاعِدُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أُجَهِّزُ» bilan muannas shakl «بِسَعَادَةٍ» to'g'ri moslashgan."
      },
      {
        "id": 71,
        "q": "هُوَ أَتَنَاوَلُ ______ .",
        "options": [
          "مَعًا",
          "مَعًا",
          "أَرْجِعُ",
          "أَقْضِي"
        ],
        "correct": 0,
        "rule": "«أَتَنَاوَلُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَعًا» bo'ladi."
      },
      {
        "id": 72,
        "q": "هِيَ أَشْرَبُ ______ .",
        "options": [
          "مَعًا",
          "مَعًا",
          "أَذْهَبُ",
          "أُمَارِسُ"
        ],
        "correct": 1,
        "rule": "«أَشْرَبُ» muannas birlik bo'lgani uchun mos shakl «مَعًا» tanlanadi."
      },
      {
        "id": 73,
        "q": "«أَتَنَاوَلُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "boraman / qaytaman",
          "shug'ullanaman / o'tkazaman",
          "tanovul qilaman / ichaman",
          "uyg'onaman / uxlayman"
        ],
        "correct": 2,
        "rule": "«أَتَنَاوَلُ» so'zining lug'aviy ma'nosi — «tanovul qilaman / ichaman»."
      },
      {
        "id": 74,
        "q": "______ أَشْرَبُ مَعًا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَشْرَبُ مَعًا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 75,
        "q": "______ أَتَنَاوَلُ مَعًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَتَنَاوَلُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 76,
        "q": "______ أَشْرَبُ مَعًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَشْرَبُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 77,
        "q": "اِسْمُهُ مُعَاوِيَةُ، وَهٰذَا ______ مَعًا.",
        "options": [
          "أَشْرَبُ",
          "أَذْهَبُ",
          "أَتَنَاوَلُ",
          "مَعًا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَعًا» muzakkar birlik bo'lgani uchun «أَتَنَاوَلُ» so'zi mos keladi."
      },
      {
        "id": 78,
        "q": "مُعَاوِيَةُ وَجُمَانَةُ فِي ______ .",
        "options": [
          "مَعًا",
          "مَعًا",
          "أَذْهَبُ",
          "الْمَقْهَى"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْمَقْهَى» (qahvaxona) keladi."
      },
      {
        "id": 79,
        "q": "«يَبْدَأُ الدَّرْسُ» iborasiga mos javob/davom qaysi?",
        "options": [
          "وَيَنْتَهِي فِي الظُّهْرِ",
          "يَا صَدِيقِي الْعَزِيزَ",
          "بِشَكْلٍ مُنَظَّمٍ وَمُفِيدٍ",
          "عِنْدَ صَلَاةِ الْفَجْرِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «يَبْدَأُ الدَّرْسُ — وَيَنْتَهِي فِي الظُّهْرِ» (Dars boshlanadi — va peshinda tugaydi)."
      },
      {
        "id": 80,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَتَنَاوَلُ مَعًا",
          "أَشْرَبُ مَعًا",
          "أَشْرَبُ مَعًا",
          "هِيَ أَتَنَاوَلُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَشْرَبُ» bilan muannas shakl «مَعًا» to'g'ri moslashgan."
      },
      {
        "id": 81,
        "q": "هُوَ أَذْهَبُ ______ .",
        "options": [
          "مَسَاءً",
          "مَسَاءً",
          "أَقْضِي",
          "أَنَامُ"
        ],
        "correct": 0,
        "rule": "«أَذْهَبُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «مَسَاءً» bo'ladi."
      },
      {
        "id": 82,
        "q": "هِيَ أَرْجِعُ ______ .",
        "options": [
          "مَسَاءً",
          "مَسَاءً",
          "أُمَارِسُ",
          "أَسْتَيْقِظُ"
        ],
        "correct": 1,
        "rule": "«أَرْجِعُ» muannas birlik bo'lgani uchun mos shakl «مَسَاءً» tanlanadi."
      },
      {
        "id": 83,
        "q": "«أَذْهَبُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "shug'ullanaman / o'tkazaman",
          "uyg'onaman / uxlayman",
          "boraman / qaytaman",
          "tahorat olaman / namoz o'qiyman"
        ],
        "correct": 2,
        "rule": "«أَذْهَبُ» so'zining lug'aviy ma'nosi — «boraman / qaytaman»."
      },
      {
        "id": 84,
        "q": "______ أَرْجِعُ مَسَاءً.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَرْجِعُ مَسَاءً» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 85,
        "q": "______ أَذْهَبُ مَسَاءً.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أَذْهَبُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 86,
        "q": "______ أَرْجِعُ مَسَاءً.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَرْجِعُ» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 87,
        "q": "اِسْمُهُ سَعْدٌ، وَهٰذَا ______ مَسَاءً.",
        "options": [
          "أَرْجِعُ",
          "أُمَارِسُ",
          "أَذْهَبُ",
          "مَسَاءً"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «مَسَاءً» muzakkar birlik bo'lgani uchun «أَذْهَبُ» so'zi mos keladi."
      },
      {
        "id": 88,
        "q": "سَعْدٌ وَبَتُولُ فِي ______ .",
        "options": [
          "مَسَاءً",
          "مَسَاءً",
          "أُمَارِسُ",
          "الْعَمَلِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعَمَلِ» (ish) keladi."
      },
      {
        "id": 89,
        "q": "«عُطْلَةً سَعِيدَةً» iborasiga mos javob/davom qaysi?",
        "options": [
          "يَا صَدِيقِي الْعَزِيزَ",
          "بِشَكْلٍ مُنَظَّمٍ وَمُفِيدٍ",
          "عِنْدَ صَلَاةِ الْفَجْرِ",
          "حَتَّى شُرُوقِ الشَّمْسِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «عُطْلَةً سَعِيدَةً — يَا صَدِيقِي الْعَزِيزَ» (Yoqimli dam olish — ey aziz do'stim)."
      },
      {
        "id": 90,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أَذْهَبُ مَسَاءً",
          "أَرْجِعُ مَسَاءً",
          "أَرْجِعُ مَسَاءً",
          "هِيَ أَذْهَبُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَرْجِعُ» bilan muannas shakl «مَسَاءً» to'g'ri moslashgan."
      },
      {
        "id": 91,
        "q": "هُوَ أُمَارِسُ ______ .",
        "options": [
          "جَيِّدًا",
          "جَيِّدًا",
          "أَنَامُ",
          "أُصَلِّي"
        ],
        "correct": 0,
        "rule": "«أُمَارِسُ» muzakkar birlik bo'lgani uchun sifati/holi ham muzakkar «جَيِّدًا» bo'ladi."
      },
      {
        "id": 92,
        "q": "هِيَ أَقْضِي ______ .",
        "options": [
          "جَيِّدًا",
          "جَيِّدًا",
          "أَسْتَيْقِظُ",
          "أَتَوَضَّأُ"
        ],
        "correct": 1,
        "rule": "«أَقْضِي» muannas birlik bo'lgani uchun mos shakl «جَيِّدًا» tanlanadi."
      },
      {
        "id": 93,
        "q": "«أُمَارِسُ» so'zining o'zbekcha ma'nosi qaysi?",
        "options": [
          "uyg'onaman / uxlayman",
          "tahorat olaman / namoz o'qiyman",
          "shug'ullanaman / o'tkazaman",
          "tartiblayman / tozalayman"
        ],
        "correct": 2,
        "rule": "«أُمَارِسُ» so'zining lug'aviy ma'nosi — «shug'ullanaman / o'tkazaman»."
      },
      {
        "id": 94,
        "q": "______ أَقْضِي جَيِّدًا.",
        "options": [
          "هُوَ",
          "أَنْتَ",
          "أَنَا مُذَكَّرٌ",
          "هِيَ"
        ],
        "correct": 3,
        "rule": "«أَقْضِي جَيِّدًا» muannas bo'lgani uchun ega sifatida «هِيَ» olmoshi keladi."
      },
      {
        "id": 95,
        "q": "______ أُمَارِسُ جَيِّدًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "تِلْكَ",
          "هِيَ"
        ],
        "correct": 0,
        "rule": "«أُمَارِسُ» muzakkar birlik bo'lgani uchun yaqin ko'rsatish olmoshi «هٰذَا» ishlatiladi."
      },
      {
        "id": 96,
        "q": "______ أَقْضِي جَيِّدًا.",
        "options": [
          "هٰذَا",
          "هٰذِهِ",
          "ذٰلِكَ",
          "هُوَ"
        ],
        "correct": 1,
        "rule": "«أَقْضِي» muannas birlik bo'lgani uchun «هٰذِهِ» ko'rsatish olmoshi mos keladi."
      },
      {
        "id": 97,
        "q": "اِسْمُهُ عُبَيْدَةُ، وَهٰذَا ______ جَيِّدًا.",
        "options": [
          "أَقْضِي",
          "أَسْتَيْقِظُ",
          "أُمَارِسُ",
          "جَيِّدًا"
        ],
        "correct": 2,
        "rule": "«هٰذَا» va «جَيِّدًا» muzakkar birlik bo'lgani uchun «أُمَارِسُ» so'zi mos keladi."
      },
      {
        "id": 98,
        "q": "عُبَيْدَةُ وَرُقَيَّةُ فِي ______ .",
        "options": [
          "جَيِّدًا",
          "جَيِّدًا",
          "أَسْتَيْقِظُ",
          "الْعُطْلَةِ"
        ],
        "correct": 3,
        "rule": "«فِي» harfi jarridan keyin o'rin-joy bildiruvchi «الْعُطْلَةِ» (dam olish) keladi."
      },
      {
        "id": 99,
        "q": "«أَقْضِي وَقْتِي» iborasiga mos javob/davom qaysi?",
        "options": [
          "بِشَكْلٍ مُنَظَّمٍ وَمُفِيدٍ",
          "عِنْدَ صَلَاةِ الْفَجْرِ",
          "حَتَّى شُرُوقِ الشَّمْسِ",
          "قَبْلَ الذَّهَابِ إِلَى الْعَمَلِ"
        ],
        "correct": 0,
        "rule": "Darslik iborasi: «أَقْضِي وَقْتِي — بِشَكْلٍ مُنَظَّمٍ وَمُفِيدٍ» (Vaqtimni o'tkazaman — tartibli va foydali tarzda)."
      },
      {
        "id": 100,
        "q": "Qaysi birikmada jins mosligi TO'G'RI saqlangan?",
        "options": [
          "أُمَارِسُ جَيِّدًا",
          "أَقْضِي جَيِّدًا",
          "أَقْضِي جَيِّدًا",
          "هِيَ أُمَارِسُ"
        ],
        "correct": 1,
        "rule": "Muannas so'z «أَقْضِي» bilan muannas shakl «جَيِّدًا» to'g'ri moslashgan."
      }
    ],
    "translations": [
      {
        "id": 1,
        "uz": "Bu (uyg'onaman / uxlayman — muzakkar) va u ertalabda.",
        "ar": "هٰذَا أَسْتَيْقِظُ وَهُوَ فِي الصَّبَاحِ."
      },
      {
        "id": 2,
        "uz": "Bu (uyg'onaman / uxlayman — muannas) va u ertalabda.",
        "ar": "هٰذِهِ أَنَامُ وَهِيَ فِي الصَّبَاحِ."
      },
      {
        "id": 3,
        "uz": "عَامِرٌ (uyg'onaman / uxlayman) va u juda yaxshi.",
        "ar": "عَامِرٌ أَسْتَيْقِظُ وَهُوَ مُبَكِّرًا جِدًّا."
      },
      {
        "id": 4,
        "uz": "فَاطِمَةُ (uyg'onaman / uxlayman — muannas) va u ertalabda.",
        "ar": "فَاطِمَةُ أَنَامُ مُبَكِّرًا فِي الصَّبَاحِ."
      },
      {
        "id": 5,
        "uz": "Men (uyg'onaman / uxlayman — muzakkar), sen esa (tahorat olaman / namoz o'qiyman — muannas).",
        "ar": "أَنَا أَسْتَيْقِظُ، وَأَنْتِ أُصَلِّي."
      },
      {
        "id": 6,
        "uz": "U (yigit) ertalabda, u (qiz) ham ertalabda.",
        "ar": "هُوَ فِي الصَّبَاحِ، وَهِيَ فِي الصَّبَاحِ أَيْضًا."
      },
      {
        "id": 7,
        "uz": "Darslik iborasi: Barvaqt uyg'onaman — bomdod namozida.",
        "ar": "أَسْتَيْقِظُ مُبَكِّرًا عِنْدَ صَلَاةِ الْفَجْرِ."
      },
      {
        "id": 8,
        "uz": "Bu uyg'onaman / uxlayman (muzakkar)mi? — Ha, bu uyg'onaman / uxlayman.",
        "ar": "هَلْ هٰذَا أَسْتَيْقِظُ؟ — نَعَمْ، هٰذَا أَسْتَيْقِظُ."
      },
      {
        "id": 9,
        "uz": "U (qiz) tahorat olaman / namoz o'qiymanmi? — Yo'q, u (uyg'onaman / uxlayman).",
        "ar": "هَلْ هِيَ أُصَلِّي؟ — لَا، هِيَ أَنَامُ."
      },
      {
        "id": 10,
        "uz": "عَامِرٌ va فَاطِمَةُ har kuni ertalabda.",
        "ar": "عَامِرٌ وَفَاطِمَةُ فِي الصَّبَاحِ كُلَّ يَوْمٍ."
      },
      {
        "id": 11,
        "uz": "Bu (tahorat olaman / namoz o'qiyman — muzakkar) va u masjidda.",
        "ar": "هٰذَا أَتَوَضَّأُ وَهُوَ فِي الْمَسْجِدِ."
      },
      {
        "id": 12,
        "uz": "Bu (tahorat olaman / namoz o'qiyman — muannas) va u masjidda.",
        "ar": "هٰذِهِ أُصَلِّي وَهِيَ فِي الْمَسْجِدِ."
      },
      {
        "id": 13,
        "uz": "غَانِمٌ (tahorat olaman / namoz o'qiyman) va u juda yaxshi.",
        "ar": "غَانِمٌ أَتَوَضَّأُ وَهُوَ دَائِمًا جِدًّا."
      },
      {
        "id": 14,
        "uz": "زَيْنَبُ (tahorat olaman / namoz o'qiyman — muannas) va u masjidda.",
        "ar": "زَيْنَبُ أُصَلِّي دَائِمًا فِي الْمَسْجِدِ."
      },
      {
        "id": 15,
        "uz": "Men (tahorat olaman / namoz o'qiyman — muzakkar), sen esa (tartiblayman / tozalayman — muannas).",
        "ar": "أَنَا أَتَوَضَّأُ، وَأَنْتِ أُنَظِّفُ."
      },
      {
        "id": 16,
        "uz": "U (yigit) masjidda, u (qiz) ham masjidda.",
        "ar": "هُوَ فِي الْمَسْجِدِ، وَهِيَ فِي الْمَسْجِدِ أَيْضًا."
      },
      {
        "id": 17,
        "uz": "Darslik iborasi: Qur'on o'qiyman — quyosh chiqqunicha.",
        "ar": "أَقْرَأُ الْقُرْآنَ حَتَّى شُرُوقِ الشَّمْسِ."
      },
      {
        "id": 18,
        "uz": "Bu tahorat olaman / namoz o'qiyman (muzakkar)mi? — Ha, bu tahorat olaman / namoz o'qiyman.",
        "ar": "هَلْ هٰذَا أَتَوَضَّأُ؟ — نَعَمْ، هٰذَا أَتَوَضَّأُ."
      },
      {
        "id": 19,
        "uz": "U (qiz) tartiblayman / tozalaymanmi? — Yo'q, u (tahorat olaman / namoz o'qiyman).",
        "ar": "هَلْ هِيَ أُنَظِّفُ؟ — لَا، هِيَ أُصَلِّي."
      },
      {
        "id": 20,
        "uz": "غَانِمٌ va زَيْنَبُ har kuni masjidda.",
        "ar": "غَانِمٌ وَزَيْنَبُ فِي الْمَسْجِدِ كُلَّ يَوْمٍ."
      },
      {
        "id": 21,
        "uz": "Bu (tartiblayman / tozalayman — muzakkar) va u uyda.",
        "ar": "هٰذَا أُرتِّبُ وَهُوَ فِي الْبَيْتِ."
      },
      {
        "id": 22,
        "uz": "Bu (tartiblayman / tozalayman — muannas) va u uyda.",
        "ar": "هٰذِهِ أُنَظِّفُ وَهِيَ فِي الْبَيْتِ."
      },
      {
        "id": 23,
        "uz": "خَالِدٌ (tartiblayman / tozalayman) va u juda yaxshi.",
        "ar": "خَالِدٌ أُرتِّبُ وَهُوَ يَوْمِيًّا جِدًّا."
      },
      {
        "id": 24,
        "uz": "مَرْيَمُ (tartiblayman / tozalayman — muannas) va u uyda.",
        "ar": "مَرْيَمُ أُنَظِّفُ يَوْمِيًّا فِي الْبَيْتِ."
      },
      {
        "id": 25,
        "uz": "Men (tartiblayman / tozalayman — muzakkar), sen esa (yuvaman / dazmollayman — muannas).",
        "ar": "أَنَا أُرتِّبُ، وَأَنْتِ أَكْوِي."
      },
      {
        "id": 26,
        "uz": "U (yigit) uyda, u (qiz) ham uyda.",
        "ar": "هُوَ فِي الْبَيْتِ، وَهِيَ فِي الْبَيْتِ أَيْضًا."
      },
      {
        "id": 27,
        "uz": "Darslik iborasi: Kiyimlarimni dazmollayman — ishga borishdan oldin.",
        "ar": "أَكْوِي مَلَابِسِي قَبْلَ الذَّهَابِ إِلَى الْعَمَلِ."
      },
      {
        "id": 28,
        "uz": "Bu tartiblayman / tozalayman (muzakkar)mi? — Ha, bu tartiblayman / tozalayman.",
        "ar": "هَلْ هٰذَا أُرتِّبُ؟ — نَعَمْ، هٰذَا أُرتِّبُ."
      },
      {
        "id": 29,
        "uz": "U (qiz) yuvaman / dazmollaymanmi? — Yo'q, u (tartiblayman / tozalayman).",
        "ar": "هَلْ هِيَ أَكْوِي؟ — لَا، هِيَ أُنَظِّفُ."
      },
      {
        "id": 30,
        "uz": "خَالِدٌ va مَرْيَمُ har kuni uyda.",
        "ar": "خَالِدٌ وَمَرْيَمُ فِي الْبَيْتِ كُلَّ يَوْمٍ."
      },
      {
        "id": 31,
        "uz": "Bu (yuvaman / dazmollayman — muzakkar) va u kiyimlarda.",
        "ar": "هٰذَا أَغْسِلُ وَهُوَ فِي الْمَلَابِسِ."
      },
      {
        "id": 32,
        "uz": "Bu (yuvaman / dazmollayman — muannas) va u kiyimlarda.",
        "ar": "هٰذِهِ أَكْوِي وَهِيَ فِي الْمَلَابِسِ."
      },
      {
        "id": 33,
        "uz": "مَحْمُودٌ (yuvaman / dazmollayman) va u juda yaxshi.",
        "ar": "مَحْمُودٌ أَغْسِلُ وَهُوَ عَادَةً جِدًّا."
      },
      {
        "id": 34,
        "uz": "عَائِشَةُ (yuvaman / dazmollayman — muannas) va u kiyimlarda.",
        "ar": "عَائِشَةُ أَكْوِي عَادَةً فِي الْمَلَابِسِ."
      },
      {
        "id": 35,
        "uz": "Men (yuvaman / dazmollayman — muzakkar), sen esa (tomosha qilaman / o'qiyman — muannas).",
        "ar": "أَنَا أَغْسِلُ، وَأَنْتِ أَقْرَأُ."
      },
      {
        "id": 36,
        "uz": "U (yigit) kiyimlarda, u (qiz) ham kiyimlarda.",
        "ar": "هُوَ فِي الْمَلَابِسِ، وَهِيَ فِي الْمَلَابِسِ أَيْضًا."
      },
      {
        "id": 37,
        "uz": "Darslik iborasi: Idishlarni yuvaman — tushlikdan keyin.",
        "ar": "أَغْسِلُ الْأَطْبَاقَ بَعْدَ تَنَاوُلِ الْغَدَاءِ."
      },
      {
        "id": 38,
        "uz": "Bu yuvaman / dazmollayman (muzakkar)mi? — Ha, bu yuvaman / dazmollayman.",
        "ar": "هَلْ هٰذَا أَغْسِلُ؟ — نَعَمْ، هٰذَا أَغْسِلُ."
      },
      {
        "id": 39,
        "uz": "U (qiz) tomosha qilaman / o'qiymanmi? — Yo'q, u (yuvaman / dazmollayman).",
        "ar": "هَلْ هِيَ أَقْرَأُ؟ — لَا، هِيَ أَكْوِي."
      },
      {
        "id": 40,
        "uz": "مَحْمُودٌ va عَائِشَةُ har kuni kiyimlarda.",
        "ar": "مَحْمُودٌ وَعَائِشَةُ فِي الْمَلَابِسِ كُلَّ يَوْمٍ."
      },
      {
        "id": 41,
        "uz": "Bu (tomosha qilaman / o'qiyman — muzakkar) va u kechqurunda.",
        "ar": "هٰذَا أُشَاهِدُ وَهُوَ فِي الْمَسَاءِ."
      },
      {
        "id": 42,
        "uz": "Bu (tomosha qilaman / o'qiyman — muannas) va u kechqurunda.",
        "ar": "هٰذِهِ أَقْرَأُ وَهِيَ فِي الْمَسَاءِ."
      },
      {
        "id": 43,
        "uz": "طَلْحَةُ (tomosha qilaman / o'qiyman) va u juda yaxshi.",
        "ar": "طَلْحَةُ أُشَاهِدُ وَهُوَ أَحْيَانًا جِدًّا."
      },
      {
        "id": 44,
        "uz": "سُمَيَّةُ (tomosha qilaman / o'qiyman — muannas) va u kechqurunda.",
        "ar": "سُمَيَّةُ أَقْرَأُ أَحْيَانًا فِي الْمَسَاءِ."
      },
      {
        "id": 45,
        "uz": "Men (tomosha qilaman / o'qiyman — muzakkar), sen esa (cho'malaman / kiyinaman — muannas).",
        "ar": "أَنَا أُشَاهِدُ، وَأَنْتِ أَرْتَدِي."
      },
      {
        "id": 46,
        "uz": "U (yigit) kechqurunda, u (qiz) ham kechqurunda.",
        "ar": "هُوَ فِي الْمَسَاءِ، وَهِيَ فِي الْمَسَاءِ أَيْضًا."
      },
      {
        "id": 47,
        "uz": "Darslik iborasi: Do'konga chiqaman — xarid qilish uchun peshindan keyin.",
        "ar": "أَخْرُجُ إِلَى الْمَتْجَرِ لِلتَّسَوُّقِ بَعْدَ الظُّهْرِ."
      },
      {
        "id": 48,
        "uz": "Bu tomosha qilaman / o'qiyman (muzakkar)mi? — Ha, bu tomosha qilaman / o'qiyman.",
        "ar": "هَلْ هٰذَا أُشَاهِدُ؟ — نَعَمْ، هٰذَا أُشَاهِدُ."
      },
      {
        "id": 49,
        "uz": "U (qiz) cho'malaman / kiyinamanmi? — Yo'q, u (tomosha qilaman / o'qiyman).",
        "ar": "هَلْ هِيَ أَرْتَدِي؟ — لَا، هِيَ أَقْرَأُ."
      },
      {
        "id": 50,
        "uz": "طَلْحَةُ va سُمَيَّةُ har kuni kechqurunda.",
        "ar": "طَلْحَةُ وَسُمَيَّةُ فِي الْمَسَاءِ كُلَّ يَوْمٍ."
      },
      {
        "id": 51,
        "uz": "Bu (cho'malaman / kiyinaman — muzakkar) va u hammomda.",
        "ar": "هٰذَا أَغْتَسِلُ وَهُوَ فِي الْحَمَّامِ."
      },
      {
        "id": 52,
        "uz": "Bu (cho'malaman / kiyinaman — muannas) va u hammomda.",
        "ar": "هٰذِهِ أَرْتَدِي وَهِيَ فِي الْحَمَّامِ."
      },
      {
        "id": 53,
        "uz": "الزُّبَيْرُ (cho'malaman / kiyinaman) va u juda yaxshi.",
        "ar": "الزُّبَيْرُ أَغْتَسِلُ وَهُوَ غَالِبًا جِدًّا."
      },
      {
        "id": 54,
        "uz": "خَوْلَةُ (cho'malaman / kiyinaman — muannas) va u hammomda.",
        "ar": "خَوْلَةُ أَرْتَدِي غَالِبًا فِي الْحَمَّامِ."
      },
      {
        "id": 55,
        "uz": "Men (cho'malaman / kiyinaman — muzakkar), sen esa (yordam beraman / tayyorlayman — muannas).",
        "ar": "أَنَا أَغْتَسِلُ، وَأَنْتِ أُجَهِّزُ."
      },
      {
        "id": 56,
        "uz": "U (yigit) hammomda, u (qiz) ham hammomda.",
        "ar": "هُوَ فِي الْحَمَّامِ، وَهِيَ فِي الْحَمَّامِ أَيْضًا."
      },
      {
        "id": 57,
        "uz": "Darslik iborasi: Birga o'tiramiz — va hayot ishlari haqida suhbatlashamiz.",
        "ar": "نَجْلِسُ مَعًا وَنَتَحَدَّثُ فِي أُمُورِ الْحَيَاةِ."
      },
      {
        "id": 58,
        "uz": "Bu cho'malaman / kiyinaman (muzakkar)mi? — Ha, bu cho'malaman / kiyinaman.",
        "ar": "هَلْ هٰذَا أَغْتَسِلُ؟ — نَعَمْ، هٰذَا أَغْتَسِلُ."
      },
      {
        "id": 59,
        "uz": "U (qiz) yordam beraman / tayyorlaymanmi? — Yo'q, u (cho'malaman / kiyinaman).",
        "ar": "هَلْ هِيَ أُجَهِّزُ؟ — لَا، هِيَ أَرْتَدِي."
      },
      {
        "id": 60,
        "uz": "الزُّبَيْرُ va خَوْلَةُ har kuni hammomda.",
        "ar": "الزُّبَيْرُ وَخَوْلَةُ فِي الْحَمَّامِ كُلَّ يَوْمٍ."
      },
      {
        "id": 61,
        "uz": "Bu (yordam beraman / tayyorlayman — muzakkar) va u oilada.",
        "ar": "هٰذَا أُسَاعِدُ وَهُوَ فِي الْأُسْرَةِ."
      },
      {
        "id": 62,
        "uz": "Bu (yordam beraman / tayyorlayman — muannas) va u oilada.",
        "ar": "هٰذِهِ أُجَهِّزُ وَهِيَ فِي الْأُسْرَةِ."
      },
      {
        "id": 63,
        "uz": "بَرَاءٌ (yordam beraman / tayyorlayman) va u juda yaxshi.",
        "ar": "بَرَاءٌ أُسَاعِدُ وَهُوَ بِسَعَادَةٍ جِدًّا."
      },
      {
        "id": 64,
        "uz": "أَرْوَى (yordam beraman / tayyorlayman — muannas) va u oilada.",
        "ar": "أَرْوَى أُجَهِّزُ بِسَعَادَةٍ فِي الْأُسْرَةِ."
      },
      {
        "id": 65,
        "uz": "Men (yordam beraman / tayyorlayman — muzakkar), sen esa (tanovul qilaman / ichaman — muannas).",
        "ar": "أَنَا أُسَاعِدُ، وَأَنْتِ أَشْرَبُ."
      },
      {
        "id": 66,
        "uz": "U (yigit) oilada, u (qiz) ham oilada.",
        "ar": "هُوَ فِي الْأُسْرَةِ، وَهِيَ فِي الْأُسْرَةِ أَيْضًا."
      },
      {
        "id": 67,
        "uz": "Darslik iborasi: Uxlayman soat — o'nda kechqurun.",
        "ar": "أَنَامُ فِي السَّاعَةِ الْعَاشِرَةِ مَسَاءً."
      },
      {
        "id": 68,
        "uz": "Bu yordam beraman / tayyorlayman (muzakkar)mi? — Ha, bu yordam beraman / tayyorlayman.",
        "ar": "هَلْ هٰذَا أُسَاعِدُ؟ — نَعَمْ، هٰذَا أُسَاعِدُ."
      },
      {
        "id": 69,
        "uz": "U (qiz) tanovul qilaman / ichamanmi? — Yo'q, u (yordam beraman / tayyorlayman).",
        "ar": "هَلْ هِيَ أَشْرَبُ؟ — لَا، هِيَ أُجَهِّزُ."
      },
      {
        "id": 70,
        "uz": "بَرَاءٌ va أَرْوَى har kuni oilada.",
        "ar": "بَرَاءٌ وَأَرْوَى فِي الْأُسْرَةِ كُلَّ يَوْمٍ."
      },
      {
        "id": 71,
        "uz": "Bu (tanovul qilaman / ichaman — muzakkar) va u qahvaxonada.",
        "ar": "هٰذَا أَتَنَاوَلُ وَهُوَ فِي الْمَقْهَى."
      },
      {
        "id": 72,
        "uz": "Bu (tanovul qilaman / ichaman — muannas) va u qahvaxonada.",
        "ar": "هٰذِهِ أَشْرَبُ وَهِيَ فِي الْمَقْهَى."
      },
      {
        "id": 73,
        "uz": "مُعَاوِيَةُ (tanovul qilaman / ichaman) va u juda yaxshi.",
        "ar": "مُعَاوِيَةُ أَتَنَاوَلُ وَهُوَ مَعًا جِدًّا."
      },
      {
        "id": 74,
        "uz": "جُمَانَةُ (tanovul qilaman / ichaman — muannas) va u qahvaxonada.",
        "ar": "جُمَانَةُ أَشْرَبُ مَعًا فِي الْمَقْهَى."
      },
      {
        "id": 75,
        "uz": "Men (tanovul qilaman / ichaman — muzakkar), sen esa (boraman / qaytaman — muannas).",
        "ar": "أَنَا أَتَنَاوَلُ، وَأَنْتِ أَرْجِعُ."
      },
      {
        "id": 76,
        "uz": "U (yigit) qahvaxonada, u (qiz) ham qahvaxonada.",
        "ar": "هُوَ فِي الْمَقْهَى، وَهِيَ فِي الْمَقْهَى أَيْضًا."
      },
      {
        "id": 77,
        "uz": "Darslik iborasi: Dars boshlanadi — va peshinda tugaydi.",
        "ar": "يَبْدَأُ الدَّرْسُ وَيَنْتَهِي فِي الظُّهْرِ."
      },
      {
        "id": 78,
        "uz": "Bu tanovul qilaman / ichaman (muzakkar)mi? — Ha, bu tanovul qilaman / ichaman.",
        "ar": "هَلْ هٰذَا أَتَنَاوَلُ؟ — نَعَمْ، هٰذَا أَتَنَاوَلُ."
      },
      {
        "id": 79,
        "uz": "U (qiz) boraman / qaytamanmi? — Yo'q, u (tanovul qilaman / ichaman).",
        "ar": "هَلْ هِيَ أَرْجِعُ؟ — لَا، هِيَ أَشْرَبُ."
      },
      {
        "id": 80,
        "uz": "مُعَاوِيَةُ va جُمَانَةُ har kuni qahvaxonada.",
        "ar": "مُعَاوِيَةُ وَجُمَانَةُ فِي الْمَقْهَى كُلَّ يَوْمٍ."
      },
      {
        "id": 81,
        "uz": "Bu (boraman / qaytaman — muzakkar) va u ishda.",
        "ar": "هٰذَا أَذْهَبُ وَهُوَ فِي الْعَمَلِ."
      },
      {
        "id": 82,
        "uz": "Bu (boraman / qaytaman — muannas) va u ishda.",
        "ar": "هٰذِهِ أَرْجِعُ وَهِيَ فِي الْعَمَلِ."
      },
      {
        "id": 83,
        "uz": "سَعْدٌ (boraman / qaytaman) va u juda yaxshi.",
        "ar": "سَعْدٌ أَذْهَبُ وَهُوَ مَسَاءً جِدًّا."
      },
      {
        "id": 84,
        "uz": "بَتُولُ (boraman / qaytaman — muannas) va u ishda.",
        "ar": "بَتُولُ أَرْجِعُ مَسَاءً فِي الْعَمَلِ."
      },
      {
        "id": 85,
        "uz": "Men (boraman / qaytaman — muzakkar), sen esa (shug'ullanaman / o'tkazaman — muannas).",
        "ar": "أَنَا أَذْهَبُ، وَأَنْتِ أَقْضِي."
      },
      {
        "id": 86,
        "uz": "U (yigit) ishda, u (qiz) ham ishda.",
        "ar": "هُوَ فِي الْعَمَلِ، وَهِيَ فِي الْعَمَلِ أَيْضًا."
      },
      {
        "id": 87,
        "uz": "Darslik iborasi: Yoqimli dam olish — ey aziz do'stim.",
        "ar": "عُطْلَةً سَعِيدَةً يَا صَدِيقِي الْعَزِيزَ."
      },
      {
        "id": 88,
        "uz": "Bu boraman / qaytaman (muzakkar)mi? — Ha, bu boraman / qaytaman.",
        "ar": "هَلْ هٰذَا أَذْهَبُ؟ — نَعَمْ، هٰذَا أَذْهَبُ."
      },
      {
        "id": 89,
        "uz": "U (qiz) shug'ullanaman / o'tkazamanmi? — Yo'q, u (boraman / qaytaman).",
        "ar": "هَلْ هِيَ أَقْضِي؟ — لَا، هِيَ أَرْجِعُ."
      },
      {
        "id": 90,
        "uz": "سَعْدٌ va بَتُولُ har kuni ishda.",
        "ar": "سَعْدٌ وَبَتُولُ فِي الْعَمَلِ كُلَّ يَوْمٍ."
      },
      {
        "id": 91,
        "uz": "Bu (shug'ullanaman / o'tkazaman — muzakkar) va u dam olishda.",
        "ar": "هٰذَا أُمَارِسُ وَهُوَ فِي الْعُطْلَةِ."
      },
      {
        "id": 92,
        "uz": "Bu (shug'ullanaman / o'tkazaman — muannas) va u dam olishda.",
        "ar": "هٰذِهِ أَقْضِي وَهِيَ فِي الْعُطْلَةِ."
      },
      {
        "id": 93,
        "uz": "عُبَيْدَةُ (shug'ullanaman / o'tkazaman) va u juda yaxshi.",
        "ar": "عُبَيْدَةُ أُمَارِسُ وَهُوَ جَيِّدًا جِدًّا."
      },
      {
        "id": 94,
        "uz": "رُقَيَّةُ (shug'ullanaman / o'tkazaman — muannas) va u dam olishda.",
        "ar": "رُقَيَّةُ أَقْضِي جَيِّدًا فِي الْعُطْلَةِ."
      },
      {
        "id": 95,
        "uz": "Men (shug'ullanaman / o'tkazaman — muzakkar), sen esa (uyg'onaman / uxlayman — muannas).",
        "ar": "أَنَا أُمَارِسُ، وَأَنْتِ أَنَامُ."
      },
      {
        "id": 96,
        "uz": "U (yigit) dam olishda, u (qiz) ham dam olishda.",
        "ar": "هُوَ فِي الْعُطْلَةِ، وَهِيَ فِي الْعُطْلَةِ أَيْضًا."
      },
      {
        "id": 97,
        "uz": "Darslik iborasi: Vaqtimni o'tkazaman — tartibli va foydali tarzda.",
        "ar": "أَقْضِي وَقْتِي بِشَكْلٍ مُنَظَّمٍ وَمُفِيدٍ."
      },
      {
        "id": 98,
        "uz": "Bu shug'ullanaman / o'tkazaman (muzakkar)mi? — Ha, bu shug'ullanaman / o'tkazaman.",
        "ar": "هَلْ هٰذَا أُمَارِسُ؟ — نَعَمْ، هٰذَا أُمَارِسُ."
      },
      {
        "id": 99,
        "uz": "U (qiz) uyg'onaman / uxlaymanmi? — Yo'q, u (shug'ullanaman / o'tkazaman).",
        "ar": "هَلْ هِيَ أَنَامُ؟ — لَا، هِيَ أَقْضِي."
      },
      {
        "id": 100,
        "uz": "عُبَيْدَةُ va رُقَيَّةُ har kuni dam olishda.",
        "ar": "عُبَيْدَةُ وَرُقَيَّةُ فِي الْعُطْلَةِ كُلَّ يَوْمٍ."
      }
    ]
  }
};
// Index.html bilan to'liq moslashuvchi massiv (VAHDALAR / DATA / APP_DATA)
const VAHDALAR = Object.keys(MANHAJ_A1_DB)
  .sort((a, b) => Number(a.replace("vahda_", "")) - Number(b.replace("vahda_", "")))
  .map((key, index) => {
    const item = MANHAJ_A1_DB[key];
    const num = Number(key.replace("vahda_", "")) || (index + 1);
    const fullTitle = item.title || "";
    const match = fullTitle.match(/^\d+-vahda:\s*(.+?)\s*\((.+)\)\s*$/);
    const arTitle = match ? match[1].trim() : "";
    const uzTitle = match ? match[2].trim() : fullTitle;

    return {
      id: num,
      ar: arTitle,
      uz: uzTitle,
      title: fullTitle,
      tests: Array.isArray(item.tests) ? item.tests : [],
      translations: Array.isArray(item.translations) ? item.translations : []
    };
  });

const DATA = VAHDALAR;
window.APP_DATA = VAHDALAR;
