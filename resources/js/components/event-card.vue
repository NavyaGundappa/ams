<script setup>
    defineProps({
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        date: String,
        venue: String,
        location: String
    })
</script>

<template>
    <div class="card">
        <h6 class="mb-2">{{ title }}</h6>
        <p class="text-arsenic-600">{{ description }}</p>
        <dl class="divide-y divide-arsenic-100">
            <div class="flex py-2" v-if="location">
                <dt class="flex-[1]">Location</dt>
                <dd class="flex-[2] text-arsenic-600">{{ location }}</dd>
            </div>
            <div class="flex py-2" v-if="venue">
                <dt class="flex-[1]">Venue</dt>
                <dd class="flex-[2] text-arsenic-600">{{ venue }}</dd>
            </div>
            <div class="flex py-2" v-if="date">
                <dt class="flex-[1]">Date</dt>
                <dd class="flex-[2] text-arsenic-600">{{ date }}</dd>
            </div>
        </dl>
    </div>
</template>