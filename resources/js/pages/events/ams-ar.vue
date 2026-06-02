<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
import ArticleLayout from '@/layouts/article-layout.vue';
import EventImage from '@/components/event-image.vue';
import EventCard from '@/components/event-card.vue';
import PaymentLink from '@/components/payment.link.vue';
</script>

<template>
    <Head title="AMS Annual Retreat" />
    <AppLayout>
        <PageLayout
            title="AMS Annual Retreat"
            :items="[
                { name: 'Events', route: 'events' },
                { name: 'AMS Annual Retreat', route: 'event.ams-ar' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <EventImage class="mb-4" src="ams-ar.jpg" name="AMS Annual Retreat" />
                    <div class="text-center">
                        <PaymentLink href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view">
                            Pay Now
                        </PaymentLink>
                    </div>
                </template>
                <template #aside>
                    <EventCard
                        title="AMS Annual Retreat"
                        date="June 24th - 26th, 2022"
                    />
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>