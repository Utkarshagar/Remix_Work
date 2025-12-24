import { redirect } from "react-router";
import { getSession } from "../server/session.server";

export async function loader({ request }: { request: Request }) {
  const session = await getSession(request.headers.get("Cookie"));

  if (!session.get("user")) {
    throw redirect("/login");
  }

  return null;
}

export default function Dashboard() {
  return <div>
    <h2>Welcome to Dashboard 🎉</h2>
  <h1>what are  you doing</h1>

  </div>
  
}
