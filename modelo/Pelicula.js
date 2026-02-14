class Pelicula {
  constructor(id, titulo, genero, anio) {
    this.id = id;
    this.titulo = titulo;
    this.genero = genero;
    this.anio = anio;
  }

  mostrar() {
    return this.id + " - " + this.titulo + " (" + this.genero + ", " + this.anio + ")";
  }
}

module.exports = { Pelicula };
