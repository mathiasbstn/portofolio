import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { exec } from 'node:child_process';
import pkg from './package.json' with { type: 'json' };

function openInChrome(url: string) {
  if (process.platform === 'win32') {
    exec(`start chrome "${url}"`, (err) => {
      if (err) exec(`start "" "${url}"`);
    });
  } else if (process.platform === 'darwin') {
    exec(`open -a "Google Chrome" "${url}"`, (err) => {
      if (err) exec(`open "${url}"`);
    });
  } else {
    exec(`google-chrome "${url}" || xdg-open "${url}"`);
  }
}

function customDevBanner(): Plugin {
  let openedOnce = false;

  return {
    name: 'mathias-portfolio-dev-banner',
    configureServer(server) {
      const originalPrintUrls = server.printUrls;

      server.printUrls = () => {
        const localUrl =
          server.resolvedUrls?.local?.[0] ??
          `http://localhost:${server.config.server.port ?? 5173}/`;

        const reset = '\x1b[0m';
        const bold = '\x1b[1m';
        const dim = '\x1b[2m';
        const emerald = '\x1b[38;2;16;185;129m';
        const slate = '\x1b[38;2;148;163;184m';
        const cyan = '\x1b[38;2;56;189;248m';
        const white = '\x1b[97m';

        const pad = (text: string, visibleLen: number, width = 46) =>
          text + ' '.repeat(Math.max(0, width - visibleLen));

        const titleVisible = `MathiasS.  QA Portfolio v${pkg.version}`;
        const urlVisible = `➜ Local    ${localUrl}`;
        const browserVisible = `➜ Browser  Google Chrome (auto-open)`;
        const helpVisible = `r + enter  restart   ·   q + enter  quit`;

        console.log('');
        console.log(`${dim}  ╭${'─'.repeat(50)}╮${reset}`);
        console.log(
          `${dim}  │${reset}  ${pad(
            `${bold}${white}Mathias${slate}S${emerald}.${reset}  ${dim}QA Portfolio v${pkg.version}${reset}`,
            titleVisible.length
          )}  ${dim}│${reset}`
        );
        console.log(`${dim}  ├${'─'.repeat(50)}┤${reset}`);
        console.log(
          `${dim}  │${reset}  ${pad(
            `${emerald}●${reset} ${bold}${white}Status${reset}   ${emerald}Live & Ready${reset}`,
            '● Status   Live & Ready'.length
          )}  ${dim}│${reset}`
        );
        console.log(
          `${dim}  │${reset}  ${pad(
            `${emerald}➜${reset} ${bold}${white}Local${reset}    ${cyan}${localUrl}${reset}`,
            urlVisible.length
          )}  ${dim}│${reset}`
        );
        console.log(
          `${dim}  │${reset}  ${pad(
            `${emerald}➜${reset} ${bold}${white}Browser${reset}  ${slate}Google Chrome (auto-open)${reset}`,
            browserVisible.length
          )}  ${dim}│${reset}`
        );
        console.log(`${dim}  ├${'─'.repeat(50)}┤${reset}`);
        console.log(
          `${dim}  │${reset}  ${pad(
            `${dim}r + enter  restart   ·   q + enter  quit${reset}`,
            helpVisible.length
          )}  ${dim}│${reset}`
        );
        console.log(`${dim}  ╰${'─'.repeat(50)}╯${reset}`);
        console.log('');

        if (!openedOnce && !process.env.CI) {
          openedOnce = true;
          openInChrome(localUrl);
        }

        // Keep reference so TypeScript doesn't flag unused
        void originalPrintUrls;
      };
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), customDevBanner()],
  clearScreen: false,
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          icons: ['lucide-react'],
        },
      },
    },
  },
});
