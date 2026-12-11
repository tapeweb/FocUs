import { TokenManager } from "@/shared/managers/TokenManager";
import { makeAutoObservable } from "mobx";
import type {
  AuthRequestBody,
  RegisterRequestBody,
} from "@/features/Auth/types/AuthTypes";

export class AuthStore {
  private tokenManager: TokenManager;

  public isAuthenticated = false;
  public isLoading = false;

  constructor(tokenManager: TokenManager) {
    this.tokenManager = tokenManager;
    this.isAuthenticated = this.tokenManager.verify();

    makeAutoObservable(
      this,
      {},
      {
        autoBind: true,
      },
    );
  }

  public async login({ username, password }: AuthRequestBody) {
    const response = await fetch(
      `${import.meta.env.VITE_SERVICE_CLIENT_API_URL}/auth/signIn`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      },
    );

    const responseText = await response.text();

    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

    this.tokenManager.set(responseText);
    this.isAuthenticated = this.tokenManager.verify();
  }

  public async signup({ username, email, password }: RegisterRequestBody) {
    const response = await fetch(
      `${import.meta.env.VITE_SERVICE_CLIENT_API_URL}/auth/signUp`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          username: username,
          email: email,
          password: password,
        }),
      },
    );

    const responseText = await response.text();

    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    this.tokenManager.set(responseText);
    this.isAuthenticated = this.tokenManager.verify();
  }
}
