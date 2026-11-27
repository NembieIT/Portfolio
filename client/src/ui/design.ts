export const UI_DESIGNS = ['editorial', 'classic'] as const;

export type UiDesign = (typeof UI_DESIGNS)[number];

export function isUiDesign(value: string | null): value is UiDesign {
  return value !== null && (UI_DESIGNS as readonly string[]).includes(value);
}
