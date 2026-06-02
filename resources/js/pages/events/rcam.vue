<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';
import EventCard from '@/components/event-card.vue';
import PaymentLink from '@/components/payment.link.vue';
import { buttonVariants } from '@/lib/variants';
</script>

<template>
    <Head title="Regional Conference of Anthroposophic Medicine" />
    <AppLayout>
        <PageLayout
            title="Regional Conference of Anthroposophic Medicine"
            :items="[
                { name: 'Events', route: 'events' },
                { name: 'Regional Conference of Anthroposophic Medicine', route: 'event.rcam' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <div class="mb-8 text-center">
                        <p>
                            When I look into the sun<br />
                            Its light speaks radiantly to me<br />
                            of the spirit that full of grace<br />
                            Through world existence works.
                        </p>
                        <p>
                            Sun, you bearer of radiance,<br />
                            The power of your light on matter<br />
                            Conjures life from out of Earth's<br />
                            Immeasurably rich depths.
                        </p>
                        <p>
                            When I feel into my heart,<br />
                            The spirit speaks its own word<br />
                            of the human being that it loves<br />
                            Through time and all eternity
                        </p>
                        <p>
                            Heart, you bearer of the soul,<br />
                            The spirit power of your light<br />
                            Conjures life out of the human being's<br />
                            Immeasurably deep inwardness.<br />
                            I can see, looking upward,<br />
                            To the sun's bright orb,<br />
                            The mighty world heart.
                        </p>
                        <p>
                            I can feel, looking inward,<br />
                            To the heart's warm life:<br />
                            The ensouled human sun.
                        </p>
                        <p class="text-sm text-black">
                            Rudolf Steiner<br />
                            for Henriette Maria Wegman (1851-1935)<br />
                            on her 73rd birthday
                        </p>
                    </div>
                    <img src="/assets/images/event/rcam-table.jpg" />
                    <p class="text-center text-sm text-arsenic-600">
                        (Last date for registration is on 28th September, 2021)
                    </p>
                    <div class="mx-auto mt-8 w-fit">
                        <PaymentLink href="https://pages.razorpay.com/amsindia">
                            Pay Now
                        </PaymentLink>
                    </div>
                </template>
                <template #aside>
                    <EventCard
                        title="Regional Conference of Anthroposophic Medicine"
                        description="Human and Planetary Health"
                        date="October 1st - 3rd, 2021"
                        venue="Online"
                    />
                    <a
                        :class="buttonVariants({ class: 'w-full' })"
                        href="https://us02web.zoom.us/meeting/register/tZAtdeqoqD0qE9Syyca-3Zqpjh7jQYzULzUJ"
                        target="_blank"
                    >
                        Register Now
                    </a>
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>