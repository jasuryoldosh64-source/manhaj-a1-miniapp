export interface VocabItem {
  ar: string;
  uz: string;
}

export interface TestItem {
  q: string;
  options: string[];
  ans: number;
  exp: string;
}

export interface TranslationItem {
  uz: string;
  ar: string;
}

export interface Vahda {
  id: number;
  uzTitle: string;
  arTitle: string;
  vocab: VocabItem[];
  tests: TestItem[];
  translations: TranslationItem[];
}

export interface BookLevel {
  level: string;
  title: string;
  active: boolean;
  vahdas: Vahda[];
}

export interface PlatformData {
  books: BookLevel[];
}

export const PLATFORM_DATA: PlatformData = {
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
          vocab: [
            { ar: "مَرْحَبًا", uz: "Salom" },
            { ar: "أَهْلًا وَسَهْلًا", uz: "Xush kelibsiz" },
            { ar: "صَبَاحُ الخَيْرِ", uz: "Xayrli tong" },
            { ar: "كَيْفَ حَالُكَ؟", uz: "Ahvolingiz qanday?" },
            { ar: "بِخَيْرٍ، وَالحَمْدُ لِلَّهِ", uz: "Yaxshi, Allohga shukr" },
            { ar: "مِنْ أَيْنَ أَنْتَ؟", uz: "Qayerdansiz?" },
            { ar: "أَعْمَلُ", uz: "Ishlayman" },
            { ar: "مُعَلِّمَةٌ", uz: "Muallima" },
            { ar: "طَالِبَةٌ", uz: "Talaba qiz" },
            { ar: "جَامِعَةٌ", uz: "Universitet" },
            { ar: "مَدْرَسَةٌ", uz: "Maktab" },
            { ar: "صَدِيقٌ", uz: "Do'st" },
            { ar: "سَعِيدٌ بِلِقَائِكَ", uz: "Siz bilan uchrashganimdan xursandman" },
            { ar: "مَعَ السَّلَامَةِ", uz: "Salomat bo'ling" },
            { ar: "إِلَى اللِّقَاءِ", uz: "Uchrashguncha" }
          ],
          tests: [
            {
              q: "«سَعِيدٌ بِلِقَائِكَ» iborasining ma'nosi nima?",
              options: ["Siz bilan uchrashganimdan xursandman", "Ahvolingiz qanday?", "Xush kelibsiz", "Uchrashguncha"],
              ans: 0,
              exp: "«سَعِيدٌ بِلِقَائِكَ» — tanishuvda «Siz bilan uchrashganimdan xursandman» ma'nosida aytiladi."
            },
            {
              q: "«...... سَبُّورَةٌ» bo'sh o'rniga qaysi ko'rsatish olmoshi mos keladi?",
              options: ["هَذَا", "هَذِهِ", "هُوَ", "أَنْتَ"],
              ans: 1,
              exp: "«سَبُّورَةٌ» muannas (ayol jinsi) birlik so'z bo'lgani uchun «هَذِهِ» ishlatiladi."
            },
            {
              q: "«...... طَالِبَةٌ ذَكِيَّةٌ» gapida qaysi olmosh to'g'ri?",
              options: ["أَنْتَ", "أَنْتِ", "هُوَ", "هَذَا"],
              ans: 1,
              exp: "Murojaat qilinayotgan ayol/qiz shaxs uchun «أَنْتِ» ishlatiladi."
            },
            {
              q: "«...... تَعْمَلُ؟ — أَعْمَلُ مُعَلِّمًا.» savoliga qaysi so'roq so'zi mos?",
              options: ["مَنْ", "أَيْنَ", "مَاذَا", "كَيْفَ"],
              ans: 2,
              exp: "Nima ish qilishini so'rashda «مَاذَا تَعْمَلُ؟» ishlatiladi."
            },
            {
              q: "Oysha matnda qayerda ishlashini aytadi?",
              options: ["Universitetda", "Maktabda", "Kasalxonada", "Restoranda"],
              ans: 1,
              exp: "Oysha: «أَعْمَلُ مُعَلِّمَةً فِي الْمَدْرَسَةِ» (Maktabda muallima bo'lib ishlayman) deydi."
            }
          ],
          translations: [
            { uz: "Xayrli tong! Ahvolingiz qanday?", ar: "صَبَاحُ الخَيْرِ! كَيْفَ حَالُكَ؟" },
            { uz: "Yaxshi, Allohga shukr. Ismingiz nima?", ar: "بِخَيْرٍ، وَالحَمْدُ لِلَّهِ. مَا اسْمُكَ؟" },
            { uz: "Men universitetda ishlayman.", ar: "أَنَا أَعْمَلُ فِي الجَامِعَةِ." },
            { uz: "Bu mening do'stim Yasir, u Misrdan.", ar: "هَذَا صَدِيقِي يَاسِرٌ، هُوَ مِنْ مِصْرَ." },
            { uz: "Siz bilan uchrashganimdan xursandman. Uchrashguncha!", ar: "سَعِيدٌ بِلِقَائِكَ. إِلَى اللِّقَاءِ!" }
          ]
        },
        { id: 2, uzTitle: "Oila", arTitle: "الأُسْرَةُ", vocab: [], tests: [], translations: [] },
        { id: 3, uzTitle: "Uy-joy va yashash", arTitle: "السَّكَنُ", vocab: [], tests: [], translations: [] },
        { id: 4, uzTitle: "Kundalik hayot", arTitle: "الحَيَاةُ اليَوْمِيَّةُ", vocab: [], tests: [], translations: [] },
        { id: 5, uzTitle: "Taom va ichimliklar", arTitle: "الطَّعَامُ وَالشَّرَابُ", vocab: [], tests: [], translations: [] },
        { id: 6, uzTitle: "Namoz va ibodat", arTitle: "الصَّلَاةُ", vocab: [], tests: [], translations: [] },
        { id: 7, uzTitle: "O'qish va ta'lim", arTitle: "الدِّرَاسَةُ", vocab: [], tests: [], translations: [] },
        { id: 8, uzTitle: "Ish va kasblar", arTitle: "العَمَلُ", vocab: [], tests: [], translations: [] },
        { id: 9, uzTitle: "Bozor va xarid", arTitle: "التَّسَوُّقُ", vocab: [], tests: [], translations: [] },
        { id: 10, uzTitle: "Ob-havo", arTitle: "الجَوُّ", vocab: [], tests: [], translations: [] },
        { id: 11, uzTitle: "Odamlar va joylar", arTitle: "النَّاسُ وَالأَمَاكِنُ", vocab: [], tests: [], translations: [] },
        { id: 12, uzTitle: "Sevimli mashg'ulotlar", arTitle: "الهِوَايَاتُ", vocab: [], tests: [], translations: [] }
      ]
    },
    { level: "A2", title: "Al-Manhaj al-Alamiy (2-kitob)", active: false, vahdas: [] },
    { level: "B1", title: "Al-Manhaj al-Alamiy (3-kitob)", active: false, vahdas: [] },
    { level: "B2", title: "Al-Manhaj al-Alamiy (4-kitob)", active: false, vahdas: [] },
    { level: "C1", title: "Al-Manhaj al-Alamiy (5-kitob)", active: false, vahdas: [] },
    { level: "C2", title: "Al-Manhaj al-Alamiy (6-kitob)", active: false, vahdas: [] }
  ]
};
