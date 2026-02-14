const readline = require("readline");
const { Pelicula } = require("./modelo/Pelicula");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let peliculas = [];
let id = 1;

function menu() {
  console.log("\n===== MENU =====");
  console.log("1. Agregar pelicula");
  console.log("2. Mostrar peliculas");
  console.log("3. Eliminar pelicula");
  console.log("4. Salir");

  rl.question("Seleccione una opcion: ", (opcion) => {
    if (opcion == "1") {
      agregar();
    } else if (opcion == "2") {
      mostrar();
    } else if (opcion == "3") {
      eliminar();
    } else if (opcion == "4") {
      console.log("Programa finalizado");
      rl.close();
    } else {
      console.log("Opcion no valida");
      menu();
    }
  });
}

function agregar() {
  rl.question("Titulo: ", (titulo) => {
    rl.question("Genero: ", (genero) => {
      rl.question("Anio: ", (anio) => {
        let pelicula = new Pelicula(id++, titulo, genero, anio);
        peliculas.push(pelicula);

        console.log("Pelicula agregada");
        menu();
      });
    });
  });
}

function mostrar() {
  console.log("\n--- LISTA ---");

  if (peliculas.length == 0) {
    console.log("No hay peliculas");
  } else {
    peliculas.forEach((p) => {
      console.log(p.mostrar());
    });
  }

  menu();
}

function eliminar() {
  rl.question("Ingrese id a eliminar: ", (valor) => {
    peliculas = peliculas.filter((p) => p.id != valor);

    console.log("Pelicula eliminada");
    menu();
  });
}

menu();
