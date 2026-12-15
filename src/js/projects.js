import "../js/header.js";
import "../js/footer.js";
import { filterProjects } from "../projectFilters.mjs";

// Get Elements
const menuSide = document.getElementById("menuSide");
const dropDown = document.getElementById("deop__down");
const menuFilter = document.getElementById("menuFilter");
const accordionContainer = document.getElementById("accordion-container");
const errorMessageElement = document.getElementById("error-message");

let activeDropdown = null;

// filter cards
let allProjects = [];
let selectedFilters = {};

async function getAllResults(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}

// Close All Dropdowns
function closeAllDropdowns() {
  document.querySelectorAll(".dropdown-menu").forEach((menu) => {
    menu.classList.add("hidden");
    menu.classList.remove("opacity-100", "scale-100");
    menu.classList.add("opacity-0", "scale-95");
  });

  document.querySelectorAll('[id^="icon"]').forEach((icon) => {
    icon.classList.remove("rotate-180");
  });

  activeDropdown = null;
}

// Toggle Dropdown
function toggleDropdown(id, iconId, button) {
  if (activeDropdown === id) {
    closeAllDropdowns();
    return;
  }

  closeAllDropdowns();

  const dropdown = document.getElementById(id);
  const icon = document.getElementById(iconId);

  if (!dropdown || !icon) return;

  const rect = button.getBoundingClientRect();

  const dropdownWidth = 176;
  const margin = 8;

  let left = rect.left;

  left = Math.max(
    margin,
    Math.min(left, window.innerWidth - dropdownWidth - margin),
  );

  dropdown.style.left = `${left}px`;
  dropdown.style.top = `${rect.bottom + 8}px`;

  dropdown.classList.remove("hidden");
  icon.classList.add("rotate-180");

  activeDropdown = id;

  requestAnimationFrame(() => {
    dropdown.classList.remove("opacity-0", "scale-95");
    dropdown.classList.add("opacity-100", "scale-100");
  });
}

// Click Outside
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menuSide") && !e.target.closest(".dropdown-menu")) {
    closeAllDropdowns();
  }
});

// Render Filters
const getFilter = async () => {
  try {
    const [projectsResponse, filtersResponse] = await Promise.all([
      getAllResults(new URL("../api/projects.json", import.meta.url)),
      getAllResults(new URL("../api/filters.json", import.meta.url)),
    ]);

    allProjects = projectsResponse;

    // Clear Containers
    menuSide.innerHTML = "";
    dropDown.innerHTML = "";
    accordionContainer.innerHTML = "";

    // Filters
    filtersResponse.forEach((filter) => {
      // desktop Accordion
      const accordion = document.createElement("div");

      accordion.className =
        "bg-black text-white overflow-hidden p-4 transition-all duration-500 ease-in ";

      accordion.innerHTML = `
        <button
          type="button"
          data-accordion="${filter.id}"
          class="w-full flex items-center justify-between px-4  text-sm font-bold cursor-pointer "
        >
          <span>${filter.name}</span>

          <i
            id="arrow-${filter.id}"
            class="fa-solid fa-chevron-down text-xs transition-transform duration-300"
          ></i>
        </button>

        <div
          id="menu-${filter.id}"
          class="max-h-0 opacity-0 overflow-hidden px-4 space-y-3 transition-all duration-500 ease-in-out"
        >
          ${filter.options
            .map(
              (option) => `
                <label class="flex items-center justify-between gap-2 text-sm cursor-pointer pt-5">

                  <span>${option.name}</span>

                  <input
                    type="checkbox"
                    class="filter-checkbox accent-white"
                    name="filter-${filter.id}"
                    value="${option.id}"
                    data-filter-id="${filter.id}"
                  >

                </label>
              `,
            )
            .join("")}
        </div>
      `;

      accordionContainer.appendChild(accordion);

      // mobile Buttons
      menuSide.innerHTML += `
        <div class="shrink-0 relative">
          <button
            type="button"
            onclick="toggleDropdown('dropdown${filter.id}', 'icon${filter.id}', this)"
            class="bg-black px-5 py-3 flex items-center gap-4 rounded-4xl"
          >
            <span class="text-white font-bold">${filter.name}</span>

            <i
              id="icon${filter.id}"
              class="fa-solid fa-chevron-down text-white transition-transform duration-300"
            ></i>
          </button>
        </div>
      `;

      // mobile Dropdown
      dropDown.innerHTML += `
        <div
          id="dropdown${filter.id}"
          class="dropdown-menu hidden fixed w-44 bg-black text-white rounded-xl shadow-xl overflow-hidden z-50 opacity-0 p-1 transition-all duration-300 origin-top"
        >
          ${filter.options
            .map(
              (option) => `
                <label
                  class="flex items-center justify-between px-4 py-3 hover:bg-gray-700 transition cursor-pointer"
                >
                  <span>${option.name}</span>

                  <input
                    type="checkbox"
                    value="${option.id}"
                    data-filter-id="${filter.id}"
                    class="filter-checkbox custom-check appearance-none size-4.5 shrink-0 rounded-full border-2 border-white checked:bg-white checked:border-white relative checked:after:content-[''] checked:after:absolute checked:after:w-1.25 checked:after:h-2.25 checked:after:border-r-2 checked:after:border-b-2 checked:after:border-black checked:after:rotate-45 checked:after:top-[1px] checked:after:left-1.25 cursor-pointer"
                  />
                </label>
              `,
            )
            .join("")}
        </div>
      `;
    });

    // Setup Accordion
    setupAccordions();
    // Render All Projects
    renderProjects(allProjects);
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

// render filter project
function renderProjects(projects) {
  menuFilter.innerHTML = "";

  // Empty State
  if (!projects || projects.length === 0) {
    menuFilter.innerHTML = `
      <div class="w-full flex flex-col gap-10 p-4 items-center justify-center py-20 px-6 text-center bg-black rounded-2xl border border-gray-700 text-white">

        <div class="w-16 h-16 flex items-center justify-center rounded-full bg-gray-800 mb-8">
          <i class="fa-solid fa-magnifying-glass text-2xl text-gray-400"></i>
        </div>

        <h3 class="text-xl font-bold mb-3">
          پروژه‌ای پیدا نشد!
        </h3>

        <p class="text-sm text-gray-400 leading-7">
          با فیلترهای انتخاب‌شده، پروژه‌ای برای نمایش وجود ندارد.
        </p>

      </div>
    `;
    return;
  }

  projects.forEach((project) => {
    menuFilter.innerHTML += `
      <div class="swiper-slide">
        <div class="flex items-center justify-center bg-black rounded-2xl text-center text-lg w-full py-7 px-5">
          <div class="sm:px-5 w-full">

            <div class="text-white flex items-center justify-between">
              <div class="flex flex-col items-start gap-4">
                <h2 class="font-bold text-lg sm:text-2xl">${project.name}</h2>

                <div>
                  <span>نوع پروژه : </span>
                  <span>${project.project_type}</span>
                </div>

                <div>
                  <span>کارفرما : </span>
                  <span>${project.client}</span>
                </div>

                <div>
                  <span>مدت زمان : </span>
                  <span>${project.duration}</span>
                </div>
              </div>

              <img
                src="${project.image}"
                alt="${project.name}"
                class="w-15 h-15 lg:w-20 lg:h-20"
              />
            </div>

            <div class="text-white mt-8 flex flex-col items-start">
              <h3 class="mb-4">توضیحات :</h3>

              <p class="text-right">
                ${project.description}
              </p>

              <div class="mt-10 flex flex-col sm:flex-row justify-between items-center w-full">
                <div class="flex ">
                  ${project.technologies
                    .map(
                      (technology) =>
                        `<img src="${technology.icon}" alt="${technology.name}" class="w-13 h-13" />`,
                    )
                    .join("")}
                </div>

                    <a
                      href="${project.link || "#"}"
                      target="_blank"
                      rel="noopener noreferrer"
                     class="bg-[#7E7E7E] py-3 px-3 rounded-2xl mt-5 w-full sm:w-auto"
                    >
                   مشاهده وبسایت
                    <i class="fa fa-arrow-left"></i>
                  </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    `;
  });
}

// Dropdown Functions
window.toggleDropdown = toggleDropdown;
window.closeAllDropdowns = closeAllDropdowns;

// Shared Checkbox Handler
function handleCheckboxChange(e) {
  if (!e.target.matches(".filter-checkbox")) return;

  const selectedCheckbox = e.target;

  const filterId = selectedCheckbox.dataset.filterId;
  const optionId = selectedCheckbox.value;

  // Find all checkboxes belonging to the same filter
  const relatedCheckboxes = document.querySelectorAll(
    `.filter-checkbox[data-filter-id="${filterId}"]`,
  );

  relatedCheckboxes.forEach((checkbox) => {
    checkbox.checked = selectedCheckbox.checked && checkbox.value === optionId;
  });

  selectedFilters[filterId] = selectedCheckbox.checked ? optionId : null;

  applyFilters();
}

// filter project cards
function applyFilters() {
  renderProjects(filterProjects(allProjects, selectedFilters));
}

// Mobile Checkbox Event
dropDown.addEventListener("change", handleCheckboxChange);

// Desktop Checkbox Event
accordionContainer.addEventListener("change", handleCheckboxChange);

// Start
getFilter();

// Accordion
function setupAccordions() {
  const accordionButtons = document.querySelectorAll("[data-accordion]");

  accordionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.accordion;

      const currentMenu = document.getElementById(`menu-${id}`);
      const currentArrow = document.getElementById(`arrow-${id}`);

      if (!currentMenu || !currentArrow) return;

      const isOpen = currentMenu.classList.contains("max-h-0");

      // Close All Accordions
      document.querySelectorAll("[id^='menu-']").forEach((menu) => {
        menu.classList.remove("max-h-96", "opacity-100");
        menu.classList.add("max-h-0", "opacity-0");
      });

      document.querySelectorAll("[id^='arrow-']").forEach((arrow) => {
        arrow.classList.remove("rotate-180");
      });

      // Open Current Accordion
      if (isOpen) {
        currentMenu.classList.remove("max-h-0", "opacity-0");
        currentMenu.classList.add("max-h-96", "opacity-100");

        currentArrow.classList.add("rotate-180");
      }
    });
  });
}
