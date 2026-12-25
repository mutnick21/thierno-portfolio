"""Musique originale de la vidéo SD-WAN (83 s, 100 bpm, la mineur).

Synthèse additive avec numpy, sans échantillon extérieur : aucun droit à
gérer. Les accents tombent sur les changements de scène de scene.js.
Usage : python musique.py sortie.wav [tempo.json]
tempo.json (écrit par voix.py) recale les accents sur la vidéo avec voix off.
"""
import json
import sys
import wave
import numpy as np

SR = 44100
TEMPO = json.load(open(sys.argv[2], encoding='utf8')) if len(sys.argv) > 2 else None


def nv(t):
    """temps de la scène -> temps de la vidéo"""
    if not TEMPO:
        return t
    s, v = TEMPO['scene'], TEMPO['video']
    i = 0
    while i < len(s) - 2 and t >= s[i + 1]:
        i += 1
    return v[i] + (t - s[i]) * (v[i + 1] - v[i]) / (s[i + 1] - s[i])


DUREE = nv(83.0)
N = int(SR * DUREE)
G = np.zeros((2, N))
rng = np.random.default_rng(7)
BEAT = 0.6


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def ajoute(sig, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    G[0, i:i + len(sig)] += sig * gain * np.sqrt((1 - pan) / 2)
    G[1, i:i + len(sig)] += sig * gain * np.sqrt((1 + pan) / 2)


def env(n, a, r, sr=SR):
    e = np.ones(n)
    na, nr = int(a * sr), int(r * sr)
    if na:
        e[:na] = np.linspace(0, 1, na)
    if nr:
        e[-nr:] *= np.linspace(1, 0, nr)
    return e


def ton(f, d, harm=(1, .45, .22, .1), detune=0.0):
    t = np.arange(int(d * SR)) / SR
    s = np.zeros_like(t)
    for k, a in enumerate(harm, start=1):
        s += a * np.sin(2 * np.pi * f * k * (1 + detune) * t)
    return s


# --- accords : la m, fa, do, sol (4 temps chacun) ---
ACC = [[57, 60, 64], [53, 57, 60], [55, 60, 64], [55, 59, 62]]
BASSE = [45, 41, 48, 43]


def accord_a(t):
    return int(((t) // (4 * BEAT)) % 4)


def nappe(t0, t1, gain, sombre=False):
    """nappe d'accords, chaque accord en fondu enchaîné"""
    t = t0
    while t < t1:
        k = accord_a(t)
        notes = ACC[0] if sombre else ACC[k]
        d = min(4 * BEAT, t1 - t) + 0.9
        for m in notes:
            for dt, p in ((-0.0018, -0.5), (0.0018, 0.5)):
                s = ton(hz(m), d, harm=(1, .3, .12) if sombre else (1, .45, .2, .08), detune=dt)
                ajoute(s * env(len(s), 0.5, 0.9), t, gain / len(notes), p * 0.6)
        t += 4 * BEAT


def kick(t0, g=0.9):
    d = 0.32
    t = np.arange(int(d * SR)) / SR
    f = 46 + 70 * np.exp(-t * 28)
    ph = 2 * np.pi * np.cumsum(f) / SR
    ajoute(np.sin(ph) * np.exp(-t * 9), t0, g)


def hat(t0, g=0.12, pan=0.25):
    d = 0.06
    s = np.diff(rng.standard_normal(int(d * SR) + 1))
    s *= np.exp(-np.arange(len(s)) / SR * 70)
    ajoute(s, t0, g, pan)


def clap(t0, g=0.13):
    d = 0.18
    s = np.diff(rng.standard_normal(int(d * SR) + 1)) * 0.5 + rng.standard_normal(int(d * SR)) * 0.3
    s *= np.exp(-np.arange(len(s)) / SR * 22)
    ajoute(s, t0, g, -0.1)


def basse(t0, m, d=0.55, g=0.32):
    s = ton(hz(m), d, harm=(1, .5, .15))
    ajoute(s * env(len(s), 0.01, 0.25) * np.exp(-np.arange(len(s)) / SR * 2.5), t0, g)


def cloche(t0, g=0.16, m=88):
    d = 1.4
    t = np.arange(int(d * SR)) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.4 * np.sin(2 * np.pi * hz(m + 7) * t) + 0.2 * np.sin(2 * np.pi * hz(m) * 2.76 * t)
    ajoute(s * np.exp(-t * 4.5), t0, g, 0.15)


def impact(t0, g=0.8):
    d = 2.2
    t = np.arange(int(d * SR)) / SR
    s = np.sin(2 * np.pi * (40 + 30 * np.exp(-t * 6)) * t) * np.exp(-t * 2.2)
    bruit = rng.standard_normal(len(t)) * np.exp(-t * 5) * 0.25
    ajoute(s + bruit, t0, g)


def montee(t0, t1, g=0.22):
    n = int((t1 - t0) * SR)
    x = np.linspace(0, 1, n)
    s = rng.standard_normal(n)
    s = np.convolve(s, np.ones(8) / 8, mode='same')  # adoucit le souffle
    ajoute(s * x ** 2.2, t0, g)


def arpege(t0, t1, g=0.07):
    motif = [0, 1, 2, 1]
    k = 0
    t = t0
    while t < t1:
        notes = ACC[accord_a(t)]
        m = notes[motif[k % 4]] + 12
        s = ton(hz(m), 0.28, harm=(1, .25))
        ajoute(s * np.exp(-np.arange(len(s)) / SR * 9), t, g, -0.35 if k % 2 else 0.35)
        k += 1
        t += BEAT / 2


# --- arrangement, calé sur scene.js (temps de la scène passés par nv) ---
nappe(0.0, nv(6.0), 0.16)
cloche(0.35, 0.12, 81)
nappe(nv(6.0), nv(11.4), 0.14)
nappe(nv(11.4), nv(16.0), 0.16, sombre=True)
nappe(nv(16.0), nv(78.0), 0.13)
nappe(nv(78.0), DUREE, 0.15, sombre=True)

for i in range(int(DUREE / BEAT) + 1):
    tb = nv(6.0) + i * BEAT
    if tb >= DUREE:
        break
    plein = (nv(6.0) <= tb < nv(11.4)) or (nv(16.2) <= tb < nv(72.0))
    calme = nv(72.0) <= tb < nv(78.0)
    if plein or (calme and i % 2 == 0):
        kick(tb, 0.85 if plein else 0.6)
        basse(tb, BASSE[accord_a(tb)] - (12 if i % 2 else 0), g=0.3 if plein else 0.22)
    if plein:
        hat(tb + BEAT / 2, 0.11, 0.3 if i % 2 else -0.3)
        if tb >= nv(26.0) and i % 2 == 1:
            clap(tb)

arpege(nv(26.0), nv(72.0))
impact(nv(11.4))
montee(nv(16.2) - 1.8, nv(16.2))
impact(nv(16.2), 0.5)
for tc in (26.0, 33.0, 40.0, 45.6, 49.0, 54.2, 57.0, 59.4, 64.0, 72.3):
    cloche(nv(tc), 0.11, 84 if tc in (45.6, 54.2) else 88)
cloche(nv(78.3), 0.16, 81)
cloche(nv(79.3), 0.1, 88)

# fondu final et normalisation douce (le volume final se règle à l'encodage)
fin = int(nv(80.5) * SR)
G[:, fin:] *= np.linspace(1, 0, N - fin) ** 1.5
G /= np.max(np.abs(G)) * 1.12
G = np.tanh(G * 1.3) / np.tanh(1.3)

with wave.open(sys.argv[1] if len(sys.argv) > 1 else 'musique.wav', 'wb') as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes((G.T * 32000).astype(np.int16).tobytes())
print('ok', round(DUREE, 2), 's')
