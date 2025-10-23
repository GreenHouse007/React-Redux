# 🎨 Redux State Management Demo

A simple interactive **React + Redux Toolkit** project that demonstrates how to manage and synchronize UI state across multiple components.  
This demo includes theme switching, light/dark mode toggling, volume control with audio playback, and a basic counter — all powered by **Redux Toolkit** and **React Redux**.

---

## 🚀 Features

- **🖌 Theme Selector**  
  Choose from 3 color palettes that dynamically style the top bar.

- **🌗 Mode Toggle**  
  Switch between light and dark modes — updates the entire app theme via global Redux state.

- **🎵 Volume Control**  
  Start, stop, and adjust playback volume for a sample music track.

- **🔢 Counter**  
  Simple counter with increment/decrement buttons to show how numeric state updates propagate.

Each feature’s state is managed independently through **Redux slices**, showing modular and scalable state design.

---

## 🧱 Tech Stack

| Tool                  | Purpose                                     |
| --------------------- | ------------------------------------------- |
| **React 18+**         | UI library                                  |
| **Redux Toolkit 2.x** | Simplified Redux setup and slice management |
| **React Redux 9.x**   | Connects Redux to React via hooks           |
| **TypeScript**        | Type safety and maintainability             |
| **CSS (custom)**      | Light styling and layout control            |

---

## 🧩 Project Structure

src/
app/
store.ts # Redux store configuration
features/
theme/themeSlice.ts # Theme palette state
mode/modeSlice.ts # Light/Dark mode state
volume/volumeSlice.ts # Audio playback and volume state
counter/counterSlice.ts # Numeric counter state
components/
TopBar.tsx # Themed header bar
ControlPanel.tsx # Button navigation between sections
ThemePanel.tsx # Theme selection UI
ModePanel.tsx # Light/Dark toggle UI
VolumePanel.tsx # Music controls & slider
CounterPanel.tsx # Counter controls and display
App.tsx
App.css

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/redux-demo.git
   cd redux-demo
   ```

Install dependencies

npm install

Start the development server

npm start

The app should open automatically at http://localhost:3000

---

## 🧠 Learning Goals

This demo helps visualize and understand:

How to structure a Redux store with multiple slices

How useSelector and useDispatch connect React components to Redux

How Redux Toolkit’s createSlice simplifies action/reducer creation

How to separate global state (Redux) from local UI state (React useState)

The difference between local state (used for small, isolated interactions) and global state (used across multiple components)

---

## 🎨 Styling Notes

Layout is responsive and centered using flexbox/grid

Light and dark mode themes are dynamically applied using the .dark class on the app container

Panels and buttons have hover states and subtle elevation for clarity and interactivity

---

## 🧭 Next Steps / Ideas

✅ Add persistent state using redux-persist or localStorage

🌈 Animate theme transitions using framer-motion

🎧 Replace the static MP3 file with a streaming URL or playlist

🔁 Add a global “Reset All” button to showcase more Redux patterns
