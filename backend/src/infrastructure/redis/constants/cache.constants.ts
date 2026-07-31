export const CACHE_KEY = {
  EVENTS_LIST: 'events:list',

  EVENT: (eventId: string) => `event:${eventId}`,
};

export const CACHE_TTL = {
  FIVE_MIN: 60 * 5,

  TEN_MIN: 60 * 10,
};
