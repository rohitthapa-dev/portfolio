const sendButton = document.getElementById("csend");

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sendEmail(name, email, message) {
  return emailjs.send("service_fzmiihv", "template_nw72x0o", {
    from_name: name,
    from_email: email,
    message: message,
    to_email: "rohitthapa11223@gmail.com",
  });
}

function resetForm() {
  document.getElementById("cname").value = "";
  document.getElementById("cemail").value = "";
  document.getElementById("cmsg").value = "";
  document.getElementById("ctxt").style.display = "inline";
  document.getElementById("cspin").style.display = "none";
  sendButton.disabled = false;
}

function showSuccess() {
  document.getElementById("fsuc").style.display = "block";
}

function showError() {
  alert("Failed to send message. Please try again or email directly.");
}

async function handleSubmit() {
  const name = document.getElementById("cname").value.trim();
  const email = document.getElementById("cemail").value.trim();
  const message = document.getElementById("cmsg").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields.");
    return;
  }

  if (!validateEmail(email)) {
    alert("Please enter a valid email address.");
    return;
  }

  document.getElementById("ctxt").style.display = "none";
  document.getElementById("cspin").style.display = "inline";
  sendButton.disabled = true;

  try {
    await sendEmail(name, email, message);
    showSuccess();
    resetForm();
  } catch (error) {
    showError();
    resetForm();
  }
}

function initContactForm() {
  if (!sendButton) return;

  window.addEventListener("load", () => {
    if (typeof emailjs !== "undefined") {
      emailjs.init("6oYaqSDriIGDushQw");
    }
  });

  sendButton.addEventListener("click", handleSubmit);
}

initContactForm();
