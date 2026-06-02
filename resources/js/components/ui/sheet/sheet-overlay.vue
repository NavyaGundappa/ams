<script setup>
    import { DialogOverlay } from 'radix-vue';

    defineProps({
        class: { type: null, required: false },
    });
</script>

<template>
    <DialogOverlay class="sheet-overlay" :class="class" />
</template>