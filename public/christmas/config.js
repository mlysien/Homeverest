// ============================================================
// KONFIGURACJA — tu zmieniasz treści, pytania i bilet
// ============================================================
const CONFIG = {
  imie: "Kochanie",            // jak zwracać się do żony
  podpis: "Twój Mąż",           // podpis pod wiadomościami

  // --- Bilet: każde pole odkrywa jedno pytanie z quizu ---
  bilet: {
    skad:       { kod: "WRO", miasto: "Wrocław" },
    dokad:      { kod: "PMI", miasto: "Palma de Mallorca" },
    wylot:      "31.03.2027 · 06:00",
    powrot:     "05.04.2027 · 09:45",
    rezerwacja: ""
  },

  // --- Quiz ---
  // poprawna: indeks poprawnej odpowiedzi (0 = pierwsza)
  quiz: [
    {
      pytanie: "Gdybyś miała wybrać kategorię, z której chciałabyś mieć prezent, to jaka to by była?",
      odpowiedzi: ["Rozwój i edukacja", "Wspomnienia", "Luksusowe bajery", "Moda"],
      poprawna: 1,
      komentarz: "Wspomnienia! Dokładnie o to chodziło ✨"
    },
    {
      pytanie: "Ok, skoro wybrałaś wspomnienia, to najbardziej zależy Ci na:",
      odpowiedzi: ["Oglądaniu wspólnych zdjęć", "Pamiątkach schowanych w pudełku", "Tworzeniu nowych"],
      poprawna: 2,
      komentarz: "Tworzeniu nowych! Tak myślałem 😉"
    },
    {
      pytanie: "Czyli nowe wspomnienia. Ok, to w takim razie z kim chcesz je budować?",
      odpowiedzi: ["Z Matim", "Ze Stasiem", "Biorę wszystkich"],
      poprawna: 2,
      komentarz: "Wszyscy razem! Im nas więcej, tym lepiej 🎉"
    },
    {
      pytanie: "Dobrze, czyli chcesz budować wspomnienia z Matim i Stasiem. A powiedz mi jeszcze, z którego miejsca macie najwięcej wspomnień?",
      odpowiedzi: ["Wisła", "Praga", "Bielawa"],
      poprawna: 0,
      komentarz: "Wisła! Tyle pięknych chwil 🏔️"
    },
    {
      pytanie: "A w jakim klimacie powinno być to budowanie nowych wspomnień?",
      odpowiedzi: ["Góry", "Ciepełko", "I to, i to"],
      poprawna: 2,
      komentarz: "I góry, i ciepełko! Znam takie miejsce 😉"
    },
    {
      pytanie: "Dobrze, czyli już wiem prawie wszystko, zostało nam tylko kilka rzeczy do doprecyzowania. Gdzie?",
      odpowiedzi: ["Piękna Polska", "Zagranica", "Ogródek w domu"],
      poprawna: 1,
      komentarz: "Zagranica! Paszport w gotowości 🌍"
    },
    {
      pytanie: "Tak, czyli wybrałaś zagranicę, a bardziej…",
      odpowiedzi: ["Hiszpania", "Norwegia", "Słowacja"],
      poprawna: 0,
      komentarz: "Hiszpania! Olé! 💃"
    },
    {
      pytanie: "A czy już byliście w Hiszpanii?",
      odpowiedzi: ["Tak, w Maladze", "Nie, w ogóle"],
      poprawna: 0,
      komentarz: "Malaga! Piękne wspomnienia ☀️"
    },
    {
      pytanie: "Super, byliście w Maladze, to może teraz gdzie indziej?",
      odpowiedzi: ["Malaga", "Albacete", "Palma de Mallorca"],
      poprawna: 2,
      komentarz: "Palma de Mallorca! Chyba już wiesz, co to znaczy… 🌴"
    },
    {
      pytanie: "Dobra, to chyba już to mamy. Czy potwierdzasz, że chciałabyś zbudować nowe wspomnienia ze Stasiem i Matim w Palmie de Mallorca?",
      odpowiedzi: ["Tak", "Nie"],
      poprawna: 0,
      komentarz: "Wiedziałem! ❤️"
    }
  ],

  // --- Finał ---
  wiadomosc: "Słońce, morze, my dwoje. Pakuj walizkę — lecimy na Majorkę!",

  // --- Po kliknięciu „Spraw, żeby to była prawda”: gdzie jest prawdziwy bilet ---
  // UZUPEŁNIJ: wpisz prawdziwe miejsce, w którym schowasz bilet!
  prawdziwyBilet: {
    tytul: "Prawdziwy bilet już na Ciebie czeka",
    kroki: [
      "Idź do sypialni 🚪",
      "Otwórz szafę i zajrzyj na górną półkę 🧳",
      "W walizce znajdziesz kopertę z biletem ✉️"
    ]
  }
};
