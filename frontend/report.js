const form = document.getElementById("reportForm");

// get ID from URL
const params = new URLSearchParams(window.location.search);
const personId = params.get("id");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("location", document.getElementById("location").value);
  formData.append("missingPersonId", personId);
  formData.append("image", document.getElementById("image").files[0]);

  try {
    const res = await fetch("http://localhost:5000/api/users/report", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    alert("Report submitted!");

    window.location.href = "index.html";

  } catch (error) {
    console.error(error);
    alert("Error submitting report");
  }
});