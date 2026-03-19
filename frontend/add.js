const form = document.getElementById("missingForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("name", document.getElementById("name").value);
  formData.append("phone", document.getElementById("phone").value);
  formData.append("location", document.getElementById("location").value);
  formData.append("reward", document.getElementById("reward").value);
  formData.append("image", document.getElementById("image").files[0]);

  try {
    const res = await fetch("http://localhost:5000/api/users/missing", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    alert("Missing person added!");

    // redirect back
    window.location.href = "index.html";

  } catch (error) {
    console.error("Error:", error);
    alert("Failed to add person");
  }
});