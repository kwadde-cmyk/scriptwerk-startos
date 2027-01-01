import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.3.1:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.3.1. Add key in the global library now uses the same import as filling a wallet slot: paste, file, QR, Ledger, or BitBox. The new key stays unused in the library and keeps fingerprint, derivation, and xpub. Library keys use the same list as wallet slots: tap to expand master and child keys, tap again to edit. Unused or slot, rotation status, drag and drop, and export stay. Changing xpub, fingerprint, path, or children of a key in a locked wallet asks for key rotation. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.3.1 aktualisiert. Key hinzufügen in der globalen Bibliothek nutzt denselben Import wie das Befüllen eines Wallet-Slots: Einfügen, Datei, QR, Ledger oder BitBox. Der neue Key bleibt unbenutzt in der Bibliothek und behält Fingerprint, Ableitung und xpub. Bibliotheks-Keys nutzen dieselbe Liste wie Wallet-Slots: Antippen klappt Master und Child-Keys auf, nochmal antippen öffnet die Bearbeitung. Unbenutzt oder Slot, Tausch-Status, Ziehen und Export bleiben. xpub, Fingerprint, Pfad oder Child-Keys eines Keys in einer gesperrten Wallet ändern verlangt den Key-Tausch. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.3.1. Añadir clave en la biblioteca global usa la misma importación que rellenar un hueco del monedero: pegar, archivo, QR, Ledger o BitBox. La clave nueva permanece sin usar en la biblioteca y conserva huella, derivación y xpub. Las claves de la biblioteca usan la misma lista que los huecos: un toque despliega maestra e hijas, otro toque abre la edición. Sin usar o hueco, estado de rotación, arrastrar y exportar se mantienen. Cambiar xpub, huella, ruta o hijas de una clave en un monedero bloqueado pide la rotación de claves. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.3.1. Dodaj klucz w globalnej bibliotece używa tego samego importu co wypełnienie slotu portfela: wklejenie, plik, QR, Ledger albo BitBox. Nowy klucz zostaje nieużywany w bibliotece i zachowuje odcisk, derywację i xpub. Klucze biblioteki używają tej samej listy co sloty: stuknięcie rozwija klucz główny i klucze potomne, ponowne stuknięcie otwiera edycję. Nieużywany albo slot, status rotacji, przeciąganie i eksport zostają. Zmiana xpub, odcisku, ścieżki albo kluczy potomnych klucza w zablokowanym portfelu wymaga rotacji kluczy. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.3.1. Ajouter une clé dans la bibliothèque globale utilise le même import que le remplissage d’un emplacement du portefeuille : collage, fichier, QR, Ledger ou BitBox. La nouvelle clé reste inutilisée dans la bibliothèque et conserve empreinte, dérivation et xpub. Les clés de la bibliothèque utilisent la même liste que les emplacements : un toucher déplie la clé maître et les clés enfants, un second toucher ouvre l’édition. Inutilisée ou emplacement, statut de rotation, glisser-déposer et export restent. Modifier xpub, empreinte, chemin ou clés enfants d’une clé dans un portefeuille verrouillé demande la rotation des clés. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
