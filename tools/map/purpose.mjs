import { map } from './libraries.mjs';

const find = (list, name) => list.find((item) => item.name === name);
const words = (slug) => slug.replaceAll('-', ' ');

const LIBRARY = {
  model: 'What it is: types and the rules that only need its own data.',
  contract: 'What the app asks of whoever provides it.',
  'data-access': 'Loads, keeps and changes it.',
  ui: 'How it looks.',
  util: 'Types and plain functions.',
  testing: 'Fakes and sample data for tests.',
};

/** One or two sentences about a library, for its README. */
export function purposeOf(path) {
  const [folder, name, library = ''] = path.split('/');
  if (name === 'registration') {
    const what = { layouts: 'layout', fields: 'kind of attribute' }[folder];
    return what
      ? `Every ${what} there is, by the name a configuration uses. Written by \`npm run libraries\`.`
      : 'The pages, widgets and actions of this area, by the names a configuration uses. Written by `npm run libraries`.';
  }
  switch (folder) {
    case 'toolkit':
      return `Plain functions for ${words(name)}. No business meaning.`;
    case 'design-system':
      return `The ${words(name)} every page and widget shares.`;
    case 'fields':
      return `The "${words(name)}" kind of attribute, drawn in every place it can appear.`;
    case 'layouts':
      return `The "${words(library)}" ${name === 'arrangement' ? 'arrangement' : name === 'frame' ? 'frame' : `page template (${name})`}, for phones and for desktops.`;
    case 'interactions':
      return `What can happen when ${words(name)}, and which one a market chose.`;
    case 'core':
      return `${find(map.core, name).purpose}. ${LIBRARY[library]}`;
    case 'entities':
      return `${words(name)[0].toUpperCase()}${words(name).slice(1)}. ${LIBRARY[library]}`;
    case 'shell':
      return `${find(map.shell, name).purpose}. Part of the app, around the pages of the areas.`;
    case 'server':
      return `${find(map.server, name).purpose}. Runs on the server only.`;
    case 'sources':
      if (name === 'made-up') {
        return 'The made-up people, listings and orders that every source answers with until a client connects the real system.';
      }
      return library === 'connection'
        ? `Talks to: ${find(map.sources, name).like}.`
        : `Provides ${words(library)} from ${words(name)}. Runs on the server only.`;
    default: {
      const area = `${find(map.areas, folder).purpose} (${words(name)}).`;
      if (name === 'server') {
        return `${find(map.areas, folder).purpose}. What only the server may know or decide.`;
      }
      if (library === 'feature-shell') return `${area} The routes.`;
      if (library.startsWith('feature-'))
        return `${area} The "${words(library.slice(8))}" page.`;
      if (library.startsWith('widget-'))
        return `${area} The "${words(library.slice(7))}" widget.`;
      return `${area} ${LIBRARY[library]}`;
    }
  }
}
