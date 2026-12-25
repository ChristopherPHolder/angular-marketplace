export interface Credentials {
  readonly email: string;
  readonly password: string;
  /**
   * Whether to stay signed in for as long as the market allows, or only until
   * the browser closes. Missing where nobody was asked.
   */
  readonly remember?: boolean;
}
