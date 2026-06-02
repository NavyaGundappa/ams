<script setup>
    import { Link } from '@inertiajs/vue3';
    import { computed, ref, watch } from 'vue';
    import { useBreakpoints, breakpointsTailwind } from '@vueuse/core';

    import { Sheet, SheetContent, SheetOverlay, SheetTrigger } from '@/components/ui/sheet';
    import NavItem from '@/components/nav-item.vue';
    import Dropdown from '@/components/dropdown.vue';
    import DropdownItem from '@/components/dropdown-item.vue';

    const isOpen = ref(false);

    const bp = useBreakpoints(breakpointsTailwind);
    const isDesktop = computed(() => bp.greater("lg").value);

    watch([isDesktop, isOpen], ([desktop, open]) => {
        if (desktop && open) {
            isOpen.value = false;
        }
    });
</script>

<template>
    <Sheet :open="isOpen" @update:open="(value) => isOpen = value">
        <SheetTrigger as-child>
            <button type="button" class="nav-trigger">
                <i class="ri-menu-line" />
            </button>
        </SheetTrigger>
        <SheetContent class="nav-mobile" side="left">
            <template #overlay>
                <SheetOverlay class="nav-overlay" />
            </template>
            <div class="flex h-16 items-center justify-center">
                <Link :href="route('home')">
                    <img class="h-12" src="/assets/images/stock/logo.png" alt="Logo" />
                </Link>
            </div>
            <div class="py-4">
                <NavItem href="home">Home</NavItem>
                <NavItem href="about">About Us</NavItem>
                
                <NavItem href="education">Education</NavItem>
                <NavItem href="find-doctor">Find a doctor</NavItem>
                <NavItem href="membership">Membership</NavItem>

                <Dropdown group="event">
                    <template #title>Events</template>
                    <DropdownItem href="event.ipmt-2024">
                        International Postgraduate Medical Training 2024
                    </DropdownItem>
                    <DropdownItem href="event.orcap">
                        Online Regional Conference of Asia Pacific
                    </DropdownItem>
                    <DropdownItem href="event.ams-ar">
                        AMS Annual Retreat
                    </DropdownItem>
                    <DropdownItem href="event.hcn">
                        Home Care Nursing
                    </DropdownItem>
                    <DropdownItem href="event.tpam">
                        Training of Physicians in Anthroposophic Medicine
                    </DropdownItem>
                    <DropdownItem href="event.rcam">
                        Regional Conference of Anthroposophic Medicine
                    </DropdownItem>
                    <DropdownItem href="event.oha-pac">
                        One Health Asia - Pacific Anthroposophic Conference
                    </DropdownItem>
                </Dropdown>
                <Dropdown group="faculty">
                    <template #title>Faculty</template>
                    <DropdownItem href="faculty.ipmt">IPMT</DropdownItem>
                    <DropdownItem href="faculty.mentors">Mentors</DropdownItem>
                </Dropdown>
                
                <NavItem href="gallery">Gallery</NavItem>
                <NavItem href="contact">Contact Us</NavItem>
            </div>
        </SheetContent>
    </Sheet>
</template>