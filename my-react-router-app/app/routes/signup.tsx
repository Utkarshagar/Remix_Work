import { Form, useActionData, redirect } from "react-router";
import type { ActionFunction } from "react-router";
import { users } from "../data/users.server";

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();

  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "All fields required" };
  }

  if (users[username]) {
    return { error: "User already exists" };
  }

  // ✅ SAVE CREDENTIALS
  users[username] = password;

  return redirect("/login");
};

export default function Signup() {
  const data = useActionData<typeof action>();

  return (
    <div>
      <h2>Signup</h2>

      {/* {data?.error && <p style={{ color: "red" }}>{data.error}</p>} */}

      <Form method="post">
        <input name="username" placeholder="Username" />
        <input name="password" type="password" placeholder="Password" />
        <button type="submit">Signup</button>
      </Form>
    </div>
  );
}
