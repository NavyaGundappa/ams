<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
    import Button from '@/components/button.vue';
</script>

<template>
    <Head title="Membership" />
    <AppLayout>
        <PageLayout
            title="Membership at AMS India"
            :items="[
                { name: 'Membership', route: 'membership' }
            ]"
        >
            <Article>
                <p class="text-center">
                    Download the membership form for permanent or associate membership below:
                </p>
                <div class="flex justify-center gap-2">
                    <Button>Permanent Members</Button>
                    <Button>Associate Members</Button>
                </div>
            </Article>
        </PageLayout>
    </AppLayout>
</template>