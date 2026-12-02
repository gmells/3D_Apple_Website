


## <a name="introduction">:star2: Introduction</a>

This is a clone of Apple's iPhone 15 Pro website using React.js and TailwindCSS. It highlights the effective use of GSAP (Greensock Animations) and Three.js for displaying iPhone 15 Pro models in various colors and shapes.

## <a name="video">:movie_camera: Video</a>

https://github.com/user-attachments/assets/d19ab87c-a7ce-4cad-af7d-7b75a0c59f9f



## <a name="tech-stack">:gear: Tech Stack</a>

- React.js
- Three.js
- React Three Fiber
- React Three Drei
- GSAP (Greensock)
- Vite
- Tailwind CSS

## <a name="features">📋 Features</a>

👉 **Beautiful Subtle Smooth Animations using GSAP**: Enhanced user experience with seamless and captivating animations powered by GSAP.

👉 **3D Model Rendering with Different Colors and Sizes**: Explore the iPhone 15 Pro from every angle with dynamic 3D rendering, offering various color and size options.

👉 **Custom Video Carousel (made with GSAP)**: Engage users with a unique and interactive video carousel developed using GSAP for a personalized browsing experience.

👉 **Completely Responsive**: Consistent access and optimal viewing on any device with a fully responsive design that adapts to different screen sizes.



## <a name="quick-start">🤸 Quick Start</a>

Follow these steps to set up the project locally on your machine.

**Prerequisites**

Make sure you have the following installed on your machine:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en) 20.19 or newer (Vite 8 needs it)
- [npm](https://www.npmjs.com/) (Node Package Manager)

**Cloning the Repository**

```bash
git clone https://github.com/gmells/3D_Apple_Website.git
cd 3D_Apple_Website
```

**Installation**

Install the project dependencies using npm:

```bash
npm install
```

**Running the Project**

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser to view the project.




**Other commands**

```bash
npm run build      # production build into dist/
npm run preview_2  # serve the build with Vite on port 10000
npm run preview    # serve the build with `serve` on port 10000 (used for hosting)
npm run lint       # ESLint, zero warnings allowed
```

**Error monitoring (optional)**

Sentry is off unless you configure it. Copy `.env.example` to `.env.local` (git ignores it):

- `VITE_SENTRY_DSN` turns on Sentry in the browser;
- `SENTRY_AUTH_TOKEN`, `SENTRY_ORG` and `SENTRY_PROJECT` together upload source maps during `npm run build`.

Never commit the auth token.
