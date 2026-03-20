if (localStorage.getItem("isAdmin") !== "true") {
  window.location.href = "login.html";
}
const container = document.getElementById("adminContainer");

async function loadAdminData() {
  const res = await fetch("http://localhost:5000/api/users/missing");
  const persons = await res.json();

  container.innerHTML = "";

  for (const person of persons) {
    const reportsRes = await fetch(
      `http://localhost:5000/api/users/report/${person._id}`,
    );
    const reports = await reportsRes.json();

    let reportsHTML = "";

    reports.forEach((report) => {
      // reportsHTML += `
      //   <div class="border p-2 rounded">
      //     <img src="${report.imageUrl}" class="w-32 h-32 object-cover mb-2"/>

      reportsHTML += `
  <div 
    class="bg-gray-50 p-3 rounded-xl shadow-sm flex flex-col items-center"
    data-person="${person._id}"
  >
    
    <!-- ✅ IMAGE BACK -->
    <img 
      src="${report.imageUrl}" 
      class="w-32 h-32 object-cover rounded-lg mb-2"
    />

${
  person.status === "found"
    ? `<span class="text-gray-400 text-sm">Already Found</span>`
    : `<button 
        onclick="compareFaces('${person.imageUrl}', '${report.imageUrl}', this)"
        class="bg-purple-500 text-white px-2 py-1 rounded">
        Compare
      </button>`
}

    <p class="text-sm mt-2 result-text text-gray-700"></p>

  </div>
`;
    });
    const statusBadge =
      person.status === "found"
        ? `<span class="bg-green-500 text-white px-3 py-1 rounded">FOUND</span>`
        : `<span class="bg-yellow-500 text-white px-3 py-1 rounded">MISSING</span>`;

    const actionButton =
      person.status === "found"
        ? "" // ❌ no button if found
        : `<button 
          onclick="markFound('${person._id}')"
          class="bg-green-500 text-white px-3 py-1 mt-2 rounded">
          Mark as Found
       </button>`;

    const card = `
  <div class="bg-white p-5 rounded-2xl shadow-lg hover:shadow-xl transition">

    <!-- Top Section -->
    <div class="flex flex-col md:flex-row gap-4 items-center md:items-start">
      
      <img src="${person.imageUrl}" 
           class="w-36 h-36 object-cover rounded-xl border"/>

      <div class="flex-1">
        <h2 class="text-2xl font-bold text-gray-800">${person.name}</h2>
        <p class="text-gray-500 mt-1">📍 ${person.location}</p>

      ${
        reports.length === 0
          ? `<span class="text-gray-400 text-sm">No Reports Available</span>`
          : `<button 
            onclick="findBestMatch('${person._id}', '${person.imageUrl}', this)"
            class="bg-blue-600 text-white px-4 py-2 mt-2 rounded">
            Find Best Match
          </button>`
      }

        <div class="mt-3">${statusBadge}</div>

        ${actionButton}
      </div>
    </div>

    <!-- Reports Section -->
    <div class="mt-6">
      <h3 class="text-lg font-semibold text-gray-700 mb-2">
        Reports
      </h3>

      <div class="flex gap-4 flex-wrap">
        ${reportsHTML || "<p class='text-gray-400'>No reports yet</p>"}
      </div>
    </div>

  </div>
`;

    container.innerHTML += card;
  }
}

// compare function
async function compareFaces(img1, img2, btn) {
  const res = await fetch("http://localhost:5000/api/admin/compare", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      missingImageUrl: img1,
      reportImageUrl: img2,
    }),
  });

  const data = await res.json();

  const resultText = btn.parentElement.querySelector(".result-text");

  resultText.innerText = `Match: ${data.result.match} | Confidence: ${data.result.confidence.toFixed(2)}`;
}

// mark found
async function markFound(id) {
  await fetch(`http://localhost:5000/api/admin/mark-found/${id}`, {
    method: "PUT",
  });

  alert("Marked as found");

  loadAdminData();
}

// load data
loadAdminData();

// function highlightBestMatch(personId, bestIndex, confidence) {
//   const reportCards = document.querySelectorAll(`[data-person="${personId}"]`);

//   reportCards.forEach((card, index) => {
//     if (index === bestIndex) {
//       card.style.border = "3px solid green";
//       card.style.backgroundColor = "#e6ffe6";

//       const label = document.createElement("p");
//       label.innerText = `🔥 BEST MATCH (${confidence.toFixed(2)})`;
//       label.className = "text-green-700 font-bold mt-2";

//       card.appendChild(label);
//     }
//   });
// }
function highlightBestMatch(personId, bestIndex, confidence) {
  const reportCards = document.querySelectorAll(`[data-person="${personId}"]`);

  reportCards.forEach((card, index) => {
    // reset first
    card.style.border = "1px solid #ddd";
    card.style.backgroundColor = "";

    // remove old label if exists
    const oldLabel = card.querySelector(".best-label");
    if (oldLabel) oldLabel.remove();

    if (index === bestIndex) {
      card.style.border = "3px solid green";
      card.style.backgroundColor = "#e6ffe6";

      const label = document.createElement("p");
      label.innerText = `🔥 BEST MATCH (${confidence.toFixed(2)})`;
      label.className = "best-label text-green-700 font-bold mt-2";

      card.appendChild(label);
    }
  });
}

async function findBestMatch(personId, mainImage, btn) {
  if (btn) btn.disabled = true;
  // fetch reports
  const res = await fetch(`http://localhost:5000/api/users/report/${personId}`);

  const reports = await res.json();

  let bestConfidence = 0;
  let bestIndex = -1;

  // for (let i = 0; i < reports.length; i++) {
  //   const report = reports[i];

  //   const compareRes = await fetch(
  //     "http://localhost:5000/api/admin/compare",
  //     {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         missingImageUrl: mainImage,
  //         reportImageUrl: report.imageUrl,
  //       }),
  //     }
  //   );

  //   const data = await compareRes.json();

  //   if (data.result.confidence > bestConfidence) {
  //     bestConfidence = data.result.confidence;
  //     bestIndex = i;
  //   }
  // }
  for (let i = 0; i < reports.length; i++) {
    const report = reports[i];

    const compareRes = await fetch("http://localhost:5000/api/admin/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        missingImageUrl: mainImage,
        reportImageUrl: report.imageUrl,
      }),
    });

    const data = await compareRes.json();

    // 🔥 Show result for EACH card
    const reportCards = document.querySelectorAll(
      `[data-person="${personId}"]`,
    );

    const resultText = reportCards[i].querySelector(".result-text");

    resultText.innerText = `Match: ${
      data.result.match ? "YES ✅" : "NO ❌"
    } | ${data.result.confidence.toFixed(2)}`;

    // track best
    if (data.result.confidence > bestConfidence) {
      bestConfidence = data.result.confidence;
      bestIndex = i;
    }
  }

  highlightBestMatch(personId, bestIndex, bestConfidence);
}
