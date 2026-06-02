<script setup>
    import { Head } from '@inertiajs/vue3';
    import AppLayout from '@/layouts/app-layout.vue';
    import PageLayout from '@/layouts/page-layout.vue';
import Article from '@/partials/article.vue';
</script>

<template>
    <Head title="Useful Links" />
    <AppLayout>
        <PageLayout
            title="Useful Links"
            :items="[
                { name: 'Useful Links', route: 'links' }
            ]"
        >
            <Article>
                <div class="mb-8">
                    <div class="card flex flex-col lg:flex-row gap-4">
                        <div class="w-full">
                            <div class="mb-4">
                                <h5 class="mb-1">Information</h5>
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
                                    <a href="http://www.ifaemm.de/F5_publi.htm" target="_blank">
                                        IFAEMM
                                    </a>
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
                            <div>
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
                        </div>
                        <div class="w-full">
                            <div class="mb-4">
                                <h5 class="mb-1">
                                    International Coordination Anthroposophic Medicine (IKAM)
                                </h5>
                                <div class="highlight link-list">
                                    <a href="https://medsektion-goetheanum.org/en/medical-section/international-coordination-of-anthroposophic-medicine/ikam" target="_blank">IKAM</a>
                                    <a href="http://www.ivaa.info/home" target="_blank">IVAA</a>
                                </div>
                            </div>
                            <div class="mb-4">
                                <h5 class="mb-1">International Young Medics Forum</h5>
                                <div class="highlight link-list">
                                    <a href="http://www.jungmedizinerforum.org/index.php?id=51&L=2" target="_blank">International Young Medics Forum</a>
                                </div>
                            </div>
                            <div class="mb-4">
                                <h5 class="mb-1">Manufacturers</h5>
                                <div class="highlight link-list">
                                    <a href="http://www.weleda.com" target="_blank">Weleda</a>
                                    <a href="http://www.helixor.com" target="_blank">Helixor</a>
                                    <a href="http://www.iscador.com/en/" target="_blank">Iscador</a>
                                    <a href="http://www.wala.de/english" target="_blank">Wala</a>
                                    <a href="http://www.abnoba.de/en/" target="_blank">Abnoba</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 class="mb-2">
                        Hospitals and Clinics Offering <span class="highlight">Anthroposophic Medicine in Europe</span>
                    </h3>
                    <div class="mb-4">
                        <h5 class="mb-2">Germany</h5>
                        <div class="pl-4">
                            <h6 class="mb-1">Regular Hospitals for Acute Cases</h6>
                            <div class="pl-4">
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Filderklinik - Anthroposophic Medicine: Acute & Holistic Medicine</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Also: paediatrics and child psychiatry, neonatology, psychosomatics and psychotherapy<br />
                                        Im Haberschlai 7, 70794 Filderstadt, Germany<br />
                                        Tel.: +49 71177030
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Havelhöhe Community Hospital - Clinic for Anthroposophic Medicine</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Also: diabetology, gastroenterology, cardio-pulmonology, psychotherapeutic medicine, surgery, gynaecology, obstetrics<br />
                                        Kladower Damm 221, 14089 Berlin, Germany<br />
                                        Tel.: +49 30365010
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Gemeinschaftskrankenhaus Herdecke - Anthroposophic Medicine</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Also: paediatrics, psychiatrics for children, youth and adults, psychosomatics, early rehabilitation, neurology, neurosurgery, paraplegic centre<br />
                                        Gerhard-Kienle-Weg 4, 58313 Herdecke, Germany<br />
                                        Tel.: +49 2330620
                                    </p>
                                </div>
                            </div>
                            <h6 class="mb-1">Clinics and Wards for Internal Medicine</h6>
                            <div class="pl-4">
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Klinik Öschelbronn</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Hospital for internal medicine, Oncology, day clinic, palliative care<br />
                                        Am Eichhof 30, 75223 Niefern-Öschelbronn, Germany<br />
                                        Tel.: +49 7233680
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Paracelsus-Zentrum - für Anthroposophische Medizin</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Oncology, cardiology, gastroenterology<br />
                                        Burghaldenweg 60, 75378 Bad Liebenzell-Unterlengenhardt, Germany<br />
                                        Tel.: +49 70529250
                                    </p>
                                </div>
                            </div>
                            <h6 class="mb-1">Clinics Specialising in Psychiatry, Neurology, Psychosomatics and Psychotherapeutic Medicine</h6>
                            <div class="pl-4">
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany<br />
                                        Tel: +49 76613920
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Krankenhaus Lahnhöhe</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Superregional centre for psychosomatic medicine and holistic health, gastroenterology, psychiatry, psychotherapy, psychosomatics, neurology, psychotraumatology, homeopathy/natural medicine<br />
                                        Am Kurpark 1, 56112 Lahnstein, Germany<br />
                                        Tel.: +49 26219150
                                    </p>
                                </div>
                            </div>
                            <h6 class="mb-1">Rehabilitation Clinics</h6>
                            <div class="pl-4">
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany<br />
                                        Tel: +49 76613920
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Alexander von Humboldt Klinik - Geriatric Rehabilitation Centre in Bad Steben</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Dr. Gebhardt-Steuer-Str. 24, 95138 Bad Steben, Germany<br />
                                        Tel.: +49 9288920400
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">Haus am Stalten - Sanatorium for General & Anthroposophic Medicine</p>
                                    <p class="text-arsenic-600 text-sm">
                                        Staltenweg 25, 79585 Steinen-Endenburg, Germany<br />
                                        Tel.: +49 762991090
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Reha-Klinik Schloss Hamborn
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Tumour after-treatment, mother-child ward, treatment of the musculoskeletal system, somatoform disorders<br />
                                        33178 Borchen, Germany<br />
                                        Tel.: +49 525138860
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Alpenhof - Mutter-und-Kind-Kurheim - Mother & Child Rehabilitation
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Breitensteinweg 6, 87549 Kranzegg, Germany<br />
                                        Tel: +49 83279230
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-4">
                        <h5 class="mb-2">Switzerland</h5>
                        <div class="pl-4">
                            <h6 class="mb-1">Hospitals and Clinics</h6>
                            <div class="pl-4">
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Klinik Arlesheim
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Internal medicine: oncology (also a day clinic), cardiology, pneumology, psychosomatics, psychiatry. Also day clinics for family medicine, paediatrics and gynaecology<br />
                                        Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland<br />
                                        Tel: +41 617057111
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Ita Wegman Geburtshaus
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland<br />
                                        Tel. +41 617057246<br />
                                        E-Mail: <a href="mailto:info@geburtshaus-iwk.ch">info@geburtshaus-iwk.ch</a>
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Paracelsus-Spital Richterswil
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Internal medicine: oncology, gastroenterology, pneumology, surgery, gynaecology, obstetrics, urology<br />
                                        Bergstr. 16, CH - 8805 Richterswil, Switzerland<br />
                                        Tel.: +41 447872121
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Casa di Cura Andrea Cristoforo
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Via Collinetta 25, CH - 6612 Ascona, Switzerland<br />
                                        Tel.: +41 917869600
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Regionalspital Emmental AG - Abteilung Komplementärmedizin
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Dorfbergstr. 10, CH - 3550 Langnau i.E., Switzerland<br />
                                        Tel.: +41 344213131
                                    </p>
                                </div>
                                <div class="clinic-item">
                                    <p class="highlight font-semibold">
                                        Ospidal Engiadina Bassa - Abteilung Komplementärmedizin
                                    </p>
                                    <p class="text-arsenic-600 text-sm">
                                        Via Ospidal 280, CH - 7550 Scuol, Switzerland<br />
                                        Tel.: +41 818611000
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mb-4">
                        <h5 class="mb-2">Italy</h5>
                        <div class="pl-4">
                            <div class="clinic-item">
                                <p class="highlight font-semibold">Casa Raphael, Roncegno - Natural Cures (General Medicine)</p>
                                <p class="text-arsenic-600 text-sm">
                                    Piazza de Giovanni 4, I - 38050 Roncegno (Trento), Italy<br />
                                    Tel.: +39 0461 772000
                                </p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h5 class="mb-2">Sweden</h5>
                        <div class="pl-4">
                            <div class="clinic-item">
                                <p class="highlight font-semibold">Vidarkliniken</p>
                                <p class="text-arsenic-600 text-sm">
                                    Internal medicine: oncology, psychosomatics, rehabilitation, palliative care<br />
                                    Ytterjärna, S - 15391 Järna, Sweden<br />
                                    Tel.: +46 55150900
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Article>
        </PageLayout>
    </AppLayout>
</template>

<style lang="postcss">
    .clinic-item {
        @apply mb-2 [&>p]:mb-0
    }
</style>