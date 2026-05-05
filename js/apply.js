let applyEl = document.querySelector(".applyBtn");

function successMessage() {
  console.log(applyEl.textContent);
  applyEl.textContent = "Submitted Successfully";
  applyEl.classList.add("success");

  setTimeout(function () {
    applyEl.textContent = "Send Message";
    applyEl.classList.remove("success");
  }, 5000);
}

function validateForm() {
  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let jobId = document.getElementById("jobId").value.trim();
  //   let resume = document.getElementById("resume");

  let valid = true;

  if (firstName === "") {
    document.getElementById("firstNameErr").innerText =
      "First name is required";
    valid = false;
  } else {
    document.getElementById("firstNameErr").innerText = "";
  }

  if (lastName === "") {
    document.getElementById("lastNameErr").innerText = "Last name is required";
    valid = false;
  } else {
    document.getElementById("lastNameErr").innerText = "";
  }

  if (email === "") {
    document.getElementById("emailErr").innerText = "Email is required";
    valid = "false";
  } else {
    document.getElementById("emailErr").innerText = "";
  }

  if (phone === "") {
    document.getElementById("phoneErr").innerText = "Phone number is required";
    valid = false;
  } else {
    document.getElementById("phoneErr").innerText = "";
  }
  if (jobId === "") {
    document.getElementById("jobIdErr").innerText = "Job ID is required ";
    valid = false;
  } else {
    document.getElementById("jobIdErr").innerText = "";
  }

  return valid;
}

(function () {
  emailjs.init("dB51GyirD192bF9tI");
})();

function sendEmail(e) {
  e.preventDefault();

  if (!validateForm()) return;
  console.log(e);

  let firstName = document.getElementById("firstName").value.trim();
  let lastName = document.getElementById("lastName").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let jobId = document.getElementById("jobId").value.trim();
  let resume = document.getElementById("resume");

  emailjs
    .send("service_a39lxt8", "template_4y1z39d", {
      firstName: firstName,
      lastName: lastName,
      email: email,
      phone: phone,
      jobId: jobId,
    })
    .then(
      function (response) {
        // alert("Email send successfully!");
        document.getElementById("applyFrom").reset();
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
