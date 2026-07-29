import { RefreshTokenRepository } from '../../modules/authentication/repositories/refreshToken.repository.js';

export class RefreshTokenCleanupProcessor {
  constructor(private readonly refreshTokenRepository = new RefreshTokenRepository()) {}

  async TokenCleanup(refreshTokenHash: string) {
    const token = await this.refreshTokenRepository.findByTokenHash(refreshTokenHash);

    if (!token) {
      return;
    }

    await this.refreshTokenRepository.delete(token.id);
  }
}
