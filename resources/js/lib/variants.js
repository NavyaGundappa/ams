import { cva } from "class-variance-authority";

export const buttonVariants = cva("btn", {
    variants: {
        variant: {
            primary: "btn-primary",
            secondary: "btn-secondary",
            tertiary: "btn-tertiary",
            ghost: "btn-ghost",
        },
        size: {
            sm: "btn-sm",
            xl: "btn-xl",
            icon: "btn-icon",
        },
        outlined: {
            true: "btn-outlined",
        },
        rounded: {
            true: "btn-rounded",
        },
    },
    defaultVariants: {
        variant: "primary",
    },
});
