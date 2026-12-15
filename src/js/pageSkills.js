// import header
import "../js/header.js";

// import footer

import "../js/footer.js";

const cartItem = document.getElementById("cart-item");
const categoryStack = document.getElementById("category-stack");
const learning = document.getElementById("learning");

const getStack = async () => {
  try {
    // get api
    const response = await fetch(
      new URL("../api/pageSkills.json", import.meta.url),
    );

    const data = await response.json();

    // renderd card main stack
    renderStack(data.skills);
    renderTechnologies(data.categories);
    renderLearning(data.learning);
  } catch (error) {
    console.log(error.message);
  }
};

// card main stack
const renderStack = (items) => {
  cartItem.innerHTML = "";
  items
    .map((item) => {
      const { title, image, description } = item;
      cartItem.innerHTML += `
         <div class="bg-black p-4 rounded-lg">
          <div class="flex items-center justify-between gap-4">
            <h2 class="text-white text-2xl">${title}</h2>
            <img src="${image}" alt="" class="w-10 h-10" />
          </div>
          <p class="text-gray-300 leading-8 mt-4">
          ${description}
          </p>
        </div>
    `;
    })
    .join("");
};

const renderTechnologies = (items) => {
  categoryStack.innerHTML = items
    .map(({ name, technologies }) => {
      return `
        <div class="bg-black text-white inline-flex p-4 flex-col gap-5 w-full rounded-2xl">
          <h3 class="font-bold text-xl border-b border-gray-500 pb-3">
            ${name}
          </h3>

          <div class="flex gap-3 justify-end flex-wrap">
            ${technologies
              .map(
                (stack) =>
                  `<span class="bg-[#2E2E2E] p-2 rounded-lg lg:w-full text-left">${stack}</span>`,
              )
              .join("")}
          </div>
        </div>
      `;
    })
    .join("");
};

function renderLearning(element) {
  const { title, description, image, status } = element;
  learning.innerHTML += `
               <div class="flex flex-col gap-5">
              <div>
                <span class="bg-[#666666] py-1 px-3 rounded-2xl font-extralight"
                  >${status}</span
                >
              </div>
              <h3 class="font-bold text-2xl">${title}</h3>
              <p>
                ${description}
              </p>
            </div>
            <img src="${image}" alt="" />
    `;
}

getStack();
