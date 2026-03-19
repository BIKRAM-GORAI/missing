const container = document.getElementById("reportsContainer");

// get id from URL
const params = new URLSearchParams(window.location.search);
const personId = params.get("id");

async function fetchReports() {
  try {
    const res = await fetch(
      `http://localhost:5000/api/users/report/${personId}`
    );

    const data = await res.json();

    displayReports(data);
  } catch (error) {
    console.error("Error:", error);
  }
}

function displayReports(reports) {
  container.innerHTML = "";

  if (reports.length === 0) {
    container.innerHTML = "<p>No reports found</p>";
    return;
  }

  reports.forEach(report => {
    const card = `
      <div class="bg-white p-4 rounded-xl shadow-md">
        
        <img 
          src="${report.imageUrl}" 
          class="w-full h-48 object-cover rounded-lg mb-3"
        />

        <p class="text-gray-600">📍 ${report.location}</p>
        <p class="text-sm text-gray-400">
          ${new Date(report.createdAt).toLocaleString()}
        </p>

      </div>
    `;

    container.innerHTML += card;
  });
}

fetchReports();