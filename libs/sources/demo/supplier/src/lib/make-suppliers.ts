import type { DemoStart } from '@marketplace/sources/demo/connection';
import {
  type Chance,
  drawLogo,
  personName,
} from '@marketplace/sources/made-up/world';
import type { Supplier } from '@marketplace/entities/supplier/model';

/** Suppliers on the first day, the same ones every time the server starts. */
export function makeSuppliers(
  demo: DemoStart,
  chance: Chance,
): readonly Supplier[] {
  const { suppliers, items } = demo.world.company;
  return suppliers.map(({ id, name, status, city, street }, index) => {
    const sold = items
      .filter(({ supplierId }) => supplierId === id)
      .map(({ listing }) => listing.categoryName);
    return {
      id,
      name,
      status,
      street,
      number: `L-${701 + index}`,
      logo: drawLogo(name, (index * 59) % 360),
      contactName: personName(100 + index),
      email: `orders@${name.toLowerCase().replace(/[^a-z]+/g, '-')}.invalid`,
      phone: `+447700901${100 + index}`,
      city: city.name,
      country: city.country,
      goods: sold.length ? [...new Set(sold)].slice(0, 4) : ['Packaging'],
      minimumOrder: demo.money(chance.between(1, 10) * 25),
      deliveryDays: chance.between(2, 21),
      paymentDays: chance.pick([14, 30, 30, 60]),
      onTime:
        status === 'blocked' ? chance.between(55, 75) : chance.between(82, 100),
      faulty:
        status === 'blocked'
          ? chance.between(9, 16)
          : Math.round(chance.mostlyLow(0, 7)),
      note: chance.happens(0.3)
        ? chance.pick([
            'Closed in August.',
            'Ask for the green list.',
            'Only takes orders by phone on Fridays.',
          ])
        : undefined,
      since: demo.at(-chance.between(30, 2_400)),
    };
  });
}
