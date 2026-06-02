import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "medicine",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Anthroposophic Medicine" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Anthroposophic Medicine",
              items: [
                { name: "Anthroposophic Medicine", route: "medicine" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="mb-8"${_scopeId3}><h4${_scopeId3}>What is <span class="highlight"${_scopeId3}>Anthroposophic Medicine</span>?</h4><p${_scopeId3}> Anthroposophic medicine is an extension of orthodox medical practice and is based on a comprehensive view of the human being provided by Anthroposophical spiritual science, pioneered by Rudolf Steiner (PhD) (1861 - 1925) worked in close co-operation with Dutch physician, Dr. Ita Wegman (1876 - 1943) to co-author the book &#39;Fundamentals of Therapy&#39;. </p></div><div class="mb-8"${_scopeId3}><h4${_scopeId3}><span class="highlight"${_scopeId3}>Perspective</span> on Health and Illness </h4><ul${_scopeId3}><li${_scopeId3}> Each human being is a unique individual and needs to be treated accordingly. </li><li${_scopeId3}> Scientific, artistic and spiritual insights need to be applied together in restoring health. </li><li${_scopeId3}> Life has meaning and purpose. The loss of this sense is often reflected in a deterioration of health. </li><li${_scopeId3}> Illness may provide opportunities for positive change and new balance in our lives. </li><li${_scopeId3}> It allows the person with illness to take charge and to participate in his recovery. </li></ul><p${_scopeId3}><span class="highlight font-semibold"${_scopeId3}>Health</span> is a harmonious interactions of the functions of the organism in the services of the soul and spiritual development of the human being. </p><p${_scopeId3}><span class="highlight font-semibold"${_scopeId3}>Illness</span> occurs when the integrative ability of the organism no longer works properly and certain functions, processes, organ systems drop out of their previously harmoniously coordinated context. Accordingly, recovery and healing are processes of re-integration using medicinal, nursing, artistic, and psychotherapeutic means as well as changes in lifestyle. </p></div><div${_scopeId3}><h4${_scopeId3}> How is it <span class="highlight"${_scopeId3}>Different</span> from Other Healing Modalities? </h4><ul${_scopeId3}><li${_scopeId3}> Anthroposophic Medicine is an integrative system that extends our understanding of conventional medicine. It recognises that man is a spiritual entity and has an individual biography and destiny. </li><li${_scopeId3}> The life span or the biography of the person is divided into seven year epochs. These have a bearing of the genesis of health or illness, depending on how a person meets the challenges that occur. <ul${_scopeId3}><li${_scopeId3}> The constitutional types in school children, and how the School Doctor can advise the teachers. </li><li${_scopeId3}> A new understanding of the physiological changes in children -- 9-year change and the 12-year change -- how the School doctor can advise. </li><li${_scopeId3}>A new understanding of sleepand its significance.</li><li${_scopeId3}> The premise that psychological illness have a physical basis. </li><li${_scopeId3}> The artistic therapies, like painting, clay workthat could be woven along with the remedies. </li><li${_scopeId3}> The external treatments in the form of foot baths, compresses and massages. </li><li${_scopeId3}> Curative eurythmy - a form of movement therapy which brings in archetypal movements that have formed the human body to heal it illness. </li></ul></li></ul></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "mb-8" }, [
                            createVNode("h4", null, [
                              createTextVNode("What is "),
                              createVNode("span", { class: "highlight" }, "Anthroposophic Medicine"),
                              createTextVNode("?")
                            ]),
                            createVNode("p", null, " Anthroposophic medicine is an extension of orthodox medical practice and is based on a comprehensive view of the human being provided by Anthroposophical spiritual science, pioneered by Rudolf Steiner (PhD) (1861 - 1925) worked in close co-operation with Dutch physician, Dr. Ita Wegman (1876 - 1943) to co-author the book 'Fundamentals of Therapy'. ")
                          ]),
                          createVNode("div", { class: "mb-8" }, [
                            createVNode("h4", null, [
                              createVNode("span", { class: "highlight" }, "Perspective"),
                              createTextVNode(" on Health and Illness ")
                            ]),
                            createVNode("ul", null, [
                              createVNode("li", null, " Each human being is a unique individual and needs to be treated accordingly. "),
                              createVNode("li", null, " Scientific, artistic and spiritual insights need to be applied together in restoring health. "),
                              createVNode("li", null, " Life has meaning and purpose. The loss of this sense is often reflected in a deterioration of health. "),
                              createVNode("li", null, " Illness may provide opportunities for positive change and new balance in our lives. "),
                              createVNode("li", null, " It allows the person with illness to take charge and to participate in his recovery. ")
                            ]),
                            createVNode("p", null, [
                              createVNode("span", { class: "highlight font-semibold" }, "Health"),
                              createTextVNode(" is a harmonious interactions of the functions of the organism in the services of the soul and spiritual development of the human being. ")
                            ]),
                            createVNode("p", null, [
                              createVNode("span", { class: "highlight font-semibold" }, "Illness"),
                              createTextVNode(" occurs when the integrative ability of the organism no longer works properly and certain functions, processes, organ systems drop out of their previously harmoniously coordinated context. Accordingly, recovery and healing are processes of re-integration using medicinal, nursing, artistic, and psychotherapeutic means as well as changes in lifestyle. ")
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("h4", null, [
                              createTextVNode(" How is it "),
                              createVNode("span", { class: "highlight" }, "Different"),
                              createTextVNode(" from Other Healing Modalities? ")
                            ]),
                            createVNode("ul", null, [
                              createVNode("li", null, " Anthroposophic Medicine is an integrative system that extends our understanding of conventional medicine. It recognises that man is a spiritual entity and has an individual biography and destiny. "),
                              createVNode("li", null, [
                                createTextVNode(" The life span or the biography of the person is divided into seven year epochs. These have a bearing of the genesis of health or illness, depending on how a person meets the challenges that occur. "),
                                createVNode("ul", null, [
                                  createVNode("li", null, " The constitutional types in school children, and how the School Doctor can advise the teachers. "),
                                  createVNode("li", null, " A new understanding of the physiological changes in children -- 9-year change and the 12-year change -- how the School doctor can advise. "),
                                  createVNode("li", null, "A new understanding of sleepand its significance."),
                                  createVNode("li", null, " The premise that psychological illness have a physical basis. "),
                                  createVNode("li", null, " The artistic therapies, like painting, clay workthat could be woven along with the remedies. "),
                                  createVNode("li", null, " The external treatments in the form of foot baths, compresses and massages. "),
                                  createVNode("li", null, " Curative eurythmy - a form of movement therapy which brings in archetypal movements that have formed the human body to heal it illness. ")
                                ])
                              ])
                            ])
                          ])
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="card"${_scopeId3}><h5 class="mb-1"${_scopeId3}>Useful Sites</h5><div class="highlight link-list"${_scopeId3}><a href="https://www.medsektion-goetheanum.org/en/" target="_blank"${_scopeId3}> Anthroposophic Medicine </a><a href="http://www.anthromed.org" target="_blank"${_scopeId3}> AnthroMed Library </a><a href="http://www.merkurstab.de/index.php5?page=121&amp;lang=0" target="_blank"${_scopeId3}> Der Merkurstab (DE) </a><a href="http://www.anthromedics.org/?_locale=en" target="_blank"${_scopeId3}> Anthromedics </a><a href="https://louisbolk.nl/en/publications" target="_blank"${_scopeId3}> Louis Bolk Instituut - Publications (NL) </a><a href="http://www.ifaemm.de/F5_publi.htm" target="_blank"${_scopeId3}></a><a href="http://cambase.dmz.uni-wh.de/CiXbase/camdb/index_en.html" target="_blank"${_scopeId3}> CAMbase (DE) </a><a href="http://www.mistel-therapie.de/index.php5?page=91&amp;lang=1" target="_blank"${_scopeId3}> Mistel Therapy (DE) </a><a href="https://www.vademecum.org/?_locale=en" target="_blank"${_scopeId3}> Vademecum </a></div></div><div class="card"${_scopeId3}><h5 class="mb-1"${_scopeId3}>Videos</h5><div class="highlight link-list"${_scopeId3}><a href="https://www.medsektion-goetheanum.org/dvd/" target="_blank"${_scopeId3}> Medsektion Goetheanum </a><a href="http://www.vfk.ch/informationen/filme/iscador_en/" target="_blank"${_scopeId3}> Verein für Krebsforschung - Iscador </a><a href="http://www.vfk.ch/informationen/filme/lukasklinik_en/" target="_blank"${_scopeId3}> Verein für Krebsforschung - Lukas Klinik </a></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "card" }, [
                            createVNode("h5", { class: "mb-1" }, "Useful Sites"),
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
                              }),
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
                          createVNode("div", { class: "card" }, [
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
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      article: withCtx(() => [
                        createVNode("div", { class: "mb-8" }, [
                          createVNode("h4", null, [
                            createTextVNode("What is "),
                            createVNode("span", { class: "highlight" }, "Anthroposophic Medicine"),
                            createTextVNode("?")
                          ]),
                          createVNode("p", null, " Anthroposophic medicine is an extension of orthodox medical practice and is based on a comprehensive view of the human being provided by Anthroposophical spiritual science, pioneered by Rudolf Steiner (PhD) (1861 - 1925) worked in close co-operation with Dutch physician, Dr. Ita Wegman (1876 - 1943) to co-author the book 'Fundamentals of Therapy'. ")
                        ]),
                        createVNode("div", { class: "mb-8" }, [
                          createVNode("h4", null, [
                            createVNode("span", { class: "highlight" }, "Perspective"),
                            createTextVNode(" on Health and Illness ")
                          ]),
                          createVNode("ul", null, [
                            createVNode("li", null, " Each human being is a unique individual and needs to be treated accordingly. "),
                            createVNode("li", null, " Scientific, artistic and spiritual insights need to be applied together in restoring health. "),
                            createVNode("li", null, " Life has meaning and purpose. The loss of this sense is often reflected in a deterioration of health. "),
                            createVNode("li", null, " Illness may provide opportunities for positive change and new balance in our lives. "),
                            createVNode("li", null, " It allows the person with illness to take charge and to participate in his recovery. ")
                          ]),
                          createVNode("p", null, [
                            createVNode("span", { class: "highlight font-semibold" }, "Health"),
                            createTextVNode(" is a harmonious interactions of the functions of the organism in the services of the soul and spiritual development of the human being. ")
                          ]),
                          createVNode("p", null, [
                            createVNode("span", { class: "highlight font-semibold" }, "Illness"),
                            createTextVNode(" occurs when the integrative ability of the organism no longer works properly and certain functions, processes, organ systems drop out of their previously harmoniously coordinated context. Accordingly, recovery and healing are processes of re-integration using medicinal, nursing, artistic, and psychotherapeutic means as well as changes in lifestyle. ")
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("h4", null, [
                            createTextVNode(" How is it "),
                            createVNode("span", { class: "highlight" }, "Different"),
                            createTextVNode(" from Other Healing Modalities? ")
                          ]),
                          createVNode("ul", null, [
                            createVNode("li", null, " Anthroposophic Medicine is an integrative system that extends our understanding of conventional medicine. It recognises that man is a spiritual entity and has an individual biography and destiny. "),
                            createVNode("li", null, [
                              createTextVNode(" The life span or the biography of the person is divided into seven year epochs. These have a bearing of the genesis of health or illness, depending on how a person meets the challenges that occur. "),
                              createVNode("ul", null, [
                                createVNode("li", null, " The constitutional types in school children, and how the School Doctor can advise the teachers. "),
                                createVNode("li", null, " A new understanding of the physiological changes in children -- 9-year change and the 12-year change -- how the School doctor can advise. "),
                                createVNode("li", null, "A new understanding of sleepand its significance."),
                                createVNode("li", null, " The premise that psychological illness have a physical basis. "),
                                createVNode("li", null, " The artistic therapies, like painting, clay workthat could be woven along with the remedies. "),
                                createVNode("li", null, " The external treatments in the form of foot baths, compresses and massages. "),
                                createVNode("li", null, " Curative eurythmy - a form of movement therapy which brings in archetypal movements that have formed the human body to heal it illness. ")
                              ])
                            ])
                          ])
                        ])
                      ]),
                      aside: withCtx(() => [
                        createVNode("div", { class: "card" }, [
                          createVNode("h5", { class: "mb-1" }, "Useful Sites"),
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
                            }),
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
                        createVNode("div", { class: "card" }, [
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
                title: "Anthroposophic Medicine",
                items: [
                  { name: "Anthroposophic Medicine", route: "medicine" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode("div", { class: "mb-8" }, [
                        createVNode("h4", null, [
                          createTextVNode("What is "),
                          createVNode("span", { class: "highlight" }, "Anthroposophic Medicine"),
                          createTextVNode("?")
                        ]),
                        createVNode("p", null, " Anthroposophic medicine is an extension of orthodox medical practice and is based on a comprehensive view of the human being provided by Anthroposophical spiritual science, pioneered by Rudolf Steiner (PhD) (1861 - 1925) worked in close co-operation with Dutch physician, Dr. Ita Wegman (1876 - 1943) to co-author the book 'Fundamentals of Therapy'. ")
                      ]),
                      createVNode("div", { class: "mb-8" }, [
                        createVNode("h4", null, [
                          createVNode("span", { class: "highlight" }, "Perspective"),
                          createTextVNode(" on Health and Illness ")
                        ]),
                        createVNode("ul", null, [
                          createVNode("li", null, " Each human being is a unique individual and needs to be treated accordingly. "),
                          createVNode("li", null, " Scientific, artistic and spiritual insights need to be applied together in restoring health. "),
                          createVNode("li", null, " Life has meaning and purpose. The loss of this sense is often reflected in a deterioration of health. "),
                          createVNode("li", null, " Illness may provide opportunities for positive change and new balance in our lives. "),
                          createVNode("li", null, " It allows the person with illness to take charge and to participate in his recovery. ")
                        ]),
                        createVNode("p", null, [
                          createVNode("span", { class: "highlight font-semibold" }, "Health"),
                          createTextVNode(" is a harmonious interactions of the functions of the organism in the services of the soul and spiritual development of the human being. ")
                        ]),
                        createVNode("p", null, [
                          createVNode("span", { class: "highlight font-semibold" }, "Illness"),
                          createTextVNode(" occurs when the integrative ability of the organism no longer works properly and certain functions, processes, organ systems drop out of their previously harmoniously coordinated context. Accordingly, recovery and healing are processes of re-integration using medicinal, nursing, artistic, and psychotherapeutic means as well as changes in lifestyle. ")
                        ])
                      ]),
                      createVNode("div", null, [
                        createVNode("h4", null, [
                          createTextVNode(" How is it "),
                          createVNode("span", { class: "highlight" }, "Different"),
                          createTextVNode(" from Other Healing Modalities? ")
                        ]),
                        createVNode("ul", null, [
                          createVNode("li", null, " Anthroposophic Medicine is an integrative system that extends our understanding of conventional medicine. It recognises that man is a spiritual entity and has an individual biography and destiny. "),
                          createVNode("li", null, [
                            createTextVNode(" The life span or the biography of the person is divided into seven year epochs. These have a bearing of the genesis of health or illness, depending on how a person meets the challenges that occur. "),
                            createVNode("ul", null, [
                              createVNode("li", null, " The constitutional types in school children, and how the School Doctor can advise the teachers. "),
                              createVNode("li", null, " A new understanding of the physiological changes in children -- 9-year change and the 12-year change -- how the School doctor can advise. "),
                              createVNode("li", null, "A new understanding of sleepand its significance."),
                              createVNode("li", null, " The premise that psychological illness have a physical basis. "),
                              createVNode("li", null, " The artistic therapies, like painting, clay workthat could be woven along with the remedies. "),
                              createVNode("li", null, " The external treatments in the form of foot baths, compresses and massages. "),
                              createVNode("li", null, " Curative eurythmy - a form of movement therapy which brings in archetypal movements that have formed the human body to heal it illness. ")
                            ])
                          ])
                        ])
                      ])
                    ]),
                    aside: withCtx(() => [
                      createVNode("div", { class: "card" }, [
                        createVNode("h5", { class: "mb-1" }, "Useful Sites"),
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
                          }),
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
                      createVNode("div", { class: "card" }, [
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/medicine.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
