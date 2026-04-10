import { series } from "./data.js";
const seriesTableBody = document.getElementById("series-body");
const averageElement = document.getElementById("average");
renderSeriesInTable(series);
showSeasonsAverage(series);
function renderSeriesInTable(seriesList) {
    seriesList.forEach((serie) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${serie.id}</td>
            <td>${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;
        seriesTableBody.appendChild(row);
    });
}
function showSeasonsAverage(seriesList) {
    let totalSeasons = 0;
    seriesList.forEach((serie) => {
        totalSeasons += serie.seasons;
    });
    const average = totalSeasons / seriesList.length;
    averageElement.innerHTML = `Seasons average: ${average}`;
}
