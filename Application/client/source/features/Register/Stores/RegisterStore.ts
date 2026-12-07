import { makeAutoObservable } from "mobx";

export class RegisterStore {
  Username: string = "";
  Email: string = "";
  Password: string = "";

  constructor() {
    makeAutoObservable(this);
  }

  ChangeData(Variable: "Username" | "Password" | "Email", NewValue: string) {
    this[Variable] = NewValue;
  }

  async SignUpUser() {
    const response = await fetch(
      `${import.meta.env.VITE_SERVICE_CLIENT_API_URL}/Auth/SignUp`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          Username: this.Username,
          Email: this.Email,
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
