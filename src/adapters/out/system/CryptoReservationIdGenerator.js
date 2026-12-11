import { randomUUID } from "node:crypto";

export class CryptoReservationIdGenerator {
  next() {
    return randomUUID();
  }
}
