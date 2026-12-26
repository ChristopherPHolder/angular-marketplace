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

export function questionAbout(
  about: TalkedAbout,
  language: Language,
  chance: Chance,
): MadeUpQuestion {
  const [question, answer] = chance.pick(wordsFor(about).questions);
  return { question: say(question, language), answer: say(answer, language) };
}

export function reviewAbout(
  about: TalkedAbout,
  language: Language,
  chance: Chance,
): MadeUpReview {
  const [stars, title, text] = chance.pick(wordsFor(about).reviews);
  return {
    stars,
    title: say(title, language),
    text: say(text, language),
    answer: say(stars > 3 ? THANKS : SORRY, language),
  };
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
