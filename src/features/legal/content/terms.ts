import { businessConfig } from "@/config/business.config";
import type { LegalDocument } from "@/features/legal/types";

const { name, company, contact, legal } = businessConfig;

export const termsOfService: LegalDocument = {
  title: "Términos y condiciones",
  summary: `Estas son las reglas para usar ${name} y este sitio. Las escribimos en lenguaje simple: si algo no se entiende, preguntanos.`,
  lastUpdated: legal.lastUpdated,
  sections: [
    {
      id: "aceptacion",
      title: "Aceptación",
      blocks: [
        {
          kind: "paragraph",
          text: `Al instalar o jugar ${name}, o al usar este sitio, aceptás estos términos. ${name} es un juego de ${company.legalName} ("nosotros"). Si no estás de acuerdo, no uses el juego.`,
        },
      ],
    },
    {
      id: "licencia",
      title: "Licencia de uso",
      blocks: [
        {
          kind: "paragraph",
          text: `Te damos una licencia personal, gratuita, no exclusiva e intransferible para instalar y jugar ${name} en tus dispositivos, con fines de entretenimiento y no comerciales.`,
        },
        { kind: "paragraph", text: "No está permitido:" },
        {
          kind: "list",
          items: [
            "Vender, alquilar o redistribuir el juego o partes de él.",
            "Descompilar, modificar o hacer ingeniería inversa del juego, salvo en lo que la ley lo permita expresamente.",
            "Usar trampas, programas automáticos o versiones modificadas, sobre todo cuando lleguen los modos en línea.",
            "Usar el juego para cualquier actividad ilegal.",
          ],
        },
      ],
    },
    {
      id: "tragamonedas-simulada",
      title: "Tragamonedas simulada, sin dinero real",
      blocks: [
        {
          kind: "paragraph",
          text: `${name} usa una tragamonedas como mecánica de juego para invocar unidades. No es un juego de apuestas: no se apuesta dinero real, el oro del juego no se puede comprar y no se puede canjear por dinero, premios ni nada fuera de la partida.`,
        },
      ],
    },
    {
      id: "version-de-prueba",
      title: "Versiones de prueba",
      blocks: [
        {
          kind: "paragraph",
          text: "Mientras el juego esté en prueba cerrada o abierta puede tener errores, cambiar mucho entre versiones o reiniciar el progreso guardado. Tus comentarios nos ayudan a mejorarlo: si nos mandás ideas o reportes, podemos usarlos para mejorar el juego sin obligación de pago.",
        },
        {
          kind: "paragraph",
          text: "Te pedimos que no publiques capturas o videos de funciones que te pidamos mantener en reserva durante una prueba.",
        },
      ],
    },
    {
      id: "propiedad-intelectual",
      title: "Propiedad intelectual",
      blocks: [
        {
          kind: "paragraph",
          text: `El nombre ${name}, los personajes, el arte, la música, los textos y el código son de ${company.legalName} o se usan con licencia. Las fuentes tipográficas usan la licencia SIL Open Font License.`,
        },
        {
          kind: "paragraph",
          text: "Podés compartir capturas y videos de tus partidas, incluso en canales con monetización, siempre que no des a entender que son contenido oficial.",
        },
      ],
    },
    {
      id: "privacidad",
      title: "Privacidad",
      blocks: [
        {
          kind: "paragraph",
          text: "El juego no recopila datos personales. Los detalles están en nuestra Política de privacidad, que forma parte de estos términos.",
        },
      ],
    },
    {
      id: "garantias",
      title: "Garantías y responsabilidad",
      blocks: [
        {
          kind: "paragraph",
          text: `${name} se ofrece gratis y "tal como está". Hacemos lo posible para que funcione bien, pero no garantizamos que no tenga errores ni que funcione en todos los dispositivos.`,
        },
        {
          kind: "paragraph",
          text: "En la medida que lo permita la ley, no somos responsables por pérdidas de progreso, daños indirectos o problemas causados por el uso del juego. Nada de esto limita los derechos que te da la ley de protección al consumidor de tu país.",
        },
      ],
    },
    {
      id: "cambios",
      title: "Cambios y fin del servicio",
      blocks: [
        {
          kind: "paragraph",
          text: "Podemos actualizar el juego, cambiar sus funciones o dejar de ofrecerlo. Si cambiamos estos términos de forma importante, actualizamos la fecha de arriba y lo avisamos en este sitio. Seguir jugando después de un cambio significa que lo aceptás.",
        },
      ],
    },
    {
      id: "contacto",
      title: "Contacto",
      blocks: [
        {
          kind: "paragraph",
          text: `Para cualquier consulta sobre estos términos, escribinos a ${contact.email}.`,
        },
      ],
    },
  ],
};
