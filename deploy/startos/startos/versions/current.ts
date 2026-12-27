import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.6:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.2.6. The global key library can add a key directly with Add key; a library key that is not in the current wallet shows Unused, or the slot that holds it. Drag a key by the handle to move it onto another slot: dropping D onto A shifts A to B, B to C, and C to D, and empty slots move the same way. After you add a slot on the Stages tab, drag an unused library key onto that empty slot. The per-key rotate icon is gone; Rotate keys in the Keys tab header still starts the guided rotation. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.2.6 aktualisiert. In der globalen Key-Bibliothek legt Key hinzufügen einen Key direkt an; ein Key, der in der aktuellen Wallet in keinem Slot steckt, zeigt Unbenutzt, sonst den Slot. Am Griff lässt sich ein Key auf einen anderen Slot ziehen: D auf A schiebt A nach B, B nach C und C nach D, leere Slots rutschen mit. Nach einem neuen Slot im Stufen-Tab ziehst du einen unbenutzten Bibliotheks-Key auf diesen leeren Slot. Das Key-tauschen-Symbol an einzelnen Keys ist weg; Key tauschen oben im Keys-Tab startet weiter den geführten Tausch. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.2.6. La biblioteca global de claves puede añadir una clave directamente con Añadir clave; una clave que no está en el monedero actual muestra Sin usar, o el hueco que la tiene. Arrastra una clave por el asa para moverla a otro hueco: soltar D sobre A desplaza A a B, B a C y C a D, y los huecos vacíos se mueven igual. Tras añadir un hueco en la pestaña Etapas, arrastra una clave sin usar de la biblioteca a ese hueco vacío. El icono de rotar de cada clave desaparece; Rotar claves en la cabecera de Keys sigue iniciando la rotación guiada. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.2.6. Globalna biblioteka kluczy pozwala dodać klucz bezpośrednio przez Dodaj klucz; klucz, którego nie ma w bieżącym portfelu, pokazuje Nieużywany albo slot, który go trzyma. Przeciągnij klucz za uchwyt na inny slot: upuszczenie D na A przesuwa A na B, B na C i C na D, puste sloty przesuwają się tak samo. Po dodaniu slotu na karcie Etapy przeciągnij nieużywany klucz z biblioteki na ten pusty slot. Ikona wymiany przy pojedynczym kluczu znika; Wymień klucze w nagłówku karty Keys nadal uruchamia prowadzoną rotację. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.2.6. La bibliothèque globale de clés peut ajouter une clé directement avec Ajouter une clé ; une clé absente du portefeuille actuel affiche Inutilisée, ou le slot qui la contient. Faites glisser une clé par la poignée vers un autre slot : déposer D sur A décale A vers B, B vers C et C vers D, et les slots vides suivent le même mouvement. Après avoir ajouté un slot dans l’onglet Étapes, glissez une clé inutilisée de la bibliothèque sur ce slot vide. L’icône de rotation sur chaque clé disparaît ; Faire tourner les clés dans l’en-tête de l’onglet Keys lance toujours la rotation guidée. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
