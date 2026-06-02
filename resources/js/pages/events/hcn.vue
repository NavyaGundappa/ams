<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';
    import EventImage from '@/components/event-image.vue';
    import PaymentLink from '@/components/payment.link.vue';
import EventCard from '@/components/event-card.vue';
</script>

<template>
    <Head title="Home Care Nursing" />
    <AppLayout>
        <PageLayout
            title="Home Care Nursing"
            :items="[
                { name: 'Events', route: 'events' },
                { name: 'Home Care Nursing', route: 'event.hcn' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <EventImage src="hcn.jpg" name="Home Care Nursing" />
                    <div class="mx-auto w-fit">
                        <PaymentLink class="mt-4" href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view">
                            Pay Now
                        </PaymentLink>
                    </div>
                </template>
                <template #aside>
                    <EventCard
                        title="Home Care Nursing"
                        date="March 15th - 16th, 2022"
                        venue="Online"
                    />
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>