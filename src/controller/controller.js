export async function initController({
  model,
  view,
  router,
  authService,
  cartService,
  productsService,
  controller,
  escapeHtml,
}) {
  model.setState(router.router(model.getState().auth.state));
  model.subscribe(async () => await refresh(model, router, view));
  const onUpdateError = () => view.showToast("Couldn't update, try again");
  try {
    await model.initCart();
  } catch {
    view.showToast("Couldn't load your cart");
  }
  const app = document.querySelector("#app");
  await refresh(model, router, view);

  app.addEventListener("click", (e) => {
    const state = model.getState();
    if (e.target.closest("#login")) {
      const loginForm = e.target.closest("#login-form");
      e.preventDefault();
      if (!loginForm.reportValidity()) return;
      const input = Object.fromEntries(new FormData(loginForm));
      model.login(input).catch((error) => {
        const formError = document.querySelector("#form-error");
        formError.textContent =
          error.code === "auth/invalid-credential"
            ? "Wrong email or password"
            : "Sign in failed, try again";
      });
    } else if (e.target.closest("#guest-login")) {
      e.preventDefault();
      model.loginAsGuest().catch((error) => {
        const formError = document.querySelector("#form-error");
        formError.textContent =
          error.code === "auth/invalid-credential"
            ? "Wrong email or password"
            : "Sign in failed, try again";
      });
    } else if (e.target.closest("#register")) {
      const registerForm = e.target.closest("#register-form");
      e.preventDefault();
      const input = Object.fromEntries(new FormData(registerForm));
      model.register(input).catch((error) => {
        const formError = document.querySelector("#form-error");
        if (error.code === "auth/email-already-in-use") {
          formError.textContent = "Email already in use";
        } else if (error.code === "auth/weak-password") {
          formError.textContent = "Password is too weak";
        } else {
          formError.textContent = "Registration failed, try again";
        }
      });
    } else if (e.target.closest("#reset")) {
      const resetForm = e.target.closest("#reset-form");
      e.preventDefault();
      const { email } = Object.fromEntries(new FormData(resetForm));
      const formMessage = document.querySelector("#form-message");
      model
        .resetPassword(email)
        .then(() => {
          formMessage.textContent =
            "If an account exists, a reset link was sent";
        })
        .catch(() => {
          formMessage.textContent = "Could not send the link, check the email";
        });
    } else if (e.target.closest(".btn-add-one-to-cart")) {
      e.preventDefault();
      if (state.auth.state !== "logged") {
        sessionStorage.setItem("loginReason", "cart");
        location.hash = "/login";
        return;
      }
      const btn = e.target.closest(".btn-add-one-to-cart");
      addWithFeedback(model, view, btn, btn.dataset.id, 1, true);
    } else if (e.target.closest(".btn-add-to-cart")) {
      e.preventDefault();
      if (state.auth.state !== "logged") {
        sessionStorage.setItem("loginReason", "cart");
        location.hash = "/login";
        return;
      }
      const quantityForm = document.querySelector("#quantity-form");
      if (!quantityForm.reportValidity()) return;
      const quant = Object.fromEntries(new FormData(quantityForm));
      const btn = e.target.closest(".btn-add-to-cart");
      addWithFeedback(model, view, btn, btn.dataset.id, +quant.quantity, true);
    } else if (e.target.closest(".btn-add-one")) {
      e.preventDefault();
      const btn = e.target.closest(".btn-add-one");
      const quant = btn.dataset.value;
      addWithFeedback(model, view, btn, btn.dataset.id, +quant);
    } else if (e.target.closest(".btn-remove-one")) {
      e.preventDefault();
      const id = e.target.closest(".btn-remove-one").dataset.id;
      const item = model.getState().cart.find((i) => i.id === Number(id));
      if (item && item.quantity <= 1) {
        model.removeItem(id).catch(onUpdateError);
      } else {
        const quant = e.target.closest(".btn-remove-one").dataset.value;
        model
          .addToCart(
            e.target.closest(".btn-remove-one").dataset.id,
            +quant,
            false,
          )
          .catch(onUpdateError);
      }
    } else if (e.target.closest(".btn-remove-item")) {
      e.preventDefault();
      model
        .removeItem(e.target.closest(".btn-remove-item").dataset.id)
        .catch(onUpdateError);
    } else if (e.target.closest("#clear-cart")) {
      e.preventDefault();
      model.clearCart().catch(onUpdateError);
    } else if (e.target.closest("#decrease-quantity")) {
      e.preventDefault();
      const quantity = document.querySelector("#quantity");
      quantity.value = Math.max(1, +quantity.value - 1);
    } else if (e.target.closest("#increase-quantity")) {
      e.preventDefault();
      const quantity = document.querySelector("#quantity");
      const max = Number(quantity.dataset.max);
      quantity.value = Math.max(1, Math.min(max, +quantity.value + 1));
    } else if (e.target.closest("#retry-load")) {
      e.preventDefault();
      refresh(model, router, view);
    } else if (e.target.closest("#logout")) {
      e.preventDefault();
      model.logout();
    }
  });

  app.addEventListener("change", async (e) => {
    const input = e.target.closest(".cart-quantity");
    if (!input) return;
    const id = input.dataset.id;
    const current = model.getState().cart.find((i) => i.id === Number(id));
    const raw = input.value.trim();
    const value = Number(raw);
    if (!raw || !Number.isInteger(value) || value < 1) {
      if (current) input.value = current.quantity;
      return;
    }
    try {
      const { saved, stock } = await model.setQuantity(id, value);
      if (value > stock) {
        input.value = saved;
        view.showToast(`Only ${stock} in stock`);
      }
    } catch {
      if (current) input.value = current.quantity;
      onUpdateError();
    }
  });

  window.addEventListener("hashchange", () => {
    const state = model.getState();
    const recentPath = router.router(state.auth.state);
    model.setState(recentPath);
  });

  authService.onAuthStateChanged(async (res) => {
    const auth = {
      state: res ? "logged" : "notLogged",
      user: res ? res.uid : null,
    };
    const current = model.getState().auth;
    if (auth.user === current.user && auth.state === current.state) return;
    const page = router.router(auth.state);
    model.setState({ auth, page: page.page, cart: [] });
    if (auth.user) {
      await model.initCart();
    }
  });
}
let lastRenderedPage = null;

async function refresh(model, router, view) {
  const state = model.getState();
  router.navigateTo(state.page);
  const isAsyncPage =
    state.page === "/home" ||
    state.page.startsWith("/product/") ||
    state.page === "/cart";
  if (isAsyncPage && state.page !== lastRenderedPage) {
    view.renderLoading(state.auth.state);
  }
  try {
    if (
      state.page === "/login" ||
      state.page === "/reset-password" ||
      state.page === "/register" ||
      state.page === "/loading" ||
      state.page === "/notfound"
    ) {
      view.render(state.page, state.auth.state);
      lastRenderedPage = state.page;
    } else if (state.page === "/home") {
      const data = await model.getProducts();
      if (model.getState().page !== state.page) return;
      view.render(state.page, data, state.auth.state);
      lastRenderedPage = state.page;
    } else if (state.page.startsWith("/product/")) {
      const data = await model.getOneProduct(state.selectedProduct);
      if (model.getState().page !== state.page) return;
      view.render(state.page, data, state.auth.state);
      lastRenderedPage = state.page;
    } else if (state.page === "/cart") {
      const data = await model.prepareCart();
      if (model.getState().page !== state.page) return;
      view.render(state.page, data, state.auth.state);
      lastRenderedPage = state.page;
    }
  } catch {
    if (model.getState().page !== state.page) return;
    view.renderError(
      state.auth.state,
      state.page === "/cart" ? "Couldn't load your cart" : undefined,
    );
  }
}

async function addWithFeedback(
  model,
  view,
  button,
  productId,
  quantity,
  showAddingText = false,
) {
  const originalText = button.textContent;
  button.disabled = true;
  if (showAddingText) button.textContent = "Adding...";
  try {
    const { added, stock } = await model.addToCart(productId, quantity);
    view.showToast(
      added < quantity ? `Only ${stock} in stock` : "Added to cart",
    );
  } catch {
    view.showToast("Couldn't add, try again");
  } finally {
    button.disabled = false;
    if (showAddingText) button.textContent = originalText;
  }
}
