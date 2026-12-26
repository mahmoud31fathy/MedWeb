/** The server runs on UTC, so event times name their zone. Egypt's summer time is handled too. */
export const formatEventTime = (value: Date | string) =>
  new Date(value).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Cairo' });
