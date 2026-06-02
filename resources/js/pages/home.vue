<script setup>
import { Link } from '@inertiajs/vue3';
import { ref, onMounted, onUnmounted } from 'vue';
import AppLayout from '@/layouts/app-layout.vue';

// Carousel state
const currentSlide = ref(0);
const slides = ref([
    {
        title: 'International Postgraduate Medical Training (IPMT) 2024',
        subtitle: 'Residential Program',
        date: 'November 30th - December 7th, 2024',
        link: '/events/international-postgraduate-medical-training-2024',
        image: '/assets/images/stock/bg.webp'
    },
    {
        type: 'quote',
        quote: 'Anthroposophy',
        subtitle: 'Wisdom of the Human Being',
        verses: [
            'The human being is bridge',
            'Between the Past',
            'And future existence;',
            'The present is momentary;',
            'The moment as Bridge.',
            'Spirit turned to soul',
            'In matter\'s shell,',
            'It comes from the past;'
        ],
        verses2: [
            'Soul turning to spirit',
            'In seed encased',
            'It is future bound.',
            'Grasp future',
            'Through what has been,',
            'Hope for what will become',
            'Through what is complete.',
            'So seize what is...'
        ],
        author: 'Rudolf Steiner',
        reference: 'Dec 24, 1920 (GA 40, p. 143)',
        image: '/assets/images/stock/bg.webp'
    },
    {
        title: 'Goetheanum',
        image: '/assets/images/stock/goetheanum.webp'
    }
]);

const therapies = [
    {
        icon: 'ri-hand-heart-line',
        title: 'Anthroposophic Nursing',
        desc: 'Practiced by registered nurses with skills in external applications such as compresses, body wrapping, and Rhythmical Einreibungen.'
    },
    {
        icon: 'ri-body-scan-line',
        title: 'Eurythmy Therapy',
        desc: 'Transforms speech and music into therapeutic movement exercises. A profession unique to anthroposophic medicine.'
    },
    {
        icon: 'ri-palette-line',
        title: 'Arts Therapy',
        desc: 'Uses characteristics of colors, sounds, and sculptural forms to influence healing processes.'
    },
    {
        icon: 'ri-mental-health-line',
        title: 'Psychotherapy',
        desc: 'Considers the physical, physiological, psychological, and spiritual development of the individual.'
    },
    {
        icon: 'ri-user-heart-line',
        title: 'Body Therapies',
        desc: 'Includes Rhythmic Massage practiced by physiotherapists or osteopaths with specialized training.'
    },
    {
        icon: 'ri-book-open-line',
        title: 'Biography Work',
        desc: 'An exploration of life patterns and themes that influence the current state of well-being.'
    }
];

const timeline = [
    { year: '1920', title: 'The Collaboration', desc: 'Anthroposophic medicine was developed through a collaboration between Steiner and Wegman. Several hospitals were set up in Switzerland and Germany by 1921.' },
    { year: '1925', title: 'Fundamentals of Therapy', desc: 'Wegman and Steiner published their core text, endorsing scientific principles while introducing insights into the human soul and spirit.' },
    { year: '1976 – 2000', title: 'Legal Recognition', desc: 'The German Medicine Act recognized the system in 1976. It was later incorporated into national health systems in Switzerland and Brazil.' },
    { year: '2009 – Present', title: 'Global Strategy', desc: 'The WHO adopted resolutions recognizing traditional and integrative medicine as resources to combat escalating illness and costs worldwide.' }
];

let autoplayInterval;

const nextSlide = () => {
    currentSlide.value = (currentSlide.value + 1) % slides.value.length;
};

const prevSlide = () => {
    currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length;
};

const goToSlide = (index) => {
    currentSlide.value = index;
};

onMounted(() => {
    autoplayInterval = setInterval(nextSlide, 10000);
});

onUnmounted(() => {
    if (autoplayInterval) {
        clearInterval(autoplayInterval);
    }
});
</script>

<template>
    <AppLayout>
        <!-- Carousel Section -->
        <section class="carousel-section">
            <div class="carousel-container">
                <div class="carousel-slides" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
                    <!-- Slide 1 - IPMT -->
                    <div v-for="(slide, index) in slides" :key="index" class="carousel-slide">
                        <img :src="slide.image" class="slide-image" alt="Background" />
                        
                        <!-- Slide 1 Content -->
                        <div v-if="index === 0" class="slide-content">
                            <div class="container">
                                <h2 class="slide-title">{{ slide.title }}</h2>
                                <h4 class="slide-subtitle">{{ slide.subtitle }}</h4>
                                <p class="slide-date">{{ slide.date }}</p>
                                <Link :href="slide.link" class="readMore">Read More <i class="fas fa-long-arrow-alt-right"></i></Link>
                            </div>
                        </div>

                        <!-- Slide 2 - Anthroposophy Quote -->
                        <div v-else-if="index === 1" class="slide-content">
                            <div class="quote-container">
                                <div class="quote-icon">
                                    <i class="fas fa-quote-right"></i>
                                </div>
                                <h2 class="quote-title">
                                    <span class="text-fern">{{ slide.quote }}</span>
                                </h2>
                                <p class="quote-subtitle">{{ slide.subtitle }}</p>
                                
                                <div class="verse-grid">
                                    <div class="verse-column">
                                        <p v-for="verse in slide.verses" :key="verse">{{ verse }}</p>
                                    </div>
                                    <div class="verse-column">
                                        <p v-for="verse in slide.verses2" :key="verse">{{ verse }}</p>
                                    </div>
                                </div>

                                <div class="quote-footer">
                                    <div class="quote-author-icon">
                                        <i class="fas fa-feather-alt"></i>
                                    </div>
                                    <div>
                                        <p class="quote-author">{{ slide.author }}</p>
                                        <p class="quote-reference">{{ slide.reference }}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Slide 3 - Goetheanum -->
                        <div v-else-if="index === 2" class="slide-content">
                            <div class="container">
                                <h2 class="slide-title">{{ slide.title }}</h2>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="carousel-controls">
                    <button class="carousel-nav-btn" @click="prevSlide">
                        <i class="fas fa-chevron-left"></i>
                    </button>
                    <button class="carousel-nav-btn" @click="nextSlide">
                        <i class="fas fa-chevron-right"></i>
                    </button>
                </div>

                <div class="carousel-pagination">
                    <span 
                        v-for="(_, index) in slides" 
                        :key="index"
                        :class="['carousel-dot', { active: currentSlide === index }]"
                        @click="goToSlide(index)"
                    ></span>
                </div>
            </div>
        </section>

        <!-- Introduction Section -->
        <section class="introduction-section">
            <div class="container">
                <div class="intro-wrapper">
                    <div class="intro-left">
                        <div class="intro-badge">Introduction</div>
                        <h2 class="intro-title">
                            Anthroposophic <br/>
                            <span class="text-fern">Medicine</span>
                        </h2>
                        <div class="title-underline"></div>
                    </div>
                    
                    <div class="intro-right">
                        <p class="intro-lead">
                            Anthroposophic medicine focuses on the <span class="text-fern-dark">whole human being</span>, expanding the usual view of the human organism.
                        </p>
                        <div class="intro-grid">
                            <p>While most modern medicine focuses on physical-chemical laws at a molecular level, we observe patterns of vitality, growth, and the individual activities of soul and spirit.</p>
                            <p>Every illness is viewed as an expression of individuality. These interrelationships are included in diagnosis to foster a <span class="italic">"health-creating"</span> (salutogenetic) approach.</p>
                        </div>
                        <div class="intro-link">
                            <Link class="readMore" href="/anthroposophic-medicine">
                                Explore Our Philosophy <i class="fas fa-long-arrow-alt-right"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Therapeutic Approach Section -->
        <section class="therapeutic-section">
            <div class="container">
                <div class="therapeutic-wrapper">
                    <h2 class="section-title">Therapeutic Approach</h2>
                    <div class="therapeutic-content">
                        <p>Anthroposophic medicine is designed to be complementary and explicitly requires its practitioners to train in conventional medicine. Anthroposophic physicians are fully trained medical doctors, and nurses are registered nurses who undertake additional training.</p>
                        <p>Treatment options are expanded with medicines extracted from the natural world, including plant, mineral, and animal preparations produced using special pharmacy procedures.</p>
                        <blockquote class="therapeutic-quote">
                            "What unites them is a set of diagnostic frameworks designed to understand the health of the patient as a whole individual."
                        </blockquote>
                        <p>Empathy, patient autonomy, and the formation of a strong doctor-patient relationship are central to the therapeutic approach.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Therapy Types Section -->
        <section class="therapy-types-section">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title centered">Types of Anthroposophic Therapy</h2>
                    <p class="section-subtitle">Anthroposophic medical care involves a range of therapies offered by health professionals with different specializations.</p>
                </div>
                
                <div class="therapy-grid">
                    <div v-for="(therapy, index) in therapies" :key="index" class="therapy-card">
                        <div class="therapy-icon">
                            <i :class="therapy.icon"></i>
                        </div>
                        <h4 class="therapy-title">{{ therapy.title }}</h4>
                        <p class="therapy-desc">{{ therapy.desc }}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- History Section -->
        <section class="history-section">
            <div class="history-bg-blur"></div>
            
            <div class="container">
                <div class="history-wrapper">
                    <div class="section-header centered">
                        <h2 class="section-title">Our History</h2>
                        <div class="title-underline centered"></div>
                    </div>
                    
                    <div class="history-quote-card">
                        <p class="history-quote">
                            "Anthroposophic medicine grew out of the belief that health is a matter of the whole person, not merely an absence of injury or disease."
                        </p>
                        <p class="history-quote-desc">Anthroposophic medicine at its core is a response to a reductionism in medicine – that is, the idea that health can be understood by examining only isolated parts of a system. Practitioners instead view their patients as whole people, with lifestyle, social and spiritual dimensions that contribute as much to their well-being as physical symptoms.</p>
                    </div>
                    
                    <p class="history-intro">
                        <span class="dropcap">A</span>nthroposophic medicine has its origins in the wider Anthroposophic movement developed by Austrian scientist and philosopher <span class="font-bold">Rudolf Steiner</span>. Anthroposophy aims to expand scientific processes to increase understanding of the spiritual and social dimensions. It has practical applications in Waldorf education, biodynamic agriculture, architecture (notably the Goetheaneum), and responsible banking.
                    </p>
                    
                    <div class="history-grid">
                        <div class="history-card">
                            <div class="history-image">
                                <img src="/assets/images/stock/Rudolf Steiner.png" alt="Rudolf Steiner" />
                            </div>
                            <div class="history-card-footer">
                                <h5>Rudolf Steiner</h5>
                                <p>Founding Philosopher (1905)</p>
                            </div>
                        </div>
                        
                        <div class="history-card">
                            <div class="history-image">
                                <img src="/assets/images/stock/Dr. Ita Wegman.png" alt="Dutch physician Ida Wegman" />
                            </div>
                            <div class="history-card-footer">
                                <h5>Dutch physician Ida Wegman</h5>
                                <p>Medical Pioneer (1899)</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="timeline">
                        <div v-for="(item, index) in timeline" :key="index" class="timeline-item">
                            <div class="timeline-dot"></div>
                            <h4 class="timeline-title">{{ item.year }}: {{ item.title }}</h4>
                            <p class="timeline-desc">{{ item.desc }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- WHO Section -->
        <section class="who-section">
            <div class="container">
                <div class="who-card">
                    <div class="who-content">
                        <h3 class="who-title">Global Standards</h3>
                        <p class="who-subtitle">The World Health Organization issued benchmarks for training in 2023.</p>
                        <ul class="who-list">
                            <li>
                                <i class="fas fa-shield-alt who-icon"></i>
                                <span>Ensure patient protection and global quality assurance.</span>
                            </li>
                            <li>
                                <i class="fas fa-users who-icon"></i>
                                <span>Define minimum training requirements for health workers.</span>
                            </li>
                        </ul>
                    </div>
                    <div class="who-button-wrapper">
                        <a href="#" class="who-button">
                            WHO Benchmarks <i class="fas fa-external-link-alt"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Latest News Section -->
        <section class="latest-news-section">
            <div class="container">
                <div class="news-header">
                    <h2 class="section-title">Latest News</h2>
                    <Link href="/news" class="readMoreBtn">
                        Explore More <i class="fas fa-long-arrow-alt-right"></i>
                    </Link>
                </div>
            </div>
        </section>
    </AppLayout>
</template>

<style scoped>
/* Carousel Styles */
.carousel-section {
    width: 100%;
    overflow: hidden;
}

.carousel-container {
    position: relative;
    overflow: hidden;
    height: 544px;
}

.carousel-slides {
    display: flex;
    transition: transform 0.5s ease;
    height: 100%;
}

.carousel-slide {
    flex: 0 0 100%;
    position: relative;
    height: 100%;
}

.slide-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

.slide-content {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    padding: 64px 20px;
}

.container {
    max-width: 1170px;
    margin: 0 auto;
    position: relative;
    height: 100%;
}

.slide-title {
    color: #313131;
    font-size: 35px;
    font-family: 'Mulish', sans-serif;
    margin-bottom: 10px;
}

.slide-subtitle {
    color: #313131;
    margin: 10px 0;
    font-size: 20px;
}

.slide-date {
    font-weight: 600;
    color: #313131;
    margin-bottom: 30px;
}

/* Quote Slide */
.quote-container {
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    height: 100%;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(5px);
    border-right: 1px solid #f5f5f5;
    padding: 64px;
    z-index: 10;
}

.quote-icon {
    position: absolute;
    top: 32px;
    right: 32px;
    opacity: 0.5;
}

.quote-icon i {
    font-size: 80px;
    color: #88b048;
}

.quote-title {
    font-size: 48px;
    font-weight: bold;
    color: #313131;
    margin-bottom: 8px;
}

.text-fern {
    color: #88b048;
}

.quote-subtitle {
    color: #7D7D7D;
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 32px;
}

.verse-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    border-left: 2px solid #88b048;
    padding-left: 24px;
}

.verse-column p {
    margin-bottom: 5px;
    color: #313131;
}

.quote-footer {
    margin-top: 32px;
    padding-top: 24px;
    border-top: 1px solid #f0f0f0;
    display: flex;
    gap: 16px;
}

.quote-author-icon {
    width: 40px;
    height: 40px;
    background: #f0f7e6;
    color: #88b048;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.quote-author {
    font-weight: bold;
    color: #313131;
}

.quote-reference {
    font-size: 12px;
    color: #7D7D7D;
}

/* Carousel Controls */
.carousel-controls {
    position: absolute;
    bottom: 20px;
    right: 20px;
    display: flex;
    gap: 10px;
    z-index: 20;
}

.carousel-nav-btn {
    width: 40px;
    height: 40px;
    background: white;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    border-radius: 0;
}

.carousel-pagination {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 8px;
    z-index: 20;
}

.carousel-dot {
    width: 8px;
    height: 8px;
    background: rgba(255,255,255,0.5);
    border-radius: 50%;
    cursor: pointer;
}

.carousel-dot.active {
    background: white;
}

/* Introduction Section */
.introduction-section {
    background: #F7F7F7;
    padding: 80px 0;
}

.intro-wrapper {
    display: flex;
    flex-direction: row;
    gap: 48px;
    align-items: center;
}

.intro-left {
    flex: 1;
}

.intro-badge {
    background: #f0f7e6;
    color: #4a6228;
    padding: 4px 12px;
    font-size: 14px;
    font-weight: bold;
    text-transform: uppercase;
    border-radius: 999px;
    margin-bottom: 16px;
    display: inline-block;
}

.intro-title {
    font-size: 48px;
    font-weight: 800;
    color: #313131;
    line-height: 1.2;
}

.text-fern-dark {
    color: #4a6228;
}

.title-underline {
    width: 80px;
    height: 6px;
    background: #88b048;
    border-radius: 999px;
    margin-top: 20px;
}

.title-underline.centered {
    margin-left: auto;
    margin-right: auto;
}

.intro-right {
    flex: 2;
    border-left: 1px solid #e0e0e0;
    padding-left: 48px;
}

.intro-lead {
    font-size: 24px;
    font-weight: 500;
    color: #313131;
    margin-bottom: 24px;
}

.intro-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
    color: #7D7D7D;
}

.intro-link {
    margin-top: 24px;
}

/* Therapeutic Section */
.therapeutic-section {
    padding: 64px 0;
    background: white;
}

.therapeutic-wrapper {
    max-width: 900px;
    margin: 0 auto;
}

.section-title {
    font-size: 36px;
    color: #313131;
    border-bottom: 2px solid #c1df9b;
    padding-bottom: 8px;
    display: inline-block;
    margin-bottom: 24px;
}

.section-title.centered {
    display: block;
    text-align: center;
    border-bottom: none;
    margin-bottom: 16px;
}

.section-subtitle {
    text-align: center;
    color: #7D7D7D;
    font-style: italic;
    max-width: 800px;
    margin: 0 auto 64px;
}

.therapeutic-content {
    color: #7D7D7D;
}

.therapeutic-content p {
    margin-bottom: 24px;
}

.therapeutic-quote {
    border-left: 4px solid #88b048;
    padding: 16px 24px;
    background: #f9f9f9;
    margin: 24px 0;
    font-style: italic;
    color: #313131;
}

/* Therapy Types Section */
.therapy-types-section {
    padding: 80px 0;
    background: #F7F7F7;
}

.section-header {
    text-align: center;
    max-width: 800px;
    margin: 0 auto 64px;
}

.therapy-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 32px;
    margin-top: 40px;
}

.therapy-card {
    background: white;
    padding: 32px;
    border-radius: 16px;
    border: 1px solid #f0f0f0;
    transition: all 0.3s;
}

.therapy-card:hover {
    border-color: #c1df9b;
    box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04);
    transform: translateY(-4px);
}

.therapy-icon {
    width: 56px;
    height: 56px;
    background: #f8f8f8;
    color: #88b048;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    margin-bottom: 24px;
    transition: all 0.3s;
}

.therapy-card:hover .therapy-icon {
    background: #88b048;
    color: white;
}

.therapy-title {
    font-size: 20px;
    font-weight: bold;
    color: #313131;
    margin-bottom: 12px;
}

.therapy-desc {
    color: #7D7D7D;
    font-size: 14px;
    line-height: 1.6;
}

/* History Section */
.history-section {
    padding: 96px 0;
    background: #f5f5f5;
    position: relative;
    overflow: hidden;
}

.history-bg-blur {
    position: absolute;
    top: 0;
    right: 0;
    width: 256px;
    height: 256px;
    background: #f0f7e6;
    border-radius: 50%;
    transform: translate(128px, -128px);
    filter: blur(48px);
    opacity: 0.5;
}

.history-wrapper {
    max-width: 900px;
    margin: 0 auto;
    position: relative;
    z-index: 10;
}

.history-quote-card {
    background: white;
    padding: 32px;
    border-radius: 24px;
    border-top: 4px solid #88b048;
    margin-bottom: 48px;
}

.history-quote {
    font-size: 20px;
    font-weight: 500;
    color: #313131;
    margin-bottom: 24px;
    font-style: italic;
}

.history-quote-desc {
    color: #7D7D7D;
}

.history-intro {
    color: #7D7D7D;
    margin-bottom: 48px;
}

.dropcap {
    font-size: 60px;
    font-weight: bold;
    color: #88b048;
    float: left;
    line-height: 1;
    margin-right: 12px;
}

.font-bold {
    font-weight: 600;
    color: #313131;
}

.history-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
    margin: 40px 0;
}

.history-card {
    background: white;
    padding: 8px;
    border-radius: 16px;
    box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    transition: transform 0.5s;
}

.history-card:hover {
    transform: scale(1.02);
}

.history-image {
    aspect-ratio: 3/4;
    background: #e0e0e0;
    border-radius: 12px;
    overflow: hidden;
    filter: grayscale(100%);
    transition: filter 0.7s;
}

.history-card:hover .history-image {
    filter: grayscale(0%);
}

.history-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.history-card-footer {
    padding: 16px 8px;
    text-align: center;
}

.history-card-footer h5 {
    font-weight: bold;
    color: #313131;
    margin-bottom: 4px;
}

.history-card-footer p {
    font-size: 12px;
    color: #88b048;
    text-transform: uppercase;
}

.timeline {
    position: relative;
    border-left: 2px solid #e0e0e0;
    padding-left: 32px;
    margin-left: 16px;
    margin-top: 64px;
}

.timeline-item {
    position: relative;
    margin-bottom: 32px;
}

.timeline-dot {
    position: absolute;
    left: -42px;
    top: 4px;
    width: 16px;
    height: 16px;
    background: #88b048;
    border-radius: 50%;
    border: 4px solid white;
}

.timeline-title {
    font-size: 20px;
    font-weight: bold;
    color: #313131;
    margin-bottom: 8px;
}

.timeline-desc {
    color: #7D7D7D;
}

/* WHO Section */
.who-section {
    padding: 64px 0;
    background: #2a3a16;
    color: white;
}

.who-card {
    background: rgba(255,255,255,0.1);
    padding: 40px;
    border-radius: 24px;
    backdrop-filter: blur(5px);
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    gap: 32px;
}

.who-title {
    font-size: 24px;
    font-weight: bold;
    margin-bottom: 16px;
}

.who-subtitle {
    margin-bottom: 24px;
    color: #f0f7e6;
}

.who-list {
    list-style: none;
    padding: 0;
}

.who-list li {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
}

.who-icon {
    color: #c1df9b;
    font-size: 20px;
    width: 24px;
}

.who-button-wrapper {
    flex-shrink: 0;
}

.who-button {
    display: inline-block;
    background: white;
    color: #2a3a16;
    padding: 16px 32px;
    border-radius: 999px;
    font-weight: bold;
    text-decoration: none;
    transition: all 0.3s;
}

.who-button:hover {
    background: #f0f7e6;
}

.who-button i {
    margin-left: 8px;
}

/* Latest News Section */
.latest-news-section {
    padding: 50px 0;
}

.news-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.readMoreBtn {
    border-bottom: 1px solid #313131;
    padding-bottom: 2px;
    text-decoration: none;
    color: #313131;
}

.readMoreBtn i {
    margin-left: 5px;
}

/* Responsive */
@media (max-width: 768px) {
    .carousel-container {
        height: 400px;
    }
    
    .intro-wrapper {
        flex-direction: column;
    }
    
    .intro-right {
        border-left: none;
        padding-left: 0;
    }
    
    .intro-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }
    
    .therapy-grid {
        grid-template-columns: 1fr;
    }
    
    .history-grid {
        grid-template-columns: 1fr;
    }
    
    .who-card {
        flex-direction: column;
    }
    
    .quote-container {
        width: 100%;
        padding: 32px;
    }
    
    .news-header {
        flex-direction: column;
        gap: 20px;
        align-items: flex-start;
    }
}

/* Utility Classes */
.italic {
    font-style: italic;
}

.readMore {
    position: relative;
    display: inline-block;
    margin-top: 20px;
    font-size: 16px;
    font-weight: 700;
    color: #88b048;
    text-decoration: none;
}

.readMore:before {
    content: "";
    position: absolute;
    top: -5px;
    left: 0;
    width: 40px;
    height: 2px;
    background-color: #88b048;
}

.readMore i {
    position: relative;
    top: 2px;
    right: -2px;
    transition: 0.2s ease-in;
}

.readMore:hover i {
    right: -5px;
}
</style>