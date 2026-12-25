import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.80:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.1.80. The Nano S parser meter now uses the Bitcoin app ABI sizes, so a Taproot policy under 192 template bytes is flagged when the parsed policy exceeds 320 bytes. Taproot can compile k-of-n as multi_a for Ledger Nano S; switching changes addresses. Saved pkh Taproot policies keep their addresses. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.1.80 aktualisiert. Die Nano-S-Parseranzeige nutzt jetzt die ABI-Größen der Bitcoin-App, damit eine Taproot-Policy unter 192 Template-Bytes auffällt, wenn die Parser-Größe 320 Bytes übersteigt. Taproot kann k-von-n als multi_a für Ledger Nano S kompilieren; Umschalten ändert die Adressen. Gespeicherte pkh-Taproot-Policies behalten ihre Adressen. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.1.80. El medidor del parser Nano S usa ahora los tamaños ABI de la app Bitcoin, así que una política Taproot bajo 192 bytes de plantilla se marca si la política parseada supera 320 bytes. Taproot puede compilar k-de-n como multi_a para Ledger Nano S; cambiarlo altera las direcciones. Las políticas Taproot pkh guardadas conservan sus direcciones. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.1.80. Wskaźnik parsera Nano S używa teraz rozmiarów ABI aplikacji Bitcoin, więc polityka Taproot poniżej 192 bajtów szablonu jest oznaczana, gdy sparsowana polityka przekracza 320 bajtów. Taproot może kompilować k-z-n jako multi_a dla Ledgera Nano S; przełączenie zmienia adresy. Zapisane polityki Taproot pkh zachowują adresy. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.1.80. L’indicateur du parseur Nano S utilise désormais les tailles ABI de l’app Bitcoin, donc une politique Taproot sous 192 octets de modèle est signalée si la politique analysée dépasse 320 octets. Taproot peut compiler k-parmi-n en multi_a pour Ledger Nano S ; changer d’option modifie les adresses. Les politiques Taproot pkh enregistrées conservent leurs adresses. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
