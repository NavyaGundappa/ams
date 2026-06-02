<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';

    import EventCard from '@/components/event-card.vue';
    import EventImage from '@/components/event-image.vue';
    import { buttonVariants } from '@/lib/variants';
</script>

<template>
    <Head title="International Postgraduate Medical Training 2024" />
    <AppLayout>
        <PageLayout
            title="International Postgraduate Medical Training 2024"
            :items="[
                { name: 'Events', route: 'events' },
                {
                    name: 'International Postgraduate Medical Training 2024',
                    route: 'event.ipmt-2024'
                }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <EventImage src="ipmt-2024.jpg" name="IPMT 2024" />
                    <div class="mx-auto mt-8 max-w-2xl">
                        <h4 class="text-center uppercase">Payment Details</h4>
                        <table>
                            <tbody>
                                <tr>
                                    <td class="font-semibold pr-4">Name</td>
                                    <td>The Anthroposophic Medical Society-India Chapter</td>
                                </tr>
                                <tr>
                                    <td class="font-semibold pr-4">Bank</td>
                                    <td>Central Bank of India, Indiranagar branch, Bangalore - 560038</td>
                                </tr>
                                <tr>
                                    <td class="font-semibold pr-4">Account No.</td>
                                    <td>3481729748</td>
                                </tr>
                                <tr>
                                    <td class="font-semibold pr-4">Account Type</td>
                                    <td>Savings / Domestic</td>
                                </tr>
                                <tr>
                                    <td class="font-semibold pr-4">IFSC Code</td>
                                    <td>CBIN0281425</td>
                                </tr>
                            </tbody>
                        </table>
                        <p class="mt-4">
                            <span class="font-semibold">Note:</span> Please note your transaction number after making the payment and mention the same while filling the Google form given below
                        </p>
                    </div>
                </template>
                <template #aside>
                    <EventCard
                        title="IPMT 2024"
                        description="Residential Program"
                        date="Nov 10th - Dec 7th, 2024"
					    location="Bangalore"
                    />
                    <a
                            :class="buttonVariants({ class: 'w-full' })"
                            href="/assets/files/IMPT 2024 Brochure.pdf"
                            target="_blank"
                        >
                        Brochure
                    </a>
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>