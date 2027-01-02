import {
  Config,
  ConfigProvider,
  Duration,
  Effect,
  LogLevel,
  Redacted,
  Result,
  Schema,
} from 'effect';
import { IpNetwork, NetAddress } from 'effect/net';
import {
  RENDERING_STEPS,
  Rendering,
  RenderingStep,
} from '@marketplace/core/configuration/util';
import { TrustedProxies } from '@marketplace/server/http';

const LONG_ENOUGH = 10;

const text = (name: string) =>
  Config.map(Config.String(name), (value) => value.trim());

/** Only these two words, so that nobody opens a demo with a typo. */
const flag = (name: string) =>
  Config.map(Config.Literals(['true', 'false'], name), (is) => is === 'true');

const aboveZero = (name: string) =>
  Config.schema(Schema.FiniteFromString.check(Schema.isGreaterThan(0)), name);

const names = (name: string) =>
  Config.map(Config.String(name), (value) =>
    value
      .split(',')
      .map((one) => one.trim())
      .filter(Boolean),
  );

/** `silent`, or how bad something has to be to be in the log. */
const logLevel = Config.map(
  Config.Literals(
    ['silent', 'fatal', 'error', 'warn', 'info', 'debug', 'trace'],
    'LOG_LEVEL',
  ),
  (level): LogLevel.LogLevel => LEVELS[level],
);

const LEVELS = {
  silent: 'None',
  fatal: 'Fatal',
  error: 'Error',
  warn: 'Warn',
  info: 'Info',
  debug: 'Debug',
  trace: 'Trace',
} as const;

const refuse = (message: string) =>
  Effect.fail(
    new Config.ConfigError(new ConfigProvider.SourceError({ message })),
  );

/** `true`, a number of proxies in front, or their addresses. */
const trustProxy = names('TRUST_PROXY').pipe(
  Config.mapEffect(
    (said): Effect.Effect<TrustedProxies, Config.ConfigError> => {
      const [first = 'false'] = said;
      if (first === 'true' || first === 'false') {
        return Effect.succeed(first === 'true');
      }
      if (/^\d+$/.test(first)) return Effect.succeed(Number(first));
      return Effect.forEach(said, (one) =>
        Result.match(networkOf(one), {
          onSuccess: Effect.succeed,
          onFailure: () => refuse(`TRUST_PROXY: "${one}" is no address`),
        }),
      );
    },
  ),
);

const networkOf = (address: string) =>
  address.includes('/')
    ? IpNetwork.fromString(address)
    : Result.flatMap(NetAddress.ipFromString(address), (one) =>
        IpNetwork.fromAddress(one, NetAddress.isIpv4Address(one) ? 32 : 128),
      );

const isStep = (name: string): name is RenderingStep =>
  (RENDERING_STEPS as readonly string[]).includes(name);

/** What the server does with a page, or `browser` for none of it. */
const rendering = names('RENDERING').pipe(
  Config.mapEffect((said): Effect.Effect<Rendering, Config.ConfigError> => {
    const steps = said.filter((one) => one !== 'browser');
    const unknown = steps.find((one) => !isStep(one));
    if (unknown !== undefined || (steps.length && steps.length < said.length)) {
      return refuse(
        `RENDERING: "${unknown ?? 'browser'}" doesn't go with the rest. It is "browser", or some of ${RENDERING_STEPS.join(', ')}`,
      );
    }
    return Effect.succeed({
      server: steps.includes('server'),
      streaming: steps.includes('streaming'),
      cache: steps.includes('cache'),
    });
  }),
);

const admin = Config.all({
  email: text('ADMIN_EMAIL'),
  password: Config.Redacted('ADMIN_PASSWORD'),
});

/**
 * Everything the server takes from its environment. A value that makes no sense
 * fails, so it is noticed at the start. See `docs/adopting.md`.
 */
export const environment = Config.all({
  port: Config.withDefault(Config.Port('PORT'), 4000),
  host: Config.withDefault(text('HOST'), '0.0.0.0'),
  logLevel: Config.withDefault(logLevel, LEVELS.warn),
  /** Without one, everything is forgotten when the server stops. */
  dataFile: Config.withDefault(text('DATA_FILE'), undefined),
  /** Anybody can sign in as one of the demo people. */
  isDemo: Config.withDefault(flag('DEMO'), true),
  /** Made-up people bid, buy and answer while somebody looks. */
  isLively: Config.withDefault(flag('LIVELY'), true),
  admin: Config.withDefault(admin, undefined),
  sessions: Config.all({
    length: Config.withDefault(
      Config.map(aboveZero('SESSION_HOURS'), Duration.hours),
      undefined,
    ),
    idle: Config.withDefault(
      Config.map(aboveZero('SESSION_IDLE_MINUTES'), Duration.minutes),
      undefined,
    ),
    /** Agents may work for the demo people too. Anybody is one of them. */
    agentsForShared: Config.withDefault(flag('DEMO_AGENTS'), false),
  }),
  /** Signs what agents get in with. Without one, the server makes its own and keeps it. */
  authSecret: Config.withDefault(Config.Redacted('AUTH_SECRET'), undefined),
  trustProxy: Config.withDefault(trustProxy, false),
  /** Where a page asks for its data while the server draws it. */
  ownAddress: Config.withDefault(text('INTERNAL_ORIGIN'), undefined),
  /** The addresses of the markets to serve. All of them without one. */
  markets: Config.withDefault(names('MARKETS'), undefined),
  /** A folder with a JSON file for each market of your own. */
  marketsFolder: Config.withDefault(text('MARKETS_DIR'), undefined),
  /** What happens to pages. Without it, what each market asks for. */
  rendering: Config.withDefault(rendering, undefined),
}).pipe(
  Config.mapEffect((read) => {
    if (read.authSecret && Redacted.value(read.authSecret).length < 32) {
      return refuse('AUTH_SECRET needs at least 32 characters');
    }
    // Nobody runs a demo.
    if (read.isDemo) return Effect.succeed({ ...read, admin: undefined });
    const { length } = read.admin ? Redacted.value(read.admin.password) : '';
    return length >= LONG_ENOUGH
      ? // Made-up people have no place among real ones.
        Effect.succeed({ ...read, isLively: false })
      : refuse(
          `With DEMO=false, set ADMIN_EMAIL and an ADMIN_PASSWORD of at least ${LONG_ENOUGH} characters`,
        );
  }),
);

export type Environment = Config.Success<typeof environment>;
