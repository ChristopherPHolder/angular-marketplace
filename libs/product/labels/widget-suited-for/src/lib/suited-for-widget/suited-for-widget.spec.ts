import { screen, within } from "@testing-library/dom";
import {
  mountOnListing,
  wordsOfAll,
} from "@marketplace/product/basics/testing";
import { SuitedForWidget } from "./suited-for-widget";

const RUG = {
  says: { pile: 9, washable: true },
  fields: {
    pile: { label: "Pile", type: "number", unit: "mm" },
    washable: { label: "Washable", type: "yes-or-no" },
  },
  options: {
    rules: [
      { name: "Below a door", field: "pile", is: "at-most", than: "7" },
      { name: "A nursery", field: "pile", is: "at-least", than: "8" },
      { name: "A nursery", field: "washable", is: "one-of", than: "yes" },
      { name: "Heated floors", field: "resistance", is: "at-most", than: "1" },
    ],
  },
};

describe(SuitedForWidget, () => {
  it("works out where a rug can lie, and says why", async () => {
    mountOnListing(SuitedForWidget, RUG);

    const uses = await screen.findAllByRole("listitem");
    expect(wordsOfAll(uses)).toEqual([
      "A nursery Pile: 9 mm Washable: Yes",
      "Below a door Pile: 9 mm",
    ]);
    expect(within(uses[0]).getByRole("img", { name: "Yes" })).toBeTruthy();
    expect(within(uses[1]).getByRole("img", { name: "No" })).toBeTruthy();
  });

  it("can keep quiet about whom a tour doesn’t suit", async () => {
    mountOnListing(SuitedForWidget, {
      says: { climbing: 900, stops: ["Beach", "Cave"] },
      options: {
        showsOthers: false,
        rules: [
          { name: "Pushchairs", field: "climbing", is: "at-most", than: "100" },
          { name: "Swimmers", field: "stops", is: "one-of", than: "Beach" },
        ],
      },
    });

    expect(await screen.findAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("Swimmers")).toBeTruthy();
  });

  it("gives its place back when the facts don’t say", async () => {
    const { host } = mountOnListing(SuitedForWidget, { ...RUG, says: {} });

    await expect.poll(() => host.hidden).toBe(true);
  });
});
