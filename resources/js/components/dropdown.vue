<script setup>
    import { ref } from 'vue';

    defineProps({
        group: {
            type: String,
            required: true,
        },
    });

    const show = ref(false);
</script>

<template>
    <div class="dropdown-item" @mouseleave="show = false">
        <div
            class="dropdown-trigger"
			:class="{ active: route().current(group + '.*') }"
            @mouseover="show = true"
        >
            <span><slot name="title" /></span>
            <i class="ri-arrow-drop-down-line" />
        </div>
        <div :class="{ hidden: !show }" class="dropdown-menu">
			<slot />
		</div>
    </div>
</template>