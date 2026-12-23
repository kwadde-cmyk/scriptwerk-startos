import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

const notes = {
  en_US:
    'Updated Scriptwerk to 0.1.76. Taproot is a main switch: key-path and script-tree wallets, signed on Ledger (Bitcoin app 2.2.0 or newer, 2.6.0 recommended) and BitBox02 (firmware 9.21.0 or newer). Recovery transactions can be prepared for still-locked coins; the send button stays disabled until the timelock opens. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
  de_DE:
    'Scriptwerk auf 0.1.76 aktualisiert. Taproot ist ein Hauptschalter: Key-Path- und Script-Tree-Wallets, signiert auf Ledger (Bitcoin-App ab 2.2.0, empfohlen 2.6.0) und BitBox02 (Firmware ab 9.21.0). Recovery-Transaktionen lassen sich für noch gesperrte Coins vorbereiten; der Senden-Button bleibt deaktiviert, bis der Timelock aufgeht. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
  es_ES:
    'Scriptwerk actualizado a 0.1.76. Taproot es un interruptor principal: monederos de key-path y script-tree, firmados en Ledger (app Bitcoin 2.2.0 o posterior, 2.6.0 recomendada) y BitBox02 (firmware 9.21.0 o posterior). Las transacciones de recuperación se pueden preparar para monedas aún bloqueadas; el botón de envío permanece desactivado hasta que abra el timelock. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
  pl_PL:
    'Zaktualizowano Scriptwerk do 0.1.76. Taproot to główny przełącznik: portfele key-path i script-tree, podpisywane na Ledgerze (aplikacja Bitcoin 2.2.0 lub nowsza, zalecane 2.6.0) i BitBox02 (firmware 9.21.0 lub nowszy). Transakcje recovery można przygotować dla jeszcze zablokowanych coinów; przycisk wysyłki pozostaje wyłączony, aż otworzy się timelock. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
  fr_FR:
    'Scriptwerk mis à jour en 0.1.76. Taproot est un interrupteur principal : portefeuilles key-path et script-tree, signés sur Ledger (app Bitcoin 2.2.0 ou plus récente, 2.6.0 recommandée) et BitBox02 (firmware 9.21.0 ou plus récent). Les transactions de recovery se préparent pour des coins encore verrouillés ; le bouton d’envoi reste désactivé jusqu’à l’ouverture du timelock. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
}

export const current = VersionInfo.of({
  version: '0.1.76:0',
  releaseNotes: notes,
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
