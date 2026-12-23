/** What matters most about each of them, like ../entities/looks.mjs. */

export const FINANCE_AUCTION_LOOKS = {
  'ledger-account': {
    subtitle: 'code',
    amount: 'balance',
    facts: ['kind', 'entries'],
    text: 'note',
    usual: 'open',
    highlight: {
      template: `<span class="line muted">{{ '{count} entries' | text: { count: $.entries } }}</span>`,
    },
  },
  'ledger-entry': {
    subtitle: 'accountName',
    amount: 'amount',
    facts: ['bookedOn', 'side', 'receipt'],
    moment: 'bookedOn',
    usual: 'posted',
    highlight: {
      uses: ['signedAmount'],
      code: 'protected readonly signed = computed(() => signedAmount(this.ledgerEntry()));',
      template: `<span class="line" [class.good]="signed().amount > 0">{{ signed().amount }} {{ signed().currency }}</span>`,
    },
  },
  'bank-transaction': {
    subtitle: 'purpose',
    amount: 'amount',
    facts: ['bookedAt', 'method', 'account'],
    moment: 'bookedAt',
    highlight: {
      uses: ['isMoneyIn'],
      code: 'protected readonly incoming = computed(() => isMoneyIn(this.bankTransaction()));',
      template: `<span class="line" [class.good]="incoming()">{{ (incoming() ? 'Money in' : 'Money out') | text }}</span>`,
    },
  },
  'auction-sale': {
    image: 'cover',
    subtitle: 'city',
    amount: 'total',
    facts: ['startsAt', 'kind', 'lots'],
    text: 'about',
    moment: 'startsAt',
    highlight: {
      template: `<span class="line muted">{{ '{count} lots' | text: { count: $.lots } }}</span>`,
    },
  },
  consignment: {
    subtitle: 'consignorName',
    amount: 'estimate',
    facts: ['pieces', 'commission', 'receivedAt'],
    text: 'description',
    moment: 'receivedAt',
    highlight: {
      template: `<span class="line muted">{{ '{count} pieces' | text: { count: $.pieces } }}</span>`,
    },
  },
  lot: {
    image: 'picture',
    subtitle: 'saleName',
    amount: 'startingPrice',
    facts: ['number', 'closesAt', 'bids'],
    text: 'description',
    moment: 'closesAt',
    highlight: {
      uses: ['nextLotBid'],
      code: 'protected readonly next = computed(() => nextLotBid(this.lot()));',
      template: `<span class="line">{{ 'Next bid' | text }}: {{ next().amount }} {{ next().currency }}</span>`,
    },
  },
  bidder: {
    subtitle: 'userName',
    amount: 'limit',
    facts: ['way', 'saleName', 'won'],
    moment: 'registeredAt',
    usual: 'approved',
    highlight: {
      template: `@if ($.depositPaid) {
<span class="line good"><ds-icon name="shield" [size]="18" /> {{ 'Deposit paid' | text }}</span>
}`,
    },
  },
  'marketing-campaign': {
    image: 'picture',
    subtitle: 'subject',
    amount: 'budget',
    facts: ['channel', 'audience', 'startsAt'],
    text: 'message',
    moment: 'startsAt',
    highlight: {
      uses: ['openRate'],
      code: 'protected readonly rate = computed(() => openRate(this.marketingCampaign()));',
      template: `<span class="line muted">{{ '{percent} % opened' | text: { percent: rate() } }}</span>`,
    },
  },
  partner: {
    avatar: 'logo',
    subtitle: 'city',
    amount: 'earned',
    facts: ['kind', 'level', 'orders'],
    text: 'about',
    moment: 'joinedAt',
    highlight: {
      uses: ['owedTo'],
      code: 'protected readonly owed = computed(() => owedTo(this.partner()));',
      template: `@if (owed(); as owed) {
  <span class="line muted">{{ 'Not paid yet' | text }}: {{ owed.amount }} {{ owed.currency }}</span>
}`,
    },
  },
};
