import {
  CheckoutQuestion,
  CheckoutStep,
} from '@marketplace/core/configuration/util';
import { CHECKOUT_QUESTIONS } from '@marketplace/core/selling/util';

/** Where a question stands. Those nobody is asked have no step. */
export interface QuestionPlace {
  readonly step?: number;
  readonly index: number;
}

/** Questions the market doesn't ask, in their usual order. */
export function leftOut(
  steps: readonly CheckoutStep[],
): readonly CheckoutQuestion[] {
  const asked = new Set(steps.flatMap(({ asks }) => asks.map(nameOf)));
  return CHECKOUT_QUESTIONS.filter(({ name }) => !asked.has(name)).map(
    ({ name }) => ({ name }),
  );
}

/** One without which nobody can buy stays among the steps. */
export function canPut(
  steps: readonly CheckoutStep[],
  from: QuestionPlace,
  to: QuestionPlace,
): boolean {
  const question = at(steps, from);
  if (!question) return false;
  if (to.step === undefined)
    return from.step !== undefined && !isNeeded(question.name);
  // The gaps right before and right after it change nothing.
  return (
    from.step !== to.step ||
    (to.index !== from.index && to.index !== from.index + 1)
  );
}

export function put(
  steps: readonly CheckoutStep[],
  from: QuestionPlace,
  to: QuestionPlace,
): readonly CheckoutStep[] {
  const question = at(steps, from);
  if (!question || !canPut(steps, from, to)) return steps;
  const isLater = from.step === to.step && from.index < to.index;
  return steps.map((step, index) => {
    let asks = step.asks;
    if (index === from.step) asks = asks.filter((one) => one !== question);
    if (index === to.step) {
      const before = isLater ? to.index - 1 : to.index;
      asks = [...asks.slice(0, before), question, ...asks.slice(before)];
    }
    return asks === step.asks ? step : { ...step, asks };
  });
}

/** Its questions go to the step before it, so none gets lost by accident. */
export function withoutStep(
  steps: readonly CheckoutStep[],
  gone: number,
): readonly CheckoutStep[] {
  if (steps.length < 2) return steps;
  const heir = gone === 0 ? 1 : gone - 1;
  return steps
    .map((step, index) => {
      if (index !== heir) return step;
      const { asks } = steps[gone];
      return {
        ...step,
        asks: gone === 0 ? [...asks, ...step.asks] : [...step.asks, ...asks],
      };
    })
    .filter((_, index) => index !== gone);
}

export const isNeeded = (question: string) =>
  CHECKOUT_QUESTIONS.some(
    ({ name, isNeeded }) => isNeeded && name === question,
  );

/** What people read, in English. */
export const labelOf = (question: string) =>
  CHECKOUT_QUESTIONS.find(({ name }) => name === question)?.label ?? question;

const at = (
  steps: readonly CheckoutStep[],
  { step, index }: QuestionPlace,
): CheckoutQuestion | undefined =>
  (step === undefined ? leftOut(steps) : steps[step]?.asks)?.[index];

const nameOf = ({ name }: CheckoutQuestion) => name;
