import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.75:0',
  releaseNotes: {
    en_US:
      'QR video frames are slower so weak cameras can read them. The enlarged QR uses most of the screen. The close button on the enlarged QR is gone — click outside to dismiss.',
    de_DE:
      'QR-Video-Frames sind langsamer, damit schwache Kameras mitkommen. Der vergrößerte QR nutzt fast den ganzen Bildschirm. Der Schließen-Button am vergrößerten QR ist weg — Klick neben das Fenster schließt.',
    es_ES:
      'Los fotogramas del QR en vídeo son más lentos para que las cámaras débiles los lean. El QR ampliado ocupa casi toda la pantalla. El botón de cerrar del QR ampliado desaparece — pulsa fuera para cerrar.',
    pl_PL:
      'Klatki QR wideo są wolniejsze, żeby słabe kamery nadążyły. Powiększony QR zajmuje prawie cały ekran. Przycisk zamknięcia przy powiększonym QR zniknął — kliknij obok, by zamknąć.',
    fr_FR:
      'Les images du QR vidéo sont plus lentes pour que les caméras faibles suivent. Le QR agrandi occupe presque tout l’écran. Le bouton fermer du QR agrandi a disparu — cliquez à côté pour fermer.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
