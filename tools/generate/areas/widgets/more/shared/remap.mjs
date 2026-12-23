/** Gives a family's designs the names the plan has for them. */
export function remap(first, second, names) {
  const both = [first, second ?? first];
  return Object.assign(
    (at) => {
      const designs = {};
      let made;
      for (const [name, [which, design]] of Object.entries(names)) {
        const one = both[which](at);
        made ??= one;
        designs[name] = one.designs[design];
      }
      return { ...made, usual: Object.keys(names)[0], designs, tests: [] };
    },
    { attributes: first.attributes },
  );
}
