<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
</script>

<template>
    <Head title="Groups" />
    <AppLayout>
        <PageLayout
            title="Groups"
            :items="[
                { name: 'Groups', route: 'groups' }
            ]"
        >
            <Article class="w-full lg:flex">
                <div class="w-full max-lg:mb-8">
                    <h4 class="highlight">Medical Groups</h4>
                    <ul>
                        <li>Physicians</li>
                    </ul>
                </div>
                <div class="w-full">
                    <h4 class="highlight">Non-Medical Groups</h4>
                    <ul>
                        <li>Teachers</li>
                        <li>Parents</li>
                        <li>Curative Educators and Special Educators</li>
                        <li>Bio Dynamic farming</li>
                        <li>Psychologists and Psychotherapists</li>
                        <li>Physiotherapists & Occupational therapists</li>
                    </ul>
                </div>
            </Article>
        </PageLayout>
    </AppLayout>
</template>