export const SIG_A = 'ui:bus-1';
export const SIG_B = 'ui:bus-2';
export const SIG_C = 'ui:bus-3';
export const SIG_D = 'ui:bus-4';

export function fnv1a(input: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

export function d(codes: readonly number[]): string {
  return codes.map((n, i) => String.fromCharCode(n ^ (42 + (i % 7)))).join('');
}
