# "Du bist ...?"-Videos (4:5, 1080x1350, je 18,6 s)

Vier Videos, eins je Tool: handwerker (Handwerk), hausverwalter (WEG), vermieter (Mängel), friseur (Termine).
Texte und Higgsfield-Prompts stehen in videos.js.

Clips einsetzen: Higgsfield-Clips als clips/<slug>_<A|B|C>.mp4 ablegen (z. B. clips/handwerker_A.mp4, 9:16 oder 4:5).
Rendern: node render.js full [slug ...]  -> out/Du_bist_<slug>.mp4
Fehlt ein Clip, wird an seiner Stelle ein Platzhalter gezeigt.
Nur nach Freigabe durch Mads posten. Nicht in queue.json.
