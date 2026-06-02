<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
    import PolicyItem from '@/components/policy-item.vue';
</script>

<template>
    <Head title="Refund Policy" />
    <AppLayout>
        <PageLayout
            title="Refund Policy"
            :items="[
                { name: 'Refund Policy', route: 'refund' }
            ]"
        >
            <Article>
                <p class="text-arsenic-600">
                    Thank you for registering for our online conference hosted by
                    AMS India Chapter at www.amsindiachapter.in. We want to ensure
                    your satisfaction with our services. Here's how our refund
                    policy works:
                </p>
                <PolicyItem title="Money-Back Guarentee">
                    We offer a partial refund for all registrations. If you are unsatisfied with the services and decide not to attend our programs/training, we will deduct 15% from your registration amount and process the remainder as a refund.
                </PolicyItem>
                <PolicyItem title="Reimbursement Eligibility">
                    You may request a partial reimbursement within 14 calendar days of your registration or up to 7 days before the program/training starts, whichever comes first.
                </PolicyItem>
                <PolicyItem title="Refund Expiry">
                    Requests made after this period will not be eligible for a refund.
                </PolicyItem>
                <PolicyItem title="Issues">
                    If you are unable to attend the program/training due to personal or technical reasons, AMS India Chapter cannot transfer your participation to another event nor take responsibility for your absence.
                </PolicyItem>
                <p class="mt-8 text-arsenic-600">
                    For any questions or refund requests, please contact us. We're
                    here to help!
                </p>
            </Article>
        </PageLayout>
    </AppLayout>
</template>