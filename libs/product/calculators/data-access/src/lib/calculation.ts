import { Service, Signal, computed, inject, signal } from '@angular/core';
import {
  OnListing,
  rememberedHere,
} from '@marketplace/product/basics/data-access';
import {
  Answers,
  Question,
  answersTo,
  readAnswers,
} from '@marketplace/product/calculators/util';

/**
 * What somebody said about themselves, such as how far they drive in a year. It
 * holds for the next listing as well, so they can compare. Kept in their browser.
 */
@Service()
export class MyAnswers {
  private readonly kept = rememberedHere('answers', readAnswers);
  readonly all = computed(() => this.kept());

  say(answers: Answers): void {
    this.kept.set({ ...this.kept(), ...answers });
  }
}

/** The answers to the questions of a widget, and what the listing knows. */
export interface Calculation {
  readonly answers: Signal<Answers>;
  /**
   * The number in a field, or what somebody would like it to be. Nothing when the
   * seller left it out.
   */
  known(field: string): number | undefined;
  say(answers: Answers): void;
}

/**
 * For whatever counts with what people say:
 * `readonly sums = injectCalculation(this.listing, () => this.options.asks);`
 *
 * What starts with something the seller said belongs to this listing, and is
 * forgotten with it.
 */
export function injectCalculation(
  listing: OnListing,
  asked: () => readonly Question[],
): Calculation {
  const mine = inject(MyAnswers);
  const here = signal<Answers>({});
  const said = (field: string) => listing.amount(field)?.value;
  const answers = computed(() =>
    answersTo(asked(), { ...ofPeople(asked(), mine.all()), ...here() }, said),
  );
  return {
    answers,
    known: (field) => {
      const question = asked().find((one) => one.field === field);
      return (question && here()[question.name]) ?? said(field);
    },
    say: (answers) => {
      here.update((before) => ({ ...before, ...answers }));
      mine.say(ofPeople(asked(), answers));
    },
  };
}

/** Without what is about the listing and not about who looks at it. */
const ofPeople = (asked: readonly Question[], answers: Answers): Answers =>
  Object.fromEntries(
    asked.flatMap(({ name, field }) =>
      field || answers[name] === undefined ? [] : [[name, answers[name]]],
    ),
  );
