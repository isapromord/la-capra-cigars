export const IMAGES = {
  logoOficial: '/logo-oficial.webp',
  maduro: '/images/vitolas/maduro.webp',
  habano: '/images/vitolas/habano.webp',
  connecticut: '/images/vitolas/connecticut.webp'
};

export const LOUNGE = {
  direccion: 'Av. República de Colombia 23, Santo Domingo',
  horario: 'Martes a domingo, 4:00 PM a 1:00 AM',
  mapa: 'https://maps.google.com/?q=18.506416,-69.984891',
  mapaEmbed: 'https://maps.google.com/maps?q=18.506416,-69.984891&hl=es&z=17&output=embed'
};

export interface VitolaItem {
  id: string;
  name: string;
  medida: string;
  fortalezaTicks: number;
  fortalezaLabel: string;
  capa: string;
  sabor: string;
  image: string;
  alt: string;
}

export const VITOLAS_LIST: VitolaItem[] = [
  {
    id: 'toro-maduro-barrica',
    name: 'Toro Maduro Barrica',
    medida: 'Cepo 58 x 5.5"',
    fortalezaTicks: 4,
    fortalezaLabel: 'Media a fuerte',
    capa: 'San Andrés Maduro',
    sabor: 'Cacao, roble y café espresso.',
    image: IMAGES.maduro,
    alt: 'Cigarros La Capra Maduro con anilla dorada'
  },
  {
    id: 'habano-seleccion-cava',
    name: 'Habano Selección Cava',
    medida: 'Cepo 52 x 6.0"',
    fortalezaTicks: 3,
    fortalezaLabel: 'Media',
    capa: 'Habano Ecuador Claro',
    sabor: 'Cedro, almendra tostada y pimienta blanca.',
    image: IMAGES.habano,
    alt: 'Cigarros La Capra Habano en cofre de madera con cintas rojas'
  },
  {
    id: 'connecticut-reserva-seda',
    name: 'Connecticut Reserva Seda',
    medida: 'Cepo 52 x 6.0"',
    fortalezaTicks: 2,
    fortalezaLabel: 'Suave a media',
    capa: 'Connecticut Shade US',
    sabor: 'Crema, vainilla y cedro.',
    image: IMAGES.connecticut,
    alt: 'Cigarros La Capra Connecticut con cinta verde sobre su caja negra'
  }
];
