import { Component, computed, inject } from '@angular/core';
import { rowsIn } from '@marketplace/core/catalog/util';
import { DatePipe } from '@marketplace/core/localization/ui';
import { WidgetFrame } from '@marketplace/core/widgets/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { ProofStore } from '@marketplace/product/proof/data-access';
import { CertificateCardCheck } from '../certificate-card-check';
import {
  CertificateCardOptions,
  readCertificateCardOptions,
} from '../certificate-card-options';

/** The certificates that come with it. */
@Component({
  selector: 'product-certificate-card-widget',
  imports: [DatePipe, Icon, WidgetFrame],
  templateUrl: './certificate-card-widget.html',
  styles: `
    :host {
      display: block;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 4);
    }
    li {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 3);
    }
    ds-icon {
      color: var(--color-success);
    }
    p {
      margin: 0;
    }
    small {
      color: var(--color-text-muted);
    }
  `,
})
export class CertificateCardWidget {
  private readonly widget = injectWidget<CertificateCardOptions>();
  protected readonly label = this.widget.label;
  private readonly store = inject(ProofStore);
  protected readonly listingId = this.widget.context['listingId'];
  protected readonly options = readCertificateCardOptions(this.widget.options);
  protected readonly listing = this.store.one(() => this.listingId);
  protected readonly checks = computed(() =>
    this.listing.hasValue()
      ? rowsIn(this.listing.value()?.attributes[this.options.attribute]).map(
          ([
            name = '',
            text = '',
            by = '',
            day = '',
          ]): CertificateCardCheck => ({ name, text, by, day }),
        )
      : [],
  );
}
