const form = document.getElementById("contact-form");
const statusText = document.getElementById("form-status");
document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  statusText.textContent = "Sending...";

  const formData = new FormData(form);
  const messageData = Object.fromEntries(formData.entries());

  try {
    const response = await fetch("/send-message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(messageData)
    });
    const result = await response.json();

    if (!response.ok) throw new Error(result.message || "Unable to send message.");
    statusText.textContent = result.message;
    form.reset();
  } catch (error) {
    statusText.textContent = error.message + " Make sure the server is running.";
  }
});
