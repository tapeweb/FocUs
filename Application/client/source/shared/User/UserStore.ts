import { action, makeObservable, observable } from "mobx";
import { UserManager } from "@/shared/User/UserManager";
import { TokenManager } from "@/shared/Services/API/TokenManager";

interface UserResponseInterface {
  username: string;
  email: string;
}

export class UserStore {
  public isLoading: boolean = false;

  private UserManager: UserManager;
  private TokenManager: TokenManager;

  constructor(UserManager: UserManager, TokenManager: TokenManager) {
    this.UserManager = UserManager;
    this.TokenManager = TokenManager;

    makeObservable(this, {
      isLoading: observable,
      getUser: action,
      clearUser: action,
    });
  }

  public async getUser(): Promise<void> {
    this.isLoading = true;

    const response = await fetch(
      `${import.meta.env.VITE_SERVICE_CLIENT_API_URL}/userRelation/select`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.TokenManager.get()}`,
        },
      },
    );

    if (response.status === 401 || response.status === 403) {
      this.TokenManager.clear();
      this.UserManager.clear();

      throw new Error("Unathorized");
    }

    if (!response.ok) {
      this.TokenManager.clear();
      this.UserManager.clear();
    }

    const user: UserResponseInterface = await response.json();

    this.UserManager.set(user);

    this.isLoading = false;
  }

  public clearUser(): void {
    this.UserManager.clear();
  }
}
