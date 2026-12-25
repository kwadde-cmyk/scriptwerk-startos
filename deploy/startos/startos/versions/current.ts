import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.78:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.1.78. Descriptor and BSMS detail windows now show the BIP-388 policy template length in bytes, with the Ledger Nano S 192-byte cap and the Nano S Plus / Nano X 512-byte cap. Ledger checks that template, not the longer watch-only descriptor. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.1.78 aktualisiert. Descriptor- und BSMS-Fenster zeigen jetzt die Länge des BIP-388-Policy-Templates in Bytes, mit dem Ledger-Nano-S-Limit von 192 Bytes und dem Limit von Nano S Plus / Nano X bei 512 Bytes. Ledger prüft dieses Template, nicht den längeren Watch-only-Descriptor. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.1.78. Las ventanas de detalle del descriptor y BSMS muestran ahora la longitud en bytes de la plantilla de política BIP-388, con el límite de 192 bytes del Ledger Nano S y el de 512 bytes del Nano S Plus / Nano X. Ledger comprueba esa plantilla, no el descriptor watch-only más largo. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.1.78. Okna szczegółów deskryptora i BSMS pokazują teraz długość szablonu polityki BIP-388 w bajtach, z limitem 192 bajtów Ledgera Nano S oraz 512 bajtów Nano S Plus / Nano X. Ledger sprawdza ten szablon, a nie dłuższy deskryptor watch-only. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.1.78. Les fenêtres de détail du descripteur et du BSMS affichent désormais la longueur en octets du modèle de politique BIP-388, avec la limite de 192 octets du Ledger Nano S et celle de 512 octets du Nano S Plus / Nano X. Ledger contrôle ce modèle, pas le descripteur watch-only plus long. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
