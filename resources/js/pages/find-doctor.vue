<script setup>
import { ref, computed } from 'vue';

// Sample data for the client presentation
const providers = ref([
    {
        id: 1,
        type: 'Doctor',
        name: 'Dr. Julianne Wright',
        specialization: 'General Practice & Anthroposophic Medicine',
        contact: '+1 (555) 012-3456',
        email: 'j.wright@medical.com',
        address: '123 Healing Way, Suite 400, New York, NY',
        website: 'https://drwrightmedical.com'
    },
    {
        id: 2,
        type: 'Therapist',
        name: 'Thomas Miller',
        specialization: 'Art Therapist (Painting & Sculpture)',
        contact: '+1 (555) 098-7654',
        email: 't.miller@therapy.org',
        address: '456 Creative Lane, Brooklyn, NY',
        website: 'https://millurtherapy.com'
    },
    {
        id: 3,
        type: 'Organization',
        name: 'Sunrise Wellness Center',
        specialization: 'Inpatient & Outpatient Rehabilitative Care',
        contact: '+1 (555) 555-0199',
        email: 'info@sunrisewellness.org',
        address: '789 Harmony Blvd, Hudson Valley, NY',
        website: 'https://sunrisewellness.org'
    }
]);

const search = ref('');
const filteredProviders = computed(() => {
    return providers.value.filter(p => 
        p.name.toLowerCase().includes(search.value.toLowerCase()) ||
        p.specialization.toLowerCase().includes(search.value.toLowerCase())
    );
});
</script>

<template>
    <div class="bg-gray-50 min-h-screen py-12">
        <div class="container mx-auto px-4">
            <div class="text-center mb-12">
                <h1 class="text-4xl font-bold text-gray-900 mb-4">Find a Doctor & Therapist</h1>
                <p class="text-lg text-gray-600 max-w-2xl mx-auto">
                    Search our directory of certified Anthroposophic medical professionals, therapists, and healthcare organizations.
                </p>
            </div>

            <div class="max-w-xl mx-auto mb-10">
                <div class="relative">
                    <input 
                        v-model="search"
                        type="text" 
                        placeholder="Search by name or specialization..." 
                        class="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm"
                    />
                    <i class="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl"></i>
                </div>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div v-for="item in filteredProviders" :key="item.id" class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                    <div class="p-6">
                        <span class="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                            :class="{
                                'bg-blue-100 text-blue-700': item.type === 'Doctor',
                                'bg-purple-100 text-purple-700': item.type === 'Therapist',
                                'bg-green-100 text-green-700': item.type === 'Organization'
                            }">
                            {{ item.type }}
                        </span>

                        <h3 class="text-xl font-bold text-gray-900 mb-1">{{ item.name }}</h3>
                        <p class="text-blue-600 font-medium text-sm mb-4">{{ item.specialization }}</p>
                        
                        <div class="space-y-3 border-t pt-4">
                            <div class="flex items-start gap-3 text-sm text-gray-600">
                                <i class="ri-phone-line mt-0.5"></i>
                                <span>{{ item.contact }}</span>
                            </div>
                            <div class="flex items-start gap-3 text-sm text-gray-600">
                                <i class="ri-mail-line mt-0.5"></i>
                                <span>{{ item.email }}</span>
                            </div>
                            <div class="flex items-start gap-3 text-sm text-gray-600">
                                <i class="ri-map-pin-line mt-0.5"></i>
                                <span>{{ item.address }}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-gray-50 px-6 py-4 border-t">
                        <a :href="item.website" target="_blank" class="text-blue-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                            Visit Website <i class="ri-external-link-line"></i>
                        </a>
                    </div>
                </div>
            </div>

            <div v-if="filteredProviders.length === 0" class="text-center py-20">
                <p class="text-gray-500 italic">No listings found matching your search.</p>
            </div>
        </div>
    </div>
</template>