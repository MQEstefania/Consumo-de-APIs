// ================= VARIABLES GLOBALES =================
let galeria = document.querySelector("#galeria");
let botonFotos = document.querySelector("#btnFotos");

let botonClima = document.querySelector("#btnClima");
let ciudadInput = document.querySelector("#ciudad");
let resultadoClima = document.querySelector("#resultadoClima");

let pokemonInput = document.querySelector("#pokemonInput");
let botonPokemon = document.querySelector("#btnPokemon");
let resultadoPokemon = document.querySelector("#resultadoPokemon");


// ================= EVENTOS =================
botonFotos.addEventListener("click", () => {
    peticionFotos();
});

botonClima.addEventListener("click", () => {
    peticionClima();
});

botonPokemon.addEventListener("click", () => {
    buscarPokemon();
});


// ================= FOTOS =================


// ================= FUNCIÓN ASYNC =================
async function peticionFotos() {

    let url = "https://jsonplaceholder.typicode.com/photos?_limit=10";

    try {

        let respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Error al obtener las fotos");
        }

        let datos = await respuesta.json();

        galeria.innerHTML = "";

        datos.forEach((foto) => {

            galeria.innerHTML += `
                <div class="card">
                    <img src="${foto.thumbnailUrl}" width="150" alt="foto ${foto.id}">
                    <p><strong>ID:</strong> ${foto.id}</p>
                    <p><strong>Título:</strong> ${foto.title}</p>
                </div>
            `;

        });

    } catch (error) {

        galeria.innerHTML = `<p>${error.message}</p>`;

    }
}


// ================= CLIMA =================

async function peticionClima() {

    let ciudad = ciudadInput.value.trim();
    let apiKey = "48d54f79c1716885fb0cd58b5852d443";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}&units=metric&lang=es`;

    try {

        let respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Ciudad no encontrada o API key inválida");
        }

        let datos = await respuesta.json();

        resultadoClima.innerHTML = `
            <div class="card">
                <h3>${datos.name}</h3>
                <p>🌡 Temperatura: ${datos.main.temp} °C</p>
                <p>☁ Clima: ${datos.weather[0].description}</p>
                <p>💨 Viento: ${datos.wind.speed} m/s</p>
            </div>
        `;

    } catch (error) {

        resultadoClima.innerHTML = `<p>${error.message}</p>`;

    }
}


// ================= POKEDEX =================
async function buscarPokemon() {

    let nombre = pokemonInput.value.toLowerCase().trim();
    let url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

    try {

        let respuesta = await fetch(url);

        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado");
        }

        let datos = await respuesta.json();

        // Imagen
        let imagen = datos.sprites.other["official-artwork"].front_default;

        // Habilidades
        let habilidades = datos.abilities
            .map(h => h.ability.name)
            .join(", ");

        // Stats (poderes)
        let stats = datos.stats
            .map(s => `${s.stat.name}: ${s.base_stat}`)
            .join("<br>");

        resultadoPokemon.innerHTML = `
            <div class="pokemon-card">
                <h3>${datos.name.toUpperCase()}</h3>
                <img src="${imagen}">
                <p><strong>Habilidades:</strong> ${habilidades}</p>
                <p><strong>Stats:</strong><br>${stats}</p>
                <p><strong>Altura:</strong> ${datos.height}</p>
                <p><strong>Peso:</strong> ${datos.weight}</p>
            </div>
        `;

    } catch (error) {

        resultadoPokemon.innerHTML = `<p>${error.message}</p>`;

    }
}