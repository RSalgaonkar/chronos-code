export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export function truncateMiddle(value: string, left = 7, right = 7) {
  if (value.length <= left + right + 3) return value;
  return `${value.slice(0, left)}...${value.slice(-right)}`;
}