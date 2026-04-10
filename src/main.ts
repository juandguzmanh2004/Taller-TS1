import { series } from "./data.js";
import { Serie } from "./serie.js";

const seriesTableBody: HTMLElement = document.getElementById("series-body")!;
const averageElement: HTMLElement = document.getElementById("average")!;

renderSeriesInTable(series);
showSeasonsAverage(series);

function renderSeriesInTable(seriesList: Serie[]): void {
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

function showSeasonsAverage(seriesList: Serie[]): void {
    let totalSeasons = 0;

    seriesList.forEach((serie) => {
        totalSeasons += serie.seasons;
    });

    const average = totalSeasons / seriesList.length;
    averageElement.innerHTML = `Seasons average: ${average}`;
}