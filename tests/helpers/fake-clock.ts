import { vi } from 'vitest'

/**
 * A copy of the app repository's tests/helpers/fake-clock.ts, carried here
 * with the tests that need it rather than depended on: it is test scaffolding,
 * not part of the SDK a module compiles against, so it is not in
 * sdk.lock.json and this repository owns it.
 */

/** Run one test action with deterministic Date/timer APIs and always restore them. */
export async function withFakeClock<T>(
  now: string | number | Date,
  run: () => T | Promise<T>
): Promise<T> {
  vi.useFakeTimers({ now: typeof now === 'string' ? new Date(now) : now })
  try {
    return await run()
  } finally {
    vi.useRealTimers()
  }
}
