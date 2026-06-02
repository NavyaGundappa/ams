<script setup>
import { computed } from "vue";
    import {
        DialogContent,
        DialogPortal,
        useForwardPropsEmits,
    } from "radix-vue";

    defineOptions({
        inheritAttrs: false,
    });

    const props = defineProps({
        class: { type: null, required: false },
        side: { type: null, required: false },
        forceMount: { type: Boolean, required: false },
        trapFocus: { type: Boolean, required: false },
        disableOutsidePointerEvents: { type: Boolean, required: false },
        asChild: { type: Boolean, required: false },
        as: { type: null, required: false },
    });

    const emits = defineEmits([
        "escapeKeyDown",
        "pointerDownOutside",
        "focusOutside",
        "interactOutside",
        "openAutoFocus",
        "closeAutoFocus",
    ]);

    const delegatedProps = computed(() => {
        const { class: _, side, ...delegated } = props;

        return delegated;
    });

    const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
    <DialogPortal to="#dialogs">
        <slot name="overlay" />
        <DialogContent
            class="sheet-wrapper"
            :class="props.class"
            v-bind="{ ...forwarded, ...$attrs }"
        >
            <slot />
        </DialogContent>
    </DialogPortal>
</template>