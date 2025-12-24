import { createCookieSessionStorage } from "react-router";

export const sessionStorage = createCookieSessionStorage({
  cookie: {
    name: "__session",
    secrets: ["my-secret"],
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  },
});

export const { getSession, commitSession, destroySession } =
  sessionStorage;
