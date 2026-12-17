# Eigener Soundtrack für die Du-bist-Videos (21,4 s), synchron zur Animation in scene.html.
# Musik: bis 8,0 s angespannt (Moll, Puls), ab 8,0 s hell (Dur, Arpeggio, leichter Beat). Dazu Effekte.
import numpy as np, sys
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 44100
TOTAL = 21.4
N = int(SR * TOTAL)
T = dict(prob=2.8, rel=8.0, pay=14.0, end=17.2)
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N)

def t_(d): return np.arange(int(SR * d)) / SR
def env(n, a=0.01, r=0.3, curve=4):
    e = np.ones(n); na = max(1, int(SR * a)); e[:na] = np.linspace(0, 1, na)
    e *= np.exp(-curve * np.arange(n) / max(1, int(SR * r)) ) if r else 1
    return e
def add(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    j = min(N, i + len(sig)); s = sig[:j - i] * gain
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def lp(x, f): return sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
def hp(x, f): return sosfilt(butter(2, f, 'high', fs=SR, output='sos'), x)
def bp(x, a, b): return sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)
def hz(m): return 440 * 2 ** ((m - 69) / 12)

def pad(notes, d, bright=0.3):
    t = t_(d); x = np.zeros_like(t)
    for m in notes:
        f = hz(m)
        for det in (-0.12, 0.12):
            ph = 2 * np.pi * f * (1 + det / 100) * t
            x += np.sin(ph) + bright * 0.5 * np.sin(2 * ph) + bright * 0.25 * np.sin(3 * ph)
    a = np.minimum(1, t / 0.4) * np.minimum(1, (d - t) / 0.4)
    return lp(x * a / len(notes), 2200)

def pluck(m, d=0.6, b=0.5):
    t = t_(d); f = hz(m)
    x = np.sin(2 * np.pi * f * t) + b * np.sin(4 * np.pi * f * t) * np.exp(-t * 12) + 0.2 * np.sin(6 * np.pi * f * t) * np.exp(-t * 20)
    return x * env(len(t), 0.003, d * 0.5, 5)

def kick():
    t = t_(0.3); f = 110 * np.exp(-t * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 11)
def hat():
    t = t_(0.06); return hp(rng.standard_normal(len(t)), 7000) * np.exp(-t * 70)
def whoosh(d=0.7, up=True):
    t = t_(d); n = rng.standard_normal(len(t))
    lo, hi = (400, 5000) if up else (5000, 400)
    out = np.zeros_like(t); seg = 8; k = len(t) // seg
    for s in range(seg):
        fc = lo + (hi - lo) * (s / seg); x = bp(n, max(80, fc * 0.6), min(15000, fc * 1.4))
        out[s * k:(s + 1) * k] = x[s * k:(s + 1) * k]
    return out * np.sin(np.pi * t / d) ** 2
def blip(m, d=0.25):  # Benachrichtigung
    t = t_(d); return (np.sin(2 * np.pi * hz(m) * t) + 0.3 * np.sin(2 * np.pi * hz(m + 12) * t)) * env(len(t), 0.004, 0.12, 6)
def thud():
    t = t_(0.18); return lp(rng.standard_normal(len(t)), 300) * np.exp(-t * 30) * 2 + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 25)
def tick(m):
    t = t_(0.35); return (np.sin(2 * np.pi * hz(m) * t) + 0.4 * np.sin(2 * np.pi * hz(m + 19) * t) * np.exp(-t * 15)) * env(len(t), 0.002, 0.15, 5)
def click():
    t = t_(0.05); return hp(rng.standard_normal(len(t)), 2000) * np.exp(-t * 120)

BEAT = 60 / 100  # 100 bpm
# --- Teil 1: angespannt (0 bis 8,0 s), A-Moll / F, pulsierender Bass ---
for i, ch in enumerate([[57, 60, 64], [53, 57, 60], [57, 60, 64], [52, 55, 59]]):
    add(pad(ch, 2.0, 0.2), i * 2.0, 0.10)
b = 0.0; notes = [45, 45, 41, 41, 45, 45, 40, 40]
while b < T['rel'] - 0.05:
    m = notes[int(b / 2.0) % 4 * 2]
    t = t_(BEAT / 2); s = lp(np.sign(np.sin(2 * np.pi * hz(m) * t)) * 0.6 + np.sin(2 * np.pi * hz(m) * t), 600) * env(len(t), 0.005, 0.18, 4)
    add(s, b, 0.10 * min(1, b / 2.5 + 0.35)); b += BEAT / 2
# Spannung steigt: Rauschen schwillt bis zur Entlastung an
riser = whoosh(1.6, True); add(riser, T['rel'] - 1.5, 0.05)

# --- Teil 2: hell (8,0 bis 21,4 s), C-Dur: C G Am F, Arpeggio + leichter Beat ---
prog = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 60, 64, 69], [41, 60, 65, 69]]
bar = 4 * BEAT; t0 = T['rel']; k = 0
while t0 + k * bar < TOTAL:
    ch = prog[k % 4]; st = t0 + k * bar
    add(pad(ch[1:], bar + 0.3, 0.35), st, 0.085)
    add(lp(np.sin(2 * np.pi * hz(ch[0]) * t_(bar)) * env(int(SR * bar), 0.02, bar, 1.2), 400), st, 0.16)
    arp = [ch[1] + 12, ch[2] + 12, ch[3] + 12, ch[2] + 12]
    for s in range(8):
        add(pluck(arp[s % 4], 0.5), st + s * BEAT / 2, 0.06, pan=0.3 if s % 2 else -0.3)
    for s in range(4):
        add(kick(), st + s * BEAT, 0.22 if s in (0, 2) else 0.12)
        add(hat(), st + s * BEAT + BEAT / 2, 0.05)
    k += 1

# --- Effekte, synchron zur Animation ---
add(whoosh(0.45, True), 0.2, 0.10); add(thud(), 0.55, 0.25)           # "Handwerker?" springt rein
add(tick(84), 0.9, 0.05)                                                 # Markierungsbalken
add(whoosh(0.6, False), T['prob'] - 0.25, 0.08)                          # Übergang zu Clip B
for i in range(4):                                                       # Problemkarten landen
    land = T['prob'] + 0.7 + i * 0.75 + 0.3
    add(thud(), land, 0.22); add(blip(76 - i, 0.3), land - 0.02, 0.07, pan=(-0.2 if i % 2 else 0.2))
add(whoosh(0.8, True), T['rel'] - 0.1, 0.12)                             # heller Kreis öffnet sich
add(pluck(84, 1.2, 0.2) + pluck(88, 1.2, 0.2) + pluck(91, 1.2, 0.2), T['rel'] + 0.2, 0.05)
for i, m in enumerate([79, 83, 86, 91]):                                 # Haken, aufsteigend
    add(tick(m), T['rel'] + 1.25 + i * 0.45 + 0.05, 0.10)
tb = T['rel'] + 1.25 + 4 * 0.45 + 0.1; tk = tb + 0.45 + 0.6
add(click(), tk, 0.25)                                                   # Klick auf den Knopf
for j, m in enumerate([72, 76, 79, 84]):
    add(pluck(m, 0.9, 0.3), tk + 0.05 + j * 0.06, 0.07)                  # Erfolgston
add(whoosh(0.6, False), T['pay'] - 0.05, 0.09)                           # Kreis schließt sich
add(whoosh(0.8, True), T['end'] - 0.05, 0.10)                            # Schluss öffnet sich
for j, m in enumerate([67, 72, 76, 79, 84]):
    add(pluck(m, 1.6, 0.25), T['end'] + 0.45 + j * 0.05, 0.06)           # Logo
add(tick(88), T['end'] + 1.2, 0.06)                                      # Aufruf-Knopf

# --- Mischung: Ausklang, Normalisierung ---
fade = np.ones(N); nf = int(SR * 1.6); fade[-nf:] = np.linspace(1, 0, nf) ** 1.5
L *= fade; R *= fade
peak = max(np.abs(L).max(), np.abs(R).max()); g = 0.7 / peak
st = np.stack([L * g, R * g], 1)
st = np.tanh(st * 1.2) / np.tanh(1.2)
wavfile.write(sys.argv[1] if len(sys.argv) > 1 else 'soundtrack.wav', SR, (st * 32767).astype(np.int16))
print('ok')
