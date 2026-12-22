import {
  Component,
  afterNextRender,
  computed,
  input,
  signal,
} from '@angular/core';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Day } from '@marketplace/toolkit/dates';
import { Certificate, isExpired, readCertificate } from '../certificate';

/** Certificate on the page of a listing. */
@Component({
  selector: 'field-certificate-display',
  imports: [Badge, DatePipe, Icon, Link, TextPipe],
  templateUrl: './certificate-display.html',
  styles: `
    ul {
      display: grid;
      gap: calc(var(--space) * 3);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      gap: calc(var(--space) * 2);
    }
    ds-badge {
      margin-inline-start: calc(var(--space) * 2);
    }
    .about {
      color: var(--color-text-muted);
      font-size: 0.875em;
    }
  `,
})
export class CertificateDisplay {
  readonly attribute = input.required<AttributeDefinition>();
  readonly value = input<readonly Certificate[] | undefined, unknown>(
    undefined,
    { transform: readCertificate },
  );

  /** Only in the browser: a page can be older than the day somebody sees it. */
  private readonly today = signal<Day>('');
  protected readonly expired = computed(() =>
    (this.value() ?? []).filter((one) => isExpired(one, this.today())),
  );

  constructor() {
    afterNextRender(() =>
      this.today.set(new Date().toISOString().slice(0, 10)),
    );
  }
}
