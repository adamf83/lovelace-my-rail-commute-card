/**
 * Injectable clock. Production code calls clock.now(); the demo page and
 * tests replace it to freeze or shift time for deterministic output.
 */
export const clock = {
  now: () => new Date(),
};
