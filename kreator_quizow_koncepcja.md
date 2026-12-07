# 🚀 Kreator Quizów i Trenerów Nauki (SaaS / Produkt Rodzinny APEX)

**Status:** Koncepcja zwalidowana rynkowo (wywiad z rodzicem / sąsiadem, 01.12.2026)  
**Fundament technologiczny:** Sprawdzony w boju silnik `quiz_silnik.js` + metodyka *Living AI Systems* (rozwijana na żywo z Batą 11 l. i Ys 9 l.)

---

## 1. Problem Rynkowy i Nasza Przewaga Konkurencyjna (USP)

Większość dostępnych narzędzi (Quizizz, Kahoot, Wordwall) jest projektowana pod nauczycieli lub przeładowana reklamami, płatnymi ścianami i skomplikowanymi formularzami. Rodzic wieczorem przed sprawdzianem potrzebuje **prostego, błyskawicznego narzędzia bez konieczności pisania promptów**.

### Co wyróżnia nasz system na tle konkurencji:
1. **Inteligentny „Wywiad AI” (Weryfikacja i Doprecyzowanie przed generowaniem):** System nie zgaduje w ciemno — sprawdza jakość wejścia i zadaje 2–3 szybkie pytania jednym kliknięciem, aby idealnie trafić w wymagania konkretnej klasy i sprawdzianu.
2. **Pakiet 2 w 1 (Trener Online + Ściągawka PDF A4):** Oprócz interaktywnego quizu z wyjaśnieniami po każdym pytaniu, system generuje jednostronicową kartę powtórzeniową PDF do wydruku (zasady, przykłady krok po kroku i typowe „pułapki”).
3. **Personalizacja pod dziecko z podstawówki (Klasy 1–8):** Bezpieczny widok bez reklam, podział materiału na krótkie moduły (po 8–10 pytań), system rang motywacyjnych oraz zwracanie się do dziecka po imieniu.
4. **Żywy Poligon R&D (*Living AI System*):** Każda nowa funkcja jest najpierw projektowana i testowana bojowo pod realne sprawdziany i konkursy Baty oraz Krzysia, a następnie udostępniana wszystkim użytkownikom.

---

## 2. Dwie Ścieżki Generowania Materiału (Zero-Friction Capture)

### Ścieżka A: Ze zdjęć podręcznika lub zeszytu (do 10 stron)
* Rodzic wrzuca od 1 do 10 zdjęć zrobionych telefonem.
* **Audyt Jakości AI (*Garbage In, Garbage Out*):** System sprawdza czytelność stron (np. ostrzega, jeśli strona nr 3 jest rozmazana i proponuje ponowne zdjęcie lub pominięcie).
* **Propozycja Struktury:** AI analizuje objętość materiału i sama proponuje optymalny układ, np.: *„Wykryłem 3 główne działy (łącznie 24 pytania — 3 moduły po 8 pytań). Czy taki podział pasuje?”*.

### Ścieżka B: Z krótkiego opisu tematu (np. „Klasa 5, dodawanie i odejmowanie ułamków zwykłych”)
* System analizuje zakres podstawy programowej dla danej klasy i zadaje **2–3 krótkie pytania doprecyzowujące (wybór przyciskami)**, np.:
  * *„Czy uwzględniamy ułamki o różnych mianownikach?”*
  * *„Czy dodać krótkie zadania tekstowe?”*
  * *„Czy wykluczyć mnożenie i dzielenie ułamków?”*
* Na tej podstawie dobiera liczbę modułów i pytań, generuje wyjaśnienia do każdego zadania oraz kartę nauki PDF.

---

## 3. Model Biznesowy i Cennik (Niski Próg Wejścia)

* **Darmowy Start (Freemium):** **1 pełny quiz + PDF za `0 zł`** po założeniu konta (rodzic natychmiast widzi efekt „WOW” i daje dziecku gotowy link na telefon).
* **Abonament Miesięczny:** **`9,90 zł / miesiąc`** — nielimitowane quizy i karty PDF dla dziecka na wszystkie przedmioty (brak prowizyjnego marnowania marży jak przy mikropłatnościach 1 zł).
* **Karnet na Cały Rok Szkolny:** **`49,90 zł / rok szkolny`** — jednorazowa płatność (BLIK / karta przez Stripe) i pełen spokój przed każdą klasówką.
* **Usługa Dodatkowa „Quiz VIP / Konkursowy na Zamówienie” (`29–49 zł` jednorazowo):** Indywidualne przygotowanie rozbudowanego pakietu treningowego (np. pod konkurs kuratoryjny, olimpiadę lub specyficzny materiał) z dedykowanymi grafikami, podziałem na etapy i ręczną kontrolą jakości (Tech Lead + Junior QA).

---

## 4. Strategia Akwizycji (Tanie Przejęcie Rynku) i Synergia z Akademią APEX

1. **Wirus Klasowy (*Zero-CAC*):** Przycisk na ekranie wyniku *„Wyślij link kolegom z klasy przed sprawdzianem 📲”* — jeden rodzic wrzuca quiz na grupę klasową lub wiadomość w dzienniku (Vulcan / Librus) i naturalnie przyciąga 20–30 kolejnych rodzin z tej samej klasy.
2. **Targetowane Google Ads / AdMob & SEO:** Wyświetlanie reklam w ekosystemie aplikacji dziennikowych (*Vulcan Eduvulcan*, *Librus*) oraz przejmowanie wyszukiwań typu *„sprawdzian klasa 5 ułamki quiz online”* (wykorzystanie 10-letniego doświadczenia w Google Ads i SEO).
3. **Most do Akademii APEX:** W stopce każdego wygenerowanego quizu dyskretny podpis: *„Stworzono w Kreatorze Quizów APEX — chcesz, żeby Twoje dziecko samo potrafiło zaprogramować taką aplikację? Poznaj Akademię APEX”*.

---

## 5. Plan Wdrożenia MVP (Lekki Stos Technologiczny)

* **Front-End & Silnik Quizu:** Rozszerzenie obecnego deterministycznego silnika `quiz_silnik.js` + generator czystego widoku do druku A4 (`@media print` / PDF).
* **Backend & Automatyzacja:** Lekki potok API (Webhook / serverless + model wizyjny AI zwracający ustrukturyzowany obiekt `JSON` z pytaniami i wyjaśnieniami).
* **Płatności i Subskrypcje:** Integracja ze **Stripe** (automatyczna obsługa BLIK/kart, subskrypcji i faktur bez ręcznego księgowania).

## 6. Docelowa Architektura Konta Użytkownika (Faza 2 — Prywatny Hub Ucznia)

Zamiast generować setki statycznych plików HTML, system działa w lekkim modelu **Multi-Tenant Hub** opartym na darmowym stosie chmurowym **Google Firebase** (sprawdzonym w *Smart Ward Board*):

1. **Logowanie bez tarcia (`Firebase Authentication`):** Rodzic loguje się jednym kliknięciem przez konto Google lub link e-mail (brak konieczności zapamiętywania haseł).
2. **Baza Quizów w Chmurze (`Cloud Firestore`):** Każdy utworzony przez AI pakiet (pytania JSON, wyjaśnienia, dane do ściągawki PDF A4) zapisywany jest jako lekki dokument przypisany do konta rodzica.
3. **Pulpit Ucznia (`dashboard.html` + `player.html?id=...`):**
   * Po zalogowaniu rodzic/uczeń widzi własną, prywatną listę kafelków ze wszystkimi utworzonymi quizami i kartami PDF (na wzór *Centrum Quizów Baty*) wraz ze statusem postępu.
   * Jeden uniwersalny odtwarzacz (`player.html`) uruchamia wybrany quiz po identyfikatorze, umożliwiając udostępnienie dziecku bezpośredniego linku na telefon bez konieczności logowania się na urządzeniu dziecka.


---

## 🚀 Mapa Rozwoju Produktu (Faza 3 — Funkcje Odróżniające od Zwykłego Czatu AI)
*(Wypracowane po audycie E2E z dnia 06.12.2026 — funkcje niedostępne w zwykłym oknie rozmowy z LLM)*

1. **Tasowanie kolejności odpowiedzi (Algorytm Fisher-Yates w JS):**
   * Automatyczne mieszanie pozycji opcji `A / B / C / D` po stronie klienta przy każdym uruchomieniu quizu oraz przy generowaniu wydruku PDF A4. Eliminuje grupowanie poprawnych odpowiedzi przez AI pod literą `A)` oraz zapobiega klikaniu z pamięci przy ponownym podejściu.
2. **Tryb „Popraw swoje błędy” (Inteligentna Dogrywka):**
   * Po zakończeniu testu przycisk umożliwiający natychmiastowe przejście wyłącznie tych pytań, na które uczeń odpowiedział błędnie.
3. **Tryb na czas (Stoper / Symulacja Konkursowa):**
   * Opcjonalny przełącznik przed startem quizu (np. odliczanie czasu na pytanie) przygotowujący uczniów pod presją czasu do konkursów przedmiotowych (np. *Alfik Matematyczny*).
4. **Udostępnianie testu jednym kliknięciem („📤 Wyślij klasie”):**
   * Generowanie publicznego linku do konkretnego quizu w chmurze, pozwalającego uczniowi udostępnić gotowy sprawdzian całej klasie przez Messenger/WhatsApp (naturalny silnik wirusowy).
5. **Generator Wariantu B / C z tego samego materiału („🔄 Nowy zestaw pytań” — Funkcja PRO):**
   * Wygenerowanie zupełnie nowego zestawu pytań na bazie zapisanego wcześniej tematu/notatek z przekazaniem listy dotychczasowych pytań jako wykluczeń (*Negative Context*), aby AI nie powtarzało tych samych zagadnień przy kolejnej powtórce.

---

## 🎮 Moduł Fazy 4: `APEX Live` — Turniej Klasowy na Żywo (Tryb Lekcyjny ala Kahoot)
*(Koncepcja wypracowana 07.12.2026 — kluczowa funkcja dla nauczycieli oraz ekspansji w szkołach typu SP nr 2)*

### 1. Idea i przewaga nad klasycznym Kahootem
* **Zero żmudnego wpisywania pytań przez nauczyciela:** Nauczyciel robi telefonem zdjęcie strony z podręcznika (lub wybiera gotowy quiz ze swojej biblioteki), klika **„🎮 Gra na żywo (Klasa)”** i w 20 sekund uruchamia turniej na tablicy multimedialnej.
* **Brak sztucznych limitów darmowego planu:** Cała klasa (25–35 uczniów) dołącza jednym kliknięciem przez **6-cyfrowy kod PIN** lub **kod QR** na smartfonach, bez zakładania kont.

### 2. Zasady rozgrywki (Mechanika Kahoot + APEX)
1. **Poczekalnia (Lobby — Tablica Multimediów `live-host.html`):**
   * Na dużym ekranie wyświetla się 6-cyfrowy kod PIN (np. `482 910`), kod QR oraz na bieżąco pojawiają się imiona/nicki dołączających uczniów (z wbudowanym filtrem wulgaryzmów / możliwością usunięcia niewłaściwego nicku przez nauczyciela jednym kliknięciem).
2. **Runda pytania (Stoper + Kolorowe Kafelki):**
   * Nauczyciel kliknięciem uruchamia pytanie. Na tablicy wyświetla się treść pytania, odliczanie czasu (np. `20 s` lub `30 s`) oraz 4 wyraźne opcje oznaczone kolorami i kształtami:
     * **Czerwony ▲ (`A`)** | **Niebieski ◆ (`B`)** | **Żółty ● (`C`)** | **Zielony ■ (`D`)**
   * Na telefonach uczniów (`live.html`) wyświetlają się 4 duże, wygodne przyciski na cały ekran (odporne na przypadkowe kliknięcie) — po oddaniu głosu telefon pokazuje ekran oczekiwania, aż wszyscy odpowiedzą lub skończy się czas.
3. **System punktacji za poprawność i refleks (0 – 1000 pkt):**
   * Błędna odpowiedź lub brak odpowiedzi = **`0 pkt`** (reset serii *Streak*).
   * Poprawna odpowiedź = **`500 – 1000 pkt`** w zależności od szybkości kliknięcia (np. `Math.round(1000 * (1 - (czasOdpowiedzi / limitCzasu) / 2))`) + drobny bonus za serię poprawnych odpowiedzi z rzędu (**🔥 Streak**).
4. **Tabela liderów po każdym pytaniu + Podium (1–2–3 miejsce):**
   * Po zamknięciu rundy tablica pokazuje prawidłową odpowiedź, wykres słupkowy jak głosowała klasa oraz **Top 5 uczniów** (a każdy uczeń widzi na swoim telefonie swoją pozycję i stratę punktów do osoby przed nim).
   * Na koniec wyświetla się uroczyste **Podium (1., 2., 3. miejsce)** oraz opcja zapisu raportu wyników dla nauczyciela.

### 3. Lekka architektura techniczna (Zero dodatkowych kosztów serwera)
* **Silnik czasu rzeczywistego:** Firebase Firestore (`onSnapshot`) — pełna synchronizacja tablicy nauczyciela ze smartfonami 30 uczniów bez własnego serwera WebSocket.
* **Izolacja plików (Separation of Concerns):**
  * `live-host.html` + `live-host.js` — panel prowadzącego na tablicę multimedialną / rzutnik.
  * `live.html` + `live.js` — lekki kontroler gracza na telefon ucznia (`PIN + Nick`).
* **Struktura Firestore:**
  * Kolekcja `live_rooms/{pin}` (stan gry: `lobby` / `question` / `leaderboard` / `finished`, `quizId`, `currentQIndex`, `questionStartedAtMs`, `timeLimitSec`).
  * Podkolekcja `live_rooms/{pin}/players/{playerId}` (`nick`, `score`, `streak`, `lastAnswerIdx`, `lastEarned`).
 
  * ---

## 🖼️ Moduł Fazy 5: Quizy Obrazkowe, Schematy i Mapy (Visual Learning)
*(Koncepcja wypracowana 07.12.2026 — rozszerzenie wzorowane na quizie biologicznym o komórkach autorstwa Bartka)*

### 1. Cel i zastosowanie dydaktyczne
* W przedmiotach takich jak **biologia** (budowa komórki, układy narządów), **geografia** (mapy konturowe, strefy klimatyczne), **historia** (zabytki, mapy bitew), **matematyka/fizyka** (bryły, wykresy, obwody elektryczne) oraz **języki obce (klasy 1–3)** sama treść tekstowa nie wystarcza.
* Celem modułu jest wzbogacenie pytań o czytelne ilustracje i schematy, wyświetlane spójnie we wszystkich kanałach: **Odtwarzacz Ucznia (`dashboard.js`)**, **Link publiczny (`quiz.html`)**, **Turniej Klasowy (`APEX Live`)** oraz **Arkusz Testu PDF (`openTestSheet`)**.

### 2. Trzy poziomy wdrożenia (od najbezpieczniejszego merytorycznie do pełnego AI)
1. **Poziom 1 — Własna ilustracja / wycinek schematu z podręcznika ( Priorytet MVP):**
   * Możliwość dodania przez autora quizu własnego obrazka do konkretnego pytania (ikonka `🖼️ Dodaj obrazek` przy pytaniu lub wklejenie ze schowka `Ctrl+V` / z pliku) z automatyczną kompresją po stronie przeglądarki.
   * **Zaleta:** 100% zgodności z podręcznikiem ucznia (brak ryzyka, że AI przekręci podpisy na schemacie komórki lub mapie).
2. **Poziom 2 — Automatyczne schematy z Wikimedia Commons / Wikipedii (0 zł kosztów API):**
   * AI w `Make.com` zwraca przy wybranych pytaniach dodatkowe krótkie hasło wyszukiwania (np. `"image_query": "plant cell diagram"`), a aplikacja w locie pobiera zweryfikowany schemat edukacyjny z otwartego API Wikimedia Commons (z możliwością zmiany lub ukrycia jednym kliknięciem przez nauczyciela/rodzica).
   * **Zaleta:** Prawdziwe ryciny encyklopedyczne bez kosztów generowania grafiki i bez halucynacji tekstowych na rysunkach.
3. **Poziom 3 — Autorskie ilustracje generowane przez AI (Firebase Storage + Imagen / Gemini Image):**
   * Dedykowane dla młodszych klas (1–3) i nauki słówek (np. obrazki przedmiotów, zwierząt, scenek rodzajowych), przechowywane w **Firebase Storage** pod adresem `pytanie.obrazek_url`.

### 3. Model danych w Firestore (`quizzes/{quizId}`)
* Rozszerzenie obiektu pytania w tablicy `pytania[]` o dwa opcjonalne pola (pełna kompatybilność wsteczna ze starymi quizami):
  * `obrazek_url` *(string, opcjonalny)* — link do schematu (Wikimedia / Firebase Storage) lub skompresowany DataURL.
  * `obrazek_podpis` *(string, opcjonalny)* — krótki opis ilustracji lub wskazówka (np. *„Przyjrzyj się elementowi oznaczonemu na schemacie”*).

---

## 🌐 Moduł Fazy 6: Publiczna Strona Quizów Twórcy (`profil.html`) z Modułowymi Ramkami `sekcje/`
*(Koncepcja wypracowana 07.12.2026 — łącząca automatyczną bibliotekę quizów z modułowym systemem kart HTML znanym ze stron Oli i Krzysia)*

### 1. Cel i zastosowanie
* Umożliwienie każdemu twórcy (uczniowi takiemu jak Bartek, rodzicowi lub nauczycielowi w SP nr 2) posiadania **jednego stałego adresu strony z własnymi quizami** (`profil.html?uid=...`), bez konieczności wysyłania za każdym razem osobnych linków do pojedynczych testów.
* Pełna kontrola prywatności: quiz pojawia się na publicznej stronie dopiero po zaznaczeniu przez autora checkboxa **`🌐 Publiczny`** na kafelku w pulpicie.
* Możliwość łatwej personalizacji wizualnej i tekstowej strony twórcy za pomocą **niezależnych ramek HTML (`data-plik="sekcje/..."`)** umieszczonych wewnątrz `profil.html` (nad i/lub pod listą quizów), bez ingerencji w kod JavaScript obsługujący bazę.

### 2. Architektura i kroki wdrożenia
1. **Reguły bezpieczeństwa Firestore (`quizzes`):**
   * Dopisanie reguły odczytu listy wyłącznie dla dokumentów oznaczonych flagą publiczną:
     `allow list: if resource.data.isPublic == true;`
   * Dzięki temu zapytanie `where("ownerUid", "==", uid)` + `where("isPublic", "==", true)` zwraca wyłącznie opublikowane zestawy danego twórcy, przy pełnej ochronie jego prywatnych quizów.
2. **Pulpit Twórcy (`dashboard.js`):**
   * Dodanie na każdym kafelku quizu przełącznika/checkboxa **`🌐 Publiczny`** (zapisującego pole `isPublic: true/false` w `quizzes/{quizId}`).
   * Dodanie w górnym pasku pulpitu przycisku **`🔗 Moja strona quizów`**, kopiującego stały adres `profil.html?uid=...` (gotowy do podpięcia np. na prywatnej stronie Baty lub w dzienniku elektronicznym nauczyciela).
3. **Publiczna Strona Twórcy (`profil.html`) + Folder `sekcje/`:**
   * Lekka strona ładująca profil autora z `users/{uid}` (awatar, imię/nick) oraz listę jego publicznych quizów (`isPublic == true`) z filtrem po przedmiocie i przyciskami **`🚀 Rozwiąż quiz`** oraz **`📄 Ściągawka PDF`**.
   * Wbudowany mechanizm modułowych ramek HTML (`data-plik="sekcje/..."` ładowanych dynamicznie przez `fetch()`):
     * Górna sekcja powitalna/wizytówka: `<section class="card" data-plik="sekcje/powitanie.html"></section>`
     * Dolna sekcja dodatkowa/ogłoszeniowa: `<section class="card" data-plik="sekcje/dodatek.html"></section>`
   * Aby rozbudować stronę o kolejny blok personalny (np. baner, linki do innych stron twórcy lub instrukcję dla klasy), wystarczy skopiować jedną linijkę `<section class="card" data-plik="sekcje/..."></section>` i wrzucić prosty plik HTML do folderu `sekcje/`.
