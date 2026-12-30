import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.9:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.2.9. The UTXO picker on the Tx tab now shows BIP-329 address and coin labels, and a short hint says every selected coin is spent and the rest goes to the change address. The change amount sits next to the change address. Report vulnerabilities to the OpenPGP key in SECURITY.md.',
    de_DE:
      'Scriptwerk auf 0.2.9 aktualisiert. Die UTXO-Auswahl im Tab Tx zeigt jetzt BIP-329-Adress- und Coin-Labels, und ein kurzer Hinweis sagt, dass jeder gewählte Coin ausgegeben wird und der Rest an die Wechseladresse geht. Der Wechselbetrag steht neben der Wechseladresse. Schwachstellen an den OpenPGP-Schlüssel in SECURITY.md melden.',
    es_ES:
      'Scriptwerk actualizado a 0.2.9. El selector de UTXO de la pestaña Tx muestra ahora las etiquetas BIP-329 de dirección y de moneda, y una nota breve dice que se gasta cada moneda elegida y que el resto va a la dirección de cambio. El importe de cambio aparece junto a esa dirección. Reporta vulnerabilidades a la clave OpenPGP en SECURITY.md.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.2.9. Wybór UTXO na karcie Tx pokazuje teraz etykiety BIP-329 adresu i monety, a krótka wskazówka mówi, że wydawana jest każda wybrana moneta, a reszta idzie na adres reszty. Kwota reszty stoi obok adresu reszty. Zgłaszaj podatności do klucza OpenPGP w SECURITY.md.',
    fr_FR:
      'Scriptwerk mis à jour en 0.2.9. Le sélecteur d’UTXO de l’onglet Tx affiche désormais les libellés BIP-329 d’adresse et de pièce, et une courte indication dit que chaque pièce choisie est dépensée et que le reste va à l’adresse de change. Le montant de change figure à côté de cette adresse. Signalez les vulnérabilités à la clé OpenPGP dans SECURITY.md.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
