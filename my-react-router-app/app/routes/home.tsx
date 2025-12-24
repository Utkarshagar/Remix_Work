import type { Route } from "react-router";

import { Link } from "react-router";



export default function Home() {
  return (
    <>
    

      <div style={{ marginTop: 20 }}>
        <Link to="/login">Login</Link>
        {" | "}
        <Link to="/signup">Signup</Link>
      </div>
    </>
  );
}
