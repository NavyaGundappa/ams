<script setup>
    import { Link } from '@inertiajs/vue3';
    import MobileMenu from './mobile-menu.vue';
    import NavItem from '@/components/nav-item.vue';
    import Dropdown from '@/components/dropdown.vue';
    import DropdownItem from '@/components/dropdown-item.vue';
    import Button from '@/components/button.vue';
</script>

<template>
    <nav class="navigation">
        <div class="container nav-wrap">
            <div class="nav-head">
                <Link :href="route('home')">
                    <img class="nav-logo" src="/assets/images/stock/logo.png" alt="Logo" />
                </Link>
                <MobileMenu />
            </div>
            <div class="nav-main">
                <!-- IMPORTANT: Use :href="route('name')" NOT href="name" -->
                <NavItem href="home">Home</NavItem>
                <NavItem href="about">About Us</NavItem>
                <NavItem href="gallery">Gallery</NavItem>
                <NavItem href="contact">Contact Us</NavItem>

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
                
                <Button class="lg:ml-5" size="xl" asChild>
                    <Link :href="route('membership')">Membership</Link>
                </Button>
            </div>
        </div>
    </nav>
</template>

<style>
@import url('../../css//navigation.css');
</style>