<script setup>
    import { Head, Link } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
    import ArticleLayout from '@/layouts/article-layout.vue';
</script>

<template>
    <Head title="Anthroposophic Medicine" />
    <AppLayout>
        <PageLayout
            title="Anthroposophic Medicine"
            :items="[
                { name: 'Anthroposophic Medicine', route: 'medicine' }
            ]"
        >
            <ArticleLayout>
                <template #article>
                    <div class="mb-8">
                        <h4>What is <span class="highlight">Anthroposophic Medicine</span>?</h4>
                        <p>
                            Anthroposophic medicine is an extension of orthodox medical practice and is based on a comprehensive view of the human being provided by Anthroposophical spiritual science, pioneered by Rudolf Steiner (PhD) (1861 - 1925) worked in close co-operation with Dutch physician, Dr. Ita Wegman (1876 - 1943) to co-author the book 'Fundamentals of Therapy'.
                        </p>
                    </div>
                    <div class="mb-8">
                        <h4>
                            <span class="highlight">Perspective</span> on Health and Illness
                        </h4>
                        <ul>
                            <li>
                                Each human being is a unique individual and needs to be treated accordingly.
                            </li>
                            <li>
                                Scientific, artistic and spiritual insights need to be applied together in restoring health.
                            </li>
                            <li>
                                Life has meaning and purpose. The loss of this sense is often reflected in a deterioration of health.
                            </li>
                            <li>
                                Illness may provide opportunities for positive change and new balance in our lives.
                            </li>
                            <li>
                                It allows the person with illness to take charge and to participate in his recovery.
                            </li>
                        </ul>
                        <p>
                            <span class="highlight font-semibold">Health</span> is a harmonious interactions of the functions of the organism in the services of the soul and spiritual development of the human being.
                        </p>
                        <p>
                            <span class="highlight font-semibold">Illness</span> occurs when the integrative ability of the organism no longer works properly and certain functions, processes, organ systems drop out of their previously harmoniously coordinated context. Accordingly, recovery and healing are processes of re-integration using medicinal, nursing, artistic, and psychotherapeutic means as well as changes in lifestyle.
                        </p>
                    </div>
                    <div>
                        <h4>
                            How is it <span class="highlight">Different</span> from Other Healing Modalities?
                        </h4>
                        <ul>
                            <li>
                                Anthroposophic Medicine is an integrative system that extends our understanding of conventional medicine. It recognises that man is a spiritual entity and has an individual biography and destiny.
                            </li>
                            <li>
                                The life span or the biography of the person is divided into seven year epochs. These have a bearing of the genesis of health or illness, depending on how a person meets the challenges that occur.
                                <ul>
                                    <li>
                                        The constitutional types in school children, and how the School Doctor can advise the teachers.
                                    </li>
                                    <li>
                                        A new understanding of the physiological changes in children -- 9-year change and the 12-year change -- how the School doctor can advise.
                                    </li>
                                    <li>A new understanding of sleepand its significance.</li>
                                    <li>
                                        The premise that psychological illness have a physical basis.
                                    </li>
                                    <li>
                                        The artistic therapies, like painting, clay workthat could be woven along with the remedies.
                                    </li>
                                    <li>
                                        The external treatments in the form of foot baths, compresses and massages.
                                    </li>
                                    <li>
                                        Curative eurythmy - a form of movement therapy which brings in archetypal movements that have formed the human body to heal it illness.
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </template>
                <template #aside>
                    <div class="card">
                        <h5 class="mb-1">Useful Sites</h5>
                        <div class="highlight link-list">
                            <a href="https://www.medsektion-goetheanum.org/en/" target="_blank">
                                Anthroposophic Medicine
                            </a>
                            <a href="http://www.anthromed.org" target="_blank">
                                AnthroMed Library
                            </a>
                            <a href="http://www.merkurstab.de/index.php5?page=121&lang=0" target="_blank">
                                Der Merkurstab (DE)
                            </a>
                            <a href="http://www.anthromedics.org/?_locale=en" target="_blank">
                                Anthromedics
                            </a>
                            <a href="https://louisbolk.nl/en/publications" target="_blank">
                                Louis Bolk Instituut - Publications (NL)
                            </a>
                            <a href="http://www.ifaemm.de/F5_publi.htm" target="_blank"></a>
                            <a href="http://cambase.dmz.uni-wh.de/CiXbase/camdb/index_en.html" target="_blank">
                                CAMbase (DE)
                            </a>
                            <a href="http://www.mistel-therapie.de/index.php5?page=91&lang=1" target="_blank">
                                Mistel Therapy (DE)
                            </a>
                            <a href="https://www.vademecum.org/?_locale=en" target="_blank">
                                Vademecum
                            </a>
                        </div>
                    </div>
                    <div class="card">
                        <h5 class="mb-1">Videos</h5>
                        <div class="highlight link-list">
                            <a href="https://www.medsektion-goetheanum.org/dvd/" target="_blank">
                                Medsektion Goetheanum
                            </a>
                            <a href="http://www.vfk.ch/informationen/filme/iscador_en/" target="_blank">
                                Verein für Krebsforschung - Iscador
                            </a>
                            <a href="http://www.vfk.ch/informationen/filme/lukasklinik_en/" target="_blank">
                                Verein für Krebsforschung - Lukas Klinik
                            </a>
                        </div>
                    </div>
                </template>
            </ArticleLayout>
        </PageLayout>
    </AppLayout>
</template>