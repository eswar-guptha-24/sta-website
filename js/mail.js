let btnEl = document.querySelector(".sendMessage");

function successMessage() {
  console.log(btnEl.textContent);
  btnEl.textContent = "Submitted Successfully";
  btnEl.classList.add("success");

  setTimeout(function () {
    btnEl.textContent = "Send Message";
    btnEl.classList.remove("success");
  }, 5000);
}

function validateForm() {
  const name = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let services = document.getElementById("services").value.trim();
  let budget = document.getElementById("budget").value.trim();
  const message = document.getElementById("message").value.trim();
  let checkbox = document.getElementById("checkbox");
  console.log(checkbox.checked);
  let valid = true;

  if (name === "") {
    document.getElementById("nameError").innerText = "Name is required";
    valid = false;
  } else {
    document.getElementById("nameError").innerText = "";
  }

  if (email === "") {
    document.getElementById("emailError").innerText = "Email is required";
    valid = false;
  } else {
    document.getElementById("emailError").innerText = "";
  }

  if (phone === "") {
    document.getElementById("phoneError").innerText =
      "Phone number is required";
    valid = false;
  } else {
    document.getElementById("phoneError").innerText = "";
  }

  if (services === "") {
    document.getElementById("servicesError").innerText = "Service is required";
    valid = false;
  } else {
    document.getElementById("servicesError").innerText = "";
  }

  if (budget === "") {
    document.getElementById("budgetError").innerHTML = "Budget is required";
    valid = false;
  } else {
    document.getElementById("budgetError").innerHTML = "";
  }

  if (message === "") {
    document.getElementById("messageError").innerText = "Message is required";
    valid = false;
  } else {
    document.getElementById("messageError").innerText = "";
  }

  if (!checkbox.checked) {
    document.getElementById("checkBoxErr").innerText =
      "Please click on check box";
    valid = false;
  } else {
    document.getElementById("checkBoxErr").innerText = "";
  }

  return valid;
}

(function () {
  emailjs.init("dB51GyirD192bF9tI");
})();

function sendEmail(event) {
  event.preventDefault(); // Prevent the form from submitting normally

  if (!validateForm()) {
    return; // Exit if the form is not valid
  }

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let services = document.getElementById("services").value.trim();
  let budget = document.getElementById("budget").value.trim();
  const message = document.getElementById("message").value.trim();

  emailjs
    .send("service_a39lxt8", "template_qw00rn9", {
      fullName: username,
      email: email,
      phone: phone,
      services: services,
      budget: budget,
      message: message,
    })
    .then(
      function (response) {
        // alert("Email sent successfully!");
        document.getElementById("contactForm").reset(); // Reset the form after successful submission
        successMessage();
      },
      function (error) {
        alert(
          "An error occurred while sending the email. Please try again later."
        );
        console.error("EmailJS error:", error);
      }
    );
}
