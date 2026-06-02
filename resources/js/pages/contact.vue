<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';
    import ContactForm from '@/components/contact-form.vue';

    const officeBearers = [
        { role: 'President', name: 'Dr. Swapna Narendra' },
        { role: 'Vice President', name: 'Dr. Malarvizhi Periasami' },
        { role: 'General Secretary', name: 'Dr. Wahida M Shaikh' },
        { role: 'Joint Secretary', name: 'Dr. Karthiyaini Mahadevan' },
        { role: 'Treasurer', name: 'Dr. Delna Tarapore' },
    ];
</script>

<template>
    <Head title="Contact Us" />
    <AppLayout>
        <PageLayout
            title="Get in Touch"
            :items="[{ name: 'Contact Us', route: 'contact' }]"
        >
            <ArticleLayout reverse>
                <template #article>
                    <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <h3 class="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h3>
                        <ContactForm />
                    </div>
                </template>

                <template #aside>
                    <div class="flex flex-col gap-6">
                        <div class="card overflow-hidden border-none shadow-md">
                            <h5 class="card-header with-icon highlight bg-arsenic-700 text-white p-4 flex items-center gap-2">
                                <i class="ri-user-star-fill text-xl" />
                                Office Bearers
                            </h5>
                            <div class="p-5 bg-white">
                                <div class="space-y-4">
                                    <div v-for="person in officeBearers" :key="person.role" class="border-b border-gray-50 pb-2 last:border-0">
                                        <p class="text-xs uppercase tracking-wider text-gray-400 font-bold">{{ person.role }}</p>
                                        <p class="text-arsenic-600 font-medium">{{ person.name }}</p>
                                    </div>
                                    <div>
                                        <p class="text-xs uppercase tracking-wider text-gray-400 font-bold">Executive Members</p>
                                        <p class="text-arsenic-600 font-medium">Dr. Lakshmi Prasanna, Dr. Sangita Sohi</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="grid grid-cols-1 gap-4">
                            <div class="group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                                <div class="flex items-start gap-4">
                                    <div class="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                        <i class="ri-map-pin-2-fill" />
                                    </div>
                                    <div>
                                        <h6 class="font-bold text-gray-800">Office Address</h6>
                                        <p class="text-sm text-gray-600 leading-relaxed">Plot No 159, Road No 10, Jubilee Hills, Hyderabad - 500033, Telangana</p>
                                    </div>
                                </div>
                            </div>

                            <a href="tel:+919886178611" class="group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                                <div class="flex items-center gap-4">
                                    <div class="p-3 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors">
                                        <i class="ri-phone-fill" />
                                    </div>
                                    <div>
                                        <h6 class="font-bold text-gray-800">Phone</h6>
                                        <p class="text-sm text-gray-600">+91 9886178611</p>
                                    </div>
                                </div>
                            </a>

                            <a href="mailto:swapnanarendra63@yahoo.com" class="group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                                <div class="flex items-center gap-4">
                                    <div class="p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                                        <i class="ri-mail-fill" />
                                    </div>
                                    <div>
                                        <h6 class="font-bold text-gray-800">Email</h6>
                                        <p class="text-sm text-gray-600 break-all">swapnanarendra63@yahoo.com</p>
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </template>
            </ArticleLayout>

            <div class="mt-12 relative rounded-2xl overflow-hidden h-64 md:h-80 shadow-inner group">
                <img class="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/images/stock/ams-map.webp" alt="Office Location" />
                <div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <a 
                    href="https://maps.google.com" 
                    target="_blank" 
                    class="absolute bottom-6 right-6 bg-white px-6 py-3 rounded-full shadow-lg font-bold text-gray-800 flex items-center gap-2 hover:bg-gray-50 transition-colors"
                >
                    <i class="ri-external-link-line" />
                    View on Google Maps
                </a>
            </div>
        </PageLayout>
    </AppLayout>
</template>