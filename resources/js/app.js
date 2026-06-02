import "../css/app.css";

import { createApp, h } from "vue";
import { createInertiaApp } from "@inertiajs/vue3";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import { ZiggyVue } from "ziggy-js";
import { Ziggy } from "./ziggy"; // Ensure you ran 'php artisan ziggy:generate'

createInertiaApp({
    title: (title) => `${title ? `${title} | ` : "Welcome to"} AMS India`,

    // FIXED: Using resolvePageComponent is safer and standard for Vite
    // Note: Ensure your folder is named 'Pages' (Capital 'P')
    resolve: (name) => resolvePageComponent(
        `./pages/${name}.vue`,
        import.meta.glob("./pages/**/*.vue")
    ),

    // FIXED: Added 'el' to parameters
    setup({ el, App, props, plugin }) {
        createApp({ render: () => h(App, props) })
            .use(plugin)
            .use(ZiggyVue, Ziggy)
            // FIXED: Mount to 'el' passed by Inertia, NOT "body"
            // Mounting to "body" destroys the page scripts and causes blank screens
            .mount(el);
    },
});