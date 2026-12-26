import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.0:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.3.0. Guided key rotation from the Keys tab: pick one or more keys, see the live spend-path check, clone the wallet under a new name without overwriting the original, replace keys, optionally edit stages, save and back up, verify the new receive address on the node or USB, then sweep coins to fresh addresses of the new wallet with BIP-329 tags grouped. The rotation panel scrolls on a phone and keeps Continue reachable. Send stays disabled until every input has the signatures for the chosen path, including 2-of-2. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.3.0 aktualisiert. Geführter Key-Tausch im Keys-Tab: einen oder mehrere Keys wählen, den Ausgabepfad live prüfen, die Wallet unter neuem Namen klonen ohne die alte zu überschreiben, Keys ersetzen, optional Stufen ändern, speichern und sichern, die neue Empfangsadresse an der Node oder per USB prüfen, dann Coins auf frische Adressen der neuen Wallet schieben — BIP-329-Tags gruppiert. Das Key-tauschen-Panel scrollt auf dem Handy und hält Weiter erreichbar. Abschicken bleibt gesperrt, bis jede Eingabe die Signaturen des gewählten Pfads hat, auch bei 2-von-2. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.3.0. Rotación guiada de claves desde la pestaña Keys: elige una o varias claves, mira la comprobación en vivo del camino de gasto, clona el monedero con un nombre nuevo sin sobrescribir el original, sustituye claves, edita etapas si hace falta, guarda y respalda, verifica la nueva dirección de recepción en el nodo o por USB, y barre las monedas a direcciones nuevas del monedero nuevo con las etiquetas BIP-329 agrupadas. El panel de rotación se desplaza en el teléfono y deja Continuar alcanzable. Enviar permanece desactivado hasta que cada entrada tenga las firmas del camino elegido, también en 2-de-2. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.3.0. Prowadzona rotacja kluczy z karty Keys: wybierz jeden lub więcej kluczy, zobacz bieżące sprawdzenie ścieżki wydania, sklonuj portfel pod nową nazwą bez nadpisywania oryginału, wymień klucze, opcjonalnie zmień etapy, zapisz i zrób kopię, sprawdź nowy adres odbioru w węźle albo przez USB, potem przenieś monety na świeże adresy nowego portfela z pogrupowanymi etykietami BIP-329. Panel rotacji przewija się na telefonie i zostawia Kontynuuj w zasięgu. Wyślij pozostaje wyłączone, dopóki każde wejście nie ma podpisów wybranej ścieżki, także przy 2-z-2. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.3.0. Rotation guidée des clés depuis l’onglet Keys : choisir une ou plusieurs clés, voir le contrôle en direct du chemin de dépense, cloner le portefeuille sous un nouveau nom sans écraser l’original, remplacer les clés, modifier les étapes si besoin, enregistrer et sauvegarder, vérifier la nouvelle adresse de réception sur le nœud ou en USB, puis balayer les pièces vers des adresses neuves du nouveau portefeuille avec les tags BIP-329 groupés. Le panneau de rotation défile sur téléphone et garde Continuer accessible. Envoyer reste désactivé tant que chaque entrée n’a pas les signatures du chemin choisi, y compris en 2-de-2. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
