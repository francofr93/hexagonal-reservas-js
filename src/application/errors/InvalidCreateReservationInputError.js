/** Error de aplicación para datos de entrada ausentes o con formato inválido. */
export class InvalidCreateReservationInputError extends Error {
  constructor(message) {
    super(message);
    this.name = "InvalidCreateReservationInputError";
  }
}
