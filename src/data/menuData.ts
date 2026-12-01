import { DiningZone, MenuCategory, MenuItem, SalsaOption } from '../types/restaurant';

export const RESTAURANT_IMAGES = {
  heroFeast: '/src/assets/images/hero_mexican_feast_1796130662264.jpg',
  tacosPastor: '/src/assets/images/dish_tacos_pastor_1796130663464.jpg',
  moleEnchiladas: '/src/assets/images/dish_mole_enchiladas_1796130663761.jpg',
  aguachileVerde: '/src/assets/images/dish_aguachile_ceviche_1796130663376.jpg',
  churrosCajeta: '/src/assets/images/dish_churros_cajeta_1796130664089.jpg',
  interior: '/src/assets/images/interior_mexican_restaurant_1796130666829.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Todos',
  'Entradas',
  'Tacos',
  'Platos Fuertes',
  'Bebidas',
  'Postres',
];

export const SALSA_OPTIONS: SalsaOption[] = [
  'Salsa verde cruda',
  'Salsa roja tatemada',
  'Salsa de chile de árbol',
  'Salsa macha de cacahuate',
  'Sin salsa',
];

export const DINING_ZONES: {
  name: DiningZone;
  capacityNote: string;
  description: string;
}[] = [
  {
    name: 'Salón Principal',
    capacityNote: 'Mesas de 2 a 8 personas',
    description: 'Ambiente cálido frente a nuestro comal abierto con iluminación tenue.',
  },
  {
    name: 'Terraza Agave',
    capacityNote: 'Mesas de 2 a 10 personas',
    description: 'Patio arbolado al aire libre rodeado de agaves y macetas de barro.',
  },
  {
    name: 'Barra de Mezcal',
    capacityNote: 'Lugares de 1 a 4 personas',
    description: 'Asientos altos junto a nuestra cava de mezcales artesanales y coctelería.',
  },
];

export const TIME_SLOTS: { time: string; period: 'Comida' | 'Cena'; remainingTables: number }[] = [
  { time: '13:30', period: 'Comida', remainingTables: 5 },
  { time: '14:30', period: 'Comida', remainingTables: 3 },
  { time: '15:30', period: 'Comida', remainingTables: 4 },
  { time: '19:00', period: 'Cena', remainingTables: 6 },
  { time: '20:00', period: 'Cena', remainingTables: 2 },
  { time: '21:00', period: 'Cena', remainingTables: 3 },
  { time: '22:00', period: 'Cena', remainingTables: 5 },
];

export const PICKUP_WINDOWS = [
  'Lo antes posible (20–25 min)',
  'En 45 minutos',
  'En 1 hora',
  'Programar para hoy 20:00',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'tacos-pastor',
    name: 'Tacos al Pastor de Trompo',
    category: 'Tacos',
    description:
      'Orden de 4 tacos en tortilla de maíz azul nixtamalizado, cerdo marinado en achiote y chiles secos, piña asada al carbón, cebolla blanca y cilantro fresco.',
    price: 195,
    prepMinutes: 15,
    spiceLevel: 'Picante suave',
    glutenFree: true,
    featured: true,
    image: RESTAURANT_IMAGES.tacosPastor,
    portionNote: '4 piezas',
  },
  {
    id: 'enchiladas-mole-negro',
    name: 'Enchiladas de Mole Negro Oaxaqueño',
    category: 'Platos Fuertes',
    description:
      'Tres tortillas rellenas de pollo orgánico deshebrado bañadas en mole negro de 26 ingredientes con cacao criollo, ajonjolí tostado, crema ácida de rancho y cebolla encurtida.',
    price: 265,
    prepMinutes: 20,
    spiceLevel: 'Picante suave',
    featured: true,
    image: RESTAURANT_IMAGES.moleEnchiladas,
    portionNote: '3 piezas',
  },
  {
    id: 'aguachile-verde',
    name: 'Aguachile Verde de Camarón',
    category: 'Entradas',
    description:
      'Camarón azul curtido al momento en jugo de limón real, chile serrano, cilantro criollo, pepino persa, cebolla morada y láminas de aguacate Hass con tostadas raspadas.',
    price: 255,
    prepMinutes: 12,
    spiceLevel: 'Muy picante',
    glutenFree: true,
    featured: true,
    image: RESTAURANT_IMAGES.aguachileVerde,
    portionNote: '240 g',
  },
  {
    id: 'churros-cajeta',
    name: 'Churros Artesanales con Cajeta',
    category: 'Postres',
    description:
      'Recién hechos y espolvoreados con azúcar mascabo y canela de Ceilán, acompañados de cajeta quemada de Celaya y chocolate amargo oaxaqueño tibio.',
    price: 145,
    prepMinutes: 12,
    spiceLevel: 'Sin picante',
    vegetarian: true,
    featured: true,
    image: RESTAURANT_IMAGES.churrosCajeta,
    portionNote: '5 piezas',
  },
  {
    id: 'guacamole-molcajete',
    name: 'Guacamole en Molcajete de Piedra',
    category: 'Entradas',
    description:
      'Aguacate machacado en mesa con jitomate tatemado, chile serrano, cilantro, limón y chicharrón de queso cotija o totopos de maíz nixtamalizado.',
    price: 175,
    prepMinutes: 10,
    spiceLevel: 'Picante suave',
    vegetarian: true,
    glutenFree: true,
    portionNote: 'Para compartir',
  },
  {
    id: 'esquites-tatemados',
    name: 'Esquites Asados al Comal',
    category: 'Entradas',
    description:
      'Granos de elote criollo salteados con mantequilla de epazote, mayonesa de chile chipotle ahumado, queso fresco rallado y limón amarillo.',
    price: 135,
    prepMinutes: 10,
    spiceLevel: 'Picante suave',
    vegetarian: true,
    glutenFree: true,
    portionNote: '250 g',
  },
  {
    id: 'queso-fundido-chorizo',
    name: 'Queso Fundido con Chorizo Verde',
    category: 'Entradas',
    description:
      'Cazuela de barro con queso Oaxaca y asadero gratinados al horno de leña, coronado con chorizo verde de Toluca y tortillas de harina hechas a mano.',
    price: 185,
    prepMinutes: 15,
    spiceLevel: 'Picante suave',
    portionNote: 'Cazuela',
  },
  {
    id: 'tacos-birria',
    name: 'Tacos de Birria con Consomé',
    category: 'Tacos',
    description:
      'Tres tacos dorados en comal rellenos de res braseada durante 8 horas en chiles guajillo y ancho, queso Oaxaca fundido y taza de consomé caliente.',
    price: 235,
    prepMinutes: 18,
    spiceLevel: 'Picante medio',
    glutenFree: true,
    portionNote: '3 piezas + consomé',
  },
  {
    id: 'tacos-cochinita',
    name: 'Tacos de Cochinita Pibil',
    category: 'Tacos',
    description:
      'Cerdo horneado lentamente en hoja de plátano con recado rojo y naranja agria, servido en tortilla hecha a mano con cebollas moradas encurtidas en habanero.',
    price: 205,
    prepMinutes: 15,
    spiceLevel: 'Picante medio',
    glutenFree: true,
    portionNote: '3 piezas',
  },
  {
    id: 'tacos-hongos',
    name: 'Tacos de Hongos al Ajillo y Epazote',
    category: 'Tacos',
    description:
      'Setas y portobello salteados con chile guajillo en tiras, ajo confitado y epazote fresco sobre cama de frijol negro ayocote y aguacate.',
    price: 180,
    prepMinutes: 14,
    spiceLevel: 'Picante suave',
    vegetarian: true,
    glutenFree: true,
    portionNote: '3 piezas',
  },
  {
    id: 'arrachera-brasas',
    name: 'Arrachera a las Brasas de Mezquite',
    category: 'Platos Fuertes',
    description:
      'Corte prime de 320 g marinado en cerveza oscura y cítricos, acompañado de cebollitas cambray asadas, nopal curado, guacamole y tortillas recién salidas del comal.',
    price: 385,
    prepMinutes: 25,
    spiceLevel: 'Sin picante',
    glutenFree: true,
    portionNote: '320 g',
  },
  {
    id: 'chiles-rellenos-picadillo',
    name: 'Chile Poblano Relleno de Picadillo Tradicional',
    category: 'Platos Fuertes',
    description:
      'Chile poblano capeado ligeramente o al natural, relleno de res y cerdo con pasas, almendras y durazno criollo sobre caldillo de jitomate rostizado.',
    price: 250,
    prepMinutes: 22,
    spiceLevel: 'Sin picante',
    portionNote: '1 pieza grande',
  },
  {
    id: 'agua-horchata-coco',
    name: 'Agua Fresca de Horchata y Canela',
    category: 'Bebidas',
    description:
      'Elaborada diariamente con arroz remojado, leche evaporada artesanal, vainilla de Papantla y canela tostada.',
    price: 75,
    prepMinutes: 5,
    spiceLevel: 'Sin picante',
    vegetarian: true,
    glutenFree: true,
    portionNote: '450 ml',
  },
  {
    id: 'agua-jamaica-guayaba',
    name: 'Agua de Jamaica con Guayaba Rosa',
    category: 'Bebidas',
    description:
      'Infusión fría de flor de jamaica mexicana con pulpa natural de guayaba fresca y un toque de romero.',
    price: 75,
    prepMinutes: 5,
    spiceLevel: 'Sin picante',
    vegetarian: true,
    glutenFree: true,
    portionNote: '450 ml',
  },
  {
    id: 'margarita-tamarindo',
    name: 'Margarita de Tamarindo y Chile Tajín (Sin Alcohol o Con Tequila)',
    category: 'Bebidas',
    description:
      'Pulpa natural de tamarindo, jugo de limón verde y agave azul, escarchada con sal de gusano y chile seco. Para llevar en envase sellado sin alcohol.',
    price: 165,
    prepMinutes: 6,
    spiceLevel: 'Picante suave',
    vegetarian: true,
    glutenFree: true,
    portionNote: '350 ml',
  },
  {
    id: 'flan-elote-rompope',
    name: 'Flan de Elote Tierno y Caramelo de Piloncillo',
    category: 'Postres',
    description:
      'Textura sedosa de maíz dulce horneado a baño María con caramelo líquido de piloncillo especiado y nuez pecana tostada.',
    price: 135,
    prepMinutes: 10,
    spiceLevel: 'Sin picante',
    vegetarian: true,
    glutenFree: true,
    portionNote: 'Porción individual',
  },
];

export function formatMXN(amount: number): string {
  return `$${amount.toLocaleString('es-MX')} MXN`;
}
