<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import Article from '@/partials/article.vue';
</script>

<template>
    <Head title="Mentors" />
    <AppLayout>
        <PageLayout
            title="Mentors"
            :items="[
                { name: 'Faculty', route: 'faculty' },
                { name: 'Mentors', route: 'faculty.mentors' }
            ]"
        >
            <Article class="space-y-4">
                <div class="team-item">
                    <img src="/assets/images/faculty/mentor-1.jpg" alt="" class="team-image">
                    <div class="team-content">
                        <h4 class="mb-2">Dr. Veera Panch</h4>
                        <p>
                            Dr Veera Panch MBBS, DTM&H (UK): Qualified as an Anthroposophic physician in 2015. Certified as a trainer to teach Anthroposophic Medicine in 2016. Received her Diploma in Rhythmic Massage Therapy from the UK in April 2018. She opened India's first Anthroposophic clinic in Chennai.
                        </p>
                    </div>
                </div>
                <div class="team-item">
                    <img src="/assets/images/faculty/mentor-2.jpg" alt="" class="team-image">
                    <div class="team-content">
                        <h4 class="mb-2">Dr. Swapna Narendra</h4>
                        <p>
                            Dr Swapna Narendra MBBS: Certified as an Anthroposophic Physician in 2010. Certified as a Trainer to teach Anthroposophic Medicine in 2018. The Founder and General Secretary of the Anthroposophic Medical Society, India Chapter, from the year 2003 to 2013. She has been the President of the same organization from 2014 to 2021.
                        </p>
                    </div>
                </div>
                <div class="team-item">
                    <img src="/assets/images/faculty/mentor-3.jpg" alt="" class="team-image">
                    <div class="team-content">
                        <h4 class="mb-2">Dr. Wahida Murthy</h4>
                        <p>
                            Dr Wahida Murthy MBBS. DLO: Anthroposophic Physician certified in 2018. Also certified as Anthroposophic Healing Arts practitioner and Biography counselor. Qualified as a trainer to teach Anthroposophic Medicine. Founder, CEO of Swasthyaniketan Integrated Health care and research foundation, which is an Anthroposophic initiative. She is a founder member and currently the general Secretary of the Anthroposophic Medical Society, India chapter.
                        </p>
                    </div>
                </div>
                <div class="team-item">
                    <img src="/assets/images/faculty/mentor-4.jpg" alt="" class="team-image">
                    <div class="team-content">
                        <h4 class="mb-2">Dr. Delna Tarapore</h4>
                        <p>
                            Dr Delna Tarapore DHMS, MBS(H): Qualified homeopathic doctor and has been in fulltime private practice since 1984 in Bangalore. She is also a certified Anthroposophic physician since 2015, and a certified biography consultant, and was responsible to bring Biography training to India. She is certified as a trainer for the training of Anthroposophic physicians. She is a founder member and currently the treasurer of Anthroposophic Medical Society, India Chapter.
                        </p>
                    </div>
                </div>
            </Article>
        </PageLayout>
    </AppLayout>
</template>