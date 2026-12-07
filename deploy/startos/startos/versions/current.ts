import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.75:0',
  releaseNotes: {
    en_US:
      'Updated Scriptwerk to 0.1.75. QR videos play more slowly so weaker cameras can read them, and an enlarged QR fills most of the screen; click outside it or press Esc to close it.',
    de_DE:
      'Scriptwerk auf 0.1.75 aktualisiert. QR-Videos laufen langsamer, damit schwächere Kameras sie lesen können, und ein vergrößerter QR füllt fast den ganzen Bildschirm; Klick daneben oder Esc schließt ihn.',
    es_ES:
      'Scriptwerk actualizado a 0.1.75. Los QR en vídeo avanzan más despacio para que las cámaras débiles los lean, y un QR ampliado ocupa casi toda la pantalla; pulsa fuera o Esc para cerrarlo.',
    pl_PL:
      'Zaktualizowano Scriptwerk do 0.1.75. QR wideo odtwarzają się wolniej, żeby słabsze kamery je odczytały, a powiększony QR zajmuje prawie cały ekran; kliknij obok albo naciśnij Esc, by zamknąć.',
    fr_FR:
      'Scriptwerk mis à jour en 0.1.75. Les QR vidéo avancent plus lentement pour que les caméras faibles les lisent, et un QR agrandi occupe presque tout l’écran ; cliquez à côté ou appuyez sur Échap pour le fermer.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
