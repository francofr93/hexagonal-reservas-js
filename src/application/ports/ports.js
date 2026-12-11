/** @typedef {import("../../domain/reservation.js").Reservation} Reservation */
/**
 * @typedef {Object} CreateReservationInput
 * @property {unknown} requester
 * @property {unknown} room
 * @property {unknown} startsAt
 * @property {unknown} endsAt
 */

/**
 * @typedef {Object} CreateReservationPort
 * @property {(input: CreateReservationInput) => Promise<Reservation>} execute
 */

/**
 * @typedef {Object} ListReservationsPort
 * @property {() => Promise<Reservation[]>} execute
 */

/**
 * @typedef {Object} ReservationRepositoryPort
 * @property {(reservation: Reservation) => Promise<Reservation>} save
 * @property {() => Promise<Reservation[]>} findAll
 */

/**
 * @typedef {Object} ReservationIdGeneratorPort
 * @property {() => string} next
 */

// Este módulo publica contratos para JSDoc y VS Code; no crea objetos en ejecución.
export {};
