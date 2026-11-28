const MANHAJ_DATA = {
  levels: [
    {
      id: "a1",
      code: "A1",
      stageUz: "Boshlang'ich 1",
      stageAr: "المبتدئ الأول",
      gradient: "linear-gradient(135deg, #8b1e24 0%, #c0392b 100%)",
      description: "Kundalik hayotda eng kerakli asosiy so‘zlar. Kartochkalar, test va qisqa gaplar orqali faol yodlanadi.",
      units: [
        {
          id: "u1",
          titleUz: "Tanishuv va salomlashish",
          titleAr: "التَّعَارُفُ وَالتَّحِيَّةُ",
          vocabulary: [
            { ar: "السَّلَامُ عَلَيْكُمْ", uz: "Assalomu alaykum", exampleAr: "السَّلَامُ عَلَيْكُمْ يَا أَخِي" },
            { ar: "اسْمِي", uz: "Mening ismim", exampleAr: "اسْمِي أَحْمَدُ، وَمَا اسْمُكَ؟" },
            { ar: "طَالِبٌ", uz: "Talaba (o‘g‘il bola)", exampleAr: "أَنَا طَالِبٌ فِي الْجَامِعَةِ" }
          ],
          quizzes: [
            {
              question: "«Mening ismim» so‘zining arabcha tarjimasi qaysi?",
              options: ["اسْمُكَ", "اسْمِي", "اسْمُهُ", "طَالِبٌ"],
              answerIndex: 1,
              explanation: "«اسْمِي» — oxiridagi «ي» egalik qo‘shimchasi (mening) ma’nosini beradi."
            }
          ],
          translations: [
            { uz: "Men universitetda talabaman.", ar: "أَنَا طَالِبٌ فِي الْجَامِعَةِ." }
          ]
        },
        {
          id: "u2",
          titleUz: "Oila va qarindoshlar",
          titleAr: "الْأُسْرَةُ وَالْأَقَارِبُ",
          vocabulary: [
            { ar: "أَبٌ", uz: "Ota", exampleAr: "هَذَا أَبِي، هُوَ مُهَنْدِسٌ" },
            { ar: "أُمٌّ", uz: "Ona", exampleAr: "هَذِهِ أُمِّي، هِيَ مُعَلِّمَةٌ" }
          ],
          quizzes: [
            {
              question: "«Ona» so‘zi arab tilida qanday aytiladi?",
              options: ["أَخٌ", "أُخْتٌ", "أُمٌّ", "جَدٌّ"],
              answerIndex: 2,
              explanation: "«أُمٌّ» — ona degan ma’noni anglatadi."
            }
          ],
          translations: [
            { uz: "Bu mening otam, u muhandis.", ar: "هَذَا أَبِي، هُوَ مُهَنْدِسٌ." }
          ]
        }
      ]
    },
    {
      id: "a2",
      code: "A2",
      stageUz: "Boshlang'ich 2",
      stageAr: "المبتدئ الثاني",
      gradient: "linear-gradient(135deg, #103778 0%, #1d5bb8 100%)",
      description: "Muloqot uchun zarur bo‘lgan so‘z boyligi. So‘zlar gap va qisqa matnlar ichida to‘g‘ri joyga qo‘yib yodlanadi.",
      units: [
        {
          id: "u1",
          titleUz: "Kundalik tartib va vaqt",
          titleAr: "الْحَيَاةُ الْيَوْمِيَّةُ",
          vocabulary: [
            { ar: "أَسْتَيْقِظُ", uz: "Uyg‘onaman", exampleAr: "أَسْتَيْقِظُ فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا" },
            { ar: "مُبَكِّرًا", uz: "Erta, barvaqt", exampleAr: "أَذْهَبُ إِلَى الْجَامِعَةِ مُبَكِّرًا" }
          ],
          quizzes: [
            {
              question: "«أَسْتَيْقِظُ» fe’lining ma’nosi nima?",
              options: ["Uxlayman", "Uyg‘onaman", "O‘qiyman", "Yozaman"],
              answerIndex: 1,
              explanation: "«أَسْتَيْقِظُ» — men uyg‘onaman (hozirgi-kelasi zamon)."
            }
          ],
          translations: [
            { uz: "Har kuni ertalab soat yettida universitetga boraman.", ar: "أَذْهَبُ إِلَى الْجَامِعَةِ كُلَّ صَبَاحٍ فِي السَّاعَةِ السَّابِعَةِ." }
          ]
        }
      ]
    },
    {
      id: "b1",
      code: "B1",
      stageUz: "O'rta 1",
      stageAr: "المتوسط الأول",
      gradient: "linear-gradient(135deg, #4e342e 0%, #8d6e63 100%)",
      description: "Erkin fikr bildirish uchun eng kerakli so‘zlar. Matn va gap tuzish orqali faol yodlanadi.",
      units: [
        {
          id: "u1",
          titleUz: "Ta’lim va mutolaa",
          titleAr: "التَّعْلِيمُ وَالْمُطَالَعَةُ",
          vocabulary: [
            { ar: "اسْتَعَارَ", uz: "Qarzga / vaqtincha oldi", exampleAr: "اسْتَعَارَتِ الطَّالِبَةُ كِتَابَيْنِ مِنَ الْمَكْتَبَةِ" }
          ],
          quizzes: [
            {
              question: "Kutubxonadan kitob olish fe’li qaysi?",
              options: ["بَاعَ", "اسْتَعَارَ", "نَسِيَ", "تَرَكَ"],
              answerIndex: 1,
              explanation: "«اسْتَعَارَ» — vaqtincha foydalanishga (kutubxonadan) olmoq."
            }
          ],
          translations: [
            { uz: "Talaba qiz kutubxonadan ikkita yangi kitob oldi.", ar: "اسْتَعَارَتِ الطَّالِبَةُ كِتَابَيْنِ جَدِيدَيْنِ مِنَ الْمَكْتَبَةِ." }
          ]
        }
      ]
    },
    {
      id: "b2",
      code: "B2",
      stageUz: "O'rta 2",
      stageAr: "المتوسط الثاني",
      gradient: "linear-gradient(135deg, #2b7a78 0%, #52b2bf 100%)",
      description: "Murakkab mavzular uchun so‘z va iboralar. Matn tahlili va xatoni topish mashqlari bilan mustahkamlanadi.",
      units: [
        {
          id: "u1",
          titleUz: "Insoniy fazilatlar",
          titleAr: "الصِّفَاتُ الْبَاطِنِيَّةُ",
          vocabulary: [
            { ar: "طَمُوحٌ", uz: "Intiluvchan, yuksak maqsadli", exampleAr: "الشَّابُّ الطَّمُوحُ يَسْعَى إِلَى النَّجَاحِ" },
            { ar: "مُتَفَهِّمٌ", uz: "Tushunadigan, mulohazali", exampleAr: "الْمُعَلِّمُ الْمُتَفَهِّمُ يُسَاعِدُ طُلَّابَهُ" }
          ],
          quizzes: [
            {
              question: "«Intiluvchan» sifatining arabcha muqobili qaysi?",
              options: ["أَنَانِيٌّ", "طَمُوحٌ", "حَقُودٌ", "نَمَّامٌ"],
              answerIndex: 1,
              explanation: "«طَمُوحٌ» — yuksak marralarni ko‘zlovchi, intiluvchan."
            }
          ],
          translations: [
            { uz: "Intiluvchan yigit muvaffaqiyatga erishish uchun harakat qiladi.", ar: "الشَّابُّ الطَّمُوحُ يَسْعَى إِلَى تَحْقِيقِ النَّجَاحِ." }
          ]
        }
      ]
    },
    {
      id: "c1",
      code: "C1",
      stageUz: "Yuqori 1",
      stageAr: "المتقدم الأول",
      gradient: "linear-gradient(135deg, #4a1c6b 0%, #7b2cbf 100%)",
      description: "Yuqori darajadagi akademik va adabiy so‘zlar. Zid ma’no, uslub va grammatik tahlil bilan chuqur o‘zlashtiriladi.",
      units: [
        {
          id: "u1",
          titleUz: "Hikmat va tafakkur",
          titleAr: "الْحِكْمَةُ وَالتَّفَكُّرُ",
          vocabulary: [
            { ar: "الشُّكْرُ", uz: "Shukronalik", exampleAr: "الشُّكْرُ قَيْدُ النِّعَمِ الْمَوْجُودَةِ" }
          ],
          quizzes: [
            {
              question: "«مَفَاتِيحُ السَّعَادَةِ» iborasining ma’nosi nima?",
              options: ["Ilm eshiklari", "Saodat kalitlari", "Sabr mevalari", "Vaqt qadri"],
              answerIndex: 1,
              explanation: "«مَفَاتِيحُ» — kalitlar, «السَّعَادَةِ» — baxt-saodat."
            }
          ],
          translations: [
            { uz: "Shukronalik mavjud ne’matlarni bog‘lab turuvchidir.", ar: "الشُّكْرُ قَيْدُ النِّعَمِ الْمَوْجُودَةِ." }
          ]
        }
      ]
    },
    {
      id: "c2",
      code: "C2",
      stageUz: "Yuqori 2",
      stageAr: "المتقدم الثاني",
      gradient: "linear-gradient(135deg, #164e63 0%, #0e7490 100%)",
      description: "Mumtoz va zamonaviy adabiy til darajasi. Murakkab matnlar, balog‘at va nozik ma’no farqlari ustida ishlanadi.",
      units: [
        {
          id: "u1",
          titleUz: "Adabiy matnlar tahlili",
          titleAr: "تَحْلِيلُ النُّصُوصِ الْأَدَبِيَّةِ",
          vocabulary: [
            { ar: "الْبَلَاغَةُ", uz: "Balog‘at, fasohat ilmi", exampleAr: "الْبَلَاغَةُ مُطَابَقَةُ الْكَلَامِ لِمُقْتَضَى الْحَالِ" }
          ],
          quizzes: [
            {
              question: "Balog‘atning klassik ta’rifi nimaga asoslanadi?",
              options: ["So‘zning holatga mos kelishiga", "Faqat qofiyaga", "Qisqa gaplarga", "Shevaga"],
              answerIndex: 0,
              explanation: "«مُطَابَقَةُ الْكَلَامِ لِمُقْتَضَى الْحَالِ» — nutqning vaziyat talabiga mos kelishi."
            }
          ],
          translations: [
            { uz: "Balog‘at — nutqning holat taqozosiga mos kelishidir.", ar: "الْبَلَاغَةُ مُطَابَقَةُ الْكَلَامِ لِمُقْتَضَى الْحَالِ." }
          ]
        }
      ]
    }
  ]
};
