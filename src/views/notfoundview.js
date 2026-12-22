export function notFoundView() {
  return `
    <section class="min-h-screen py-[150px] bg-[#F5F5F2] px-5 md:px-10 lg:px-[80px] xl:px-[150px] flex flex-col items-center justify-center gap-6 text-center">
      <h1 class="text-[48px] font-semibold text-[#111311] leading-[110%]">Page not found</h1>
      <p class="text-[#5f625c] text-[14px]">The page you are looking for doesn't exist.</p>
      <a href="#/home" class="bg-[#111311] text-[#f5f5f2] font-semibold px-6 py-3 rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all ease-in-out">Go Home</a>
    </section>
  `;
}
