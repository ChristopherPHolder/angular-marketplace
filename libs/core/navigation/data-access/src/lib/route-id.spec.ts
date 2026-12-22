import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { injectRouteId } from './route-id';

describe(injectRouteId, () => {
  it('knows the id at once, and follows it to the next one', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'orders/:id', component: Order }])],
    });
    const harness = await RouterTestingHarness.create();

    const order = await harness.navigateByUrl('/orders/demo:1', Order);
    expect(order.first).toBe('demo:1');

    await harness.navigateByUrl('/orders/demo:2', Order);
    expect(order.id()).toBe('demo:2');
  });

  @Component({ template: '' })
  class Order {
    readonly id = injectRouteId();
    readonly first = this.id();
  }
});
