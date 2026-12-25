"""Voix off de la vidéo SD-WAN : une phrase par segment de scene.js.

1. génère chaque phrase avec une voix neuronale (edge-tts, fr-FR-YvesNeural) ;
2. allonge chaque segment de la scène pour que la phrase y tienne ;
3. écrit tempo.json (correspondance temps vidéo -> temps scène, lu par
   render.mjs et musique.py) et voix.wav (la piste de voix calée).

Usage : python voix.py <dossier de sortie>
Le texte suit le rapport ; ni adresse IP ni mot de passe.
"""
import asyncio
import json
import subprocess
import sys
from pathlib import Path

import edge_tts

VOIX = 'fr-FR-YvesNeural'
DEBIT = '-4%'
# (début du segment dans scene.js, phrase)
SEGMENTS = [
    (0.0, "Mise en place d'un SD-WAN avec Fortinet : un projet réalisé à l'ESP, en groupe de quatre."),
    (6.0, "Dans un WAN classique, basé sur MPLS, tout le trafic des agences passe par le siège : les e-mails, les fichiers, et même l'accès à Internet."),
    (11.4, "Le siège devient un point unique de défaillance. S'il tombe, tout tombe."),
    (16.0, "Le SD-WAN change cette logique. Chaque site peut utiliser plusieurs liens, et accéder directement à Internet et aux applications cloud."),
    (21.2, "Il mesure en temps réel la latence, la gigue et les pertes de chaque lien, puis envoie chaque flux sur le meilleur chemin."),
    (26.0, "Pour le mettre en pratique, nous avons construit une maquette dans GNS3 : un FortiGate au centre du réseau, sous FortiOS 7 point 4, et deux routeurs Cisco."),
    (33.0, "Le FortiGate joue plusieurs rôles. D'abord, serveur DHCP : les postes du réseau local reçoivent leur adresse automatiquement."),
    (40.0, "Entre le FortiGate et le routeur R1, nous avons monté un tunnel IPsec : les données traversent le réseau chiffrées."),
    (45.0, "Le test est concluant : PC3 joint PC1 à travers le tunnel."),
    (49.0, "Sur le routeur R2, un VRF isole un deuxième environnement, avec sa propre table de routage."),
    (53.8, "Là aussi, le test passe : PC2 joint PC3 depuis le VRF."),
    (57.0, "Vers Internet, le trafic sort directement par le FortiGate. Le NAT remplace l'adresse privée du poste par l'adresse publique du lien."),
    (64.0, "Les liens Internet et IPsec sont ensuite réunis dans une zone SD-WAN."),
    (68.1, "Des sondes SLA doivent mesurer la qualité de chaque lien : leur configuration est lancée."),
    (72.0, "Bilan : le tunnel et le VRF fonctionnent. L'optimisation des règles SD-WAN et les tests avancés de bascule restent à terminer."),
    (78.0, "Le rapport complet est disponible sur le site."),
]
FIN = 83.0
AVANT, APRES = 0.45, 0.55   # silence avant et après chaque phrase
SR = 44100


def duree(f):
    out = subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(f)])
    return float(out)


async def generer(dossier):
    for i, (_, texte) in enumerate(SEGMENTS):
        f = dossier / f'v{i:02d}.mp3'
        if not f.exists():
            await edge_tts.Communicate(texte, VOIX, rate=DEBIT).save(str(f))


def main():
    dossier = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
    dossier.mkdir(parents=True, exist_ok=True)
    asyncio.run(generer(dossier))
    bornes = [s[0] for s in SEGMENTS] + [FIN]
    nouv = [0.0]
    departs = []
    for i in range(len(SEGMENTS)):
        d_orig = bornes[i + 1] - bornes[i]
        d_voix = duree(dossier / f'v{i:02d}.mp3')
        # la dernière scène garde 1,5 s d'image fixe après la phrase
        d = max(d_orig, AVANT + d_voix + (APRES if i < len(SEGMENTS) - 1 else 2.2))
        departs.append(nouv[-1] + AVANT)
        nouv.append(nouv[-1] + d)
    json.dump({'scene': bornes, 'video': [round(x, 3) for x in nouv]}, open(dossier / 'tempo.json', 'w'), indent=1)
    # piste de voix : chaque phrase à sa place
    entrees, filtres = [], []
    for i in range(len(SEGMENTS)):
        entrees += ['-i', str(dossier / f'v{i:02d}.mp3')]
        ms = int(departs[i] * 1000)
        filtres.append(f'[{i}]aresample={SR},adelay={ms}|{ms}[a{i}]')
    mix = ''.join(f'[a{i}]' for i in range(len(SEGMENTS)))
    filtres.append(f'{mix}amix=inputs={len(SEGMENTS)}:normalize=0,apad=whole_dur={nouv[-1]}[v]')
    subprocess.check_call(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *entrees, '-filter_complex', ';'.join(filtres),
                           '-map', '[v]', '-ac', '2', '-ar', str(SR), str(dossier / 'voix.wav')])
    print('durée vidéo :', round(nouv[-1], 2), 's')
    for i, (a, t) in enumerate(SEGMENTS):
        print(f'{a:5.1f} -> {nouv[i]:6.2f}  ({nouv[i + 1] - nouv[i]:4.1f} s)  {t[:60]}')


main()
