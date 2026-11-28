const MANHAJ_DATA = {
  levels: [
    {
      id: "a1",
      code: "A1",
      stageUz: "Boshlang'ich 1",
      stageAr: "المبتدئ الأول",
      gradient: "linear-gradient(135deg, #8b1e24 0%, #c0392b 100%)",
      description: "Kundalik hayotda eng kerakli asosiy so‘zlar. Bo‘limlarga bo‘lingan test va o‘zbekcha-arabcha tarjima gaplari.",
      units: [
        {
          id: "u1",
          titleUz: "Tanishuv va salomlashish",
          titleAr: "التَّعَارُفُ وَالتَّحِيَّةُ",
          vocabulary: [
            { ar: "السَّلَامُ عَلَيْكُمْ", uz: "Assalomu alaykum", exampleAr: "السَّلَامُ عَلَيْكُمْ يَا أَخِي" },
            { ar: "اسْمِي", uz: "Mening ismim", exampleAr: "اسْمِي أَحْمَدُ، وَمَا اسْمُكَ؟" },
            { ar: "طَالِبٌ", uz: "Talaba (o‘g‘il bola)", exampleAr: "أَنَا طَالِبٌ فِي الْجَامِعَةِ" },
            { ar: "طَالِبَةٌ", uz: "Talaba (qiz bola)", exampleAr: "هِيَ طَالِبَةٌ مُجْتَهِدَةٌ" },
            { ar: "مِنْ أَيْنَ أَنْتَ؟", uz: "Siz qayerdansiz? (erkak)", exampleAr: "مِنْ أَيْنَ أَنْتَ يَا أَخِي؟" },
            { ar: "أَنَا مِنْ أُوزْبَاكِسْتَانَ", uz: "Men O‘zbekistondanman", exampleAr: "أَنَا مِنْ أُوزْبَاكِسْتَانَ وَأَسْكُنُ فِي طَشْقَنْدَ" },
            { ar: "مُعَلِّمٌ", uz: "O‘qituvchi (erkak)", exampleAr: "الْأُسْتَاذُ مُعَلِّمٌ فِي الْكُلِّيَّةِ" },
            { ar: "مُعَلِّمَةٌ", uz: "O‘qituvchi (qiz/ayol)", exampleAr: "الْمُعَلِّمَةُ فِي الْفَصْلِ" },
            { ar: "أَهْلًا وَسَهْلًا", uz: "Xush kelibsiz", exampleAr: "أَهْلًا وَسَهْلًا بِكُمْ" },
            { ar: "شُكْرًا لَكَ", uz: "Sizga rahmat (erkak)", exampleAr: "شُكْرًا لَكَ عَلَى الْمُسَاعَدَةِ" }
          ],
          quizzes: [
            { question: "«Mening ismim» so‘zining arabcha tarjimasi qaysi?", options: ["اسْمُكَ", "اسْمِي", "اسْمُهُ", "طَالِبٌ"], answerIndex: 1, explanation: "«اسْمِي» oxiridagi «ي» — mening egalik qo‘shimchasi." },
            { question: "«طَالِبَةٌ» so‘zi qaysi jinsga mansub?", options: ["Muzakkar (erkak)", "Muannas (ayol)", "Ikki jinsga ham", "Ko‘plik"], answerIndex: 1, explanation: "Oxiridagi «ة» (marbuta) muannaslik belgisidir." },
            { question: "«مِنْ أَيْنَ أَنْتَ؟» savolining ma’nosi nima?", options: ["Siz kim siz?", "Siz qayerdansiz?", "Qachon kelasiz?", "Nima qilyapsiz?"], answerIndex: 1, explanation: "«مِنْ أَيْنَ» — qayerdan, «أَنْتَ» — sen/siz (erkak)." },
            { question: "«Men O‘zbekistondanman» gapining to‘g‘ri tarjimasi qaysi?", options: ["أَنَا فِي أُوزْبَاكِسْتَانَ", "أَنَا مِنْ أُوزْبَاكِسْتَانَ", "هُوَ مِنْ أُوزْبَاكِسْتَانَ", "نَحْنُ فِي الْمَدْرَسَةِ"], answerIndex: 1, explanation: "«مِنْ» — dan jo‘nalish/chiqish ma’nosini beradi." },
            { question: "«مُعَلِّمٌ» so‘zining muannas shakli qaysi?", options: ["مُعَلِّمَةٌ", "مُعَلِّمُونَ", "مُعَلِّمِينَ", "تِلْمِيذٌ"], answerIndex: 0, explanation: "Muzakkar ismga «ة» qo‘shilib «مُعَلِّمَةٌ» hosil bo‘ladi." },
            { question: "«أَهْلًا وَسَهْلًا» iborasi qaysi holatda ishlatiladi?", options: ["Xayrlashganda", "Kutib olganda / xush kelibsiz deganda", "Kechirim so‘raganda", "Minnhdorlikda"], answerIndex: 1, explanation: "Mehmon yoki tanishni samimiy kutib olishda ishlatiladi." },
            { question: "«شُكْرًا» so‘zining ma’nosi nima?", options: ["Kechirasiz", "Rahmat", "Xayr", "Yaxshi"], answerIndex: 1, explanation: "«شُكْرًا» — rahmat, tashakkur." },
            { question: "«طَالِبٌ» so‘zining ko‘plik (jam’ taksir) shakli qaysi?", options: ["طُلَّابٌ", "طَالِبَاتٌ", "طَالِبَانِ", "مُدَرِّسُونَ"], answerIndex: 0, explanation: "«طَالِبٌ» ning ko‘pligi «طُلَّابٌ» dir." },
            { question: "«مَا اسْمُكَ؟» savoli kimga qaratilgan?", options: ["Ayol kishiga", "Erkak kishiga", "Ko‘pchilikka", "O‘zimga"], answerIndex: 1, explanation: "«كَ» fatxali zamir muhatob mufrad muzakkarga tegishli." },
            { question: "«هِيَ طَالِبَةٌ» gapining ma’nosi nima?", options: ["U talaba (qiz)", "Men talabaman", "U o‘qituvchi", "Biz talabalarmiz"], answerIndex: 0, explanation: "«هِيَ» — u (muannas), «طَالِبَةٌ» — talaba qiz." },
            { question: "«مِنْ أَيْنَ أَنْتِ؟» savoli kimga qaratilgan?", options: ["Ayol kishiga", "Erkak kishiga", "Ko‘pchilikka", "O‘zimga"], answerIndex: 0, explanation: "«أَنْتِ» muannas muhatob (siz/sen ayol kishi) zamiri." },
            { question: "«أَنَا طَالِبٌ» gapining muannas shakli qaysi?", options: ["أَنَا طَالِبَةٌ", "أَنَا مُعَلِّمٌ", "هُوَ طَالِبٌ", "نَحْنُ طُلَّابٌ"], answerIndex: 0, explanation: "Ayol talaba o‘zi haqida «أَنَا طَالِبَةٌ» deydi." },
            { question: "«شُكْرًا لَكِ» qaysi jinsga aytiladi?", options: ["Muannas (ayol)", "Muzakkar (erkak)", "Jam’", "Mavhum"], answerIndex: 0, explanation: "«لَكِ» kasrali «كِ» muannas kishiga qaratilgan." },
            { question: "«مَا اسْمُكِ؟» savolining ma’nosi nima?", options: ["Sening isming nima? (qiz)", "Mening ismim nima?", "Uning ismi nima?", "Bizning ismlimiz nima?"], answerIndex: 0, explanation: "«اسْمُكِ» — sening isming (ayol/qiz)." },
            { question: "«أَنَا أَسْكُنُ فِي طَشْقَنْدَ» gapining ma’nosi nima?", options: ["Men Toshkentda yashayman", "Men Toshkentga boraman", "Men Toshkentdanman", "Men Toshkentni sevaman"], answerIndex: 0, explanation: "«أَسْكُنُ» — men yashayman, «فِي» — da." }
          ],
          translations: [
            { uz: "Assalomu alaykum, ey mening birodarim.", ar: "السَّلَامُ عَلَيْكُمْ يَا أَخِي." },
            { uz: "Mening ismim Ahmad, sening isming nima?", ar: "اسْمِي أَحْمَدُ، وَمَا اسْمُكَ؟" },
            { uz: "Men universitetda talabaman.", ar: "أَنَا طَالِبٌ فِي الْجَامِعَةِ." },
            { uz: "Siz qayerdansiz, ey birodar?", ar: "مِنْ أَيْنَ أَنْتَ يَا أَخِي؟" },
            { uz: "Men O‘zbekistondanman.", ar: "أَنَا مِنْ أُوزْبَاكِسْتَانَ." },
            { uz: "U tirishqoq talaba qizdir.", ar: "هِيَ طَالِبَةٌ مُجْتَهِدَةٌ." },
            { uz: "Ustoz sinfda o‘qituvchidir.", ar: "الْأُسْتَاذُ مُعَلِّمٌ فِي الْفَصْلِ." },
            { uz: "Sizga yordam uchun rahmat.", ar: "شُكْرًا لَكَ عَلَى الْمُسَاعَدَةِ." },
            { uz: "Xush kelibsiz, ey ustoz.", ar: "أَهْلًا وَسَهْلًا يَا أُسْتَاذُ." },
            { uz: "Bu talaba qiz Toshkentdan.", ar: "هَذِهِ الطَّالِبَةُ مِنْ طَشْقَنْدَ." },
            { uz: "Men Toshkentda yashayman.", ar: "أَسْكُنُ فِي طَشْقَنْدَ." },
            { uz: "Sening isming nima? (qizga)", ar: "مَا اسْمُكِ؟" },
            { uz: "Siz qayerdansiz? (ayolga)", ar: "مِنْ أَيْنَ أَنْتِ؟" },
            { uz: "Men ayol talabaman.", ar: "أَنَا طَالِبَةٌ." },
            { uz: "Sizga rahmat, ey opa/singil.", ar: "شُكْرًا لَكِ يَا أُخْتِي." }
          ]
        },
        {
          id: "u2",
          titleUz: "Oila va qarindoshlar",
          titleAr: "الْأُسْرَةُ وَالْأَقَارِبُ",
          vocabulary: [
            { ar: "أَبٌ", uz: "Ota", exampleAr: "هَذَا أَبِي، هُوَ مُهَنْدِسٌ" },
            { ar: "أُمٌّ", uz: "Ona", exampleAr: "هَذِهِ أُمِّي، هِيَ مُعَلِّمَةٌ" },
            { ar: "أَخٌ", uz: "Aka / uka", exampleAr: "أَخِي يَدْرُسُ فِي الْجَامِعَةِ" },
            { ar: "أُخْتٌ", uz: "Opa / singil", exampleAr: "أُخْتِي طَبِيبَةٌ" },
            { ar: "جَدٌّ", uz: "Bobo", exampleAr: "جَدِّي كَبِيرُ السِّنِّ" },
            { ar: "جَدَّةٌ", uz: "Buvi", exampleAr: "جَدَّتِي فِي الْبَيْتِ" },
            { ar: "أُسْرَةٌ", uz: "Oila", exampleAr: "أُسْرَتِي سَعِيدَةٌ" },
            { ar: "مُهَنْدِسٌ", uz: "Muhandis", exampleAr: "أَبِي مُهَنْدِسٌ مَاهِرٌ" },
            { ar: "طَبِيبٌ", uz: "Shifokor (erkak)", exampleAr: "أَخِي طَبِيبٌ فِي الْمُسْتَشْفَى" },
            { ar: "بَيْتٌ", uz: "Uy", exampleAr: "بَيْتُنَا وَاسِعٌ وَجَمِيلٌ" }
          ],
          quizzes: [
            { question: "«أُمٌّ» so‘zi arab tilida qanday ma’noni bildiradi?", options: ["Ota", "Ona", "Aka", "Opa"], answerIndex: 1, explanation: "«أُمٌّ» — ona." },
            { question: "«أَخٌ» so‘ziga «ي» (mening) qo‘shilsa qanday yoziladi?", options: ["أَخِي", "أَخُوي", "أَخِيَّ", "أَخُكَ"], answerIndex: 0, explanation: "«أَخِي» — mening akam/ukam." },
            { question: "«جَدَّةٌ» so‘zining o‘zbekcha ma’nosi nima?", options: ["Bobo", "Buvi", "Xola", "Amma"], answerIndex: 1, explanation: "«جَدَّةٌ» — buvi." },
            { question: "«هَذَا أَبِي» gapida nega «هَذَا» ishlatilgan?", options: ["Chunki «أَبٌ» muzakkar", "Chunki u ko‘plik", "Chunki u fe’l", "Chunki u zamir"], answerIndex: 0, explanation: "«أَبٌ» mufrad muzakkar bo‘lgani uchun «هَذَا» keladi." },
            { question: "«هَذِهِ أُمِّي» gapida nega «هَذِهِ» ishlatilgan?", options: ["Chunki «أُمٌّ» muannas", "Chunki u jam’", "Chunki u harf", "Chunki u ma’rifa emas"], answerIndex: 0, explanation: "«أُمٌّ» ma’nan va lafzan muannas hisoblanadi." },
            { question: "«طَبِيبَةٌ» so‘zining ma’nosi nima?", options: ["Ayol shifokor", "Erkak muhandis", "O‘quvchi", "Sotuvchi"], answerIndex: 0, explanation: "«طَبِيبٌ» ga «ة» qo‘shilib ayol shifokor ma’nosini beradi." },
            { question: "«أُسْرَةٌ» so‘zining ma’nosi qaysi?", options: ["Shahar", "Oila", "Ko‘cha", "Dars"], answerIndex: 1, explanation: "«أُسْرَةٌ» — oila." },
            { question: "«بَيْتُنَا» iborasidagi «نَا» qo‘shimchasi nimani anglatadi?", options: ["Bizning", "Sizning", "Uning", "Mening"], answerIndex: 0, explanation: "«نَا» muttasil zamiri «bizning» ma’nosini bildiradi." },
            { question: "«مُهَنْدِسٌ» so‘zining muannas shakli qaysi?", options: ["مُهَنْدِسَةٌ", "مُهَنْدِسُونَ", "مُهَنْدِسَانِ", "مُهَنْدِسِي"], answerIndex: 0, explanation: "«مُهَنْدِسَةٌ» — ayol muhandis." },
            { question: "«أُخْتِي فِي الْبَيْتِ» gapining ma’nosi nima?", options: ["Opam/singlim uyda", "Akam uyda", "Otam ko‘chada", "Onam ishda"], answerIndex: 0, explanation: "«أُخْتِي» — opam/singlim, «فِي الْبَيْتِ» — uyda." },
            { question: "«جَدِّي» so‘zining o‘zbekcha tarjimasi nima?", options: ["Mening bobom", "Mening buvim", "Mening otam", "Mening akam"], answerIndex: 0, explanation: "«جَدٌّ» — bobo, «جَدِّي» — mening bobom." },
            { question: "«هِيَ مُعَلِّمَةٌ» gapining ma’nosi nima?", options: ["U o‘qituvchi (ayol)", "U shifokor (erkak)", "U talaba (erkak)", "U muhandis (erkak)"], answerIndex: 0, explanation: "«هِيَ» — u (ayol), «مُعَلِّمَةٌ» — ayol o‘qituvchi." },
            { question: "«بَيْتٌ» so‘zining ko‘pligi qaysi?", options: ["بُيُوتٌ", "بَيْتَاتٌ", "أَبْيَاتٌ", "بُيُوتَاتٌ"], answerIndex: 0, explanation: "«بَيْتٌ» ning ko‘pligi «بُيُوتٌ»." },
            { question: "«أُسْرَتِي سَعِيدَةٌ» gapida «سَعِيدَةٌ» nimani bildiradi?", options: ["Baxtli", "Katta", "Uzoq", "Yangi"], answerIndex: 0, explanation: "«سَعِيدَةٌ» — baxtli (muannas)." },
            { question: "«أَخِي يَدْرُسُ» gapidagi «يَدْرُسُ» qanday fe’l?", options: ["Muzori (hozirgi-kelasi zamon)", "Mozi (o‘tgan zamon)", "Amr (buyruq)", "Masdar"], answerIndex: 0, explanation: "«يَدْرُسُ» — u o‘qiydi / o‘qiyapti." }
          ],
          translations: [
            { uz: "Bu mening otam, u muhandis.", ar: "هَذَا أَبِي، هُوَ مُهَنْدِسٌ." },
            { uz: "Bu mening onam, u o‘qituvchi.", ar: "هَذِهِ أُمِّي، هِيَ مُعَلِّمَةٌ." },
            { uz: "Mening akam universitetda o‘qiydi.", ar: "أَخِي يَدْرُسُ فِي الْجَامِعَةِ." },
            { uz: "Mening opam shifokor.", ar: "أُخْتِي طَبِيبَةٌ." },
            { uz: "Bizning uyimiz keng va chiroyli.", ar: "بَيْتُنَا وَاسِعٌ وَجَمِيلٌ." },
            { uz: "Mening bobom uyda.", ar: "جَدِّي فِي الْبَيْتِ." },
            { uz: "Mening buvim mehribon.", ar: "جَدَّتِي حَنُونَةٌ." },
            { uz: "Bizning oilamiz baxtli.", ar: "أُسْرَتُنَا سَعِيدَةٌ." },
            { uz: "Akam kasalxonada shifokor.", ar: "أَخِي طَبِيبٌ فِي الْمُسْتَشْفَى." },
            { uz: "Otam mohir muhandis.", ar: "أَبِي مُهَنْدِسٌ مَاهِرٌ." },
            { uz: "Opam/singlim uyda.", ar: "أُخْتِي فِي الْبَيْتِ." },
            { uz: "U ayol o‘qituvchidir.", ar: "هِيَ مُعَلِّمَةٌ." },
            { uz: "Bizda katta uylar bor.", ar: "لَنَا بُيُوتٌ كَبِيرَةٌ." },
            { uz: "Mening oilam kichik.", ar: "أُسْرَتِي صَغِيرَةٌ." },
            { uz: "Ukam/akam dars o‘qiyapti.", ar: "أَخِي يَقْرَأُ الدَّرْسَ." }
          ]
        },
        {
          id: "u3",
          titleUz: "Universitet va darslar",
          titleAr: "الْجَامِعَةُ وَالدُّرُوسُ",
          vocabulary: [
            { ar: "جَامِعَةٌ", uz: "Universitet", exampleAr: "أَذْهَبُ إِلَى الْجَامِعَةِ" },
            { ar: "كِتَابٌ", uz: "Kitob", exampleAr: "هَذَا كِتَابٌ جَدِيدٌ" },
            { ar: "قَلَمٌ", uz: "Qalam / ruchka", exampleAr: "الْقَلَمُ عَلَى الْمَكْتَبِ" },
            { ar: "مَكْتَبَةٌ", uz: "Kutubxona", exampleAr: "أَقْرَأُ فِي الْمَكْتَبَةِ" },
            { ar: "دَرْسٌ", uz: "Dars", exampleAr: "الدَّرْسُ سَهْلٌ وَمُفِيدٌ" },
            { ar: "فَصْلٌ", uz: "Sinf / auditoriya", exampleAr: "الطُّلَّابُ فِي الْفَصْلِ" },
            { ar: "وَرَقَةٌ", uz: "Varaq / qog‘oz", exampleAr: "أَكْتُبُ عَلَى الْوَرَقَةِ" },
            { ar: "سُؤَالٌ", uz: "Savol", exampleAr: "عِنْدِي سُؤَالٌ مُهِمٌّ" },
            { ar: "جَوَابٌ", uz: "Javob", exampleAr: "الْجَوَابُ صَحِيحٌ" },
            { ar: "امْتِحَانٌ", uz: "Imtihon", exampleAr: "الِامْتِحَانُ غَدًا" }
          ],
          quizzes: [
            { question: "«مَكْتَبَةٌ» so‘zining ma’nosi nima?", options: ["Bozor", "Kutubxona", "Kasalxona", "Masjid"], answerIndex: 1, explanation: "«مَكْتَبَةٌ» — kutubxona." },
            { question: "«الْقَلَمُ عَلَى الْمَكْتَبِ» gapining ma’nosi nima?", options: ["Qalam parta/stol ustida", "Kitob sumkada", "Dars tugadi", "Savol qiyin"], answerIndex: 0, explanation: "«عَلَى» — ustida." },
            { question: "«سُؤَالٌ» so‘zining ko‘pligi qaysi?", options: ["أَسْئِلَةٌ", "كُتُبٌ", "أَقْلَامٌ", "دُرُوسٌ"], answerIndex: 0, explanation: "«سُؤَالٌ» ning ko‘pligi «أَسْئِلَةٌ»." },
            { question: "«كِتَابٌ» so‘zining jam’ taksir shakli qaysi?", options: ["كُتُبٌ", "كِتَابَاتٌ", "كُتَّابٌ", "مَكْتَبٌ"], answerIndex: 0, explanation: "«كِتَابٌ» — kitob, «كُتُبٌ» — kitoblar." },
            { question: "«امْتِحَانٌ» so‘zining o‘zbekcha tarjimasi nima?", options: ["Vazifa", "Imtihon", "Tanaffus", "Jadval"], answerIndex: 1, explanation: "«امْتِحَانٌ» — imtihon." },
            { question: "«دَرْسٌ» so‘zining ko‘pligi qaysi?", options: ["دُرُوسٌ", "دَرْسَاتٌ", "مُدَرِّسٌ", "أَدْرَاسٌ"], answerIndex: 0, explanation: "«دَرْسٌ» ning ko‘pligi «دُرُوسٌ»." },
            { question: "«جَوَابٌ» so‘zining ma’nosi nima?", options: ["Savol", "Javob", "Xato", "To‘g‘ri"], answerIndex: 1, explanation: "«جَوَابٌ» — javob." },
            { question: "«الطُّلَّابُ فِي الْفَصْلِ» gapida «الطُّلَّابُ» qanday so‘z?", options: ["Ko‘plikdagi ism (mubtado)", "Fe’l", "Harf", "Zarf"], answerIndex: 0, explanation: "«الطُّلَّابُ» — talabalar (jam’ taksir, marfu’)." },
            { question: "«غَدًا» so‘zining ma’nosi nima?", options: ["Kecha", "Bugun", "Ertaga", "Hozir"], answerIndex: 2, explanation: "«غَدًا» — ertaga." },
            { question: "«الْجَوَابُ صَحِيحٌ» gapining ma’nosi nima?", options: ["Javob noto‘g‘ri", "Javob to‘g‘ri", "Savol oson", "Dars uzun"], answerIndex: 1, explanation: "«صَحِيحٌ» — to‘g‘ri." }
          ],
          translations: [
            { uz: "Men universitetga boraman.", ar: "أَذْهَبُ إِلَى الْجَامِعَةِ." },
            { uz: "Bu yangi kitob.", ar: "هَذَا كِتَابٌ جَدِيدٌ." },
            { uz: "Qalam stol ustida.", ar: "الْقَلَمُ عَلَى الْمَكْتَبِ." },
            { uz: "Men kutubxonada o‘qiyman.", ar: "أَقْرَأُ فِي الْمَكْتَبَةِ." },
            { uz: "Dars oson va foydali.", ar: "الدَّرْسُ سَهْلٌ وَمُفِيدٌ." },
            { uz: "Talabalar sinfda.", ar: "الطُّلَّابُ فِي الْفَصْلِ." },
            { uz: "Menda muhim savol bor.", ar: "عِنْدِي سُؤَالٌ مُهِمٌّ." },
            { uz: "Javob to‘g‘ri.", ar: "الْجَوَابُ صَحِيحٌ." },
            { uz: "Imtihon ertaga.", ar: "الِامْتِحَانُ غَدًا." },
            { uz: "Men varaqqa yozaman.", ar: "أَكْتُبُ عَلَى الْوَرَقَةِ." }
          ]
        },
        {
          id: "u4",
          titleUz: "Shahar, uy va jihozlar",
          titleAr: "الْمَدِينَةُ وَالْمَنْزِلُ",
          vocabulary: [
            { ar: "مَدِينَةٌ", uz: "Shahar", exampleAr: "طَشْقَنْدُ مَدِينَةٌ كَبِيرَةٌ" },
            { ar: "شَقَّةٌ", uz: "Kvartira", exampleAr: "نَسْكُنُ فِي شَقَّةٍ جَدِيدَةٍ" },
            { ar: "غُرْفَةٌ", uz: "Xona", exampleAr: "الْغُرْفَةُ نَظِيفَةٌ" },
            { ar: "بَابٌ", uz: "Eshik", exampleAr: "الْبَابُ مَفْتُوحٌ" },
            { ar: "نَافِذَةٌ", uz: "Deraza", exampleAr: "النَّافِذَةُ مُغْلَقَةٌ" },
            { ar: "سَرِيرٌ", uz: "Karavot", exampleAr: "السَّرِيرُ فِي الْغُرْفَةِ" },
            { ar: "مِصْبَاحٌ", uz: "Chiroq / lampa", exampleAr: "الْمِصْبَاحُ مُضِيءٌ" },
            { ar: "شَارِعٌ", uz: "Ko‘cha", exampleAr: "الشَّارِعُ وَاسِعٌ" },
            { ar: "سُوقٌ", uz: "Bozor", exampleAr: "أَذْهَبُ إِلَى السُّوقِ" },
            { ar: "قَرِيبٌ", uz: "Yaqin", exampleAr: "الْمَسْجِدُ قَرِيبٌ مِنَ الْبَيْتِ" }
          ],
          quizzes: [
            { question: "«شَقَّةٌ» so‘zining ma’nosi nima?", options: ["Kvartira", "Bozor", "Park", "Maktab"], answerIndex: 0, explanation: "«شَقَّةٌ» — kvartira." },
            { question: "«الْبَابُ مَفْتُوحٌ» gapining ma’nosi nima?", options: ["Eshik yopiq", "Eshik ochiq", "Deraza toza", "Xona kichik"], answerIndex: 1, explanation: "«مَفْتُوحٌ» — ochiq." },
            { question: "«نَافِذَةٌ» so‘zining o‘zbekcha tarjimasi nima?", options: ["Eshik", "Deraza", "Devor", "Shift"], answerIndex: 1, explanation: "«نَافِذَةٌ» — deraza." },
            { question: "«الْمَسْجِدُ قَرِيبٌ مِنَ الْبَيْتِ» gapining ma’nosi nima?", options: ["Masjid uydan uzoq", "Masjid uyga yaqin", "Uy bozorda", "Bozor yopiq"], answerIndex: 1, explanation: "«قَرِيبٌ مِنْ» — ...ga yaqin." },
            { question: "«غُرْفَةٌ» so‘zining ko‘pligi qaysi?", options: ["غُرَفٌ", "أَبْوَابٌ", "شَوَارِعُ", "أَسْوَاقٌ"], answerIndex: 0, explanation: "«غُرْفَةٌ» ning ko‘pligi «غُرَفٌ»." },
            { question: "«مُغْلَقَةٌ» so‘zining ma’nosi nima?", options: ["Ochiq", "Yopiq", "Keng", "Yangi"], answerIndex: 1, explanation: "«مُغْلَقٌ / مُغْلَقَةٌ» — yopiq." },
            { question: "«شَارِعٌ» so‘zining ko‘pligi qaysi?", options: ["شَوَارِعُ", "شَارِعَاتٌ", "مُدُنٌ", "غُرَفٌ"], answerIndex: 0, explanation: "«شَارِعٌ» ning ko‘pligi «شَوَارِعُ»." },
            { question: "«سُوقٌ» so‘zining ma’nosi nima?", options: ["Bozor", "Kutubxona", "Ofis", "Bog‘"], answerIndex: 0, explanation: "«سُوقٌ» — bozor." },
            { question: "«الْغُرْفَةُ نَظِيفَةٌ» gapida «نَظِيفَةٌ» nima vazifani bajaradi?", options: ["Xabar", "Mubtado", "Harfi jar", "Zamir"], answerIndex: 0, explanation: "«الْغُرْفَةُ» mubtado, «نَظِيفَةٌ» uning xabari." },
            { question: "«طَشْقَنْدُ مَدِينَةٌ كَبِيرَةٌ» gapining ma’nosi nima?", options: ["Toshkent kichik shahar", "Toshkent katta shahar", "Toshkent qishloq", "Toshkent uzoqda"], answerIndex: 1, explanation: "«كَبِيرَةٌ» — katta (muannas)." }
          ],
          translations: [
            { uz: "Toshkent katta shahar.", ar: "طَشْقَنْدُ مَدِينَةٌ كَبِيرَةٌ." },
            { uz: "Biz yangi kvartirada yashaymiz.", ar: "نَسْكُنُ فِي شَقَّةٍ جَدِيدَةٍ." },
            { uz: "Xona toza.", ar: "الْغُرْفَةُ نَظِيفَةٌ." },
            { uz: "Eshik ochiq.", ar: "الْبَابُ مَفْتُوحٌ." },
            { uz: "Deraza yopiq.", ar: "النَّافِذَةُ مُغْلَقَةٌ." },
            { uz: "Karavot xonada.", ar: "السَّرِيرُ فِي الْغُرْفَةِ." },
            { uz: "Ko‘cha keng.", ar: "الشَّارِعُ وَاسِعٌ." },
            { uz: "Men bozorga boraman.", ar: "أَذْهَبُ إِلَى السُّوقِ." },
            { uz: "Masjid uyga yaqin.", ar: "الْمَسْجِدُ قَرِيبٌ مِنَ الْبَيْتِ." },
            { uz: "Chiroq yorug‘.", ar: "الْمِصْبَاحُ مُضِيءٌ." }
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
      description: "Muloqot uchun zarur bo‘lgan so‘z boyligi. Kun tartibi, vaqt va transport bo‘limlari.",
      units: [
        {
          id: "u1",
          titleUz: "Kundalik tartib va vaqt",
          titleAr: "الْحَيَاةُ الْيَوْمِيَّةُ",
          vocabulary: [
            { ar: "أَسْتَيْقِظُ", uz: "Uyg‘onaman", exampleAr: "أَسْتَيْقِظُ فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا" },
            { ar: "مُبَكِّرًا", uz: "Erta, barvaqt", exampleAr: "أَذْهَبُ إِلَى الْجَامِعَةِ مُبَكِّرًا" },
            { ar: "أَتَنَاوَلُ الْفُطُورَ", uz: "Nonushta qilaman", exampleAr: "أَتَنَاوَلُ الْفُطُورَ مَعَ أُسْرَتِي" },
            { ar: "سَاعَةٌ", uz: "Soat", exampleAr: "الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ" },
            { ar: "مَسَاءً", uz: "Kechqurun", exampleAr: "أَرْجِعُ إِلَى الْبَيْتِ مَسَاءً" }
          ],
          quizzes: [
            { question: "«أَسْتَيْقِظُ» fe’lining ma’nosi nima?", options: ["Uxlayman", "Uyg‘onaman", "O‘qiyman", "Yozaman"], answerIndex: 1, explanation: "«أَسْتَيْقِظُ» — men uyg‘onaman." },
            { question: "«مُبَكِّرًا» so‘zining ma’nosi nima?", options: ["Kech", "Erta", "Tez", "Sekin"], answerIndex: 1, explanation: "«مُبَكِّرًا» — erta, barvaqt." },
            { question: "«مَسَاءً» so‘zi qaysi paytni bildiradi?", options: ["Ertalab", "Kechqurun", "Tush payti", "Yarim tun"], answerIndex: 1, explanation: "«مَسَاءً» — kechqurun." },
            { question: "«أَتَنَاوَلُ الْفُطُورَ» iborasining ma’nosi nima?", options: ["Tushlik qilaman", "Nonushta qilaman", "Kechki ovqat yeyman", "Choy ichaman"], answerIndex: 1, explanation: "«الْفُطُورُ» — nonushta." },
            { question: "«أَرْجِعُ إِلَى الْبَيْتِ» gapining ma’nosi nima?", options: ["Uydan chiqaman", "Uyga qaytaman", "Uyda qolaman", "Mehmonga boraman"], answerIndex: 1, explanation: "«رَجَعَ / يَرْجِعُ» — qaytmoq." },
            { question: "«سَاعَةٌ» so‘zining ko‘pligi qaysi?", options: ["سَاعَاتٌ", "سُوَعٌ", "أَسْوَاعٌ", "مَسَاعٍ"], answerIndex: 0, explanation: "«سَاعَةٌ» — soat, «سَاعَاتٌ» — soatlar." },
            { question: "«صَبَاحًا» so‘zi qaysi paytni bildiradi?", options: ["Ertalab", "Kechqurun", "Tun", "Tushdan keyin"], answerIndex: 0, explanation: "«صَبَاحًا» — ertalab." },
            { question: "«أَذْهَبُ» fe’li qaysi shaxs va zamonga tegishli?", options: ["1-shaxs birlik, muzori", "3-shaxs birlik, mozi", "2-shaxs ko‘plik, amr", "1-shaxs ko‘plik, mozi"], answerIndex: 0, explanation: "«أَذْهَبُ» — men boraman / boryapman." },
            { question: "«الْفُطُورُ» so‘zining ma’nosi nima?", options: ["Nonushta", "Tushlik", "Kechki ovqat", "Shirinlik"], answerIndex: 0, explanation: "«الْفُطُورُ» — nonushta." },
            { question: "«مَعَ أُسْرَتِي» iborasidagi «مَعَ» nima ma’noni beradi?", options: ["Bilan", "Dan", "Uchun", "Haqida"], answerIndex: 0, explanation: "«مَعَ» — bilan (birgalik ma’nosi)." }
          ],
          translations: [
            { uz: "Men ertalab soat oltida uyg‘onaman.", ar: "أَسْتَيْقِظُ فِي السَّاعَةِ السَّادِسَةِ صَبَاحًا." },
            { uz: "Universitetga erta boraman.", ar: "أَذْهَبُ إِلَى الْجَامِعَةِ مُبَكِّرًا." },
            { uz: "Oilam bilan nonushta qilaman.", ar: "أَتَنَاوَلُ الْفُطُورَ مَعَ أُسْرَتِي." },
            { uz: "Dars soat sakkizda boshlanadi.", ar: "يَبْدَأُ الدَّرْسُ فِي السَّاعَةِ الثَّامِنَةِ." },
            { uz: "Kechqurun uyga qaytaman.", ar: "أَرْجِعُ إِلَى الْبَيْتِ مَسَاءً." },
            { uz: "Men ertalab dars o‘qiyman.", ar: "أَقْرَأُ الدَّرْسَ صَبَاحًا." },
            { uz: "Soat nechada uyg‘onasiz?", ar: "فِي أَيِّ سَاعَةٍ تَسْتَيْقِظُ؟" },
            { uz: "Men hozir universitetga boryapman.", ar: "أَذْهَبُ إِلَى الْجَامِعَةِ الْآنَ." },
            { uz: "Oilamiz kechqurun birga o‘tiradi.", ar: "تَجْلِسُ أُسْرَتُنَا مَعًا مَسَاءً." },
            { uz: "Men erta ishga boraman.", ar: "أَذْهَبُ إِلَى الْعَمَلِ مُبَكِّرًا." }
          ]
        },
        {
          id: "u2",
          titleUz: "Transport va yo‘l",
          titleAr: "الْمُوَاصَلَاتُ وَالطَّرِيقُ",
          vocabulary: [
            { ar: "سَيَّارَةٌ", uz: "Avtomobil / mashina", exampleAr: "عِنْدِي سَيَّارَةٌ جَدِيدَةٌ" },
            { ar: "حَافِلَةٌ", uz: "Avtobus", exampleAr: "أَرْكَبُ الْحَافِلَةَ كُلَّ يَوْمٍ" },
            { ar: "طَرِيقٌ", uz: "Yo‘l", exampleAr: "الطَّرِيقُ طَوِيلٌ" },
            { ar: "تَذْكِرَةٌ", uz: "Chipta", exampleAr: "اشْتَرَيْتُ تَذْكِرَةً" },
            { ar: "مَحَطَّةٌ", uz: "Bekat / stansiya", exampleAr: "نَنْتَظِرُ فِي الْمَحَطَّةِ" }
          ],
          quizzes: [
            { question: "«حَافِلَةٌ» so‘zining ma’nosi nima?", options: ["Poyezd", "Avtobus", "Samolyot", "Velosiped"], answerIndex: 1, explanation: "«حَافِلَةٌ» — avtobus." },
            { question: "«تَذْكِرَةٌ» so‘zi nimani anglatadi?", options: ["Chipta", "Pasport", "Sumka", "Xarita"], answerIndex: 0, explanation: "«تَذْكِرَةٌ» — chipta." },
            { question: "«مَحَطَّةٌ» so‘zining ma’nosi nima?", options: ["Bekat", "Ko‘prik", "Maktab", "Dukon"], answerIndex: 0, explanation: "«مَحَطَّةٌ» — bekat yoki stansiya." },
            { question: "«أَرْكَبُ الْحَافِلَةَ» gapining ma’nosi nima?", options: ["Avtobusga minaman", "Avtobusdan tushaman", "Mashina haydayman", "Piyoda yuraman"], answerIndex: 0, explanation: "«رَكِبَ / يَرْكَبُ» — transportga minmoq." },
            { question: "«الطَّرِيقُ طَوِيلٌ» gapining ma’nosi nima?", options: ["Yo‘l qisqa", "Yo‘l uzun", "Yo‘l tor", "Yo‘l yopiq"], answerIndex: 1, explanation: "«طَوِيلٌ» — uzun." },
            { question: "«سَيَّارَةٌ» so‘zining ko‘pligi qaysi?", options: ["سَيَّارَاتٌ", "سَيَّارُونَ", "سِيَرٌ", "مَسَائِرُ"], answerIndex: 0, explanation: "«سَيَّارَةٌ» ning jam’ muannas salim shakli «سَيَّارَاتٌ»." },
            { question: "«اشْتَرَيْتُ» fe’lining ma’nosi nima?", options: ["Sotib oldim", "Sotdim", "Yo‘qotdim", "Topdim"], answerIndex: 0, explanation: "«اشْتَرَى / يَشْتَرِي» — sotib olmoq." },
            { question: "«نَنْتَظِرُ» fe’li qanday ma’noni bildiradi?", options: ["Biz kutamiz", "Siz kutasiz", "U kutadi", "Men kutaman"], answerIndex: 0, explanation: "«نَنْتَظِرُ» — biz kutamiz / kutyapmiz." },
            { question: "«عِنْدِي سَيَّارَةٌ» gapida «عِنْدِي» nimani anglatadi?", options: ["Menda bor", "Senda bor", "Unda bor", "Bizda bor"], answerIndex: 0, explanation: "«عِنْدِي» — menda mavjud / menda bor." },
            { question: "«حَافِلَةٌ» so‘zining ko‘pligi qaysi?", options: ["حَافِلَاتٌ", "حَفَلَاتٌ", "حُفَّالٌ", "مَحَافِلُ"], answerIndex: 0, explanation: "«حَافِلَةٌ» ning ko‘pligi «حَافِلَاتٌ»." }
          ],
          translations: [
            { uz: "Mening yangi mashinam bor.", ar: "عِنْدِي سَيَّارَةٌ جَدِيدَةٌ." },
            { uz: "Men har kuni avtobusga minaman.", ar: "أَرْكَبُ الْحَافِلَةَ كُلَّ يَوْمٍ." },
            { uz: "Yo‘l uzun.", ar: "الطَّرِيقُ طَوِيلٌ." },
            { uz: "Men chipta sotib oldim.", ar: "اشْتَرَيْتُ تَذْكِرَةً." },
            { uz: "Biz bekatda kutamiz.", ar: "نَنْتَظِرُ فِي الْمَحَطَّةِ." },
            { uz: "Men bekatda avtobus kutaman.", ar: "أَنْتَظِرُ الْحَافِلَةَ فِي الْمَحَطَّةِ." },
            { uz: "Biz mashinada safarga chiqamiz.", ar: "نُسَافِرُ بِالسَّيَّارَةِ." },
            { uz: "Chipta narxi qancha?", ar: "كَمْ ثَمَنُ التَّذْكِرَةِ؟" },
            { uz: "Yo‘l qisqa va qulay.", ar: "الطَّرِيقُ قَصِيرٌ وَمُرِيحٌ." },
            { uz: "Men ikkita chipta oldim.", ar: "اشْتَرَيْتُ تَذْكِرَتَيْنِ." }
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
      description: "Erkin fikr bildirish uchun eng kerakli so‘zlar. Mutolaa va madaniyat bo‘limlari.",
      units: [
        {
          id: "u1",
          titleUz: "Ta’lim va mutolaa",
          titleAr: "التَّعْلِيمُ وَالْمُطَالَعَةُ",
          vocabulary: [
            { ar: "اسْتَعَارَ", uz: "Vaqtincha / kutubxonadan oldi", exampleAr: "اسْتَعَارَتِ الطَّالِبَةُ كِتَابَيْنِ مِنَ الْمَكْتَبَةِ" },
            { ar: "بَحْثٌ", uz: "Tadqiqot / ilmiy ish", exampleAr: "أَكْتُبُ بَحْثًا عَنِ اللُّغَةِ الْعَرَبِيَّةِ" },
            { ar: "مُحَاضَرَةٌ", uz: "Ma’ruza", exampleAr: "حَضَرْتُ مُحَاضَرَةً مُهِمَّةً" },
            { ar: "مَهَارَةٌ", uz: "Ko‘nikma / mahorat", exampleAr: "نُطَوِّرُ مَهَارَةَ الْكِتَابَةِ" },
            { ar: "مُرَاجَعَةٌ", uz: "Takrorlash / ko‘rib chiqish", exampleAr: "أَقُومُ بِمُرَاجَعَةِ الدُّرُوسِ" }
          ],
          quizzes: [
            { question: "Kutubxonadan kitob olish fe’li qaysi?", options: ["بَاعَ", "اسْتَعَارَ", "نَسِيَ", "تَرَكَ"], answerIndex: 1, explanation: "«اسْتَعَارَ» — vaqtincha foydalanishga olmoq." },
            { question: "«مُحَاضَرَةٌ» so‘zining ma’nosi nima?", options: ["Ma’ruza", "Ta’til", "Sayohat", "Savdo"], answerIndex: 0, explanation: "«مُحَاضَرَةٌ» — ma’ruza." },
            { question: "«مَهَارَةٌ» so‘zining ko‘pligi qaysi?", options: ["مَهَارَاتٌ", "بُحُوثٌ", "مُحَاضِرُونَ", "كُتَّابٌ"], answerIndex: 0, explanation: "«مَهَارَةٌ» ning jam’ muannas salim shakli «مَهَارَاتٌ»." },
            { question: "«بَحْثٌ» so‘zining ma’nosi nima?", options: ["Tadqiqot / izlanish", "Bayram", "Mehmon", "Xabar"], answerIndex: 0, explanation: "«بَحْثٌ» — tadqiqot, ilmiy ish." },
            { question: "«اسْتَعَارَتِ الطَّالِبَةُ» gapida «اسْتَعَارَتْ» fe’liga nega kasra qo‘yilgan?", options: ["Iltiqo as-sakinayn tufayli", "Majhul bo‘lgani uchun", "Amr bo‘lgani uchun", "Jazm bo‘lgani uchun"], answerIndex: 0, explanation: "«اسْتَعَارَتْ» dagi sukun va «الطَّالِبَةُ» dagi alif-lom sukunini qovushtirmaslik uchun kasra beriladi." }
          ],
          translations: [
            { uz: "Talaba qiz kutubxonadan ikkita yangi kitob oldi.", ar: "اسْتَعَارَتِ الطَّالِبَةُ كِتَابَيْنِ جَدِيدَيْنِ مِنَ الْمَكْتَبَةِ." },
            { uz: "Men arab tili haqida tadqiqot yozyapman.", ar: "أَكْتُبُ بَحْثًا عَنِ اللُّغَةِ الْعَرَبِيَّةِ." },
            { uz: "Bugun muhim ma’ruzada qatnashdim.", ar: "حَضَرْتُ مُحَاضَرَةً مُهِمَّةً الْيَوْمَ." },
            { uz: "Biz yozish ko‘nikmasini rivojlantiramiz.", ar: "نُطَوِّرُ مَهَارَةَ الْكِتَابَةِ." },
            { uz: "Imtihondan oldin darslarni takrorlayman.", ar: "أُرَاجِعُ الدُّرُوسَ قَبْلَ الِامْتِحَانِ." }
          ]
        },
        {
          id: "u2",
          titleUz: "Madaniyat va hikmat",
          titleAr: "الثَّقَافَةُ وَالْحِكْمَةُ",
          vocabulary: [
            { ar: "حِكْمَةٌ", uz: "Hikmat", exampleAr: "الْحِكْمَةُ ضَالَّةُ الْمُؤْمِنِ" },
            { ar: "مَقُولَةٌ", uz: "Hikmatli so‘z / iqtibos", exampleAr: "هَذِهِ مَقُولَةٌ مَشْهُورَةٌ" },
            { ar: "تُرَاثٌ", uz: "Meros", exampleAr: "نَحْفَظُ التُّرَاثَ الثَّقَافِيَّ" },
            { ar: "أَدَبٌ", uz: "Adabiyot / odob", exampleAr: "الْأَدَبُ الْعَرَبِيُّ غَنِيٌّ" },
            { ar: "تَفَكُّرٌ", uz: "Tafakkur / chuqur o‘ylash", exampleAr: "التَّفَكُّرُ يَفْتَحُ أَبْوَابَ الْفَهْمِ" }
          ],
          quizzes: [
            { question: "«تُرَاثٌ» so‘zining ma’nosi nima?", options: ["Meros", "Sayyor", "Savol", "Havo"], answerIndex: 0, explanation: "«تُرَاثٌ» — meros." },
            { question: "«مَقُولَةٌ» so‘zi nimani bildiradi?", options: ["Hikmatli gap / iqtibos", "Qissa", "Lug‘at", "Xarita"], answerIndex: 0, explanation: "«مَقُولَةٌ» — aytilgan hikmatli so‘z." },
            { question: "«التَّفَكُّرُ» so‘zining ma’nosi nima?", options: ["Tafakkur qilish", "Unutish", "Shoshilish", "Dam olish"], answerIndex: 0, explanation: "«تَفَكُّرٌ» — chuqur fikrlash, tafakkur." },
            { question: "«أَدَبٌ» so‘zi qanday ma’nolarni beradi?", options: ["Adabiyot va odob", "Faqat sport", "Faqat iqtisod", "Faqat geografiya"], answerIndex: 0, explanation: "Kontekstga qarab adabiyot yoki odob-axloq ma’nosini beradi." },
            { question: "«مَشْهُورَةٌ» so‘zining ma’nosi nima?", options: ["Mashhur", "Noma’lum", "Qadimiy", "Qiyin"], answerIndex: 0, explanation: "«مَشْهُورَةٌ» — mashhur (muannas)." }
          ],
          translations: [
            { uz: "Bu mashhur hikmatli so‘zdir.", ar: "هَذِهِ مَقُولَةٌ مَشْهُورَةٌ." },
            { uz: "Biz madaniy merosni asraymiz.", ar: "نَحْفَظُ التُّرَاثَ الثَّقَافِيَّ." },
            { uz: "Arab adabiyoti boy.", ar: "الْأَدَبُ الْعَرَبِيُّ غَنِيٌّ." },
            { uz: "Tafakkur tushunish eshiklarini ochadi.", ar: "التَّفَكُّرُ يَفْتَحُ أَبْوَابَ الْفَهْمِ." },
            { uz: "Hikmatli so‘zlarni yozib boraman.", ar: "أَكْتُبُ الْحِكَمَ وَالْمَقُولَاتِ." }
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
      description: "Murakkab mavzular uchun so‘z va iboralar. Ichki fazilatlar va axloq bo‘limlari.",
      units: [
        {
          id: "u1",
          titleUz: "Insoniy fazilatlar (Sifatul batiniya)",
          titleAr: "الصِّفَاتُ الْبَاطِنِيَّةُ",
          vocabulary: [
            { ar: "طَمُوحٌ", uz: "Intiluvchan, yuksak maqsadli", exampleAr: "الشَّابُّ الطَّمُوحُ يَسْعَى إِلَى النَّجَاحِ" },
            { ar: "مُتَفَهِّمٌ", uz: "Tushunadigan, mulohazali", exampleAr: "الْمُعَلِّمُ الْمُتَفَهِّمُ يُسَاعِدُ طُلَّابَهُ" },
            { ar: "مُتَفَائِلٌ", uz: "Nekbin, optimistik", exampleAr: "الْمُتَفَائِلُ يَرَى الْأَمَلَ فِي كُلِّ حَالٍ" },
            { ar: "مُتَشَائِمٌ", uz: "Badbin, pessimistik", exampleAr: "الْمُتَشَائِمُ يَشْكُو دَائِمًا" },
            { ar: "أَنَانِيٌّ", uz: "Xudbin", exampleAr: "الْإِنْسَانُ الْأَنَانِيُّ يُفَكِّرُ فِي نَفْسِهِ فَقَطْ" }
          ],
          quizzes: [
            { question: "«Intiluvchan» sifatining arabcha muqobili qaysi?", options: ["أَنَانِيٌّ", "طَمُوحٌ", "حَقُودٌ", "نَمَّامٌ"], answerIndex: 1, explanation: "«طَمُوحٌ» — yuksak maqsadlarga intiluvchi." },
            { question: "«مُتَفَائِلٌ» so‘zining ziddi qaysi?", options: ["مُتَشَائِمٌ", "كَرِيمٌ", "صَادِقٌ", "عَالِمٌ"], answerIndex: 0, explanation: "«مُتَفَائِلٌ» (nekbin) ning ziddi «مُتَشَائِمٌ» (badbin)." },
            { question: "«مُتَفَهِّمٌ» so‘zining ma’nosi nima?", options: ["Tushunadigan, mulohazali", "G‘azablangan", "Dangasa", "Baxil"], answerIndex: 0, explanation: "«مُتَفَهِّمٌ» — boshqalarni tushunadigan." },
            { question: "«أَنَانِيٌّ» so‘zi qanday xislatni bildiradi?", options: ["Xudbinlik", "Saxovat", "Kamtarlik", "Jasorat"], answerIndex: 0, explanation: "«أَنَانِيٌّ» — faqat o‘zini o‘ylaydigan, xudbin." },
            { question: "«الشَّابُّ الطَّمُوحُ» birikmasida «الطَّمُوحُ» qanday vazifada kelgan?", options: ["Na’t (sifat)", "Mubtado", "Maf’ul bihi", "Harfi jar"], answerIndex: 0, explanation: "«الطَّمُوحُ» o‘zidan oldingi «الشَّابُّ» ni sifatlaydi." }
          ],
          translations: [
            { uz: "Intiluvchan yigit muvaffaqiyatga erishish uchun harakat qiladi.", ar: "الشَّابُّ الطَّمُوحُ يَسْعَى إِلَى تَحْقِيقِ النَّجَاحِ." },
            { uz: "Tushunadigan ustoz talabalariga yordam beradi.", ar: "الْمُعَلِّمُ الْمُتَفَهِّمُ يُسَاعِدُ طُلَّابَهُ." },
            { uz: "Nekbin inson har doim umid ko‘radi.", ar: "الْمُتَفَائِلُ يَرَى الْأَمَلَ دَائِمًا." },
            { uz: "Badbin kishi ko‘pincha shikoyat qiladi.", ar: "الْمُتَشَائِمُ يَشْكُو غَالِبًا." },
            { uz: "Xudbin odam faqat o‘zi haqida o‘ylaydi.", ar: "الْإِنْسَانُ الْأَنَانِيُّ يُفَكِّرُ فِي نَفْسِهِ فَقَطْ." }
          ]
        },
        {
          id: "u2",
          titleUz: "Axloqiy ogohlantirishlar",
          titleAr: "الْأَخْلَاقُ وَالسُّلُوكُ",
          vocabulary: [
            { ar: "نَمَّامٌ", uz: "Chaqimchi", exampleAr: "النَّمَّامُ يُفْسِدُ بَيْنَ النَّاسِ" },
            { ar: "حَقُودٌ", uz: "Kek saqlovchi", exampleAr: "الْحَقُودُ لَا يَعْرِفُ الرَّاحَةَ" },
            { ar: "مُتَسَرِّعٌ", uz: "Shoshqaloq", exampleAr: "الْمُتَسَرِّعُ يَقَعُ فِي الْخَطَأِ" },
            { ar: "عَدُوٌّ", uz: "Dushman", exampleAr: "الْجَهْلُ عَدُوُّ الْإِنْسَانِ" },
            { ar: "صِدْقٌ", uz: "To‘g‘rilik, sadoqat", exampleAr: "الصِّدْقُ يُنْجِي" }
          ],
          quizzes: [
            { question: "«عَدُوٌّ» so‘zining o‘zbekcha tarjimasi nima?", options: ["Do‘st", "Dushman", "Qo‘shni", "Safardosh"], answerIndex: 1, explanation: "«عَدُوٌّ» — dushman." },
            { question: "«نَمَّامٌ» so‘zi nimani anglatadi?", options: ["Chaqimchi", "Olim", "Tarjimon", "Sayohatichi"], answerIndex: 0, explanation: "«نَمَّامٌ» — gap tashuvchi, chaqimchi." },
            { question: "«مُتَسَرِّعٌ» so‘zining ma’nosi nima?", options: ["Shoshqaloq", "Sabrli", "Ehtiyotkor", "Bosiq"], answerIndex: 0, explanation: "«مُتَسَرِّعٌ» — o‘ylamay shoshiladigan, shoshqaloq." },
            { question: "«حَقُودٌ» so‘zi qanday ma’noda keladi?", options: ["Kek saqlovchi", "Mehmondo‘st", "Ziyrak", "Soddadil"], answerIndex: 0, explanation: "«حَقُودٌ» — qalbida kek/adovat saqlovchi." },
            { question: "«الصِّدْقُ يُنْجِي» gapining ma’nosi nima?", options: ["To‘g‘rilik najot beradi", "Yolg‘on foyda keltiradi", "Shoshilish yaxshi", "Sukut zarar"], answerIndex: 0, explanation: "«الصِّدْقُ» — to‘g‘rilik, «يُنْجِي» — qutqaradi / najot beradi." }
          ],
          translations: [
            { uz: "Chaqimchi odamlar orasini buzadi.", ar: "النَّمَّامُ يُفْسِدُ بَيْنَ النَّاسِ." },
            { uz: "Shoshqaloq xatoga yo‘l qo‘yadi.", ar: "الْمُتَسَرِّعُ يَقَعُ فِي الْخَطَأِ." },
            { uz: "Kek saqlovchi rohatni bilmaydi.", ar: "الْحَقُودُ لَا يَعْرِفُ الرَّاحَةَ." },
            { uz: "Jaholat insonning dushmanidir.", ar: "الْجَهْلُ عَدُوُّ الْإِنْسَانِ." },
            { uz: "To‘g‘rilik insonni qutqaradi.", ar: "الصِّدْقُ يُنْجِي صَاحِبَهُ." }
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
      description: "Yuqori darajadagi akademik va hikmatli matnlar. Shukronalik va saodat bo‘limi.",
      units: [
        {
          id: "u1",
          titleUz: "Saodat kalitlari va shukronalik",
          titleAr: "مَفَاتِيحُ السَّعَادَةِ وَالشُّكْرُ",
          vocabulary: [
            { ar: "الشُّكْرُ", uz: "Shukronalik", exampleAr: "الشُّكْرُ قَيْدُ النِّعَمِ الْمَوْجُودَةِ" },
            { ar: "نِعْمَةٌ", uz: "Ne’mat", exampleAr: "الصِّحَّةُ نِعْمَةٌ عَظِيمَةٌ" },
            { ar: "قَيْدٌ", uz: "Bog‘lab turuvchi vosita", exampleAr: "الشُّكْرُ قَيْدُ النِّعَمِ" },
            { ar: "سَعَادَةٌ", uz: "Baxt-saodat", exampleAr: "مَفَاتِيحُ السَّعَادَةِ" },
            { ar: "مَوْجُودَةٌ", uz: "Mavjud bo‘lgan", exampleAr: "النِّعَمُ الْمَوْجُودَةُ وَالْمَفْقُودَةُ" }
          ],
          quizzes: [
            { question: "«مَفَاتِيحُ السَّعَادَةِ» iborasining ma’nosi nima?", options: ["Ilm eshiklari", "Saodat kalitlari", "Sabr mevalari", "Vaqt qadri"], answerIndex: 1, explanation: "«مَفَاتِيحُ» — kalitlar, «السَّعَادَةِ» — baxt-saodat." },
            { question: "«الشُّكْرُ قَيْدُ النِّعَمِ» jumlasida «قَيْدُ» nima ma’noni bildiradi?", options: ["Ne’matni ushlab/bog‘lab turuvchi narsa", "Ne’matning yo‘qolishi", "Yangi ne’mat", "Savol"], answerIndex: 0, explanation: "Shukronalik mavjud ne’matlarni zoye bo‘lishdan saqlaydi." },
            { question: "«نِعْمَةٌ» so‘zining ko‘pligi qaysi?", options: ["نِعَمٌ", "نِعْمَاتٌ", "Ikkalasi ham to‘g‘ri", "Hech biri"], answerIndex: 2, explanation: "«نِعْمَةٌ» ning «نِعَمٌ» hamda «نِعْمَاتٌ» shakllari ishlatiladi." },
            { question: "«مَوْجُودَةٌ» so‘zining ziddi qaysi?", options: ["مَفْقُودَةٌ", "كَبِيرَةٌ", "جَدِيدَةٌ", "سَهْلَةٌ"], answerIndex: 0, explanation: "«مَوْجُودَةٌ» — mavjud, «مَفْقُودَةٌ» — yo‘qolgan/topilmayotgan." },
            { question: "«الصِّحَّةُ نِعْمَةٌ عَظِيمَةٌ» gapining ma’nosi nima?", options: ["Salomatlik buyuk ne’mat", "Ilm qiyin ish", "Vaqt qimmat", "Safar uzoq"], answerIndex: 0, explanation: "«الصِّحَّةُ» — salomatlik, «عَظِيمَةٌ» — buyuk." }
          ],
          translations: [
            { uz: "Shukronalik mavjud ne’matlarni bog‘lab turuvchidir.", ar: "الشُّكْرُ قَيْدُ النِّعَمِ الْمَوْجُودَةِ." },
            { uz: "Salomatlik ulkan ne’matdir.", ar: "الصِّحَّةُ نِعْمَةٌ عَظِيمَةٌ." },
            { uz: "Saodat kalitlari qalb xotirjamligidadir.", ar: "مَفَاتِيحُ السَّعَادَةِ فِي طُمَأْنِينَةِ الْقَلْبِ." },
            { uz: "Ne’matlarga shukr qilish ularni ko‘paytiradi.", ar: "شُكْرُ النِّعَمِ يَزِيدُهَا." },
            { uz: "Mavjud ne’matlarning qadriga yetaylik.", ar: "لِنُقَدِّرِ النِّعَمَ الْمَوْجُودَةَ." }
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
      description: "Mumtoz va zamonaviy adabiy til darajasi. Balog‘at va uslub bo‘limi.",
      units: [
        {
          id: "u1",
          titleUz: "Balog‘at va uslub nazariyasi",
          titleAr: "الْبَلَاغَةُ وَأَسَالِيبُ التَّعْبِيرِ",
          vocabulary: [
            { ar: "الْبَلَاغَةُ", uz: "Balog‘at, fasohat ilmi", exampleAr: "الْبَلَاغَةُ مُطَابَقَةُ الْكَلَامِ لِمُقْتَضَى الْحَالِ" },
            { ar: "مُقْتَضَى الْحَالِ", uz: "Vaziyat va holat talabi", exampleAr: "يُرَاعِي الْبَلِيغُ مُقْتَضَى الْحَالِ" },
            { ar: "فَصَاحَةٌ", uz: "Fasohat, ravonlik va tiniqlik", exampleAr: "تَتَّسِمُ الْعِبَارَةُ بِالْفَصَاحَةِ" },
            { ar: "مَجَازٌ", uz: "Majoz, ko‘chma ma’no", exampleAr: "اسْتَخْدَمَ الشَّاعِرُ مَجَازًا بَدِيعًا" },
            { ar: "إِيجَازٌ", uz: "Ixchamlik / qisqa va serma’no ifoda", exampleAr: "الْإِيجَازُ مِنْ سِمَاتِ الْبَلَاغَةِ" }
          ],
          quizzes: [
            { question: "Balog‘atning klassik ta’rifi nimaga asoslanadi?", options: ["So‘zning holatga mos kelishiga", "Faqat qofiyaga", "Qisqa gaplarga", "Shevaga"], answerIndex: 0, explanation: "«مُطَابَقَةُ الْكَلَامِ لِمُقْتَضَى الْحَالِ» — nutqning vaziyat talabiga mos kelishi." },
            { question: "«إِيجَازٌ» so‘zining ma’nosi nima?", options: ["Ixchamlik, qisqa ifoda", "Cho‘zib yuborish", "Takrorlash", "Xato"], answerIndex: 0, explanation: "«إِيجَازٌ» — oz so‘z bilan ko‘p ma’no ifodalash." },
            { question: "«مَجَازٌ» balog‘atda nimani bildiradi?", options: ["Ko‘chma ma’no", "Haqiqiy ma’no", "Harfiy xato", "Tovush"], answerIndex: 0, explanation: "«مَجَازٌ» — so‘zning o‘z asl ma’nosidan boshqa ma’noda ko‘chma ishlatilishi." },
            { question: "«فَصَاحَةٌ» qanday xususiyat?", options: ["Ravonlik va ravshanlik", "Mavhumlik", "Qiyinlik", "Uzunlik"], answerIndex: 0, explanation: "«فَصَاحَةٌ» — so‘z va jumlaning ravon hamda tushunarli bo‘lishi." },
            { question: "«سِمَاتٌ» so‘zining birlik shakli qaysi?", options: ["سِمَةٌ", "سَامٍ", "سُمُوٌّ", "مِيسَمٌ"], answerIndex: 0, explanation: "«سِمَةٌ» — belgi, xususiyat; ko‘pligi «سِمَاتٌ»." }
          ],
          translations: [
            { uz: "Balog‘at — nutqning holat taqozosiga mos kelishidir.", ar: "الْبَلَاغَةُ مُطَابَقَةُ الْكَلَامِ لِمُقْتَضَى الْحَالِ." },
            { uz: "Ixchamlik balog‘at xususiyatlaridandir.", ar: "الْإِيجَازُ مِنْ سِمَاتِ الْبَلَاغَةِ." },
            { uz: "Shoir go‘zal majoziy ifodani qo‘lladi.", ar: "اسْتَخْدَمَ الشَّاعِرُ مَجَازًا بَدِيعًا." },
            { uz: "Jumla fasohat va ravonlik bilan ajralib turadi.", ar: "تَتَّسِمُ الْعِبَارَةُ بِالْفَصَاحَةِ وَالْبَيَانِ." },
            { uz: "Notiq vaziyat talabini hisobga oladi.", ar: "يُرَاعِي الْخَطِيبُ مُقْتَضَى الْحَالِ." }
          ]
        }
      ]
    }
  ]
};
