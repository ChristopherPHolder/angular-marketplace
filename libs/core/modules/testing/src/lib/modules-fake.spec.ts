import { computed } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Modules } from '@marketplace/core/modules/util';
import { ModulesFake, provideModulesFake } from './modules-fake';

describe(ModulesFake, () => {
  it('switches on only what the test says', () => {
    const { modules } = createModules();

    expect(modules.isOn('purchase/bag')).toBe(true);
    expect(modules.isOn('purchase/offers')).toBe(false);
  });

  it('is reactive, like the real one', () => {
    const { modules, fake } = createModules();
    const hasBag = computed(() => modules.isOn('purchase/bag'));
    expect(hasBag()).toBe(true);

    fake.switchOnOnly('purchase/offers');

    expect(hasBag()).toBe(false);
  });

  function createModules() {
    TestBed.configureTestingModule({
      providers: [provideModulesFake('purchase/bag')],
    });
    return {
      modules: TestBed.inject(Modules),
      fake: TestBed.inject(ModulesFake),
    };
  }
});
