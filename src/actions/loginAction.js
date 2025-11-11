export async function loginAction(prevState, formData) {
  const username = formData.get("username");
  const password = formData.get("password");

  await new Promise(res => setTimeout(res, 1000));

  if (username !== "azam" || password !== "123") {
    return { error: "Login yoki parol noto‘g‘ri!" };
  }

  return { success: true };
}
