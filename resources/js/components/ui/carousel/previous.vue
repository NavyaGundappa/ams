<script setup>
    import { computed } from "vue";
	
	import { useCarousel } from "@/lib/context/use-carousel";
	import { cn } from "@/lib/utils";

    const props = defineProps({
        class: { type: null, required: false },
		variant: { type: [String, null], default: "ghost" },
    });

	const variant = computed(() => ({
		ghost: "btn-ghost",
		tertiary: "btn-tertiary",
	})[props.variant]);

    const { canScrollPrev, scrollPrev } = useCarousel();
</script>

<template>
    <button
		type="button"
        @click="scrollPrev"
        :class="cn('btn btn-sm btn-rounded', variant, props.class)"
        :disabled="!canScrollPrev"
		aria-label="previous"
    >
        <slot />
    </button>
</template>
