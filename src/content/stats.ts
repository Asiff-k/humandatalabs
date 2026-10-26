export type Stat = { value: string; label: string; placeholder: boolean };

/** Stats stay hidden until real, approved numbers exist. */
export const statsBand = { enabled: false, items: [] as Stat[] };
