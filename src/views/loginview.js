export function loginView() {
  const fromCart = sessionStorage.getItem("loginReason") === "cart";
  if (fromCart) sessionStorage.removeItem("loginReason");
  const notice = fromCart
    ? `<p role="status" class="text-sm text-[#111311] bg-emerald-100 border border-emerald-300 rounded-lg px-4 py-3">Sign in to add items to your cart</p>`
    : "";
  return `
    <main class="w-full">
      <section
        class="flex justify-center items-stretch p-[11px] w-full min-h-screen bg-[#000608] lg:bg-transparent box-border absolute z-[1000] lg:w-[52%]"
      >
        <div
          class="flex flex-col p-[24px] lg:py-[96px] gap-6 md:gap-[48px] items-center bg-[#F5F5F2] w-full box-border rounded-4xl"
        >
          <img
            src="./assets/SOVEN_logo_nav.svg"
            alt="logo"
            class="w-[200px] self-start lg:hidden "
          />

          <div class="w-[min(448px,80%)] flex flex-col gap-6 md:gap-[56px]">
            <div class="flex flex-col gap-4 md:gap-[40px]">
              <h2
                class="text-[40px] md:text-[85px] leading-[100%] text-[#111311]"
              >
                Welcome Back.
              </h2>
              <p class="text-[#5f625c] w-[90%] text-[14px]">
                Sign in to manage your cart.
              </p>
            </div>

            ${notice}
            <form class="flex flex-col gap-4 md:gap-7" id="login-form">
              <div class="flex flex-col gap-2">
                <label for="email" class="text-[#464744] text-[12px]">Email Address</label>
                <input
                  form="login-form"
                  name="email"
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  class="w-full bg-white rounded-lg border-mauve-300 border-1 p-3 focus:outline-emerald-400"
                />
              </div>

              <div class="flex flex-col gap-2">
                <label for="password" class="text-[#464744] text-[12px]">Password</label>
                <input
                  form="login-form"
                  name="password"
                  id="password"
                  type="password"
                  required
                  placeholder="Enter Your Password"
                  class="w-full bg-white rounded-lg border-mauve-300 border-1 p-3 focus:outline-emerald-400"
                />
              </div>

              <button
                id="login"
                class="w-full py-3 rounded-md text-lg font-bold mt-4 bg-[#111311] hover:bg-[#222422] text-white cursor-pointer hover:scale-[1.02] ease-in-out transition-all"
              >
                Sign In
              </button>

              <p id="form-error" role="alert" class="text-red-600 text-[13px]"></p>

              <div class="flex justify-between w-full items-center">
                <a
                  href="#/reset-password"
                  class="text-[12px] font-[600] text-[#111311] underline underline-offset-4"
                >
                  Forgot password?
                </a>
              </div>

              <div class="flex justify-between">
                <div>
                    <span class="text-md text-[#464744]">New To SOVEN?</span>
                    <a
                    href="#/register"
                    class="self-start underline underline-offset-2 text-md font-[600] cursor-pointer hover:scale-[1.01] active:scale-[0.95]"
                    >
                    Create an account
                    </a>
                </div>
                <div>
                    <span class="text-md text-[#464744]"> or </span>
                    <button
                    type="button"
                    id="guest-login"
                    class="self-start underline underline-offset-2 text-md font-[600] cursor-pointer hover:scale-[1.01] active:scale-[0.95]"
                    >
                    Log in as guest
                    </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section class="bg-[#000608] w-full h-screen">
        <img
          src="./assets/main-bg.webp"
          alt="main background"
          class="w-[50%] h-screen object-cover object-[70%] xl:object-[80%] 2xl:object-[100%] right-0 fixed"
          loading="lazy"
        />
      </section>
    </main>
  `;
}
