export function cartView([data, metaMap]) {
  let [rows, total] = fillInRows(data, metaMap);
  const totalUnits = [...metaMap.values()].reduce(
    (sum, qty) => sum + Number(qty),
    0,
  );
  const unitLabel = totalUnits === 1 ? "item" : "items";
  const content =
    data.length === 0
      ? `
                   <div class="bg-gray-50 border border-gray-300 rounded-2xl p-10 flex flex-col items-center gap-4 text-center">
                        <p class="text-[20px] text-gray-800">Your cart is empty</p>
                        <a href="#/home" class="bg-[#111311] text-[#f5f5f2] font-semibold px-6 py-3 rounded-xl hover:scale-[1.01] active:scale-[0.98] transition-all">Browse products</a>
                   </div>`
      : `
                   <div class="flex flex-col lg:flex-row items-stretch lg:items-start gap-6">
                        <div class="w-full lg:flex-1 min-w-0 flex flex-col gap-4">
                            <table class="block lg:table w-full text-left lg:table-fixed">
                                <thead class="hidden lg:table-header-group">
                                    <tr class="border-b-1 border-gray-400 *:pb-3 text-gray-500" >
                                        <th class="w-44">Product</th>
                                        <th></th>
                                        <th class="w-40">Quantity</th>
                                        <th class="w-28">Total</th>
                                    </tr>
                                </thead>
                                <tbody class="flex flex-col gap-4 lg:table-row-group">
                                    ${rows}
                                </tbody>
                            </table>
                            <button type="button" id="clear-cart" class="w-fit text-sm text-gray-500 underline hover:text-[#111311] cursor-pointer">Clear cart</button>
                        </div>
                        <div class="bg-gray-200 w-full lg:w-1/4 h-full flex flex-col gap-4 p-6 rounded-2xl">
                            <h2 class="text-[20px] text-gray-900 ">The good stuff, summed up.</h2>
                            <div class="border-y-1 border-gray-300 py-4 flex justify-between gap-2">
                                <p class="text-[13px] text-gray-500">Subtotal (${totalUnits} ${unitLabel})</p>
                                <span class="text-gray-800 text-[14px]">$${total.toFixed(2)}</span>
                            </div>
                            <div class="flex justify-between gap-2 flex-wrap">
                                <div>
                                    <p>Item total</p>
                                    <span class="text-gray-500 text-[12px]">USD · Before taxes</span>
                                </div>
                                <span class="text-[24px]">$${total.toFixed(2)}</span>
                            </div>
                            <button disabled class="bg-[#111311] text-gray-50 font-semibold p-3 rounded-xl opacity-50 cursor-not-allowed transition-all ease-in-out">Checkout unavailable</button>
                        </div>
                   </div>`;
  return `
                <section class="py-[150px]  bg-[#F5F5F2] px-5 md:px-10 lg:px-[80px] xl:px-[150px] flex flex-col gap-8">
                   <div class="flex flex-col gap-5">
                        <h1 class="text-[48px] flex flex-col leading-[110%]">
                            <span class="font-semibold">Your everyday,</span>
                            <span class="font-500 text-gray-500">coming together.</span>
                        </h1>
                        <p class="text-gray-500 text-[14px]">${totalUnits} ${unitLabel} in your cart. A little less, but a little better.</p>
                   </div>
                   ${content}
                </section>
    `;
}
function totalPrice(data) {
  const result = data.reduce((acc, item) => (acc += item.price), 0);
  return result;
}
function fillInRows(data, metaMap) {
  let totalPrices = 0;
  data.forEach((item) => {
    item.quantityInCart = metaMap.get(item.id);
  });
  const formatedRows = data
    .map((item) => {
      totalPrices = totalPrices + item.price * item.quantityInCart;
      return `
        <tr class="grid grid-cols-[auto_1fr] items-center p-4 rounded-2xl bg-gray-50 border border-gray-300 lg:table-row lg:p-0 lg:rounded-none lg:bg-transparent lg:border-0 lg:border-t-1 lg:border-gray-300">
            <td class="pb-4 pr-4 lg:p-0 lg:pr-6 lg:table-cell">
                <Img class="w-24 h-24 rounded-lg lg:w-full lg:h-40 lg:rounded-none object-cover object-center" src="${item.thumbnail}" alt="${item.title}"/>
            </td>
            <td class="pb-4 min-w-0 lg:p-0 lg:table-cell lg:h-full">
                <div class="flex flex-col lg:mx-4">
                    <span class="my-1 lg:my-2 text-[12px] text-gray-500">${item.category}</span>
                    <p class="text-[16px] lg:text-[20px] font-500 break-words">${item.title}</p>
                    <span class="mt-1 lg:mt-2 mb-1 text-gray-500">$${item.price} each</span>
                    <button type="button" data-id="${item.id}" class="btn-remove-item w-fit text-gray-500 underline hover:cursor-pointer">Remove all</button>
                </div>
            </td>
            <td class="pt-4 border-t border-gray-200 lg:p-0 lg:border-0 lg:table-cell">
                <div class="bg-gray-50 border-gray-300 border-1 text-[#444a44] w-28 lg:w-33 rounded-xl focus-within:outline-emerald-400 focus-within:outline-1 flex lg:mr-6" >
                    <button type="button" data-id = "${item.id}" data-value=1 aria-label="Decrease quantity of ${item.title}" class="btn-remove-one cursor-pointer text-[18px] px-2">-</button>
                    <input type="number" data-id="${item.id}" min="1" aria-label="Quantity for ${item.title}" class="cart-quantity w-full min-w-0 focus:outline-0 p-2" value="${item.quantityInCart}"/>
                    <button type="button" data-id = "${item.id}" data-value=1 ${item.quantityInCart >= item.stock ? "disabled" : ""} aria-label="Increase quantity of ${item.title}" class="btn-add-one cursor-pointer text-[18px] px-2 disabled:opacity-50 disabled:cursor-not-allowed">+</button>
                </div>
            </td>
            <td class="pt-4 border-t border-gray-200 text-right self-stretch flex items-center justify-end lg:p-0 lg:border-0 lg:text-left lg:table-cell text-[18px] font-semibold lg:mr-4">$${(item.price * item.quantityInCart).toFixed(2)}</td>
        </tr>
    `;
    })
    .join("");
  return [formatedRows, totalPrices];
}
