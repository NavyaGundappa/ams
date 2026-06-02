<script setup>
    import { Link } from '@inertiajs/vue3';

    defineProps({
        href: String
    });
</script>

<template>
    <Link :href="route(href)" class="nav-item" :class="{ active: route().current(href) }">
        <span class="truncate">
            <slot />
        </span>
    </Link>
</template>