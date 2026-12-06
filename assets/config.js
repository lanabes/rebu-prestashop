// Ajustes de la web que cambian sin tocar el código.
//
// waitlistUrl: enlace al formulario de la lista de espera, uno por idioma.
// - Mientras los dos estén vacíos, la sección «Avísame si sale» no se muestra en
//   ninguna página: un botón que no apunta a nada no se publica.
// - Si solo se rellena uno, las páginas de los dos idiomas usan ese.
// - Solo valen enlaces que empiecen por https://
// 06/12/2026: proyecto cerrado; enlaces vaciados para quitar la lista de espera de toda la web.
window.REBU_CONFIG = {
  waitlistUrl: {
    es: '',
    fr: '',
  },
};
