# Handwerk- und WEG-Videos für die Website (16:9, 1280 × 720, je 13 s, etwa 1 MB)

Pro Video: WebM (kleiner, Chrome/Firefox/Edge), MP4 (Safari und Fallback), Posterbild.
Im Browser starten Videos nur automatisch, wenn sie stumm sind (muted).

```html
<video autoplay muted loop playsinline preload="metadata"
       poster="/videos/handwerk_1_feierabend_poster.jpg"
       style="width:100%;height:auto;border-radius:16px">
  <source src="/videos/handwerk_1_feierabend_720p.webm" type="video/webm">
  <source src="/videos/handwerk_1_feierabend_720p.mp4" type="video/mp4">
</video>
```

Mit Ton und Steuerleiste statt Autoplay: `autoplay muted loop` durch `controls` ersetzen.
