<script setup>
    defineProps({
        src: {
            type: String,
            required: true
        },
        name: String,
    });
</script>

<template>
    <img class="mx-auto w-full max-w-xl" :src="'/assets/images/event/' + src" :alt="name" />
</template>