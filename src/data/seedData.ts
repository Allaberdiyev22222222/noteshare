import type {
  Grade,
  NoteShareState,
  NoteType,
  PeerQuestion,
  StudentContributor,
  StudyNote,
  Subject,
} from '../types/noteshare';

export const SUBJECTS: Subject[] = [
  'Matematika',
  'Informatika',
  'Tarix',
  'Ingliz tili',
  'Fizika',
];

export const GRADES: Grade[] = [7, 8, 9, 10, 11];

export const NOTE_TYPES: NoteType[] = [
  'Konspekt',
  'Test to‘plami',
  'Formula/Qisqartma',
];

export const INITIAL_NOTES: StudyNote[] = [
  {
    id: 'note-1',
    title: 'Kvadrat tenglamalar va Viyet teoremasi: to‘liq qo‘llanma',
    subject: 'Matematika',
    grade: 8,
    type: 'Konspekt',
    author: 'Dilnoza Tursunova',
    createdAt: '2026-12-10',
    summary:
      'Diskriminant usuli, chala kvadrat tenglamalar va Viyet teoremasini tez qo‘llash bo‘yicha bosqichma-bosqich izohlar hamda misollar.',
    readMinutes: 6,
    downloads: 184,
    likes: 47,
    content: `# Kvadrat tenglamalar va Viyet teoremasi

Kvadrat tenglamaning umumiy ko‘rinishi: \`ax^2 + bx + c = 0\`, bu yerda \`a != 0\`.

## 1. Diskriminant formulasi
Diskriminant quyidagi formula orqali hisoblanadi:

\`\`\`formula
D = b^2 - 4ac
\`\`\`

- Agar \`D > 0\` bo‘lsa, tenglama **2 ta** haqiqiy ildizga ega: \`x1,2 = (-b ± √D) / (2a)\`
- Agar \`D = 0\` bo‘lsa, tenglama **1 ta** (takroriy) ildizga ega: \`x = -b / (2a)\`
- Agar \`D < 0\` bo‘lsa, tenglamaning haqiqiy ildizlari yo‘q.

## 2. Keltirilgan kvadrat tenglama va Viyet teoremasi
Agar \`a = 1\` bo‘lsa, ya’ni \`x^2 + px + q = 0\` ko‘rinishida berilsa:

\`\`\`formula
x1 + x2 = -p
x1 · x2 = q
\`\`\`

### Amaliy misol
\`x^2 - 7x + 12 = 0\` tenglamani Viyet teoremasi bilan yechamiz:
1. Yig‘indisi \`7\`, ko‘paytmasi \`12\` bo‘lgan ikkita sonni topamiz.
2. Bu sonlar \`3\` va \`4\` dir (\`3 + 4 = 7\`, \`3 · 4 = 12\`).
3. Javob: \`x1 = 3\`, \`x2 = 4\`.

> Maslahat: Imtihonda avval \`a + b + c = 0\` yoki \`a - b + c = 0\` xususiy holatlarini tekshirib ko‘ring — bu hisoblash vaqtini 3 barobar tejaydi.`,
  },
  {
    id: 'note-2',
    title: 'Python dasturlash asoslari: Ro‘yxatlar va Sikllar bo‘yicha 15 ta test',
    subject: 'Informatika',
    grade: 9,
    type: 'Test to‘plami',
    author: 'Jasurbek Olimov',
    createdAt: '2026-12-11',
    summary:
      'List comprehension, for/while sikllari va indeksatsiya mavzulari yuzasidan nazorat ishi hamda olimpiada tayyorgarligi uchun test savollari.',
    readMinutes: 8,
    downloads: 142,
    likes: 39,
    content: `# Python: Ro‘yxatlar (List) va Sikllar Test To‘plami

Har bir savolning kodini diqqat bilan o‘qing va natijani toping. Javoblar kaliti oxirida berilgan.

## Savollar

### 1-savol
Quyidagi kod ekranga nimani chiqaradi?
\`\`\`python
sonlar = [2, 4, 6, 8, 10]
print(sonlar[1:4])
\`\`\`
- A) \`[2, 4, 6]\`
- B) \`[4, 6, 8]\`
- C) \`[4, 6, 8, 10]\`
- D) \`[6, 8]\`

### 2-savol
Ro‘yxat elementlari yig‘indisini topish sikli qanday ishlaydi?
\`\`\`python
natija = 0
for i in range(1, 6, 2):
    natija += i
print(natija)
\`\`\`
- A) \`6\`
- B) \`9\`
- C) \`15\`
- D) \`7\`

### 3-savol
\`[x**2 for x in range(4) if x % 2 == 1]\` ifodasining qiymati nima?
- A) \`[1, 9]\`
- B) \`[0, 4]\`
- C) \`[1, 4, 9]\`
- D) \`[9]\`

## Javoblar kaliti
1. **B** — \`1\`-indeksdan \`4\`-indeksgacha (\`4\` kirmaydi) kesma olinadi.
2. **B** — \`range(1, 6, 2)\` ketma-ketligi \`1, 3, 5\` sonlarini beradi, yig‘indisi \`9\`.
3. **A** — Faqat toq sonlar (\`1\` va \`3\`) kvadratga oshiriladi.`,
  },
  {
    id: 'note-3',
    title: 'Kinematika va Dinamika: Imtihon uchun barcha asosiy formulalar',
    subject: 'Fizika',
    grade: 10,
    type: 'Formula/Qisqartma',
    author: 'Madina Rustamova',
    createdAt: '2026-12-12',
    summary:
      'Tekis va tekis tezlanuvchan harakat, Nyuton qonunlari, impuls va energiya saqlanish qonunlarining qisqa formulalar jamlanmasi.',
    readMinutes: 5,
    downloads: 231,
    likes: 64,
    content: `# Kinematika va Dinamika Formulalar Jamlanmasi

## 1. Tekis tezlanuvchan harakat
\`\`\`formula
v = v0 + a·t
S = v0·t + (a·t^2) / 2
v^2 - v0^2 = 2·a·S
\`\`\`

## 2. Aylana bo‘ylab harakat
- Burchak tezligi: \`ω = 2π / T = 2π·ν\`
- Chiziqli tezlik: \`v = ω · R\`
- Markazga intilma tezlanish: \`a_m = v^2 / R = ω^2 · R\`

## 3. Nyuton qonunlari va Kuchlar
\`\`\`formula
F = m · a
F_ishq = μ · N
F_elast = -k · Δx
\`\`\`

## 4. Ish, Quvvat va Energiya
- Kinetik energiya: \`E_k = (m · v^2) / 2\`
- Potensial energiya: \`E_p = m · g · h\`
- Mexanik ish: \`A = F · S · cos(α)\`

> Eslatma: Masalalarni yechishda barcha kattaliklarni avval **SI (Xalqaro birliklar tizimi)** ga o‘tkazing: masofa metrda (\`m\`), massa kilogrammda (\`kg\`), vaqt sekundda (\`s\`).`,
  },
  {
    id: 'note-4',
    title: 'O‘zbekiston tarixi: Amir Temur va Temuriylar davri xronologiyasi',
    subject: 'Tarix',
    grade: 7,
    type: 'Konspekt',
    author: 'Sardorbek Valiyev',
    createdAt: '2026-12-09',
    summary:
      '1370–1507-yillar oralig‘idagi eng muhim siyosiy voqealar, davlat boshqaruvi tizimi va ilm-fan rivoji haqida tizimli konspekt.',
    readMinutes: 7,
    downloads: 118,
    likes: 34,
    content: `# Amir Temur va Temuriylar davri (1370–1507)

## Asosiy sanalar xronologiyasi
1. **1336-yil 9-aprel** — Amir Temur Kesh (Shahrisabz) yaqinidagi Xo‘ja Ilg‘or qishlog‘ida tavallud topdi.
2. **1370-yil** — Balx qurultoyida Amir Temur Movarounnahrning oliy hukmdori deb e’lon qilindi. Samarqand poytaxt etib belgilandi.
3. **1395-yil** — Tarak daryosi bo‘yida To‘xtamishxon qo‘shini ustidan hal qiluvchi g‘alaba qozonildi.
4. **1402-yil** — Anqara jangida Usmonli sultoni Boyazid Yildirim mag‘lub etildi.
5. **1409–1449-yillar** — Mirzo Ulug‘bekning Movarounnahrdagi hukmronlik davri.

## Davlat boshqaruvi va madaniyat
- **"Temur tuzuklari"** asarida davlatni boshqarish, qo‘shin tuzilishi va adolat tamoyillari bayon etilgan.
- Samarqandda **Ulug‘bek rasadxonasi** (1428–1429) qurilib, 1018 ta yulduzning jadvali — *"Ziji jadidi Ko‘ragoniy"* tuzildi.
- Alisher Navoiy turkiy tilda *"Xamsa"* dostonlarini yaratib, adabiy tilni yuksak cho‘qqiga olib chiqdi.`,
  },
  {
    id: 'note-5',
    title: 'English Grammar: Conditionals (0, 1, 2, 3) va DTM test mashqlari',
    subject: 'Ingliz tili',
    grade: 11,
    type: 'Test to‘plami',
    author: 'Malika Ismoilova',
    createdAt: '2026-12-13',
    summary:
      'Shart gaplarning barcha turlari formulalari, farqlari va kirish imtihonlarida ko‘p tushadigan tuzoq savollar tahlili.',
    readMinutes: 6,
    downloads: 196,
    likes: 53,
    content: `# English Conditionals (Shart gaplar)

## Tezkor formula jadvali
- **Zero Conditional** (Umumiy haqiqat): \`If + Present Simple, Present Simple\`
- **First Conditional** (Kelajakdagi real ehtimol): \`If + Present Simple, will + V1\`
- **Second Conditional** (Hozirgi noreal holat): \`If + Past Simple (were), would + V1\`
- **Third Conditional** (O‘tgan zamondagi afsus): \`If + Past Perfect, would have + V3\`

## Nazorat testlari

### 1. Choose the correct answer:
*"If she ___ harder last semester, she would have passed the final exam easily."*
- A) studied
- B) had studied
- C) studies
- D) would study

### 2. Choose the correct answer:
*"If I ___ you, I would start revising physics formulas today."*
- A) am
- B) was
- C) were
- D) had been

### 3. Choose the correct answer:
*"Unless it ___ tomorrow, we will hold the study club outdoors."*
- A) rains
- B) will rain
- C) rained
- D) doesn't rain

## Javoblar va izoh
1. **B) had studied** — \`would have passed\` ko‘rsatkichi **Third Conditional** ekanini bildiradi.
2. **C) were** — Maslahat berishda (\`If I were you\`) doimo **were** ishlatiladi.
3. **A) rains** — \`Unless\` o‘zi inkor ma’nosini beradi (\`If not\`), shuning uchun undan keyin inkor fe’l kelmaydi.`,
  },
  {
    id: 'note-6',
    title: 'Logarifmlar va ko‘rsatkichli tenglamalar: Xossalar varaqasi',
    subject: 'Matematika',
    grade: 11,
    type: 'Formula/Qisqartma',
    author: 'Azizbek Karimov',
    createdAt: '2026-12-08',
    summary:
      'Logarifmning asosiy ayniyati, asosni almashtirish formulasi va tengsizliklarda ishora o‘zgarish qoidalari.',
    readMinutes: 4,
    downloads: 165,
    likes: 42,
    content: `# Logarifmlar bo‘yicha tezkor qo‘llanma

\`log_a(b) = c\` ifodasi \`a^c = b\` ga teng kuchli (bu yerda \`a > 0, a != 1, b > 0\`).

## Asosiy xossalar
\`\`\`formula
a^(log_a(b)) = b
log_a(x · y) = log_a(x) + log_a(y)
log_a(x / y) = log_a(x) - log_a(y)
log_a(b^k) = k · log_a(b)
log_(a^m)(b^n) = (n / m) · log_a(b)
\`\`\`

## Asosni almashtirish
\`\`\`formula
log_a(b) = log_c(b) / log_c(a)
log_a(b) = 1 / log_b(a)
\`\`\`

> Muhim qoida: Logarifmik tengsizlik yechayotganda asos \`0 < a < 1\` oraliqda bo‘lsa, tengsizlik ishorasi **qarama-qarshisiga o‘zgaradi**!`,
  },
  {
    id: 'note-7',
    title: 'Algoritmlar murakkabligi (Big-O) va saralash usullari',
    subject: 'Informatika',
    grade: 10,
    type: 'Konspekt',
    author: 'Jasurbek Olimov',
    createdAt: '2026-12-07',
    summary:
      'O(1), O(log n), O(n), O(n log n) murakkablik darajalari hamda Binary Search va Merge Sort algoritmlari tahlili.',
    readMinutes: 7,
    downloads: 97,
    likes: 28,
    content: `# Algoritmlar va Big-O Murakkablik

Dastur samaradorligini baholashda kiruvchi ma’lumot hajmi \`n\` ortishi bilan vaqt qanday o‘zgarishini \`Big-O\` notatsiyasi orqali o‘lchaymiz.

## Asosiy darajalar
- **O(1)** — Doimiy vaqt (masalan, massivdan indeks orqali element olish).
- **O(log n)** — Logarifmik vaqt (tartiblangan massivda **Ikkilik qidiruv / Binary Search**).
- **O(n)** — Chiziqli vaqt (bitta sikl orqali barcha elementlarni ko‘rib chiqish).
- **O(n log n)** — Tezkor saralashlar (**Merge Sort**, **Quick Sort**).
- **O(n^2)** — Ichma-ich sikllar (**Bubble Sort**, **Selection Sort**).

## Binary Search misoli (Python)
\`\`\`python
def ikkilik_qidiruv(arr, maqsad):
    chap, ong = 0, len(arr) - 1
    while chap <= ong:
        orta = (chap + ong) // 2
        if arr[orta] == maqsad:
            return orta
        elif arr[orta] < maqsad:
            chap = orta + 1
        else:
            ong = orta - 1
    return -1
\`\`\``,
  },
  {
    id: 'note-8',
    title: 'Elektr toki qonunlari: Om va Joul-Lens qonunlari konspekti',
    subject: 'Fizika',
    grade: 8,
    type: 'Konspekt',
    author: 'Madina Rustamova',
    createdAt: '2026-12-06',
    summary:
      'Zanjirning bir qismi va to‘liq zanjir uchun Om qonuni, ketma-ket va parallel ulashda qarshilikni hisoblash.',
    readMinutes: 5,
    downloads: 134,
    likes: 31,
    content: `# O‘zgarmas elektr toki qonunlari

## 1. Om qonuni
Zanjirning bir qismi uchun tok kuchi kuchlanishga to‘g‘ri, qarshilikka teskari proporsional:
\`\`\`formula
I = U / R
R = ρ · (l / S)
\`\`\`

## 2. O‘tkazgichlarni ulash turlari
- **Ketma-ket ulash**: \`I = I1 = I2\`, \`U = U1 + U2\`, \`R_um = R1 + R2\`
- **Parallel ulash**: \`U = U1 = U2\`, \`I = I1 + I2\`, \`1/R_um = 1/R1 + 1/R2\`

## 3. Joul-Lens qonuni
Tok o‘tganda o‘tkazgichda ajralib chiqadigan issiqlik miqdori:
\`\`\`formula
Q = I^2 · R · t = U · I · t
\`\`\``,
  },
  {
    id: 'note-9',
    title: 'Present Perfect vs Past Simple: Farqlar va amaliy test',
    subject: 'Ingliz tili',
    grade: 8,
    type: 'Konspekt',
    author: 'Malika Ismoilova',
    createdAt: '2026-12-05',
    summary:
      'Aniq vaqt ko‘rsatkichi bo‘lgan va natijasi hozirga bog‘liq zamonlarni adashtirmaslik uchun qoidalar va kalit so‘zlar.',
    readMinutes: 5,
    downloads: 151,
    likes: 37,
    content: `# Present Perfect vs Past Simple

## Asosiy farq
- **Past Simple**: O‘tmishda tugagan va **aniq vaqti ma’lum** bo‘lgan ish-harakat (\`yesterday, in 2022, two days ago\`).
- **Present Perfect**: Vaqti muhim emas, **natijasi hozir muhim** yoki tajribani bildiradi (\`already, yet, just, ever, never, since, for\`).

## Taqqoslash misollari
1. *I **lost** my notebook yesterday.* (Qachon? Kecha — aniq vaqt bor.)
2. *I **have lost** my notebook.* (Natijasi hozir ham bor — daftarsiz qoldim.)

> Eslab qoling: \`When?\` so‘rog‘iga javob beruvchi savol doimo **Past Simple** da tuziladi: *"When did you finish the test?"*`,
  },
  {
    id: 'note-10',
    title: 'Jahon tarixi: XIX asr sanoat inqilobi va asosiy ixtirolar',
    subject: 'Tarix',
    grade: 9,
    type: 'Test to‘plami',
    author: 'Sardorbek Valiyev',
    createdAt: '2026-12-04',
    summary:
      'Yevropa va AQShda sanoat to‘ntarishi, bug‘ mashinalari, temir yo‘l tarmoqlari va ijtimoiy o‘zgarishlar yuzasidan 10 ta savol.',
    readMinutes: 6,
    downloads: 88,
    likes: 22,
    content: `# XIX asr Sanoat Inqilobi — Nazorat testi

## Test savollari
1. **Birinchi sanoat inqilobi qaysi davlatda boshlangan?**
   - A) Fransiya
   - B) Buyuk Britaniya
   - C) Germaniya
   - D) AQSh
2. **Bug‘ lokomotivini takomillashtirib, birinchi jamoat temir yo‘lini kim qurgan?**
   - A) Jorj Stefenson
   - B) Tomas Edison
   - C) Jeyms Uatt
   - D) Maykl Faradey
3. **Ichki yonuv dvigateli va elektr energiyasi qaysi inqilob bosqichiga tegishli?**
   - A) Birinchi sanoat inqilobi
   - B) Ikkinchi sanoat inqilobi

## Javoblar
1. **B** — Buyuk Britaniya (XVIII asr oxiri — XIX asr boshlari).
2. **A** — Jorj Stefenson (1825-yil, Stokton-Darlington temir yo‘li).
3. **B** — Ikkinchi sanoat inqilobi (XIX asr oxiri).`,
  },
];

export const INITIAL_QUESTIONS: PeerQuestion[] = [
  {
    id: 'q-1',
    title: 'Parametrli kvadrat tenglamada ildizlar musbat bo‘lish sharti qanday tekshiriladi?',
    subject: 'Matematika',
    grade: 10,
    details:
      'x^2 - (2a+1)x + a^2 = 0 tenglamaning ikkala ildizi ham musbat bo‘lishi uchun faqat D >= 0 yetarlimi yoki Viyet shartlarini ham yozish shartmi?',
    author: 'Bekzod Alimov',
    createdAt: '2 soat oldin',
    upvotes: 14,
    answers: [
      {
        id: 'ans-1',
        author: 'Dilnoza Tursunova',
        authorGrade: 11,
        content:
          'Faqat D >= 0 yetarli emas! Ikkala ildiz ham musbat bo‘lishi uchun 3 ta shart birga bajarilishi shart: 1) D >= 0 (haqiqiy ildizlar mavjudligi), 2) x1 + x2 = -b/a > 0 (yig‘indi musbat), 3) x1 · x2 = c/a > 0 (ko‘paytma musbat).',
        createdAt: '1 soat oldin',
        upvotes: 19,
      },
      {
        id: 'ans-2',
        author: 'Azizbek Karimov',
        authorGrade: 10,
        content:
          'To‘g‘ri, shuningdek ildizlar har xil ishorali deyilsa, c/a < 0 shartining o‘zi kifoya qiladi, chunki bunda D > 0 avtomatik bajariladi.',
        createdAt: '40 daqiqa oldin',
        upvotes: 7,
      },
    ],
  },
  {
    id: 'q-2',
    title: 'Pythonda list.sort() bilan sorted(list) ning asosiy farqi nimada?',
    subject: 'Informatika',
    grade: 9,
    details:
      'Olimpiada masalasida asl ro‘yxat tartibini saqlab qolishim kerak edi, lekin .sort() chaqirganimdan keyin eski indeksim yo‘qolib qoldi.',
    author: 'Sevara Niyozova',
    createdAt: '5 soat oldin',
    upvotes: 11,
    answers: [
      {
        id: 'ans-3',
        author: 'Jasurbek Olimov',
        authorGrade: 10,
        content:
          'list.sort() asl ro‘yxatning o‘zini joyida (in-place) o‘zgartiradi va None qaytaradi. Asl ro‘yxat buzilmasligi uchun yangi = sorted(eski_royxat) funksiyasidan foydalaning — u tartiblangan yangi ro‘yxat qaytaradi.',
        createdAt: '4 soat oldin',
        upvotes: 15,
      },
    ],
  },
  {
    id: 'q-3',
    title: 'Lift yuqoriga tezlanish bilan chiqayotganda jismning og‘irligi nega ortadi?',
    subject: 'Fizika',
    grade: 9,
    details:
      'Massa o‘zgarmas-ku, nega tarozi ko‘rsatkichi P = m(g + a) bo‘lib kattalashib ketadi?',
    author: 'Otabek Qodirov',
    createdAt: 'Kecha',
    upvotes: 9,
    answers: [
      {
        id: 'ans-4',
        author: 'Madina Rustamova',
        authorGrade: 10,
        content:
          'Massa (m) chindan ham o‘zgarmaydi, ammo jismning og‘irligi (P) — bu tayanchga beradigan bosim kuchidir. Lift yuqoriga a tezlanish bilan chiqayotganda pol jismni yuqoriga itarishi kerak: N - mg = ma, demak N = P = m(g + a) bo‘ladi.',
        createdAt: 'Kecha',
        upvotes: 12,
      },
    ],
  },
  {
    id: 'q-4',
    title: 'Ingliz tilida "Used to" va "Be used to" iboralarini qanday ajratamiz?',
    subject: 'Ingliz tili',
    grade: 10,
    details:
      'Testlarda ko‘pincha fe’l -ing qo‘shimchasi bilan keladimi yoki V1 shaklida qoladimi, adashib ketyapman.',
    author: 'Laylo Karimova',
    createdAt: '2 kun oldin',
    upvotes: 8,
    answers: [],
  },
];

export const INITIAL_CONTRIBUTORS: StudentContributor[] = [
  {
    id: 'stu-1',
    name: 'Madina Rustamova',
    grade: 10,
    sharedNotes: 14,
    helpfulAnswers: 28,
    points: 340,
  },
  {
    id: 'stu-2',
    name: 'Dilnoza Tursunova',
    grade: 11,
    sharedNotes: 12,
    helpfulAnswers: 22,
    points: 295,
  },
  {
    id: 'stu-3',
    name: 'Jasurbek Olimov',
    grade: 10,
    sharedNotes: 10,
    helpfulAnswers: 19,
    points: 245,
  },
  {
    id: 'stu-4',
    name: 'Malika Ismoilova',
    grade: 11,
    sharedNotes: 9,
    helpfulAnswers: 15,
    points: 210,
  },
  {
    id: 'stu-5',
    name: 'Sardorbek Valiyev',
    grade: 9,
    sharedNotes: 7,
    helpfulAnswers: 11,
    points: 165,
  },
  {
    id: 'stu-6',
    name: 'Azizbek Karimov',
    grade: 10,
    sharedNotes: 4,
    helpfulAnswers: 6,
    points: 115,
  },
  {
    id: 'stu-7',
    name: 'Sevara Niyozova',
    grade: 9,
    sharedNotes: 2,
    helpfulAnswers: 4,
    points: 65,
  },
];

export function createInitialState(): NoteShareState {
  return {
    notes: INITIAL_NOTES,
    questions: INITIAL_QUESTIONS,
    contributors: INITIAL_CONTRIBUTORS,
    likedNoteIds: [],
    savedNoteIds: ['note-1', 'note-3'],
    upvotedQuestionIds: [],
    upvotedAnswerIds: [],
    currentUserName: 'Azizbek Karimov',
  };
}
