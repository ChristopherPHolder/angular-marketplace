import { Component, inject, input, signal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Input } from '@marketplace/design-system/input';
import { HallRow, RowsPart } from '@marketplace/toolkit/hall-plan';
import { PlanDraft } from '@marketplace/venues/halls/data-access';
import { MOST_SEATS } from '@marketplace/venues/halls/util';

/** The rows one by one, for the short one behind the pillar and the row nobody calls 13. */
@Component({
  selector: 'venues-single-rows',
  imports: [Button, Icon, Input, TextPipe],
  templateUrl: './single-rows.html',
  styleUrl: './single-rows.scss',
})
export class SingleRows {
  readonly part = input.required<RowsPart>();

  protected readonly isOpen = signal(false);
  private readonly draft = inject(PlanDraft);

  protected rename(index: number, typed: string): void {
    const name = typed.trim();
    // It stands between slashes in every ticket.
    if (name && !name.includes('/')) this.change(index, { name });
  }

  protected resize(index: number, typed: string): void {
    const seats = Math.round(Number(typed));
    if (seats >= 1 && seats <= MOST_SEATS) this.change(index, { seats });
  }

  protected pull(index: number, typed: string): void {
    const shift = Number(typed.replace(',', '.'));
    if (Number.isFinite(shift)) {
      this.change(index, { shift: shift || undefined });
    }
  }

  protected remove(index: number): void {
    this.save(this.part().rows.filter((_, position) => position !== index));
  }

  private change(index: number, changes: Partial<HallRow>): void {
    this.save(
      this.part().rows.map((row, position) =>
        position === index ? { ...row, ...changes } : row,
      ),
    );
  }

  private save(rows: readonly HallRow[]): void {
    if (rows.length) this.draft.change<RowsPart>(this.part().id, { rows });
  }
}
