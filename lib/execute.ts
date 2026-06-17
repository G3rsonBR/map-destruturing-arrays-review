export function executeArrowFunction(fnString: string, params: unknown[]): unknown {
  const fn = new Function('return ' + fnString)()
  return fn(...params)
}
