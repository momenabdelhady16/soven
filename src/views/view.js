import * as model from "../model/model.js";
import * as cartView from "./cartview.js";
import * as forgetView from "./forgetview.js";
import * as homeView from "./homeview.js";
import * as loginView from "./loginview.js";
import * as notFoundView from "./notfoundview.js";
import * as registerView from "./registerview.js";
import * as toastView from "./toastview.js";

const app = document.querySelector("#app");
const toastRoot = document.querySelector("#toast-root");
let toastTimer;

export function showToast(message) {
  clearTimeout(toastTimer);
  toastRoot.innerHTML = toastView.toastView(message);
  toastTimer = setTimeout(() => {
    toastRoot.innerHTML = "";
  }, 3000);
}

export function render(page, data, authState) {
  const hm = [];
  const nav = navbar(authState);
  const foot = footer();
  if (page === "/home") {
    hm.push(nav);
    hm.push(homeView.homeView(data, model.getState().cart));
    hm.push(foot);
    app.innerHTML = hm.join();
  } else if (page === "/cart") {
    hm.push(nav);
    hm.push(cartView.cartView(data));
    hm.push(foot);
    app.innerHTML = hm.join("");
  } else if (page.startsWith("/product/")) {
    hm.push(nav);
    hm.push(homeView.onePageProduct(data, model.getState().cart));
    hm.push(footer());
    app.innerHTML = hm.join("");
    window.scrollTo(top);
  } else if (page === "/login") {
    app.innerHTML = loginView.loginView();
  } else if (page === "/register") {
    app.innerHTML = registerView.registerView();
  } else if (page === "/reset-password") {
    app.innerHTML = forgetView.forgetView();
  } else if (page === "/notfound") {
    app.innerHTML = notFoundView.notFoundView();
  }
}

export function renderLoading(authState) {
  app.innerHTML = `${navbar(authState)}
    <div class="min-h-screen bg-[#F5F5F2] flex items-center justify-center" role="status" aria-label="Loading">
      <div class="w-10 h-10 rounded-full border-4 border-gray-300 border-t-[#111311] animate-spin"></div>
    </div>`;
}

export function renderError(authState, title = "Couldn't load products") {
  app.innerHTML = `${navbar(authState)}
    <section class="min-h-screen py-[150px] bg-[#F5F5F2] px-5 md:px-10 lg:px-[80px] xl:px-[150px] flex flex-col items-center justify-center gap-6 text-center">
      <h1 class="text-[48px] font-semibold text-[#111311] leading-[110%]">${title}</h1>
      <button type="button" id="retry-load" class="bg-[#111311] text-[#f5f5f2] font-semibold px-6 py-3 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all ease-in-out cursor-pointer">Try again</button>
    </section>`;
}

function navbar(authState) {
  const cartCount = model.getState().cartCount;
  let logIco;
  if (authState === "logged")
    logIco = `<li><a id="logout" href="#/home" aria-label="Sign out"><i aria-hidden="true" class="fa-solid fa-arrow-right-from-bracket text-[24px] cursor-pointer hover:scale-[1.1] transition-all ease-in-out" "=""></i></a></li>`;
  else logIco = `<li><a href="#/login" aria-label="Sign in"><i aria-hidden="true" class="fa-solid fa-user text-[24px] cursor-pointer hover:scale-[1.1] transition-all ease-in-out" "=""></i></a></li>`;
  return `
              <nav
                class="py-[20px] px-[36px] bg-[#F5F5F2] w-full flex justify-between items-center shadow-lg fixed top-0 border-be-1 border-b-gray-300"
              >
                <a href="#/home">
                  <img
                    src="/assets/SOVEN_logo_nav.svg"
                    alt="logo"
                    class="w-[200px]"
                  />
                </a>
                <ul class="flex justify-end gap-6">
                  <li><a href="#/cart" aria-label="Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}" class="relative inline-block"><i aria-hidden="true" class="fa-solid fa-basket-shopping cursor-pointer hover:scale-[1.1] transition-all ease-in-out text-[24px] "></i><span class="absolute -top-2 -right-3 min-w-5 h-5 px-1 rounded-full bg-emerald-400 text-[11px] font-bold flex items-center justify-center">${cartCount}</span></a></li>
                  ${logIco}
                </ul>
              </nav>
  `;
}
function footer() {
  return `<footer class="mt-auto bg-[#111311] text-[#eee] px-5 md:px-10 lg:px-[80px] xl:px-[150px] pt-[50px] flex flex-col gap-4">
              <div class="flex justify-between items-center flex-col-reverse md:flex-row h-50 md:h-auto">
                <div class="flex flex-col gap-6">
                  <div class="flex flex-col text-[30px] md:text-[32px] leading-[115%] text-center md:text-left">
                    <span>Everyday things.</span>
                    <span class="text-emerald-400">Anything but ordinary.</span>
                  </div>
                  <span class="text-[12px] text-[#888a85]">Home, style, tech, and more. One thoughtful place to shop.</span>
                </div>
                <a href="#/home"><Img class="w-50 md:w-55 self-start" src="/assets/SOVEN_logo_nav_dark.svg" alt="logo" width={} height={} /></a>
              </div>
              <div class=" mt-4 border-t border-mist-800 py-5 text-center text-[#777a74]">
                <p> © 2026 Copyrights</p>
              </div>

          </footer>`;
}
