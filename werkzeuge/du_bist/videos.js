// Inhalte der vier "Du bist ...?"-Videos (4:5, 1080x1350)
module.exports = [
  {
    slug: 'handwerker',
    tool: 'Handwerk',
    scenes: [
      { type: 'hook', dur: 2.8, clip: 'A', small: 'Du bist', big: 'Handwerker?', sub: 'Maler, Elektriker, Dachdecker, Fliesenleger …' },
      { type: 'clip', dur: 3.2, clip: 'B', l1: 'Tagsüber auf der Baustelle.', l2: 'Abends noch das Büro.' },
      { type: 'app', dur: 5.6, head: 'Aunelo bereitet vor.', card: 'Neue Anfrage per E-Mail',
        rows: [['Anfrage erkannt', 'Kunde, Adresse, Anliegen'], ['Angebot vorbereitet', 'aus deiner Preisliste'], ['Termin vorgeschlagen', 'passend zu deinem Kalender']],
        btn: 'Freigeben und senden', done: 'Gesendet' },
      { type: 'clip', dur: 3.0, clip: 'C', l1: 'Du prüfst und gibst frei.', l2: 'Und machst Feierabend.' },
      { type: 'end', dur: 4.0, line1: 'Weniger Büro.', line2: 'Mehr Feierabend.', cta: '7 Tage kostenlos testen', small: 'ohne Zahlungsdaten · ab 59 € netto im Monat', url: 'aunelo.de/handwerk' },
    ],
    prompts: {
      A: "Close-up of a craftsman's hands rolling white paint onto an interior wall with a paint roller, warm late-afternoon sunlight through a window, dust particles floating in the light, shallow depth of field, slow handheld push-in, realistic documentary style, no faces, no text, no logos.",
      B: "Interior of a parked work van at dusk, a smartphone lying on the dashboard lights up with incoming messages, phone screen blurred and unreadable, tools and a folded work jacket on the passenger seat, blue hour light outside, slow dolly in, realistic documentary style, no people, no readable text, no logos.",
      C: "A tradesperson seen only from behind closes the sliding door of a plain white work van in front of a small workshop at sunset, warm golden light, calm end-of-day mood, slow camera pull back, realistic documentary style, no visible face, no text, no logos.",
    },
  },
  {
    slug: 'hausverwalter',
    tool: 'WEG',
    scenes: [
      { type: 'hook', dur: 2.8, clip: 'A', small: 'Sie sind', big: 'Hausverwalter?', sub: 'Dann kennen Sie diese Meldung.' },
      { type: 'clip', dur: 3.2, clip: 'B', l1: 'Wasserfleck an der Decke.', l2: 'Welche WEG? Welche Einheit? Wer repariert?' },
      { type: 'app', dur: 5.6, head: 'Sofort zugeordnet.', card: 'Neue Mängelanzeige',
        rows: [['WEG und Einheit zugeordnet', 'automatisch aus der Meldung'], ['Handwerker vorgeschlagen', 'aus Ihrer eigenen Liste'], ['Eigentümer informiert', 'mit einem Klick']],
        btn: 'Auftrag senden', done: 'Auftrag gesendet' },
      { type: 'clip', dur: 3.0, clip: 'C', l1: 'Meldung rein. Auftrag raus.', l2: 'Dazu Hausgeld, Wirtschaftsplan, Versammlungen.' },
      { type: 'end', dur: 4.0, line1: 'Software für', line2: 'WEG-Verwaltungen.', cta: 'Angebot anfragen', small: 'ab 199 € netto im Monat', url: 'aunelo.de/weg' },
    ],
    prompts: {
      A: "Exterior of a well-kept German multi-family apartment building from the 1960s with balconies and a front garden, soft morning light, slow upward camera tilt, realistic documentary style, no people, no text, no logos.",
      B: "Close-up of the white ceiling of a bright apartment where a brownish water stain slowly spreads, slow push-in, soft daylight, realistic, no people, no text, no logos.",
      C: "Clean stairwell in an apartment building, a craftsman carrying a toolbox walks up the stairs, seen from behind and below, only legs and hands visible, soft daylight through a window, slow follow shot, realistic documentary style, no faces, no text, no logos.",
    },
  },
  {
    slug: 'vermieter',
    tool: 'Mängel',
    scenes: [
      { type: 'hook', dur: 2.8, clip: 'A', small: 'Du bist', big: 'Vermieter?', sub: 'Oder Eigentümer einer Wohnung?' },
      { type: 'clip', dur: 3.2, clip: 'B', l1: 'Ein Riss in der Wand.', l2: 'Harmlos? Teuer? Wen rufst du an?' },
      { type: 'app', dur: 5.6, head: 'Foto machen. Aunelo schätzt ein.', card: 'Ersteinschätzung',
        rows: [['Mögliche Ursachen', 'und wie dringend es ist'], ['Kostenrahmen', 'als Richtwert'], ['Passende Betriebe', 'finden und anfragen']],
        btn: 'Angebote anfragen', done: 'Angebote angefragt', note: 'Richtwerte, ersetzt keine Begutachtung.' },
      { type: 'clip', dur: 3.0, clip: 'C', l1: 'Angebote vergleichen.', l2: 'Und in Ruhe entscheiden.' },
      { type: 'end', dur: 4.0, line1: 'Schaden gesehen?', line2: 'Erst mal einschätzen.', cta: 'Erster Mangel kostenlos', small: 'für Eigentümer und Vermieter', url: 'aunelo.de/maengel' },
    ],
    prompts: {
      A: "Extreme close-up of a crack running across a white plastered wall, the camera slowly tracks along the crack, soft side light reveals the texture, realistic, no people, no text, no logos.",
      B: "A hand holds a smartphone and photographs a damp spot on a living room wall, phone screen blurred and unreadable, natural daylight, over-the-shoulder shot without any face, slow push-in, realistic documentary style, no text, no logos.",
      C: "Bright and calm living room with plants, afternoon sun through large windows, a cup of coffee on a wooden table, slow gentle dolly, realistic, no people, no text, no logos.",
    },
  },
  {
    slug: 'friseur',
    tool: 'Termine',
    scenes: [
      { type: 'hook', dur: 2.8, clip: 'A', small: 'Du bist', big: 'Friseur?', sub: 'Oder Physio, Kosmetik, Coach?' },
      { type: 'clip', dur: 3.2, clip: 'B', l1: 'Das Telefon klingelt.', l2: 'Und du hast die Schere in der Hand.' },
      { type: 'app', dur: 5.6, head: 'Kunden buchen selbst.', card: 'Online-Buchung',
        rows: [['Leistung gewählt', 'aus deiner Preisliste'], ['Freie Zeit gewählt', 'nur was wirklich frei ist'], ['Rund um die Uhr', 'auch nachts um elf']],
        btn: 'Termin buchen', done: 'Gebucht' },
      { type: 'clip', dur: 3.0, clip: 'C', l1: 'Du arbeitest in Ruhe.', l2: 'Keine Provision pro Buchung.' },
      { type: 'end', dur: 4.0, line1: 'Online buchen für', line2: 'Salons, Praxen, Studios.', cta: 'Kostenlos testen', small: 'ab 14 € netto im Monat', url: 'aunelo.de/termine' },
    ],
    prompts: {
      A: "Close-up of a hairdresser's hands cutting hair with scissors in a modern salon, warm light, shallow depth of field, slow motion, realistic, no faces visible, no text, no logos.",
      B: "A smartphone vibrates and rings on a salon reception counter, phone screen blurred and unreadable, in the soft-focus background a hairdresser keeps working, warm light, static shot with a slight push-in, realistic, no faces, no text, no logos.",
      C: "Empty modern hair salon at night, lights dimmed, chairs and mirrors in soft warm light, a smartphone on the counter softly lights up, slow dolly, calm mood, realistic, no people, no readable text, no logos.",
    },
  },
];
