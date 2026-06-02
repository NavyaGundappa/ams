import { unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-CdDmsPBJ.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
const _sfc_main = {
  __name: "ipmt",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "IPMT Faculty" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "IPMT Faculty",
              items: [
                { name: "Faculty", route: "faculty" },
                { name: "IPMT", route: "faculty.ipmt" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, { class: "pb-20" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="faculty-grid" data-v-2d501cb1${_scopeId3}><div class="faculty-card" data-v-2d501cb1${_scopeId3}><div class="card-header" data-v-2d501cb1${_scopeId3}><img class="profile-photo" src="/assets/images/faculty/ipmt-1.webp" alt="Dr. Marion Debus" data-v-2d501cb1${_scopeId3}><div class="header-text" data-v-2d501cb1${_scopeId3}><span class="role" data-v-2d501cb1${_scopeId3}>Internal Medicine &amp; Oncology</span><h4 data-v-2d501cb1${_scopeId3}>Dr. Marion Debus</h4></div></div><div class="card-body" data-v-2d501cb1${_scopeId3}><p data-v-2d501cb1${_scopeId3}> Dr. Marion Debus, MD, received her medical training at Ruhr-University Bochum (1989 - 1995). Her professional training in internal medicine includes her years at Klinik Öschelbronn Germany, Princess of Wales Hospital Bridgend GB, and Gemeinschaftskrankenhaus Havelhöhe in Berlin, Germany. Between 2002 and 2005, Marion further specialized in hematology and oncology at Robert-Bosch-Krankenhaus in Stuttgart. She recently headed the Department of Oncology, Hematology, and Internal Medicine at Klinik Arlesheim near Basel, Switzerland. </p></div></div><div class="faculty-card" data-v-2d501cb1${_scopeId3}><div class="card-header" data-v-2d501cb1${_scopeId3}><img class="profile-photo" src="/assets/images/faculty/ipmt-2.webp" alt="Dr. Lakshmi Prasanna" data-v-2d501cb1${_scopeId3}><div class="header-text" data-v-2d501cb1${_scopeId3}><span class="role" data-v-2d501cb1${_scopeId3}>Pediatrician &amp; Neonatologist</span><h4 data-v-2d501cb1${_scopeId3}>Dr. Lakshmi Prasanna</h4></div></div><div class="card-body" data-v-2d501cb1${_scopeId3}><p data-v-2d501cb1${_scopeId3}> Dr. Lakshmi Prasanna is a Certified Anthroposophic Physician since 2015 and has worked for many years as a school physician in India and Australia. She has travelled extensively since 2007 as an education consultant and lecturer for child development and health promotion within school communities, particularly in Australia, New Zealand, USA and India. She is the Director and Education Consultant for Blue Sky Children&#39;s Services. </p></div></div><div class="faculty-card" data-v-2d501cb1${_scopeId3}><div class="card-header" data-v-2d501cb1${_scopeId3}><img class="profile-photo" src="/assets/images/faculty/ipmt-3.webp" alt="Jakes Jayakaran" data-v-2d501cb1${_scopeId3}><div class="header-text" data-v-2d501cb1${_scopeId3}><span class="role" data-v-2d501cb1${_scopeId3}>Biodynamic Advisor</span><h4 data-v-2d501cb1${_scopeId3}>Jakes Jayakaran</h4></div></div><div class="card-body" data-v-2d501cb1${_scopeId3}><p data-v-2d501cb1${_scopeId3}> Jakes started the first BD Demeter projects in India in 1993, extending over 300 hectares of fruit orchards. He was trained by Mr. Peter Procter from New Zealand and has his own BD preparations herbal garden in Kodaikanal. He is an accredited Demeter Advisor and a former President of the Biodynamic Association of India. </p></div></div><div class="faculty-card" data-v-2d501cb1${_scopeId3}><div class="card-header" data-v-2d501cb1${_scopeId3}><img class="profile-photo" src="/assets/images/faculty/ipmt-4.webp" alt="Dr. Sangita Sohi" data-v-2d501cb1${_scopeId3}><div class="header-text" data-v-2d501cb1${_scopeId3}><span class="role" data-v-2d501cb1${_scopeId3}>Allopathic &amp; Anthroposophic Physician</span><h4 data-v-2d501cb1${_scopeId3}>Dr. Sangita Sohi</h4></div></div><div class="card-body" data-v-2d501cb1${_scopeId3}><p data-v-2d501cb1${_scopeId3}> Dr. Sangita Sohi is an Allopathic physician from Nair Hospital Mumbai and currently the Senior Medical Officer for State Bank Of India. She is the first Anthroposophic physician to be certified from Mumbai and has been a tutor in the Foundation studies conducted by Goetheanum. </p></div></div><div class="faculty-card" data-v-2d501cb1${_scopeId3}><div class="card-header" data-v-2d501cb1${_scopeId3}><img class="profile-photo" src="/assets/images/faculty/ipmt-5.webp" alt="Dr. Bindu" data-v-2d501cb1${_scopeId3}><div class="header-text" data-v-2d501cb1${_scopeId3}><span class="role" data-v-2d501cb1${_scopeId3}>Eurythmist &amp; Homoeopath</span><h4 data-v-2d501cb1${_scopeId3}>Dr. Bindu Yatendra Gupta</h4></div></div><div class="card-body" data-v-2d501cb1${_scopeId3}><p data-v-2d501cb1${_scopeId3}> Dr. Bindu Yatendra Gupta is a professionally trained Eurythmist with a 25-year background in Medicine and Therapy. She is a Homoeopathic doctor and an Integrated Clinical Hypnotherapist, specialising in Transpersonal Regression Therapy and Systemic / Family Constellation work. </p></div></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "faculty-grid" }, [
                            createVNode("div", { class: "faculty-card" }, [
                              createVNode("div", { class: "card-header" }, [
                                createVNode("img", {
                                  class: "profile-photo",
                                  src: "/assets/images/faculty/ipmt-1.webp",
                                  alt: "Dr. Marion Debus"
                                }),
                                createVNode("div", { class: "header-text" }, [
                                  createVNode("span", { class: "role" }, "Internal Medicine & Oncology"),
                                  createVNode("h4", null, "Dr. Marion Debus")
                                ])
                              ]),
                              createVNode("div", { class: "card-body" }, [
                                createVNode("p", null, " Dr. Marion Debus, MD, received her medical training at Ruhr-University Bochum (1989 - 1995). Her professional training in internal medicine includes her years at Klinik Öschelbronn Germany, Princess of Wales Hospital Bridgend GB, and Gemeinschaftskrankenhaus Havelhöhe in Berlin, Germany. Between 2002 and 2005, Marion further specialized in hematology and oncology at Robert-Bosch-Krankenhaus in Stuttgart. She recently headed the Department of Oncology, Hematology, and Internal Medicine at Klinik Arlesheim near Basel, Switzerland. ")
                              ])
                            ]),
                            createVNode("div", { class: "faculty-card" }, [
                              createVNode("div", { class: "card-header" }, [
                                createVNode("img", {
                                  class: "profile-photo",
                                  src: "/assets/images/faculty/ipmt-2.webp",
                                  alt: "Dr. Lakshmi Prasanna"
                                }),
                                createVNode("div", { class: "header-text" }, [
                                  createVNode("span", { class: "role" }, "Pediatrician & Neonatologist"),
                                  createVNode("h4", null, "Dr. Lakshmi Prasanna")
                                ])
                              ]),
                              createVNode("div", { class: "card-body" }, [
                                createVNode("p", null, " Dr. Lakshmi Prasanna is a Certified Anthroposophic Physician since 2015 and has worked for many years as a school physician in India and Australia. She has travelled extensively since 2007 as an education consultant and lecturer for child development and health promotion within school communities, particularly in Australia, New Zealand, USA and India. She is the Director and Education Consultant for Blue Sky Children's Services. ")
                              ])
                            ]),
                            createVNode("div", { class: "faculty-card" }, [
                              createVNode("div", { class: "card-header" }, [
                                createVNode("img", {
                                  class: "profile-photo",
                                  src: "/assets/images/faculty/ipmt-3.webp",
                                  alt: "Jakes Jayakaran"
                                }),
                                createVNode("div", { class: "header-text" }, [
                                  createVNode("span", { class: "role" }, "Biodynamic Advisor"),
                                  createVNode("h4", null, "Jakes Jayakaran")
                                ])
                              ]),
                              createVNode("div", { class: "card-body" }, [
                                createVNode("p", null, " Jakes started the first BD Demeter projects in India in 1993, extending over 300 hectares of fruit orchards. He was trained by Mr. Peter Procter from New Zealand and has his own BD preparations herbal garden in Kodaikanal. He is an accredited Demeter Advisor and a former President of the Biodynamic Association of India. ")
                              ])
                            ]),
                            createVNode("div", { class: "faculty-card" }, [
                              createVNode("div", { class: "card-header" }, [
                                createVNode("img", {
                                  class: "profile-photo",
                                  src: "/assets/images/faculty/ipmt-4.webp",
                                  alt: "Dr. Sangita Sohi"
                                }),
                                createVNode("div", { class: "header-text" }, [
                                  createVNode("span", { class: "role" }, "Allopathic & Anthroposophic Physician"),
                                  createVNode("h4", null, "Dr. Sangita Sohi")
                                ])
                              ]),
                              createVNode("div", { class: "card-body" }, [
                                createVNode("p", null, " Dr. Sangita Sohi is an Allopathic physician from Nair Hospital Mumbai and currently the Senior Medical Officer for State Bank Of India. She is the first Anthroposophic physician to be certified from Mumbai and has been a tutor in the Foundation studies conducted by Goetheanum. ")
                              ])
                            ]),
                            createVNode("div", { class: "faculty-card" }, [
                              createVNode("div", { class: "card-header" }, [
                                createVNode("img", {
                                  class: "profile-photo",
                                  src: "/assets/images/faculty/ipmt-5.webp",
                                  alt: "Dr. Bindu"
                                }),
                                createVNode("div", { class: "header-text" }, [
                                  createVNode("span", { class: "role" }, "Eurythmist & Homoeopath"),
                                  createVNode("h4", null, "Dr. Bindu Yatendra Gupta")
                                ])
                              ]),
                              createVNode("div", { class: "card-body" }, [
                                createVNode("p", null, " Dr. Bindu Yatendra Gupta is a professionally trained Eurythmist with a 25-year background in Medicine and Therapy. She is a Homoeopathic doctor and an Integrated Clinical Hypnotherapist, specialising in Transpersonal Regression Therapy and Systemic / Family Constellation work. ")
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
                    createVNode(_sfc_main$1, { class: "pb-20" }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "faculty-grid" }, [
                          createVNode("div", { class: "faculty-card" }, [
                            createVNode("div", { class: "card-header" }, [
                              createVNode("img", {
                                class: "profile-photo",
                                src: "/assets/images/faculty/ipmt-1.webp",
                                alt: "Dr. Marion Debus"
                              }),
                              createVNode("div", { class: "header-text" }, [
                                createVNode("span", { class: "role" }, "Internal Medicine & Oncology"),
                                createVNode("h4", null, "Dr. Marion Debus")
                              ])
                            ]),
                            createVNode("div", { class: "card-body" }, [
                              createVNode("p", null, " Dr. Marion Debus, MD, received her medical training at Ruhr-University Bochum (1989 - 1995). Her professional training in internal medicine includes her years at Klinik Öschelbronn Germany, Princess of Wales Hospital Bridgend GB, and Gemeinschaftskrankenhaus Havelhöhe in Berlin, Germany. Between 2002 and 2005, Marion further specialized in hematology and oncology at Robert-Bosch-Krankenhaus in Stuttgart. She recently headed the Department of Oncology, Hematology, and Internal Medicine at Klinik Arlesheim near Basel, Switzerland. ")
                            ])
                          ]),
                          createVNode("div", { class: "faculty-card" }, [
                            createVNode("div", { class: "card-header" }, [
                              createVNode("img", {
                                class: "profile-photo",
                                src: "/assets/images/faculty/ipmt-2.webp",
                                alt: "Dr. Lakshmi Prasanna"
                              }),
                              createVNode("div", { class: "header-text" }, [
                                createVNode("span", { class: "role" }, "Pediatrician & Neonatologist"),
                                createVNode("h4", null, "Dr. Lakshmi Prasanna")
                              ])
                            ]),
                            createVNode("div", { class: "card-body" }, [
                              createVNode("p", null, " Dr. Lakshmi Prasanna is a Certified Anthroposophic Physician since 2015 and has worked for many years as a school physician in India and Australia. She has travelled extensively since 2007 as an education consultant and lecturer for child development and health promotion within school communities, particularly in Australia, New Zealand, USA and India. She is the Director and Education Consultant for Blue Sky Children's Services. ")
                            ])
                          ]),
                          createVNode("div", { class: "faculty-card" }, [
                            createVNode("div", { class: "card-header" }, [
                              createVNode("img", {
                                class: "profile-photo",
                                src: "/assets/images/faculty/ipmt-3.webp",
                                alt: "Jakes Jayakaran"
                              }),
                              createVNode("div", { class: "header-text" }, [
                                createVNode("span", { class: "role" }, "Biodynamic Advisor"),
                                createVNode("h4", null, "Jakes Jayakaran")
                              ])
                            ]),
                            createVNode("div", { class: "card-body" }, [
                              createVNode("p", null, " Jakes started the first BD Demeter projects in India in 1993, extending over 300 hectares of fruit orchards. He was trained by Mr. Peter Procter from New Zealand and has his own BD preparations herbal garden in Kodaikanal. He is an accredited Demeter Advisor and a former President of the Biodynamic Association of India. ")
                            ])
                          ]),
                          createVNode("div", { class: "faculty-card" }, [
                            createVNode("div", { class: "card-header" }, [
                              createVNode("img", {
                                class: "profile-photo",
                                src: "/assets/images/faculty/ipmt-4.webp",
                                alt: "Dr. Sangita Sohi"
                              }),
                              createVNode("div", { class: "header-text" }, [
                                createVNode("span", { class: "role" }, "Allopathic & Anthroposophic Physician"),
                                createVNode("h4", null, "Dr. Sangita Sohi")
                              ])
                            ]),
                            createVNode("div", { class: "card-body" }, [
                              createVNode("p", null, " Dr. Sangita Sohi is an Allopathic physician from Nair Hospital Mumbai and currently the Senior Medical Officer for State Bank Of India. She is the first Anthroposophic physician to be certified from Mumbai and has been a tutor in the Foundation studies conducted by Goetheanum. ")
                            ])
                          ]),
                          createVNode("div", { class: "faculty-card" }, [
                            createVNode("div", { class: "card-header" }, [
                              createVNode("img", {
                                class: "profile-photo",
                                src: "/assets/images/faculty/ipmt-5.webp",
                                alt: "Dr. Bindu"
                              }),
                              createVNode("div", { class: "header-text" }, [
                                createVNode("span", { class: "role" }, "Eurythmist & Homoeopath"),
                                createVNode("h4", null, "Dr. Bindu Yatendra Gupta")
                              ])
                            ]),
                            createVNode("div", { class: "card-body" }, [
                              createVNode("p", null, " Dr. Bindu Yatendra Gupta is a professionally trained Eurythmist with a 25-year background in Medicine and Therapy. She is a Homoeopathic doctor and an Integrated Clinical Hypnotherapist, specialising in Transpersonal Regression Therapy and Systemic / Family Constellation work. ")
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
                title: "IPMT Faculty",
                items: [
                  { name: "Faculty", route: "faculty" },
                  { name: "IPMT", route: "faculty.ipmt" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, { class: "pb-20" }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "faculty-grid" }, [
                        createVNode("div", { class: "faculty-card" }, [
                          createVNode("div", { class: "card-header" }, [
                            createVNode("img", {
                              class: "profile-photo",
                              src: "/assets/images/faculty/ipmt-1.webp",
                              alt: "Dr. Marion Debus"
                            }),
                            createVNode("div", { class: "header-text" }, [
                              createVNode("span", { class: "role" }, "Internal Medicine & Oncology"),
                              createVNode("h4", null, "Dr. Marion Debus")
                            ])
                          ]),
                          createVNode("div", { class: "card-body" }, [
                            createVNode("p", null, " Dr. Marion Debus, MD, received her medical training at Ruhr-University Bochum (1989 - 1995). Her professional training in internal medicine includes her years at Klinik Öschelbronn Germany, Princess of Wales Hospital Bridgend GB, and Gemeinschaftskrankenhaus Havelhöhe in Berlin, Germany. Between 2002 and 2005, Marion further specialized in hematology and oncology at Robert-Bosch-Krankenhaus in Stuttgart. She recently headed the Department of Oncology, Hematology, and Internal Medicine at Klinik Arlesheim near Basel, Switzerland. ")
                          ])
                        ]),
                        createVNode("div", { class: "faculty-card" }, [
                          createVNode("div", { class: "card-header" }, [
                            createVNode("img", {
                              class: "profile-photo",
                              src: "/assets/images/faculty/ipmt-2.webp",
                              alt: "Dr. Lakshmi Prasanna"
                            }),
                            createVNode("div", { class: "header-text" }, [
                              createVNode("span", { class: "role" }, "Pediatrician & Neonatologist"),
                              createVNode("h4", null, "Dr. Lakshmi Prasanna")
                            ])
                          ]),
                          createVNode("div", { class: "card-body" }, [
                            createVNode("p", null, " Dr. Lakshmi Prasanna is a Certified Anthroposophic Physician since 2015 and has worked for many years as a school physician in India and Australia. She has travelled extensively since 2007 as an education consultant and lecturer for child development and health promotion within school communities, particularly in Australia, New Zealand, USA and India. She is the Director and Education Consultant for Blue Sky Children's Services. ")
                          ])
                        ]),
                        createVNode("div", { class: "faculty-card" }, [
                          createVNode("div", { class: "card-header" }, [
                            createVNode("img", {
                              class: "profile-photo",
                              src: "/assets/images/faculty/ipmt-3.webp",
                              alt: "Jakes Jayakaran"
                            }),
                            createVNode("div", { class: "header-text" }, [
                              createVNode("span", { class: "role" }, "Biodynamic Advisor"),
                              createVNode("h4", null, "Jakes Jayakaran")
                            ])
                          ]),
                          createVNode("div", { class: "card-body" }, [
                            createVNode("p", null, " Jakes started the first BD Demeter projects in India in 1993, extending over 300 hectares of fruit orchards. He was trained by Mr. Peter Procter from New Zealand and has his own BD preparations herbal garden in Kodaikanal. He is an accredited Demeter Advisor and a former President of the Biodynamic Association of India. ")
                          ])
                        ]),
                        createVNode("div", { class: "faculty-card" }, [
                          createVNode("div", { class: "card-header" }, [
                            createVNode("img", {
                              class: "profile-photo",
                              src: "/assets/images/faculty/ipmt-4.webp",
                              alt: "Dr. Sangita Sohi"
                            }),
                            createVNode("div", { class: "header-text" }, [
                              createVNode("span", { class: "role" }, "Allopathic & Anthroposophic Physician"),
                              createVNode("h4", null, "Dr. Sangita Sohi")
                            ])
                          ]),
                          createVNode("div", { class: "card-body" }, [
                            createVNode("p", null, " Dr. Sangita Sohi is an Allopathic physician from Nair Hospital Mumbai and currently the Senior Medical Officer for State Bank Of India. She is the first Anthroposophic physician to be certified from Mumbai and has been a tutor in the Foundation studies conducted by Goetheanum. ")
                          ])
                        ]),
                        createVNode("div", { class: "faculty-card" }, [
                          createVNode("div", { class: "card-header" }, [
                            createVNode("img", {
                              class: "profile-photo",
                              src: "/assets/images/faculty/ipmt-5.webp",
                              alt: "Dr. Bindu"
                            }),
                            createVNode("div", { class: "header-text" }, [
                              createVNode("span", { class: "role" }, "Eurythmist & Homoeopath"),
                              createVNode("h4", null, "Dr. Bindu Yatendra Gupta")
                            ])
                          ]),
                          createVNode("div", { class: "card-body" }, [
                            createVNode("p", null, " Dr. Bindu Yatendra Gupta is a professionally trained Eurythmist with a 25-year background in Medicine and Therapy. She is a Homoeopathic doctor and an Integrated Clinical Hypnotherapist, specialising in Transpersonal Regression Therapy and Systemic / Family Constellation work. ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/faculty/ipmt.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const ipmt = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-2d501cb1"]]);
export {
  ipmt as default
};
