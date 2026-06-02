<script setup>
    import { cn } from "@/lib/utils";

    const props = defineProps({
        class: { type: null, required: false },
    });
</script>

<template>
    <div
        role="group"
        aria-roledescription="slide"
        :class="cn('carousel-item', props.class)"
    >
        <slot />
    </div>
</template>
