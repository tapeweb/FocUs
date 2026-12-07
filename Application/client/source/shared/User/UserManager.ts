interface UserResponseInterface {
  username: string;
  email: string;
}

export class UserManager {
  private username: string | null = null;
  private email: string | null = null;

  public set({ username, email }: UserResponseInterface): void {
    this.username = username;
    this.email = email;
  }

  public get(): UserResponseInterface | null {
    if (this.username === null || this.email === null) return null;

    return {
      username: this.username,
      email: this.email,
    };
  }

  public clear(): void {
    this.username = null;
    this.email = null;
  }
}
