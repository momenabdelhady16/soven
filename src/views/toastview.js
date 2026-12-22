export function toastView(message) {
  return `<div role="status" class="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#111311] text-[#f5f5f2] text-sm px-4 py-2 rounded-xl shadow-lg z-50">${message}</div>`;
}
