# KARTA TECHNICZNA APARATURY MODUŁOWEJ I ZASAD MONTAŻU SPD
**Inwestycja:** Budynek mieszkalny jednorodzinny, ul. Gajowa 9A, 58-521 Jeżów Sudecki  
**Rozdzielnica:** Hager 4×18 (72 moduły) | **Układ sieci:** TN-S (5-przewodowy) | **Data:** 30.11.2026 r.

---

## 1. Charakterystyka i rola zastosowanych aparatów (Eaton xPole Home / Simet / ETI)

| Aparat / Symbol | Typ i parametry | Fizyka działania i uzasadnienie doboru |
| :--- | :--- | :--- |
| **Rozłącznik główny**<br>`Eaton FR 303 63A (3P)` | Izolacyjny odłącznik 3-biegunowy, `63A` | Mechaniczny odłącznik serwisowy z wyraźną przerwą izolacyjną dla faz `L1, L2, L3` (nie zawiera wyzwalaczy przeciążeniowych ani zwarciowych). |
| **Ochronnik przepięć (SPD)**<br>`Simet SI50 B+C 4P (85205003)` | Iskiernikowo-warystorowy `Typ 1+2 (50 kA)`, 4P | **Hybryda T1+T2:** Stopień T1 (iskiernik) ucina wysokoenergetyczne udary piorunowe (`10/350 µs`), a stopień T2 (warystor MOV) tłumi przepięcia komutacyjne (`8/20 µs`), chroniąc elektronikę. |
| **Blok rozdzielczy**<br>`ETI EDB-407 (4P 125A)` | 4 izolowane szyny zbiorcze (`L1, L2, L3, N`) | Centralny węzeł dystrybucji mocy; zapewnia osobne zaciski dla każdej sekcji bez łączenia wielu przewodów w jednym aparacie. |
| **Obwody krytyczne (Bypass)**<br>`3× Eaton HNB-B16/1N/003-A` | `RCBO` `2P (1P+N)`, `B16`, `30 mA`, **Typ A** | Zasilane bezpośrednio z `EDB-407` (**przed głównymi RCD**): Piec CO (`L1`), Lodówka (`L2`), Strych/Rekuperator/Router (`L3`). Awaria w zwykłych gniazdach nie wyłącza ogrzewania, chłodzenia ani sieci. |
| **Różnicówki sekcyjne**<br>`3× Eaton HNC-40/4/003-A` | `RCD` `4P`, `40A`, `30 mA`, **Typ A** | Kontrola sumy wektorowej prądów (`L1+L2+L3+N`). **Typ A** (zamiast AC) zapobiega oślepieniu rdzenia przekładnika przez składowe pulsujące `DC` z płyty indukcyjnej, pralki i zasilaczy impulsowych. |
| **Wyłączniki nadprądowe**<br>`HN-B10/1`, `HN-B16/1`, `HN-B16/3`, `HN-B6/3` | Charakterystyka **B** (`3–5 × In`), `6kA` | Wyzwalacz termiczny chroni izolację przewodów (`1,5 mm²` ➔ `B10`, `2,5 mm²` ➔ `B16`), a elektromagnetyczny wyłącza natychmiast przy zwarciu. `HN-B6/3` zabezpiecza obwód lampek `LK-713G`. |
| **Zabezpieczenie pompy 3F**<br>`Eaton HN-C16/3 (3P)` | Charakterystyka **C** (`5–10 × In`), `3P` | Przepuszcza krótki prąd rozruchowy silnika pompy wody bez fałszywego wybijania; konstrukcja `3P` rozłącza wszystkie 3 fazy jednocześnie (ochrona przed pracą niepełnofazową) i zachowuje selektywność z `B16` w kotłowni. |
| **Osprzęt łączeniowy**<br>`2× Simet SW3F(3P+N)` + `3× ETI ELZ-B` | Szyny widełkowe `3P+N` + listwy `N1, N2, N3` | Szyny widełkowe automatycznie przeplatają fazy `L1-L2-L3` bez mostków przewodowych; trzy odizolowane listwy `ELZ-B` separują tory neutralne poszczególnych różnicówek. |

---

## 2. Cztery żelazne zasady montażu SPD (`Simet SI50 B+C`) — topologia z wejściem od dołu

1. **Maksymalnie krótka trasa bez pętli (`< 0,5 m`, u nas ~`30 cm`):**  
   Zasilanie główne (`WLZ`) oraz bednarka uziemiająca wchodzą od dołu rozdzielnicy, a szyna główna z aparatami wejściowymi (`FR 303`, `Simet SI50`, `EDB-407`) znajduje się na **dolnej szynie DIN** bezpośrednio nad Główną Szyną Wyrównawczą (`GSW`). Daje to bardzo krótki, prosty odcinek linki **`LgY 16 mm²` ż-z (ok. `30 cm`)** do `GSW` bez zawijania zapasów „w ślimaki”, co minimalizuje indukcyjność przewodu (\(U_L = L \cdot \frac{di}{dt}\)) podczas udaru.
2. **Fizyczna separacja przewodów udarowych od odpływowych:**  
   Przewód `LgY 16 mm²` odprowadzający prąd udarowy z `SPD` do `GSW` oraz przewody zasilające `SPD` prowadzimy z dala od czystych przewodów obwodów domowych (zwłaszcza obwodów krytycznych `RCBO` i teletechniki), aby uniknąć indukcji elektromagnetycznej przy impulsie piorunowym.
3. **Właściwe przekroje i zaprasowanie:**  
   Połączenia fazowe i neutralne (`EDB-407` ➔ `Simet SI50`) wykonane linką `LgY 10 mm²` z tulejkami zaprasowanymi prasą; połączenie ochronne (`SPD PE` ➔ `GSW`) linką **`LgY min. 16 mm²`** zgodnie z normą `PN-HD 60364-5-53`.
4. **Bezwzględnie PRZED różnicówkami (`RCD`) + procedura pomiarowa:**  
   Ochronnik podpięty jest do bloku `EDB-407` przed wyłącznikami `RCD-1/2/3` i `RCBO` (odprowadzenie udaru do `PE` nie powoduje wybijania różnicówek). **Uwaga dla elektryka:** na czas pomiaru rezystancji izolacji instalacji induktorem `500V DC` należy rozłączyć rozłącznik główny `FR 303` lub wypiąć wkłady ochronnika `SPD`.

---

## 3. Zachowanie instalacji i punkty kontrolne na odbiór techniczny
* **Awaria w obwodzie zwykłym (np. zalane gniazdo ogrodowe lub przebicie grzałki AGD):** Zadziała wyłącznie odpowiednia różnicówka sekcyjna (`RCD-2` lub `RCD-3`); obwody krytyczne (`Piec CO`, `Lodówka`, `Rekuperator/Router/Monitoring`) pracują nieprzerwanie.
* **Kontrola przed załączeniem napięcia:**
  1. Brak jakichkolwiek połączeń między listwami `N1`, `N2`, `N3` oraz listwą `N` główną.
  2. Prawidłowy rozdział `PEN` ➔ `PE` (na `GSW`, gdzie spięty jest uziom fundamentowy/odgromowy z bednarką przyłącza) oraz `N` (na listwę `N` główną przed `SPD` i `EDB-407`).
  3. Potwierdzenie symbolu **Typ A** (sinusoida + wyprostowany impuls DC) na obudowach `HNC-40/4/003-A` i `HNB-B16/1N/003-A`.
