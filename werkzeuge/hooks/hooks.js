// Hook-Varianten: kurze Werbe-Reels (13 s), 3 je Branche, zum Testen in Instagram-Anzeigen.
// Ablauf: Hook (0–3 s, Text ab dem ersten Bild) -> harter Schnitt, Benachrichtigungen prasseln rein (3–6,6 s)
// -> Aunelo übernimmt, Haken (6,6–10 s) -> Schluss mit Aufruf (10–13 s).
// hl: <u>…</u> = orange Markierung. Hintergrund: Clips aus ../du_bist/clips, [name, Startsekunde].
const HW_END = { cta: '7 Tage kostenlos testen', small: 'ohne Zahlungsdaten · ab 59 € netto im Monat', url: 'aunelo.de/handwerk' };
const WEG_END = { cta: 'Angebot anfragen', small: 'Software für WEG-Verwaltungen', url: 'aunelo.de/weg' };
const M_END = { cta: 'Erster Mangel kostenlos', small: 'für Eigentümer und Vermieter', url: 'aunelo.de/maengel' };
const T_END = { cta: '14 Tage kostenlos testen', small: 'ab 14 € netto im Monat · keine Provision', url: 'aunelo.de/termine' };

module.exports = [
  // ---------- HANDWERK (du) ----------
  {
    slug: 'handwerk_1_feierabend', tool: 'Handwerk', bg: { hook: ['handwerker_B', 0], stack: ['handwerker_A', 2] },
    hook: { special: { type: 'clock', time: '21:47', label: 'Feierabend?' },
      lines: [['m', 'Du sitzt noch im Transporter'], ['xl', 'und schreibst <u>Angebote.</u>']] },
    stack: { kicker: 'Und das Postfach hört nicht auf:', punch: 'Jeden Abend dasselbe.',
      items: [['mail', 'Neue Anfrage', 'Bad renovieren, wann hätten Sie Zeit?'], ['mail', 'Re: Angebot', 'Kommt das diese Woche noch?'], ['phone', 'Verpasster Anruf', 'Kunde, zum zweiten Mal'], ['doc', 'Rechnung', 'Zahlung noch offen']] },
    turn: { head: 'Mit Aunelo liegt alles bereit:', items: [['Antwort vorbereitet', 'in deinem Ton'], ['Angebot vorbereitet', 'aus deiner Preisliste'], ['Termin vorgeschlagen', 'passend zu deinem Kalender']], line: 'Du prüfst. Du gibst frei.' },
    end: { line1: 'Weniger Büro.', line2: 'Mehr Feierabend.', ...HW_END },
  },
  {
    slug: 'handwerk_2_konkurrenz', tool: 'Handwerk', bg: { hook: ['handwerker_A', 0], stack: ['handwerker_B', 3] },
    hook: { lines: [['m', 'Dein Kunde ruft gerade'], ['xl', 'bei der <u>Konkurrenz</u> an.'], ['m', 'Weil dein Angebot noch fehlt.']] },
    stack: { kicker: 'Was bei dir noch liegt:', punch: 'Wer zuerst antwortet, ist oft im Vorteil.',
      items: [['mail', 'Anfrage vom Montag', 'noch nicht beantwortet'], ['doc', 'Angebot Malerarbeiten', 'Entwurf, nie fertig geworden'], ['phone', 'Rückruf', 'versprochen für gestern'], ['mail', 'Re: Angebot?', 'Haben Sie meine Mail bekommen?']] },
    turn: { head: 'Anfrage rein. Angebot vorbereitet.', items: [['Anfrage erkannt', 'direkt aus deinem Postfach'], ['Angebot vorbereitet', 'mit deinen eigenen Preisen'], ['Raus geht nur, was du freigibst', 'du behältst die Kontrolle']], line: 'Schneller antworten. Ohne Abendschicht.' },
    end: { line1: 'Schneller beim Kunden.', line2: 'Ohne Nachtschicht.', ...HW_END },
  },
  {
    slug: 'handwerk_3_postfach', tool: 'Handwerk', bg: { hook: ['handwerker_C', 0], stack: ['handwerker_B', 5] },
    hook: { special: { type: 'counter', to: 23, label: 'Posteingang' },
      lines: [['m', 'Ein Tag auf der Baustelle.'], ['xl', 'Und dann <u>das hier.</u>']] },
    stack: { kicker: 'Alle wollen heute eine Antwort:', punch: 'Und du willst eigentlich nur heim.',
      items: [['mail', 'Anfrage: Fliesen Küche', 'Was kostet das ungefähr?'], ['mail', 'Terminanfrage', 'Können Sie nächste Woche?'], ['mail', 'Rückfrage', 'Zum Angebot von letzter Woche'], ['mail', 'Neue Anfrage', 'Dachrinne undicht']] },
    turn: { head: 'Aunelo sortiert und bereitet vor:', items: [['Anfragen erkannt', 'und sortiert'], ['Antworten vorbereitet', 'in deinem Ton'], ['Termine vorgeschlagen', 'aus deinem Kalender']], line: 'Ein Blick. Freigeben. Fertig.' },
    end: { line1: 'Postfach im Griff.', line2: 'Abend für dich.', ...HW_END },
  },
  // ---------- WEG (Sie) ----------
  {
    slug: 'weg_1_montag', tool: 'WEG', bg: { hook: ['hausverwalter_A', 0], stack: ['hausverwalter_B', 1] },
    hook: { special: { type: 'clock', time: '08:00', label: 'Montag' },
      lines: [['m', 'Sie öffnen das Postfach.'], ['xl', '<u>Und es geht los.</u>']] },
    stack: { kicker: 'Neue Nachrichten:', punch: 'Und das bei jeder WEG.',
      items: [['mail', 'Wasserfleck an der Decke', 'Welche WEG? Welche Einheit?'], ['mail', 'Heizung kalt', 'seit Samstag'], ['phone', 'Eigentümer', 'fragt zum zweiten Mal nach'], ['cal', 'Eigentümerversammlung', 'Einladung noch nicht raus']] },
    turn: { head: 'Aunelo WEG sortiert vor:', items: [['WEG und Einheit zugeordnet', 'direkt aus der Meldung'], ['Handwerker vorgeschlagen', 'aus Ihrer eigenen Liste'], ['Eigentümer-Info vorbereitet', 'bereit zum Verschicken']], line: 'Meldung rein. Auftrag raus.' },
    end: { line1: 'Ein ruhiger Montag.', line2: 'Mit Aunelo WEG.', ...WEG_END },
  },
  {
    slug: 'weg_2_welche_weg', tool: 'WEG', bg: { hook: ['hausverwalter_B', 0], stack: ['hausverwalter_A', 3] },
    hook: { lines: [['l', '„Bei uns tropft es.“'], ['m', 'Schon wieder eine Meldung.'], ['l', 'Welche <u>WEG</u> war das nochmal?']] },
    stack: { kicker: 'Und dann beginnt die Suche:', punch: 'Für eine einzige Meldung.',
      items: [['search', 'Eigentümerliste', 'durchsuchen'], ['phone', 'Rückruf', 'Absender nicht erreichbar'], ['doc', 'Handwerkerliste', 'Wer ist zuständig? Wer hat Zeit?'], ['mail', 'Eigentümer', 'Was ist da los?']] },
    turn: { head: 'Aunelo WEG ordnet zu:', items: [['WEG und Einheit zugeordnet', 'direkt aus der Meldung'], ['Handwerker vorgeschlagen', 'aus Ihrer eigenen Liste'], ['Eigentümer-Info vorbereitet', 'Sie geben frei']], },
    end: { line1: 'Weniger suchen.', line2: 'Mehr verwalten.', ...WEG_END },
  },
  {
    slug: 'weg_3_alles_gleichzeitig', tool: 'WEG', bg: { hook: ['hausverwalter_C', 0], stack: ['hausverwalter_B', 4] },
    hook: { lines: [['m', 'Hausgeld. Wirtschaftsplan.'], ['m', 'Jahresabrechnung. Versammlung.'], ['xl', 'Und dazwischen <u>Mängel.</u>']] },
    stack: { kicker: 'Alles gleichzeitig:', punch: 'Und jede WEG will Antworten.',
      items: [['cal', 'Versammlung vorbereiten', 'Einladung, Frist, Unterlagen'], ['doc', 'Jahresabrechnung', 'noch offen'], ['mail', 'Mängelanzeige', 'Licht im Treppenhaus defekt'], ['mail', 'Hausgeld', 'Rückfrage eines Eigentümers']] },
    turn: { head: 'Alles in einer Software:', items: [['Mängel zugeordnet', 'Handwerker aus Ihrer Liste'], ['Hausgeld und Wirtschaftsplan', 'im selben System'], ['Versammlung', 'Einladung vorbereitet']], },
    end: { line1: 'Eine Software.', line2: 'Für die ganze WEG.', ...WEG_END },
  },
  // ---------- MÄNGEL (du) ----------
  {
    slug: 'maengel_1_riss', tool: 'Mängel', bg: { hook: ['vermieter_A', 0], stack: ['vermieter_A', 5] },
    hook: { lines: [['m', 'Der Riss'], ['xl', 'war gestern <u>noch nicht da.</u>']] },
    stack: { kicker: 'Und dann geht das Grübeln los:', punch: 'Und der Riss bleibt erst mal.',
      items: [['search', 'Ist das gefährlich?', 'oder nur der Putz?'], ['search', 'Was kostet das?', 'keine Ahnung'], ['search', 'Wen rufe ich an?', 'Maurer? Maler? Gutachter?'], ['doc', 'Drei Angebote', 'und keins ist vergleichbar']] },
    turn: { head: 'Foto machen. Aunelo schätzt ein:', items: [['Mögliche Ursachen', 'und wie dringend es ist'], ['Kostenrahmen', 'als Richtwert'], ['Passende Betriebe', 'Angebote direkt anfragen']], line: 'Klarheit statt Rätselraten.', note: 'Richtwerte, ersetzt keine Begutachtung.' },
    end: { line1: 'Schaden gesehen?', line2: 'Erst mal einschätzen.', ...M_END },
  },
  {
    slug: 'maengel_2_fleck', tool: 'Mängel', bg: { hook: ['hausverwalter_B', 2], stack: ['vermieter_C', 0] },
    hook: { lines: [['m', 'Der Fleck an der Decke'], ['xl', '<u>wird größer.</u>'], ['m', 'Und du weißt nicht, warum.']] },
    stack: { kicker: 'Im Internet steht:', punch: 'Alles. Und nichts.',
      items: [['search', 'Schimmel?', 'sagt ein Forum'], ['search', 'Rohrbruch?', 'sagt ein anderes Forum'], ['search', 'Dach undicht?', 'sagt ein Video'], ['search', 'Kondenswasser?', 'sagt der Nachbar']] },
    turn: { head: 'Foto machen. Klarheit bekommen:', items: [['Mögliche Ursachen', 'auf einen Blick'], ['Dringlichkeit', 'Muss das sofort gemacht werden?'], ['Kostenrahmen', 'als Richtwert']], note: 'Richtwerte, ersetzt keine Begutachtung.' },
    end: { line1: 'Erst verstehen.', line2: 'Dann beauftragen.', ...M_END },
  },
  {
    slug: 'maengel_3_aufschlag', tool: 'Mängel', bg: { hook: ['vermieter_C', 0], stack: ['vermieter_A', 3] },
    hook: { lines: [['m', 'Zahlst du auch'], ['xl', '<u>Aufschlag</u>'], ['m', 'an eine Firma, die nur weitervermittelt?']] },
    stack: { kicker: 'So läuft es oft:', punch: 'Den Betrieb hättest du selbst fragen können.',
      items: [['phone', 'Servicefirma', '„Wir kümmern uns.“'], ['mail', 'Auftrag', 'geht an einen Subunternehmer'], ['cal', 'Termin', 'irgendwann nächste Woche'], ['doc', 'Rechnung', 'inklusive Aufschlag']] },
    turn: { head: 'Mit Aunelo direkt zum Betrieb:', items: [['Passende Betriebe finden', 'ohne Zwischenfirma'], ['Angebote anfragen', 'direkt beim Betrieb'], ['Angebote vergleichen', 'übersichtlich nebeneinander']], line: 'Direkt. Ohne Umweg.' },
    end: { line1: 'Direkt zum Betrieb.', line2: 'Ohne Zwischenfirma.', ...M_END },
  },
  // ---------- TERMINE (du) ----------
  {
    slug: 'termine_1_klingeln', tool: 'Termine', bg: { hook: ['friseur_B', 0], stack: ['friseur_A', 1] },
    hook: { special: { type: 'ring', label: 'Eingehender Anruf' },
      lines: [['xl', 'Es klingelt. <u>Schon wieder.</u>'], ['m', 'Und du hast die Schere in der Hand.']] },
    stack: { kicker: 'Allein heute Vormittag:', punch: 'Und die Kundin im Stuhl wartet.',
      items: [['phone', 'Verpasster Anruf', '10:14'], ['phone', 'Verpasster Anruf', '10:52'], ['msg', 'Neue Nachricht', '„Geht auch Donnerstag?“'], ['phone', 'Mailbox', '1 neue Sprachnachricht']] },
    turn: { head: 'Kunden buchen selbst:', items: [['Leistung gewählt', 'zum Beispiel Haarschnitt'], ['Freie Zeit gewählt', 'aus deinem Kalender'], ['Termin eingetragen', 'rund um die Uhr']], },
    end: { line1: 'Du schneidest.', line2: 'Der Kalender bucht.', ...T_END },
  },
  {
    slug: 'termine_2_nachts', tool: 'Termine', bg: { hook: ['friseur_C', 0], stack: ['friseur_C', 2.5] },
    hook: { special: { type: 'clock', time: '23:12', label: 'Jemand will einen Termin.' },
      lines: [['xl', '<u>Du schläfst.</u>'], ['m', 'Dein Kalender nicht.']] },
    stack: { kicker: 'Über Nacht gebucht:', punch: 'Ohne ein einziges Telefonat.', good: true,
      items: [['ok', 'Neue Buchung', 'Haarschnitt · Do 9:30'], ['ok', 'Neue Buchung', 'Färben · Fr 14:00'], ['ok', 'Neue Buchung', 'Waschen, Föhnen · Sa 10:15'], ['ok', 'Neue Buchung', 'Haarschnitt · Sa 11:00']] },
    turn: { head: 'Online buchen mit Aunelo:', items: [['Rund um die Uhr', 'über deinen Buchungslink'], ['Unbegrenzte Buchungen', 'keine Provision'], ['Dein Kalender', 'immer auf dem neuesten Stand']], },
    end: { line1: 'Termine buchen sich', line2: 'jetzt selbst.', ...T_END },
  },
  {
    slug: 'termine_3_bio', tool: 'Termine', bg: { hook: ['friseur_A', 0], stack: ['friseur_B', 3] },
    hook: { lines: [['m', 'Deine Kundinnen sind hier.'], ['m', 'Auf Instagram.'], ['xl', 'Buchen können sie <u>hier nicht.</u>']] },
    stack: { kicker: 'Stattdessen im Postfach:', punch: 'Und du antwortest nach Feierabend.',
      items: [['msg', 'Nachricht', 'Hast du Freitag was frei?'], ['msg', 'Nachricht', 'Was kostet Strähnchen?'], ['msg', 'Nachricht', 'Kann ich verschieben?'], ['msg', 'Nachricht', 'Hallo? Noch da?']] },
    turn: { head: 'Buchungslink in die Bio:', items: [['Leistung wählen', 'aus deiner Preisliste'], ['Freie Zeit wählen', 'direkt aus deinem Kalender'], ['Termin steht', 'ohne Hin und Her']], line: 'Link in die Bio. Fertig.' },
    end: { line1: 'Link in die Bio.', line2: 'Termine laufen.', ...T_END },
  },
];
