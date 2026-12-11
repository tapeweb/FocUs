import { TokenManager } from "@/shared/managers/TokenManager";
import { UserManager, type User } from "@/shared/managers/UserManager";
import { makeAutoObservable, runInAction } from "mobx";

export class UserStore {
  private userManager: UserManager;
  private tokenManager: TokenManager;

  public isLoading: boolean = false;

  constructor(userManager: UserManager, tokenManager: TokenManager) {
    this.userManager = userManager;
    this.tokenManager = tokenManager;

    makeAutoObservable(this, {}, { autoBind: true });
  }

  public async get(): Promise<void> {
    const token = this.tokenManager.get();
    if (!token) throw new Error("User is not authenticated.");

    this.isLoading = true;

    const response = await fetch(
      `${import.meta.env.VITE_SERVICE_CLIENT_API_URL}/userRelation/select`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (response.status === 401) {
      this.tokenManager.remove();
      this.userManager.remove();
    }
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

    const user: User = await response.json();
    runInAction(() => {
      this.userManager.set(user);

      this.isLoading = false;
    });
  }
}
