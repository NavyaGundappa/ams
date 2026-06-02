<script setup>
    import { useCarousel } from "@/lib/context/use-carousel";
    import { cn } from "@/lib/utils";

    defineOptions({
        inheritAttrs: false,
    });

    const props = defineProps({
        class: { type: null, required: false },
    });

    const { carouselRef } = useCarousel();
</script>

<template>
    <div ref="carouselRef" class="carousel">
        <div
            :class="cn('carousel-wrapper', props.class)"
            v-bind="$attrs"
        >
            <slot />
        </div>
    </div>
</template>
