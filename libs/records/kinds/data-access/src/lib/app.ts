import {
  AppLoader,
  AppRepository,
} from '@marketplace/entities/app/data-access';
import {
  APP_CATEGORY_OPTIONS,
  APP_PRICING_OPTIONS,
  APP_STATUSES,
  App,
  appTitle,
} from '@marketplace/entities/app/model';
import { recordData } from '@marketplace/records/parts/util';

/** How to load apps, and what is worth knowing about each. */
export const appData = recordData<App>({
  loader: AppLoader,
  repository: AppRepository,
  label: 'App',
  failed: 'We couldn’t load the apps',
  titleOf: appTitle,
  sort: 'name',
  statuses: APP_STATUSES,
  choices: {
    status: APP_STATUSES,
    category: APP_CATEGORY_OPTIONS,
    pricing: APP_PRICING_OPTIONS,
  },
  columns: [
    { name: 'status', label: 'Status', kind: 'status' },
    { name: 'price', label: 'Costs', kind: 'money' },
    { name: 'category', label: 'Category', kind: 'choice' },
  ],
});
