const form = document.getElementById("collegeForm");
const status = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const res = await fetch(
      "https://script.google.com/macros/s/AKfycbzh2_8e5Qy_58SyIKoWLsxBrURd2NrL7WVgn-udEeIkgHjvSj15SUlJej9rFv-JfNvY/exec",
      {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }
    );

    status.innerText = "Submitted Successfully!";
    form.reset();
  } catch (error) {
    status.innerText = "Network error. Try again.";
    console.error("Network Error:", error);
  }
});
