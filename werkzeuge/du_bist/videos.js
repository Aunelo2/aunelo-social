// "Du bist ...?"-Videos, Fassung 2: Probleme stapeln sich, Aunelo hakt sie ab. 4:5, 1080x1350, 21,4 s.
// Ablauf: Hook (Clip A) -> Probleme als Karten (Clip B) -> dieselben Karten werden in Aunelo erledigt -> Auflösung (Clip C) -> Schluss.
module.exports = [
  {
    slug: 'handwerker', tool: 'Handwerk',
    hook: { small: 'Du bist', big: 'Handwerker?', sub: 'Maler, Elektriker, Dachdecker, Fliesenleger …' },
    problem: { kicker: 'Dann kennst du das:', punch: 'Und das alles nach Feierabend.',
      items: [['Neue Anfrage per E-Mail', 'noch nicht beantwortet'], ['Angebot schreiben', 'muss heute noch raus'], ['Kunde ruft wieder an', '„Wann kommen Sie?“'], ['Rechnung', 'seit Wochen offen']] },
    relief: { head: 'Aunelo bereitet alles vor.',
      items: [['Antwort vorbereitet', 'in deinem Ton'], ['Angebot vorbereitet', 'aus deiner Preisliste'], ['Termin vorgeschlagen', 'passend zu deinem Kalender'], ['Erinnerung vorbereitet', 'freundlich, zum Abschicken']],
      btn: 'Prüfen und freigeben', done: 'Freigegeben' },
    payoff: { l1: 'Du prüfst. Du gibst frei.', l2: 'Der Abend gehört wieder dir.' },
    end: { line1: 'Weniger Büro.', line2: 'Mehr Feierabend.', cta: '7 Tage kostenlos testen', small: 'ohne Zahlungsdaten · ab 59 € netto im Monat', url: 'aunelo.de/handwerk' },
    prompts: {
      A: "Close-up of a craftsman's hands rolling white paint onto an interior wall with a paint roller, warm late-afternoon sunlight through a window, dust particles floating in the light, shallow depth of field, slow handheld push-in, realistic documentary style, no faces, no text, no logos.",
      B: "Interior of a parked work van at dusk, a smartphone lying on the dashboard keeps lighting up with incoming messages, phone screen blurred and unreadable, tools and a folded work jacket on the passenger seat, blue hour light outside, slow dolly in, realistic documentary style, no people, no readable text, no logos.",
      C: "A tradesperson seen only from behind closes the sliding door of a plain white work van in front of a small workshop at sunset, warm golden light, calm end-of-day mood, slow camera pull back, realistic documentary style, no visible face, no text, no logos.",
    },
  },
  {
    slug: 'hausverwalter', tool: 'WEG',
    hook: { small: 'Sie sind', big: 'Hausverwalter?', sub: 'Dann kennen Sie diesen Montag.' },
    problem: { kicker: 'Montagmorgen im Postfach:', punch: 'Und das bei jeder WEG.',
      items: [['Mängelanzeige: Wasserfleck', 'welche WEG, welche Einheit?'], ['Handwerker gesucht', 'wer ist zuständig, wer hat Zeit?'], ['Eigentümer fragt nach', 'zum zweiten Mal'], ['Versammlung vorbereiten', 'Einladung, Frist, Unterlagen']] },
    relief: { head: 'Aunelo WEG sortiert vor.',
      items: [['WEG und Einheit zugeordnet', 'automatisch aus der Meldung'], ['Handwerker vorgeschlagen', 'aus Ihrer eigenen Liste'], ['Eigentümer-Info vorbereitet', 'bereit zum Verschicken'], ['Einladung vorbereitet', 'mit Frist nach § 24 WEG']],
      btn: 'Auftrag senden', done: 'Auftrag gesendet' },
    payoff: { l1: 'Meldung rein.<br>Auftrag raus.', l2: 'Und wieder Zeit für die Verwaltung.' },
    end: { line1: 'Software für', line2: 'WEG-Verwaltungen.', cta: 'Angebot anfragen', small: 'ab 199 € netto im Monat', url: 'aunelo.de/weg' },
    prompts: {
      A: "Exterior of a well-kept German multi-family apartment building from the 1960s with balconies and a front garden, soft morning light, slow upward camera tilt, realistic documentary style, no people, no text, no logos.",
      B: "Close-up of the white ceiling of a bright apartment where a brownish water stain slowly spreads, slow push-in, soft daylight, realistic, no people, no text, no logos.",
      C: "Clean stairwell in an apartment building, a craftsman carrying a toolbox walks up the stairs, seen from behind and below, only legs and hands visible, soft daylight through a window, slow follow shot, realistic documentary style, no faces, no text, no logos.",
    },
  },
  {
    slug: 'vermieter', tool: 'Mängel',
    hook: { small: 'Du bist', big: 'Vermieter?', sub: 'Oder Eigentümer einer Wohnung?' },
    problem: { kicker: 'Ein Riss in der Wand. Und dann:', punch: 'Und der Riss bleibt erst mal.',
      items: [['Ist das schlimm?', 'oder nur ein Schönheitsfehler?'], ['Was kostet das?', 'keine Ahnung, wo anfangen'], ['Wen beauftrage ich?', 'wieder eine Firma, die 20 % aufschlägt?'], ['Drei Angebote', 'und keins ist vergleichbar']] },
    relief: { head: 'Foto machen. Aunelo hilft.',
      items: [['Mögliche Ursachen', 'und wie dringend es ist'], ['Kostenrahmen', 'als Richtwert'], ['Passende Betriebe', 'direkt angefragt, ohne Zwischenfirma'], ['Angebote', 'übersichtlich nebeneinander']],
      btn: 'Angebote vergleichen', done: 'Verglichen', note: 'Richtwerte, ersetzt keine Begutachtung.' },
    payoff: { l1: 'Klarheit statt Rätselraten.', l2: 'Direkt zum passenden Betrieb.' },
    end: { line1: 'Schaden gesehen?', line2: 'Erst mal einschätzen.', cta: 'Erster Mangel kostenlos', small: 'für Eigentümer und Vermieter', url: 'aunelo.de/maengel' },
    prompts: {
      A: "Extreme close-up of a crack running across a white plastered wall, the camera slowly tracks along the crack, soft side light reveals the texture, realistic, no people, no text, no logos.",
      B: "A hand holds a smartphone and photographs a damp spot on a living room wall, phone screen blurred and unreadable, natural daylight, over-the-shoulder shot without any face, slow push-in, realistic documentary style, no text, no logos.",
      C: "Bright and calm living room with plants, afternoon sun through large windows, a cup of coffee on a wooden table, slow gentle dolly, realistic, no people, no text, no logos.",
    },
  },
  {
    slug: 'friseur', tool: 'Termine',
    hook: { small: 'Du bist', big: 'Friseur?', sub: 'Oder Physio, Kosmetik, Coach?' },
    problem: { kicker: 'Mitten im Termin:', punch: 'Und du hast die Schere in der Hand.',
      items: [['Anruf in Abwesenheit', 'Kundin will einen Termin'], ['„Geht auch Donnerstag?“', 'noch nicht beantwortet'], ['Terminbuch', 'wer kommt eigentlich um drei?'], ['Rückruf', 'heute Abend nicht vergessen']] },
    relief: { head: 'Kunden buchen selbst.',
      items: [['Leistung gewählt', 'aus deiner Preisliste'], ['Freie Zeit gewählt', 'nur was wirklich frei ist'], ['Termin eingetragen', 'direkt in deinem Kalender'], ['Rund um die Uhr', 'auch nachts um elf']],
      btn: 'Termin buchen', done: 'Gebucht' },
    payoff: { l1: 'Du arbeitest in Ruhe.', l2: 'Keine Provision pro Buchung.' },
    end: { line1: 'Online buchen für', line2: 'Salons, Praxen, Studios.', cta: 'Kostenlos testen', small: 'ab 14 € netto im Monat', url: 'aunelo.de/termine' },
    prompts: {
      A: "Close-up of a hairdresser's hands cutting hair with scissors in a modern salon, warm light, shallow depth of field, slow motion, realistic, no faces visible, no text, no logos.",
      B: "A smartphone vibrates and rings on a salon reception counter, phone screen blurred and unreadable, in the soft-focus background a hairdresser keeps working, warm light, static shot with a slight push-in, realistic, no faces, no text, no logos.",
      C: "Empty modern hair salon at night, lights dimmed, chairs and mirrors in soft warm light, a smartphone on the counter softly lights up, slow dolly, calm mood, realistic, no people, no readable text, no logos.",
    },
  },
];

// Fassungen je Gewerk: gleicher Ablauf wie "handwerker", eigener Einstiegs-Clip A, Clips B und C werden geteilt.
const base = module.exports.find(v => v.slug === 'handwerker');
const SUB = 'Dann kennst du diesen Feierabend.';
const GEWERKE = [
  { slug: 'maler', big: 'Maler?', A: null },
  { slug: 'elektriker', big: 'Elektriker?', A: "Close-up of an electrician's hands connecting wires in an open electrical distribution panel with circuit breakers, using a screwdriver, warm work light, shallow depth of field, slow push-in, realistic documentary style, no faces, no readable text, no logos." },
  { slug: 'installateur', big: 'Installateur?', A: "Close-up of a plumber's hands tightening a copper pipe fitting under a bathroom sink with a wrench, warm work light, shallow depth of field, slow handheld push-in, realistic documentary style, no faces, no text, no logos." },
  { slug: 'dachdecker', big: 'Dachdecker?', A: "Close-up of a roofer's hands placing a red clay roof tile on a pitched roof, golden hour sunlight, blurred rooftops and blue sky in the background, slow handheld push-in, realistic documentary style, no faces, no text, no logos." },
  { slug: 'tischler', big: 'Tischler?', sub: 'Oder Schreiner? Dann kennst du das.', A: "Close-up of a carpenter's hands sanding a wooden board in a workshop, sawdust floating in warm sunlight, shallow depth of field, slow push-in, realistic documentary style, no faces, no text, no logos." },
  { slug: 'fliesenleger', big: 'Fliesenleger?', A: "Close-up of a tiler's hands pressing a large grey ceramic tile onto tile adhesive on a bathroom wall and tapping it with a rubber mallet, warm light, shallow depth of field, slow push-in, realistic documentary style, no faces, no text, no logos." },
];
for (const g of GEWERKE) {
  module.exports.push({
    ...base, slug: g.slug,
    hook: { small: 'Du bist', big: g.big, sub: g.sub || SUB },
    prompts: { ...base.prompts, A: g.A || base.prompts.A },
    clipsFrom: { A: g.A ? g.slug : 'handwerker', B: 'handwerker', C: 'handwerker' },
  });
}
