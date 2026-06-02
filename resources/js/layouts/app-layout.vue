<script setup>
    import Navigation from '@/partials/navigation.vue';
    import { Link } from '@inertiajs/vue3';
</script>

<template>
    <Navigation />
    
    <!-- Fixed Sidebar for Actions -->
    <div class="fixed-side-actions">
        <!-- Call Button -->
        <a href="tel:+919886178611" class="side-btn phone" title="Call Us">
            <i class="ri-phone-line"></i>
        </a>
        <!-- WhatsApp Button -->
        <a href="https://wa.me/919886178611" target="_blank" class="side-btn whatsapp" title="WhatsApp Us">
            <i class="ri-whatsapp-line"></i>
        </a>
        <!-- Specialists Button -->
        <Link :href="route('about')" class="side-btn specialists" title="View Specialists">
            <i class="ri-user-heart-line"></i>
        </Link>
    </div>

    <main class="wrapper">
		<slot />
	</main>
    <footer class="footer">
		<div class="footer-top">
            <div class="container grid max-lg:auto-rows-min lg:grid-cols-3 gap-8 lg:gap-4">
                <div class="lg:col-span-2 space-y-4">
                    <div class="widget">
                        <div class="widget-icon">
                            <i class="ri-map-pin-2-line" />
                        </div>
                        <div class="widget-content">
                            <p class="widget-title">
                                Office Address
                            </p>
                            <span class="widget-body">
                                Plot No. 159, Road No. 10, Jubilee Hills, Hyderabad
                                - 500033, Telangana
                            </span>
                        </div>
                    </div>
                    <div class="widget">
                        <div class="widget-icon">
                            <i class="ri-mail-line" />
                        </div>
                        <div class="widget-content">
                            <p class="widget-title">
                                Mail Us
                            </p>
                            <a
                                class="widget-body"
                                href="mailto:swapnanarendra63@yahoo.com"
                            >
                                swapnanarendra63@yahoo.com
                            </a>
                        </div>
                    </div>
                    <div class="widget">
                        <div class="widget-icon">
                            <i class="ri-phone-line" />
                        </div>
                        <div class="widget-content">
                            <p class="widget-title">
                                Call Us
                            </p>
                            <a class="widget-body" href="tel:+919886178611">
                                +91 98861 78611
                            </a>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-1 flex gap-4">
                    <div class="flex-1">
                        <h6 class="text-white uppercase">Extras</h6>
                        <div class="footer-links">
                            <Link :href="route('medicine')">
                                Anthroposophic Medicine
                            </Link>
                            <Link :href="route('ipmt')">
                                IPMT
                            </Link>
                            <Link :href="route('groups')">
                                Groups
                            </Link>
                            <Link :href="route('links')">
                                Useful Links
                            </Link>
                            <a href="https://pages.razorpay.com/amsindia" target="_blank">
                                Payments
                            </a>
                        </div>
                    </div>
                    <div class="flex-1">
                        <h6 class="text-white uppercase">Legal</h6>
                        <div class="footer-links">
                            <Link :href="route('terms')">
                                Terms & Conditions
                            </Link>
                            <Link :href="route('privacy')">
                                Privacy Policy
                            </Link>
                            <Link :href="route('refund')">
                                Refund Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
		</div>
		<div class="footer-bottom">
			<div class="container">
                <p>Copyright © 2024. All Rights Reserved.</p>
                <span>
                    <span class="text-fern-400">AMS India</span>
                    🞄 Anthroposophic Medical Society India
                </span>
			</div>
		</div>
	</footer>
    <div id="dialogs"></div>
</template>

<style scoped>
.fixed-side-actions {
    position: fixed;
    left: 10px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 15px;
    z-index: 9999;
}

.side-btn {
    width: 50px;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: white;
    font-size: 24px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.2);
    transition: transform 0.2s;
}

.side-btn:hover {
    transform: scale(1.1);
}

.whatsapp { background-color: #25d366; }
.phone { background-color: #44916f; } 
.specialists { background-color: #c29470; }
</style>