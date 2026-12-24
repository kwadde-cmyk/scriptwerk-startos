import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.77:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.1.77. Taproot script-tree wallets now register on Ledger and BitBox02 as BIP-388 policies: the unspendable internal key is a NUMS xpub placeholder, and reused keys use /<2;3>/* tails. Descriptor, receive/change addresses, and PSBT internals stay aligned. Ledger Nano S still caps wallet-policy templates at 192 bytes, so this 3-leaf script can exceed that device even when the policy is valid. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.1.77 aktualisiert. Taproot-Script-Tree-Wallets registrieren sich auf Ledger und BitBox02 als BIP-388-Policies: der nicht ausgebbare interne Key ist ein NUMS-xpub-Platzhalter, wiederverwendete Keys nutzen /<2;3>/*-Enden. Descriptor, Empfangs-/Wechseladressen und PSBT-Interna bleiben gleich. Ledger Nano S begrenzt Wallet-Policy-Templates weiter auf 192 Bytes, daher kann dieses 3-Blatt-Skript das Gerät überschreiten, obwohl die Policy gültig ist. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.1.77. Los monederos Taproot de árbol de scripts se registran en Ledger y BitBox02 como políticas BIP-388: la clave interna no gastable es un marcador xpub NUMS y las claves reutilizadas usan colas /<2;3>/*. El descriptor, las direcciones de recepción/cambio y los datos internos del PSBT coinciden. Ledger Nano S sigue limitando las plantillas de política a 192 bytes, así que este script de 3 hojas puede superar ese dispositivo aunque la política sea válida. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.1.77. Portfele Taproot z drzewem skryptów rejestrują się na Ledgerze i BitBox02 jako polityki BIP-388: niewydawalny klucz wewnętrzny to placeholder xpub NUMS, a ponownie użyte klucze mają końcówki /<2;3>/*. Deskryptor, adresy odbioru/reszty i dane PSBT pozostają zgodne. Ledger Nano S nadal ogranicza szablony polityk do 192 bajtów, więc ten 3-liściowy skrypt może przekroczyć limit urządzenia, nawet gdy polityka jest poprawna. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.1.77. Les portefeuilles Taproot à arbre de scripts s’enregistrent sur Ledger et BitBox02 comme politiques BIP-388 : la clé interne non dépensable est un placeholder xpub NUMS, et les clés réutilisées utilisent des suffixes /<2;3>/*. Le descripteur, les adresses de réception/change et les champs PSBT restent alignés. Le Ledger Nano S limite toujours les modèles de politique à 192 octets, donc ce script à 3 feuilles peut dépasser cet appareil même si la politique est valide. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
