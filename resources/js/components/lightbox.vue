<script setup>
    import { ref } from 'vue';
    import {
        Dialog,
        DialogContent,
        DialogDescription,
        DialogTitle
    } from '@/components/ui/dialog';
    import Button from './button.vue';
    import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';

    const props = defineProps({
        images: {
            type: Array,
            required: true
        }
    });

    const visible = ref(false);
    const index = ref(0);

    const show = (i) => {
        index.value = i;
        visible.value = true;
    };
    const hide = () => {
        visible.value = false;
        index.value = 0;
    };
</script>

<template>
    <Dialog :open="visible">
        <div class="gallery">
            <template v-if="images.length > 0">
                <div
                    v-for="(img, i) in images"
                    class="gallery-item" 
                    @click.prevent="show(i)"
                >
                    <img :src="img.src" />
                </div>
            </template>
        </div>
        <DialogContent @click:overlay="hide">
            <div class="dialog-wrapper">
                <Carousel
                    :opts="{ loop: true, startIndex: index }"
                    orientation="horizontal"
                    class="size-full"
                    v-slot="{ selectedScrollSnap }"
                >
                    <div class="dialog-header">
                        <div>
                            <DialogTitle class="dialog-title" as="span">
                                {{ images[selectedScrollSnap].title }}
                            </DialogTitle>
                            <DialogDescription as="span"></DialogDescription>
                        </div>
                        <div class="dialog-nav">
                            <CarouselPrevious class="dialog-nav-btn">
                                <i class="ri-arrow-left-s-line"></i>
                            </CarouselPrevious>
                            <CarouselNext class="dialog-nav-btn">
                                <i class="ri-arrow-right-s-line"></i>
                            </CarouselNext>
                            <Button class="dialog-nav-btn" @click="hide" variant="ghost" size="icon" rounded>
                                <i class="ri-close-line"></i>
                            </Button>
                        </div>
                    </div>
                    <CarouselContent>
                        <CarouselItem v-for="img in images">
                            <img :src="img.src" />
                        </CarouselItem>
                    </CarouselContent>
                </Carousel>
            </div>
        </DialogContent>
    </Dialog>
</template>

<style>
@import url('/resources/css/dialog.css');
</style>