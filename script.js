const formEl = document.querySelector(".form ");
const firstNameEl = document.querySelector("#firstName");
const lastNameEl = document.querySelector("#lastName");
const emailEl = document.querySelector("#email");
const password = document.querySelector("#password");

function addErrorClass(el, message = false) {
  // add border red to input
  el.classList.add("error-input");

  // show exclamation error icon
  el.closest(".input-div").querySelector(".error-icon").classList.add("show");

  // show text on the bottom of the input

  el.closest(".input-div")
    .querySelector(".error-message")
    .classList.add("show");

  if (message) {
    el.closest(".input-div").querySelector(".error-message").innerText =
      message;
  }
}

function removeErrorClass(el) {
  // add border red to input
  el.classList.remove("error-input");

  // show exclamation error icon
  el.closest(".input-div")
    .querySelector(".error-icon")
    .classList.remove("show");

  // show text on the bottom of the input
  el.closest(".input-div")
    .querySelector(".error-message")
    .classList.remove("show");
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const dataForm = new FormData(formEl);

  for ([key, value] of dataForm) {
    // Check for first name
    if (key === "firstName") {
      value.length === 0
        ? addErrorClass(firstNameEl)
        : removeErrorClass(firstNameEl);
    }

    // Check for last name
    if (key === "lastName") {
      value.length === 0
        ? addErrorClass(lastNameEl)
        : removeErrorClass(lastNameEl);
    }

    if (key === "password") {
      value.length === 0 ? addErrorClass(password) : removeErrorClass(password);
    }

    // Check for email
    if (key === "email") {
      if (!value.includes("@") || !value.includes(".")) {
        addErrorClass(emailEl, "Something's wrong with this email address");
      } else removeErrorClass(emailEl);
    }
  }
});
