// Screens shown on the hero's 3D laptop and phone. Images are shown whole
// (object-fit: contain over a blurred copy), so any aspect ratio works.
// A project without `mobile` sends the phone off stage while it is shown.
import type { Text } from '../i18n/lang';

interface ShowcaseScreen {
  id: string;
  name: string;
  tag: Text;
  url: Text;
  desktop: string;
  mobile?: string;
}

export const showcaseScreens: ShowcaseScreen[] = [
  {
    id: 'hatomaster',
    name: 'HatoMaster',
    tag: { es: 'SaaS ganadero · Lanzamiento enero 2027', en: 'Livestock SaaS · Launching January 2027' },
    url: 'app.hatomaster.online',
    desktop: '/assets/projects/hatomaster/leche-semana.webp',
    mobile: '/assets/projects/hatomaster/movil-animal.webp',
  },
  {
    id: 'karinov',
    name: 'Karinov',
    tag: { es: 'Citas para barberías, uñas y spas · En desarrollo', en: 'Booking for barbershops, nails & spas · In development' },
    url: { es: 'App web y móvil', en: 'Web and mobile app' },
    desktop: '/assets/projects/karinov/web-landing.webp',
    mobile: '/assets/projects/karinov/movil-inicio.webp',
  },
  {
    id: 'sabores',
    name: 'Sabores del Cielo',
    tag: { es: 'Negocio activo · Pedidos y entregas en su propio servidor', en: 'Live business · Orders and delivery on its own server' },
    url: 'saboresdelcielo.org',
    desktop: '/assets/projects/sabores/web-catalogo.webp',
    mobile: '/assets/projects/sabores/movil-catalogo.webp',
  },
  {
    id: 'negocio',
    name: 'Negocio+',
    tag: { es: 'Escritorio · Gestión para PYMES', en: 'Desktop · Small business management' },
    url: { es: 'Aplicación de escritorio', en: 'Desktop application' },
    desktop: '/assets/projects/negocio+/graph.webp',
  },
  {
    id: 'sign-bridge',
    name: 'SignBridge',
    tag: { es: 'IA que funciona · Visión por computadora', en: 'AI that works · Computer vision' },
    url: { es: 'Demo en vivo · IA + visión por computadora', en: 'Live demo · AI + computer vision' },
    desktop: '/assets/projects/sign_bridge/demo-presentation.webp',
  },
  {
    id: 'la-cosecha',
    name: 'La Cosecha',
    tag: { es: 'Sitio web profesional con panel administrativo', en: 'Professional website with admin panel' },
    url: 'comunidadlacosecha.com',
    desktop: '/assets/projects/la_cosecha/desktop.webp',
    mobile: '/assets/projects/la_cosecha/mobile.webp',
  },
];
