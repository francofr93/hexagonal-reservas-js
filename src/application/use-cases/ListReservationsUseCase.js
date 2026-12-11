export class ListReservationsUseCase {
  /** @param {import("../ports/ports.js").ReservationRepositoryPort} reservations */
  constructor(reservations) {
    this.reservations = reservations;
  }

  async execute() {
    return this.reservations.findAll();
  }
}
