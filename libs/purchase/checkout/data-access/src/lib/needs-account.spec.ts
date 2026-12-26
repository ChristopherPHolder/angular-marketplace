import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { CheckoutRules } from '@marketplace/core/configuration/util';
import { needsAccount } from './needs-account';

@Component({ template: '' })
class Page {}

describe(needsAccount, () => {
  it.each([
    ['/checkout', {}, false],
    ['/checkout', { guests: false }, true],
    ['/checkout?offerId=demo:7', {}, true],
    ['/checkout?bidId=demo:7', {}, true],
  ])('of %s where the rules are %o is %s', async (url, checkout, expected) => {
    expect(await answerFor(url, checkout)).toBe(expected);
  });

  async function answerFor(
    url: string,
    checkout: CheckoutRules,
  ): Promise<boolean | undefined> {
    let answer: boolean | undefined;
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ selling: { checkout } }),
        provideRouter([
          {
            path: 'checkout',
            component: Page,
            canActivate: [() => Boolean((answer = needsAccount())) || true],
          },
        ]),
      ],
    });
    await TestBed.inject(Router).navigateByUrl(url);
    return answer;
  }
});
