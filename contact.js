// Sends the form without leaving the page. Without JavaScript the form still posts normally.
const form = document.querySelector("form");
const status = document.querySelector("#status");
const button = form.querySelector("button");

function show(text, failed = false) {
  status.textContent = text;
  status.className = failed ? "error" : "";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;
  const data = Object.fromEntries(new FormData(form));
  if (data._honey) return;
  button.disabled = true;
  button.textContent = "Sending…";
  show("");
  try {
    const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(20000),
    });
    const body = await res.json();
    if (!res.ok || String(body.success) !== "true") throw new Error(body.message);
    form.reset();
    show("Thanks, your message was sent.");
  } catch (error) {
    console.error(error);
    show("Your message was not sent. Please email devdoshi023@gmail.com instead.", true);
  } finally {
    button.disabled = false;
    button.textContent = "Send message";
  }
});
