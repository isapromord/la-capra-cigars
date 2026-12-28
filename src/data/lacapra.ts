export const IMAGES = {
  logoOficial: '/logo-oficial.webp',
  connecticut: '/images/vitolas/connecticut.webp',
  habana: '/images/vitolas/habana.webp',
  torpedoHabana: '/images/vitolas/torpedo-habana.webp',
  maduro: '/images/vitolas/maduro.webp',
  pensilvania: '/images/vitolas/pensilvania.webp',
  edicionEspecial: '/images/vitolas/edicion-especial.webp',
  fruitPunch: '/images/vitolas/fruit-punch.webp',
  oneMillion: '/images/one-million-5th.webp'
};

export type DenominacionNombre = 'Short' | 'Robusto' | 'Toro' | 'Toro Magnum' | 'Torpedo';

export const DENOMINACIONES_FILTRO: DenominacionNombre[] = [
  'Robusto',
  'Toro',
  'Toro Magnum',
  'Torpedo',
  'Short'
];

export interface VitolaDenominacion {
  nombre: DenominacionNombre;
  pulgadas: string;
  cepo: number;
  etiqueta: string;
}

export interface VitolaItem {
  id: string;
  name: string;
  denominaciones: VitolaDenominacion[];
  fortalezaTicks: number;
  fortalezaLabel: string;
  recomendado: string;
  capa: string;
  capote: string;
  tripa: string;
  maridaje: string;
  tiempoFumada?: string;
  sabor: string;
  image: string;
  alt: string;
}

export const VITOLAS_LIST: VitolaItem[] = [
  {
    id: 'connecticut',
    name: 'Connecticut',
    denominaciones: [
      { nombre: 'Short', pulgadas: '4"', cepo: 60, etiqueta: 'Short · 4" × cepo 60' },
      { nombre: 'Robusto', pulgadas: '5"', cepo: 52, etiqueta: 'Robusto · 5" × cepo 52' },
      { nombre: 'Toro', pulgadas: '6"', cepo: 52, etiqueta: 'Toro · 6" × cepo 52' },
      { nombre: 'Toro Magnum', pulgadas: '6"', cepo: 60, etiqueta: 'Toro Magnum · 6" × cepo 60' }
    ],
    fortalezaTicks: 1,
    fortalezaLabel: 'Baja',
    recomendado: 'Quienes se inician o gustan de cigarros suaves',
    capa: 'Connecticut',
    capote: 'Habana',
    tripa: 'Olor Dominicano, Habana seco y Criollo 98 ligero',
    maridaje: 'Vino tinto o seco',
    sabor:
      'Combina el clásico sabor saladito del Olor Dominicano y un toque dulce, con aromas suaves a madera, especialmente cedro.',
    image: IMAGES.connecticut,
    alt: 'Línea Connecticut de La Capra en Short, Robusto, Toro y Toro Magnum'
  },
  {
    id: 'habana',
    name: 'Habana',
    denominaciones: [
      { nombre: 'Robusto', pulgadas: '5"', cepo: 52, etiqueta: 'Robusto · 5" × cepo 52' },
      { nombre: 'Toro', pulgadas: '6"', cepo: 52, etiqueta: 'Toro · 6" × cepo 52' },
      { nombre: 'Torpedo', pulgadas: '6"', cepo: 52, etiqueta: 'Torpedo · 6" × cepo 52' }
    ],
    fortalezaTicks: 3,
    fortalezaLabel: 'Media',
    recomendado: 'Quienes comienzan a fumar y buscan una fortaleza un poco más alta',
    capa: 'Habana',
    capote: 'San Vicente',
    tripa: 'San Vicente, Corojo viso y San Andrés',
    maridaje: 'Café y múltiples bebidas',
    sabor: 'Sobresalen las maderas y los frutos secos, con un aroma suave y agradable.',
    image: IMAGES.habana,
    alt: 'Línea Habana de La Capra en Robusto, Toro y Torpedo'
  },
  {
    id: 'torpedo-habana',
    name: 'Torpedo Habana',
    denominaciones: [
      { nombre: 'Torpedo', pulgadas: '6"', cepo: 52, etiqueta: 'Torpedo · 6" × cepo 52' }
    ],
    fortalezaTicks: 3,
    fortalezaLabel: 'Media',
    tiempoFumada: '120 min',
    recomendado: 'Fumadores que se inician o buscan experimentar',
    capa: 'Habana',
    capote: 'Habana',
    tripa: 'Criollo 98, San Vicente y Corojo',
    maridaje: 'Café y/o Ron',
    sabor: 'Aroma achocolatado y dulce con notas a café; su humo abundante concede cremosidad.',
    image: IMAGES.torpedoHabana,
    alt: 'Cigarro Torpedo Habana de La Capra, 6 pulgadas cepo 52'
  },
  {
    id: 'maduro',
    name: 'Maduro',
    denominaciones: [
      { nombre: 'Toro', pulgadas: '6"', cepo: 52, etiqueta: 'Toro · 6" × cepo 52' },
      { nombre: 'Toro Magnum', pulgadas: '6"', cepo: 60, etiqueta: 'Toro Magnum · 6" × cepo 60' }
    ],
    fortalezaTicks: 5,
    fortalezaLabel: 'Alta',
    recomendado: 'Fumadores experimentados',
    capa: 'Negro San Andrés México',
    capote: 'Pensilvania',
    tripa: 'Piloto Cubano ligero, Criollo 98 seco y Pensilvania',
    maridaje: 'Ron o Coñac',
    sabor:
      'Fortaleza que aumenta conforme la fumada avanza, con sabores a café y un aroma intenso a almendra.',
    image: IMAGES.maduro,
    alt: 'Línea Maduro de La Capra en Toro y Toro Magnum'
  },
  {
    id: 'pensilvania',
    name: 'Pensilvania',
    denominaciones: [
      { nombre: 'Robusto', pulgadas: '5"', cepo: 52, etiqueta: 'Robusto · 5" × cepo 52' },
      { nombre: 'Toro', pulgadas: '6"', cepo: 54, etiqueta: 'Toro · 6" × cepo 54' }
    ],
    fortalezaTicks: 5,
    fortalezaLabel: 'Alta',
    recomendado: 'Fumadores experimentados',
    capa: 'Pensilvania',
    capote: 'Corojo',
    tripa: 'Habano 2000, San Vicente seco y Pensilvania',
    maridaje: 'Whisky en las rocas',
    sabor:
      'Olor intenso a frutos secos dulzones con sabores a café que recuerdan el café recién salido de la greca.',
    image: IMAGES.pensilvania,
    alt: 'Línea Pensilvania de La Capra en Robusto y Toro'
  },
  {
    id: 'edicion-especial',
    name: 'Edición Especial',
    denominaciones: [
      { nombre: 'Toro', pulgadas: '6"', cepo: 56, etiqueta: 'Toro · 6" × cepo 56' }
    ],
    fortalezaTicks: 3,
    fortalezaLabel: 'Media',
    tiempoFumada: '120 min',
    recomendado: 'Tanto para quienes se inician como para fumadores experimentados',
    capa: 'Negro San Andrés México',
    capote: 'San Vicente',
    tripa: 'Corojo, Habano y Nicaragua',
    maridaje: 'Café, Brandy o vino tinto',
    sabor:
      'Sabores a granos de café tostado y chocolate amargo, con aromas que evolucionan de frutos secos y almendras hasta maderas.',
    image: IMAGES.edicionEspecial,
    alt: 'Cigarro Edición Especial de La Capra, Toro 6 pulgadas cepo 56'
  },
  {
    id: 'fruit-punch',
    name: 'Fruit Punch',
    denominaciones: [
      { nombre: 'Robusto', pulgadas: '5"', cepo: 50, etiqueta: 'Robusto · 5" × cepo 50' }
    ],
    fortalezaTicks: 1,
    fortalezaLabel: 'Suave',
    recomendado: 'Aficionadas y aficionados que gustan de sabores dulces',
    capa: 'Candela Brasil',
    capote: 'Habano',
    tripa: 'Criollo 98 y Habano',
    maridaje: 'Coñac o Whisky',
    sabor:
      'Hojas curadas con Coñac y perilla endulzada; la capa Candela evoca el aroma de hojas de tabaco recién cortadas.',
    image: IMAGES.fruitPunch,
    alt: 'Cigarro Fruit Punch de La Capra, Robusto 5 pulgadas cepo 50'
  }
];

export const ONE_MILLION_LAUNCH = {
  kicker: 'PRÓXIMO LANZAMIENTO · DICIEMBRE 2027',
  name: 'One Million — 5th Anniversary Edition',
  subtitulo: 'Edición Conmemorativa 5to Aniversario · Teófilo Jiménez',
  fecha: 'Diciembre 2027',
  descripcion:
    'Una edición especial de colección creada para celebrar el quinto aniversario de La Capra Oficial. Su lanzamiento oficial está programado para diciembre de 2027.',
  image: IMAGES.oneMillion,
  alt: 'Cigarro La Capra One Million 5th Anniversary Edition, anilla Teófilo Jiménez 5th Anniversary'
};
