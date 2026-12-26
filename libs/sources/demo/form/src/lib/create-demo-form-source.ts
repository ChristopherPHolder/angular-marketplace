import type { DataSource } from '@marketplace/core/sources/util';
import type { MarketConfiguration } from '@marketplace/core/configuration/util';
import {
  Form,
  FORM_KIND,
  FormDraft,
  formProblem,
} from '@marketplace/entities/form/model';
import {
  DemoConnection,
  demoSource,
} from '@marketplace/sources/demo/connection';
import { FormRecord, makeForms } from './make-forms';

/** Forms that live in memory. What people change stays until the server stops. */
export function createDemoFormSource(
  market: MarketConfiguration,
  connection: DemoConnection,
): DataSource<Form, FormDraft> {
  const demo = connection.market(market);

  const settle = (item: FormRecord): Form => ({
    ...item,
    ownerName: item.ownerId ? demo.nameOf('user', item.ownerId) : undefined,
  });
  const table = demo.tableOf(FORM_KIND, makeForms, settle);

  return demoSource<Form, FormDraft, FormRecord>({
    kind: FORM_KIND,
    table,
    begin: (draft, id, now) => ({
      status: 'draft',
      answers: 0,
      updatedAt: now,
      ...draft,
      id,
    }),
    settle,
    touch: (item, now) => ({ ...item, updatedAt: now }),

    problem: (after) => formProblem(after),
  });
}
