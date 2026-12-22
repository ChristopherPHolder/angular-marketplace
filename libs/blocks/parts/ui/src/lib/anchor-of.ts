/** The `id` of the block with this heading, for a link to it: "Sizes & fit" is at `#sizes-fit`. */
export const anchorOf = (heading: string) =>
  heading
    .toLowerCase()
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .join('-');
