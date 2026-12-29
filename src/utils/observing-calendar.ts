const hour = 3_600_000;

// The peak time is an estimate. Keep the event visible during the six hours
// immediately following the peak, as on the original homepage.
export function isUpcoming(peakUtc: string, now: number) {
  return Date.parse(peakUtc) + 6 * hour >= now;
}

export function upcoming<T extends {peakUtc: string}>(events: readonly T[], now: number) {
  return events.filter(event => isUpcoming(event.peakUtc, now))
    .sort((a, b) => Date.parse(a.peakUtc) - Date.parse(b.peakUtc));
}

export function eventClock(locale: string, timeZone?: string) {
  const day = new Intl.DateTimeFormat(locale, { day: '2-digit', timeZone });
  const month = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short', timeZone });
  const time = new Intl.DateTimeFormat(locale, {
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone, timeZoneName: 'shortOffset',
  });
  const full = new Intl.DateTimeFormat(locale, {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
    hourCycle: 'h23', timeZone, timeZoneName: 'shortOffset',
  });
  return (iso: string) => {
    const date = new Date(iso);
    const parts = time.formatToParts(date);
    const zone = timeZone === 'UTC' ? 'UTC' : parts.find(part => part.type === 'timeZoneName')?.value;
    return {
      day: day.formatToParts(date).find(part => part.type === 'day')!.value,
      month: month.format(date),
      time: parts.filter(part => part.type !== 'timeZoneName').map(p => p.value).join('').trim(),
      zone, full: full.format(date),
    };
  };
}
