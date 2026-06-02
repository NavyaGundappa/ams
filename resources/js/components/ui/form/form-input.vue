<script setup>
defineProps({
    id: {
        type: String,
        required: true
    },
    type: {
        type: String,
        default: 'text'
    },
    required: {
        type: Boolean,
        default: false
    },
    placeholder: {
        type: String,
        default: ''
    }
});
</script>

<template>
    <div class="form-item">
        <label class="form-label" :for="id">
            <slot /> <span v-if="required" class="form-required">*</span>
        </label>
        <input
            :id="id"
            :type="type"
            class="form-input"
            :placeholder="placeholder"
            :required="required"
        />
    </div>
</template>