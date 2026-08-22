const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export const normalizeUtcISOString = (value: string): string | undefined => {
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? undefined : new Date(timestamp).toISOString();
};

export const dateInputToUtcISOString = (value: string): string | undefined => {
  const match = DATE_ONLY_PATTERN.exec(value);
  if (!match) return undefined;

  const [, yearValue, monthValue, dayValue] = match;
  const year = Number(yearValue);
  const month = Number(monthValue);
  const day = Number(dayValue);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return undefined;
  }

  return date.toISOString();
};

export const utcISOStringToDateInput = (value?: string): string => {
  if (!value) return "";
  return normalizeUtcISOString(value)?.slice(0, 10) ?? "";
};
