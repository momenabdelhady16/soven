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
  await model.initCart();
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
        location.hash = "/login";
        return;
      }
      model.addToCart(e.target.closest(".btn-add-one-to-cart").dataset.id);
    } else if (e.target.closest(".btn-add-to-cart")) {
      e.preventDefault();
      if (state.auth.state !== "logged") {
        location.hash = "/login";
        return;
      }
      const quantityForm = document.querySelector("#quantity-form");
      const quant = Object.fromEntries(new FormData(quantityForm));
      model.addToCart(
        e.target.closest(".btn-add-to-cart").dataset.id,
        +quant.quantity,
      );
    } else if (e.target.closest(".btn-add-one")) {
      e.preventDefault();
      const quant = e.target.closest(".btn-add-one").dataset.value;
      model.addToCart(e.target.closest(".btn-add-one").dataset.id, +quant);
    } else if (e.target.closest(".btn-remove-one")) {
      e.preventDefault();
      const id = e.target.closest(".btn-remove-one").dataset.id;
      const item = model.getState().cart.find((i) => i.id === Number(id));
      if (item && item.quantity <= 1) {
        model.removeItem(id);
      } else {
        const quant = e.target.closest(".btn-remove-one").dataset.value;
        model.addToCart(
          e.target.closest(".btn-remove-one").dataset.id,
          +quant,
          false,
        );
      }
    } else if (e.target.closest(".btn-remove-item")) {
      e.preventDefault();
      model.removeItem(e.target.closest(".btn-remove-item").dataset.id);
    } else if (e.target.closest("#decrease-quantity")) {
      e.preventDefault();
      const quantity = document.querySelector("#quantity");
      quantity.value = Math.max(1, +quantity.value - 1);
    } else if (e.target.closest("#increase-quantity")) {
      e.preventDefault();
      const quantity = document.querySelector("#quantity");
      quantity.value = +quantity.value + 1;
    } else if (e.target.closest("#logout")) {
      e.preventDefault();
      model.logout();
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
async function refresh(model, router, view) {
  const state = model.getState();
  router.navigateTo(state.page);
  if (
    state.page === "/login" ||
    state.page === "/reset-password" ||
    state.page === "/register" ||
    state.page === "/loading" ||
    state.page === "/notfound"
  ) {
    view.render(state.page, state.auth.state);
  } else if (state.page === "/home") {
    const data = await model.getProducts();
    view.render(state.page, data, state.auth.state);
  } else if (state.page.startsWith("/product/")) {
    const data = await model.getOneProduct(state.selectedProduct);
    view.render(state.page, data, state.auth.state);
  } else if (state.page === "/cart") {
    const data = await model.prepareCart();
    view.render(state.page, data, state.auth.state);
  }
}
