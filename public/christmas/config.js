// ============================================================
// KONFIGURACJA — tu zmieniasz treści, pytania i bilet
// ============================================================
const CONFIG = {
  imie: "Kaś",                 // jak zwracać się do żony
  podpis: "Mat",                // podpis pod wiadomościami

  // --- Szczegóły lotu (drukowane na bilet.html) ---
  // Kod rezerwacji, numery lotów i pasażerowie są w dane-lotu.js (plik lokalny, poza repozytorium).
  // Bez niego bilet.html zaznacza brakujące pola na czerwono.
  bilet: {
    rezerwacja: "",
    loty: [
      { typ: "Wylot",  data: "31.03.2027", numer: "",
        z:  { kod: "WRO", miasto: "Wrocław",           lotnisko: "Port Lotniczy Wrocław" },
        do: { kod: "PMI", miasto: "Palma de Mallorca", lotnisko: "Aeropuerto de Palma de Mallorca" },
        odlot: "06:00", przylot: "08:50" },
      { typ: "Powrót", data: "05.04.2027", numer: "",
        z:  { kod: "PMI", miasto: "Palma de Mallorca", lotnisko: "Aeropuerto de Palma de Mallorca" },
        do: { kod: "WRO", miasto: "Wrocław",           lotnisko: "Port Lotniczy Wrocław" },
        odlot: "09:45", przylot: "12:35" }
    ]
  },

  // --- Quiz ---
  // poprawna: indeks poprawnej odpowiedzi (0 = pierwsza)
  // bledne (opcjonalnie): { indeks: "komunikat" } dla wybranych złych odpowiedzi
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
      bledne: { 2: "Taaa, na pewno 😂" },   // własny komunikat dla konkretnej złej odpowiedzi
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
      odpowiedzi: ["Ogródek", "Poza granicami", "Przed TV"],
      poprawna: 1,
      komentarz: "Poza granicami! Paszport w gotowości 🌍"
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
    }
  ],

  // --- Pasażerowie na bilecie (imię i nazwisko) — uzupełniane w dane-lotu.js ---
  pasazerowie: [],

  // --- Finał gry: gdzie czeka prezent ---
  prawdziwyBilet: {
    tytul: "Twój prezent już na Ciebie czeka",
    kroki: [
      "Udaj się do swojego pokoju 🚪",
      "Czeka tam na Ciebie nasz wysłannik — poznasz go po białym kolorze 🤍",
      "Nasz wysłannik ma dla Ciebie prezent — jest w kopercie ✉️"
    ]
  }
};
