import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.5:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.2.5. The Keys tab now keeps a global key library in this browser: keys from saved wallets are collected automatically, each key can be marked Active, Rotated, Compromised, or Lost, and a finished key rotation records why and when the old key was replaced. Export all keys writes a versioned JSON file of the library, including xpubs; the matching import restores it. Wallet exports still contain only the keys used by that wallet. Saved wallets keep their own frozen key copies, so editing or deleting a library key cannot change a stored descriptor. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.2.5 aktualisiert. Der Keys-Tab führt eine globale Key-Bibliothek in diesem Browser: Keys aus gespeicherten Wallets werden automatisch übernommen, jeder Key kann Aktiv, Getauscht, Kompromittiert oder Verloren sein, und ein abgeschlossener Key-Tausch vermerkt warum und wann der alte Key ersetzt wurde. Alle Keys exportieren schreibt eine versionierte JSON-Datei der Bibliothek inklusive xpubs; der passende Import stellt sie wieder her. Wallet-Exporte enthalten weiter nur die Keys dieser Wallet. Gespeicherte Wallets behalten ihre eigenen eingefrorenen Key-Kopien, damit Bearbeiten oder Löschen in der Bibliothek keinen gespeicherten Descriptor ändert. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.2.5. La pestaña Keys guarda una biblioteca global de claves en este navegador: las claves de monederos guardados se recogen solas, cada clave puede marcarse Activa, Rotada, Comprometida o Perdida, y una rotación terminada anota por qué y cuándo se sustituyó la clave antigua. Exportar todas las claves escribe un JSON versionado de la biblioteca, incluidas las xpubs; la importación correspondiente lo restaura. Las exportaciones de un monedero siguen conteniendo solo las claves de ese monedero. Los monederos guardados conservan sus propias copias congeladas de las claves, así que editar o borrar una clave de la biblioteca no cambia un descriptor almacenado. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.2.5. Karta Keys prowadzi globalną bibliotekę kluczy w tej przeglądarce: klucze z zapisanych portfeli są zbierane automatycznie, każdy klucz może być oznaczony jako Aktywny, Wymieniony, Naruszony albo Utracony, a zakończona rotacja zapisuje, dlaczego i kiedy stary klucz został zastąpiony. Eksport wszystkich kluczy zapisuje wersjonowany plik JSON biblioteki wraz z xpubami; pasujący import go przywraca. Eksport portfela nadal zawiera tylko klucze używane przez ten portfel. Zapisane portfele zachowują własne zamrożone kopie kluczy, więc edycja lub usunięcie klucza w bibliotece nie zmienia zapisanego deskryptora. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.2.5. L’onglet Keys conserve une bibliothèque globale de clés dans ce navigateur : les clés des portefeuilles enregistrés sont collectées automatiquement, chaque clé peut être marquée Active, Remplacée, Compromise ou Perdue, et une rotation terminée note pourquoi et quand l’ancienne clé a été remplacée. Exporter toutes les clés écrit un JSON versionné de la bibliothèque, xpubs compris ; l’import correspondant le restaure. Les exports d’un portefeuille ne contiennent toujours que les clés de ce portefeuille. Les portefeuilles enregistrés gardent leurs propres copies figées des clés, donc modifier ou supprimer une clé de la bibliothèque ne change pas un descripteur stocké. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
