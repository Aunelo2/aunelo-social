# Hook-Varianten: 12 Werbe-Reels (je 13 s), 3 je Branche

Zum Testen in Instagram-Anzeigen: gleiche Zielgruppe, gleiches Budget, nach 3 bis 5 Tagen die Variante mit der besten Wiedergabe der ersten 3 Sekunden und der günstigsten Klickrate behalten.
Ablauf: Hook (0–3 s, Text ab dem ersten Bild) → harter Schnitt, Benachrichtigungen prasseln rein (3–6,6 s) → Aunelo übernimmt, Haken (6,6–10 s) → Schluss mit Aufruf (10–13 s).

Dateien: reels/werbung/hooks/<slug>.mp4 (9:16 für Reels und Stories), <slug>_4x5.mp4 (Feed), Handwerk und WEG zusätzlich <slug>_16x9.mp4 (LinkedIn), <slug>_1x1.mp4 (quadratisch) und web/ (Website).
Texte: hooks.js. Rendern: node render.js full [slug ...] (FORMAT=9x16, 4x5, 16x9 oder 1x1), Prüfbilder: node render.js stills. Ton wird je Video mit sound.py erzeugt.
Nur nach Freigabe durch Mads posten, nicht in queue.json.

## Handwerk (du)
- handwerk_1_feierabend: „21:47 · Du sitzt noch im Transporter und schreibst Angebote.“
  Caption: Kennst du das? Feierabend ist nur auf dem Papier. Aunelo bereitet Antworten, Angebote aus deiner Preisliste und Terminvorschläge vor. Du prüfst und gibst frei. 7 Tage kostenlos testen, ohne Zahlungsdaten. Link in der Bio. #handwerk #handwerker #selbstständig #büroarbeit #aunelo
- handwerk_2_konkurrenz: „Dein Kunde ruft gerade bei der Konkurrenz an. Weil dein Angebot noch fehlt.“
  Caption: Ein Angebot, das liegen bleibt, ist schnell ein Auftrag, der weg ist. Mit Aunelo ist das Angebot vorbereitet, sobald die Anfrage im Postfach ist. Raus geht nur, was du freigibst. 7 Tage kostenlos testen, Link in der Bio. #handwerk #handwerker #angebot #handwerksbetrieb #aunelo
- handwerk_3_postfach: „Posteingang 23 · Ein Tag auf der Baustelle. Und dann das hier.“
  Caption: Wie viele ungelesene Mails hast du gerade? Schreib die Zahl in die Kommentare. Aunelo erkennt Anfragen, bereitet Antworten in deinem Ton vor und schlägt Termine aus deinem Kalender vor. 7 Tage kostenlos testen, Link in der Bio. #handwerk #handwerker #büroarbeit #selbstständig #aunelo

## WEG (Sie)
- weg_1_montag: „Montag 08:00 · Sie öffnen das Postfach. Und es geht los.“
  Caption: Wasserfleck, Heizung, Rückfragen, Versammlung. Aunelo WEG ordnet jede Meldung der richtigen WEG und Einheit zu, schlägt Handwerker aus Ihrer eigenen Liste vor und bereitet die Eigentümer-Info vor. Angebot per E-Mail anfragen, Link in der Bio. #hausverwaltung #weg #immobilienverwaltung #verwalter #aunelo
- weg_2_welche_weg: „,Bei uns tropft es.' Schon wieder eine Meldung. Welche WEG war das nochmal?“
  Caption: Eine Meldung, drei Listen, zwei Rückrufe. Aunelo WEG erkennt WEG und Einheit direkt aus der Meldung und schlägt den passenden Handwerker vor. Mehr auf aunelo.de/weg. #hausverwaltung #weg #wegverwaltung #immobilien #aunelo
- weg_3_alles_gleichzeitig: „Hausgeld. Wirtschaftsplan. Jahresabrechnung. Versammlung. Und dazwischen Mängel.“
  Caption: Mängel, Hausgeld, Wirtschaftsplan, Jahresabrechnung und Versammlungen in einer Software. Für WEG-Verwaltungen. Angebot per E-Mail anfragen, Link in der Bio. #hausverwaltung #weg #jahresabrechnung #eigentümerversammlung #aunelo

## Mängel (du)
- maengel_1_riss: „Der Riss war gestern noch nicht da.“
  Caption: Ist das schlimm? Was kostet das? Wen rufe ich an? Foto machen, und Aunelo gibt dir eine Ersteinschätzung zu Ursachen, Dringlichkeit und Kostenrahmen (Richtwerte, ersetzt keine Begutachtung). Erster Mangel kostenlos. Link in der Bio. #vermieter #eigentümer #immobilien #riss #aunelo
- maengel_2_fleck: „Der Fleck an der Decke wird größer. Und du weißt nicht, warum.“
  Caption: Schimmel? Rohrbruch? Dach undicht? Statt zu raten: Foto machen und eine erste Einschätzung bekommen, mit möglichen Ursachen, Dringlichkeit und Kostenrahmen als Richtwert. Erster Mangel kostenlos. Link in der Bio. #vermieter #feuchtigkeit #schimmel #eigentumswohnung #aunelo
- maengel_3_aufschlag: „Zahlst du auch Aufschlag an eine Firma, die nur weitervermittelt?“
  Caption: Mit Aunelo findest du passende Betriebe, fragst Angebote direkt an und vergleichst sie nebeneinander. Ohne Zwischenfirma. Erster Mangel kostenlos. Link in der Bio. #vermieter #handwerker #angebote #immobilien #aunelo

## Termine (du)
- termine_1_klingeln: „Es klingelt. Schon wieder. Und du hast die Schere in der Hand.“
  Caption: Kunden buchen selbst, rund um die Uhr. Du schneidest in Ruhe. Keine Provision pro Buchung. 14 Tage kostenlos testen, ab 14 € netto im Monat. Link in der Bio. #friseur #friseursalon #salon #terminbuchung #aunelo
- termine_2_nachts: „23:12 · Jemand will einen Termin. Du schläfst. Dein Kalender nicht.“
  Caption: Über deinen Buchungslink buchen Kunden auch nachts. Unbegrenzte Buchungen, keine Provision. 14 Tage kostenlos testen, Link in der Bio. #friseur #kosmetik #physio #onlinebuchung #aunelo
- termine_3_bio: „Deine Kundinnen sind hier. Auf Instagram. Buchen können sie hier nicht.“
  Caption: Buchungslink in die Bio, und die Fragen nach freien Terminen erledigen sich. Leistung wählen, Zeit wählen, fertig. 14 Tage kostenlos testen, Link in der Bio. #friseur #friseursalon #beauty #salonbesitzer #aunelo
