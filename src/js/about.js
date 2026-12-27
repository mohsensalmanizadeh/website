// import header
import "../js/header.js";

// import footer
import "../js/footer.js";

// get elements
const aboutMe = document.getElementById("about-me");
const stats = document.getElementById("stats");
const myApproach = document.getElementById("my-approach");
const support = document.getElementById("support");
const errorMessage = document.getElementById("error-message");

const showError = (message) => {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
};

const getAbout = async () => {
  try {
    const response = await fetch(new URL("../api/about.json", import.meta.url));

    // fetch does not throw on 404/500, so check the status manually
    if (!response.ok) {
      const httpError = new Error("HTTP error");
      httpError.status = response.status;
      throw httpError;
    }

    const data = await response.json();

    renderHeroSection(data.hero);
    renderStats(data.stats);
    renderMyApproach(data.approach);
    renderSupport(data.cta);
  } catch (error) {
    if (error.status === 404) {
      showError("اطلاعات مورد نظر یافت نشد (کد 404)");
    } else if (error.status === 500) {
      showError("مشکلی در اتصال با سرور وجود دارد");
    } else if (error.status) {
      showError("خطای پیش‌بینی‌نشده‌ای رخ داد");
    } else {
      showError("مشکلی در دریافت اطلاعات به وجود آمده است");
    }
  }
};

const renderHeroSection = ({
  title,
  subtitle,
  description,
  image,
  imageAlt,
  button,
}) => {
  aboutMe.innerHTML = `
    <div class="md:basis-2/3">
      <h1 class="font-bold text-2xl mb-3 lg:text-4xl">${title}</h1>
      <p class="font-bold text-gray-700 text-xl mb-4 lg:text-2xl">${subtitle}</p>
      <p class="leading-8 text-gray-700 mb-6 max-w-prose">${description}</p>
      <a
        href="${button.link}"
        class="inline-flex items-center gap-2 bg-black text-white font-bold text-lg px-6 py-4 rounded-2xl"
      >
        ${button.text}
        <i class="fa fa-arrow-left" aria-hidden="true"></i>
      </a>
    </div>

    <div class="order-first flex justify-center md:order-0 md:basis-1/3 md:justify-end">
      <img
        src="${image}"
        alt="${imageAlt}"
        width="288"
        height="288"
        class="w-48 h-48 rounded-full object-cover md:w-72 md:h-72"
      />
    </div>
  `;
};

const renderStats = (items) => {
  stats.innerHTML = `
    <div class="grid gap-3 sm:grid-cols-3">
      ${items
        .map(
          ({ value, label }) => `
        <div class="bg-black text-white rounded-2xl p-6">
          <p class="font-bold text-xl">${value}</p>
          <p class="text-gray-300">${label}</p>
        </div>`,
        )
        .join("")}
    </div>
  `;
};

const renderMyApproach = ({ title, description, items }) => {
  myApproach.innerHTML = `
    <h2 class="font-bold text-2xl mb-4">${title}</h2>
    <p class="mb-8">${description}</p>
    <div class="grid gap-3 md:grid-cols-3">
      ${items
        .map(
          (item) => `
        <article class="bg-black text-white rounded-2xl p-6">
          <div class="flex items-center gap-3 mb-4">
            <span class="grid place-items-center w-10 h-10 rounded-full bg-neutral-800 shrink-0">
              <i class="${item.icon}" aria-hidden="true"></i>
            </span>
            <h3 class="font-bold text-lg">${item.title}</h3>
          </div>
          <p class="leading-8 text-gray-300">${item.description}</p>
        </article>`,
        )
        .join("")}
    </div>
  `;
};

const renderSupport = ({ title, description, button }) => {
  support.innerHTML = `
    <div class="bg-black text-white p-8 rounded-2xl flex flex-col items-center gap-8 md:p-12 md:flex-row md:justify-between">
      <div class="flex flex-col gap-4 text-center md:basis-2/3 md:text-right">
        <h2 class="font-bold text-2xl">${title}</h2>
        <p class="leading-8">${description}</p>
      </div>
      <a
        href="${button.link}"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center justify-center gap-2 bg-neutral-600 hover:bg-neutral-500 py-3 px-6 rounded-2xl w-full md:w-auto"
      >
        ${button.text}
        <i class="fa fa-arrow-left" aria-hidden="true"></i>
      </a>
    </div>
  `;
};

getAbout();
