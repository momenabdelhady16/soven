import { setState } from "./model/model.js";
const routes = [
  { path: /^\/home$/ },
  { path: /^\/login$/ },
  { path: /^\/register$/ },
  { path: /^\/reset-password$/ },
  { path: /^\/notfound$/ },
  { path: /^\/product\/(\d+)$/ },
  { path: /^\/cart$/ },
  { path: /^\/loading$/ },
];
export const router = (authState) => {
  const recentPath = [];
  let endPoint = location.hash.slice(1);
  if (
    endPoint &&
    endPoint !== "/login" &&
    endPoint !== "/register" &&
    endPoint !== "/reset-password" &&
    endPoint !== "/loading"
  ) {
    sessionStorage.setItem("lastPath", endPoint);
  }
  if (authState === "checking") {
    recentPath.push("/loading");
    return { page: recentPath.join() };
  } else if (authState === "notLogged" && endPoint === "/cart") {
    recentPath.push(`/login`);
    return { page: recentPath.join() };
  } else if (authState === "logged") {
    if (endPoint === "/login" || endPoint === "/register") {
      const lastPath = sessionStorage.getItem("lastPath");
      sessionStorage.removeItem("lastPath");
      recentPath.push(lastPath || "/home");
      return { page: recentPath.join() };
    }
    if (endPoint === "/reset-password") {
      recentPath.push(`/home`);
      return { page: recentPath.join() };
    }
  }
  if (!endPoint || endPoint === '/') endPoint = "/home";
  routes.forEach((route) => {
    endPoint.match(route.path)
      ? recentPath.push(endPoint.match(route.path)[0])
      : null;
  });
  if (!recentPath.length) {
    recentPath.push("/notfound");
  }
  return { page: recentPath.join() };
};
export function navigateTo(path) {
  if (location.hash === `#${path}`) return;
  location.replace(`#${path}`);
}
