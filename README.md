# 🌌 Drift: interactive generative art

Thousands of particles flowing through a slowly changing **Perlin-noise flow field**. Your mouse bends the current: move it to pull the particles in, and hold it down to push them away.

**Live:** https://pratikshaboro25.github.io/drift-generative-art/

![Drift](screenshot.png)

## Controls

| Input | What it does |
| :-- | :-- |
| Move mouse | Pull particles toward the cursor |
| Hold mouse | Push particles away (and speed them up) |
| Click or `1`–`4` | Switch palette: Aurora, Ocean, Ember, Forest |
| `Space` | Pause or resume |
| `C` | Clear the canvas |
| `S` | Save the current frame as a PNG |
| `H` | Hide or show the help |

## How it works

1. **Flow field.** At each point on screen, `noise(x, y, time)` gives a number that's turned into an angle. Nearby points get similar angles, so particles move in smooth swirls instead of randomly. The `time` value slowly increases, so the whole field drifts.
2. **Particles.** Each particle feels the field's push, plus a pull from the mouse, and draws a short line from where it was to where it is now.
3. **Trails.** Instead of wiping the screen each frame, a nearly transparent rectangle is drawn over it. Old lines fade slowly, which creates the long silky trails.
4. **Performance.** The particle count scales with screen size (600–3,500), so it stays smooth on phones too.

Made with [p5.js](https://p5js.org). This is a web take on the kind of interactive visuals usually built in TouchDesigner, so anyone can open it in a browser.

## Ideas to extend

- React to music using the microphone (`p5.sound`'s amplitude)
- Use webcam motion to move the particles, like a TouchDesigner installation
- Export a looping video

## Run it

Open `index.html` in a browser. To host it: **Settings → Pages → Deploy from a branch → main → / (root)**.

---
Made by [Pratiksha Boro](https://github.com/Pratikshaboro25)
