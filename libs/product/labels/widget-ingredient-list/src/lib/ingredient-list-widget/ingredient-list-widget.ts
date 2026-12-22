import { NgTemplateOutlet } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { TextPipe } from "@marketplace/core/localization/ui";
import { Texts } from "@marketplace/core/localization/util";
import { injectWidget } from "@marketplace/core/widgets/util";
import { Alert } from "@marketplace/design-system/alert";
import { Chip, ChipGroup } from "@marketplace/design-system/chip";
import {
  injectListing,
  readWords,
  rememberedHere,
} from "@marketplace/product/basics/data-access";
import { Frame } from "@marketplace/product/basics/ui";
import { INGREDIENT_LIST } from "../ingredient-list-options";
import { Piece, avoidedIn, piecesOf } from "../what-is-in-it";

/**
 * Everything in it, with what some people avoid in bold. Somebody can say what
 * they avoid. It stays in their browser and counts for everything they look at.
 */
@Component({
  selector: "product-ingredient-list-widget",
  imports: [Alert, Chip, ChipGroup, Frame, NgTemplateOutlet, TextPipe],
  templateUrl: "./ingredient-list-widget.html",
  styleUrl: "./ingredient-list-widget.scss",
  host: { "[hidden]": "listing.isHidden()" },
})
export class IngredientListWidget {
  private readonly texts = inject(Texts);
  protected readonly options = INGREDIENT_LIST.read(injectWidget().options);
  protected readonly listing = injectListing(
    this.options.whenEmpty,
    () => this.pieces().length > 0,
  );
  private readonly avoids = rememberedHere("avoids", readWords);

  protected readonly pieces = computed(() => this.read(this.options.field));
  protected readonly traces = computed(() => this.read(this.options.traces));
  protected readonly choices = computed(() =>
    this.options.avoided
      .filter(({ name }) => name)
      .map(({ name }) => ({ name, isOn: this.avoids().includes(name) })),
  );
  protected readonly verdict = computed(() => {
    const mine = this.choices().flatMap(({ name, isOn }) => (isOn ? name : []));
    if (!mine.length) return undefined;
    const inside = this.wordsFor(mine, this.pieces());
    if (inside) {
      return {
        tone: "danger" as const,
        text: this.texts.text("Contains {names}", { names: inside }),
      };
    }
    const traces = this.wordsFor(mine, this.traces());
    if (traces) {
      return {
        tone: "warning" as const,
        text: this.texts.text("May contain traces of {names}", {
          names: traces,
        }),
      };
    }
    return {
      tone: "success" as const,
      text: this.texts.text("The seller names nothing you avoid"),
    };
  });

  protected toggle(name: string, isOn: boolean): void {
    const others = this.avoids().filter((one) => one !== name);
    this.avoids.set(isOn ? [...others, name] : others);
  }

  private read(field: string): readonly Piece[] {
    const text = this.listing.texts(field).join(", ");
    return text ? piecesOf(text, this.options.avoided) : [];
  }

  private wordsFor(mine: readonly string[], pieces: readonly Piece[]): string {
    return avoidedIn(pieces)
      .filter((name) => mine.includes(name))
      .map((name) => this.texts.text(name))
      .join(", ");
  }
}
