<script setup>
    defineProps({
        title: String,
    });
</script>

<template>
    <div class="policy-item">
        <h5 class="policy-title">{{ title }}</h5>
        <div class="policy-content">
            <slot />
        </div>
    </div>
</template>