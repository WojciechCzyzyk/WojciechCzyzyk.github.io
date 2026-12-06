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
