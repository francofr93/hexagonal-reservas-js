import { buildReservation } from "../../domain/reservation.js";
import { InvalidCreateReservationInputError } from "../errors/InvalidCreateReservationInputError.js";

export class CreateReservationUseCase {
  /**
   * @param {import("../ports/ports.js").ReservationRepositoryPort} reservations
   * @param {import("../ports/ports.js").ReservationIdGeneratorPort} ids
   */
  constructor(reservations, ids) {
    this.reservations = reservations;
    this.ids = ids;
  }

  /** @param {import("../ports/ports.js").CreateReservationInput} input */
  async execute(input) {
    const details = this.validateInput(input);
    const reservation = buildReservation(this.ids.next(), details);
    return this.reservations.save(reservation);
  }

  validateInput(input) {
    return {
      requester: this.requiredText(input.requester, "requester"),
      room: this.requiredText(input.room, "room"),
      startsAt: this.validDate(input.startsAt, "startsAt"),
      endsAt: this.validDate(input.endsAt, "endsAt"),
    };
  }

  requiredText(value, field) {
    if (typeof value !== "string" || value.trim().length === 0) {
      throw new InvalidCreateReservationInputError(`${field} es obligatorio y debe ser texto.`);
    }
    return value.trim();
  }

  validDate(value, field) {
    const isoDateTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;
    if (typeof value !== "string" || !isoDateTime.test(value)) {
      throw new InvalidCreateReservationInputError(`${field} debe ser una fecha ISO con zona horaria.`);
    }
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) {
      throw new InvalidCreateReservationInputError(`${field} no representa una fecha válida.`);
    }
    return parsed;
  }
}
