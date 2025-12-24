import { Form, useActionData, redirect } from "react-router";
import type { ActionFunction } from "react-router";
import { users } from "../data/users.server";
import { getSession, commitSession } from "../server/session.server";

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();

  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  // ✅ CHECK CREDENTIALS
  if (users[username] !== password) {
    return { error: "Invalid username or password" };
  }

  // ✅ CREATE SESSION
  const session = await getSession(request.headers.get("Cookie"));
  session.set("user", username);

  return redirect("/dashboard", {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
};

export default function Login() {
  const data = useActionData<typeof action>();

  return (
    <div>
      <h2>Login</h2>

      {/* {data?.error && <p style={{ color: "red" }}>{data.error}</p>} */}

      <Form method="post">
        <input name="username" placeholder="Username" />
        <input name="password" type="password" placeholder="Password" />
        <button type="submit">Login</button>
      </Form>
    </div>
  );
}
