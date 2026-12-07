import { makeAutoObservable } from "mobx";

export class AuthStore {
  Username: string = "";
  Password: string = "";

  constructor() {
    makeAutoObservable(this);
  }

  ChangeData(Variable: "Username" | "Password", NewValue: string) {
    this[Variable] = NewValue;
  }

  async LogInUser(): Promise<string> {
    const response = await fetch(
      `${import.meta.env.VITE_SERVICE_CLIENT_API_URL}/Auth/SignIn`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Username: this.Username,
          Password: this.Password,
        }),
      },
    );

    const ResponseText = await response.text();

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    return ResponseText;
  }
}
