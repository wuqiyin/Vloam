/** Literal types from `as const` bases would reject translated strings. */
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T;

/** Same shape as `T`, every key required, literals widened. */
type DeepWiden<T> = T extends readonly (infer U)[]
  ? readonly DeepWiden<U>[]
  : T extends Record<string, unknown>
    ? { [K in keyof T]: DeepWiden<T[K]> }
    : Widen<T>;

/**
 * Partial of `T` that recurses into objects. Arrays are replaced wholesale, so
 * an array override has to list every item.
 */
export type DeepPartial<T> = T extends readonly (infer U)[]
  ? readonly DeepWiden<U>[]
  : T extends Record<string, unknown>
    ? { [K in keyof T]?: DeepPartial<T[K]> }
    : Widen<T>;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Merges `override` onto `base`, recursing into plain objects. Arrays and
 * primitives from `override` replace the base value; `undefined` is ignored so
 * untranslated keys fall back to the base bundle.
 */
export function deepMerge<T extends Record<string, unknown>>(
  base: T,
  override: DeepPartial<T>,
): T {
  const result: Record<string, unknown> = { ...base };

  for (const [key, value] of Object.entries((override ?? {}) as Record<string, unknown>)) {
    if (value === undefined) continue;
    const current = result[key];
    result[key] =
      isPlainObject(current) && isPlainObject(value)
        ? deepMerge(current, value as DeepPartial<typeof current>)
        : value;
  }

  return result as T;
}
