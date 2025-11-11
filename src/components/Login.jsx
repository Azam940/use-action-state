import { useActionState } from "react";
import { loginAction } from "../actions/loginAction";

export default function Login() {
  const [state, formAction, isPending] = useActionState(loginAction, {});

  return (
    <form action={formAction} className="card">
      <h2>Login</h2>

      <input name="username" placeholder="Username" />
      <input name="password" type="password" placeholder="Password" />

      <button disabled={isPending}>
        {isPending ? "Yuklanmoqda..." : "Kirish"}
      </button>

      {state?.error && <p style={{ color: "red" }}>{state.error}</p>}
      {state?.success && <p style={{ color: "green" }}>Muvaffaqiyatli!</p>}
    </form>
  );
}
