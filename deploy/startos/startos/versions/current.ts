import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.7:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.2.7. Wallet UTXO and history detection now records usage per descriptor checksum from Electrum/Fulcrum scans (including spent history) and keeps that record after restart, wallet switch, or offline. A used wallet auto-locks: stages and key order stay read-only, and dragging a key in or out opens key rotation with that slot selected. The header lock unlocks an unused wallet immediately; a used wallet asks for an explicit warning and the backup/export dialog first. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.2.7 aktualisiert. UTXO- und Verlaufserkennung speichert die Nutzung je Descriptor-Checksumme aus Electrum/Fulcrum-Scans (auch ausgegebene History) und behält das nach Neustart, Wallet-Wechsel oder offline. Eine benutzte Wallet sperrt sich automatisch: Stufen und Key-Reihenfolge bleiben nur lesbar, Key rein- oder rausziehen öffnet den Key-Tausch mit diesem Slot. Das Schloss in der Kopfzeile entsperrt eine unbenutzte Wallet sofort; eine benutzte Wallet verlangt zuerst eine Warnung und den Backup-/Export-Dialog. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.2.7. La detección de UTXO e historial guarda el uso por checksum del descriptor a partir de escaneos Electrum/Fulcrum (también historial gastado) y lo conserva tras reinicio, cambio de monedero o sin conexión. Un monedero usado se bloquea solo: las etapas y el orden de claves quedan de solo lectura, y arrastrar una clave dentro o fuera abre la rotación con ese hueco. El candado de la cabecera desbloquea al momento un monedero sin usar; un monedero usado pide primero una advertencia y el diálogo de copia/exportación. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.2.7. Wykrywanie UTXO i historii zapisuje użycie według sumy kontrolnej deskryptora ze skanów Electrum/Fulcrum (także wydaną historię) i zachowuje je po restarcie, zmianie portfela lub offline. Używany portfel blokuje się automatycznie: etapy i kolejność kluczy są tylko do odczytu, a przeciągnięcie klucza do środka lub na zewnątrz otwiera rotację z tym slotem. Kłódka w nagłówku od razu odblokowuje nieużywany portfel; używany portfel najpierw wymaga ostrzeżenia i okna kopii/eksportu. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.2.7. La détection des UTXO et de l’historique enregistre l’usage par checksum du descripteur à partir des scans Electrum/Fulcrum (y compris l’historique dépensé) et le conserve après redémarrage, changement de portefeuille ou hors ligne. Un portefeuille utilisé se verrouille tout seul : les étapes et l’ordre des clés restent en lecture seule, et glisser une clé vers l’intérieur ou l’extérieur ouvre la rotation avec ce slot. Le cadenas de l’en-tête déverrouille tout de suite un portefeuille inutilisé ; un portefeuille utilisé exige d’abord un avertissement et le dialogue de sauvegarde/export. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
