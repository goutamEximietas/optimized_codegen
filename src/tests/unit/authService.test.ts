import authService from '../../services/authService';
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('AuthService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('login stores tokens on success', async () => {
    const tokenResponse = {
      access_token: 'access123',
      refresh_token: 'refresh123',
      expires_in: 3600,
    };
    mockedAxios.post.mockResolvedValue({ data: tokenResponse });

    await authService.login('user', 'pass');

    expect(localStorage.getItem('access_token')).toBe('access123');
    expect(localStorage.getItem('refresh_token')).toBe('refresh123');
  });

  test('refreshTokenIfNeeded refreshes token if expired', async () => {
    const tokenResponse = {
      access_token: 'newAccess',
      refresh_token: 'newRefresh',
      expires_in: 3600,
    };
    localStorage.setItem('refresh_token', 'refresh123');
    localStorage.setItem('token_expiry', (Date.now() - 1000).toString());
    mockedAxios.post.mockResolvedValue({ data: tokenResponse });

    const token = await authService.refreshTokenIfNeeded();
    expect(token).toBe('newAccess');
  });

  test('refreshTokenIfNeeded returns current token if not expired', async () => {
    localStorage.setItem('access_token', 'access123');
    localStorage.setItem('refresh_token', 'refresh123');
    localStorage.setItem('token_expiry', (Date.now() + 60000).toString());

    const token = await authService.refreshTokenIfNeeded();
    expect(token).toBe('access123');
  });

  test('refreshTokenIfNeeded throws error if no refresh token', async () => {
    localStorage.removeItem('refresh_token');
    await expect(authService.refreshTokenIfNeeded()).rejects.toThrow('No refresh token available');
  });
});
