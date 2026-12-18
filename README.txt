NEON COAST — Browser Open-World Starter

FILES
- index.html: complete playable 3D game starter.

RUN
1. Save index.html in a folder.
2. Open it using a local web server (recommended; ES modules do not reliably run from file://).
   Easiest: install VS Code + Live Server, right-click index.html, choose "Open with Live Server".
   Or, if Python is installed, open a terminal in the folder and run:
       python -m http.server 8000
   Then visit http://localhost:8000
3. Internet is required to load Three.js from jsDelivr.

CONTROLS
PC:
- WASD / arrow keys: move or drive
- Shift: run
- E: enter/exit the red car (walk close first)
- C: switch third-person / first-person camera
- Mouse is not needed in this starter.

Mobile:
- Left virtual joystick: move/steer
- RUN: run on foot
- ENTER: enter/exit the red car (walk close first)
- CAM: switch camera

NOTES
- This is an original, playable prototype with a procedurally generated coastal city.
- It is not Rockstar's GTA Vice City and does not include Rockstar assets.
- The city is a large explorable starter environment, not a finished commercial-scale game.
- Next development stages: collision/traffic AI, missions, interiors, audio, better character/car models,
  save/load, touch look controls, and performance optimization.
