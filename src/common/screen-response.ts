// Screen contracts are separate from profile and internal query envelopes.
export type ScreenSection = { status: 'ok' | 'unavailable'; code?: string }
export function screenResponse<T>(
  _ctx: { requestId: string },
  data: T,
  sections: Record<string, ScreenSection> = {},
): { data: T; unavailable?: Record<string, string> } {
  const unavailable = Object.fromEntries(
    Object.entries(sections)
      .filter(([, value]) => value.status === 'unavailable')
      .map(([key, value]) => [key, value.code ?? 'UNAVAILABLE']),
  )
  return { data, ...(Object.keys(unavailable).length ? { unavailable } : {}) }
}
export function failedSections(result: {
  unavailable?: Record<string, string>
}): Record<string, ScreenSection> {
  return Object.fromEntries(
    Object.entries(result.unavailable ?? {}).map(([key, code]) => [
      key,
      { status: 'unavailable', code },
    ]),
  )
}
