import { UserManager } from "@/shared/User/UserManager";
import { TokenManager } from "@/shared/Services/API/TokenManager";
import { UserStore } from "@/shared/User/UserStore";

export class RootStore {
  public UserManager: UserManager;
  public TokenManager: TokenManager;
  public UserStore: UserStore;

  constructor() {
    this.UserManager = new UserManager();
    this.TokenManager = new TokenManager();

    this.UserStore = new UserStore(this.UserManager, this.TokenManager);
  }
}
