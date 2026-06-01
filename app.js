// Denne funksjonen kjører når du klikker en knapp
async function getRegion(region) {

    // Finn div "results" i HTML
    const container = document.getElementById("results");

    // Vis melding mens siden laster
    container.innerHTML = "⏳ Laster...";

    try {
        // Send forespørsel til API med region som parameter i URL
        const response = await fetch(`https://restcountries.com/v3.1/region/${region}`);

        // Gjør om svaret til et JavaScript-objekt
        const countries = await response.json();

        // Tøm containeren før vi legger til nye kort
        container.innerHTML = "";

        // LØKKE – gå gjennom hvert land i listen
        countries.forEach(country => {

            // Lag et kort for hvert land
            const card = document.createElement("div");
            card.classList.add("card");

            card.innerHTML = `
                <img src="${country.flags.png}" alt="Flag of ${country.name.common}">
                <h2>${country.name.common}</h2>
                <p>👥 Population: ${country.population.toLocaleString()}</p>
                <p>🏙️ Capital: ${country.capital?.[0] ?? "No data"}</p>
            `;

            // Legg kortet til i containeren
            container.appendChild(card);
        });

    } catch (error) {
        // Vis feilmelding hvis noe gikk galt
        container.innerHTML = "❌ Noe gikk galt. Prøv igjen.";
        console.log(error);
    }
}