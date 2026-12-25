/** `price history` or `price-history` → `price-history` */
export const slug = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** → `PriceHistory` */
export const pascal = (text) =>
  slug(text)
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('')
    // `360-view` can't start a class name.
    .replace(/^(\d+)(.*)$/, '$2$1');

/** → `priceHistory` */
export const camel = (text) => {
  const name = pascal(text);
  return name[0].toLowerCase() + name.slice(1);
};

/** → `Price history` */
export const sentence = (text) => {
  const words = text.replaceAll('-', ' ');
  return words[0].toUpperCase() + words.slice(1);
};

/**
 * What somebody needs to open the pages of a domain whose access is
 * `permission`, such as `selling.sales.view`. Changing things takes `.manage`.
 */
export const permissionFor = (area, domain, may = 'view') =>
  `${area}.${domain}.${may}`;
