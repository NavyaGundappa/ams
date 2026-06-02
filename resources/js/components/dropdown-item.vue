<script setup>
    import { Link } from '@inertiajs/vue3';

    defineProps({
        href: String
    });
</script>

<template>
    <Link
		class="dropdown-link"
		:class="{ active: route().current(href) }"
		:href="route(href)"
	>
		<span class="truncate"><slot /></span>
	</Link>
</template>