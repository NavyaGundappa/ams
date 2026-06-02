<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';
    import EventImage from '@/components/event-image.vue';
    import EventCard from '@/components/event-card.vue';

    import { buttonVariants } from '@/lib/variants';
</script>

<template>
    <Head title="Training of Physicians in Anthroposophic Medicine" />
    <AppLayout>
        <PageLayout
            title="Training of Physicians in Anthroposophic Medicine"
            :items="[
                { name: 'Events', route: 'events' },
                { name: 'Training of Physicians in Anthroposophic Medicine', route: 'event.tpam' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <EventImage src="tpam.jpg" name="Training of Physicians in Anthroposophic Medicine" />
                </template>
                <template #aside>
                    <EventCard
                        title="Training of Physicians in Anthroposophic Medicine"
                        description="5 years training course towards certification"
                        date="December 14th - 20th, 2021"
                        venue="Online"
                    />
                    <div class="space-y-2">
                        <a
                            :class="buttonVariants({ class: 'w-full' })"
                            href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view"
                            target="_blank"
                        >
                            Registration Form
                        </a>
                        <a
                            :class="buttonVariants({ class: 'w-full' })"
                            href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view"
                            target="_blank"
                        >
                            Brochure
                        </a>
                        <a
                            :class="buttonVariants({ class: 'w-full' })"
                            href="https://docs.google.com/spreadsheets/d/1-E4DxJzo5s1kBQyDyS6xrYpEErQNwBDJ/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true"
                            target="_blank"
                        >
                            Course Syllabus
                        </a>
                        <a
                            :class="buttonVariants({ class: 'w-full' })"
                            href="https://docs.google.com/spreadsheets/d/1SDAJSkvnrgKpf5fm1pTPHK9zon54qCES/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true"
                            target="_blank"
                        >
                            Course Time Distribution
                        </a>
                    </div>
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>