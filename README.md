# Interactive Folder Animation

A mesmerizing 3D interactive folder component built with Next.js and Tailwind CSS, featuring smooth animations, CSS transforms, and a stunning background gradient that creates an immersive visual experience.

## ✨ Features

- **3D Folder Interaction** - Realistic folder opening animation with perspective transforms
- **Smooth CSS Animations** - Fluid transitions using CSS transforms and transitions
- **Dynamic File Animation** - Individual files animate with staggered rotations on hover
- **Beautiful Background Gradient** - Complex conic and radial gradients creating depth
- **Responsive Design** - Grid-based layout that adapts to different screen sizes
- **Pure CSS Implementation** - No external animation libraries, just pure CSS magic
- **Interactive Hover States** - Engaging hover effects that bring the folder to life

## 🎭 Live Demo

Link: [https://folder-ofcljaved.vercel.app/](https://folder-ofcljaved.vercel.app/)
Experience the interactive folder animation in action! Hover over the folder to see it open with smooth 3D transforms, and watch as individual files animate with beautiful staggered rotations.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with enhanced metadata
│   ├── page.tsx            # Main page with folder grid layout
│   └── globals.css         # Global styles with animations and gradients
├── components/
│   ├── folder-back.tsx     # Folder back panel component
│   ├── folder-front.tsx    # Folder front panel with label
│   └── folder-files.tsx    # Dynamic file list component
└── lib/
    └── utils.ts            # Utility functions and class merging
```

## 🎨 How It Works

### 3D Folder Animation
The folder uses CSS Grid with subgrid support and advanced CSS transforms:
- **Perspective Transforms**: Creates realistic 3D space with `perspective(1000px)`
- **Rotate3D**: Smooth rotation animations on X, Y, and Z axes
- **Origin Control**: Animations pivot from the bottom for natural folder movement

### Interactive States
- **Hover Effect**: Folder rotates 25° on Y-axis when hovered
- **Front Panel**: Opens downward with -55° rotation on X-axis
- **File Animation**: Each file rotates with staggered angles based on position
- **File Hover**: Individual files lift up with additional Y-axis translation

### Background Gradient Magic
The stunning background uses multiple gradient layers:
- **Conic Gradients**: Create geometric patterns with color transitions
- **Radial Gradients**: Add depth and focus to the center
- **Linear Gradients**: Provide smooth color blending
- **Dynamic Sizing**: Uses CSS custom properties for responsive scaling

## 🎯 Component Architecture

### FolderBack Component
- Creates the folder's back panel with rounded corners
- Uses pseudo-elements for complex shape construction
- Implements the folder tab with radial gradient effects

### FolderFront Component
- Handles the main folder front with "Students" label
- Creates the folder tab using before/after pseudo-elements
- Implements smooth rotation animations

### FolderFiles Component
- Renders dynamic file list with staggered animations
- Each file gets a unique rotation factor for individual movement
- Implements hover lift effects for enhanced interactivity

## 🎨 CSS Animation Techniques

### Transform3D Classes
```css
.threed:hover {
  transform: perspective(1000px) rotate3d(0, 1, 0, 25deg);
}

.threed:hover .threed-front {
  transform: perspective(12000px) rotate3d(1, 0, 0, -55deg);
}
```

### Staggered File Animation
```css
.threed:hover .threed-file {
  --deg: calc(var(--factor) * -10deg);
  transform: perspective(12000px) rotate3d(1, 0, 0, var(--deg));
}
```

### Background Gradient System
The background uses CSS custom properties and complex gradient combinations:
- **Geometric Patterns**: Conic gradients create triangular tessellations
- **Depth Perception**: Radial gradients provide focal points
- **Color Harmony**: Smooth transitions between neutral tones

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd folder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   bun dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## 🎨 Customization

### Changing Folder Colors
Modify the color variables in the CSS:
```css
.bg-yellow-400  /* Front panel */
.bg-yellow-600  /* Back panel */
```

### Adjusting Animation Speed
Modify the transition duration in the CSS:
```css
transition-all duration-300 ease-in-out
```

### Background Pattern Size
Adjust the background scale using CSS custom properties:
```css
--s: 10vmax;  /* Background pattern size */
```

## 🔧 Technical Details

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom CSS animations
- **CSS Features**: Grid subgrid, CSS transforms, custom properties
- **Browser Support**: Modern browsers with CSS Grid and Transform3D support
- **Performance**: Hardware-accelerated animations using CSS transforms

## 🌟 What Makes This Special

This project demonstrates the power of pure CSS for creating engaging 3D animations:
- **No JavaScript Required**: All animations are CSS-driven
- **Smooth Performance**: Hardware acceleration through CSS transforms
- **Creative Background**: Complex gradient patterns that add visual depth
- **Realistic Physics**: Natural folder opening motion with proper perspective
- **Accessible Design**: Smooth animations that enhance user experience

