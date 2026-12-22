import { auth } from "../config/firebase.js";
import * as authService from "../services/authservice.js";
import * as cartService from "../services/cartservice.js";
import * as productsService from "../services/productsservice.js";
import * as escapeHtml from "../utils/escapehtml.js";

const state = {
  page: "/",
  auth: { state: "checking", user: null },
  cart: [],
  cartCount: 0,
  selectedProduct: "",
};
const listeners = new Set();

export const subscribe = (fn) => {
  listeners.add(fn);
};
export function getState() {
  return { ...state };
}

export function setState(input) {
  const inputKeys = Object.keys(input);
  const newState = {};
  inputKeys.forEach((key) => {
    if (!Object.hasOwn(state, key)) return;
    if (key === "auth") {
      if (
        state.auth.state !== input.auth.state ||
        state.auth.user !== input.auth.user
      ) {
        newState.auth = input.auth;
      }
    } else if (key === "cart") {
      const oldCart = new Map(state.cart.map((i) => [i.id, i.quantity]));
      const newCart = input.cart.filter((i) => +i.quantity > 0);

      const changed =
        newCart.length !== state.cart.length ||
        newCart.some((item) => +oldCart.get(item.id) !== +item.quantity);
      if (changed) {
        newState.cart = newCart.map((item) => {
          return { id: item.id, quantity: item.quantity };
        });
        newState.cartCount = newState.cart.reduce(
          (sum, item) => sum + Number(item.quantity),
          0,
        );
      }
    } else {
      if (state[key] !== input[key]) newState[key] = input[key];
    }
  });

  if (Object.keys(newState).length > 0) {
    if (newState.page?.startsWith("/product/")) {
      newState.selectedProduct = newState.page.split("/")[2];
    }
    Object.assign(state, newState);
    listeners.forEach((fn) => fn());
  } else return;
}

export async function login({ email, password }) {
  await authService.signInUser(email, password);
}
export function loginAsGuest() {
  return login({ email: "guest@a.com", password: "guest1" });
}
export async function register({ email, password }) {
  await authService.createUser(email, password);
}
export async function resetPassword(email) {
  await authService.sendPasswordResetEmail(email);
}
export async function logout() {
  return authService.signOutUser();
}
let productsCache = null;
const productCache = new Map();

export async function getProducts() {
  if (productsCache) return productsCache;
  const data = escapeHtml.escapeDeep(await productsService.getAllProducts());
  productsCache = data;
  data.forEach((product) => {
    productCache.set(String(product.id), product);
  });
  return data;
}

export async function getCart() {
  const uid = getState().auth.user;
  return cartService.getCartItems(uid);
}
export async function getOneProduct(id) {
  const key = String(id);
  if (productCache.has(key)) return productCache.get(key);
  const data = escapeHtml.escapeDeep(await productsService.getOneProduct(id));
  productCache.set(key, data);
  return data;
}
export async function prepareCart() {
  const metadata = await state.cart;
  const data = await Promise.all(
    metadata.map((item) => getOneProduct(item.id)),
  );
  const metaMap = new Map();
  metadata.forEach((item) => {
    metaMap.set(item.id, item.quantity);
  });
  return [data, metaMap];
}
export async function initCart() {
  if (state.auth.state === "logged" && state.auth.user !== null) {
    const data = await cartService.getCartItems(state.auth.user);
    setState({ cart: data });
  }
}

export async function addToCart(productId, quantity = 1, add = true) {
  if (!state.auth.user) {
    throw new Error("Not Logged");
  }
  if (add) {
    const { stock } = await getOneProduct(productId);
    const current = Number(
      state.cart.find((i) => i.id === Number(productId))?.quantity ?? 0,
    );
    const added = Math.max(0, Math.min(quantity, stock - current));
    if (added > 0) {
      await cartService.addToCart(state.auth.user, productId, true, added);
      await initCart();
    }
    return { added, stock };
  }
  await cartService.addToCart(state.auth.user, productId, false, quantity);
  await initCart();
}

export async function setQuantity(productId, quantity) {
  if (!state.auth.user) {
    throw new Error("Not Logged");
  }
  const { stock } = await getOneProduct(productId);
  const saved = Math.min(quantity, stock);
  await cartService.setQuantity(state.auth.user, productId, saved);
  await initCart();
  return { saved, stock };
}

export async function removeItem(productId) {
  await cartService.removeFromCart(state.auth.user, productId);
  await initCart();
}

export async function clearCart() {
  await cartService.clearCart(state.auth.user);
  await initCart();
}
