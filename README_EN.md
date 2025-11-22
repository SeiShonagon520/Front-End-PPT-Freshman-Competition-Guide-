# CyberScholar Survival Guide 🎓🚀

A cyberpunk-themed interactive survival guide for the modern digital scholar. This application takes users on a journey through the challenges and strategies of navigating the tech world, featuring immersive storytelling, data visualization, and smooth scroll interactions.

![Project Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## 📖 About

The **CyberScholar Survival Guide** is a React-based web application designed as a vertical scrolling presentation. It guides the user through 6 distinct phases of "awakening" and "survival" in the digital age, offering insights into roles (Coder, PM, Designer), tools (Hardware, Software), and strategies for success.

### ✨ Key Features
- **Immersive UI**: Cyberpunk aesthetic with dark modes, neon accents, and responsive layout.
- **Smooth Navigation**: Full-screen snap scrolling for a presentation-like experience.
- **Interactive Elements**: Built with Framer Motion for engaging animations.
- **Data Visualization**: Integrated Recharts for displaying stats and trends.

## 🗺️ Journey Map (Sections)

The application is structured into 6 narrative parts:

1.  **Part 1: Awakening** 👁️
    -   *Boot*: System initialization and introduction.
    -   *Anxiety*: Identifying the challenges.
    -   *Truth*: Revealing the reality of the field.
2.  **Part 2: Class Selection** 🛡️
    -   Explore different paths: *Coder*, *Product Manager*, *Designer*.
3.  **Part 3: The Arsenal** ⚔️
    -   Tools of the trade: *Hardware*, *Software*, and *Intel* (Information).
4.  **Part 4: Strategy** ♟️
    -   *Teammate*: Importance of collaboration.
    -   *Quadrant*: Strategic positioning.
    -   *Combo*: Synergizing skills.
5.  **Part 5: Simulation** 🎮
    -   *Defense*: Protecting your work and mental health.
    -   *Graveyard*: Learning from failures.
6.  **Part 6: Endgame** 🏁
    -   *Timeline*: Career trajectory.
    -   *Mental*: Psychological resilience.
    -   *Download*: Key takeaways and resources.

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Charts**: [Recharts](https://recharts.org/)

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1.  Clone the repository (if applicable) or navigate to the project directory.
2.  Install dependencies:
    ```bash
    npm install
    ```

### Configuration

1.  Create a `.env.local` file in the root directory.
2.  (Optional) If required by specific features, add your API keys:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

### Running Development Server

Start the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

To build the application for deployment:
```bash
npm run build
```
This will generate static files in the `dist` directory.

## 📂 Project Structure

```
src/
├── components/         # Reusable UI components
│   ├── slides/         # Individual slide components for each section
│   │   ├── Part1_...
│   │   ├── Part2_...
│   │   └── ...
├── App.tsx            # Main application layout and slide orchestration
├── index.tsx          # Entry point
├── index.css          # Global styles and Tailwind directives
└── types.ts           # TypeScript definitions
```
