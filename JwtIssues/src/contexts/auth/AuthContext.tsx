import { createContext, useEffect, useLayoutEffect, useState } from "react";
import type { User } from "../../models/User";
import { AccountService } from "../../api/accounts";
import { api } from "../../api/api";

type AuthContextType = {
  accessToken: string | undefined;
  user: User | undefined;
  isLoading: boolean;
  isError: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

type Props = { children: React.ReactNode };

export const AuthProvider = ({ children }: Props) => {
  const [accessToken, setAccessToken] = useState<string | undefined>();
  const [user, setUser] = useState<User | undefined>();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);

  useEffect(() => {
    const accesTokenInterceptor = api.interceptors.request.use((config) => {
      config.headers.Authorization = accessToken
        ? `Bearer ${accessToken}`
        : config.headers.Authorization;

      return config;
    });

    return () => {
      api.interceptors.response.eject(accesTokenInterceptor);
    };
  }, [accessToken]);

  useLayoutEffect(() => {
    const refreshInterceptor = api.interceptors.response.use(
      (config) => config,
      async (error) => {
        if (error.response.status === 401) {
          const originalRequest = error.config;

          try {
            const response = await AccountService.refresh();

            setAccessToken(response.data.result!.accessToken);
            setUser({
              email: response.data.result!.email,
              id: response.data.result!.userId,
            } as User);

            originalRequest.headers.Authorization = `Bearer ${
              response.data.result!.accessToken
            }`;

            return api(originalRequest);
          } catch {
            setAccessToken(undefined);
          }
        }

        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.response.eject(refreshInterceptor);
    };
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const response = await AccountService.login(email, password);
      setAccessToken(response.data.result!.accessToken);
      setUser({
        email: response.data.result!.email,
        id: response.data.result!.userId,
      } as User);
      setIsLoading(false);
    } catch {
      setIsLoading(false);
      setIsError(true);
      console.log("something happened in login method)))))))))))))))))))))))");
    }
  };

  // не тестил
  const logout = async () => {
    try {
      await AccountService.logout();
      setAccessToken(undefined);
      setUser(undefined);
    } catch {
      setIsError(true);
    }
  };

  return (
    <AuthContext.Provider
      value={{ accessToken, user, login, logout, isLoading, isError }}
    >
      {children}
    </AuthContext.Provider>
  );
};
