<script setup>
    import { Primitive } from 'radix-vue';
    import { cn } from '@/lib/utils';
    import { buttonVariants } from '@/lib/variants';

    const props = defineProps({
        variant: {
            type: String,
            default: 'primary'
        },
        size: { 
            type: null, 
            required: false,
            default: 'md'
        },
        outlined: {
            type: Boolean,
            default: false
        },
        rounded: {
            type: Boolean,
            default: false
        },
        class: {
            type: String,
            default: ''
        },
        asChild: {
            type: Boolean,
            required: false
        },
        as: { 
            type: null,
            required: false,
            default: 'button'
        },
    });
</script>

<template>
    <Primitive
		:as="as"
		:as-child="asChild"
        :class="cn(buttonVariants({ variant, size, outlined, rounded }), props.class)"
    >
        <slot />
    </Primitive>
</template>