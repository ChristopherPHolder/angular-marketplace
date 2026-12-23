import type { MarketConfiguration } from '@marketplace/core/configuration/util';

import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import type { FormSource } from '@marketplace/entities/form/contract';
import {
  Form,
  FormDraft,
  canFormBecome,
  formTitle,
  selectForms,
  formProblem,
} from '@marketplace/entities/form/model';

import { FormRecord, makeForms } from './make-forms';

/** Forms that live in memory. What people change stays until the server stops. */
export function createDemoFormSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): FormSource {
  const demo = connection.market(market);

  const settle = (item: FormRecord): Form => ({
    ...item,
    ownerName: item.ownerId ? demo.nameOf('user', item.ownerId) : undefined,
  });
  const table = demo.table<Form>('form', formTitle, (start, chance) =>
    makeForms(start, chance).map(settle),
  );

  return demoSource<Form, FormDraft, FormRecord>({
    label: 'form',
    table,
    select: selectForms,
    begin: (draft, id) => ({
      status: 'draft',
      answers: 0,
      updatedAt: demo.at(0),
      ...draft,
      id,
    }),
    settle,
    touch: (item) => ({ ...item, updatedAt: demo.at(0) }),

    canBecome: canFormBecome,
    problem: (after) => formProblem(after),
  });
}
