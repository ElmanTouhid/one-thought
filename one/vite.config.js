
// Load Vite's configuration helper.
import { defineConfig } from 'vite'

// Enable React support in Vite.
import react from '@vitejs/plugin-react'

// Enable Tailwind CSS processing in Vite.
import tailwindcss from '@tailwindcss/vite'

// Configure the Vite build and development server.
export default defineConfig({
  // Add the plugins used by this project.
  plugins: [
    // Add JSX and React support.
    react(),

    // Process Tailwind CSS styles.
    tailwindcss(),
  ],
})
