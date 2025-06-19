# 🏛️ Interactive AR-Powered Virtual Heritage Tour of Patan Durbar Square

> A browser-based, interactive 360° virtual tour of Patan Durbar Square (UNESCO World Heritage Site), combining immersive panoramic images with AR features like hotspots, narration, and progress tracking.

-

## 📌 Project Overview

This project simulates a guided tour experience of Patan Durbar Square using web-based AR and 360° imaging technologies. Users can explore monuments, read or listen to historical facts, navigate between scenes, and track their progress — all from a browser.

<!-- Future plan: apps -->

---

## 🌟 Key Features

- **360° Panoramic Views** – Immersive virtual sphere using high-resolution equirectangular images.
- **Hotspot Mapping** – Clickable points show info and trigger voice narration.
- **Text ↔ Voice Narration** – Toggle between text popups or auto speech using Web Speech API.
- **Scene Navigation** – Arrows/menu to move through different scenes of Patan.
- **Progress Tracking** – Visited spots tracked; optional badge/fact unlocks.
<!-- - **Chatbot Tour Guide (Planned)** – Ask questions and get local AI-based answers. -->

---

## 🧰 Technologies Used

| Feature | Technology |
|--------|-------------|
| AR & 360° Scene Rendering | [A-Frame (WebVR)](https://aframe.io) |
| Interactivity & Logic | JavaScript |
| Speech Narration | Web Speech API |
| UI Styling | HTML & CSS |
| State & Data | JSON / `localStorage` |

---

## 🧭 User Flow

1. Open the tour in a web browser (desktop or mobile).
2. Look around the 360° environment using mouse or mobile sensors.
3. Click on **hotspots** to see details about temples and monuments.
4. Choose between **text or voice** mode.
5. Navigate to other scenes using arrows or menu.
6. Track your exploration progress.
7. Get badges or get a tour summary at the end.

---

## 🛠️ How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/pgs-software-club/AR-Virtual-Tour.git
   cd AR-Virtual-Tour

