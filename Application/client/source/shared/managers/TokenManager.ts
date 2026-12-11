export class TokenManager {
  private accessToken: string | null = localStorage.getItem("accessToken");

  public get(): string | null {
    return this.accessToken;
  }

  public set(token: string): void {
    this.accessToken = token;
    localStorage.setItem("accessToken", token);
  }

  public remove(): void {
    this.accessToken = null;
    localStorage.removeItem("accessToken");
  }

  public verify(): boolean {
    return this.accessToken !== null;
  }
}
