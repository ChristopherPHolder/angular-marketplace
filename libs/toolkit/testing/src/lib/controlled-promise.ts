export interface ControlledPromise<Value> {
  readonly promise: Promise<Value>;
  readonly resolve: (value: Value | PromiseLike<Value>) => void;
  readonly reject: (reason?: unknown) => void;
}

/** Stays open until the test says so, to look at what shows while something loads. */
export function controlledPromise<Value = void>(): ControlledPromise<Value> {
  let resolve!: ControlledPromise<Value>['resolve'];
  let reject!: ControlledPromise<Value>['reject'];
  const promise = new Promise<Value>((resolveIt, rejectIt) => {
    resolve = resolveIt;
    reject = rejectIt;
  });
  return { promise, resolve, reject };
}
