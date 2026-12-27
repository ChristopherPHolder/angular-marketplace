/** Answers with a file of the app, as the browser would get it. */
export interface Assets {
  fetch(request: Request | URL | string): Promise<Response>;
}

/** A statement of D1 with its values. */
export interface Statement {
  bind(...values: readonly (string | number | null)[]): Statement;
}

/** The database of Cloudflare: SQLite that answers over the network. */
export interface Database {
  prepare(sql: string): Statement;
  /** All of them or none, and one way there and back. */
  batch<Row>(
    statements: readonly Statement[],
  ): Promise<readonly { readonly results: readonly Row[] }[]>;
}

/** Everything `cloudflare.config.ts` binds. Its texts are in the environment. */
export interface Bindings {
  readonly ASSETS: Assets;
  readonly DATA: Database;
  readonly NG_ALLOWED_HOSTS?: string;
}
