import {
  anyNumber,
  defineOptions,
  text,
  wholeNumber,
} from '@marketplace/core/configuration/util';
import { settingsOf } from '@marketplace/core/widgets/util';
import { heading, whenEmpty } from '@marketplace/product/basics/util';
import { questions, yearlyLines } from '@marketplace/product/calculators/util';

export const RETURN_ON_INVESTMENT = defineOptions({
  title: heading('When does it pay off?'),
  asks: questions(),
  earns: yearlyLines('What it earns or saves every year'),
  costs: yearlyLines('What it costs every year'),
  onceField: text('', 'Field with what comes on top of the price once'),
  once: anyNumber(
    { standard: 0, min: 0, max: 1e9 },
    'What comes on top of the price once, when no field says it',
  ),
  lessEachYear: anyNumber(
    { standard: 0, min: 0, max: 50 },
    'How many percent less it earns every year',
  ),
  years: wholeNumber({ standard: 15, min: 2, max: 40 }, 'Years to look ahead'),
  note: text('', 'What isn’t counted, or where the numbers come from'),
  whenEmpty: whenEmpty(),
});

export const returnOnInvestmentSettings = settingsOf(RETURN_ON_INVESTMENT);
