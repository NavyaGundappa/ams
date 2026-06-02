<script setup>
import { Head } from '@inertiajs/vue3';
import { ref, onMounted, onUnmounted } from 'vue';
import AppLayout from '@/layouts/app-layout.vue';
import PageLayout from '@/layouts/page-layout.vue';
import Article from '@/partials/article.vue';

const images = [
    { src: "/assets/images/gallery/01.webp", title: "Image 1" },
    { src: "/assets/images/gallery/02.webp", title: "Image 2" },
    { src: "/assets/images/gallery/03.webp", title: "Image 3" },
    { src: "/assets/images/gallery/04.webp", title: "Image 4" },
    { src: "/assets/images/gallery/05.webp", title: "Image 5" },
    { src: "/assets/images/gallery/06.webp", title: "Image 6" },
    { src: "/assets/images/gallery/07.webp", title: "Image 7" },
    { src: "/assets/images/gallery/08.webp", title: "Image 8" },
    { src: "/assets/images/gallery/09.webp", title: "Image 9" },
    { src: "/assets/images/gallery/10.webp", title: "Image 10" },
    { src: "/assets/images/gallery/11.webp", title: "Image 11" },
    { src: "/assets/images/gallery/12.webp", title: "Image 12" },
    { src: "/assets/images/gallery/13.webp", title: "Image 13" },
    { src: "/assets/images/gallery/14.webp", title: "Image 14" },
    { src: "/assets/images/gallery/15.webp", title: "Image 15" },
    { src: "/assets/images/gallery/16.webp", title: "Image 16" },
    { src: "/assets/images/gallery/17.webp", title: "Image 17" },
    { src: "/assets/images/gallery/18.webp", title: "Image 18" },
    { src: "/assets/images/gallery/19.webp", title: "Image 19" },
    { src: "/assets/images/gallery/20.webp", title: "Image 20" },
    { src: "/assets/images/gallery/21.webp", title: "Image 21" },
    { src: "/assets/images/gallery/22.webp", title: "Image 22" },
    { src: "/assets/images/gallery/23.webp", title: "Image 23" },
    { src: "/assets/images/gallery/24.webp", title: "Image 24" },
    { src: "/assets/images/gallery/25.webp", title: "Image 25" },
    { src: "/assets/images/gallery/26.webp", title: "Image 26" },
    { src: "/assets/images/gallery/27.webp", title: "Image 27" },
    { src: "/assets/images/gallery/28.webp", title: "Image 28" },
    { src: "/assets/images/gallery/29.webp", title: "Image 29" },
    { src: "/assets/images/gallery/30.webp", title: "Image 30" },
    { src: "/assets/images/gallery/31.webp", title: "Image 31" },
    { src: "/assets/images/gallery/32.webp", title: "Image 32" },
    { src: "/assets/images/gallery/33.webp", title: "Image 33" },
    { src: "/assets/images/gallery/34.webp", title: "Image 34" },
    { src: "/assets/images/gallery/35.webp", title: "Image 35" },
    { src: "/assets/images/gallery/36.webp", title: "Image 36" },
    { src: "/assets/images/gallery/37.webp", title: "Image 37" },
    { src: "/assets/images/gallery/38.webp", title: "Image 38" },
    { src: "/assets/images/gallery/39.webp", title: "Image 39" },
    { src: "/assets/images/gallery/40.webp", title: "Image 40" },
    { src: "/assets/images/gallery/41.webp", title: "Image 41" },
    { src: "/assets/images/gallery/42.webp", title: "Image 42" },
    { src: "/assets/images/gallery/43.webp", title: "Image 43" },
];

const highlightedIndex = ref(Math.floor(images.length / 2)); // Start at middle
const scrollContainer = ref(null);
let autoplayInterval = null;
let isUserInteracting = false;
let interactionTimeout = null;

// Auto-slide to next image
const nextImage = () => {
    if (highlightedIndex.value < images.length - 1) {
        scrollToImage(highlightedIndex.value + 1);
    } else {
        // Loop back to first image
        scrollToImage(0);
    }
};

// Scroll to specific image
const scrollToImage = (index, smooth = true) => {
    const container = scrollContainer.value;
    if (!container) return;
    
    const items = container.querySelectorAll('.gallery-item');
    if (items[index]) {
        const containerRect = container.getBoundingClientRect();
        const scrollOffset = items[index].offsetLeft - (containerRect.width / 2) + (items[index].offsetWidth / 2);
        
        container.scrollTo({
            left: scrollOffset,
            behavior: smooth ? 'smooth' : 'auto'
        });
        
        highlightedIndex.value = index;
    }
};

// Update highlighted image based on scroll position
const updateHighlightOnScroll = () => {
    const container = scrollContainer.value;
    if (!container) return;
    
    const containerRect = container.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;
    
    const items = container.querySelectorAll('.gallery-item');
    let closestIndex = 0;
    let minDistance = Infinity;
    
    items.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const distance = Math.abs(containerCenter - itemCenter);
        
        if (distance < minDistance) {
            minDistance = distance;
            closestIndex = index;
        }
    });
    
    if (closestIndex !== highlightedIndex.value) {
        highlightedIndex.value = closestIndex;
    }
};

// Start autoplay
const startAutoplay = () => {
    if (autoplayInterval) clearInterval(autoplayInterval);
    autoplayInterval = setInterval(() => {
        if (!isUserInteracting) {
            nextImage();
        }
    }, 3000);
};

// Stop autoplay
const stopAutoplay = () => {
    if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
    }
};

// Handle user interaction
const handleUserInteraction = () => {
    isUserInteracting = true;
    
    // Clear previous timeout
    if (interactionTimeout) clearTimeout(interactionTimeout);
    
    // Resume autoplay after 5 seconds of inactivity
    interactionTimeout = setTimeout(() => {
        isUserInteracting = false;
    }, 5000);
};

// Handle scroll event with user interaction tracking
const onScroll = () => {
    updateHighlightOnScroll();
    handleUserInteraction();
};

// Handle click on gallery item
const onImageClick = (index) => {
    scrollToImage(index);
    handleUserInteraction();
};

// Mouse enter - pause autoplay
const onMouseEnter = () => {
    isUserInteracting = true;
    if (interactionTimeout) clearTimeout(interactionTimeout);
};

// Mouse leave - resume autoplay after delay
const onMouseLeave = () => {
    interactionTimeout = setTimeout(() => {
        isUserInteracting = false;
    }, 2000);
};

// Touch events for mobile
const onTouchStart = () => {
    handleUserInteraction();
};

onMounted(() => {
    if (scrollContainer.value) {
        // Add event listeners
        scrollContainer.value.addEventListener('scroll', onScroll);
        scrollContainer.value.addEventListener('mouseenter', onMouseEnter);
        scrollContainer.value.addEventListener('mouseleave', onMouseLeave);
        scrollContainer.value.addEventListener('touchstart', onTouchStart);
        
        // Initial scroll to center the highlighted image
        setTimeout(() => {
            scrollToImage(highlightedIndex.value, false);
        }, 100);
        
        // Start autoplay
        startAutoplay();
    }
});

onUnmounted(() => {
    if (scrollContainer.value) {
        scrollContainer.value.removeEventListener('scroll', onScroll);
        scrollContainer.value.removeEventListener('mouseenter', onMouseEnter);
        scrollContainer.value.removeEventListener('mouseleave', onMouseLeave);
        scrollContainer.value.removeEventListener('touchstart', onTouchStart);
    }
    stopAutoplay();
    if (interactionTimeout) clearTimeout(interactionTimeout);
});
</script>

<template>
    <Head title="Gallery" />
    <AppLayout>
        <PageLayout
            title="Gallery"
            :items="[
                { name: 'Gallery', route: 'gallery' }
            ]"
        >
            <Article>
                <!-- Scrolling Gallery with Autoplay -->
                <div class="scrolling-gallery-wrapper">
                    <div class="gallery-header">
                        <h2>Image Gallery</h2>
                    </div>
                    
                    <div 
                        ref="scrollContainer"
                        class="scroll-container"
                    >
                        <div class="gallery-track">
                            <div 
                                v-for="(image, index) in images" 
                                :key="index"
                                class="gallery-item"
                                :class="{ 'highlighted': index === highlightedIndex }"
                                @click="onImageClick(index)"
                            >
                                <div class="image-frame">
                                    <img :src="image.src" :alt="image.title" loading="lazy" />
                                    <div class="image-overlay">
                                        <span class="image-title">{{ image.title }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="gallery-indicator">
                        <div class="active-indicator">
                            <div class="active-badge">{{ highlightedIndex + 1 }} / {{ images.length }}</div>
                         </div>

                    </div>
                </div>
            </Article>
        </PageLayout>
    </AppLayout>
</template>

<style scoped>
.scrolling-gallery-wrapper {
    width: 100%;
    padding: 2rem 0;
    background: #ffffff;
}

.gallery-header {
    text-align: center;
    margin-bottom: 3rem;
}

.scroll-container {
    width: 100%;
    overflow-x: auto;
    white-space: nowrap;
    scroll-behavior: smooth;
    cursor: grab;
    padding: 4rem 0; /* Add space for the scaling effect */
    scrollbar-width: none; /* Hide default scrollbar */
    -ms-overflow-style: none;
    /* Add depth */
    perspective: 1000px;
}

.scroll-container::-webkit-scrollbar {
    display: none;
}

.gallery-track {
    display: inline-flex;
    gap: 2.5rem;
    padding: 0 50vw; /* Centers first and last items */
    align-items: center;
}

.gallery-item {
    width: 350px;
    flex-shrink: 0;
    transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
    transform: scale(0.7) rotateY(20deg);
    opacity: 0.4;
    filter: blur(4px) grayscale(50%);
}

.gallery-item.highlighted {
    transform: scale(1.1) rotateY(0deg);
    opacity: 1;
    filter: blur(0px) grayscale(0%);
    z-index: 10;
}

.image-frame {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.2);
    background: #fff;
    transition: all 0.4s ease;
}

.highlighted .image-frame {
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.4);
    border: 4px solid #fff;
    outline: 2px solid #3b82f6;
}

.image-frame img {
    width: 100%;
    aspect-ratio: 16/9; /* Changed to widescreen for a more cinematic feel */
    object-fit: cover;
    display: block;
}

/* Indicators */
.gallery-indicator {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 1.5rem;
    margin-top: 1rem;
}

.active-badge {
    background: #1f2937;
    color: #fff;
    padding: 0.5rem 1.5rem;
    border-radius: 50px;
    font-weight: 700;
    letter-spacing: 0.05em;
}

.active-title {
    font-size: 1.125rem;
    font-weight: 600;
    margin-top: 0.5rem;
}
</style>