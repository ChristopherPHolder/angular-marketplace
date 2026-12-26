import { CheckoutRules } from '@marketplace/core/configuration/util';
import { FormStep } from '@marketplace/core/forms/util';
import {
  CHECKOUT_QUESTIONS,
  CheckoutField,
  PAYMENT_WAYS,
  PaymentWay,
  USUAL_GUEST_STEPS,
  USUAL_STEPS,
} from './checkout-questions';

export interface Buyer {
  /** Somebody without an account. */
  readonly isGuest: boolean;
}

/** How somebody can pay. A market that names none of them takes them all. */
export const paymentsFor = (
  { payments }: CheckoutRules,
  { isGuest }: Buyer,
): readonly PaymentWay[] =>
  PAYMENT_WAYS.filter(
    ({ value, needsAccount }) =>
      (!payments?.length || payments.includes(value)) &&
      !(isGuest && needsAccount),
  );

/**
 * The steps somebody goes through to buy, in the order of the market. What
 * nobody can buy without stays, wherever a market forgot it: in the last step.
 */
export function checkoutFor(
  rules: CheckoutRules = {},
  buyer: Buyer,
): readonly FormStep[] {
  const chosen = rules.steps?.filter(({ asks }) => asks.length);
  const usual = buyer.isGuest ? USUAL_GUEST_STEPS : USUAL_STEPS;
  const steps = chosen?.length ? chosen : usual;
  const asked = new Set(steps.flatMap(({ asks }) => asks.map(nameOf)));
  const forgotten = CHECKOUT_QUESTIONS.filter(
    ({ name, isNeeded }) => isNeeded && !asked.has(name),
  );
  return steps
    .map(({ name, asks }, index) => {
      const all = index === steps.length - 1 ? [...asks, ...forgotten] : asks;
      const fields = all.flatMap(({ name, required = false }) => {
        const question = CHECKOUT_QUESTIONS.find((one) => one.name === name);
        return question && (buyer.isGuest || !question.onlyGuests)
          ? [toField(question, required, rules, buyer)]
          : [];
      });
      return { name, schema: { fields } };
    })
    .filter(({ schema }) => schema.fields.length);
}

/** Whether a checkout asks this. */
export const asksFor = (steps: readonly FormStep[], question: string) =>
  steps.some(({ schema }) =>
    schema.fields.some(({ name }) => name === question),
  );

/** A market of courses never asks where somebody lives, because nothing is sent. */
export const sendsThings = (rules?: CheckoutRules): boolean =>
  asksFor(checkoutFor(rules, { isGuest: false }), 'streetNumber');

function toField(
  { isNeeded = false, onlyGuests: _, ...field }: CheckoutField,
  required: boolean,
  rules: CheckoutRules,
  buyer: Buyer,
) {
  return {
    ...field,
    required: required || isNeeded,
    ...(field.name === 'wantPay' && {
      options: paymentsFor(rules, buyer).map(({ value, label }) => ({
        value,
        label,
      })),
    }),
  };
}

const nameOf = ({ name }: { readonly name: string }) => name;
