# Crédito de Consumo — Mockup

Mockup de una app de simulación de crédito de consumo construido con **React + Next.js (App Router) + Material‑UI**. No tiene backend: todo el cálculo se realiza en el cliente.

## Características

- Dos paneles (cards) lado a lado:
  - **Izquierdo:** sliders para `Monto a solicitar` y `Cantidad de cuotas`, con opción de switch a entrada manual.
  - **Derecho:** resumen visual con la **cuota mensual**, **tasa anual** (calculada según monto y plazo), **total intereses** y **total a pagar**, además del rango del calendario.
- **Meses de gracia** (0, 1 o 2): durante el período de gracia no se paga y el interés capitaliza. El calendario se ajusta automáticamente.
- **Calendario de pagos** (modal) con detalle mes a mes (cuota, capital, interés, saldo y estado: gracia/pago).
- Botón **Continuar con la solicitud** que lleva a un **formulario simple** (`/solicitud`) con validación, donde el usuario envía sus datos al ejecutivo. Se muestra una vista de confirmación al enviar.
- UI moderna con paleta personalizada y tarjetas animadas (Material‑UI v6).

## Stack

- React 18
- Next.js 14 (App Router)
- Material‑UI 6 (`@mui/material`, `@mui/icons-material`, `@emotion/*`)

## Instalación

```bash
npm install
npm run dev
```

Luego abre [http://localhost:3000](http://localhost:3000).

## Estructura

```
app/
  layout.js            # Layout raíz + ThemeRegistry (MUI SSR)
  theme.js             # Tema MUI personalizado
  page.js              # Página principal (simulador con 2 cards)
  solicitud/page.js    # Formulario de solicitud al ejecutivo
components/
  AppBarTop.js         # Barra superior
  SimulatorPanel.js    # Card izquierda: sliders / inputs manuales / gracia
  SummaryPanel.js      # Card derecha: resumen y CTA
  ScheduleDialog.js    # Modal con calendario de pagos
lib/
  loan.js              # Lógica de cálculo (sistema francés + gracia)
  storage.js           # Persistencia simple en sessionStorage
```

## Lógica de cálculo

- **Cuota fija** por sistema francés: `cuota = P · i · (1+i)^n / ((1+i)^n - 1)`.
- **Tasa anual demo** dependiente del monto y del plazo (rangos definidos en `lib/loan.js`). Es una tabla referencial pensada para el mockup.
- **Meses de gracia:** durante esos meses no se paga, el interés se capitaliza al saldo. El calendario incluye filas marcadas como `Gracia` antes de las cuotas regulares.

> Producto demostrativo. Las tasas son referenciales y no constituyen una oferta.
