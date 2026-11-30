import jsonNoticias from '../noticias.json' with { type: 'json' };

const titular = document.getElementById("titular");
const noticiasInicio = document.getElementsByClassName("noticias");
const botonPortada = document.getElementById("portada");
const botonCategorias = document.getElementById("categorias");
const botonGraficos = document.getElementById("graficos");
const urgentes = document.getElementById("urgentes");


const arrayMapNoticias = jsonNoticias.map(objeto => new Map(Object.entries(objeto)));
const arrayTitulo = arrayMapNoticias.map(mapa => mapa.get("titulo"));
const arrayResumen = arrayMapNoticias.map(mapa => mapa.get("resumen"));
const arrayContenido = arrayMapNoticias.map(mapa => mapa.get("contenido"));
const arrayAutor = arrayMapNoticias.map(mapa => mapa.get("autor"));
const arrayCategoria = arrayMapNoticias.map(mapa => mapa.get("categoria"));
const arrayFechaPublicacion = arrayMapNoticias.map(mapa => mapa.get("fechaPublicacion"));
const arrayImagen = arrayMapNoticias.map(mapa => mapa.get("imagen"));
const arrayVotos = arrayMapNoticias.map(mapa => mapa.get("votos"));

let indexTitular = 0;
function mostrarTitular() {
    const element = arrayTitulo[indexTitular];
    titular.innerText = element;
    indexTitular++;
    if (indexTitular == arrayTitulo.length) indexTitular = 0;
}

mostrarTitular();
const temporizadorTitular = setInterval(mostrarTitular, 2000);


function crearNoticias(elemento) {
    noticiasInicio[0].innerHTML = "";

    for (let i = 0; i < arrayMapNoticias.length; i++) {
        if (elemento && arrayCategoria[i] !== elemento) {
            continue;
        }

        const tarjetaNoticia = document.createElement("article");
        const tituloTarjeta = document.createElement("h1");
        const resumenTarjeta = document.createElement("h3");
        const autorTarjeta = document.createElement("p");
        const categoriaTarjeta = document.createElement("p");
        const fechaTarjeta = document.createElement("p");
        const imagenTarjeta = document.createElement("img");
        const votosTarjeta = document.createElement("p");

        categoriaTarjeta.innerText = arrayCategoria[i];
        tituloTarjeta.innerText = arrayTitulo[i];
        autorTarjeta.innerText = arrayAutor[i];
        resumenTarjeta.innerText = arrayResumen[i];
        imagenTarjeta.setAttribute("src", "./imagenes/" + arrayImagen[i]);

        fechaTarjeta.innerText = arrayFechaPublicacion[i];
        votosTarjeta.innerText = arrayVotos[i];

        tarjetaNoticia.appendChild(categoriaTarjeta);
        tarjetaNoticia.appendChild(tituloTarjeta);
        tarjetaNoticia.appendChild(autorTarjeta);
        tarjetaNoticia.appendChild(resumenTarjeta);
        tarjetaNoticia.appendChild(imagenTarjeta);
        tarjetaNoticia.appendChild(fechaTarjeta);
        tarjetaNoticia.appendChild(votosTarjeta);

        noticiasInicio[0].appendChild(tarjetaNoticia);
    }
}


crearNoticias();

botonPortada.addEventListener("click", (e) => {
    e.preventDefault();
    crearNoticias();
});

botonCategorias.addEventListener("click", (e) => {
    e.preventDefault();
    urgentes.innerHTML = "";
    seleccionarCategorias();
});




function seleccionarCategorias() {
    const select = document.createElement('select');
    select.id = 'selectCategorias';

    const opcionDefault = document.createElement('option');
    opcionDefault.value = "";
    opcionDefault.textContent = "Todas las categorías";
    select.appendChild(opcionDefault);

    const categoriasUnicas = [...new Set(arrayCategoria)];

    for (let i = 0; i < categoriasUnicas.length; i++) {
        const option = document.createElement('option');
        option.value = categoriasUnicas[i];
        option.textContent = categoriasUnicas[i];
        select.appendChild(option);
    }
    urgentes.appendChild(select);
    select.addEventListener("change", (e) => {
        const categoriaSeleccionada = e.target.value;
        crearNoticias(categoriaSeleccionada);
    });
}

botonGraficos.addEventListener("click", (e) => {
    e.preventDefault();
    createChart();
})


let grafico = null;
function createChart(datos) {
    if (grafico != null) {
        grafico.destroy();
    }

    const main = document.getElementsByTagName("main")[0];
    main.innerHTML = "";
    const ids = arrayMapNoticias.map(mapa => mapa.get("id"));
    const chart = document.createElement("canvas");
    const contenedor = document.createElement("div");
    contenedor.style.width = "800px";
    contenedor.style.height = "400px";
    contenedor.appendChild(chart);
    main.appendChild(contenedor);

    const data = {
        labels: ids,
        datasets: [{
            label: 'Votos',
            data: arrayVotos,
            backgroundColor: [
                'rgba(231, 76, 60, 0.85)',
                'rgba(52, 152, 219, 0.85)',
                'rgba(46, 204, 113, 0.85)',
                'rgba(241, 196, 15, 0.85)',
                'rgba(155, 89, 182, 0.85)',
                'rgba(230, 126, 34, 0.85)',
                'rgba(26, 188, 156, 0.85)',
                'rgba(232, 67, 147, 0.85)',
                'rgba(52, 73, 94, 0.85)',
                'rgba(149, 165, 166, 0.85)'
            ]
        }]
    };

    const config = {
        type: 'bar',
        data: data,
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'top' },
                title: {
                    display: true,
                    text: 'Votos por noticia'
                }
            }
        }
    };

    grafico = new Chart(chart, config);
}