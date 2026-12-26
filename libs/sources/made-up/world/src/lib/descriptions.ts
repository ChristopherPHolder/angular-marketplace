import type { Chance } from './chance';
import type { Goods, Motif } from './goods';
import type { InEveryLanguage, Language } from './languages';

type About = Goods['nature'] | 'course' | 'food' | 'evening';

interface Sentences {
  readonly openings: Readonly<Record<About, readonly string[]>>;
  readonly where: (city: string) => string;
  /** The same for people who come to you. */
  readonly around: (city: string) => string;
  /** Fits everything. */
  readonly ending: string;
  /** Only for what can be looked at before it is bought. */
  readonly lookings: readonly string[];
}

const SENTENCES: InEveryLanguage<Sentences> = {
  en: {
    openings: {
      thing: [
        'Bought new and looked after ever since.',
        'Moving to a smaller place, so this has to go.',
        'Checked and cleaned last week.',
        'One of the last ones of its kind.',
      ],
      place: [
        'Quiet, bright and five minutes from the station.',
        'Newly painted, with a view over the rooftops.',
        'In a quiet street with friendly neighbours.',
      ],
      course: [
        'Small groups and plenty of time for questions.',
        'More than ten years of practice, and still curious.',
        'Tell us what you need and we find a date.',
      ],
      service: [
        'We come to you, look at it and tell you what it costs.',
        'One person from the first call to the last screw.',
        'We clean up behind us, and the price stays what we said.',
      ],
      food: [
        'Made in small batches, and it tastes like it.',
        'Straight from the people who make it.',
        'Our customers order it again and again.',
      ],
      evening: [
        'One long evening, with a break in the middle.',
        'They have not played here for years.',
        'Doors open early, so come and find a good spot.',
      ],
    },
    where: (city) => `You find it in ${city}.`,
    around: (city) => `Based in ${city} and at work all around it.`,
    ending: 'Questions are welcome, we usually answer the same day.',
    lookings: [
      'Have a look at the pictures, they show everything.',
      'Come and see it before you decide.',
    ],
  },
  de: {
    openings: {
      thing: [
        'Neu gekauft und seitdem gut gepflegt.',
        'Wir ziehen um und haben keinen Platz mehr dafür.',
        'Letzte Woche geprüft und gereinigt.',
        'Eines der letzten Stücke dieser Art.',
      ],
      place: [
        'Ruhig, hell und fünf Minuten vom Bahnhof entfernt.',
        'Frisch gestrichen, mit Blick über die Dächer.',
        'In einer ruhigen Straße mit netter Nachbarschaft.',
      ],
      course: [
        'Kleine Gruppen und viel Zeit für Fragen.',
        'Über zehn Jahre Erfahrung und immer noch neugierig.',
        'Sagen Sie uns, was Sie brauchen, und wir finden einen Termin.',
      ],
      service: [
        'Wir kommen vorbei, sehen es uns an und nennen einen Preis.',
        'Ein Mensch vom ersten Anruf bis zur letzten Schraube.',
        'Wir räumen hinter uns auf, und der Preis bleibt, wie er war.',
      ],
      food: [
        'In kleinen Mengen gemacht, und das schmeckt man.',
        'Direkt von denen, die es herstellen.',
        'Wird immer wieder nachbestellt.',
      ],
      evening: [
        'Ein langer Abend mit einer Pause in der Mitte.',
        'Der erste Auftritt hier seit Jahren.',
        'Früher Einlass, damit alle einen guten Platz finden.',
      ],
    },
    where: (city) => `Zu finden in ${city}.`,
    around: (city) =>
      `Zu Hause in ${city} und in der ganzen Umgebung unterwegs.`,
    ending: 'Fragen Sie gern, wir antworten meist am selben Tag.',
    lookings: [
      'Auf den Bildern ist alles zu sehen.',
      'Kommen Sie vorbei, bevor Sie sich entscheiden.',
    ],
  },
  es: {
    openings: {
      thing: [
        'Se compró nuevo y siempre se ha cuidado.',
        'Nos mudamos y ya no tenemos sitio.',
        'Revisado y limpio desde la semana pasada.',
        'De los últimos que quedan de su clase.',
      ],
      place: [
        'Tranquilo, luminoso y a cinco minutos de la estación.',
        'Recién pintado y con vistas a los tejados.',
        'En una calle tranquila con buenos vecinos.',
      ],
      course: [
        'Grupos pequeños y tiempo de sobra para preguntas.',
        'Más de diez años de experiencia y la misma curiosidad.',
        'Dinos qué necesitas y buscamos una fecha.',
      ],
      service: [
        'Vamos, lo miramos y te decimos cuánto cuesta.',
        'La misma persona desde la primera llamada hasta el último tornillo.',
        'Dejamos todo limpio y el precio no cambia.',
      ],
      food: [
        'Hecho en pequeñas cantidades, y se nota.',
        'Directo de quienes lo hacen.',
        'Quien lo prueba repite.',
      ],
      evening: [
        'Una noche larga, con un descanso en medio.',
        'Hacía años que no tocaban aquí.',
        'Se abre pronto, para que encuentres buen sitio.',
      ],
    },
    where: (city) => `Está en ${city}.`,
    around: (city) => `Desde ${city}, para toda la zona.`,
    ending: 'Pregunta sin problema, solemos responder el mismo día.',
    lookings: ['En las fotos se ve todo.', 'Ven a verlo antes de decidirte.'],
  },
};

const ABOUT: Partial<Record<Motif, About>> = {
  book: 'course',
  plate: 'food',
  bottle: 'food',
  ticket: 'evening',
};

/** Two or three sentences that fit what is sold. The title stands above them, so they don't say it again. */
export function describe(
  {
    goods,
    city,
    language,
  }: {
    readonly goods: Goods;
    readonly city: string;
    readonly language: Language;
  },
  chance: Chance,
): string {
  const { openings, where, around, ending, lookings } = SENTENCES[language];
  const about = aboutOf(goods);
  const canBeSeen = about === 'thing' || about === 'place';
  return [
    chance.pick(openings[about]),
    ...(chance.happens(0.6)
      ? [about === 'service' ? around(city) : where(city)]
      : []),
    chance.pick(canBeSeen ? [ending, ...lookings] : [ending]),
  ].join(' ');
}

/** A book is a course only when somebody teaches it. */
const aboutOf = ({ motif, nature }: Goods): About =>
  motif === 'book' && nature !== 'service' ? nature : (ABOUT[motif] ?? nature);
