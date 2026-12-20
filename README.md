# CRYPTFALL: DUSK

A high-performance, zero-dependency WebGL2 3D outdoor & caves zombie survival FPS built for modern browsers—with **Call of Duty PS5 DualSense Bluetooth controls**, **1P Solo & 2P Split-Screen Co-op**, **varied high-ground/low-ground terrain & walkable crystal caves**, and a **procedural horror soundtrack**.

## Run Locally Over HTTPS

Requires **Node.js 18+** and **OpenSSL** (preinstalled on macOS/Linux and Git Bash on Windows):

- **macOS / Linux:**
  ```bash
  ./start-https.sh
  ```
- **Windows:** Double-click `start-https.bat` or run:
  ```powershell
  node serve-https.mjs
  ```

Then open **`https://localhost:8443/`** in Chrome, Edge, Firefox, or Safari. (On first visit, accept the local self-signed certificate via *Advanced → Proceed to localhost*.)

> **Instant Free HTTPS via GitHub Pages:** Push this folder to a GitHub repository and enable **Settings → Pages → Deploy from branch (`main` / root)** to get a trusted public `https://<user>.github.io/<repo>/` URL with zero certificate prompts.

## PS5 DualSense (Call of Duty Layout)

Pair your PS5 DualSense (or PS4 DualShock) via Bluetooth (hold **Create + PS** until the lightbar flashes), open the game in Chrome/Edge/Safari, and press any button:

| Action | DualSense (Default) | Keyboard & Mouse |
|---|---|---|
| Move / Look | Left Stick / Right Stick | `WASD` / Mouse |
| Aim Down Sights (ADS) | `L2` *(switchable to `L1` in Pause)* | `Right Click` |
| Fire | `R2` *(switchable to `R1` in Pause)* | `Left Click` |
| Switch Weapon | `L1` & `R1` / `Triangle` / D-Pad | `1`–`4` / Scroll / `Q` |
| Reload / Loot & Revive | `Square` *(auto-reloads at 0 ammo)* | `R` / `E` |
| Jump / Crouch | `Cross (✕)` / `Circle (○)` | `Space` / `C` |
| Sprint / Melee Bash | `L3` / `R3` | `Shift` / `V` |
| Headlamp / Pause | `D-Pad Up` / `Options` | `F` / `P` |

## 2-Player Local Split-Screen Co-op

Select **2P Split-Screen Co-op** on the title screen:
- **1 Controller:** P1 uses Keyboard + Mouse; P2 automatically gets the connected DualSense.
- **2 Controllers:** P1 gets DualSense #1; P2 gets DualSense #2.
- **Shared Keyboard Fallback (P2):** `IJKL` move, `U`/`O` turn, `N`/`Enter` fire, `M` reload, `H` switch weapon, `Y` loot/revive.
