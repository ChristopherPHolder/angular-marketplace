/** `<area>/<domain>/ui`: written by hand, but for the ones blocks share. */
import { library } from './code.mjs';
import { domainOf } from './domain.mjs';
import { blockUiParts, sharedBlockParts } from './families/block-ui.mjs';

export function uiFiles(at) {
  const isForAll = at.domain === 'blocks/parts';
  if (!isForAll && !at.domain.startsWith('blocks/')) return undefined;
  return library({
    plan: at.plan,
    path: at.path,
    prefix: at.prefix,
    parts: isForAll ? sharedBlockParts() : blockUiParts(domainOf(at.domain)),
    testing: ['core/configuration/testing'],
  });
}
