// import header
import "../js/header.js";

// import footer

import "../js/footer.js";

// get elements
const aboutMe = document.getElementById("about-me");
const myJourney = document.getElementById("my-journey");
const myApproach = document.getElementById("my-approach");
const support = document.getElementById("support");
const errorMessage = document.getElementById("error-message");

const getAbout = async () => {
  try {
    const response = await fetch(new URL("../api/about.json", import.meta.url));

    const data = await response.json();

    renderHeroSection(data);
    renderdMyJourney(data);
    renderdMyApproach(data);
    renderdSupport(data);
  } catch (error) {
    errorMessageElement.classList.add(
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
      errorMessageElement.textContent =
        "مشکلی در دریافت اطلاعات بوجود آمده است";
    } else if (error.response.status === 404) {
      errorMessageElement.textContent = "اطلاعات مورد نظر یافت نشد (کد 404)";
    } else if (error.response.status === 500) {
      errorMessageElement.textContent = "مشکلی در اتصال با سرور وجود دارد";
    } else {
      errorMessageElement.textContent = "سایر خطاهای پیش بینی نشده";
    }
  }
};

const renderHeroSection = (texts) => {
  const { label, title, subtitle, description, image, button } = texts.hero;

  aboutMe.innerHTML = `
    <div class="basis-1/2">
          <span class="bg-gray-100 py-1 px-3 rounded-2xl border border-gray-200"
            >${label}</span
          >
          <h2 class="font-bold text-2xl my-4 lg:text-3xl">
          ${title}
          </h2>
          <p class="font-bold text-gray-500 text-2xl mb-4">
            ${subtitle}
          </p>
          <p class="font-bold leading-8 text-gray-600 mb-4">
            ${description}
          </p>
          <button
            class="bg-black text-white font-bold text-lg p-4 rounded-2xl mb-4"
          >
            <a href="${button.link}" target="_blank">${button.text}</a>
            <i class="fa fa-arrow-left"></i>
          </button>
        </div>

        <div class="basis-1/2 flex justify-end">
          <img
            src="${image}"
            alt=""
            class="w-70 h-70 rounded-full hidden md:block"
          />
        </div>
  `;
};

const renderdMyJourney = (rodmap) => {
  const { title, description, items } = rodmap.journey;

  myJourney.innerHTML += `
   <h2 class="font-bold text-2xl">${title}</h2>
        <p class="font-medium text-lg my-8">
         ${description}
        </p>

        <div class="relative">
          <!-- خط عمودی -->
          <div class="absolute right-4 top-4 bottom-4 w-0.5 bg-gray-300"></div>

          <div class="flex flex-col gap-5">
    ${items.map((item) => {
      return `
            <div class="relative pr-12">
              <!-- نقطه -->
              <span
                class="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 bg-black rounded-full border-2 border-white z-10"
              >
              </span>

              <!-- کارت -->
              <div class="bg-black text-white p-6 rounded-2xl">
                <h3 class="font-bold mb-3">${item.title}</h3>
                <p>${item.description}</p>
              </div>
            </div>

    `;
    })}
               </div>
        </div>
  `;
};

const renderdMyApproach = (app) => {
  const { title, description, items } = app.approach;

  myApproach.innerHTML += `
  
        <h2 class="font-bold text-2xl mb-8">${title}</h2>
        <p class="mb-8">${description}</p>
        <div class="flex flex-col gap-3 md:flex-row">
        
        ${items
          .map((item) => {
            return `
          <div class="bg-black text-white rounded-2xl p-4">
           <div class="flex items-center justify-between mb-8">
            <h2>${item.title}</h2>
            <i class="${item.icon}"></i>
          </div>
          <p class="leading-8 text-gray-300">
            ${item.description}
          </p>
          </div>
          `;
          })
          .join("")}
        
        </div>

  `;
};

const renderdSupport = (actions) => {
  const { title, description, button } = actions.cta;

  support.innerHTML += `
          <div
          class="bg-black text-white p-12 rounded-2xl flex flex-col items-center justify-between md:flex-row"
        >
          <div class="flex flex-col gap-5 basis-1/2">
            <h2 class="font-bold text-2xl text-center md:text-right">
              ${title}
            </h2>
            <p class="leading-8 text-center md:text-right">
              ${description}
            </p>
          </div>
          <div class="w-full md:w-auto">
            <button
              class="flex items-center gap-2 justify-center bg-gray-600 py-3 px-6 rounded-2xl w-full mt-10 md:w-auto md:m-auto"
            >
              <a href="${button.link}">${button.text}</a>
              <i class="fa fa-arrow-left"></i>
            </button>
                  </div>
            </div>
            `;
};

getAbout();
