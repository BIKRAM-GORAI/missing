const API_URL = "http://localhost:5000/api/users/missing";

async function fetchMissingPersons() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    displayCards(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

function displayCards(persons) {
  const container = document.getElementById("cardsContainer");

  container.innerHTML = "";

  persons.forEach((person) => {
    const card = `
      <div class="bg-white rounded-xl shadow-md p-4">
        
        <img 
          src="${person.imageUrl}" 
          class="w-full h-48 object-cover rounded-lg mb-3"
        />

        <h2 class="text-lg font-semibold">${person.name}</h2>
        <p class="text-gray-600">📍 ${person.location}</p>
        <p class="text-green-600 font-semibold">
          Status: ${person.status}
        </p>

        <div class="flex justify-between mt-3">
          
        <button onclick="goToReport('${person._id}')" class="bg-blue-500 text-white px-3 py-1 rounded">
            Report
        </button>

        <button 
        onclick="goToReports('${person._id}')"
        class="bg-gray-500 text-white px-3 py-1 rounded">
        View
        </button>

        </div>

      </div>
    `;

    container.innerHTML += card;
  });
}

// call function
fetchMissingPersons();
function goToReport(id) {
  window.location.href = `report.html?id=${id}`;
}


function goToReports(id) {
  window.location.href = `reports.html?id=${id}`;
}