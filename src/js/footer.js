class siteFooter extends HTMLElement {
  async connectedCallback() {
    const errorMessage = document.getElementById("error-message");
    if (this.dataset.renderd === "true") return;

    this.dataset.renderd = "true";

    try {
      const response = await fetch(
        new URL("../api/footer.json", import.meta.url),
      );

      const footerApi = await response.json();

      const footerData = footerApi[0];

      this.innerHTML = `
        <div class="bg-black p-3 mt-10">
          <div class="grid grid-cols-2 gap-2 items-center md:grid-cols-3 lg:gap-3">

            <div class="bg-[#686767] row-span-2 flex flex-col gap-3 p-3 items-start h-full rounded-2xl lg:rounded-none text-white">
              <h3 class="font-bold text-2xl">لینک های مفید</h3>

              <ul class="flex flex-col gap-3.5">
                <li class="text-lg"><a href="../project.html">نمونه کار های من</a></li>
                <li class="text-lg"><a href="./about.html">درباره من</a></li>
                <li class="text-lg"><a href="./skills.html">مهارت من</a></li>
                <li class="text-lg"><a href="#">بلاگ</a></li>
              </ul>
            </div>

            <div class="bg-[#686767] flex flex-col gap-3 p-2 rounded-2xl h-full lg:rounded-none text-white">
              <h3 class="font-bold text-lg">راه های ارتباطی</h3>

              <ul class="flex flex-col gap-3">
                <li class="flex gap-1 items-center text-lg">
                <i class="fa-solid fa-phone"></i>
                ${footerData.phone ?? ""}
                </li>

            <li class="flex gap-1 items-center text-[11px] md:text-lg">
            <i class="fa-solid fa-at"></i>
             ${footerData.email ?? ""}
              </li>
              </ul>
            </div>

            <div class="relative -left-20 top-10 bg-orange-600 h-50 w-120 rotate-30 hidden md:block xl:w-140 xl:top-10 xl:-left-50 2xl:top-20 2xl:w-100 2xl:-left-80"></div>

            <div class="bg-[#686767] flex flex-col gap-3 p-2 rounded-2xl h-full lg:rounded-none text-white">
              <h3>فضای مجازی</h3>

              <ul class="flex flex-col gap-3">
                <li class="flex gap-1 items-center text-lg">
                  <i class="fa-brands fa-telegram"></i>
                 <a href="https://t.me/kamaloio" > تلگرام</a>
                </li>

                <li class="flex gap-1 items-center text-lg">
                  <i class="fa-brands fa-instagram"></i>
                  <a href="https://www.instagram.com/awat.dev/" >اینستاگرام</a>
                </li>

                <li class="flex gap-1 items-center text-lg">
                  <i class="fa-brands fa-linkedin"></i>
                 <a href="https://www.linkedin.com/in/mohsen-salmanizadeh-b16688349/" >لینکدین</a>
                </li>
              </ul>
            </div>

          </div>
        </div>
      `;
    } catch (error) {
      errorMessage.classList.add(
        "fixed",
        "bottom-6",
        "left-6",
        "z-50",
        "flex",
        "flex-col",
        "gap-3",
        "bg-gray-900",
        "text-white",
        "p-4",
        "rounded-lg",
        "shadow-lg",
        "transition-opacity",
        "duration-300",
        "opacity-100",
        "border-2",
        "border-red-700",
      );
      if (!error.response) {
        errorMessage.textContent = "مشکلی در دریافت اطلاعات بوجود آمده است";
      } else if (error.response.status === 404) {
        errorMessage.textContent = "اطلاعات مورد نظر یافت نشد (کد 404)";
      } else if (error.response.status === 500) {
        errorMessage.textContent = "مشکلی در اتصال با سرور وجود دارد";
      } else {
        errorMessage.textContent = "سایر خطاهای پیش بینی نشده";
      }
    }
  }
}

if (!customElements.get("footer-site")) {
  customElements.define("footer-site", siteFooter);
}
