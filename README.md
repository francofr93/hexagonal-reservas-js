# Reservas de salas con arquitectura hexagonal (JavaScript)

Versión en JavaScript de `Proyecto_Reservas_Hexagonal_TS`. Conserva el mismo flujo y la misma estructura de dominios, casos de uso, puertos y adaptadores. Como JavaScript no tiene interfaces nativas en tiempo de ejecución, los contratos de los puertos están documentados con JSDoc en `src/application/ports/ports.js`.

## Requisitos

- Node.js 24 o superior.
- npm.

## Ejecutar

En PowerShell, desde esta carpeta:

```powershell
npm install
npm run dev
```

El servidor escucha en `http://localhost:3000`.

## Rutas

- `GET /health`: confirma que el proceso HTTP está activo.
- `GET /api/reservations`: devuelve las reservas creadas en este proceso.
- `POST /api/reservations`: registra una reserva.

```powershell
$body = @{
  requester = "Ana Pérez"
  room = "Sala A"
  startsAt = "2026-12-15T14:00:00-05:00"
  endsAt = "2026-12-15T15:00:00-05:00"
} | ConvertTo-Json

Invoke-RestMethod -Method Post `
  -Uri http://localhost:3000/api/reservations `
  -ContentType "application/json" `
  -Body $body

Invoke-RestMethod -Method Get -Uri http://localhost:3000/api/reservations
```

El `POST` válido responde `201`; una entrada inválida responde `400`. Los datos se guardan en memoria y se eliminan al reiniciar el proceso.

## Estructura y flujo

```text
Cliente HTTP
  -> adaptador de entrada (Express)
  -> puerto de entrada (contrato JSDoc)
  -> caso de uso y dominio
  -> puerto de salida (contrato JSDoc)
  -> adaptador en memoria
```

