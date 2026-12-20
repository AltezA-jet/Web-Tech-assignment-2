const form = document.getElementById("bmi-form");
const result = document.getElementById("result");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;

  try {
    const res = await fetch("/calculate-bmi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weight, height }),
    });

    const data = await res.json();

    if (res.ok) {
      const cls = data.category.split(" ")[0].toLowerCase();
      result.className = cls;
      result.textContent = `BMI: ${data.bmi} (${data.category})`;
    } else {
      result.className = "error";
      result.textContent = data.error;
    }
  } catch (err) {
    result.className = "error";
    result.textContent = "Server is not responding.";
  }
});
