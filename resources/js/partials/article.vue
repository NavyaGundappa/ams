<script setup>
defineProps({
    class: {
        type: String,
        default: ''
    }
});
</script>

<template>
    <article class="container article" :class="class">
        <slot />
    </article>
</template>