import { Component, computed, input, output } from '@angular/core';
import {
  Options,
  Screen,
  forScreen,
} from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SwiperOptions, readSwiperOptions } from '../swiper-options';

/** The studio's form for a swiper. */
@Component({
  selector: 'layout-swiper-settings',
  imports: [TextPipe],
  templateUrl: './swiper-settings.html',
  styleUrl: './swiper-settings.scss',
})
export class SwiperSettings {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();

  protected readonly settings = computed(() =>
    readSwiperOptions(this.options()),
  );

  protected readonly screens = [
    { screen: 'phone', label: 'Widgets in view on a phone' },
    { screen: 'desktop', label: 'Widgets in view on a desktop' },
  ] as const;

  protected perView(screen: Screen): number {
    return forScreen(this.settings().perView, screen);
  }

  protected changePerView(screen: Screen, value: number): void {
    const { phone, desktop } = {
      phone: this.perView('phone'),
      desktop: this.perView('desktop'),
    };
    this.change('perView', { phone, desktop, [screen]: value });
  }

  /** Leaves alone what wasn't changed here, so it keeps following the market. */
  protected change(name: keyof SwiperOptions, value: unknown): void {
    const cleaned = readSwiperOptions({ ...this.options(), [name]: value });
    this.optionsChange.emit({ ...this.options(), [name]: cleaned[name] });
  }
}
