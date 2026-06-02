<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
    import PolicyItem from '@/components/policy-item.vue';
</script>

<template>
    <Head title="Privacy Policy" />
    <AppLayout>
        <PageLayout
            title="Privacy Policy"
            :items="[
                { name: 'Privacy Policy', route: 'privacy' }
            ]"
        >
            <Article>
                <p>
                    AMS India is committed to protecting your personal information. This Privacy Policy explains how we use and safeguard the data you provide when using our website. Please read it carefully to understand our practices regarding your personal data.
                </p>
                <PolicyItem title="Key Privacy Principles">
                    <span>AMS India adheres to the following principles to ensure your privacy:</span>
                    <ul>
                        <li>
                            <span class="font-semibold">Data Minimization:</span>
                            We collect only the personal data necessary for our purposes.
                        </li>
                        <li>
                            <span class="font-semibold">Purpose Limitation:</span>
                            We use your data solely for the purposes specified at the time of collection.
                        </li>
                        <li>
                            <span class="font-semibold">Data Retention:</span>
                            We retain your personal data only as long as needed.
                        </li>
                        <li>
                            <span class="font-semibold">No Third-Party Sharing:</span>
                            We do not share your personal data with third parties.
                        </li>
                    </ul>
                </PolicyItem>
                <PolicyItem title="Information We Collect">
                    <p class="font-semibold mb-0">Personal Data:</p>
                    <span>
                        While you can browse our website without providing personal data, we collect the following when you contact us or upload information:
                    </span>
                    <ul>
                        <li>Name</li>
                        <li>Address</li>
                        <li>Email Address</li>
                        <li>Telephone Numbers (including mobile)</li>
                        <li>
                            Other details related to our conferences (as specified in relevant documents)
                        </li>
                    </ul>
                    <p class="font-semibold mb-0">Technical Data:</p>
                    <span>
                        When you visit our website, we may collect technical information, including:
                    </span>
                    <ul>
                        <li>IP Address</li>
                        <li>Browser Type and Version</li>
                        <li>Time Zone Setting</li>
                        <li>Operating System and Platform</li>
                        <li>Browser Plug-ins</li>
                        <li>Information about your visits to the website</li>
                    </ul>
                    <span>
                        This technical data helps us understand how users access and use our website but is not used for profiling.
                    </span>
                </PolicyItem>
                <PolicyItem title="Use of Information">
                    <span>We may use your personal data for the following purposes:</span>
                    <ul>
                        <li>Assessing suitability for services</li>
                        <li>Processing conference orders (including payment transactions)</li>
                        <li>Providing requested information and improving services</li>
                        <li>Notifying about service changes</li>
                        <li>Operating the website efficiently</li>
                        <li>Performing troubleshooting, testing, and statistical analysis</li>
                        <li>Ensuring website security</li>
                    </ul>
                    <span>
                        With your explicit consent, we may also use your information to:
                    </span>
                    <ul>
                        <li>Send promotional emails about our conferences</li>
                        <li>Update you on website features</li>
                    </ul>
                    <span>
                        We may disclose personal information if required by law or legal proceedings.
                    </span>
                </PolicyItem>
                <PolicyItem title="Data Protection and Security">
                    <span>
                        We implement appropriate technical measures to protect your personal data from unauthorized access, loss, or disclosure. However, be aware that no method of transmission over the internet is completely secure, and sending information online is at your own risk.
                    </span>
                </PolicyItem>
                <PolicyItem title="Access to Your Data">
                    <span>
                        You have the right to request access to your personal data. To make a request, please contact us. We may ask you to verify your identity before fulfilling your request.
                    </span>
                </PolicyItem>
                <PolicyItem title="Policy Updates">
                    <span>
                        We may update this Privacy Policy from time to time. Changes will be posted on this webpage. We encourage you to review this page periodically. If your consent to certain data processing activities is required, we will seek your permission before making changes that affect these consents.
                    </span>
                </PolicyItem>
                <PolicyItem title="Cookies">
                    <span>
                        Our website uses cookies to recognize users and enhance their experience. For more details, please refer to our Cookies Policy.
                    </span>
                </PolicyItem>
                <PolicyItem title="Complaints">
                    <span>
                        If you are dissatisfied with how we handle your personal data, you have the right to file a complaint.
                    </span>
                </PolicyItem>
            </Article>
        </PageLayout>
    </AppLayout>
</template>