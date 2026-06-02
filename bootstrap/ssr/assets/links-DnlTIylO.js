import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-CdDmsPBJ.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "links",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Useful Links" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Useful Links",
              items: [
                { name: "Useful Links", route: "links" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="mb-8"${_scopeId3}><div class="card flex flex-col lg:flex-row gap-4"${_scopeId3}><div class="w-full"${_scopeId3}><div class="mb-4"${_scopeId3}><h5 class="mb-1"${_scopeId3}>Information</h5><div class="highlight link-list"${_scopeId3}><a href="https://www.medsektion-goetheanum.org/en/" target="_blank"${_scopeId3}> Anthroposophic Medicine </a><a href="http://www.anthromed.org" target="_blank"${_scopeId3}> AnthroMed Library </a><a href="http://www.merkurstab.de/index.php5?page=121&amp;lang=0" target="_blank"${_scopeId3}> Der Merkurstab (DE) </a><a href="http://www.anthromedics.org/?_locale=en" target="_blank"${_scopeId3}> Anthromedics </a><a href="https://louisbolk.nl/en/publications" target="_blank"${_scopeId3}> Louis Bolk Instituut - Publications (NL) </a><a href="http://www.ifaemm.de/F5_publi.htm" target="_blank"${_scopeId3}> IFAEMM </a><a href="http://cambase.dmz.uni-wh.de/CiXbase/camdb/index_en.html" target="_blank"${_scopeId3}> CAMbase (DE) </a><a href="http://www.mistel-therapie.de/index.php5?page=91&amp;lang=1" target="_blank"${_scopeId3}> Mistel Therapy (DE) </a><a href="https://www.vademecum.org/?_locale=en" target="_blank"${_scopeId3}> Vademecum </a></div></div><div${_scopeId3}><h5 class="mb-1"${_scopeId3}>Videos</h5><div class="highlight link-list"${_scopeId3}><a href="https://www.medsektion-goetheanum.org/dvd/" target="_blank"${_scopeId3}> Medsektion Goetheanum </a><a href="http://www.vfk.ch/informationen/filme/iscador_en/" target="_blank"${_scopeId3}> Verein für Krebsforschung - Iscador </a><a href="http://www.vfk.ch/informationen/filme/lukasklinik_en/" target="_blank"${_scopeId3}> Verein für Krebsforschung - Lukas Klinik </a></div></div></div><div class="w-full"${_scopeId3}><div class="mb-4"${_scopeId3}><h5 class="mb-1"${_scopeId3}> International Coordination Anthroposophic Medicine (IKAM) </h5><div class="highlight link-list"${_scopeId3}><a href="https://medsektion-goetheanum.org/en/medical-section/international-coordination-of-anthroposophic-medicine/ikam" target="_blank"${_scopeId3}>IKAM</a><a href="http://www.ivaa.info/home" target="_blank"${_scopeId3}>IVAA</a></div></div><div class="mb-4"${_scopeId3}><h5 class="mb-1"${_scopeId3}>International Young Medics Forum</h5><div class="highlight link-list"${_scopeId3}><a href="http://www.jungmedizinerforum.org/index.php?id=51&amp;L=2" target="_blank"${_scopeId3}>International Young Medics Forum</a></div></div><div class="mb-4"${_scopeId3}><h5 class="mb-1"${_scopeId3}>Manufacturers</h5><div class="highlight link-list"${_scopeId3}><a href="http://www.weleda.com" target="_blank"${_scopeId3}>Weleda</a><a href="http://www.helixor.com" target="_blank"${_scopeId3}>Helixor</a><a href="http://www.iscador.com/en/" target="_blank"${_scopeId3}>Iscador</a><a href="http://www.wala.de/english" target="_blank"${_scopeId3}>Wala</a><a href="http://www.abnoba.de/en/" target="_blank"${_scopeId3}>Abnoba</a></div></div></div></div></div><div${_scopeId3}><h3 class="mb-2"${_scopeId3}> Hospitals and Clinics Offering <span class="highlight"${_scopeId3}>Anthroposophic Medicine in Europe</span></h3><div class="mb-4"${_scopeId3}><h5 class="mb-2"${_scopeId3}>Germany</h5><div class="pl-4"${_scopeId3}><h6 class="mb-1"${_scopeId3}>Regular Hospitals for Acute Cases</h6><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Filderklinik - Anthroposophic Medicine: Acute &amp; Holistic Medicine</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Also: paediatrics and child psychiatry, neonatology, psychosomatics and psychotherapy<br${_scopeId3}> Im Haberschlai 7, 70794 Filderstadt, Germany<br${_scopeId3}> Tel.: +49 71177030 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Havelhöhe Community Hospital - Clinic for Anthroposophic Medicine</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Also: diabetology, gastroenterology, cardio-pulmonology, psychotherapeutic medicine, surgery, gynaecology, obstetrics<br${_scopeId3}> Kladower Damm 221, 14089 Berlin, Germany<br${_scopeId3}> Tel.: +49 30365010 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Gemeinschaftskrankenhaus Herdecke - Anthroposophic Medicine</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Also: paediatrics, psychiatrics for children, youth and adults, psychosomatics, early rehabilitation, neurology, neurosurgery, paraplegic centre<br${_scopeId3}> Gerhard-Kienle-Weg 4, 58313 Herdecke, Germany<br${_scopeId3}> Tel.: +49 2330620 </p></div></div><h6 class="mb-1"${_scopeId3}>Clinics and Wards for Internal Medicine</h6><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Klinik Öschelbronn</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Hospital for internal medicine, Oncology, day clinic, palliative care<br${_scopeId3}> Am Eichhof 30, 75223 Niefern-Öschelbronn, Germany<br${_scopeId3}> Tel.: +49 7233680 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Paracelsus-Zentrum - für Anthroposophische Medizin</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Oncology, cardiology, gastroenterology<br${_scopeId3}> Burghaldenweg 60, 75378 Bad Liebenzell-Unterlengenhardt, Germany<br${_scopeId3}> Tel.: +49 70529250 </p></div></div><h6 class="mb-1"${_scopeId3}>Clinics Specialising in Psychiatry, Neurology, Psychosomatics and Psychotherapeutic Medicine</h6><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Friedrich-Husemann-Klinik - Clinic for Psychiatry &amp; Psychotherapy</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany<br${_scopeId3}> Tel: +49 76613920 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Krankenhaus Lahnhöhe</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Superregional centre for psychosomatic medicine and holistic health, gastroenterology, psychiatry, psychotherapy, psychosomatics, neurology, psychotraumatology, homeopathy/natural medicine<br${_scopeId3}> Am Kurpark 1, 56112 Lahnstein, Germany<br${_scopeId3}> Tel.: +49 26219150 </p></div></div><h6 class="mb-1"${_scopeId3}>Rehabilitation Clinics</h6><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Friedrich-Husemann-Klinik - Clinic for Psychiatry &amp; Psychotherapy</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany<br${_scopeId3}> Tel: +49 76613920 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Alexander von Humboldt Klinik - Geriatric Rehabilitation Centre in Bad Steben</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Dr. Gebhardt-Steuer-Str. 24, 95138 Bad Steben, Germany<br${_scopeId3}> Tel.: +49 9288920400 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Haus am Stalten - Sanatorium for General &amp; Anthroposophic Medicine</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Staltenweg 25, 79585 Steinen-Endenburg, Germany<br${_scopeId3}> Tel.: +49 762991090 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Reha-Klinik Schloss Hamborn </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Tumour after-treatment, mother-child ward, treatment of the musculoskeletal system, somatoform disorders<br${_scopeId3}> 33178 Borchen, Germany<br${_scopeId3}> Tel.: +49 525138860 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Alpenhof - Mutter-und-Kind-Kurheim - Mother &amp; Child Rehabilitation </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Breitensteinweg 6, 87549 Kranzegg, Germany<br${_scopeId3}> Tel: +49 83279230 </p></div></div></div></div><div class="mb-4"${_scopeId3}><h5 class="mb-2"${_scopeId3}>Switzerland</h5><div class="pl-4"${_scopeId3}><h6 class="mb-1"${_scopeId3}>Hospitals and Clinics</h6><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Klinik Arlesheim </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Internal medicine: oncology (also a day clinic), cardiology, pneumology, psychosomatics, psychiatry. Also day clinics for family medicine, paediatrics and gynaecology<br${_scopeId3}> Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland<br${_scopeId3}> Tel: +41 617057111 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Ita Wegman Geburtshaus </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland<br${_scopeId3}> Tel. +41 617057246<br${_scopeId3}> E-Mail: <a href="mailto:info@geburtshaus-iwk.ch"${_scopeId3}>info@geburtshaus-iwk.ch</a></p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Paracelsus-Spital Richterswil </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Internal medicine: oncology, gastroenterology, pneumology, surgery, gynaecology, obstetrics, urology<br${_scopeId3}> Bergstr. 16, CH - 8805 Richterswil, Switzerland<br${_scopeId3}> Tel.: +41 447872121 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Casa di Cura Andrea Cristoforo </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Via Collinetta 25, CH - 6612 Ascona, Switzerland<br${_scopeId3}> Tel.: +41 917869600 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Regionalspital Emmental AG - Abteilung Komplementärmedizin </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Dorfbergstr. 10, CH - 3550 Langnau i.E., Switzerland<br${_scopeId3}> Tel.: +41 344213131 </p></div><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}> Ospidal Engiadina Bassa - Abteilung Komplementärmedizin </p><p class="text-arsenic-600 text-sm"${_scopeId3}> Via Ospidal 280, CH - 7550 Scuol, Switzerland<br${_scopeId3}> Tel.: +41 818611000 </p></div></div></div></div><div class="mb-4"${_scopeId3}><h5 class="mb-2"${_scopeId3}>Italy</h5><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Casa Raphael, Roncegno - Natural Cures (General Medicine)</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Piazza de Giovanni 4, I - 38050 Roncegno (Trento), Italy<br${_scopeId3}> Tel.: +39 0461 772000 </p></div></div></div><div${_scopeId3}><h5 class="mb-2"${_scopeId3}>Sweden</h5><div class="pl-4"${_scopeId3}><div class="clinic-item"${_scopeId3}><p class="highlight font-semibold"${_scopeId3}>Vidarkliniken</p><p class="text-arsenic-600 text-sm"${_scopeId3}> Internal medicine: oncology, psychosomatics, rehabilitation, palliative care<br${_scopeId3}> Ytterjärna, S - 15391 Järna, Sweden<br${_scopeId3}> Tel.: +46 55150900 </p></div></div></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "mb-8" }, [
                            createVNode("div", { class: "card flex flex-col lg:flex-row gap-4" }, [
                              createVNode("div", { class: "w-full" }, [
                                createVNode("div", { class: "mb-4" }, [
                                  createVNode("h5", { class: "mb-1" }, "Information"),
                                  createVNode("div", { class: "highlight link-list" }, [
                                    createVNode("a", {
                                      href: "https://www.medsektion-goetheanum.org/en/",
                                      target: "_blank"
                                    }, " Anthroposophic Medicine "),
                                    createVNode("a", {
                                      href: "http://www.anthromed.org",
                                      target: "_blank"
                                    }, " AnthroMed Library "),
                                    createVNode("a", {
                                      href: "http://www.merkurstab.de/index.php5?page=121&lang=0",
                                      target: "_blank"
                                    }, " Der Merkurstab (DE) "),
                                    createVNode("a", {
                                      href: "http://www.anthromedics.org/?_locale=en",
                                      target: "_blank"
                                    }, " Anthromedics "),
                                    createVNode("a", {
                                      href: "https://louisbolk.nl/en/publications",
                                      target: "_blank"
                                    }, " Louis Bolk Instituut - Publications (NL) "),
                                    createVNode("a", {
                                      href: "http://www.ifaemm.de/F5_publi.htm",
                                      target: "_blank"
                                    }, " IFAEMM "),
                                    createVNode("a", {
                                      href: "http://cambase.dmz.uni-wh.de/CiXbase/camdb/index_en.html",
                                      target: "_blank"
                                    }, " CAMbase (DE) "),
                                    createVNode("a", {
                                      href: "http://www.mistel-therapie.de/index.php5?page=91&lang=1",
                                      target: "_blank"
                                    }, " Mistel Therapy (DE) "),
                                    createVNode("a", {
                                      href: "https://www.vademecum.org/?_locale=en",
                                      target: "_blank"
                                    }, " Vademecum ")
                                  ])
                                ]),
                                createVNode("div", null, [
                                  createVNode("h5", { class: "mb-1" }, "Videos"),
                                  createVNode("div", { class: "highlight link-list" }, [
                                    createVNode("a", {
                                      href: "https://www.medsektion-goetheanum.org/dvd/",
                                      target: "_blank"
                                    }, " Medsektion Goetheanum "),
                                    createVNode("a", {
                                      href: "http://www.vfk.ch/informationen/filme/iscador_en/",
                                      target: "_blank"
                                    }, " Verein für Krebsforschung - Iscador "),
                                    createVNode("a", {
                                      href: "http://www.vfk.ch/informationen/filme/lukasklinik_en/",
                                      target: "_blank"
                                    }, " Verein für Krebsforschung - Lukas Klinik ")
                                  ])
                                ])
                              ]),
                              createVNode("div", { class: "w-full" }, [
                                createVNode("div", { class: "mb-4" }, [
                                  createVNode("h5", { class: "mb-1" }, " International Coordination Anthroposophic Medicine (IKAM) "),
                                  createVNode("div", { class: "highlight link-list" }, [
                                    createVNode("a", {
                                      href: "https://medsektion-goetheanum.org/en/medical-section/international-coordination-of-anthroposophic-medicine/ikam",
                                      target: "_blank"
                                    }, "IKAM"),
                                    createVNode("a", {
                                      href: "http://www.ivaa.info/home",
                                      target: "_blank"
                                    }, "IVAA")
                                  ])
                                ]),
                                createVNode("div", { class: "mb-4" }, [
                                  createVNode("h5", { class: "mb-1" }, "International Young Medics Forum"),
                                  createVNode("div", { class: "highlight link-list" }, [
                                    createVNode("a", {
                                      href: "http://www.jungmedizinerforum.org/index.php?id=51&L=2",
                                      target: "_blank"
                                    }, "International Young Medics Forum")
                                  ])
                                ]),
                                createVNode("div", { class: "mb-4" }, [
                                  createVNode("h5", { class: "mb-1" }, "Manufacturers"),
                                  createVNode("div", { class: "highlight link-list" }, [
                                    createVNode("a", {
                                      href: "http://www.weleda.com",
                                      target: "_blank"
                                    }, "Weleda"),
                                    createVNode("a", {
                                      href: "http://www.helixor.com",
                                      target: "_blank"
                                    }, "Helixor"),
                                    createVNode("a", {
                                      href: "http://www.iscador.com/en/",
                                      target: "_blank"
                                    }, "Iscador"),
                                    createVNode("a", {
                                      href: "http://www.wala.de/english",
                                      target: "_blank"
                                    }, "Wala"),
                                    createVNode("a", {
                                      href: "http://www.abnoba.de/en/",
                                      target: "_blank"
                                    }, "Abnoba")
                                  ])
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("h3", { class: "mb-2" }, [
                              createTextVNode(" Hospitals and Clinics Offering "),
                              createVNode("span", { class: "highlight" }, "Anthroposophic Medicine in Europe")
                            ]),
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-2" }, "Germany"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("h6", { class: "mb-1" }, "Regular Hospitals for Acute Cases"),
                                createVNode("div", { class: "pl-4" }, [
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Filderklinik - Anthroposophic Medicine: Acute & Holistic Medicine"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Also: paediatrics and child psychiatry, neonatology, psychosomatics and psychotherapy"),
                                      createVNode("br"),
                                      createTextVNode(" Im Haberschlai 7, 70794 Filderstadt, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 71177030 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Havelhöhe Community Hospital - Clinic for Anthroposophic Medicine"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Also: diabetology, gastroenterology, cardio-pulmonology, psychotherapeutic medicine, surgery, gynaecology, obstetrics"),
                                      createVNode("br"),
                                      createTextVNode(" Kladower Damm 221, 14089 Berlin, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 30365010 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Gemeinschaftskrankenhaus Herdecke - Anthroposophic Medicine"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Also: paediatrics, psychiatrics for children, youth and adults, psychosomatics, early rehabilitation, neurology, neurosurgery, paraplegic centre"),
                                      createVNode("br"),
                                      createTextVNode(" Gerhard-Kienle-Weg 4, 58313 Herdecke, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 2330620 ")
                                    ])
                                  ])
                                ]),
                                createVNode("h6", { class: "mb-1" }, "Clinics and Wards for Internal Medicine"),
                                createVNode("div", { class: "pl-4" }, [
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Klinik Öschelbronn"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Hospital for internal medicine, Oncology, day clinic, palliative care"),
                                      createVNode("br"),
                                      createTextVNode(" Am Eichhof 30, 75223 Niefern-Öschelbronn, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 7233680 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Paracelsus-Zentrum - für Anthroposophische Medizin"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Oncology, cardiology, gastroenterology"),
                                      createVNode("br"),
                                      createTextVNode(" Burghaldenweg 60, 75378 Bad Liebenzell-Unterlengenhardt, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 70529250 ")
                                    ])
                                  ])
                                ]),
                                createVNode("h6", { class: "mb-1" }, "Clinics Specialising in Psychiatry, Neurology, Psychosomatics and Psychotherapeutic Medicine"),
                                createVNode("div", { class: "pl-4" }, [
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel: +49 76613920 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Krankenhaus Lahnhöhe"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Superregional centre for psychosomatic medicine and holistic health, gastroenterology, psychiatry, psychotherapy, psychosomatics, neurology, psychotraumatology, homeopathy/natural medicine"),
                                      createVNode("br"),
                                      createTextVNode(" Am Kurpark 1, 56112 Lahnstein, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 26219150 ")
                                    ])
                                  ])
                                ]),
                                createVNode("h6", { class: "mb-1" }, "Rehabilitation Clinics"),
                                createVNode("div", { class: "pl-4" }, [
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel: +49 76613920 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Alexander von Humboldt Klinik - Geriatric Rehabilitation Centre in Bad Steben"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Dr. Gebhardt-Steuer-Str. 24, 95138 Bad Steben, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 9288920400 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, "Haus am Stalten - Sanatorium for General & Anthroposophic Medicine"),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Staltenweg 25, 79585 Steinen-Endenburg, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 762991090 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Reha-Klinik Schloss Hamborn "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Tumour after-treatment, mother-child ward, treatment of the musculoskeletal system, somatoform disorders"),
                                      createVNode("br"),
                                      createTextVNode(" 33178 Borchen, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +49 525138860 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Alpenhof - Mutter-und-Kind-Kurheim - Mother & Child Rehabilitation "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Breitensteinweg 6, 87549 Kranzegg, Germany"),
                                      createVNode("br"),
                                      createTextVNode(" Tel: +49 83279230 ")
                                    ])
                                  ])
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-2" }, "Switzerland"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("h6", { class: "mb-1" }, "Hospitals and Clinics"),
                                createVNode("div", { class: "pl-4" }, [
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Klinik Arlesheim "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Internal medicine: oncology (also a day clinic), cardiology, pneumology, psychosomatics, psychiatry. Also day clinics for family medicine, paediatrics and gynaecology"),
                                      createVNode("br"),
                                      createTextVNode(" Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland"),
                                      createVNode("br"),
                                      createTextVNode(" Tel: +41 617057111 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Ita Wegman Geburtshaus "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland"),
                                      createVNode("br"),
                                      createTextVNode(" Tel. +41 617057246"),
                                      createVNode("br"),
                                      createTextVNode(" E-Mail: "),
                                      createVNode("a", { href: "mailto:info@geburtshaus-iwk.ch" }, "info@geburtshaus-iwk.ch")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Paracelsus-Spital Richterswil "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Internal medicine: oncology, gastroenterology, pneumology, surgery, gynaecology, obstetrics, urology"),
                                      createVNode("br"),
                                      createTextVNode(" Bergstr. 16, CH - 8805 Richterswil, Switzerland"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +41 447872121 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Casa di Cura Andrea Cristoforo "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Via Collinetta 25, CH - 6612 Ascona, Switzerland"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +41 917869600 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Regionalspital Emmental AG - Abteilung Komplementärmedizin "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Dorfbergstr. 10, CH - 3550 Langnau i.E., Switzerland"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +41 344213131 ")
                                    ])
                                  ]),
                                  createVNode("div", { class: "clinic-item" }, [
                                    createVNode("p", { class: "highlight font-semibold" }, " Ospidal Engiadina Bassa - Abteilung Komplementärmedizin "),
                                    createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                      createTextVNode(" Via Ospidal 280, CH - 7550 Scuol, Switzerland"),
                                      createVNode("br"),
                                      createTextVNode(" Tel.: +41 818611000 ")
                                    ])
                                  ])
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-2" }, "Italy"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Casa Raphael, Roncegno - Natural Cures (General Medicine)"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Piazza de Giovanni 4, I - 38050 Roncegno (Trento), Italy"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +39 0461 772000 ")
                                  ])
                                ])
                              ])
                            ]),
                            createVNode("div", null, [
                              createVNode("h5", { class: "mb-2" }, "Sweden"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Vidarkliniken"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Internal medicine: oncology, psychosomatics, rehabilitation, palliative care"),
                                    createVNode("br"),
                                    createTextVNode(" Ytterjärna, S - 15391 Järna, Sweden"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +46 55150900 ")
                                  ])
                                ])
                              ])
                            ])
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      default: withCtx(() => [
                        createVNode("div", { class: "mb-8" }, [
                          createVNode("div", { class: "card flex flex-col lg:flex-row gap-4" }, [
                            createVNode("div", { class: "w-full" }, [
                              createVNode("div", { class: "mb-4" }, [
                                createVNode("h5", { class: "mb-1" }, "Information"),
                                createVNode("div", { class: "highlight link-list" }, [
                                  createVNode("a", {
                                    href: "https://www.medsektion-goetheanum.org/en/",
                                    target: "_blank"
                                  }, " Anthroposophic Medicine "),
                                  createVNode("a", {
                                    href: "http://www.anthromed.org",
                                    target: "_blank"
                                  }, " AnthroMed Library "),
                                  createVNode("a", {
                                    href: "http://www.merkurstab.de/index.php5?page=121&lang=0",
                                    target: "_blank"
                                  }, " Der Merkurstab (DE) "),
                                  createVNode("a", {
                                    href: "http://www.anthromedics.org/?_locale=en",
                                    target: "_blank"
                                  }, " Anthromedics "),
                                  createVNode("a", {
                                    href: "https://louisbolk.nl/en/publications",
                                    target: "_blank"
                                  }, " Louis Bolk Instituut - Publications (NL) "),
                                  createVNode("a", {
                                    href: "http://www.ifaemm.de/F5_publi.htm",
                                    target: "_blank"
                                  }, " IFAEMM "),
                                  createVNode("a", {
                                    href: "http://cambase.dmz.uni-wh.de/CiXbase/camdb/index_en.html",
                                    target: "_blank"
                                  }, " CAMbase (DE) "),
                                  createVNode("a", {
                                    href: "http://www.mistel-therapie.de/index.php5?page=91&lang=1",
                                    target: "_blank"
                                  }, " Mistel Therapy (DE) "),
                                  createVNode("a", {
                                    href: "https://www.vademecum.org/?_locale=en",
                                    target: "_blank"
                                  }, " Vademecum ")
                                ])
                              ]),
                              createVNode("div", null, [
                                createVNode("h5", { class: "mb-1" }, "Videos"),
                                createVNode("div", { class: "highlight link-list" }, [
                                  createVNode("a", {
                                    href: "https://www.medsektion-goetheanum.org/dvd/",
                                    target: "_blank"
                                  }, " Medsektion Goetheanum "),
                                  createVNode("a", {
                                    href: "http://www.vfk.ch/informationen/filme/iscador_en/",
                                    target: "_blank"
                                  }, " Verein für Krebsforschung - Iscador "),
                                  createVNode("a", {
                                    href: "http://www.vfk.ch/informationen/filme/lukasklinik_en/",
                                    target: "_blank"
                                  }, " Verein für Krebsforschung - Lukas Klinik ")
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "w-full" }, [
                              createVNode("div", { class: "mb-4" }, [
                                createVNode("h5", { class: "mb-1" }, " International Coordination Anthroposophic Medicine (IKAM) "),
                                createVNode("div", { class: "highlight link-list" }, [
                                  createVNode("a", {
                                    href: "https://medsektion-goetheanum.org/en/medical-section/international-coordination-of-anthroposophic-medicine/ikam",
                                    target: "_blank"
                                  }, "IKAM"),
                                  createVNode("a", {
                                    href: "http://www.ivaa.info/home",
                                    target: "_blank"
                                  }, "IVAA")
                                ])
                              ]),
                              createVNode("div", { class: "mb-4" }, [
                                createVNode("h5", { class: "mb-1" }, "International Young Medics Forum"),
                                createVNode("div", { class: "highlight link-list" }, [
                                  createVNode("a", {
                                    href: "http://www.jungmedizinerforum.org/index.php?id=51&L=2",
                                    target: "_blank"
                                  }, "International Young Medics Forum")
                                ])
                              ]),
                              createVNode("div", { class: "mb-4" }, [
                                createVNode("h5", { class: "mb-1" }, "Manufacturers"),
                                createVNode("div", { class: "highlight link-list" }, [
                                  createVNode("a", {
                                    href: "http://www.weleda.com",
                                    target: "_blank"
                                  }, "Weleda"),
                                  createVNode("a", {
                                    href: "http://www.helixor.com",
                                    target: "_blank"
                                  }, "Helixor"),
                                  createVNode("a", {
                                    href: "http://www.iscador.com/en/",
                                    target: "_blank"
                                  }, "Iscador"),
                                  createVNode("a", {
                                    href: "http://www.wala.de/english",
                                    target: "_blank"
                                  }, "Wala"),
                                  createVNode("a", {
                                    href: "http://www.abnoba.de/en/",
                                    target: "_blank"
                                  }, "Abnoba")
                                ])
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("h3", { class: "mb-2" }, [
                            createTextVNode(" Hospitals and Clinics Offering "),
                            createVNode("span", { class: "highlight" }, "Anthroposophic Medicine in Europe")
                          ]),
                          createVNode("div", { class: "mb-4" }, [
                            createVNode("h5", { class: "mb-2" }, "Germany"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("h6", { class: "mb-1" }, "Regular Hospitals for Acute Cases"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Filderklinik - Anthroposophic Medicine: Acute & Holistic Medicine"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Also: paediatrics and child psychiatry, neonatology, psychosomatics and psychotherapy"),
                                    createVNode("br"),
                                    createTextVNode(" Im Haberschlai 7, 70794 Filderstadt, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 71177030 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Havelhöhe Community Hospital - Clinic for Anthroposophic Medicine"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Also: diabetology, gastroenterology, cardio-pulmonology, psychotherapeutic medicine, surgery, gynaecology, obstetrics"),
                                    createVNode("br"),
                                    createTextVNode(" Kladower Damm 221, 14089 Berlin, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 30365010 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Gemeinschaftskrankenhaus Herdecke - Anthroposophic Medicine"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Also: paediatrics, psychiatrics for children, youth and adults, psychosomatics, early rehabilitation, neurology, neurosurgery, paraplegic centre"),
                                    createVNode("br"),
                                    createTextVNode(" Gerhard-Kienle-Weg 4, 58313 Herdecke, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 2330620 ")
                                  ])
                                ])
                              ]),
                              createVNode("h6", { class: "mb-1" }, "Clinics and Wards for Internal Medicine"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Klinik Öschelbronn"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Hospital for internal medicine, Oncology, day clinic, palliative care"),
                                    createVNode("br"),
                                    createTextVNode(" Am Eichhof 30, 75223 Niefern-Öschelbronn, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 7233680 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Paracelsus-Zentrum - für Anthroposophische Medizin"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Oncology, cardiology, gastroenterology"),
                                    createVNode("br"),
                                    createTextVNode(" Burghaldenweg 60, 75378 Bad Liebenzell-Unterlengenhardt, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 70529250 ")
                                  ])
                                ])
                              ]),
                              createVNode("h6", { class: "mb-1" }, "Clinics Specialising in Psychiatry, Neurology, Psychosomatics and Psychotherapeutic Medicine"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel: +49 76613920 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Krankenhaus Lahnhöhe"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Superregional centre for psychosomatic medicine and holistic health, gastroenterology, psychiatry, psychotherapy, psychosomatics, neurology, psychotraumatology, homeopathy/natural medicine"),
                                    createVNode("br"),
                                    createTextVNode(" Am Kurpark 1, 56112 Lahnstein, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 26219150 ")
                                  ])
                                ])
                              ]),
                              createVNode("h6", { class: "mb-1" }, "Rehabilitation Clinics"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel: +49 76613920 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Alexander von Humboldt Klinik - Geriatric Rehabilitation Centre in Bad Steben"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Dr. Gebhardt-Steuer-Str. 24, 95138 Bad Steben, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 9288920400 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, "Haus am Stalten - Sanatorium for General & Anthroposophic Medicine"),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Staltenweg 25, 79585 Steinen-Endenburg, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 762991090 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Reha-Klinik Schloss Hamborn "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Tumour after-treatment, mother-child ward, treatment of the musculoskeletal system, somatoform disorders"),
                                    createVNode("br"),
                                    createTextVNode(" 33178 Borchen, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +49 525138860 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Alpenhof - Mutter-und-Kind-Kurheim - Mother & Child Rehabilitation "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Breitensteinweg 6, 87549 Kranzegg, Germany"),
                                    createVNode("br"),
                                    createTextVNode(" Tel: +49 83279230 ")
                                  ])
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "mb-4" }, [
                            createVNode("h5", { class: "mb-2" }, "Switzerland"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("h6", { class: "mb-1" }, "Hospitals and Clinics"),
                              createVNode("div", { class: "pl-4" }, [
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Klinik Arlesheim "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Internal medicine: oncology (also a day clinic), cardiology, pneumology, psychosomatics, psychiatry. Also day clinics for family medicine, paediatrics and gynaecology"),
                                    createVNode("br"),
                                    createTextVNode(" Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland"),
                                    createVNode("br"),
                                    createTextVNode(" Tel: +41 617057111 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Ita Wegman Geburtshaus "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland"),
                                    createVNode("br"),
                                    createTextVNode(" Tel. +41 617057246"),
                                    createVNode("br"),
                                    createTextVNode(" E-Mail: "),
                                    createVNode("a", { href: "mailto:info@geburtshaus-iwk.ch" }, "info@geburtshaus-iwk.ch")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Paracelsus-Spital Richterswil "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Internal medicine: oncology, gastroenterology, pneumology, surgery, gynaecology, obstetrics, urology"),
                                    createVNode("br"),
                                    createTextVNode(" Bergstr. 16, CH - 8805 Richterswil, Switzerland"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +41 447872121 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Casa di Cura Andrea Cristoforo "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Via Collinetta 25, CH - 6612 Ascona, Switzerland"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +41 917869600 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Regionalspital Emmental AG - Abteilung Komplementärmedizin "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Dorfbergstr. 10, CH - 3550 Langnau i.E., Switzerland"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +41 344213131 ")
                                  ])
                                ]),
                                createVNode("div", { class: "clinic-item" }, [
                                  createVNode("p", { class: "highlight font-semibold" }, " Ospidal Engiadina Bassa - Abteilung Komplementärmedizin "),
                                  createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                    createTextVNode(" Via Ospidal 280, CH - 7550 Scuol, Switzerland"),
                                    createVNode("br"),
                                    createTextVNode(" Tel.: +41 818611000 ")
                                  ])
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "mb-4" }, [
                            createVNode("h5", { class: "mb-2" }, "Italy"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Casa Raphael, Roncegno - Natural Cures (General Medicine)"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Piazza de Giovanni 4, I - 38050 Roncegno (Trento), Italy"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +39 0461 772000 ")
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("h5", { class: "mb-2" }, "Sweden"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Vidarkliniken"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Internal medicine: oncology, psychosomatics, rehabilitation, palliative care"),
                                  createVNode("br"),
                                  createTextVNode(" Ytterjärna, S - 15391 Järna, Sweden"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +46 55150900 ")
                                ])
                              ])
                            ])
                          ])
                        ])
                      ]),
                      _: 1
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(PageLayout, {
                title: "Useful Links",
                items: [
                  { name: "Useful Links", route: "links" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    default: withCtx(() => [
                      createVNode("div", { class: "mb-8" }, [
                        createVNode("div", { class: "card flex flex-col lg:flex-row gap-4" }, [
                          createVNode("div", { class: "w-full" }, [
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-1" }, "Information"),
                              createVNode("div", { class: "highlight link-list" }, [
                                createVNode("a", {
                                  href: "https://www.medsektion-goetheanum.org/en/",
                                  target: "_blank"
                                }, " Anthroposophic Medicine "),
                                createVNode("a", {
                                  href: "http://www.anthromed.org",
                                  target: "_blank"
                                }, " AnthroMed Library "),
                                createVNode("a", {
                                  href: "http://www.merkurstab.de/index.php5?page=121&lang=0",
                                  target: "_blank"
                                }, " Der Merkurstab (DE) "),
                                createVNode("a", {
                                  href: "http://www.anthromedics.org/?_locale=en",
                                  target: "_blank"
                                }, " Anthromedics "),
                                createVNode("a", {
                                  href: "https://louisbolk.nl/en/publications",
                                  target: "_blank"
                                }, " Louis Bolk Instituut - Publications (NL) "),
                                createVNode("a", {
                                  href: "http://www.ifaemm.de/F5_publi.htm",
                                  target: "_blank"
                                }, " IFAEMM "),
                                createVNode("a", {
                                  href: "http://cambase.dmz.uni-wh.de/CiXbase/camdb/index_en.html",
                                  target: "_blank"
                                }, " CAMbase (DE) "),
                                createVNode("a", {
                                  href: "http://www.mistel-therapie.de/index.php5?page=91&lang=1",
                                  target: "_blank"
                                }, " Mistel Therapy (DE) "),
                                createVNode("a", {
                                  href: "https://www.vademecum.org/?_locale=en",
                                  target: "_blank"
                                }, " Vademecum ")
                              ])
                            ]),
                            createVNode("div", null, [
                              createVNode("h5", { class: "mb-1" }, "Videos"),
                              createVNode("div", { class: "highlight link-list" }, [
                                createVNode("a", {
                                  href: "https://www.medsektion-goetheanum.org/dvd/",
                                  target: "_blank"
                                }, " Medsektion Goetheanum "),
                                createVNode("a", {
                                  href: "http://www.vfk.ch/informationen/filme/iscador_en/",
                                  target: "_blank"
                                }, " Verein für Krebsforschung - Iscador "),
                                createVNode("a", {
                                  href: "http://www.vfk.ch/informationen/filme/lukasklinik_en/",
                                  target: "_blank"
                                }, " Verein für Krebsforschung - Lukas Klinik ")
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "w-full" }, [
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-1" }, " International Coordination Anthroposophic Medicine (IKAM) "),
                              createVNode("div", { class: "highlight link-list" }, [
                                createVNode("a", {
                                  href: "https://medsektion-goetheanum.org/en/medical-section/international-coordination-of-anthroposophic-medicine/ikam",
                                  target: "_blank"
                                }, "IKAM"),
                                createVNode("a", {
                                  href: "http://www.ivaa.info/home",
                                  target: "_blank"
                                }, "IVAA")
                              ])
                            ]),
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-1" }, "International Young Medics Forum"),
                              createVNode("div", { class: "highlight link-list" }, [
                                createVNode("a", {
                                  href: "http://www.jungmedizinerforum.org/index.php?id=51&L=2",
                                  target: "_blank"
                                }, "International Young Medics Forum")
                              ])
                            ]),
                            createVNode("div", { class: "mb-4" }, [
                              createVNode("h5", { class: "mb-1" }, "Manufacturers"),
                              createVNode("div", { class: "highlight link-list" }, [
                                createVNode("a", {
                                  href: "http://www.weleda.com",
                                  target: "_blank"
                                }, "Weleda"),
                                createVNode("a", {
                                  href: "http://www.helixor.com",
                                  target: "_blank"
                                }, "Helixor"),
                                createVNode("a", {
                                  href: "http://www.iscador.com/en/",
                                  target: "_blank"
                                }, "Iscador"),
                                createVNode("a", {
                                  href: "http://www.wala.de/english",
                                  target: "_blank"
                                }, "Wala"),
                                createVNode("a", {
                                  href: "http://www.abnoba.de/en/",
                                  target: "_blank"
                                }, "Abnoba")
                              ])
                            ])
                          ])
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("h3", { class: "mb-2" }, [
                          createTextVNode(" Hospitals and Clinics Offering "),
                          createVNode("span", { class: "highlight" }, "Anthroposophic Medicine in Europe")
                        ]),
                        createVNode("div", { class: "mb-4" }, [
                          createVNode("h5", { class: "mb-2" }, "Germany"),
                          createVNode("div", { class: "pl-4" }, [
                            createVNode("h6", { class: "mb-1" }, "Regular Hospitals for Acute Cases"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Filderklinik - Anthroposophic Medicine: Acute & Holistic Medicine"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Also: paediatrics and child psychiatry, neonatology, psychosomatics and psychotherapy"),
                                  createVNode("br"),
                                  createTextVNode(" Im Haberschlai 7, 70794 Filderstadt, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 71177030 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Havelhöhe Community Hospital - Clinic for Anthroposophic Medicine"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Also: diabetology, gastroenterology, cardio-pulmonology, psychotherapeutic medicine, surgery, gynaecology, obstetrics"),
                                  createVNode("br"),
                                  createTextVNode(" Kladower Damm 221, 14089 Berlin, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 30365010 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Gemeinschaftskrankenhaus Herdecke - Anthroposophic Medicine"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Also: paediatrics, psychiatrics for children, youth and adults, psychosomatics, early rehabilitation, neurology, neurosurgery, paraplegic centre"),
                                  createVNode("br"),
                                  createTextVNode(" Gerhard-Kienle-Weg 4, 58313 Herdecke, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 2330620 ")
                                ])
                              ])
                            ]),
                            createVNode("h6", { class: "mb-1" }, "Clinics and Wards for Internal Medicine"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Klinik Öschelbronn"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Hospital for internal medicine, Oncology, day clinic, palliative care"),
                                  createVNode("br"),
                                  createTextVNode(" Am Eichhof 30, 75223 Niefern-Öschelbronn, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 7233680 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Paracelsus-Zentrum - für Anthroposophische Medizin"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Oncology, cardiology, gastroenterology"),
                                  createVNode("br"),
                                  createTextVNode(" Burghaldenweg 60, 75378 Bad Liebenzell-Unterlengenhardt, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 70529250 ")
                                ])
                              ])
                            ]),
                            createVNode("h6", { class: "mb-1" }, "Clinics Specialising in Psychiatry, Neurology, Psychosomatics and Psychotherapeutic Medicine"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel: +49 76613920 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Krankenhaus Lahnhöhe"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Superregional centre for psychosomatic medicine and holistic health, gastroenterology, psychiatry, psychotherapy, psychosomatics, neurology, psychotraumatology, homeopathy/natural medicine"),
                                  createVNode("br"),
                                  createTextVNode(" Am Kurpark 1, 56112 Lahnstein, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 26219150 ")
                                ])
                              ])
                            ]),
                            createVNode("h6", { class: "mb-1" }, "Rehabilitation Clinics"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Friedrich-Husemann-Klinik - Clinic for Psychiatry & Psychotherapy"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Friedrich-Husemann-Weg 8, 79256 Buchenbach bei Freiburg, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel: +49 76613920 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Alexander von Humboldt Klinik - Geriatric Rehabilitation Centre in Bad Steben"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Dr. Gebhardt-Steuer-Str. 24, 95138 Bad Steben, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 9288920400 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, "Haus am Stalten - Sanatorium for General & Anthroposophic Medicine"),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Staltenweg 25, 79585 Steinen-Endenburg, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 762991090 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Reha-Klinik Schloss Hamborn "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Tumour after-treatment, mother-child ward, treatment of the musculoskeletal system, somatoform disorders"),
                                  createVNode("br"),
                                  createTextVNode(" 33178 Borchen, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +49 525138860 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Alpenhof - Mutter-und-Kind-Kurheim - Mother & Child Rehabilitation "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Breitensteinweg 6, 87549 Kranzegg, Germany"),
                                  createVNode("br"),
                                  createTextVNode(" Tel: +49 83279230 ")
                                ])
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "mb-4" }, [
                          createVNode("h5", { class: "mb-2" }, "Switzerland"),
                          createVNode("div", { class: "pl-4" }, [
                            createVNode("h6", { class: "mb-1" }, "Hospitals and Clinics"),
                            createVNode("div", { class: "pl-4" }, [
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Klinik Arlesheim "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Internal medicine: oncology (also a day clinic), cardiology, pneumology, psychosomatics, psychiatry. Also day clinics for family medicine, paediatrics and gynaecology"),
                                  createVNode("br"),
                                  createTextVNode(" Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland"),
                                  createVNode("br"),
                                  createTextVNode(" Tel: +41 617057111 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Ita Wegman Geburtshaus "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Pfeffingerweg 1, CH - 4144 Arlesheim, Switzerland"),
                                  createVNode("br"),
                                  createTextVNode(" Tel. +41 617057246"),
                                  createVNode("br"),
                                  createTextVNode(" E-Mail: "),
                                  createVNode("a", { href: "mailto:info@geburtshaus-iwk.ch" }, "info@geburtshaus-iwk.ch")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Paracelsus-Spital Richterswil "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Internal medicine: oncology, gastroenterology, pneumology, surgery, gynaecology, obstetrics, urology"),
                                  createVNode("br"),
                                  createTextVNode(" Bergstr. 16, CH - 8805 Richterswil, Switzerland"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +41 447872121 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Casa di Cura Andrea Cristoforo "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Via Collinetta 25, CH - 6612 Ascona, Switzerland"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +41 917869600 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Regionalspital Emmental AG - Abteilung Komplementärmedizin "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Dorfbergstr. 10, CH - 3550 Langnau i.E., Switzerland"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +41 344213131 ")
                                ])
                              ]),
                              createVNode("div", { class: "clinic-item" }, [
                                createVNode("p", { class: "highlight font-semibold" }, " Ospidal Engiadina Bassa - Abteilung Komplementärmedizin "),
                                createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                  createTextVNode(" Via Ospidal 280, CH - 7550 Scuol, Switzerland"),
                                  createVNode("br"),
                                  createTextVNode(" Tel.: +41 818611000 ")
                                ])
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "mb-4" }, [
                          createVNode("h5", { class: "mb-2" }, "Italy"),
                          createVNode("div", { class: "pl-4" }, [
                            createVNode("div", { class: "clinic-item" }, [
                              createVNode("p", { class: "highlight font-semibold" }, "Casa Raphael, Roncegno - Natural Cures (General Medicine)"),
                              createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                createTextVNode(" Piazza de Giovanni 4, I - 38050 Roncegno (Trento), Italy"),
                                createVNode("br"),
                                createTextVNode(" Tel.: +39 0461 772000 ")
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("h5", { class: "mb-2" }, "Sweden"),
                          createVNode("div", { class: "pl-4" }, [
                            createVNode("div", { class: "clinic-item" }, [
                              createVNode("p", { class: "highlight font-semibold" }, "Vidarkliniken"),
                              createVNode("p", { class: "text-arsenic-600 text-sm" }, [
                                createTextVNode(" Internal medicine: oncology, psychosomatics, rehabilitation, palliative care"),
                                createVNode("br"),
                                createTextVNode(" Ytterjärna, S - 15391 Järna, Sweden"),
                                createVNode("br"),
                                createTextVNode(" Tel.: +46 55150900 ")
                              ])
                            ])
                          ])
                        ])
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/links.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
