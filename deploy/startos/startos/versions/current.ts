import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.8:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.2.8. When a wallet is locked, the lock notice now sits inside the scrolling content of the Stages and Keys tabs, so it scrolls away with the rest of the page instead of permanently taking vertical space. Text, styling, and unlocking via the header lock stay the same. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.2.8 aktualisiert. Ist eine Wallet gesperrt, steht der Sperrhinweis jetzt im scrollbaren Inhalt der Tabs Stufen und Keys und scrollt mit dem übrigen Inhalt weg, statt dauerhaft Höhe zu belegen. Text, Darstellung und Entsperren über das Schloss in der Kopfzeile bleiben gleich. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.2.8. Si un monedero está bloqueado, el aviso de bloqueo queda ahora dentro del contenido desplazable de las pestañas Etapas y Claves, y se desplaza con el resto de la página en lugar de ocupar altura de forma permanente. El texto, el estilo y el desbloqueo con el candado de la cabecera no cambian. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.2.8. Gdy portfel jest zablokowany, komunikat o blokadzie znajduje się teraz w przewijanej treści kart Etapy i Klucze i przewija się razem z resztą strony, zamiast na stałe zajmować wysokość. Tekst, wygląd i odblokowanie kłódką w nagłówku pozostają bez zmian. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.2.8. Lorsqu’un portefeuille est verrouillé, l’avis de verrouillage se trouve désormais dans le contenu défilant des onglets Étapes et Clés et défile avec le reste de la page au lieu d’occuper en permanence de la hauteur. Le texte, le style et le déverrouillage par le cadenas de l’en-tête restent inchangés. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
