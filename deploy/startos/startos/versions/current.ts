import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.9:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.2.9. The UTXO picker on the Tx tab now shows BIP-329 address and coin labels, and a short hint explains that every selected coin is spent, leftover goes as one change output, and a short selection cannot be built. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.2.9 aktualisiert. Die UTXO-Auswahl im Tab Tx zeigt jetzt BIP-329-Adress- und Coin-Labels, und ein kurzer Hinweis erklärt, dass jeder gewählte Coin ausgegeben wird, der Rest als ein Wechsel-Ausgang geht und eine zu knappe Auswahl sich nicht bauen lässt. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.2.9. El selector de UTXO de la pestaña Tx muestra ahora las etiquetas BIP-329 de dirección y de moneda, y una nota breve explica que se gasta cada moneda elegida, que el resto sale como un único output de cambio y que una selección insuficiente no se puede construir. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.2.9. Wybór UTXO na karcie Tx pokazuje teraz etykiety BIP-329 adresu i monety, a krótka wskazówka wyjaśnia, że wydawana jest każda wybrana moneta, reszta idzie jako jedno wyjście reszty, a zbyt małego wyboru nie da się zbudować. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.2.9. Le sélecteur d’UTXO de l’onglet Tx affiche désormais les libellés BIP-329 d’adresse et de pièce, et une courte indication explique que chaque pièce choisie est dépensée, que le reste part en une seule sortie de change, et qu’une sélection trop courte ne peut pas être construite. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
