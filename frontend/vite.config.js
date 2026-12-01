import { defineConfig } from 'vite';
export default defineConfig({build:{target:'esnext'},server:{proxy:{'/api':'http://localhost:4000','/verify':'http://localhost:4000'}}});
