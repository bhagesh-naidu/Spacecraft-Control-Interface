# Futuristic Spacecraft Control Interface

A calm, dark-themed mission-control surface designed for astronauts and ground teams to monitor spacecraft health, crew safety, navigation, and emergency responses.

This portfolio-grade project simulates real-time NASA-style telemetry, cockpit warnings, and an AI assistant combined into a clean, modern, and highly interactive terminal editorial layout.

## 🛰️ Key Features

- **Live Sim Moon Transit (Hero Canvas)**: An interactive HTML5 Canvas orbital map with a rocket transit scene that rotates and reacts to mouse/pointer movement.
- **Unified Telemetry readout**: Real-time status indicators for O2 reserves, fuel bank levels, cabin pressure, and flight distance progress.
- **Interactive Diagnostics Terminal Widget**: 
  - Streams real-time telemetry events automatically (O2 rates, pressure stability, radiation status, etc.).
  - **PING VEHICLE**: Simulates a telemetry ping returning link latency in milliseconds.
  - **SYS DUMP**: Prints a custom ASCII state table of life support, propulsion, and communication layers.
  - **CLEAR**: Wipes the console logs.
- **8 Core System Modules**: 
  - Filterable by *Safety*, *Flight*, and *Support* categories.
  - Dynamic detailed modals explaining the operation parameters of each system (Oxygen, Crew, Navigation, Comms, Fuel, Emergency, AI Assistant, and Vehicle Diagnostics).
- **Data Flow Mapping**: Clear visualization of sensor telemetry ingest pathways.
- **Fully Responsive**: Optimizes for mobile, tablet, and desktop viewports with responsive grid structures and layouts.

## 🛠️ Technology Stack

- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS (sleek dark mode, custom neon borders, typography hierarchies, and marquee indicators)
- **Logic**: Vanilla JavaScript (Canvas renderer, event listener tracking, log stream simulations, and modular detail injectors)

## 🚀 How to Run Locally

Since this is built directly on native web technologies, no heavy building or server compilation is required:

1. Clone or download this repository.
2. Open [index.html](index.html) directly in any modern web browser.
3. Scroll through sections and click **DETAIL** buttons or interactive terminal action controls to test the interface.
