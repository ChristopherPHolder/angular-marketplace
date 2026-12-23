import { AreaMarket, AreaPlugin } from '@marketplace/server/plugins';
import { checkArticle, checkGuide } from './check-article';
import { publishDue } from './publish-due';
import { tellAuthor } from './tell-author';

/** How often the clock looks for what goes online now. */
const MINUTE = 60_000;

/** Keeps words offline until somebody may read them, and puts them online in time. */
export const contentServer: AreaPlugin = async (
  app,
  { markets, listen, check },
) => {
  check('article', checkArticle);
  check('guide', checkGuide);
  listen(tellAuthor);

  /** A slow system must not make the same article go online twice. */
  const busy = new WeakSet<AreaMarket>();
  const lookAfter = async (market: AreaMarket) => {
    if (busy.has(market)) return;
    busy.add(market);
    try {
      await publishDue(market, Date.now(), (error, id) =>
        app.log.error(error, `putting ${id} online`),
      );
    } finally {
      busy.delete(market);
    }
  };
  const clock = setInterval(() => {
    for (const market of markets()) {
      lookAfter(market).catch((error: unknown) =>
        app.log.error(error, 'looking for articles to publish'),
      );
    }
  }, MINUTE);
  app.addHook('onClose', async () => clearInterval(clock));
};
