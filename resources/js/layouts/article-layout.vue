<script setup>
    defineProps({
        reverse: {
            type: Boolean,
            default: false
        }
    })
</script>

<template>
    <div class="container content" :class="{ 'reverse': reverse }">
        <article class="article">
            <slot name="article" />
        </article>
        <aside class="sidebar">
            <slot name="aside" />
        </aside>
    </div>
</template>