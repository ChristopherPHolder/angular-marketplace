import { ourWord } from '@marketplace/core/sources/util';
import {
  Department,
  fromOwnId,
  fromAddress,
} from '@marketplace/sources/partner-marketplace/connection';
import type { Category } from '@marketplace/entities/category/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Category['status'], string>> = {
  visible: 'visible',
  hidden: 'hidden',
};

/** Where something belongs on their side. As a category of ours. */
export function toCategory(department: Department): Category {
  return {
    id: fromOwnId(department.id),
    status: ourWord(STATUS_WORDS, department.status, 'visible'),
    name: department.name,
    path: department.slug,
    parentId:
      department.parentId === null ? undefined : fromOwnId(department.parentId),
    parentName: department.parentName ?? undefined,
    description: department.text ?? undefined,
    picture:
      department.imageUrl === null
        ? undefined
        : fromAddress(department.imageUrl),
    types: department.productTypes,
    position: department.rank,
    listings: department.adCount,
    featured: department.onFrontPage,
    // They don't know these.
    marketId: 'demo:1',
    marketName: '',
  };
}
