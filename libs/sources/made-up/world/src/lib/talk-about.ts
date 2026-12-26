import type { Chance } from './chance';
import type { Goods } from './goods';
import type { Language } from './languages';
import { type Said, say } from './say';
import { TALK_WORDS, type TalkWords, type Topic } from './talk-words';

/** Something of the made-up world, as far as people talk about it. */
interface TalkedAbout {
  readonly goods: Pick<Goods, 'motif' | 'nature'>;
}

export interface MadeUpTalk {
  readonly subject: string;
  /** In turns, beginning with whoever wants to buy. */
  readonly messages: readonly string[];
}

export interface MadeUpQuestion {
  readonly question: string;
  readonly answer: string;
}

export interface MadeUpReview {
  readonly stars: number;
  readonly title: string;
  readonly text: string;
  /** What the seller could say to that. */
  readonly answer: string;
}

/** How sellers introduce themselves. */
const INTRODUCTIONS: readonly Said[] = [
  [
    'A family business since 1987. Everything is checked before it leaves.',
    'Ein Familienbetrieb seit 1987. Alles wird geprüft, bevor es das Haus verlässt.',
    'Una empresa familiar desde 1987. Todo se revisa antes de salir.',
  ],
  [
    'Small, careful and quick to answer.',
    'Klein, sorgfältig und schnell mit der Antwort.',
    'Pequeños, cuidadosos y rápidos en responder.',
  ],
  [
    'We only sell what we would keep ourselves.',
    'Wir verkaufen nur, was wir selbst behalten würden.',
    'Solo vendemos lo que nos quedaríamos.',
  ],
  [
    'Come by on Saturdays, the coffee is on us.',
    'Kommen Sie samstags vorbei, der Kaffee geht auf uns.',
    'Pásate los sábados, al café invitamos nosotros.',
  ],
];
const STRENGTHS: readonly Said[] = [
  ['Fast answers', 'Schnelle Antworten', 'Respuestas rápidas'],
  ['Careful packing', 'Sorgfältig verpackt', 'Embalaje cuidadoso'],
  ['Rare pieces', 'Seltene Stücke', 'Piezas raras'],
  ['Repairs', 'Reparaturen', 'Reparaciones'],
  ['Home delivery', 'Lieferung nach Hause', 'Entrega a domicilio'],
];
/** What buyers say about the seller, whatever it is they bought. */
const ABOUT_SELLERS: TalkWords['reviews'] = [
  [
    5,
    ['Quick answers', 'Schnelle Antworten', 'Respuestas rápidas'],
    [
      'I had three questions, and each was answered within the hour.',
      'Ich hatte drei Fragen, und jede war innerhalb einer Stunde beantwortet.',
      'Tenía tres preguntas y me respondieron todas en menos de una hora.',
    ],
  ],
  [
    5,
    [
      'Easy from start to finish',
      'Von Anfang an einfach',
      'Fácil de principio a fin',
    ],
    [
      'Everything went the way we had agreed. I have told two friends already.',
      'Alles lief so wie besprochen. Ich habe es schon zwei Freunden erzählt.',
      'Todo fue como habíamos quedado. Ya se lo he contado a dos amigos.',
    ],
  ],
  [
    4,
    ['No surprises', 'Keine Überraschungen', 'Sin sorpresas'],
    [
      'What was promised is what I got. One more picture would have helped.',
      'Ich habe bekommen, was versprochen war. Ein Bild mehr hätte geholfen.',
      'Recibí lo prometido. Una foto más habría ayudado.',
    ],
  ],
  [
    4,
    ['Worth its price', 'Seinen Preis wert', 'Vale lo que cuesta'],
    [
      'Not cheap, but I looked for a long time and found nothing better.',
      'Nicht billig, aber ich habe lange gesucht und nichts Besseres gefunden.',
      'No es barato, pero busqué mucho y no encontré nada mejor.',
    ],
  ],
  [
    3,
    ['Fine in the end', 'Am Ende in Ordnung', 'Al final, bien'],
    [
      'It took two messages until somebody answered. After that it went quickly.',
      'Erst auf die zweite Nachricht kam eine Antwort. Danach ging es schnell.',
      'Hicieron falta dos mensajes hasta que respondieron. Después fue rápido.',
    ],
  ],
];
/** What people want to know, whatever it is. */
const ABOUT_ANYTHING: TalkWords['questions'] = [
  [
    ['Do I get an invoice?', 'Bekomme ich eine Rechnung?', '¿Me das factura?'],
    [
      'Yes, by e-mail on the same day.',
      'Ja, noch am selben Tag per E-Mail.',
      'Sí, por correo el mismo día.',
    ],
  ],
  [
    [
      'Can I write to you if I have a question later?',
      'Kann ich mich melden, wenn später noch eine Frage kommt?',
      '¿Puedo escribirte si después me surge una duda?',
    ],
    [
      'Of course. I usually answer within the day.',
      'Natürlich. Ich antworte meistens noch am selben Tag.',
      'Claro. Suelo responder en el mismo día.',
    ],
  ],
];
const THANKS: Said = [
  'Thank you! That makes us happy.',
  'Vielen Dank! Das freut uns.',
  '¡Gracias! Nos alegra mucho.',
];
const SORRY: Said = [
  'We are sorry. Please write to us, and we make it right.',
  'Das tut uns leid. Schreiben Sie uns, wir bringen es in Ordnung.',
  'Lo sentimos. Escríbenos y lo arreglamos.',
];

export const introductionIn = (language: Language, chance: Chance): string =>
  say(chance.pick(INTRODUCTIONS), language);

/** Two things a seller is good at. */
export const strengthsIn = (
  language: Language,
  chance: Chance,
): readonly string[] =>
  chance.some(STRENGTHS, 2).map((strength) => say(strength, language));

export function talkAbout(
  about: TalkedAbout,
  language: Language,
  chance: Chance,
): MadeUpTalk {
  const { subject, said } = chance.pick(wordsFor(about).talks);
  return {
    subject: say(subject, language),
    messages: said.map((one) => say(one, language)),
  };
}

/** What different people want to know about the same thing, so nobody asks it twice. */
export function questionsAbout(
  about: TalkedAbout,
  language: Language,
  chance: Chance,
): readonly MadeUpQuestion[] {
  const all = [...wordsFor(about).questions, ...ABOUT_ANYTHING];
  const count = Math.round(chance.mostlyLow(0, all.length));
  return chance.some(all, count).map(([question, answer]) => ({
    question: say(question, language),
    answer: say(answer, language),
  }));
}

/** What different people say about the same thing, so nobody says it twice. */
export function reviewsAbout(
  about: TalkedAbout,
  language: Language,
  chance: Chance,
): readonly MadeUpReview[] {
  const all = [...wordsFor(about).reviews, ...ABOUT_SELLERS];
  const count = Math.round(chance.mostlyLow(0, all.length));
  return chance.some(all, count).map(([stars, title, text]) => ({
    stars,
    title: say(title, language),
    text: say(text, language),
    answer: say(stars > 3 ? THANKS : SORRY, language),
  }));
}

const wordsFor = ({ goods }: TalkedAbout): TalkWords =>
  TALK_WORDS[topicOf(goods)];

function topicOf({ motif, nature }: TalkedAbout['goods']): Topic {
  if (motif === 'ticket') return 'ticket';
  if (nature === 'place') return 'home';
  if (nature === 'service') return motif === 'book' ? 'course' : 'service';
  if (motif === 'plate') return 'food';
  return motif === 'car' || motif === 'truck' ? 'vehicle' : 'thing';
}
