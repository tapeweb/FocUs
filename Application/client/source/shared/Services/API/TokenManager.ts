export class TokenManager {
  private accessToken: string | null = null;

  public set(Token: string): void {
    this.accessToken = Token;
  }

  public get(): string | null {
    return this.accessToken;
  }

  public clear(): void {
    this.accessToken = null;
  }
}
