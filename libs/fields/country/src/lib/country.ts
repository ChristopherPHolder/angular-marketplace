/** Two letters make a flag. Windows shows the letters instead. */
export function flagOf(code: string): string {
  return code.replace(/./g, (letter) =>
    String.fromCodePoint(127397 + letter.charCodeAt(0)),
  );
}
