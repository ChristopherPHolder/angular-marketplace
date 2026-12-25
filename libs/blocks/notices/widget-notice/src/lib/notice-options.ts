import {
  defineOptions,
  oneOf,
  text,
  yesNo,
} from '@marketplace/core/configuration/util';

export const NOTICE = defineOptions({
  title: text('Good to know', 'Heading'),
  text: text('Something everybody here should know.', 'What it says'),
  link: text('', 'Text of the link'),
  path: text('', 'Where it leads'),
  tone: oneOf(['info', 'warning', 'success', 'danger'], 'Tone'),
  as: oneOf(
    { alert: 'A box in the page', bar: 'A strip from edge to edge' },
    'How it stands',
  ),
  canClose: yesNo(true, 'Can be closed'),
});
