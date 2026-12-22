export function registerView() {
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
                        Create Account.
                        </h2>
                        <p
                        class="text-[#5f625c] w-[90%] text-[14px]"
                        >
                        Sign up to start managing your cart.
                        </p>
                    </div>
                    <form class="flex flex-col gap-4 md:gap-7" id="register-form">
                        <div class="flex flex-col gap-2">
                        <label for="email" class="text-[#464744] text-[12px]">Email Address</label>
                        <input form="register-form" name="email" id="email" type="email" placeholder="you@example.com" class="w-full bg-white rounded-lg border-mauve-300 border-1 p-3 focus:outline-emerald-400"/>
                        </div>
                        <div class="flex flex-col gap-2">
                        <label for="password" class="text-[#464744] text-[12px]">Password</label>
                        <input form="register-form" name="password" id="password" type="password" placeholder="Enter Your Password" class="w-full bg-white rounded-lg border-mauve-300 border-1 p-3 focus:outline-emerald-400"/>
                        </div>
                        <button id="register" class="w-full py-3 rounded-md text-lg font-bold mt-4 bg-[#111311] hover:bg-[#222422] text-white cursor-pointer hover:scale-[1.02] ease-in-out transition-all">Create Account</button>
                        <p id="form-error" role="alert" class="text-red-600 text-[13px]"></p>
                        <div class="flex justify-center gap-1">
                        <span class="text-[12px] text-[#464744]">Already have an account?</span>
                        <a href="#/login" class="text-[12px] font-[600] underline underline-offset-4">Sign In</a>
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
