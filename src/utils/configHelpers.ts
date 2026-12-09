export function isConfiguredValue(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('[') && trimmed.endsWith(']')) return false;
  return true;
}

export function isValidHttpUrl(value: string | undefined | null): boolean {
  if (!isConfiguredValue(value)) return false;
  try {
    const parsed = new URL(value as string);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' || (value as string).startsWith('/');
  } catch {
    return (value as string).startsWith('/');
  }
}

export function isValidEmail(value: string | undefined | null): boolean {
  if (!isConfiguredValue(value)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value as string).trim());
}
