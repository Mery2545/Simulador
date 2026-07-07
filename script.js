// ===============================
// TABLA DE GASTO METABÓLICO
// (Puedes cambiar los valores por los de tu guía)
// ===============================

const actividades = {
    "Sentado": 150,
    "Caminar": 250,
    "Cargar peso": 350,
    "Trabajo pesado": 500
};

// ===============================
// TABLA DE NIVELES
// (Modifica estos datos según tu guía)
// ===============================

const limites = [
    {
        min: 0,
        max: 200,
        accion: 30,
        limite: 31
    },
    {
        min: 201,
        max: 350,
        accion: 28,
        limite: 29
    },
    {
        min: 351,
        max: 500,
        accion: 26,
        limite: 27
    }
];

// Variables para guardar los gráficos
let graficoBarras = null;
let graficoLinea = null;

// ===============================
// FUNCIÓN PROMEDIO
// ===============================

function promedio(lista) {

    let suma = 0;

    for (let numero of lista) {
        suma += numero;
    }

    return suma / lista.length;
}

// ===============================
// FUNCIÓN PRINCIPAL
// ===============================

function calcular() {

    // ===========================
    // LEER TBH
    // ===========================

    let tbh = [

        Number(document.getElementById("tbh1").value),
        Number(document.getElementById("tbh2").value),
        Number(document.getElementById("tbh3").value),
        Number(document.getElementById("tbh4").value),
        Number(document.getElementById("tbh5").value)

    ];

    // ===========================
    // LEER TG
    // ===========================

    let tg = [

        Number(document.getElementById("tg1").value),
        Number(document.getElementById("tg2").value),
        Number(document.getElementById("tg3").value),
        Number(document.getElementById("tg4").value),
        Number(document.getElementById("tg5").value)

    ];

    // ===========================
    // VALIDAR
    // ===========================

    let datos = [...tbh, ...tg];

    for (let valor of datos) {

        if (isNaN(valor) || valor === 0) {

            alert("Completa todas las temperaturas.");

            return;

        }

    }

    // ===========================
    // PROMEDIOS
    // ===========================

    let promedioTBH = promedio(tbh);

    let promedioTG = promedio(tg);

    // ===========================
    // TGBH
    // ===========================

    let TGBHi = (0.7 * promedioTBH) + (0.3 * promedioTG);

    // ===========================
    // ACTIVIDAD
    // ===========================

    let nombre = document.getElementById("actividad").value;

    let gasto = actividades[nombre];

    // ===========================
    // TIEMPO
    // ===========================

    let minutos = Number(document.getElementById("tiempo").value);

    if (isNaN(minutos) || minutos <= 0) {

        alert("Ingresa el tiempo trabajado.");

        return;

    }

    let kcal = gasto * (minutos / 60);

    // ===========================
    // BUSCAR LÍMITES
    // ===========================

    let nivelAccion = 0;

    let valorLimite = 0;

    for (let fila of limites) {

        if (gasto >= fila.min && gasto <= fila.max) {

            nivelAccion = fila.accion;

            valorLimite = fila.limite;

        }

    }

    // ===========================
    // ESTADO
    // ===========================

    let estado = "";

    if (TGBHi < nivelAccion) {

        estado = "Seguro";

    }

    else if (TGBHi < valorLimite) {

        estado = "Nivel de Acción";

    }

    else {

        estado = "Valor Límite";

    }

    // ===========================
    // MOSTRAR RESULTADOS
    // ===========================

    document.getElementById("promedioTBH").innerHTML =
        "Promedio TBH: " + promedioTBH.toFixed(2) + " °C";

    document.getElementById("promedioTG").innerHTML =
        "Promedio TG: " + promedioTG.toFixed(2) + " °C";

    document.getElementById("tgbh").innerHTML =
        "TGBH: " + TGBHi.toFixed(2) + " °C";

    document.getElementById("metabolico").innerHTML =
        "Gasto metabólico: " + kcal.toFixed(2) + " kcal";

    document.getElementById("riesgo").innerHTML =
        "Estado: " + estado;

    // ===========================
    // SEMÁFORO
    // ===========================

    let semaforo = document.getElementById("semaforo");

    if (estado === "Seguro") {

        semaforo.style.background = "green";

    }

    else if (estado === "Nivel de Acción") {

        semaforo.style.background = "yellow";

    }

    else {

        semaforo.style.background = "red";

    }

    // ===========================
    // ELIMINAR GRÁFICOS ANTERIORES
    // ===========================

    if (graficoBarras !== null) {

        graficoBarras.destroy();

    }

    if (graficoLinea !== null) {

        graficoLinea.destroy();

    }

    // ===========================
    // GRÁFICO DE BARRAS
    // ===========================

    graficoBarras = new Chart(

        document.getElementById("grafico"),

        {

            type: "bar",

            data: {

                labels: [

                    "TGBH",

                    "Nivel Acción",

                    "Valor Límite"

                ],

                datasets: [

                    {

                        label: "Temperatura",

                        data: [

                            TGBHi,

                            nivelAccion,

                            valorLimite

                        ]

                    }

                ]

            }

        }

    );

    // ===========================
    // GRÁFICO DE LÍNEA
    // ===========================

    graficoLinea = new Chart(

        document.getElementById("graficoTiempo"),

        {

            type: "line",

            data: {

                labels: [

                    "1",

                    "2",

                    "3",

                    "4",

                    "5"

                ],

                datasets: [

                    {

                        label: "TBH",

                        data: tbh

                    }

                ]

            }

        }

    );

}