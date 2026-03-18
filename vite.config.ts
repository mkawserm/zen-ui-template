import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'
import viteReact from '@vitejs/plugin-react'

import { tanstackRouter } from '@tanstack/router-plugin/vite'
import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'


const domain = process.env.DOMAIN || process.env.VITE_DOMAIN || ""


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    devtools(),
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
      // routeFileIgnorePattern: "**/*.ts"
    }),
    viteReact(),
    tailwindcss(),
  ],

  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },

  build: {
    minify: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          // Group vendor libs into their own chunk
          vendor: [
            '@base-ui/react',
            '@hookform/resolvers',
            '@radix-ui/react-avatar',
            // '@tailwindcss/vite', //do not comment out
            '@tanstack/react-devtools',
            '@tanstack/react-query',
            '@tanstack/react-router',
            '@tanstack/react-router-devtools',
            // '@tanstack/router-plugin', // do not comment out
            // 'axios',
            'class-variance-authority',
            'clsx',
            'cmdk',
            // 'date-fns',
            'embla-carousel-react',
            'input-otp',
            'lucide-react',
            'next-themes',
            'radix-ui',
            'react',
            'react-day-picker',
            'react-dom',
            'react-hook-form',
            'react-resizable-panels',
            'react-top-loading-bar',
            // 'recharts',
            // 'sonner',
            // 'vaul',
            // 'zod',
            // 'zustand'
          ],
          // Or split by feature/library
          charts: ['recharts'],
          utils: ['axios', 'date-fns'],
          lib: [
            'sonner',
            'vaul',
            'zod',
            'zustand'
          ]
        }
      }
    }
  },

  define: {
    __DOMAIN__: JSON.stringify(domain),
  },

  server: {
    proxy: {
      '/api': {
        target: 'http://cloud.zen.ext:8080',
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/api/, ''),
      },

      '/account/api': {
        target: 'http://cloud.zen.ext:8080',
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/api/, ''),
      },

      '/admin/api': {
        target: 'http://cloud.zen.ext:8080',
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/api/, ''),
      },

      // '/favicon.ico': {
      //   target: 'http://zen.ext:8080',
      //   changeOrigin: true,
      //   // rewrite: (path) => path.replace(/^\/api/, ''),
      // },

    },
  },
})
