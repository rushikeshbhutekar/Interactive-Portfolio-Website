console.log("Portfolio Loaded Successfully");

const welcomeText =
  document.getElementById("welcomeText");

const changeTextBtn =
  document.getElementById("changeTextBtn");

changeTextBtn.addEventListener(
  "click",
  function () {

    welcomeText.innerHTML =
      "Thanks For Visiting My Portfolio!";
  }
);

const title =
  document.getElementById("title");

title.addEventListener(
  "mouseover",
  function () {

    title.style.color = "yellow";
  }
);

title.addEventListener(
  "mouseout",
  function () {

    title.style.color = "white";
  }
);

function updateClock() {

  const clock =
    document.getElementById("clock");

  const now = new Date();

  clock.innerHTML =
    now.toLocaleTimeString();
}

setInterval(updateClock, 1000);

const contactForm =
  document.getElementById("contactForm");

contactForm.addEventListener(
  "submit",
  validateForm
);

function validateForm(event) {

  event.preventDefault();

  const name =
    document.getElementById("name").value.trim();

  const email =
    document.getElementById("email").value.trim();

  const message =
    document.getElementById("message").value.trim();

  const nameError =
    document.getElementById("nameError");

  const emailError =
    document.getElementById("emailError");

  const messageError =
    document.getElementById("messageError");

  const successMessage =
    document.getElementById("successMessage");

  nameError.innerHTML = "";
  emailError.innerHTML = "";
  messageError.innerHTML = "";
  successMessage.innerHTML = "";

  let isValid = true;

  if (name === "") {

    nameError.innerHTML =
      "Name is required";

    isValid = false;
  }

  if (!email.includes("@")) {

    emailError.innerHTML =
      "Enter valid email";

    isValid = false;
  }
  if (message.length < 10) {

    messageError.innerHTML =
      "Message must be at least 10 characters";

    isValid = false;
  }

  if (isValid) {

    successMessage.innerHTML =
      "Message Sent Successfully!";

    contactForm.reset();
  }
}