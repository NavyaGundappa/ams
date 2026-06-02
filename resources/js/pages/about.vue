<!-- pages/about.vue -->
<script setup>
import { ref } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AppLayout from '@/layouts/app-layout.vue';
import PageLayout from '@/layouts/page-layout.vue';
import ArticleLayout from '@/layouts/article-layout.vue';

// State to handle the "Know More" expansion
const showMoreGlimpses = ref(false);

// Data for working group members with their details
const workingGroupMembers = [
  {
    id: 1,
    name: 'Dr. P. Harihara Murthy',
    role: 'President & Founder Member',
    slug: 'dr-p-harihara-murthy',
    photo: '/assets/images/faculty/Dr Harihara Murthy, President, AMS.jpg',
    details: {
      qualification: 'MBBS, MS (ENT)',
      experience: 'Nearly 4 decades',
      specialization: 'ENT Specialist, Head & Neck Surgeon, Integrated Medicine',
      currentPositions: [
        'Owner - Surgical Clinic, Bengaluru',
        'Consultant - Apollo Spectra Hospital, Bengaluru',
        'Consultant - Trustwell Hospitals, Bengaluru'
      ],
      achievements: [
        'Worked at Kidwai Memorial Institute of Oncology',
        'Faculty at Devaraj Urs M College, Kolar',
        'Pioneer and core faculty of International Integrated Oncology Training',
        'Completed 4 cycles of training in India and Thailand under Medical Section of Goetheanum'
      ],
      contributions: 'Mentors young surgeons in ENT surgeries and trains doctors in Anthroposophic medicine',
      email: 'harihara@ams-india.org',
      phone: '+91 98765 43210',
      location: 'Bengaluru, India',
      bio: 'An ENT specialist and Head & Neck surgeon with nearly 4 decades of experience. He incorporates integrated medicine and traditional complementary medicines in the management of his patients. He is the pioneer and core faculty of the International Integrated Oncology training, a certificate course that completed 4 cycles in India and Thailand under the supervision of the Medical Section of Goetheanum, Dornach, Switzerland. Apart from mentoring young surgeons in ENT surgeries, he also trains doctors in Anthroposophic medicine.'
    }
  },
  {
    id: 2,
    name: 'Dr. Deval Doshi',
    role: 'Secretary',
    slug: 'dr-deval-doshi',
    photo: '/assets/images/faculty/Dr%20Deval,%20secretary%20of%20AMS.JPG',
    fallbackPhoto: 'https://ui-avatars.com/api/?name=Dr.+Deval+Doshi&background=44916F&color=ffffff&size=400',
    details: {
      qualification: 'M.B.,B.S (Mumbai), Family Physician',
      certification: 'Certified Anthroposophic Psychotherapist (IFAPA) 2024',
      specialization: 'Family Medicine, Anthroposophic Psychotherapy',
      email: 'deval@ams-india.org',
      phone: '+91 98765 43211',
      location: 'Mumbai, India',
      bio: 'Dr. Deval Doshi is a Family Physician from Mumbai who has expanded her practice to include Anthroposophic Psychotherapy. She received her certification from IFAPA in 2024 and is committed to bringing holistic mental health care to her patients.'
    }
  },
  {
    id: 3,
    name: 'Dr. Karthiyayini A',
    role: 'Joint Secretary',
    slug: 'dr-karthiyayini-a',
    photo: '/assets/images/faculty/Dr%20Karthiyayini%20A.jpg',
    fallbackPhoto: 'https://ui-avatars.com/api/?name=Dr.+Karthiyayini+A&background=44916F&color=ffffff&size=400',
    details: {
      qualification: 'MBBS, DNB, PGDN (Developmental Neurology)',
      specialization: 'Child Development, Developmental Neurology',
      currentPositions: [
        'Consultant for Child Development at Sparrc Institute of Sports Medicine',
        'Wellness Head for all Communities at Colombia Pacific Pvt Ltd',
        'Guest Faculty teaching anatomy and physiology to Yoga students at KYM, Chennai',
        'School Doctor at Tatva - Waldorf inspired school, Chennai',
        'Visiting Consultant at Kreeya - Centre for exploration and learning (specialised education for neurodiverse children)',
        'Visiting Consultant at Deep Roots - Waldorf inspired Kindergarten school'
      ],
      email: 'karthiyayini@ams-india.org',
      phone: '+91 98765 43212',
      location: 'Chennai, India',
      bio: 'Dr. Karthiyayini A is a dedicated child development specialist with expertise in developmental neurology. She works extensively with Waldorf-inspired educational institutions and specializes in supporting neurodiverse children. Her unique approach combines medical expertise with anthroposophic principles to provide comprehensive care for children\'s developmental needs.'
    }
  },
  {
    id: 4,
    name: 'Dr. Sheeja Medhar',
    role: 'Treasurer',
    slug: 'dr-sheeja-medhar',
    photo: '/assets/images/faculty/Dr%20Sheeja,%20Treasurer.jpg',
    fallbackPhoto: 'https://ui-avatars.com/api/?name=Dr.+Sheeja+Medhar&background=44916F&color=ffffff&size=400',
    details: {
      qualification: 'BHMS',
      certification: 'Certified Anthroposophic Physician (CH)',
      specialization: 'Integrated Health practitioner',
      email: 'sheeja@ams-india.org',
      phone: '+91 98765 43213',
      location: 'India',
      bio: 'Dr. Sheeja Medhar is a Certified Anthroposophic Physician with a background in Homeopathy. As an Integrated Health practitioner, she combines the wisdom of Anthroposophic Medicine with her homeopathic training to provide comprehensive, holistic healthcare.'
    }
  },
  {
    id: 5,
    name: 'Dr. Sri Divya',
    role: 'Executive Member',
    slug: 'dr-sri-divya',
    photo: '/assets/images/faculty/divya.png',
    fallbackPhoto: 'https://ui-avatars.com/api/?name=Dr.+Sri+Divya&background=44916F&color=ffffff&size=400',
    details: {
      qualification: 'MBBS',
      specialization: 'Anthroposophic Medicine',
      email: 'sridivya@ams-india.org',
      phone: '+91 98765 43214',
      location: 'India',
      bio: 'Dr. Sri Divya is an active executive member of AMS India Chapter, contributing to the organization\'s growth and development. She is passionate about promoting Anthroposophic Medicine and its integration with conventional healthcare practices.'
    }
  }
];

// Helper for image error handling
const handleImageError = (event, member) => {
  event.target.src = member.fallbackPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=44916F&color=ffffff&size=400`;
};
</script>

<template>
    <Head title="About Us" />
    <AppLayout>
        <PageLayout
            title="About Us"
            :items="[
                { name: 'About Us', route: 'about' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                <div class="mb-12 text-gray-700">
                        <h5 class="text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2">Glimpses of the AMS - India Chapter</h5>
                        <div class="space-y-4 text-justify leading-relaxed">
                            <p class="text-sm">
                                In 2000, Dr. Susanna Reubake, an Anthroposophic Physician, came to India and initiated the interest of Anthroposophy and A.M. in two doctors: Dr. Lakshmi Prasanna and Dr. Swapna Narendra. The visit to IPMT in the Philippines by these two doctors spurred their interest and commitment to starting the organisation in India and thence came the IPMTs to India.
                            </p>
                            <p class="text-sm">
                                The first 4 IPMT programs were held in Hyderabad starting in 2004. The movement has now travelled to Bangalore, Tamil Nadu, Mumbai, and Kolkata, and has now come back to Mumbai. As interest among other doctors grew, there was a need for focused programs, leading to expansion where bodies of medical professionals are now training in Anthroposophic Medicine, bolstered by the certification of doctors from varied specialities.
                            </p>

                            <div v-if="showMoreGlimpses" class="space-y-4 pt-2 border-t border-[#B2D9C4]/30 mt-4 animate-in fade-in duration-500">
                                <p class="text-sm">
                                    While we have in all the centuries of civilisation, been enamoured with the development of science and technology, and much invested in the developments that make ones work and living apparently easier and liveable. We have in the process been involved in the excesses of human endeavour that has come with a price.
                                </p>
                                <p class="text-sm">
                                    If one were to look back in the last 5 decades, what is obvious is that, there is a growing disconnect with ones own relationships—be they professional or personal. The material development and wealth created has been at the cost of depleting warmth and kinship. In fact ones own disconnect with oneself has been the cause for a growing number of illnesses. While the illnesses have found favour with modern medical methods and treatment is available, the root of the problem does not get addressed well enough.
                                </p>
                                <p class="text-sm">
                                    When understanding the illness is necessary, the understanding of the person with the illness is more important. The wisdom of the Human being is the bedrock on which rests the management and therapy of disease. Rudolf Steiner (1861-1925), an Austrian spiritual scientist and Initiate, propounded the philosophy that today is called Anthroposophy (Anthropos—Human being, Sophia—Wisdom). The basis for all that is governing the planet earth, Man is at the epicentre of it.
                                </p>
                                <p class="text-sm">
                                    Anthroposophy has its headquarters in the Goetheanum in Dornach, Switzerland. This body governs the functioning of its different arms that encompasses General Anthroposophy, Anthroposophic Medicine, Eurythmy, Art Therapy, Biodynamic Farming, Economy, Architecture, Community, and Waldorf Pedagogy. You can learn more at 
                                    <a href="https://www.goetheanum.org" target="_blank" class="text-[#44916F] font-bold hover:underline">www.goetheanum.org</a>.
                                </p>
                            </div>

                            <button 
                                @click="showMoreGlimpses = !showMoreGlimpses"
                                class="mt-2 text-sm font-bold text-[#C29470] hover:text-[#44916F] transition-colors flex items-center gap-1"
                            >
                                {{ showMoreGlimpses ? 'Show Less' : 'Know More' }}
                                <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" :class="showMoreGlimpses ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="grid md:grid-cols-2 gap-6 mb-12">
                        <div class="bg-[#B2D9C4]/10 p-6 rounded-xl border-l-4 border-[#44916F] shadow-sm">
                            <h4 class="text-xl font-bold text-[#44916F] mb-3">Mission</h4>
                            <p class="text-gray-700 leading-relaxed text-sm">
                                To develop and promote all inclusive perspective to view human being as a whole, not just his physical manifestation but his psychoemotional influences his environment, his interactions that contribute/influence his health and wellbeing. Our focus is salutogenesis, a state of being healthy, not just being disease free.
                            </p>
                        </div>
                        <div class="bg-[#C29470]/10 p-6 rounded-xl border-l-4 border-[#C29470] shadow-sm">
                            <h4 class="text-xl font-bold text-[#44916F] mb-3">Vision</h4>
                            <ul class="text-gray-700 leading-relaxed text-sm space-y-2 list-disc list-inside marker:text-[#C29470]">
                                <li>Facilitate and enable medical practitioners and therapist a holistic effective and fruitful approach to healing.</li>
                                <li>Facilitate exposure and training of professionals by conducting in-person and online course, programmes and workshops.</li>
                                <li>Facilitate periodic online and in-person professional gathering to promote and support interactions and learning among professionals.</li>
                                <li>Conduct workshop for the communities to help them have access to Anthroposophic medicine and Anthroposophic therapies.</li>
                                <li>Promoting and developing the practice of AM in India.</li>
                            </ul>
                        </div>
                    </div>

                    <div class="mb-12">
                        <h5 class="text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2">The Philosophy</h5>
                        <div class="bg-white p-6 rounded-lg border border-[#B2D9C4] mb-8">
                            <h6 class="text-lg font-bold text-[#44916F] mb-4 text-center">Understanding the Human Being</h6>
                            <div class="grid sm:grid-cols-2 gap-4">
                                <div class="p-4 bg-white rounded-lg border border-[#C29470]/30">
                                    <span class="block font-bold text-[#44916F]">Physical Body</span>
                                    <span class="text-xs font-bold text-[#C29470] uppercase">Annamaya Kosha</span>
                                    <p class="text-sm mt-2">Condensed, hard, and inanimate; shared with the mineral world.</p>
                                </div>
                                <div class="p-4 bg-white rounded-lg border border-[#C29470]/30">
                                    <span class="block font-bold text-[#44916F]">Etheric Body</span>
                                    <span class="text-xs font-bold text-[#C29470] uppercase">Pranamaya Kosha</span>
                                    <p class="text-sm mt-2">The life force shared with plants; has water as its element.</p>
                                </div>
                                <div class="p-4 bg-white rounded-lg border border-[#C29470]/30">
                                    <span class="block font-bold text-[#44916F]">Astral Body</span>
                                    <span class="text-xs font-bold text-[#C29470] uppercase">Monomaya Kosha</span>
                                    <p class="text-sm mt-2">Movement and feelings shared with the animal world; has air as its element.</p>
                                </div>
                                <div class="p-4 bg-white rounded-lg border border-[#C29470]/30">
                                    <span class="block font-bold text-[#44916F]">Ego Body</span>
                                    <span class="text-xs font-bold text-[#C29470] uppercase">Vignanamaya Kosha</span>
                                    <p class="text-sm mt-2">The singular ability to think, choose, and judge; related to warmth or fire.</p>
                                </div>
                            </div>
                        </div>

                        <div class="mt-12">
                            <h6 class="text-xl font-bold text-[#44916F] mb-6">The Three Functional Parts of the Human Being</h6>
                            
                            <div class="space-y-6">
                                <div class="flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40">
                                    <div class="hidden sm:block text-[#44916F] font-bold text-2xl opacity-40">01</div>
                                    <div>
                                        <p class="font-bold text-[#44916F] block mb-2 text-base">Nerve Sense System</p>
                                        <p class="text-sm text-gray-700 leading-relaxed">
                                            Streams from above downwards into all parts of the body, governing the actions of the human being. The thinking human uses this element to ensure different parts of the body are properly governed and moved to function.
                                        </p>
                                    </div>
                                </div>
                                <div class="flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40">
                                    <div class="hidden sm:block text-[#44916F] font-bold text-2xl opacity-40">02</div>
                                    <div>
                                        <p class="font-bold text-[#44916F] block mb-2 text-base">Rhythmic System</p>
                                        <p class="text-sm text-gray-700 leading-relaxed">
                                            Located in the middle, comprising the heart and lungs, which function incessantly until death. This system facilitates the taking in of air and purification of blood through rhythmic oxygenation.
                                        </p>
                                    </div>
                                </div>
                                <div class="flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40">
                                    <div class="hidden sm:block text-[#44916F] font-bold text-2xl opacity-40">03</div>
                                    <div>
                                        <p class="font-bold text-[#44916F] block mb-2 text-base">Metabolic Movement or Limb System</p>
                                        <p class="text-sm text-gray-700 leading-relaxed">
                                            The lower aspect of the physical body that provides essential energy and fuel. It converts consumed food into something acceptable—a "taking-ownership-of" situation that facilitates usage across the body.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div class="mt-6 p-4 bg-[#C29470]/5 border-l-4 border-[#C29470] rounded-r-lg italic text-sm text-gray-700">
                                Good health is a prerequisite of balancing the cold, clinical hardened part of the Nerve Sense system with the warming, mobile Metabolic movement system.
                            </div>
                        </div>
                    </div>

                    <div class="mb-12 bg-white rounded-xl shadow-sm border border-[#B2D9C4] overflow-hidden">
                        <div class="bg-[#44916F] px-6 py-4">
                            <h5 class="text-xl font-bold text-white">Current Tasks of AMS</h5>
                        </div>
                        <div class="p-6 bg-[#B2D9C4]/5">
                            <ul class="space-y-4">
                                <li class="flex items-start">
                                    <svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span class="text-gray-700 text-sm font-medium">Supporting, developing and facilitating new initiatives/streams of Anthroposophic Medicine.</span>
                                </li>
                                <li class="flex items-start">
                                    <svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span class="text-gray-700 text-sm font-medium">Regulating and supporting to set up best practices for smooth functioning and delivery of various streams.</span>
                                </li>
                                <li class="flex items-start">
                                    <svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span class="text-gray-700 text-sm font-medium">Recognising duly trained Physicians and therapists and supporting their need to establish the stream.</span>
                                </li>
                                <li class="flex items-start">
                                    <svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    <span class="text-gray-700 text-sm font-medium">Support conduct of Clinical studies for enriching the work done in India.</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div class="space-y-12">
                        <div>
                            <h5 class="text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2">Our Interactions</h5>
                            <div class="bg-white p-6 rounded-lg border border-[#B2D9C4]">
                                <p class="text-gray-700 mb-6 text-sm">
                                    We work together and support like minded organisations in briging this new paradigm in healing to be accessible to professionals, care givers and patients.
                                </p>
                                <div class="flex flex-wrap gap-4">
                                    <a href="https://www.ivaa.info" target="_blank" class="px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition">
                                        Member of IVAA
                                    </a>
                                    <a href="https://www.goetheanum.org" target="_blank" class="px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition">
                                        Medical Section of Goetheanum
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h5 class="text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2">The Different Arms of Anthroposophy</h5>
                            <p class="text-sm text-gray-700 mb-6">Anthroposophy encompasses varied fields of human endeavour:</p>
                            <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                                <div v-for="arm in [
                                    'Anthroposophic Medicine & Integrative Therapies', 'Pedagogy (Waldorf Schools)', 'Agriculture (Biodynamic Farming)', 
                                    'Eurythmy', 'Artistic Therapy', 'Curative Education', 'Camphill Movement', 
                                    'Architecture', 'Economy', 'Community Development'
                                ]" :key="arm" 
                                class="p-3 bg-white border border-[#B2D9C4] rounded-lg text-center flex items-center justify-center min-h-[80px]">
                                    <span class="text-[10px] font-bold text-[#44916F] uppercase leading-tight">{{ arm }}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h5 class="text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2">Our Collaborators</h5>
                            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div v-for="collab in ['Medical section Goetheanum', 'AMS of Asia Pacific', 'Individual organizations', 'ASI', 'Art therapy', 'Eurythmy India', 'Waldorf associations', 'BDAI']" :key="collab" 
                                     class="flex items-center justify-center p-3 border border-[#B2D9C4]/40 rounded-lg text-center bg-white h-20 text-[10px] font-bold text-[#44916F] uppercase tracking-tighter">
                                    {{ collab }}
                                </div>
                            </div>
                        </div>
                    </div>
                </template>

                <template #aside>
                    <div class="bg-white rounded-xl shadow-md border border-[#C29470]/30 overflow-hidden sticky top-4">
                        <div class="bg-[#44916F] p-4">
                            <h5 class="text-white font-bold m-0 text-lg">Working Group</h5>
                            <p class="text-[#B2D9C4] text-xs">AMS India Office Bearers</p>
                        </div>
                        <div class="p-5 space-y-6">
                            <!-- Office Bearers with clickable names and photos -->
                            <div v-for="member in workingGroupMembers" :key="member.id" class="flex items-center gap-4 group cursor-pointer">
                                <Link :href="`/about-us/people/${member.slug}`" class="flex items-center gap-4 flex-1">
                                    <img 
                                        :src="member.photo" 
                                        :alt="member.name" 
                                        class="w-12 h-12 rounded-full border-2 border-[#C29470] p-0.5 hover:border-[#44916F] transition-colors object-cover"
                                        @error="(event) => handleImageError(event, member)"
                                    />
                                    <div>
                                        <p class="text-[10px] font-bold text-[#C29470] uppercase">{{ member.role }}</p>
                                        <p class="text-sm font-bold text-[#44916F] group-hover:text-[#C29470] transition-colors">{{ member.name }}</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    </div>
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>