// authService.ts
// Service module to handle OAuth2 login, JWT token storage, and refresh logic

import axios from 'axios';

const API_BASE_URL = '/api/v1';

interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
}

class AuthService {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;
  private tokenExpiry: number | null = null;
  private isRefreshing: boolean = false;
  private refreshSubscribers: ((token: string) => void)[] = [];

  constructor() {
    this.loadTokens();
  }

  private loadTokens() {
    this.accessToken = localStorage.getItem('access_token');
    this.refreshToken = localStorage.getItem('refresh_token');
    const expiry = localStorage.getItem('token_expiry');
    this.tokenExpiry = expiry ? parseInt(expiry, 10) : null;
  }

  private saveTokens(tokenResponse: TokenResponse) {
    this.accessToken = tokenResponse.access_token;
    this.refreshToken = tokenResponse.refresh_token;
    this.tokenExpiry = Date.now() + tokenResponse.expires_in * 1000;
    localStorage.setItem('access_token', this.accessToken);
    localStorage.setItem('refresh_token', this.refreshToken);
    localStorage.setItem('token_expiry', this.tokenExpiry.toString());
  }

  async login(username: string, password: string): Promise<void> {
    try {
      const response = await axios.post<TokenResponse>(`${API_BASE_URL}/auth/login`, { username, password });
      this.saveTokens(response.data);
    } catch (error) {
      throw new Error('Login failed');
    }
  }

  async refreshTokenIfNeeded(): Promise<string | null> {
    if (!this.refreshToken) {
      throw new Error('No refresh token available');
    }
    if (this.tokenExpiry && Date.now() > this.tokenExpiry - 60000) { // refresh 1 min before expiry
      if (this.isRefreshing) {
        return new Promise((resolve) => {
          this.refreshSubscribers.push(resolve);
        });
      }
      this.isRefreshing = true;
      try {
        const response = await axios.post<TokenResponse>(`${API_BASE_URL}/auth/refresh`, { refresh_token: this.refreshToken });
        this.saveTokens(response.data);
        this.isRefreshing = false;
        this.refreshSubscribers.forEach((callback) => callback(this.accessToken!));
        this.refreshSubscribers = [];
        return this.accessToken;
      } catch (error) {
        this.clearTokens();
        this.isRefreshing = false;
        this.refreshSubscribers = [];
        throw new Error('Token refresh failed');
      }
    }
    return this.accessToken;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  clearTokens() {
    this.accessToken = null;
    this.refreshToken = null;
    this.tokenExpiry = null;
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('token_expiry');
  }

  isAuthenticated(): boolean {
    return !!this.accessToken && (this.tokenExpiry ? Date.now() < this.tokenExpiry : false);
  }
}

const authService = new AuthService();
export default authService;
