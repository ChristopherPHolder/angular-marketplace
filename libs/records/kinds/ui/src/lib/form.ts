import {
  FormCard,
  FormHighlight,
  FormInspector,
  FormLabel,
  FormRow,
  FormTile,
  FormWays,
} from '@marketplace/entities/form/ui';
import { RecordViews } from '@marketplace/records/parts/util';

/** What draws forms. */
export const formViews: RecordViews = {
  input: 'form',
  inputs: 'forms',
  ways: FormWays,
  row: FormRow,
  card: FormCard,
  label: FormLabel,
  inspector: FormInspector,
  looks: [FormLabel, FormHighlight, FormCard, FormTile],
};
