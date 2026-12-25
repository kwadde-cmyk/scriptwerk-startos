import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.79:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.1.79. Ledger registration errors now name the real Nano S limit (template 192, parsed policy 320, depth, Taproot tree) instead of a SegWit sortedmulti hint. The BIP-388 size meter is only in the USB / Ledger window. Loading a saved Taproot policy restores Taproot mode. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.1.79 aktualisiert. Ledger-Registrierungsfehler nennen jetzt das echte Nano-S-Limit (Template 192, Parser 320, Tiefe, Taproot-Baum) statt eines SegWit-sortedmulti-Hinweises. Die BIP-388-Größenanzeige steht nur noch im USB-/Ledger-Fenster. Laden einer gespeicherten Taproot-Policy stellt den Taproot-Modus wieder her. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.1.79. Los errores de registro en Ledger indican ahora el límite real del Nano S (plantilla 192, política parseada 320, profundidad, árbol Taproot) en lugar de un aviso SegWit sortedmulti. El medidor BIP-388 queda solo en la ventana USB / Ledger. Cargar una política Taproot guardada restaura el modo Taproot. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.1.79. Błędy rejestracji Ledgera podają teraz prawdziwy limit Nano S (szablon 192, sparsowana polityka 320, głębokość, drzewo Taproot) zamiast wskazówki SegWit sortedmulti. Wskaźnik rozmiaru BIP-388 jest tylko w oknie USB / Ledger. Wczytanie zapisanej polityki Taproot przywraca tryb Taproot. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.1.79. Les erreurs d’enregistrement Ledger indiquent désormais la vraie limite Nano S (modèle 192, politique analysée 320, profondeur, arbre Taproot) au lieu d’un conseil SegWit sortedmulti. L’indicateur de taille BIP-388 n’apparaît plus que dans la fenêtre USB / Ledger. Charger une politique Taproot enregistrée rétablit le mode Taproot. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
