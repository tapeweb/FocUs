import { AuthStore } from "@/features/Auth/stores/AuthStore";
import { UserStore } from "@/features/User/stores/UserStore";

import { TokenManager } from "@/shared/managers/TokenManager";
import { UserManager } from "@/shared/managers/UserManager";

export class RootStore {
  public readonly TokenManager: TokenManager;
  public readonly UserManager: UserManager;

  public readonly AuthStore: AuthStore;
  public readonly UserStore: UserStore;

  constructor() {
    this.TokenManager = new TokenManager();
    this.UserManager = new UserManager();

    this.AuthStore = new AuthStore(this.TokenManager);

    this.UserStore = new UserStore(this.UserManager, this.TokenManager);
  }
}
