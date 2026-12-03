/** All dummy data is dated relative to "now" so the demo always looks fresh. */
export const NOW = new Date(Math.floor(Date.now() / 3600_000) * 3600_000)
export const ago = (hours: number) => new Date(NOW.getTime() - hours * 3600_000).toISOString()
export const ahead = (days: number) => new Date(NOW.getTime() + days * 86400_000).toISOString()
