declare global {
  type Debug<T> = { [K in keyof T]: T[K] };
}

export type Property<T> = T extends object
  ? T extends (infer U)[]
    ? U
    : T[keyof T]
  : never;

export const intersperse = <T>(array: T[], element: T): T[] =>
  array
    .map((x, i) => (i > 0 ? ([element, x] as const) : ([x] as const)))
    .flat();
