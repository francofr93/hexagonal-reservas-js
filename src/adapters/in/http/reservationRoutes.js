import { Router } from "express";

/** @param {import("./ReservationController.js").ReservationController} controller */
export function createReservationRoutes(controller) {
  const router = Router();
  router.post("/", controller.create);
  router.get("/", controller.list);
  return router;
}
