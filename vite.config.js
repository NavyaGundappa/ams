import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: false,
            },
        }),
    ],

    resolve: {
        alias: {
            "@": path.resolve("resources/js"),
            "ziggy-js": path.resolve("vendor/tightenco/ziggy/dist/index.js"),
        },
    },

    server: {
        host: '127.0.0.1',
        port: 5173,
    },
});
