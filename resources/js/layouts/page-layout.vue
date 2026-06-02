<script setup>
import Breadcrumb from '@/components/breadcrumb.vue';

defineProps({
    title: {
        type: String,
        required: true
    },
    items: {
        type: Array,
        default: () => []
    }
})
</script>

<template>
    <header class="header">
        <div class="banner">
            <div class="container banner-wrapper">
                <h1 class="banner-title">{{ title }}</h1>
            </div>
        </div>
        <Breadcrumb :items="items" />
    </header>

    <div class="page-container">
        <aside class="floating-sidebar">
            <div class="nav-item doctor">
                <span class="icon">🩺</span>
                <a href="#" class="label">Find a Doctor</a>
            </div>
            <div class="nav-item education">
                <span class="icon">📚</span>
                <a href="#" class="label">Education</a>
            </div>
            <div class="nav-item contact">
                <span class="icon">📞</span>
                <a href="contact" class="label btn-reset">Contact Us</a>
            </div>
        </aside>

        <main class="main-content">
            <div class="container">
                <slot />
            </div>
        </main>
    </div>
</template>

<style scoped>
.banner {
    background-color: #247D7F; /* Deep Teal */
    padding: 40px 0;
    color: white;
}

.floating-sidebar {
    position: fixed;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

/* Individual Item Styling */
.nav-item {
    display: flex;
    align-items: center;
    background-color: #B2D9C4; /* Light Mint */
    padding: 12px;
    border-radius: 0 50px 50px 0;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 45px; /* Icon width only */
    overflow: hidden;
    white-space: nowrap;
    box-shadow: 2px 2px 10px rgba(0,0,0,0.1);
}

.nav-item:hover {
    width: 180px; /* Expands on hover */
    background-color: #80B9C8; /* Muted Blue on hover */
}

/* Icons */
.icon {
    font-size: 20px;
    min-width: 25px;
    text-align: center;
}

/* Text Labels */
.label {
    margin-left: 15px;
    text-decoration: none;
    font-weight: 600;
    color: #44916F; /* Dark Green */
    opacity: 0;
    transition: opacity 0.2s ease;
}

.nav-item:hover .label {
    opacity: 1;
    color: white;
}

/* Specific button for Contact */
.contact {
    background-color: #C29470; /* Tan/Brown */
}
.contact .label {
    color: white;
}
.contact:hover {
    background-color: #247D7F; /* Change to Teal on hover */
}

.btn-reset {
    background: none;
    border: none;
    padding: 0;
    font: inherit;
    cursor: pointer;
}

/* Main Content Adjustments */
.main-content {
    padding: 20px 0;
}

/* Mobile: Move to bottom or hide to prevent overlay */
@media (max-width: 768px) {
    .floating-sidebar {
        top: auto;
        bottom: 20px;
        left: 10px;
        transform: none;
    }
}
</style>