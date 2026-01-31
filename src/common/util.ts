declare global {
  type Debug<T> = { [K in keyof T]: T[K] };
}

export type Property<T> = T extends object
  ? T extends (infer U)[]
    ? U
    : T[keyof T]
  : never;
