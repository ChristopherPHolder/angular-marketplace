import type { Goods } from './goods';
import type { Language } from './languages';

/** Several of them, by the English word for one, in English, German and Spanish. */
const PLURALS: Readonly<
  Record<string, readonly [en: string, de: string, es: string]>
> = {
  'Spare part': ['spare parts', 'Ersatzteile', 'recambios'],
  Camper: ['campers', 'Wohnmobile', 'autocaravanas'],
  Truck: ['trucks', 'Lkw', 'camiones'],
  Tractor: ['tractors', 'Traktoren', 'tractores'],
  Implement: ['implements', 'Anbaugeräte', 'aperos'],
  Motorbike: ['motorbikes', 'Motorräder', 'motos'],
  Bike: ['bikes', 'Fahrräder', 'bicicletas'],
  Car: ['cars', 'Autos', 'coches'],
  Boat: ['boats', 'Boote', 'barcos'],
  Aircraft: ['light aircraft', 'Flugzeuge', 'avionetas'],
  Garage: ['garages', 'Garagen', 'garajes'],
  Cabin: ['cabins', 'Ferienhäuser', 'casas rurales'],
  Office: ['offices', 'Büros', 'oficinas'],
  Room: ['rooms', 'Zimmer', 'habitaciones'],
  Flat: ['flats', 'Wohnungen', 'pisos'],
  'Cement mixer': ['cement mixers', 'Betonmischer', 'hormigoneras'],
  Apartment: ['apartments', 'Wohnungen', 'pisos'],
  House: ['houses', 'Häuser', 'casas'],
  Plot: ['plots of land', 'Grundstücke', 'terrenos'],
  'The business of': ['businesses', 'Betriebe', 'negocios'],
  Sneaker: ['sneakers', 'Sneaker', 'zapatillas'],
  Watch: ['watches', 'Armbanduhren', 'relojes'],
  Ring: ['rings', 'Ringe', 'anillos'],
  Bag: ['bags', 'Taschen', 'bolsos'],
  Shirt: ['shirts', 'Hemden', 'camisas'],
  Cream: ['creams', 'Cremes', 'cremas'],
  Phone: ['phones', 'Handys', 'móviles'],
  'Mobile plan from': ['mobile plans', 'Handytarife', 'tarifas móviles'],
  Camera: ['cameras', 'Kameras', 'cámaras'],
  Speaker: ['speakers', 'Lautsprecher', 'altavoces'],
  App: ['apps', 'Apps', 'aplicaciones'],
  Laptop: ['laptops', 'Laptops', 'portátiles'],
  Game: ['games', 'Spiele', 'juegos'],
  Record: ['records', 'Schallplatten', 'vinilos'],
  'Course with': ['courses', 'Kurse', 'cursos'],
  Book: ['books', 'Bücher', 'libros'],
  Oven: ['ovens', 'Backöfen', 'hornos'],
  Lamp: ['lamps', 'Lampen', 'lámparas'],
  Chair: ['chairs', 'Stühle', 'sillas'],
  Plant: ['plants', 'Pflanzen', 'plantas'],
  'Box of tiles': ['tiles', 'Fliesen', 'azulejos'],
  Drill: ['drills', 'Bohrmaschinen', 'taladros'],
  Wine: ['wines', 'Weine', 'vinos'],
  'Dinner by': ['home-cooked dinners', 'Abendessen', 'cenas caseras'],
  Vitamins: ['vitamins', 'Vitamine', 'vitaminas'],
  Cheese: ['cheeses', 'Käsesorten', 'quesos'],
  Horse: ['horses', 'Pferde', 'caballos'],
  Pet: ['pets', 'Haustiere', 'mascotas'],
  Guitar: ['guitars', 'Gitarren', 'guitarras'],
  Painting: ['paintings', 'Gemälde', 'cuadros'],
  Coin: ['coins', 'Münzen', 'monedas'],
  'Ticket for': ['tickets', 'Tickets', 'entradas'],
  'Tour with': ['tours', 'Reisen', 'viajes'],
  'Job with': ['jobs', 'Stellen', 'empleos'],
  'Wedding with': ['weddings', 'Hochzeiten', 'bodas'],
  'Training with': ['trainers', 'Trainings', 'entrenamientos'],
  'Help from': ['professionals', 'Profis', 'profesionales'],
  Machine: ['machines', 'Maschinen', 'máquinas'],
  Toy: ['toys', 'Spielsachen', 'juguetes'],
};
const PLACE = { en: 0, de: 1, es: 2 } as const;

/** "chairs", as in the middle of a sentence. What a market calls them when we don't know the word. */
export function severalOf(
  { noun }: Goods,
  label: string,
  language: Language,
): string {
  const several = noun && PLURALS[noun.en]?.[PLACE[language]];
  return several ?? (language === 'de' ? label : label.toLowerCase());
}
