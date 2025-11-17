
import api from './jwt/api';

import { tokenService } from './token/tokenService';

import type {
    AuthResponse,
    LoginRequest,
    RegisterRequest,
    RefreshTokenResponse,
    User,
} from '../types/auth.types';

class AuthService {
    // Регистрация
    async register(data: RegisterRequest): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/register', data);
        return response.data;
    }

    // Авторизация
    async login(data: LoginRequest): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/auth/login', data);
        return response.data;
    }

    // Выход
    async logout(): Promise<void> {
        try {
            const refreshToken = tokenService.getRefreshToken();
            if (refreshToken) {
                await api.post('/auth/logout', { refreshToken });
            }
        } catch (error) {
            console.error('Logout error:', error);
        }
    }

    // Обновление токена
    async refreshToken(): Promise<RefreshTokenResponse> {
        const refreshToken = tokenService.getRefreshToken();

        if (!refreshToken) {
            throw new Error('No refresh token available');
        }

        const response = await api.post<RefreshTokenResponse>('/auth/refresh', {
            refreshToken,
        });

        return response.data;
    }

    // Получение текущего пользователя
    async getCurrentUser(): Promise<User> {
        const response = await api.get<User>('/auth/me');
        return response.data;
    }

    // Проверка авторизации
    isAuthenticated(): boolean {
        return tokenService.isValidToken();
    }
}

// ВАЖНО: именованный экспорт
export const authService = new AuthService();