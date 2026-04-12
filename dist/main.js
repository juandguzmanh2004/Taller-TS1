import { series } from "./data.js";
const seriesTableBody = document.getElementById("series-body");
const averageElement = document.getElementById("average");
const serieDetail = document.getElementById("serie-detail");
renderSeriesInTable(series);
showSeasonsAverage(series);
function renderSeriesInTable(seriesList) {
    seriesList.forEach((serie) => {
        const row = document.createElement("tr");
        row.style.cursor = "pointer";
        row.innerHTML = `
            <td>${serie.id}</td>
            <td>${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;
        row.addEventListener("click", () => {
            document.querySelectorAll("#series-body tr").forEach(r => r.classList.remove("selected"));
            row.classList.add("selected");
            showSerieDetail(serie);
        });
        seriesTableBody.appendChild(row);
    });
}
function showSerieDetail(serie) {
    serieDetail.innerHTML = `
        <div class="card">
            <img src="${serie.image}" class="card-img-top" alt="${serie.name}">
            <div class="card-body">
                <h5 class="card-title">${serie.name}</h5>
                <p class="card-text">${serie.description}</p>
                <ul class="list-group list-group-flush mb-3">
                    <li class="list-group-item"><strong>Channel:</strong> ${serie.channel}</li>
                    <li class="list-group-item"><strong>Seasons:</strong> ${serie.seasons}</li>
                </ul>
                <a href="${serie.link}" target="_blank" class="btn btn-primary">Visit website</a>
            </div>
        </div>
    `;
}
function showSeasonsAverage(seriesList) {
    let totalSeasons = 0;
    seriesList.forEach((serie) => {
        totalSeasons += serie.seasons;
    });
    const average = totalSeasons / seriesList.length;
    averageElement.innerHTML = `Seasons average: ${average}`;
}
