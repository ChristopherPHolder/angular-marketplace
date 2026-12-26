import { Component, computed, inject } from '@angular/core';
import { PageHeading, PageLayout, Slot } from '@marketplace/core/layout/ui';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { describePage } from '@marketplace/core/seo/data-access';
import {
  COLOR_NAMES,
  STANDARD_COLORS,
  colorsOf,
} from '@marketplace/core/theming/util';
import { Alert } from '@marketplace/design-system/alert';
import { Badge } from '@marketplace/design-system/badge';
import { Button } from '@marketplace/design-system/button';
import { Card } from '@marketplace/design-system/card';
import { Checkbox } from '@marketplace/design-system/checkbox';
import { FormField } from '@marketplace/design-system/form-field';
import { Input } from '@marketplace/design-system/input';
import { Meter } from '@marketplace/design-system/meter';
import { Select } from '@marketplace/design-system/select';
import { Skeleton } from '@marketplace/design-system/skeleton';
import { Switch } from '@marketplace/design-system/switch';
import { ThemesStore } from '@marketplace/studio/themes/data-access';
import {
  COLOR_LABELS,
  DayOrNight,
  Themed,
} from '@marketplace/studio/themes/ui';
import { readableTextOn } from '@marketplace/toolkit/colors';

/** Every part a market is made of, side by side, so nothing looks forgotten. */
@Component({
  selector: 'studio-style-guide-page',
  imports: [
    Alert,
    Badge,
    Button,
    Card,
    Checkbox,
    DayOrNight,
    FormField,
    Input,
    MarketLink,
    Meter,
    PageHeading,
    PageLayout,
    Select,
    Skeleton,
    Slot,
    Switch,
    TextPipe,
    Themed,
  ],
  templateUrl: './style-guide-page.html',
  styleUrl: './style-guide-page.scss',
})
export class StyleGuidePage {
  protected readonly store = inject(ThemesStore);
  protected readonly theme = computed(
    () =>
      ({
        ...this.store.shown(),
        ...colorsOf(this.store.shown()),
      }) as Readonly<Record<string, string>>,
  );
  protected readonly colors = computed(() =>
    COLOR_NAMES.filter(
      // The others are the same as one of these until a market chooses them.
      (name) => name in STANDARD_COLORS || this.store.shown()[name],
    ).map((name) => {
      const color = this.theme()[name];
      return {
        name,
        label: COLOR_LABELS[name],
        color,
        ink: readableTextOn(color),
      };
    }),
  );

  constructor() {
    describePage(() => ({
      title: 'Style guide',
      description:
        'The parts of every page in the colors, corners and letters of the draft.',
      isPrivate: true,
    }));
  }
}
