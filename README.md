
# 🌴 Vyan Website

**Project Name:** Vyan Website

**Mission Statement:**  
A premium, immersive travel experience platform designed to showcase the beauty of destinations (focused on Bali/Indonesia). The website combines cinematic visuals, smooth interactions, and practical travel guides to inspire and assist travelers in planning their journeys.

---

## ✨ Key Features

### 1. **Core Modules**
-   **Immersive Home Experience:** A visually stunning landing page featuring a full-screen hero section, curated travel guides, and interactive elements.
-   **Destination Showcase:** Dedicated pages for destinations (e.g., `app/destination`) featuring high-quality image galleries, cinematic video backgrounds, and detailed location information.
-   **Interactive Map:** A dynamic map section providing a visual overview of tour locations and points of interest.
-   **Tours & Guides:** Structured content presenting tour packages ("The Silence Between Waves", etc.) and travel philosophies.

### 2. **Functional Capabilities**
-   **Smooth Scrolling:** Integrated **Lenis** for a luxurious, fluid scrolling experience across the site.
-   **Cinematic Animations:** Powered by **GSAP** (GreenSock) and **Framer Motion** for complex scroll-triggered effects, parallax imagery, and smooth element transitions.
-   **Responsive Design:** Fully optimized layouts for both desktop and mobile devices, ensuring accessibility and visual fidelity across all screens.
-   **CMS Integration:** Built with **Contentful** support for managing dynamic content such as tour details and blog posts.

### 3. **UI/UX excellence**
-   **Premium Aesthetics:** Custom fonts (Montserrat, Tenor Sans), "grain" texture overlays, and sophisticated spacing.
-   **Dynamic Navigation:** Transparent-to-solid header transitions and intuitive navigation menus.
-   **FAQ & Support:** structured FAQ sections to address common traveler queries.

---

## 🛠 Tech Stack

### **Core Framework**
-   **[Next.js 16](https://nextjs.org/)** (App Router)
-   **[TypeScript](https://www.typescriptlang.org/)** for robust type safety.

### **UI & Styling**
-   **[Tailwind CSS](https://tailwindcss.com/)**: Utility-first CSS framework for rapid styling.
-   **[Radix UI](https://www.radix-ui.com/)**: Unstyled, accessible UI primitives (Separator, Slot).
-   **[Lucide React](https://lucide.dev/)** & **[React Icons](https://react-icons.github.io/react-icons/)**: Comprehensive icon libraries.

### **Animations & Effects**
-   **[GSAP](https://gsap.com/)**: Advanced animation timeline and ScrollTrigger control.
-   **[Framer Motion](https://www.framer.com/motion/)**: React-centric declarative animations.
-   **[Lenis](https://lenis.studio/)**: Smooth scroll normalization.

### **Backend & Content**
-   **[Contentful](https://www.contentful.com/)**: Headless CMS for content management.
-   **React Context**: For global state management (e.g., loading states).

---

## 🚀 Getting Started

### **Prerequisites**
-   **Node.js**: v18.17.0 or higher (v20+ recommended).
-   **Package Manager**: `npm`, `yarn`, or `pnpm` (Project appears to use standard npm/yarn/pnpm workflows).

### **Setup Steps**

1.  **Clone the Repository**
    ```bash
    git clone <repository-url>
    cd vyan-website
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    # or
    pnpm install
    # or
    yarn install
    ```

3.  **Environment Configuration**
    Create a `.env` (or `.env.local`) file in the root directory and configure your environment variables (e.g., Contentful API keys).
    ```bash
    # Example .env.local
    CONTENTFUL_SPACE_ID=your_space_id
    CONTENTFUL_ACCESS_TOKEN=your_access_token
    ```

4.  **Launch Development Server**
    ```bash
    npm run dev
    # or corresponding command
    ```
    Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## 📜 Essential Scripts

-   **`npm run dev`**: Starts the development server with Turbopack (`next dev --turbopack`).
-   **`npm run build`**: Builds the application for production usage.
-   **`npm run start`**: Starts the production server.
-   **`npm run lint`**: Runs ESLint to check for code quality issues.

---

## 📂 Project Structure

A quick breakdown of the core project structure:

-   **`/app`**: Contains the App Router pages and layouts.
    -   `page.tsx`: The main landing page (Home).
    -   `layout.tsx`: Root layout definition.
    -   `/destination`: Destination-specific pages.
-   **`/components`**: Reusable UI components.
    -   `/sections`: Large sections of pages (HeroHome, MapSection, GuideSection, etc.).
-   **`/lib`**: Utility functions, hooks, and context providers (e.g., `loading-context.tsx`).
-   **`/public`**: Static assets like images and fonts.

---

## 📝 Internal Documentation

*(This section can be expanded as the project creates more internal docs)*

-   **Deployment**: This project is optimized for deployment on [Vercel](https://vercel.com/docs).