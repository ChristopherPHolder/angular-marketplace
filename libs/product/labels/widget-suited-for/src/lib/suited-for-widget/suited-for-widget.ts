import { Component, computed } from '@angular/core';
import { Field } from '@marketplace/core/catalog/ui';
import { AttributeDefinition } from '@marketplace/core/configuration/util';
import { TextPipe } from '@marketplace/core/localization/ui';
import { injectWidget } from '@marketplace/core/widgets/util';
import { Icon } from '@marketplace/design-system/icon';
import { injectListing } from '@marketplace/product/basics/data-access';
import { Frame } from '@marketplace/product/basics/ui';
import { SUITED_FOR } from '../suited-for-options';
import { keepsRule, whatDecides } from '../suits';

/** What decided: the field, and what the listing says there. */
interface Reason {
  readonly attribute: AttributeDefinition;
  readonly value: unknown;
}

/** Who and what it suits, worked out from its facts, each with the reason. */
@Component({
  selector: 'product-suited-for-widget',
  imports: [Field, Frame, Icon, TextPipe],
  templateUrl: './suited-for-widget.html',
  styleUrl: './suited-for-widget.scss',
  host: { '[hidden]': 'listing.isHidden()' },
})
export class SuitedForWidget {
  protected readonly options = SUITED_FOR.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.uses().length > 0,
  );

  /** Only what the facts say something about. What suits comes first. */
  protected readonly uses = computed(() => {
    const names = [...new Set(this.options.rules.map(({ name }) => name))];
    const uses = names.flatMap((name) => this.useOf(name) ?? []);
    return [
      ...uses.filter(({ isGood }) => isGood),
      ...(this.options.showsOthers ? uses.filter(({ isGood }) => !isGood) : []),
    ];
  });

  /** It needs every rule of it kept. One we know nothing about decides nothing. */
  private useOf(name: string) {
    const rules = this.options.rules
      .filter((rule) => rule.name === name)
      .map((rule) => ({
        rule,
        keeps: keepsRule(this.listing.values()[rule.field], rule),
      }));
    const broken = rules.find(({ keeps }) => keeps === false);
    if (!name || (!broken && rules.some(({ keeps }) => !keeps))) {
      return undefined;
    }
    const decided = broken ? [broken] : rules;
    return {
      name,
      isGood: !broken,
      reasons: decided.flatMap(({ rule }): Reason[] => {
        const attribute = this.listing.field(rule.field);
        return attribute
          ? [
              {
                attribute,
                value: whatDecides(this.listing.values()[rule.field], rule),
              },
            ]
          : [];
      }),
    };
  }
}
