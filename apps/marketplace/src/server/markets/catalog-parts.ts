import { AttributeDefinition } from '@marketplace/core/configuration/util';

type More = Omit<AttributeDefinition, 'name' | 'label' | 'type'>;

/** One question in a catalog. `type` is one of the libraries in `fields/`. */
export const attribute = (
  name: string,
  label: string,
  type: string,
  more: More = {},
): AttributeDefinition => ({ name, label, type, ...more });
