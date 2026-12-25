import { KindViews } from '@marketplace/core/kinds/util';
import { Form, FORM_KIND } from '@marketplace/entities/form/model';
import { FormHighlight } from './form-highlight/form-highlight';

/** What only forms have, for the views and pages that all kinds share. */
export const FORM_VIEWS: KindViews<Form> = {
  kind: FORM_KIND,
  highlight: FormHighlight,
};
