import { InvalidReservationPeriodError } from "../../../domain/reservation.js";
import { InvalidCreateReservationInputError } from "../../../application/errors/InvalidCreateReservationInputError.js";

function requestInput(body) {
  const data = typeof body === "object" && body !== null ? body : {};
  return {
    requester: data.requester,
    room: data.room,
    startsAt: data.startsAt,
    endsAt: data.endsAt,
  };
}

/** @param {unknown} error @param {import("express").Response} response */
function sendError(error, response) {
  if (error instanceof InvalidCreateReservationInputError || error instanceof InvalidReservationPeriodError) {
    response.status(400).json({ message: error.message });
    return;
  }
  console.error(error);
  response.status(500).json({ message: "Error interno del servidor." });
}

export class ReservationController {
  /**
   * @param {import("../../../application/ports/ports.js").CreateReservationPort} createReservation
   * @param {import("../../../application/ports/ports.js").ListReservationsPort} listReservations
   */
  constructor(createReservation, listReservations) {
    this.createReservation = createReservation;
    this.listReservations = listReservations;

    this.create = async (request, response) => {
      try {
        const reservation = await this.createReservation.execute(requestInput(request.body));
        response.status(201).json(reservation);
      } catch (error) {
        sendError(error, response);
      }
    };

    this.list = async (_request, response) => {
      try {
        const reservations = await this.listReservations.execute();
        response.status(200).json(reservations);
      } catch (error) {
        sendError(error, response);
      }
    };
  }
}
