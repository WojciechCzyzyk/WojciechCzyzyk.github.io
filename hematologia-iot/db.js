// === UNIWERSALNY ADAPTER BAZY DANYCH (hematologia-iot/db.js) ===
const FIREBASE_URL = "https://apex-dyzurka-demo-default-rtdb.europe-west1.firebasedatabase.app";

const USERS = {
  "lekarz":  { pin: "1111", name: "Lek. Prowadzący", role: "lekarz", label: "Lekarz Hematolog" },
  "dyzurka": { pin: "2222", name: "Dyżurka Hema", role: "pielegniarka", label: "Pielęgniarka" },
  "opiekun": { pin: "3333", name: "Opiekun Med.", role: "opiekun", label: "Opiekun Medyczny" }
};

// Topologia Oddziału Hematologii: Sale 1-8 na 2 łóżka (+1 dostawka), Sala 9 na 3 łóżka (+1 dostawka)
const ROOM_CONFIG = {
  "Sala 1": { standard: 2, max: 3 },
  "Sala 2": { standard: 2, max: 3 },
  "Sala 3": { standard: 2, max: 3 },
  "Sala 4": { standard: 2, max: 3 },
  "Sala 5": { standard: 2, max: 3 },
  "Sala 6": { standard: 2, max: 3 },
  "Sala 7": { standard: 2, max: 3 },
  "Sala 8": { standard: 2, max: 3 },
  "Sala 9": { standard: 3, max: 4 }
};

const DEFAULT_ROOMS = Object.keys(ROOM_CONFIG);

const DEFAULT_PATIENTS = [
  {
    id: "PAT-H901",
    qr: "QR-HEMA-S9-L1",
    name: "Wojciech C. (42 l.)",
    room: "Sala 9",
    bed: "Łóżko 1",
    alertNote: "Wkłucie CVC • Gorset Th6–Th8 • Bilans płynów",
    medications: "Cykl 5-dniowy CHT (Dzień 1) • Nawadnianie i.v. + p.o.",
    generalNote: "[02.12 08:00]: Punkcja lędźwiowa + CHT dokanałowa (leżenie na płasko). Start CHT dożylnej przez CVC ok. 13:00.",
    fluids: [
      { id: "FL-1", date: "02.12 09:30", kind: "in_oral", ml: 300, label: "Woda niegazowana", author: "Pacjent / Dyżurka" },
      { id: "FL-2", date: "02.12 13:00", kind: "in_iv", ml: 500, label: "Wlew dożylny CHT / płukanie (CVC)", author: "Dyżurka Hema" }
    ],
    history: [
      { date: "02.12 08:00", type: "zabieg", author: "Lek. Prowadzący", comment: "💉 Punkcja lędźwiowa + podanie chemioterapii dokanałowej." },
      { date: "02.12 13:00", type: "zlecenie", author: "Dyżurka Hema", comment: "💧 Podłączono wlew chemioterapii dożylnej przez CVC (500 ml)." }
    ]
  }
];

function calcFluidBalance(pat, dayPrefix = null) {
  const list = Array.isArray(pat.fluids) ? pat.fluids : [];
  const filtered = dayPrefix ? list.filter(f => (f.date || "").startsWith(dayPrefix)) : list;
  let inIv = 0;
  let inOral = 0;
  let outUrine = 0;
  filtered.forEach(f => {
    const ml = Number(f.ml) || 0;
    if (f.kind === "in_iv") inIv += ml;
    else if (f.kind === "in_oral") inOral += ml;
    else if (f.kind === "out") outUrine += ml;
  });
  const totalIn = inIv + inOral;
  return { inIv, inOral, totalIn, outUrine, balance: totalIn - outUrine, entries: filtered };
}

const WardDB = {
  getDefaultData() {
    return {
      users: { ...USERS },
      rooms: DEFAULT_ROOMS,
      patients: DEFAULT_PATIENTS,
      logs: [
        { time: "02.12 13:00", text: "💧 Oddział Hematologii: Start monitorowania wlewów CVC i dobowego bilansu płynów (Sala 9 / Łóżko 1).", alert: false }
      ]
    };
  },

  async load() {
    if (FIREBASE_URL) {
      try {
        const res = await fetch(`${FIREBASE_URL}/hemaData.json`);
        const data = await res.json();
        if (data && !data.error) {
          const users = data.users && Object.keys(data.users).length > 0 ? data.users : { ...USERS };
          const rooms = data.rooms ? Object.values(data.rooms) : DEFAULT_ROOMS;
          const patients = data.patients ? Object.values(data.patients).map(p => ({
            ...p,
            history: p.history ? Object.values(p.history) : [],
            tasks: p.tasks ? Object.values(p.tasks) : [],
            fluids: p.fluids ? Object.values(p.fluids) : []
          })) : [];
          const logs = data.logs ? Object.values(data.logs) : [];
          const procedures = data.procedures ? Object.values(data.procedures) : null;
          if (rooms.length > 0 && patients.length > 0) {
            return { users, rooms, patients, logs, procedures };
          }
        }
      } catch (e) {
        console.warn("Błąd połączenia z Firebase (Hematologia):", e);
      }
    }
    const initial = this.getDefaultData();
    await this.save(initial);
    return initial;
  },

  async save(data) {
    if (!data || !Array.isArray(data.patients) || data.patients.length === 0) {
      console.warn("Zablokowano próbę nadpisania bazy pustą listą pacjentów.");
      return;
    }
    localStorage.setItem("apex_hema_db_v1", JSON.stringify(data));
    if (FIREBASE_URL) {
      try {
        await fetch(`${FIREBASE_URL}/hemaData.json`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data)
        });
      } catch (e) {
        console.warn("Nie udało się zapisać do Firebase (Hematologia):", e);
      }
    }
  },

  async trackVisit(action, userName = "Gość (Hematologia)") {
    try {
      const isMobile = /Mobi|Android|iPhone/i.test(navigator.userAgent);
      const payload = {
        time: new Date().toLocaleString("pl-PL"),
        action,
        user: userName,
        device: isMobile ? "Telefon" : "Komputer",
        screen: `${window.screen.width}x${window.screen.height}`
      };
      await fetch(`${FIREBASE_URL}/hemaAuditLogins.json`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }
};
