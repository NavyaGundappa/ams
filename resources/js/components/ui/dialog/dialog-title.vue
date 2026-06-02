<script setup>
    import { computed } from "vue";
    import { DialogTitle, useForwardProps } from "radix-vue";
    import clsx from "clsx";

    const props = defineProps({
        asChild: { type: Boolean, required: false },
        as: { type: null, required: false },
        class: { type: null, required: false },
    });

    const delegatedProps = computed(() => {
        const { class: _, ...delegated } = props;

        return delegated;
    });

    const forwardedProps = useForwardProps(delegatedProps);
</script>

<template>
    <DialogTitle
        v-bind="forwardedProps"
        :class="clsx('dialog-title', props.class)"
    >
        <slot />
    </DialogTitle>
</template>
