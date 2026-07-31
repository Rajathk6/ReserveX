import logger from '../../config/logger.js';
import { RefreshTokenRepository } from '../../modules/authentication/repositories/refreshToken.repository.js';

export class RefreshTokenCleanupProcessor {
  constructor(private readonly refreshTokenRepository = new RefreshTokenRepository()) {}

  async TokenCleanup(refreshTokenHash: string) {
    const token = await this.refreshTokenRepository.findByTokenHash(refreshTokenHash);

    if (!token) {
      return;
    }

    try {
      await this.refreshTokenRepository.delete(token.id);
    } catch (error) {
      logger.error(error);
      throw error;
    }
  }
}
