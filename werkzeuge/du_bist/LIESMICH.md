# "Du bist ...?"-Videos (Fassung 2: 4:5, 1080x1350, je 21,4 s)

Vier Videos, eins je Tool: handwerker (Handwerk), hausverwalter (WEG), vermieter (Mängel), friseur (Termine).
Ablauf: Hook-Frage (Clip A) -> Probleme stapeln sich als Karten (Clip B) -> Aunelo übernimmt dieselben Karten und hakt sie ab -> Auflösung (Clip C) -> Schluss.
Texte und Higgsfield-Prompts: videos.js.

Clips: clips/<slug>_A.mp4 (5 s), _B.mp4 (7 s, kürzere werden verlangsamt), _C.mp4 (5 s), 9:16 oder 4:5.
Rendern: node render.js full [slug ...] (Format über FORMAT=4x5 | 9x16 | 16x9) -> out/Du_bist_<slug>[_format].mp4 (Prüfbilder: node render.js stills). Ton: python3 sound.py soundtrack.wav, dann mit ffmpeg -c:v copy dazumischen.
Fehlt ein Clip, erscheint ein Platzhalter. Nur nach Freigabe durch Mads posten, nicht in queue.json.
