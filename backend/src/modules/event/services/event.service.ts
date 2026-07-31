import { AppError } from '../../../errors/appErrors.js';
import { CACHE_KEY, CACHE_TTL } from '../../../infrastructure/redis/constants/cache.constants.js';
import { redisService } from '../../../infrastructure/redis/services/redis.service.js';
import { buildEventsListCacheKey } from '../../../infrastructure/redis/utils/eventCache.util.js';
import { EventRepository } from '../repositories/event.respository.js';
import { CreateEventDTO, EventFilterDTO, UpdateEventDTO } from '../types/event.type.js';

export class EventService {
  constructor(private readonly eventRepository = new EventRepository()) {}

  async create(dto: CreateEventDTO, organizerId: string) {
    const response = await this.eventRepository.create({
      title: dto.title,
      description: dto.description,
      startTime: dto.startTime,
      endTime: dto.endTime,
      organizer: {
        connect: {
          id: organizerId,
        },
      },
      city: {
        connect: {
          id: dto.cityId,
        },
      },
      venue: {
        connect: {
          id: dto.venueId,
        },
      },
    });

    await redisService.del(CACHE_KEY.EVENT(response.id));
    await redisService.deleteByPattern(CACHE_KEY.EVENTS_LIST + ':*');

    return response;
  }

  async getAll(dto: EventFilterDTO) {
    const cacheKey = buildEventsListCacheKey(dto);

    const cacheValue = await redisService.get(cacheKey);
    if (cacheValue) {
      return cacheValue;
    }

    const { events, total } = await this.eventRepository.findAll(dto);
    const response = {
      events,
      pagination: {
        page: dto.page,
        limit: dto.limit,
        total,
        totalPages: Math.ceil(total / dto.limit),
        hasNext: dto.page * dto.limit < total,
        hasPrevious: dto.page > 1,
      },
    };

    if (!response.events.length) {
      throw new AppError(404, 'Events not found');
    }

    await redisService.set(cacheKey, response, CACHE_TTL.FIVE_MIN);

    return response;
  }

  async get(id: string) {
    const cacheKey = CACHE_KEY.EVENT(id);

    const cacheValue = await redisService.get(cacheKey);
    if (cacheValue) {
      return cacheValue;
    }

    const response = await this.eventRepository.findById(id);

    if (!response) {
      throw new AppError(404, 'Event not found');
    }
    await redisService.set(cacheKey, response, CACHE_TTL.TEN_MIN);

    return response;
  }

  async update(id: string, dto: UpdateEventDTO) {
    const response = await this.eventRepository.update(id, dto);

    await redisService.del(CACHE_KEY.EVENT(response.id));
    await redisService.deleteByPattern(CACHE_KEY.EVENTS_LIST + ':*');

    return response;
  }

  async delete(id: string) {
    const response = await this.eventRepository.delete(id);

    await redisService.del(CACHE_KEY.EVENT(response.id));
    await redisService.deleteByPattern(CACHE_KEY.EVENTS_LIST + ':*');

    return response;
  }
}
