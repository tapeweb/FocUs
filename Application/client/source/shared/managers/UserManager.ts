export interface User {
  id: string;
  username: string;
  email: string;
}

export class UserManager {
  private user: User | null = null;

  public get currentUser(): User | null {
    return this.user;
  }

  public set(user: User): void {
    this.user = user;
  }

  public remove(): void {
    this.user = null;
  }

  public verify(): boolean {
    return this.user !== null;
  }
}
