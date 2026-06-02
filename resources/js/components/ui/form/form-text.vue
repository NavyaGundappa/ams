<script setup>
defineProps({
    id: {
        type: String,
        required: true
    },
    required: {
        type: Boolean,
        default: false
    },
    placeholder: {
        type: String,
        default: ''
    },
    rows: Number,
});
</script>

<template>
    <div class="form-item">
        <label class="form-label" :for="id">
            <slot /> <span v-if="required" class="form-required">*</span>
        </label>
        <textarea
            :id="id"
            :rows="rows"
            class="form-text"
            :placeholder="placeholder"
            :required="required"
        ></textarea>
    </div>
</template>