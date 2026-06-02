<script setup>
	import { Link } from '@inertiajs/vue3';
	
    defineProps({
        items: {
            type: Array,
            default: () => []
        }
    });
</script>

<template>
	<div class="breadcrumb">
		<ul class="container breadcrumb-list">
			<li class="breadcrumb-home">
				<Link href="/">
					<span class="ri-home-2-line" />
				</Link>
			</li>
			<template v-if="items.length > 0">
				<template v-for="(item, index) in items" :key="item.name">
					<li class="breadcrumb-separator">
						<span class="ri-arrow-right-s-line" />
					</li>
					<li
						class="breadcrumb-item" 
						:class="{ current: index === items.length - 1 }"
					>
						<Link 
							v-if="route().has(item.route) && index !== items.length - 1"
							:href="route(item.route)"
						>
							{{ item.name }}
						</Link>
						<span v-else>
							{{ item.name }}
						</span>
					</li>
				</template>
			</template>
		</ul>
	</div>
</template>

<style>
@import url('../../css/breadcrumb.css');
</style>