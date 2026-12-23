/** Where the people of support work. */
export default {
  name: 'support-tool',
  what: 'the support tool',
  about: 'Where support answers: tickets, and the threads that belong to them.',
  style: { names: 'snake', date: 'iso', picture: 'address' },
  dialect: {
    about:
      'Lists are bare lists: where the next page is stands in the `Link` header, as in many\n * older systems.',
    address: 'https://support.invalid/api/v2',
    headers: 'Authorization: `Basic ${btoa(`${this.reach.key}:x`)}`',
    sentHeaders: "{ authorization: `Basic ${btoa('secret:x')}` }",
    pageSize: 40,
    all: `const found: RECORD[] = [];
    let path: string | undefined = \`\${this.path(resource)}?per_page=40\`;
    while (path) {
      const response = await this.send('GET', path);
      found.push(...((await response.json()) as readonly RECORD[]));
      path = nextIn(response.headers.get('Link'));
    }
    return found;`,
    top: `
/** \`<https://…?page=3>; rel="next"\`, as a path of ours. */
function nextIn(link: string | null): string | undefined {
  const [, address] = /<([^>]+)>;\\s*rel="next"/.exec(link ?? '') ?? [];
  return address?.replace(ADDRESS, '');
}`,
    waitFor: "Number(response.headers.get('Retry-After') ?? 60) * 1000",
    busyHeaders: "{ 'Retry-After': '10' }",
    waited: '10000',
    problemType: '{ description?: string }',
    problem: 'answer.description',
    allowed:
      "request.headers.get('Authorization') === `Basic ${btoa(`${DEMO_KEY}:x`)}`",
    refusal: '{ description: message }',
    page: `const size = Number(url.searchParams.get('per_page') ?? 40);
  const page = Number(url.searchParams.get('page') ?? 1);
  const next = new URL(url);
  next.searchParams.set('page', String(page + 1));
  const isLast = page * size >= rows.length;
  return Response.json(rows.slice((page - 1) * size, page * size), {
    headers: isLast ? {} : { Link: \`<\${next}>; rel="next"\` },
  });`,
    emptyPage: 'Response.json([])',
  },
  resources: [
    {
      entity: 'case',
      path: 'tickets',
      record: 'Ticket',
      prefix: 'T',
      about: 'Something support has to solve.',
      big: true,
      cannot: ['remove'],
      renames: {
        number: 'display_id',
        text: 'description',
        topic: 'category',
        openedById: 'requester_ref',
        openedByName: 'requester_name',
        assigneeId: 'agent_ref',
        assigneeName: 'agent_name',
        conversationId: 'thread_id',
        conversationName: 'thread_subject',
        satisfaction: 'csat',
        openedAt: 'created_at',
        updatedAt: 'updated_at',
        answerBy: 'due_at',
      },
      values: {
        status: { waiting: 'pending', solved: 'resolved' },
        priority: { normal: 'medium', urgent: 'high' },
      },
      over: '80',
      idOf: '`T${index + 1}`',
      weights: {
        priority: { normal: 6, low: 2, urgent: 1 },
        status: { new: 2, open: 4, waiting: 2, solved: 3, closed: 2 },
      },
      before: 'const [subject, text, topic] = chance.pick(ABOUT);',
      constants: `const ABOUT = [
  ['I can’t sign in', 'I tried it twice and get the same message.', 'account'],
  ['Where is my refund?', 'It was announced last week, but nothing arrived.', 'payment'],
  ['How do I change my address?', 'I moved, and my order is still on its way.', 'order'],
  ['My listing is gone', 'It was online yesterday, and today it isn’t.', 'listing'],
] as const;`,
      seed: {
        number: '`C-${500 + index}`',
        subject: 'subject',
        text: 'text',
        topic: 'topic',
        assigneeId: "chance.happens(0.8) ? 'demo:3' : undefined",
        conversationId:
          'chance.happens(0.6) ? world.conversations[index % world.conversations.length].id : undefined',
        updatedAt: 'at(-chance.between(0, 19))',
        openedAt: 'at(-chance.between(20, 90))',
      },
      fresh: { number: '`C-${numberIn(id)}`' },
    },
    {
      entity: 'conversation',
      path: 'threads',
      record: 'Thread',
      prefix: 'H',
      about: 'What was written back and forth.',
      cannot: ['remove'],
      renames: {
        startedById: 'requester_ref',
        startedByName: 'requester_name',
        withId: 'agent_ref',
        withName: 'agent_name',
        listingId: 'product_ref',
        listingName: 'product_name',
        kind: 'channel',
        messages: 'entries',
        unread: 'unread_count',
        lastMessageAt: 'last_reply_at',
        'messages.authorId': 'author_ref',
        'messages.authorName': 'author_name',
        'messages.text': 'body',
        'messages.sentAt': 'created_at',
      },
      values: {
        kind: {
          private: 'direct',
          support: 'help_center',
          forum: 'community',
          assistant: 'bot',
        },
        status: { blocked: 'spam' },
      },
      over: 'world.conversations',
      item: 'conversation',
      idOf: '`H${index + 1}`',
      weights: {
        kind: { support: 8, assistant: 1 },
        status: { open: 5, archived: 2 },
      },
      before:
        'const asking = world.somebody(chance);\n    const days = chance.between(1, 20);',
      seed: {
        subject: 'conversation.name',
        startedById: 'asking.id',
        withId: "'demo:3'",
        listingId: 'undefined as string | undefined',
        lastMessageAt: 'at(1 - days)',
        messages:
          "['Hello! Can you help me with this?', 'Of course. I am looking into it.'].map((text, step) => ({ id: String(step + 1), authorId: step ? 'demo:3' : asking.id, authorName: step ? 'Noor Vale' : asking.name, text, sentAt: at(step - days) }))",
      },
      fresh: { lastMessageAt: 'at(0)' },
    },
  ],
};
