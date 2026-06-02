<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
</script>

<template>
    <Head title="IPMT Faculty" />
    <AppLayout>
        <PageLayout
            title="IPMT Faculty"
            :items="[
                { name: 'Faculty', route: 'faculty' },
                { name: 'IPMT', route: 'faculty.ipmt' }
            ]"
        >
            <Article class="pb-20">
                <div class="faculty-grid">
                    <div class="faculty-card">
                        <div class="card-header">
                            <img class="profile-photo" src="/assets/images/faculty/ipmt-1.webp" alt="Dr. Marion Debus" />
                            <div class="header-text">
                                <span class="role">Internal Medicine & Oncology</span>
                                <h4>Dr. Marion Debus</h4>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>
                                Dr. Marion Debus, MD, received her medical training at Ruhr-University Bochum (1989 - 1995). Her professional training in internal medicine includes her years at Klinik Öschelbronn Germany, Princess of Wales Hospital Bridgend GB, and Gemeinschaftskrankenhaus Havelhöhe in Berlin, Germany. Between 2002 and 2005, Marion further specialized in hematology and oncology at Robert-Bosch-Krankenhaus in Stuttgart. She recently headed the Department of Oncology, Hematology, and Internal Medicine at Klinik Arlesheim near Basel, Switzerland.
                            </p>
                        </div>
                    </div>

                    <div class="faculty-card">
                        <div class="card-header">
                            <img class="profile-photo" src="/assets/images/faculty/ipmt-2.webp" alt="Dr. Lakshmi Prasanna" />
                            <div class="header-text">
                                <span class="role">Pediatrician & Neonatologist</span>
                                <h4>Dr. Lakshmi Prasanna</h4>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>
                                Dr. Lakshmi Prasanna is a Certified Anthroposophic Physician since 2015 and has worked for many years as a school physician in India and Australia. She has travelled extensively since 2007 as an education consultant and lecturer for child development and health promotion within school communities, particularly in Australia, New Zealand, USA and India. She is the Director and Education Consultant for Blue Sky Children's Services.
                            </p>
                        </div>
                    </div>

                    <div class="faculty-card">
                        <div class="card-header">
                            <img class="profile-photo" src="/assets/images/faculty/ipmt-3.webp" alt="Jakes Jayakaran" />
                            <div class="header-text">
                                <span class="role">Biodynamic Advisor</span>
                                <h4>Jakes Jayakaran</h4>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>
                                Jakes started the first BD Demeter projects in India in 1993, extending over 300 hectares of fruit orchards. He was trained by Mr. Peter Procter from New Zealand and has his own BD preparations herbal garden in Kodaikanal. He is an accredited Demeter Advisor and a former President of the Biodynamic Association of India.
                            </p>
                        </div>
                    </div>

                    <div class="faculty-card">
                        <div class="card-header">
                            <img class="profile-photo" src="/assets/images/faculty/ipmt-4.webp" alt="Dr. Sangita Sohi" />
                            <div class="header-text">
                                <span class="role">Allopathic & Anthroposophic Physician</span>
                                <h4>Dr. Sangita Sohi</h4>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>
                                Dr. Sangita Sohi is an Allopathic physician from Nair Hospital Mumbai and currently the Senior Medical Officer for State Bank Of India. She is the first Anthroposophic physician to be certified from Mumbai and has been a tutor in the Foundation studies conducted by Goetheanum.
                            </p>
                        </div>
                    </div>

                    <div class="faculty-card">
                        <div class="card-header">
                            <img class="profile-photo" src="/assets/images/faculty/ipmt-5.webp" alt="Dr. Bindu" />
                            <div class="header-text">
                                <span class="role">Eurythmist & Homoeopath</span>
                                <h4>Dr. Bindu Yatendra Gupta</h4>
                            </div>
                        </div>
                        <div class="card-body">
                            <p>
                                Dr. Bindu Yatendra Gupta is a professionally trained Eurythmist with a 25-year background in Medicine and Therapy. She is a Homoeopathic doctor and an Integrated Clinical Hypnotherapist, specialising in Transpersonal Regression Therapy and Systemic / Family Constellation work.
                            </p>
                        </div>
                    </div>
                </div>
            </Article>
        </PageLayout>
    </AppLayout>
</template>

<style scoped>
/* Grid Container */
.faculty-grid {
    @apply grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4;
}

/* Individual Card */
.faculty-card {
    @apply flex flex-col border border-arsenic-200 bg-white overflow-hidden;
}

/* Header Section (Gray Background) */
.card-header {
    @apply flex items-center gap-5 p-5 bg-arsenic-50 border-b border-arsenic-200;
}

.profile-photo {
    @apply w-24 h-24 object-cover border border-arsenic-300 bg-white;
}

.header-text {
    @apply flex-1;
}

.role {
    @apply block text-[11px] font-bold uppercase tracking-widest text-arsenic-500 mb-1;
}

.header-text h4 {
    @apply text-xl font-bold text-arsenic-900 leading-tight;
}

/* Body Section (White Background) */
.card-body {
    @apply p-6 flex-1;
}

.card-body p {
    @apply text-arsenic-700 text-sm leading-relaxed;
}

/* Responsive adjustments */
@media (max-width: 640px) {
    .card-header {
        @apply flex-col text-center;
    }
    .profile-photo {
        @apply w-32 h-32 mx-auto;
    }
}
</style>