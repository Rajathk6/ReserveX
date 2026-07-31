import { EventFilterDTO } from '../../../modules/event/types/event.type.js';

export function buildEventsListCacheKey(dto: EventFilterDTO): string {
  const params = new URLSearchParams();

  Object.entries(dto)
    .filter(([, value]) => value !== undefined && value !== null)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([key, value]) => {
      params.append(key, String(value));
    });

  return `events:list:${params.toString()}`;
}
