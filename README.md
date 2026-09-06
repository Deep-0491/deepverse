# NexStudio | 3D Creator Portfolio

A high-end, avant-garde digital portfolio built for a 3D Creator. This project diverges from traditional web layouts, focusing on brutalist aesthetics, cinematic parallax, matrix-style text effects, and hyper-interactive physical UI elements.

## 🚀 Tech Stack

- **React (Vite)**: Lightning-fast project compilation and modern component architecture.
- **Tailwind CSS**: Utility-first styling utilized for complex responsive layouts, gradient implementations, and pixel-perfect design scaling (`clamp`).
- **Framer Motion**: The core engine driving all layout animations, custom cursor fluidity, scroll-linked parallax (useScroll, useTransform), and physical constraint dragging (drag, dragElastic, dragSnapToOrigin).
- **CSS3 / SVG Physics**: Employed for layout-stable pseudo-element glitch effects and computationally cheap, 60fps dynamic UI (like the ID lanyard string).

## 🛠️ Implementation Flow & Features Developed (So Far)

### 1. Global Interactions & Navigation
- **Fluid Custom Cursor**: 
  - Overrode the default system cursor with a sleek, glowing Nex-style triangle.
  - Context-aware: Snaps, scales up, and alters opacity based on clickable elements across the site.
- **Physics HoverMenu**: 
  - Replaced standard nav items with a heavily animated, dropdown-style anchor navigation system.
  - Items enter with a staggered 3D tilt (`rotateX`) and slide spring effect.
  - Tied natively to window scroll APIs for instant jump-to-section navigation.

### 2. Cinematic Hero Section
- **Pure CSS Glitch Typography**: 
  - Built a layout-stable matrix binary glitch effect out of pure CSS to avoid the jittering and content shifting caused by JS-based string replacement.
- **Deep Scroll Parallax**: 
  - Abandoned traditional scroll stacks. The Hero section utilizes an engineered negative parallax layout.
  - As the user scrolls down, the Hero scales down (1 to 0.9), fades out, and physically translates slightly downward to give the impression of pushing a glass pane over a movie poster.

### 3. About Section (The Physical ID Card)
- **Draggable Physics System**:
  - Implemented an interactive floating "Staff ID Card" that hangs from a digital lanyard/ribbon.
  - Users can physically drag the card completely off its axis 360-degrees.
  - Letting go uses `framer-motion`'s physical spring mechanics to snap it violently but smoothly back to its native origin point.
- **Mathematical Distance Reveal**:
  - Tied the absolute drag distance of the ID card (via basic trigonometry: Hypotenuse calculation of X/Y offset vectors) to the text content reveal logic. 
  - Information remains invisible at origin; it dynamically fades in proportional to the distance the ID card is pulled by the user.

### 4. Codebase Optimization
- Conducted deep cleaning and architectural optimization.
- Erased legacy components, unused SVG artifacts, scrolling marquees, and plain service cards to make room for a purely interactive UI suite.

---

### 🔜 Upcoming Focus
- Integrating the complex, high-impact **Projects Showcase** (Bento-Grid layout / Floating Parallax cards).
