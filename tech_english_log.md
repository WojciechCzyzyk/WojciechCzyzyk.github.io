# 🇬🇧 Tech English Interview Log & Feedback Loop

*Osobista baza pytań rekrutacyjnych z obszarów Embedded, C++20, RTOS, RF/RFID oraz Edge-to-AI. Zawiera poprawione odpowiedzi w standardzie korporacyjnym oraz rejestr słownictwa i zwrotów do regularnego utrwalania.*

## 🎯 Zasady Pracy (Pętla Zwrotna & KPI)
1. **1 pytanie dziennie** z podpowiedzią 4–5 kluczowych pojęć (aktywacja słownictwa).
2. **Wymóg 80% trafień (KPI):** W swojej odpowiedzi masz obowiązek użyć w praktyce **minimum 80% podpowiadanych słów/zwrotów** (np. min. 4 z 5). AI na początku oceny podaje dokładny wynik procentowy użycia słownika.
3. **Code Review & Wersja „Pro”:** Krótka korekta naturalności i pisowni + gotowa, wygładzona odpowiedź na rozmowę techniczną.
4. **Powtórki krzyżowe:** AI monitoruje sekcję *Do utrwalenia* i za kilka sesji wraca do tematu, zadając pytanie z innej strony (parafraza), aby sprawdzić opanowanie zwrotów w boju.
-------------------------------------------------
## 🧭 Stały Szkielet Wypowiedzi (Signposting Language)
*Używaj tych 4 łączników jako rusztowania każdej odpowiedzi, żeby zyskać czas na dobór słownictwa technicznego:*
1. **Start (Wprowadzenie):** `First of all, ...` / `To begin with, ...` / `Just to clarify the requirement...` *(Żeby doprecyzować wymaganie...)*
2. **Rozwinięcie (Dodanie argumentu):** `Moreover, ...` / `Furthermore, ...` / `What is more, ...` *(Ponadto / Co więcej...)*
3. **Skutek / Przyczyna:** `Therefore, ...` / `As a result, ...` *(Dlatego / W rezultacie...)*
4. **Podsumowanie i zamknięcie:** `In the end, ...` / `Finally, ...` / `Does that make sense?` *(Czy to brzmi jasno / logicznie?)*

---------------------------------------------------

## 📚 Zalogowane Sesje Treningowe

### Sesja #1 (16.11.2026) — Hardware Input Capture & Interrupt Latency (ARM7)
* **Pytanie rekrutacyjne:** *"How did you ensure microsecond precision when capturing finish-line timestamps on an ARM7 microcontroller without RTOS?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"In a bare-metal system, polling an input continuously isn't reliable because the CPU is busy executing the main program. To solve this, I used the ARM7 hardware Input Capture feature. When the photocell signal arrives, a dedicated capture register latches the timer value in parallel, completely independent of the CPU execution. It then triggers an interrupt so the firmware can safely read the stored timestamp. Even though context switching introduces some interrupt latency, the measurement itself stays accurate—the only remaining delay is physical signal propagation along the cable, which can be calculated and compensated for in software. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `to latch the timer` — zatrzasnąć stan licznika
  - `triggers an interrupt to read / retrieve` — wyzwala przerwanie, aby odczytać (zamiast *throw interrupts in purpose get*)
  - `in parallel` — równolegle (pisownia)
  - `propagation delay` / `latency` — opóźnienie propagacji / latencja (pisownia)
  - `calculate and compensate for` — obliczyć i skompensować
  - `Does that make sense?` — naturalne zamknięcie wyjaśnienia technicznego (zamiast *Is it clear for you?*)

---

### Sesja #2 (16.11.2026) — UHF RFID Zone Isolation & RSSI Filtering (Smart School / Chrono Zachar)
* **Wynik KPI słownictwa:** 4 / 5 pojęć (**80%** — zaliczone: `transmit power`, `to filter out`, `RSSI threshold`, `hysteresis`; do utrwalenia: `false positives`).
* **Zwrot doprecyzowujący pytanie rekrutera (Bonus):**
  > *"Just to clarify the requirement—are you asking how I filter out **foreign tags** outside our database, or how I prevent reading **our own tags** when someone just walks past the room in the hallway?"*
* **Pytanie rekrutacyjne:** *"In a UHF RFID system, how do you prevent a reader inside a room from accidentally detecting tags carried by people walking past in the hallway?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"To prevent **false positives** from the hallway, I combine hardware and software techniques. First, I lower the reader's **transmit power** and calibrate the **RSSI threshold** by measuring the signal at the physical edge of the room. Second, in software, I **filter out** tags that are already active in an adjacent zone, or compare readings from two antennas to pick the **stronger signal**. Finally, I apply **hysteresis** to the RSSI thresholds so a tag near the boundary doesn't bounce back and forth between states. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `Just to clarify the requirement...` — Żeby doprecyzować wymaganie...
  - `foreign tags` / `unregistered tags` — obce / niezarejestrowane tagi (zamiast *alien tags*)
  - `false positives` — fałszywe odczyty (wykrycia spoza strefy)
  - `adjacent zone` — sąsiednia strefa
  - `stronger signal` — silniejszy sygnał (zamiast *more signal*)
  - `apply hysteresis` — zastosować histerezę (np. różny próg RSSI dla wejścia i wyjścia)
  - `bounce back and forth` — przeskakiwać w tę i z powrotem (migotanie stanu na granicy)
 
  - ---

### Sesja #3 (17.11.2026) — Context Engineering & Lightweight AI Copilots (APEX AI Copilot)
* **Wynik KPI słownictwa:** 4 / 5 pojęć (**80%** — zaliczone: `rapid adaptation`, `context pollution`, `Single Source of Truth`, `total cost of ownership (TCO)`; do utrwalenia: `vendor lock-in`).
* **Pytanie rekrutacyjne / B2B:** *"Why do you build custom, lightweight AI Copilots instead of just buying a commercial enterprise suite like Microsoft 365 Copilot?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"The biggest advantage of my system is **rapid adaptation**—we tailor the solution directly to your exact business goal without bloated features you never use. Moreover, we avoid **vendor lock-in** and **context pollution** by working with a **curated, up-to-date context** that we select together. This gives your team a clean **Single Source of Truth** that actually fits your daily workflow. As a result, the **total cost of ownership (TCO)** is much lower than in heavy enterprise suites. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `rapid adaptation` — szybkie dostosowanie do zmieniających się wymagań
  - `bloated features` — przeładowane, zbędne funkcje (zamiast *oversize function*)
  - `moreover` / `furthermore` — ponadto / co więcej (zamiast *overthere*)
  - `curated, up-to-date context` — wyselekcjonowany, aktualny kontekst (zamiast *actual selection context*)
  - `vendor lock-in` — uzależnienie od jednego dostawcy
  - `much lower` — znacznie niższy (zamiast podwójnego *much more lower*)

---

### Sesja #4 (17.11.2026) — Hardware Abstraction, Power Budget & Relay Arbitration (ESP32 C++20)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `inrush current`, `power budget`, `hardware abstraction`, `staggered startup`, `state machine` + wzorcowe użycie łączników `First of all`, `Furthermore`, `Moreover`, `As a result`).
* **Pytanie rekrutacyjne:** *"In your ESP32 smart blinds controller, how do you prevent multiple motors from starting at the exact same millisecond and overloading a limited USB power budget?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, I calculate the total power consumption of the controller electronics and the motors, taking into account their **inrush current**. Furthermore, I check how much power the USB source can safely supply to define my **power budget**. To stay within this limit, I implemented **hardware abstraction** via a dedicated sequencer class to **stagger the startup** of each blind. Moreover, I built a software **state machine** to manage the exact movement of every motor. As a result, I have full control over the system's power consumption and prevent voltage drops. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `calculate power consumption` — obliczyć pobór mocy (zamiast *count consumption*)
  - `supply power to a device` — dostarczyć zasilanie do urządzenia (zamiast *distribute to a tool*)
  - `to stagger the startup` / `staggered startup` — rozłożyć rozruch w czasie / sekwencyjny rozruch
  - `prevent voltage drops` — zapobiegać spadkom napięcia
  - `taking into account...` — biorąc pod uwagę...

---

### Sesja #5 (17.11.2026) — Event-Driven Pipelines, Webhooks & Persistent Context (Make.com / JSON)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `overhead`, `persistent memory`, `polling`, `webhook`, `event-driven architecture` + pełny zestaw łączników `First of all`, `Moreover`, `As a result`, `Finally`).
* **Pytanie architektoniczne:** *"Why do you use an event-driven architecture with webhooks and lightweight JSON files instead of polling APIs continuously or deploying a heavy SQL database?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, I want to reduce infrastructure **overhead** and keep the architecture simple—for lightweight workflows, you don't need a heavy **SQL database**. Moreover, using a single JSON file as **persistent memory** eliminates unnecessary complexity and maintenance costs. Instead of wasting resources on continuous **polling**, we rely on **webhooks** and platforms like Make.com. Finally, their built-in **event-driven architecture** handles queuing and retries out of the box, giving us reliable data delivery. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `SQL database` — baza danych SQL (zamiast *SQL base*)
  - `out of the box` — od razu po wyjęciu z pudełka / wbudowane standardowo
  - `queuing and retries` — kolejkowanie i ponawianie prób (w razie błędu sieci)
  - `maintenance costs` — koszty utrzymania
  - `reliable data delivery` — niezawodne dostarczanie danych
 
  - ---

### Sesja #6 (17.11.2026) — Modular Architecture & Separation of Concerns (`tech-english/`)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `maintainability`, `scalability`, `separation of concerns`, `code duplication`, `single source of truth` + pełny szkielet `First of all`, `Moreover`, `As a result`, `Does that make sense?`).
* **Pytanie architektoniczne:** *"Why do you split your web application into separate CSS, engine JS, and modular data folders instead of putting everything into one single HTML file?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, the most important things are **maintainability** and **scalability**—you can add new modules in a relatively easy way. Moreover, thanks to **separation of concerns**, you completely eliminate **code duplication** across the project. As a result, you always preserve a **single source of truth** in each file for your styling and core logic. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `new features / modules` — nowe funkcjonalności / moduły (zamiast *similar function*)
  - `eliminate code duplication` — wyeliminować powielanie kodu
  - `in each file` — w każdym pliku (po *each* zawsze liczba pojedyncza)
  - `preserve a single source of truth` — zachować jedno źródło prawdy

## Sesja: Fast Front-End Overlay & Audit Trail (18.11.2026)
* **Kontekst projektowy:** Architektura systemów operacyjnych klasy *Sidecar App* (`dyzurka-iot/` — Smart Ward Board).
* **Kluczowe pojęcia (6):**
  * **Front-end Overlay (Sidecar App)** — lekka nakładka operacyjna działająca obok ciężkiego systemu głównego.
  * **Legacy System** — stary, ciężki i mało elastyczny system informatyczny używany od lat w organizacji.
  * **Audit Trail** — pełny, niepodważalny ślad audytowy (kto, co i kiedy wykonał).
  * **Feature Bloat** — przeładowanie programu zbędnymi funkcjami, które spowalniają pracę.
  * **Zero-Training UI** — interfejs niewymagający szkoleń, intuicyjny od pierwszego użycia.
  * **Batch Export** — zbiorczy eksport danych (np. raport przekazania zmiany jednym kliknięciem).
* **Zestaw pytań powtórkowych (do wykonania później):**
  1. What do we call a lightweight operational layer deployed next to an old hospital or enterprise system without replacing it? *(Odp.: Front-end Overlay / Sidecar App)*
  2. Which term describes an unchangeable, timestamped record showing who performed a specific action and when? *(Odp.: Audit Trail)*
  3. What is the industry term for excessive, unused menus and functions that slow down daily user workflows? *(Odp.: Feature Bloat)*
  4. How do you describe an interface that requires no formal staff training to use from day one? *(Odp.: Zero-Training UI)*
 
  ---

### Sesja #7 (18.11.2026) — Multimodal Vision AI, Auto-Fallback & Zero-Friction Data Entry (`dyzurka-iot/`)
* **Wynik KPI słownictwa:** 3 / 3 pojęcia (**100%** — zaliczone wszystkie: `zero-friction data entry`, `auto-fallback mechanism`, `privacy by design`).
* **Pytanie B2B (Rozmowa z dyrektorem placówki):** *"What happens if the nurse takes a blurry or angled photo of a handwritten notebook?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, we built a dedicated **Vision AI and auto-fallback mechanism** to handle that exact issue. Moreover, our terminal enables **zero-friction data entry** at the bedside—it uses the latest multimodal technology to read even angled photos or handwritten notes while maintaining full **privacy by design**. Therefore, if one AI model is temporarily busy, our software automatically switches between backup models to deliver an accurate result in seconds. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `to handle / solve that issue` — obsłużyć / rozwiązać ten problem (zamiast *to maintaince that problem*)
  - `delivers an advanced capability` — dostarcza zaawansowaną funkcjonalność (zamiast *delivery complex feature*)
  - `zero-friction data entry` — wprowadzanie danych bez oporu / zbędnego klikania
  - `auto-fallback mechanism` — mechanizm automatycznego przełączania na model zapasowy
  - `privacy by design` — ochrona prywatności wpisana w architekturę systemu

---

### Sesja #8 (19.11.2026) — Point-of-Care Execution & Multi-User Data Integrity (`dyzurka-iot/`)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `point-of-care execution`, `race condition`, `read-modify-write`, `single source of truth`, `audit trail` + pełny szkielet `First of all`, `Moreover`, `As a result`, `In the end`, `Does that make sense?`).
* **Pytanie rekrutacyjne / architektoniczne:** *"In your Smart Ward Board system, multiple nurses update patient tasks and vitals from their phones at the exact same time. How do you prevent race conditions and avoid overwriting each other's data in a lightweight REST database?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"I understand this problem deeply because I dealt with similar concurrency issues in the past when I built a high-traffic call center system with a MySQL database. **First of all**, we use a cloud database as our **single source of truth**. **Moreover**, we implemented **point-of-care execution** with a full **audit trail**, so the system logs who performed a medical procedure and the exact timestamp right when it is done. **As a result**, we apply the **read-modify-write** pattern on every phone update to avoid data conflicts when modifying the database. **In the end**, for larger hospital deployments, we also plan to add queuing patterns to completely eliminate **race conditions**. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `to perform a medical procedure` — wykonać procedurę medyczną / zabieg (zamiast *make procedure*)
  - `to avoid data conflicts` — uniknąć konfliktów danych (zamiast *confilt data*)
  - `when modifying the database` — podczas modyfikowania bazy danych (zamiast *during modify*)
  - `for sure` / `In the end` — pisownia (zamiast *for shore* / *In the and*)
  - `queuing patterns` — wzorce kolejkowania
 
### 📅 Sesja #9 — 21.11.2026 (Poranek w Jeżowie Sudeckim)
* **Temat:** *Edge-to-AI & Hardware Interrupts* (Niezawodność sprzętu przy integracji z niestabilną chmurą/AI)
* **Wynik KPI:** **5 / 5 pojęć (100% — ZALICZONE)** (`decouple`, `non-blocking`, `latency`, `deterministic`, `fallback`) + bonusowe terminy (*queues*, *events*, *interrupts*, *separate*).
* **Pytanie rekrutacyjne:**
  > *"You have experience with low-level embedded systems as well as cloud AI integrations. How do you ensure real-time reliability on the hardware side when connecting a microcontroller to an unreliable cloud or AI API?"*
* **Wypolerowana odpowiedź wzorcowa (do utrwalenia):**
  > *"First of all, in my projects, I always **decouple** the real-time hardware layer from the cloud to separate their responsibilities. Network **features** operate asynchronously using queues and events without **blocking** the main loop, whereas time-critical tasks are handled through hardware interrupts. This architecture keeps **latency** under control and ensures a **deterministic** response time. As a result, slow cloud or AI APIs can never freeze the device. Finally, I always implement a local **fallback** so the core system continues working safely even without a network connection. Does that make sense?"*
* **Do utrwalenia (pisownia i gramatyka):**
  * `decouple` (rozsprzęgać / oddzielać)
  * `features` (funkcjonalności — nie *feathers*)
  * `latency` (opóźnienie sieciowe)
  * `without blocking` (bez blokowania — po *without* zawsze `-ing`)
  * `critical tasks are handled` (strona bierna: *are + -ed*)
  * `First of all, ...` / `Does that make sense?` (naturalne ramy wypowiedzi na rozmowie)

---

### Sesja #10 (23.11.2026) — FOTA (Firmware Over-The-Air) & HIL Testing (Knowit IoT Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `bootloader`, `checksum / integrity`, `rollback`, `HIL (Hardware-in-the-Loop)`, `fault injection` + bonusowe terminy: `watchdog`, `read-back verification`, `SD card`).
* **Pytanie rekrutacyjne:** *"In our IoT gateway project, reliable FOTA (Firmware Over-The-Air) updates and HIL (Hardware-in-the-Loop) testing are critical. Based on your embedded experience, how do you ensure a firmware update doesn't brick a device in the field, and how would you automate testing it?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, this challenge is very familiar to me from my previous **ARM7** project. I built a custom **bootloader** that read the firmware image from an **SD card**—and the exact same architecture works over-the-air via Wi-Fi or cellular. Moreover, to guarantee file **integrity**, the bootloader verifies a **checksum** before flashing, and performs a **read-back verification** afterward to confirm Flash memory matches the binary. We also use a hardware **watchdog** to monitor stability; if the new firmware hangs or fails, the system triggers a safe **rollback** to the previous stable version. In the end, before releasing any update, we run automated **fault injection** tests on a **HIL (Hardware-in-the-Loop)** bench—such as cutting power mid-update—to make sure the device never bricks. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `features` — funkcjonalności / funkcje (zamiast *feathers* = pióra)
  - `perform a read-back verification` — wykonać weryfikację przez odczyt zwrotny pamięci Flash
  - `runs stably` / `monitor system stability` — działa stabilnie / monitorować stabilność systemu
  - `In the end, ...` — na koniec / w rezultacie (pisownia, zamiast *In the and*)
  - `Does that sound clear?` / `Does that make sense?` — naturalne zamknięcie wypowiedzi (zamiast *is it sound cleat*)


---

### Sesja #11 (28.11.2026) — Tech Founder Pitch, E-Textiles & Responsible AI in Education (Akademia APEX)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `hands-on learning`, `from scratch`, `conductive thread`, `sewable LEDs`, `electronic circuit` + naturalne użycie łączników `First of all`, `Moreover`, `For example`, `Finally`).
* **Pytania konwersacyjne / B2B (3-etapowy pitch projektu):**
  1. *"What is your APEX Academy about and what new equipment are you adding to your R&D lab?"*
  2. *"How will your students combine sewing with coding and electronics?"*
  3. *"How do you use AI tools in your daily work and with your kids at home?"*
* **Wersja „Pro” (Do utrwalenia):**
  > **1. Misja Akademii APEX & nowy sprzęt:**
  > *"First of all, my APEX Academy introduces a new style of learning—practical, useful experience where students practice **hands-on learning from scratch**. Intriguing projects motivate them to attend classes and build real-life prototypes. Moreover, we are investing in new equipment to make lessons even more enjoyable, such as a 3D printer and a computerized sewing machine. This allows us to create diverse, out-of-the-box projects for our students."*
  >
  > **2. Moduł E-Textiles & Wearables:**
  > *"First of all, this new sewing machine gives us a lot of opportunities to introduce projects on the border between wearable items, like a T-shirt, and electronics. For example, **conductive thread** creates an electrical path that we can sew onto **felt** or clothing fabric. We can connect it with **sewable LEDs** to build a working **electronic circuit**. Does that sound intriguing to you?"*
  >
  > **3. Mądre wykorzystanie AI w edukacji:**
  > *"Finally, let me share a secret with you about AI tools. Those tools give me more opportunities to work efficiently—they help me solve complex problems in a simple way so I can focus on the core challenge and implement my ideas into real projects. I pass this exact approach on to the students at my school: I teach them how to use AI smartly, not to do the work for them, but strictly as a support tool. Using AI wisely builds students' confidence and helps me manage the whole group smoothly during lessons. Does that sound clear?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `hands-on learning from scratch` — praktyczna nauka przez działanie od kompletnego zera
  - `conductive thread` & `sewable LEDs` — nić przewodząca prąd i przyszywalne diody LED
  - `opportunities` — możliwości / szanse (pisownia: podwójne `p`, zamiast *oportunity*; po *a lot of* zawsze liczba mnoga)
  - `solve complex problems` — rozwiązywać złożone problemy (zamiast *resolve complex issues in simple way* bez przedimka *a*)
  - `Finally, let me share a secret...` — naturalne przejście do podsumowania (zamiast *At the end I give you this secrect*)
  - `3. osoba l.poj. (-s)` — pamiętaj o końcówce `-s` w czasie *Present Simple* (*it give**s***, *it help**s***) oraz operatorze `Does` w pytaniach (*Does that sound...* zamiast *is it sounds*)

---

### Sesja #12 (29.11.2026) — Hardware BOM Optimization, Fault Tolerance & System Architecture (`Hager 4×18` / IT Engineering)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `trade-off`, `Bill of Materials (BOM)`, `single point of failure (SPOF)`, `background process`, `drop-in replacement`).
* **Kontekst treningowy (Inżynieria Systemowa & Optymalizacja Kosztów):**
  > Praktyczne zastosowanie słownictwa inżynieryjnego i IT przy projektowaniu oraz optymalizacji zestawienia materiałowego (*BOM*) dla głównej rozdzielnicy domowej, eliminacji pojedynczych punktów awarii (*SPOF*) oraz zarządzaniu procesami w tle w systemie Windows.
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, reducing the number of RCDs from five to three while keeping critical circuits like the boiler and fridge on dedicated RCBOs is a smart **trade-off** that eliminates a **single point of failure (SPOF)**. Moreover, choosing a Simet busbar as a **drop-in replacement** for the original part allowed us to optimize the entire **Bill of Materials (BOM)** without sacrificing safety or compatibility. Finally, on the software side, disabling unnecessary **background processes** keeps the workstation clean and responsive. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `trade-off` — kompromis techniczny / kosztowy (pisownia z łącznikiem)
  - `drop-in replacement` — zamiennik 1:1 bez przeróbek (pisownia: *replacement* przez `a`, z łącznikiem w przymiotniku złożonym)
  - `Bill of Materials (BOM)` — zestawienie materiałowe / lista części
  - `single point of failure (SPOF)` — pojedynczy punkt awarii (element, którego usterka kładzie cały system)
  - `background process` — proces działający w tle

### Sesja #13 (30.11.2026) — Audio Hardware & Physics (Dynamic vs Condenser Microphones)
* **Temat:** Fizyka przetworników elektroakustycznych na przykładzie wyboru mikrofonu Mozos TAM8 V2 (cewka w polu magnetycznym vs kondensator).
* **Wynik KPI:** **5 / 5 (100%)** (`transducer`, `cardioid pattern`, `preamp`, `signal-to-noise ratio (SNR)`, `acoustic treatment`) + bonus (`inertia`, `ADC`).
* **Kluczowe wnioski do utrwalenia:**
  * Gdy szum spada, **SNR rośnie** (*noise is reduced, so SNR improves*).
  * `microphone` (pisownia przez *ph*), `speaker` (zamiast *lector*), `Does it sound` (bez `-s` po *Does*).
  * `Preamp` wzmacnia sygnał analogowy, a za konwersję na cyfrę odpowiada `ADC`.

 Wersja „Clean Code” (Gotowa do powtórzenia na głos):

"First of all, a dynamic microphone with a moving-coil transducer has a cardioid pattern, which means it gathers sounds directly from the speaker rather than the whole room. Because of that, background noise is reduced and the signal-to-noise ratio (SNR) naturally improves. Moreover, this transducer has higher inertia, so it suppresses ambient noise even without acoustic treatment in the room. In the end, our microphone also has a built-in preamp to boost the weak signal and an ADC to convert it directly to digital. Does it sound clear and comprehensive to you?"

---

### Sesja #14 (02.12.2026) — Serverless MVP, Webhooks & Conditional Routing (`APEX Quiz`)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `static hosting`, `asynchronous request`, `webhook`, `conditional routing`, `fallback / backup` + wzorcowe użycie łączników `First of all`, `As a result`, `In the end`).
* **Pytanie rekrutacyjne:** *"You built an MVP for an educational quiz generator using a static frontend and an automated email workflow. How did you design the data flow to keep infrastructure costs at zero while ensuring reliable delivery?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, to launch the MVP with zero fixed infrastructure costs, I chose **static hosting** for the web form and a **webhook** on a free-tier Make server. When a user submits the form, an **asynchronous request** sends the payload to the webhook, where **conditional routing** splits the traffic into different paths. Finally, I implemented a **fallback** using a free Formspree endpoint to ensure a reliable **backup** for every submission. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `servers` — serwery (pisownia przez `v`, nie `w`)
  - `transmission` — transmisja / przesył (pisownia przez podwójne `s`)
  - `different paths` — różne ścieżki (przymiotnik w angielskim nie ma liczby mnogiej bez `-s`)
  - `free-tier` — darmowy plan / poziom usługi w chmurze (zamiast *free cost*)

---

### Sesja #15 (03.12.2026) — SaaS Architecture, Seamless Onboarding & State Persistence (`APEX Quiz`)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `sessionStorage / localStorage`, `seamless onboarding`, `persist`, `paywall / tier`, `client-side vs database-backed` + wzorcowe użycie łączników `First of all`, `Moreover`, `As a result`, `In the end`, `Does that make sense?`).
* **Pytanie rekrutacyjne:** *"In your APEX Quiz app, a guest user can generate and play a quiz immediately without logging in, and then keep it permanently after signing in with Google. How did you design that seamless transition, and how do you enforce usage limits between free and PRO tiers?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, we encourage users to try our application in the simplest way, so they don't leave our site. Once they generate a quiz on the **client-side**, it is temporarily saved in **`sessionStorage`** and **`localStorage`** as part of a **seamless onboarding** flow. Small, easy steps do not discourage users from going further. Moreover, right after generating the test, we encourage them to create an account and **sign in**. As a result, we **persist** the quiz data to a **database-backed** profile. In the end, we guide the user to a **paywall** based on their **tier**. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `sign in` — zalogować się (pisownia przez `g`: *sign*, nie *sing* = śpiewać)
  - `database` — baza danych (pisownia łącznie, nie *data base*)
  - `application` / `saved` / `As a result` — pisownia (*application*, *saved*, *result*)
  - `they / them / their` — naturalny zaimek dla pojedynczego użytkownika zamiast ciężkiego *he/she* i *him/his*

---

### Sesja #16 (04.12.2026) — Multimodal Edge-to-AI Pipeline & Client-Side Compression (`APEX Quiz`)
* **Kontekst projektowy:** Optymalizacja przesyłu zdjęć podręczników w przeglądarce (`<canvas>`) przed wysłaniem ich przez `Make.com` do modelu Google Gemini Vision.
* **Kluczowe pojęcia (5):** `payload`, `webhook`, `fallback`, `Single Source of Truth (SSOT)`, `Edge-to-AI`.
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, we compress and resize textbook photos directly on the client side using an **Edge-to-AI** pipeline to keep the JSON **payload** lightweight. Moreover, keeping all image limits and compression rules in `apex-config.js` gives us a clean **Single Source of Truth (SSOT)** across the entire app. When the user submits the form, an asynchronous request triggers a **webhook** in Make.com to process the files via Gemini Vision. Finally, we always maintain a local **fallback** quiz generator so the user never faces an empty screen if the network is busy. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `payload` — właściwy ładunek danych przesyłany w żądaniu (np. JSON ze zdjęciami i parametrami)
  - `webhook` — automatyczny odbiornik zdarzeń HTTP wyzwalany w czasie rzeczywistym (np. po wysłaniu formularza lub płatności BLIK)
  - `fallback` — ścieżka zapasowa / plan awaryjny chroniący użytkownika przed pustym ekranem lub błędem
  - `Single Source of Truth (SSOT)` — jedno autorytatywne źródło prawdy (np. wspólny plik konfiguracyjny `apex-config.js` lub `stopka.html`)
  - `Edge-to-AI` — wstępne przetwarzanie danych bezpośrednio na urządzeniu użytkownika przed wysłaniem ich do modelu AI w chmurze

---

### Sesja #17 (05.12.2026) — API Resilience, Exponential Backoff & Customer Discovery (`APEX Quiz` & B2B)
* **Wynik KPI słownictwa:** 4 / 5 pojęć (**80%** — zaliczone: `exponential backoff`, `retry mechanism`, `overloaded`, `customer discovery`; do utrwalenia: `graceful degradation`, `race condition`).
* **Pytanie rekrutacyjne / architektoniczne:** *"Your AI quiz generator relies on external LLM APIs that can experience peak-hour throttling or timeouts. How do you ensure system resilience for end users, and how do you validate new B2B features before building them?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, I implemented an **exponential backoff** **retry mechanism** on the client side because AI servers are sometimes **overloaded** during evening peak hours. Moreover, instead of failing immediately on an **upstream timeout**, the app provides **graceful degradation** by informing the user and automatically retrying the request. On the backend workflow, we also resolved a **race condition** during concurrent pushes using `git pull --rebase`. Finally, before I design a new IT system for a hospital ward, I conduct **customer discovery** to ask the team about their biggest organizational issues. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `an exponential backoff mechanism` — mechanizm ponawiania z rosnącym odstępem czasu (pamiętaj o przedimku `an` oraz pisowni `sometimes`)
  - `servers are sometimes overloaded` — przysłówek częstotliwości (`sometimes`) stawiamy po czasowniku `are`
  - `before I design a new IT system` — po `before`, `after`, `when` w zdaniu czasowym o przyszłości używamy czasu teraźniejszego (bez `will`)
  - `biggest organizational issues` — największe problemy organizacyjne (liczba mnoga: `issues`, nie *issueses*)
  - `graceful degradation` & `upstream timeout` — łagodne pogorszenie działania przy przekroczeniu czasu odpowiedzi serwera nadrzędnego

---

### Sesja #18 (06.12.2026) — Product Engineering, Organic Growth & Launch Strategy (`APEX Quiz`)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `user feedback`, `edge cases`, `organic growth`, `iterative improvements`, `social proof` + pełny szkielet `First of all`, `Moreover`, `In the end`, `Does that sound clear to you?`).
* **Pytanie rekrutacyjne:** *"Why do you prefer launching an organic MVP first and gathering real user feedback before scaling with paid marketing?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, **at this stage** of the product, **user feedback** is the most important thing. I need to know **their** opinion to improve our **application** and fix **edge cases**. **Anonymous** users acquired through online ads are expensive and usually don't give this valuable feedback. Moreover, **organic growth** is **cheaper** and slower, which gives me time **for iterative improvements** at the **beginning**. In the end, I also get **social proof** confirming the validity of my design assumptions. Does that sound clear to you?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `at this stage` — na tym etapie (stały przyimek `at`, zamiast *on this stage*)
  - `time for iterative improvements` — czas na iteracyjne ulepszenia (czas *na* coś = `time for`, zamiast *time to*)
  - `their` / `application` / `anonymous` / `cheaper` / `beginning` — pisownia do utrwalenia (zamiast *thier*, *aplication*, *anonim*, *cheeper*, *beggining*)
  - `edge cases` — przypadki brzegowe / nietypowe błędy wychodzące w realnym użyciu
  - `social proof` — społeczny dowód słuszności (prawdziwe opinie użytkowników budujące zaufanie)
  - `Does that sound clear to you?` / `Does that make sense?` — naturalne pytanie zamykające wyjaśnienie (zamiast *Does it sound clear for you?*)

---

### Sesja #19 (09.12.2026) — API Security, TLS In Transit vs RAM & Server-Side Proxy (`APEX Quiz` & Make.com)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `attack surface`, `in transit vs at rest`, `obfuscation`, `server-side proxy`, `volatile memory (RAM)`).
* **Pytanie rekrutacyjne / architektoniczne:** *"Why shouldn't a web frontend call an external AI API directly using an encrypted HTTPS connection, even if the API key is fetched on the fly and never saved to local storage?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, HTTPS only protects data **in transit**, not inside the user's device. Even if the browser doesn't save the key to disk, it still has to decrypt it into **volatile memory (RAM)** for a split second to build a new request to the AI server, where anyone can inspect it via DevTools. Moreover, relying on client-side **obfuscation** does not solve this problem. Therefore, I keep the API key on a **server-side proxy** like Make.com so that nobody can see it in the browser, which significantly reduces our **attack surface**. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `so that nobody can see it` — bez podwójnego przeczenia (po `nobody` używamy `can` / `could`, zamiast *nobody couldn't*)
  - `on the Make server` / `in the browser` — przedimek określony `the` przed pojedynczymi rzeczownikami policzalnymi
  - `in transit vs at rest` — w przesyle (w sieci) vs w spoczynku (na dysku/w bazie)
  - `volatile memory (RAM)` — pamięć ulotna / operacyjna
  - `attack surface` — powierzchnia ataku (punkty podatne na podejrzenie lub naruszenie bezpieczeństwa)
  - `obfuscation` — zaciemnianie kodu (ukrycie logiki lub klucza po stronie klienta)
  - `server-side proxy` — pośrednik po stronie serwera chroniący klucze API i logikę biznesową

---

### Sesja #20 (12.12.2026) — Additive Manufacturing, CoreXY Kinematics & Rapid Prototyping (Bambu Lab P1S)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `CoreXY kinematics`, `enclosed chamber`, `warping`, `bed adhesion`, `rapid prototyping` + bonus: `inertia`).
* **Pytanie rekrutacyjne / B2B:** *"In your APEX R&D lab and school workshops, you chose an enclosed CoreXY 3D printer with an automatic multi-material system (AMS) instead of an open bed-slinger printer. How does this hardware architecture improve print speed, reliability, and rapid prototyping across different materials like PLA and PETG?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, our 3D printer uses a **CoreXY kinematics** system. There are two main ways a 3D printer builds a model. In traditional designs, the **print bed** moves back and forth, which creates high **inertia** because the bed is heavy. Every movement of a heavy bed generates vibrations that can spoil the printed part. In our printer, only the lightweight **printhead** moves quickly in X and Y, while the bed moves slowly on a single Z axis. Moreover, the printer has an **enclosed chamber** that protects the print against temperature drops—which in turn improves **bed adhesion** and prevents **warping**. In the end, the lightweight printhead moves much faster, ensuring reliable quality and **rapid prototyping**. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `improves bed adhesion and prevents warping` — poprawia przyczepność do stołu i zapobiega podwijaniu się rogów (pamiętaj: *bed adhesion* to zaleta, więc ją *poprawiamy*, a *warping* to wada, więc jej *zapobiegamy*)
  - `print bed` / `printhead` — stół roboczy / głowica drukująca (zamiast ogólnego *table* / *head*)
  - `Moreover` — ponadto / co więcej (pisownia przez `eo`, zamiast *Morover*)
  - `vibrations` / `shakes` — wibracje / wstrząsy (pisownia *shakes*, zamiast *shaeks*)
  - `heavy` — ciężki (pisownia przez `y`, zamiast *heave*)

### Sesja #21 (13.12.2026) — Deterministic Memory Management, Concurrency & RCA (RITS Senior C++ Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `pre-allocate memory`, `memory fragmentation`, `race condition`, `root-cause analysis (RCA)`, `modernize legacy code` + pełny szkielet `First of all`, `Moreover`, `In the end`, `Does that make sense?`).
* **Pytanie rekrutacyjne:** *"In a low-latency trading or real-time system, dynamic memory allocation at runtime and poorly isolated threads can cause unpredictable spikes in latency. Based on your C++ experience, how do you manage memory and concurrency to keep performance deterministic and avoid production bottlenecks?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, to keep performance deterministic when designing a system, I must predict in advance how threads will compete for shared resources. If you **pre-allocate memory** using a dedicated **memory pool**, you completely avoid **memory fragmentation** in a real-time system. Moreover, by isolating those buffers per thread, you also eliminate **race conditions** over shared resources. In the end, in an older system where these issues exist, you can perform **root-cause analysis (RCA)** and gradually **modernize legacy code** to improve overall stability. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `If you pre-allocate memory...` — tryb warunkowy 0 (ogólna prawda techniczna: czas teraźniejszy bez `-d`)
  - `you also avoid / eliminate` — przysłówek `also` stawiamy przed czasownikiem głównym + przecinek po `Moreover,`
  - `perform root-cause analysis (RCA)` — przeprowadzić analizę przyczyny źródłowej (zamiast *make*)
  - `in a real-time system` / `in an older system` — przedimki `a` / `an` przed pojedynczymi rzeczownikami policzalnymi
  - `where these issues exist` (lub `where this issue exists`) — końcówka `-s` w 3. osobie l.poj.
### Sesja #22 (13.12.2026) — SQL High Concurrency, Write Queues & Production Telemetry (RITS Senior C++ Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `high throughput`, `high concurrency`, `ACID transactions`, `row-level locking`, `deadlocked`, `telemetry and logs` + własny argument o kolejce zapisu `write queue`).
* **Pytanie rekrutacyjne:** *"Our post-trade workflows process thousands of transactions in real time and store them in a relational SQL database. How do you ensure data integrity under high concurrency without causing database deadlocks, and how do you approach troubleshooting a critical production incident?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, when you have to handle multiple transactions at the same time while ensuring data integrity, your system needs to support **high throughput** and **high concurrency**. To achieve that, I choose a reliable **SQL database** and implement a **write queue** before the database layer so that no queries are lost during traffic spikes. Moreover, all database operations must be wrapped in **ACID transactions** using **row-level locking**. As a result, any error during reading or writing will not corrupt data integrity, and these mechanisms prevent threads from becoming **deadlocked**. In the end, I always implement detailed **telemetry and logs** to ensure all transactions are processed correctly and to quickly diagnose any production anomalies. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `database` / `system` / `writing` — pisownia (zamiast *databese*, *sytem*, *writting*)
  - `some kind of queue` / `write queue` — pewnego rodzaju kolejka / kolejka zapisu (zamiast *same kind*)
  - `no queries are lost` / `no queries will be lost` — żadne zapytania nie giną (zamiast *don't will be lost*)
  - `to ensure` (lub `to be sure`) — zapewnić (bez `be` przed czasownikiem `ensure`)
  - `This ensures...` — końcówka `-s` w 3. osobie l.poj.
### Sesja #23 (13.12.2026) — Low-Latency C++, Kernel Bypass & Zero-Copy Parsing (RITS Senior C++ Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `kernel bypass`, `context switching`, `busy polling`, `critical path`, `zero-copy parsing` + konkretne narzędzia C++17/20: `std::string_view`, `std::from_chars`).
* **Pytanie rekrutacyjne:** *"In a low-latency trading backend handling FIX protocol messages over TCP, the standard operating system network stack and dynamic memory allocations introduce unacceptable latency spikes. Based on your low-level C++ and hardware background, how would you minimize packet-processing latency on the critical path?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, instead of relying on the standard OS network stack, we use **kernel bypass**. This allows us to pin our **thread** to a dedicated CPU core so no other threads can run there. This ensures that we avoid **context switching** and save precious microseconds. That single thread operates using **busy polling**—continuously reading a ring **buffer** to check if new data has arrived, which is much faster than handling OS **interrupts**. Moreover, on the **critical path**, we apply **zero-copy parsing** using modern C++ features like `std::string_view` and `std::from_chars`. In this way, we avoid dynamically allocating memory, which would add unpredictable latency. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `thread` vs `threat` — wątek (`thread` przez `d`) vs zagrożenie (`threat` przez `t`)
  - `processor` / `dedicated` / `buffer` / `faster than` — pisownia do utrwalenia
  - `instead of handling` / `avoid allocating` — forma `-ing` po `instead of` oraz po `avoid`
  - `OS interrupts` — przerwania sprzętowe/systemowe (zamiast *interruptions*)

### Sesja #24 (14.12.2026) — Low-Latency Networking: TCP_NODELAY, UDP Multicast & Socket Buffers (RITS Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `Nagle's algorithm`, `TCP_NODELAY`, `UDP Multicast`, `sequence number`, `head-of-line blocking`, `socket buffers` + pełny szkielet `First of all`, `Moreover`, `Furthermore`, `In the end`, `Does that make sense?`).
* **Pytanie rekrutacyjne:** *"In a low-latency trading system, why do we disable Nagle's algorithm on TCP order-entry sockets, why do we prefer UDP Multicast for market data feeds, and how do we tune OS socket buffers to handle traffic bursts?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, in a low-latency trading system, we tune every single component of our software to ensure maximum efficiency. One of these mechanisms is **Nagle's algorithm**, which normally groups small packets into a larger one before sending. While this avoids clogging the network with small chunks of data, it introduces unacceptable latency. Therefore, we disable **Nagle's algorithm** by setting the **`TCP_NODELAY`** flag when creating a TCP socket. Moreover, trading systems use **UDP Multicast** for market data—meaning all data is sent once by the exchange so everyone receives it at the exact same time. Adding a **sequence number** to every UDP packet allows us to detect any lost packets immediately. Furthermore, if we used TCP instead of UDP, a single lost packet would cause **head-of-line blocking**. In the end, we tune **socket buffers** by increasing the receive buffer to prevent packet drops during traffic bursts, while keeping the send buffer small so large queues cannot form. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `data` vs `date` — dane (`data`) vs data w kalendarzu (`date`)
  - `receive` — pisownia przez `ei` po literze `c` (zamiast *recieve*)
  - `instead of UDP` — zawsze z przyimkiem `of`
  - `when creating a TCP socket` — forma `-ing` po `when`
  - `all data is sent` / `everyone receives` — strona bierna (`is sent`) oraz końcówka `-s` po `everyone`

### Sesja #25 (15.12.2026) — Lock-Free Queues (alignas(64)), STP / Post-Trade & Python Integration Tests (RITS Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `lock-free ring buffer`, `false sharing / cache line`, `Straight-Through Processing (STP)`, `idempotency`, `integration tests`, `simulate traffic` + pełny szkielet `First of all`, `Moreover`, `Furthermore`, `Finally`, `Does that make sense?`).
* **Pytanie rekrutacyjne:** *"In a real-time trading system, how do you separate ultra-fast order execution on the hot path from slower post-trade database workflows without blocking threads, and how do you use Python to validate your C++ services?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, I divide our system into two separate blocks. The first one is designed for ultra-fast execution of high-priority tasks using **lock-free ring buffers**. These buffers are protected against **false sharing** between the reader and writer threads by using the **`alignas(64)`** directive, which prevents the read and write indices from sharing the same **cache line**. Moreover, we introduce **idempotency** into the system to avoid processing duplicate messages. Furthermore, tasks with lower time-priority requirements are moved to a second thread or process. There, operations are recorded in the database and additional transaction details are enriched as part of **Straight-Through Processing (STP)**. Finally, we build **integration tests** using a lightweight testing application written in **Python** to **simulate traffic** and verify edge cases. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `alignas(64)` & `cache line` — dyrektywa C++11/17 rozdzielająca indeksy na osobne linie pamięci podręcznej Cache (zamiast *register* / *align(64)*)
  - `protected against false sharing` — zabezpieczony przed czymś = `against` (zamiast *before*, które oznacza tylko kolejność w czasie)
  - `additional` vs `addictional` — dodatkowy (`additional`, bez `c` — *addiction* to uzależnienie!)
  - `These buffers are...` — liczba mnoga (`these` + `-s` + `are`)
  - `system` — pisownia przez `s` (zamiast *sytem*)


### Sesja #26 (17.12.2026) — Explaining Security Risks & Trade-Offs to Non-Technical Clients (Luke's English Podcast #946)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone: `in layman's terms`, `the stakes are high`, `weigh up`, `opt out of`, `data leak`).
* **Pytanie rekrutacyjne:** *"When you explain a security or reliability bug to a non-technical client, how do you describe the risk and the engineering decision you made?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, I explain complex IT issues **in layman's terms** to non-technical clients. They need to understand that **the stakes are high**, because the security and reliability of an IT system are critical. Moreover, you have to **weigh up** the pros and cons of different security options. If you oversimplify a system and **opt out of** some safeguards, a **data leak** can occur. Finally, if you add too many features to make it more reliable, you usually complicate the workflow, and users may reject it right away. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `you have to weigh up` — po `have` („musieć”) zawsze dodajemy `to`
  - `pros and cons of security options` — relacja dopełniacza przez `of`
  - `opt out of some features` — `some` (niektóre) zamiast `same` (takie same)
  - `a data leak can occur` — po `can` zawsze bezokolicznik `occur` (bez `-s`)
  - `to make it more reliable` — cel wyrażamy przez `to + czasownik`

### Sesja #27 (25.12.2026) — FIX Protocol, Session Recovery & Regression Safety Net (RITS Senior C++ Benchmark)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `tag-value encoding`, `session recovery`, `sequence gap`, `negative testing`, `regression safety net` + opis stopniowego przełączania ruchu *Strangler Fig* / router i pełny szkielet `First of all`, `Moreover`, `In the end`, `Does that make sense?`).
* **Pytanie rekrutacyjne:** *"Imagine you are maintaining a legacy C++ trading service that parses incoming FIX messages and forwards orders downstream. How would you handle a dropped connection without losing messages, and how would you make sure your code changes don't break existing behavior?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, the FIX protocol provides **some mechanisms** that help you **handle lost messages**, but this does not happen automatically—you have to **trigger session recovery yourself**. You need to **keep track of message sequence numbers** and detect any **sequence gap**. If a gap appears, you send a dedicated message with the appropriate **tag-value encoding** to request retransmission. Moreover, to make sure your code changes don't break existing **behavior**, you should build a **regression safety net** including **negative testing**. In the end, if you introduce new features gradually, you can place a lightweight routing layer in front of the service that switches traffic between the old and the new implementation, keeping the entire system operational throughout the migration. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `some mechanisms that help` — `some` (pewne/kilka) zamiast `same` (taki sam), pisownia `mechanism` oraz brak `-s` po liczbie mnogiej (`help`)
  - `handle lost messages` — czasownik `handle` łączy się bezpośrednio z dopełnieniem (bez `with`)
  - `trigger session recovery yourself` — `yourself` („samemu”) zamiast `themselves` („oni sami”)
  - `keep track of message sequence numbers` — śledzić numery sekwencyjne wiadomości (pisownia `message`, `retransmission`, `behavior`)
  - `Does that make sense?` — naturalne zamknięcie wypowiedzi (pisownia `Does` przez `o`)

---
---

## 🎤 Autoprezentacja Rekrutacyjna (Elevator Pitch — Senior C++ Developer / RITS)

* **Pytanie rekrutera:** *"Tell me a bit about yourself in the context of this role."*
* **Czas wypowiedzi:** ok. 75–90 sekund (czytaj po jednym akapicie jako 5 logicznych klocków).

### Wersja „Pro” (Do utrwalenia i czytania na głos)

> **1. Kim jestem i główny profil (10+ lat C++ / Embedded):**
> "Hi, I'm Wojciech, a Senior C++ and Embedded Systems Engineer with over 10 years of commercial experience building **deterministic, low-latency, and multi-threaded software** from the ground up."
>
> **2. Dekada praktyki C/C++ (ARM7, Parsers, Synchronizacja Czasu & Visual Studio):**
> "For a decade, I led the **full software development lifecycle** of a real-time sports timing ecosystem. On the hardware side, I worked with bare-metal ARM7 microcontrollers where microsecond precision and **deterministic memory management** were critical—I **modernized a legacy C firmware** into clean, object-oriented C++, designed **custom memory pools** to eliminate **heap fragmentation**, split interrupt handlers to prevent **race conditions**, and wrote **zero-copy style frame parsers** for LED displays and RFID readers. I also designed and implemented a **custom protocol between the ARM7 hardware and the Windows application for high-precision time synchronization** across devices. On the desktop side, I built multi-threaded Windows applications in C++ and Visual Studio, integrating SQL databases and writing a custom lightweight **JSON parser**."
>
> **3. Współbieżność SQL, transakcje ACID i wyróżniona praca magisterska:**
> "I also explored **high-concurrency SQL databases** and **ACID transactions** in depth when I designed and built a real-time telecommunications system for my Master's thesis—a project that was **awarded best thesis of my graduating year**—where handling simultaneous call traffic without **deadlocks** or data corruption was essential."
>
> **4. Nowoczesny stos (C++20, Python HIL, Git, CI/CD, AI):**
> "More recently, I have been architecting **C++20** solutions on ESP32, building automated **hardware-in-the-loop (HIL) test suites** in Python, and using Git, **CI/CD pipelines**, and AI development tools to speed up code reviews and prototyping."
>
> **5. Kontekst domenowy (5 lat tradingu na GPW i Forex) + Zamknięcie:**
> "On the domain side, I also spent about five years actively trading on my own account on both the Warsaw Stock Exchange (GPW) and Forex markets. That hands-on trading experience gave me a solid grasp of **order types**, **execution workflows**, and why **minimizing latency and slippage** is so critical when placing orders in fast-moving markets.
>
> What really drew me to this role at RITS is your focus on high-performance, low-latency C++ backend services, modernizing legacy code, and reliable automated testing—which brings together both my engineering background and my practical understanding of trading workflows. Does that give you a good overview, or would you like me to dive deeper into any part of my experience?"

### 🔑 Kluczowe zwroty z pitchu (do szybkiego utrwalenia)
* **`from the ground up`** — od samych podstaw / od zera.
* **`full software development lifecycle (SDLC)`** — pełny cykl życia oprogramowania (od projektu po produkcję).
* **`high-precision time synchronization`** — precyzyjna synchronizacja czasu między urządzeniami.
* **`zero-copy style frame parsers`** — parsery ramek działające w stylu bez kopiowania pamięci.
* **`simultaneous call traffic`** — jednoczesny ruch połączeń (wymowa: *saj-mol-tej-njes*).
* **`awarded best thesis of my graduating year`** — nagrodzona jako najlepsza praca magisterska na roku (wymowa *thesis*: *fi-sis*).
* **`minimizing latency and slippage`** — minimalizowanie opóźnień i poślizgu cenowego.
* **`dive deeper into...`** — zagłębić się w jakiś temat (naturalne oddanie głosu rekruterowi na koniec).



## 🎤 Autoprezentacja Rekrutacyjna (Elevator Pitch — Senior C++ Developer / RITS)

* **Pytanie rekrutera:** *"Tell me a bit about yourself in the context of this role."*
* **Czas wypowiedzi:** ok. 75–90 sekund (czytaj po jednym akapicie jako 5 logicznych klocków).

### Wersja „Pro” (Do utrwalenia i czytania na głos)

> **1. Kim jestem i główny profil (10+ lat C++ / Embedded):**
> "Hi, I'm Wojciech, a Senior C++ and Embedded Systems Engineer with over 10 years of commercial experience building **deterministic, low-latency, and multi-threaded software** from the ground up."
>
> **2. Dekada praktyki C/C++ (ARM7 + Modernizacja Legacy C + Visual Studio):**
> "For a decade, I led the **full software development lifecycle** of a real-time sports timing ecosystem. On the hardware side, I worked with bare-metal ARM7 microcontrollers where microsecond precision and **deterministic memory management** were critical—I **modernized a legacy C firmware codebase** into clean, object-oriented C++, designed **custom memory pools** to eliminate **heap fragmentation**, and split interrupt handlers to prevent **race conditions**. On the desktop side, I built multi-threaded Windows applications in C++ and Visual Studio, integrating SQL databases and writing custom **zero-copy style message parsers**."

>
> **3. Współbieżność SQL, transakcje ACID i wyróżniona praca magisterska:**
> "I also explored **high-concurrency SQL databases** and **ACID transactions** in depth when I designed and built a real-time telecommunications system for my Master's thesis—a project that was **awarded best thesis of my graduating year**—where handling simultaneous call traffic without **deadlocks** or data corruption was essential."
>
> **4. Nowoczesny stos (C++20, Python HIL, Git, CI/CD, AI):**
> "More recently, I have been architecting **C++20** solutions on ESP32, building automated **hardware-in-the-loop (HIL) test suites** in Python, and using Git, **CI/CD pipelines**, and AI development tools to speed up code reviews and prototyping."
>
> **5. Kontekst domenowy (5 lat tradingu na GPW i Forex) + Zamknięcie:**
> "On the domain side, I also spent about five years actively trading on my own account on both the Warsaw Stock Exchange (GPW) and Forex markets. That hands-on trading experience gave me a solid grasp of **order types**, **execution workflows**, and why **minimizing latency and slippage** is so critical when placing orders in fast-moving markets.
>
> What really drew me to this role at RITS is your focus on high-performance, low-latency C++ backend services, modernizing legacy code, and reliable automated testing—which brings together both my engineering background and my practical understanding of trading workflows. Does that give you a good overview, or would you like me to dive deeper into any part of my experience?"

### 🔑 Kluczowe zwroty z pitchu (do szybkiego utrwalenia)
* **`from the ground up`** — od samych podstaw / od zera.
* **`full software development lifecycle (SDLC)`** — pełny cykl życia oprogramowania (od projektu po produkcję).
* **`simultaneous call traffic`** — jednoczesny ruch połączeń (wymowa: *saj-mol-tej-njes*).
* **`awarded best thesis of my graduating year`** — nagrodzona jako najlepsza praca magisterska na roku (wymowa *thesis*: *fi-sis*).
* **`a solid grasp of order types`** — solidne zrozumienie typów zleceń.
* **`minimizing latency and slippage`** — minimalizowanie opóźnień i poślizgu cenowego.
* **`dive deeper into...`** — zagłębić się w jakiś temat (naturalne oddanie głosu rekruterowi na koniec).

### Sesja #28 (26.12.2026) — Migrating Legacy C to Object-Oriented C++ on Bare-Metal ARM7 (RITS Follow-Up)
* **Wynik KPI słownictwa:** 5 / 5 pojęć (**100%** — zaliczone wszystkie: `procedural code`, `encapsulation`, `overloading the new operator`, `regression tests`, `maintainability` + własny argument o zrzucie obiektów do pamięci nieulotnej po zaniku zasilania i pełny szkielet `First of all`, `Moreover`, `In the end`, `Does that make sense?`).
* **Pytanie rekrutacyjne:** *"You mentioned modernizing a legacy C firmware codebase into object-oriented C++ on ARM7. What were the biggest risks of bringing C++ into a bare-metal microcontroller project, and how did you make sure you didn't break existing functionality during that migration?"*
* **Wersja „Pro” (Do utrwalenia):**
  > *"First of all, I'd like to explain the reason for migrating from **procedural code** to object-oriented code. I wanted to make memory management deterministic by **overloading the `new` operator** with a custom memory pool. Grouping data and methods into classes gave me clean **encapsulation** and made it easy to place large objects at fixed memory locations. Consequently, this simplified binary serialization—dumping object states directly to non-volatile memory—so the device could immediately recover after a power loss or failure. Moreover, this architecture made the codebase much more **maintainable**. Finally, to answer your main question: the biggest risk of introducing C++ into a bare-metal microcontroller project was preserving all existing behavior while avoiding hidden heap allocations. That required building a solid suite of **regression tests** and verifying each migrated module step by step. Does that make sense?"*
* **Słownictwo i zwroty do utrwalenia (Feedback Loop):**
  - `reason for migrating from ... to ...` — powód migracji z ... do ...
  - `make the code more maintainable` — uczynić kod łatwiejszym w utrzymaniu (przymiotnik `maintainable`, podczas gdy `maintainability` to rzeczownik)
  - `crucial` & `why those changes were introduced` — pisownia `crucial` przez `c`, `why` (dlaczego) zamiast `way` oraz liczba mnoga `changes were`
  - `preserving existing behavior` — zachowanie dotychczasowego działania (naturalniejszy czasownik zamiast rzeczownikowego *preservation of functionality*)

---

## 🎯 Największe Słabości / Obszary Rozwoju (Strengths & Weaknesses — RITS)

* **Pytanie rekrutera:** *"What would you say are your greatest weaknesses?"*
* **Czas wypowiedzi:** ok. 45–60 sekund (czytaj jako 3 krótkie klocki).

### Wersja „Pro” (Do utrwalenia i czytania na głos)

> **1. Szczery wstęp i obszar komunikacyjny (Angielski):**
> "To be completely honest, I can point to two areas I actively work on.
> First, on the communication side, English is not my native language, so my **spoken fluency** isn't at a native-speaker level yet. However, I treat it just like any engineering skill—I practice it daily, listen to technical talks, and make sure I **clarify requirements up front** so there is never any ambiguity in the team."
>
> **2. Obszar inżynierski (Głęboka analiza przed napisaniem kodu):**
> "Second, on the engineering side, I tend to spend extra time upfront **digging into how a protocol, hardware layer, or business workflow works under the hood** before I write the first line of code. Sometimes that makes my **initial ramp-up** a bit slower compared to jumping straight into coding, because I **avoid coding blindly**."
>
> **3. Obrócenie w zaletę pod systemy krytyczne + Zamknięcie:**
> "On the other hand, in critical, low-latency systems, that habit **pays off**—it prevents hidden edge cases, keeps the architecture clean, and saves a lot of debugging time later in production. Does that make sense?"

### 🔑 Kluczowe zwroty do szybkiego utrwalenia
* **`To be completely honest...`** — Będąc zupełnie szczerym... (naturalny, spokojny wstęp).
* **`spoken fluency`** — płynność w mowie.
* **`clarify requirements up front`** — doprecyzować wymagania z góry / na samym początku.
* **`dig into how something works under the hood`** — wgryźć się w to, jak coś działa „pod maską”.
* **`initial ramp-up`** — początkowy rozruch / czas wejścia w nowe zadanie.
* **`avoid coding blindly`** — unikać kodowania na ślepo.
* **`that habit pays off`** — ten nawyk się opłaca / procentuje.

---

## ✉️ List Motywacyjny & Wiadomość do Rekrutera (Cover Letter — Senior C++ Developer / RITS)

---

## ✉️ List Motywacyjny & Wiadomość do Rekrutera (Cover Letter — Senior C++ Developer / RITS)

### 1. Pełny list motywacyjny (do e-maila lub załącznika PDF)

> **Subject:** Application for Senior C++ Developer (B2B / Remote) — Wojciech Czyżyk
>
> Dear Hiring Team,
>
> I am writing to express my strong interest in the **Senior C++ Developer** position at RITS. With over 10 years of commercial experience building **deterministic, low-latency, and multi-threaded software** in C and C++, I am excited by the opportunity to contribute to your real-time trading, STP, and post-trade backend systems.
>
> Throughout my career, I have delivered full-lifecycle engineering solutions where reliability, predictability, and performance are critical:
>
> * **Low-Latency C++ & Custom Protocols:** For a decade, I architected and maintained a real-time sports timing system on bare-metal ARM7 microcontrollers. I modernized its legacy C firmware into clean, object-oriented C++, implemented custom memory pools to eliminate heap fragmentation, isolated interrupt handlers to prevent race conditions, and built zero-copy style frame parsers for LED displays and RFID systems. I also designed and implemented a custom protocol between the ARM7 hardware and the Windows application for high-precision time synchronization across devices.
> * **Multi-Threaded Backend & High-Concurrency SQL:** On the desktop side, I developed multi-threaded C++ applications in Visual Studio on Windows, writing a custom lightweight JSON parser and integrating SQL databases. Earlier, for my Master's thesis (awarded best thesis of my graduating year), I designed a real-time telecommunications backend focused on high-concurrency SQL databases, ACID transactions, and deadlock prevention.
> * **Modern Tooling & Automated Testing:** More recently, I have been developing C++20 firmware on ESP32, writing automated hardware-in-the-loop (HIL) test suites in Python, and using Git, CI/CD pipelines, and AI development tools to accelerate code reviews and regression testing.
> * **Practical Understanding of Trading Workflows:** Alongside my engineering background, I spent five years actively trading on my own account on the Warsaw Stock Exchange (GPW) and Forex markets. This gave me a solid grasp of order types, execution mechanics, and why minimizing latency and slippage is crucial in fast-moving markets.
>
> I thrive in small, focused engineering teams where clean architecture, thorough root-cause analysis, and automated testing go hand in hand. I would welcome the opportunity to discuss how my C++ background and domain awareness can support your team at RITS.
>
> Best regards,
>
> **Wojciech Czyżyk**  
> M.Sc. Eng. in Electronics & Telecommunications  
> Tel: +48 608 102 990 | E-mail: wojciechczyzyk@gmail.com  
> Portfolio: wojciechczyzyk.github.io | LinkedIn: https://www.linkedin.com/in/wojciech-czyzyk/

### 2. Krótka wiadomość do formularza (5 zdań — Just Join IT / LinkedIn)

> Hi, I'm applying for the **Senior C++ Developer** role at RITS. I bring over 10 years of commercial experience building **deterministic, low-latency, and multi-threaded C/C++ software**—including modernizing bare-metal ARM7 legacy C firmware into object-oriented C++, building custom frame parsers (LED/RFID/JSON), and implementing a custom **ARM7-to-Windows protocol for high-precision time synchronization**. On the desktop and backend side, I developed multi-threaded C++ applications in Visual Studio and explored **high-concurrency SQL databases and ACID transactions** in depth for my Master's thesis (awarded best thesis of my graduating year), alongside modern **C++20, Python automated HIL testing, Git, and CI/CD**. Five years of active trading on my own account (GPW and Forex) also gave me a solid grasp of order types, execution workflows, and why minimizing latency and slippage matters. I'd be glad to discuss how my C++ experience can support your team—feel free to review my attached CV and portfolio at `wojciechczyzyk.github.io`.

