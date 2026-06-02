<script setup>
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '@/layouts/app-layout.vue';

// Get the member data passed from the controller
const props = defineProps({
    member: Object
});

const { member } = props;

// Handle image error - fallback to avatar
const handleImageError = (event) => {
    event.target.src = member.fallbackPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=44916F&color=ffffff&size=400`;
};
</script>

<template>
    <Head :title="`${member.name} - AMS India`" />
    <AppLayout>
        <div class="min-h-screen bg-gradient-to-br from-gray-50 to-[#B2D9C4]/20 py-12 px-4 sm:px-6 lg:px-8">
            <div class="max-w-6xl mx-auto">
                <!-- Back Button -->
                <Link 
                    :href="route('about')"
                    class="inline-flex items-center gap-2 text-[#44916F] hover:text-[#C29470] transition-colors mb-6 group"
                >
                    <svg class="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                    </svg>
                    Back to About Us
                </Link>

                <!-- Main Card -->
                <div class="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#B2D9C4]/30">
                    <div class="md:flex">
                        <!-- Left Column - Image -->
                        <div class="md:w-2/5 bg-gradient-to-br from-[#44916F] to-[#2d5e46] p-8 flex items-center justify-center">
                            <div class="relative">
                                <!-- Decorative circle -->
                                <div class="absolute inset-0 rounded-full bg-white/10 animate-pulse"></div>
                                <!-- Main Image -->
                                <img 
                                    :src="member.photo" 
                                    :alt="member.name"
                                    class="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-white shadow-2xl mx-auto"
                                    @error="handleImageError"
                                />
                                <!-- Role badge -->
                                <div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#C29470] text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg">
                                    {{ member.role }}
                                </div>
                            </div>
                        </div>

                        <!-- Right Column - Details -->
                        <div class="md:w-3/5 p-8 md:p-10">
                            <!-- Name -->
                            <h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-[#44916F] mb-2">
                                {{ member.name }}
                            </h1>
                            
                            <!-- Role line -->
                            <div class="h-1 w-20 bg-[#C29470] rounded-full mb-6"></div>

                            <!-- Details Section -->
                            <div class="space-y-6">
                                <!-- Qualification -->
                                <div v-if="member.details.qualification" class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">Qualification</p>
                                        <p class="text-gray-700 font-medium">{{ member.details.qualification }}</p>
                                    </div>
                                </div>

                                <!-- Specialization -->
                                <div v-if="member.details.specialization" class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">Specialization</p>
                                        <p class="text-gray-700">{{ member.details.specialization }}</p>
                                    </div>
                                </div>

                                <!-- Experience / Certification -->
                                <div v-if="member.details.experience || member.details.certification" class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">{{ member.details.experience ? 'Experience' : 'Certification' }}</p>
                                        <p class="text-gray-700">{{ member.details.experience || member.details.certification }}</p>
                                    </div>
                                </div>

                                <!-- Current Positions -->
                                <div v-if="member.details.currentPositions && member.details.currentPositions.length" class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">Current Positions</p>
                                        <ul class="list-disc list-inside text-gray-700 space-y-1">
                                            <li v-for="position in member.details.currentPositions" :key="position">
                                                {{ position }}
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <!-- Achievements -->
                                <div v-if="member.details.achievements && member.details.achievements.length" class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">Key Achievements</p>
                                        <ul class="list-disc list-inside text-gray-700 space-y-1">
                                            <li v-for="achievement in member.details.achievements" :key="achievement">
                                                {{ achievement }}
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <!-- Contributions -->
                                <div v-if="member.details.contributions" class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">Contributions</p>
                                        <p class="text-gray-700">{{ member.details.contributions }}</p>
                                    </div>
                                </div>

                                <!-- Bio -->
                                <div class="flex items-start gap-3">
                                    <svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path>
                                    </svg>
                                    <div>
                                        <p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider">Biography</p>
                                        <p class="text-gray-600 leading-relaxed">{{ member.details.bio }}</p>
                                    </div>
                                </div>

                                <!-- Contact Information -->
                                <div v-if="member.details.email || member.details.phone || member.details.location" class="pt-4 border-t border-gray-200">
                                    <p class="text-sm font-semibold text-[#44916F] mb-3">Contact Information</p>
                                    <div class="space-y-2">
                                        <div v-if="member.details.email" class="flex items-center gap-2 text-sm">
                                            <svg class="w-4 h-4 text-[#C29470]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                            </svg>
                                            <a :href="`mailto:${member.details.email}`" class="text-gray-600 hover:text-[#44916F] transition-colors">
                                                {{ member.details.email }}
                                            </a>
                                        </div>
                                        <div v-if="member.details.phone" class="flex items-center gap-2 text-sm">
                                            <svg class="w-4 h-4 text-[#C29470]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                            </svg>
                                            <span class="text-gray-600">{{ member.details.phone }}</span>
                                        </div>
                                        <div v-if="member.details.location" class="flex items-center gap-2 text-sm">
                                            <svg class="w-4 h-4 text-[#C29470]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                            </svg>
                                            <span class="text-gray-600">{{ member.details.location }}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </AppLayout>
</template>