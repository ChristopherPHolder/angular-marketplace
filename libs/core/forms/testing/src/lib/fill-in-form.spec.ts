import { screen } from '@testing-library/dom';
import { fillInForm } from './fill-in-form';

describe(fillInForm, () => {
  it('answers each kind of question', async () => {
    showForm(`
      <label for="rooms">Rooms <span>(optional)</span></label>
      <input id="rooms" type="number" value="1" />
      <label for="heating">Heating</label>
      <select id="heating"><option>Gas</option><option>Heat pump</option></select>
      <span id="extras">Extras</span>
      <div role="group" aria-labelledby="extras">
        <label><input type="checkbox" name="extras" value="lift" /> Lift</label>
        <label><input type="checkbox" name="extras" value="pool" /> Pool</label>
      </div>
      <label><input type="checkbox" name="balcony" checked /> Balcony</label>
    `);

    await fillInForm({
      Rooms: 3,
      Heating: 'Heat pump',
      Extras: ['Pool'],
      Balcony: false,
    });

    expect(screen.getByLabelText(/Rooms/)).toMatchObject({ value: '3' });
    expect(screen.getByLabelText('Heating')).toMatchObject({
      value: 'Heat pump',
    });
    expect(screen.getByLabelText('Lift')).toMatchObject({ checked: false });
    expect(screen.getByLabelText('Pool')).toMatchObject({ checked: true });
    expect(screen.getByLabelText('Balcony')).toMatchObject({ checked: false });
  });

  it('says which question is missing', async () => {
    showForm('<label>Rooms <input /></label>');

    await expect(fillInForm({ Bathrooms: 2 })).rejects.toThrow('Bathrooms');
  });

  function showForm(html: string) {
    document.body.innerHTML = `<form>${html}</form>`;
    onTestFinished(() => document.body.replaceChildren());
  }
});
