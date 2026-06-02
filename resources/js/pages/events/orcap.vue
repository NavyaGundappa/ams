<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';
    import EventImage from '@/components/event-image.vue';
    import EventCard from '@/components/event-card.vue';
    import PaymentLink from '@/components/payment.link.vue';
</script>

<template>
    <Head title="Online Regional Conference of Asia Pacific" />
    <AppLayout>
        <PageLayout
            title="Online Regional Conference of Asia Pacific"
            :items="[
                { name: 'Events', route: 'events' },
                { name: 'Online Regional Conference of Asia Pacific', route: 'event.orcap' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <EventImage class="mb-4" src="orcap-1.jpg" name="ORCAP" />
                    <EventImage class="mb-8" src="orcap-2.jpg" name="ORCAP" />
                    <h4 class="mb-4 text-center">Payment Links</h4>
                    <div class="flex justify-center gap-2">
                        <PaymentLink href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view">
                            Indian Delegates
                        </PaymentLink>
                        <PaymentLink href="https://pages.razorpay.com/pl_K8zv6AUYS4oIGf/view">
                            International Delegates
                        </PaymentLink>
                    </div>
                    <p class="mt-2 text-center text-sm text-arsenic-600">
                        Please note that once payment is done you will be automatically redirected to the event registration page on zoom.
                    </p>
                </template>
                <template #aside>
                    <EventCard
                        title="Online Regional Conference of Asia Pacific"
                        date="Sept 16th - 18th, 2022"
                    />
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>