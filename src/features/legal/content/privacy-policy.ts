import { businessConfig } from "@/config/business.config";
import type { LegalDocument } from "@/features/legal/types";

const { name, company, contact, legal, app } = businessConfig;

export const privacyPolicy: LegalDocument = {
  title: "Política de privacidad",
  summary: `${name} no recopila datos personales. No tiene cuentas, anuncios ni compras, y el juego no se conecta a internet. Esta política explica qué datos existen y dónde quedan.`,
  lastUpdated: legal.lastUpdated,
  sections: [
    {
      id: "quienes-somos",
      title: "Quiénes somos",
      blocks: [
        {
          kind: "paragraph",
          text: `${name} es un juego desarrollado por ${company.legalName} ("nosotros"). Esta política se aplica a la aplicación ${name} para Android (identificador ${app.androidPackage}) y a este sitio web.`,
        },
      ],
    },
    {
      id: "datos-que-recopilamos",
      title: "Datos que recopilamos",
      blocks: [
        {
          kind: "paragraph",
          text: `Ninguno. ${name} no pide registrarse, no usa cuentas, no muestra anuncios, no tiene compras y no se conecta a internet. No recopilamos ni compartimos datos personales, de ubicación, de contactos ni identificadores del dispositivo. El juego no incluye herramientas de analítica ni de publicidad de terceros.`,
        },
      ],
    },
    {
      id: "datos-en-tu-dispositivo",
      title: "Datos guardados en tu dispositivo",
      blocks: [
        {
          kind: "paragraph",
          text: "El progreso de la partida, los mapas desbloqueados, las estadísticas y los ajustes (sonido, música y vibración) se guardan solo en tu teléfono. Nunca salen de él y nosotros no tenemos acceso a ellos.",
        },
        {
          kind: "paragraph",
          text: "Se borran al desinstalar el juego o al borrar sus datos desde los ajustes de Android. Como no guardamos nada en servidores, no hay datos tuyos que podamos consultar, entregar o borrar por vos.",
        },
      ],
    },
    {
      id: "permisos",
      title: "Permisos",
      blocks: [
        {
          kind: "paragraph",
          text: "El juego usa la vibración del teléfono para efectos táctiles. Podés apagarla en Ajustes dentro del juego. No pide acceso a la cámara, el micrófono, los contactos, los archivos ni la ubicación.",
        },
      ],
    },
    {
      id: "google-play",
      title: "Google Play y las pruebas",
      blocks: [
        {
          kind: "paragraph",
          text: "Descargás el juego desde Google Play, que funciona según la política de privacidad de Google. Google puede enviarnos estadísticas agregadas y anónimas (por ejemplo, cantidad de instalaciones o informes de fallos) que no nos permiten identificarte.",
        },
        {
          kind: "paragraph",
          text: "Si te sumás a una prueba cerrada, usamos el correo de tu cuenta de Google solo para agregarte a la lista de testers en Google Play Console y avisarte de nuevas versiones. Podés pedirnos que lo quitemos en cualquier momento.",
        },
      ],
    },
    {
      id: "sitio-web",
      title: "Este sitio web",
      blocks: [
        {
          kind: "paragraph",
          text: "Este sitio no usa cookies, no tiene analítica y no tiene formularios que envíen datos a un servidor. Está alojado en GitHub Pages; GitHub puede registrar datos técnicos de las visitas, como la dirección IP, por motivos de seguridad, según su propia declaración de privacidad.",
        },
        {
          kind: "paragraph",
          text: "El formulario de soporte solo prepara un correo en tu propia aplicación de correo. Si decidís enviarlo, recibimos tu dirección de correo y lo que escribas, y lo usamos únicamente para responderte. No lo compartimos con nadie y lo borramos cuando ya no hace falta.",
        },
      ],
    },
    {
      id: "menores",
      title: "Menores de edad",
      blocks: [
        {
          kind: "paragraph",
          text: `El juego no está dirigido a menores de ${legal.minimumAge} años y no recopila datos de ellos.`,
        },
      ],
    },
    {
      id: "tus-derechos",
      title: "Tus derechos",
      blocks: [
        {
          kind: "paragraph",
          text: "Podés pedirnos en cualquier momento que te digamos qué datos tuyos tenemos (por ejemplo, un correo que nos enviaste), que los corrijamos o que los borremos. Respondemos dentro de los plazos que fija la ley que te protege.",
        },
      ],
    },
    {
      id: "cambios",
      title: "Cambios en esta política",
      blocks: [
        {
          kind: "paragraph",
          text: "Si una versión futura agrega funciones en línea (por ejemplo, el modo Arena multijugador), cuentas o anuncios, actualizaremos esta política antes de publicarla y cambiaremos la fecha de arriba.",
        },
      ],
    },
    {
      id: "contacto",
      title: "Contacto",
      blocks: [
        {
          kind: "paragraph",
          text: `Por consultas sobre privacidad, escribinos a ${contact.email}.`,
        },
      ],
    },
  ],
};
