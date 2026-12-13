# Amer Karim — Venturi Flow (أنبوب فنتوري والتصريف)

An Arabic fluid-mechanics page: the discharge through a Venturi meter from the pressure difference across it, the pressure difference that a required discharge needs, and the mercury manometer that measures it. Pressure in Liquids covers hydrostatics; a flowing pipe and its throat were the gap.

Live page: https://amerkarim996.github.io/Amer-Karim-Venturi-Flow/

## What it does

**Card 1 — discharge from a pressure difference.** With pipe diameter D₁, throat diameter D₂, throat area A₂ = πD₂²/4 and β = D₂/D₁,

    Q = A₂ √(2Δp / (ρ(1 − β⁴)))

The page reports the discharge in L/s, the throat velocity and the pipe velocity. A 100 mm pipe with a 50 mm throat and 20 kPa across it passes 12.83 L/s, and the throat runs at 6.532 m/s against 1.633 m/s in the pipe, exactly four times faster because the area is a quarter.

**Card 2 — the pressure a discharge needs.** The same relation turned round,

    Δp = ρ (Q/A₂)² (1 − β⁴) / 2

and 12.8255 L/s through the same meter returns 20 kPa.

**Card 3 — the manometer.** A manometer whose liquid is heavier than the one flowing reads

    Δp = (ρ_m − ρ) g h

150 mm of mercury under water is 18.541 kPa, and that is the sort of reading a school Venturi rig actually shows.

## Refusals (all in Arabic)

- A throat diameter equal to or larger than the pipe diameter.
- A pressure difference, a discharge, a density or a manometer reading of zero or less.
- A manometer liquid no denser than the flowing liquid.
- Anything that is not a number.

## Limits

- Ideal flow. No discharge coefficient: a real Venturi meter passes about 0.97 to 0.99 of this, and the page neither applies one nor asks for one.
- Incompressible liquid, steady flow, horizontal meter. A gas needs its density at the throat pressure, and a vertical meter needs the elevation term, which the page does not carry.
- The pressure difference is between the upstream pipe and the throat at the same time; the page does not model the recovery downstream or the permanent loss.
- No cavitation check. The page does not compare the throat pressure with the vapour pressure, so it will happily report a throat pressure below what the liquid can sustain.
- One meter, one liquid. No viscosity, no Reynolds number, no correction for a badly made throat, and no reading of the manometer in any unit other than millimetres.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.