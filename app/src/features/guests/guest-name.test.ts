import { expect, it } from 'vitest';
import { isCompleteName } from './guest-name';

// The same accept and reject cases as supabase/functions/messenger-concierge/name-rule.test.ts. All names are invented.
it.each(['Ben Cruz', 'Ma. Elizabeth Reyes', 'Maria dela Cruz', 'Maria De La Cruz', 'Juan D. Reyes', 'Anna Uy', 'Cruz, Ben', 'Ben Cruz Jr.', 'BEN CRUZ'])('complete: %s', (n) => {
  expect(isCompleteName(n)).toBe(true);
});

it.each(['Ben', 'Juan D.', 'Ma. Elizabeth', 'Ma Elizabeth', 'Dela Cruz', 'Juan dela', 'Ben Jr.', 'Mr. Ben', 'Ben C', 'Messenger guest', 'Airbnb Guest', 'Ben Here', 'Got It', '', null, undefined])('not complete: %s', (n) => {
  expect(isCompleteName(n)).toBe(false);
});
