import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./resources/**/*.blade.php",
        "./resources/**/*.js",
        "./resources/**/*.vue",
    ],
    corePlugins: {
        container: false,
    },
    theme: {
        extend: {
            colors: {
                fern: {
                    50: "#f5f9f4",
                    100: "#e7f3e5",
                    200: "#cfe7cb",
                    300: "#a9d2a3",
                    400: "#7bb573",
                    500: "#57984f",
                    600: "#407539",
                    700: "#386332",
                    800: "#304f2c",
                    900: "#274225",
                    950: "#112310",
                },
                arsenic: {
                    50: "#f5f6f6",
                    100: "#e5e7e8",
                    200: "#cdd2d4",
                    300: "#abb2b5",
                    400: "#818a8f",
                    500: "#666f74",
                    600: "#575f63",
                    700: "#4a5054",
                    800: "#424649",
                    900: "#3a3d3f",
                    950: "#242628",
                },
                shark: {
                    50: "#f4f6f7",
                    100: "#e3e8ea",
                    200: "#d1d9df",
                    300: "#a5b2bb",
                    400: "#788a98",
                    500: "#5d6e7d",
                    600: "#505d6a",
                    700: "#454f59",
                    800: "#3e454c",
                    900: "#373c42",
                    950: "#2b3037",
                },
                havelock: {
                    50: "#f0f6fe",
                    100: "#dceafd",
                    200: "#c1dbfc",
                    300: "#97c6f9",
                    400: "#66a7f4",
                    500: "#528ff0",
                    600: "#2d67e3",
                    700: "#2453d1",
                    800: "#2444a9",
                    900: "#223d86",
                    950: "#192652",
                },
            },
            fontFamily: {
                inter: ["Inter", "sans-serif"],
                roboto: ["Roboto Slab", "serif"],
            },
            spacing: {
                5.5: "1.375rem",
                124: "31rem",
                136: "34rem",
                160: "40rem", // Removed the duplicate 160 entry
            },
            backgroundImage: {
                header: "url('/assets/images/stock/bg.webp')",
            },
            height: {
                custom: "var(--height)", // Changed key to 'custom' to avoid height.height syntax
            },
            width: {
                custom: "var(--width)", // Changed key to 'custom' to avoid width.width syntax
            },
            transitionProperty: {
                width: "width",
                height: "height",
            },
        },
    },
    plugins: [animate],
};