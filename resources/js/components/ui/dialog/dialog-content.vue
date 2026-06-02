<script setup>
    import { computed } from "vue";
    import {
        DialogPortal,
        DialogContent,
        DialogOverlay,
        useForwardPropsEmits,
    } from "radix-vue";

    const props = defineProps({
        forceMount: { type: Boolean, required: false },
        trapFocus: { type: Boolean, required: false },
        disableOutsidePointerEvents: { type: Boolean, required: false },
        asChild: { type: Boolean, required: false },
        as: { type: null, required: false },
        class: { type: null, required: false },
    });
    const emits = defineEmits([
        "escapeKeyDown",
        "pointerDownOutside",
        "focusOutside",
        "interactOutside",
        "openAutoFocus",
        "closeAutoFocus",
        "click:overlay"
    ]);

    const delegatedProps = computed(() => {
        const { class: _, ...delegated } = props;

        return delegated;
    });

    const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
    <DialogPortal to="#dialogs">
        <DialogOverlay class="dialog-overlay" @click="$emit('click:overlay')" />
        <DialogContent v-bind="forwarded" class="dialog">
            <slot />
        </DialogContent>
    </DialogPortal>
</template>
