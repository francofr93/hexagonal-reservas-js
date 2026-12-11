export class InMemoryReservationRepository {
  constructor() {
    /** @type {Map<string, import("../../../domain/reservation.js").Reservation>} */
    this.items = new Map();
  }

  /** @param {import("../../../domain/reservation.js").Reservation} reservation */
  async save(reservation) {
    this.items.set(reservation.id, reservation);
    return reservation;
  }

  async findAll() {
    return [...this.items.values()].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  }
}
