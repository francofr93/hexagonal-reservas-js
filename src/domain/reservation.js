/**
 * @typedef {Object} ReservationDetails
 * @property {string} requester
 * @property {string} room
 * @property {Date} startsAt
 * @property {Date} endsAt
 */

/**
 * @typedef {Object} Reservation
 * @property {string} id
 * @property {string} requester
 * @property {string} room
 * @property {string} startsAt
 * @property {string} endsAt
 */

export class InvalidReservationPeriodError extends Error {
  constructor() {
    super("endsAt debe ser posterior a startsAt.");
    this.name = "InvalidReservationPeriodError";
  }
}

/** @param {string} id @param {ReservationDetails} details @returns {Reservation} */
export function buildReservation(id, details) {
  if (details.startsAt >= details.endsAt) {
    throw new InvalidReservationPeriodError();
  }

  return {
    id,
    requester: details.requester,
    room: details.room,
    startsAt: details.startsAt.toISOString(),
    endsAt: details.endsAt.toISOString(),
  };
}
