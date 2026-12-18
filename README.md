# NEON COAST — Stage 1

Original browser open-world prototype using React, TypeScript, Three.js and React Three Fiber.

## Included
- Procedurally generated city-block district chunks around the player
- Third-person / first-person camera toggle (`C`)
- Original placeholder character and supercar
- Four-character selector: Rething Das, Arindam, Arnab, Radhika (`1`–`4`)
- Keyboard movement, basic Gamepad API left-stick input
- Mobile virtual joystick, run, car and camera buttons

## Run locally
Install Node.js 20+, then in this folder run:

```bash
npm install
npm run dev
```

Open the localhost URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages
Build with `npm run build`, then publish the `dist/` folder using GitHub Pages. Vite is configured with relative asset paths (`base: './'`).

## Controls
- WASD / arrows: move or steer
- Shift: sprint (keyboard)
- E: enter/exit car
- C: switch camera
- 1–4: select character
- Controller: left analog stick movement/steering
- Mobile: joystick and action buttons

## Honest scope
This is Stage 1, not a finished AAA game. The character and car are original temporary geometry placeholders. The current streamed city is a starter district, not the full 20 km world. Stage 2 must add proper rigged character/vehicle assets, collision, camera look input, robust streaming, traffic, NPC navigation, missions and save data. No Rockstar assets, logos, maps, characters or vehicle models are included.
