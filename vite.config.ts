// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react({
//       babel: {
//         plugins: [['babel-plugin-react-compiler']],
//       },
//     }),
//   ],
// })

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // เมื่อไหร่ที่เรายิงไปที่ /api-sec มันจะส่งต่อไปที่ SEC ให้โดยอัตโนมัติ
      '/api-sec': {
        target: 'https://api.sec.or.th',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api-sec/, ''),
      },
    },
  },
});