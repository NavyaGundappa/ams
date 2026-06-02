import { unref, withCtx, createVNode, useSSRContext } from "vue";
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
  __name: "mentors",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Mentors" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Mentors",
              items: [
                { name: "Faculty", route: "faculty" },
                { name: "Mentors", route: "faculty.mentors" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, { class: "space-y-4" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="team-item"${_scopeId3}><img src="/assets/images/faculty/mentor-1.jpg" alt="" class="team-image"${_scopeId3}><div class="team-content"${_scopeId3}><h4 class="mb-2"${_scopeId3}>Dr. Veera Panch</h4><p${_scopeId3}> Dr Veera Panch MBBS, DTM&amp;H (UK): Qualified as an Anthroposophic physician in 2015. Certified as a trainer to teach Anthroposophic Medicine in 2016. Received her Diploma in Rhythmic Massage Therapy from the UK in April 2018. She opened India&#39;s first Anthroposophic clinic in Chennai. </p></div></div><div class="team-item"${_scopeId3}><img src="/assets/images/faculty/mentor-2.jpg" alt="" class="team-image"${_scopeId3}><div class="team-content"${_scopeId3}><h4 class="mb-2"${_scopeId3}>Dr. Swapna Narendra</h4><p${_scopeId3}> Dr Swapna Narendra MBBS: Certified as an Anthroposophic Physician in 2010. Certified as a Trainer to teach Anthroposophic Medicine in 2018. The Founder and General Secretary of the Anthroposophic Medical Society, India Chapter, from the year 2003 to 2013. She has been the President of the same organization from 2014 to 2021. </p></div></div><div class="team-item"${_scopeId3}><img src="/assets/images/faculty/mentor-3.jpg" alt="" class="team-image"${_scopeId3}><div class="team-content"${_scopeId3}><h4 class="mb-2"${_scopeId3}>Dr. Wahida Murthy</h4><p${_scopeId3}> Dr Wahida Murthy MBBS. DLO: Anthroposophic Physician certified in 2018. Also certified as Anthroposophic Healing Arts practitioner and Biography counselor. Qualified as a trainer to teach Anthroposophic Medicine. Founder, CEO of Swasthyaniketan Integrated Health care and research foundation, which is an Anthroposophic initiative. She is a founder member and currently the general Secretary of the Anthroposophic Medical Society, India chapter. </p></div></div><div class="team-item"${_scopeId3}><img src="/assets/images/faculty/mentor-4.jpg" alt="" class="team-image"${_scopeId3}><div class="team-content"${_scopeId3}><h4 class="mb-2"${_scopeId3}>Dr. Delna Tarapore</h4><p${_scopeId3}> Dr Delna Tarapore DHMS, MBS(H): Qualified homeopathic doctor and has been in fulltime private practice since 1984 in Bangalore. She is also a certified Anthroposophic physician since 2015, and a certified biography consultant, and was responsible to bring Biography training to India. She is certified as a trainer for the training of Anthroposophic physicians. She is a founder member and currently the treasurer of Anthroposophic Medical Society, India Chapter. </p></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "team-item" }, [
                            createVNode("img", {
                              src: "/assets/images/faculty/mentor-1.jpg",
                              alt: "",
                              class: "team-image"
                            }),
                            createVNode("div", { class: "team-content" }, [
                              createVNode("h4", { class: "mb-2" }, "Dr. Veera Panch"),
                              createVNode("p", null, " Dr Veera Panch MBBS, DTM&H (UK): Qualified as an Anthroposophic physician in 2015. Certified as a trainer to teach Anthroposophic Medicine in 2016. Received her Diploma in Rhythmic Massage Therapy from the UK in April 2018. She opened India's first Anthroposophic clinic in Chennai. ")
                            ])
                          ]),
                          createVNode("div", { class: "team-item" }, [
                            createVNode("img", {
                              src: "/assets/images/faculty/mentor-2.jpg",
                              alt: "",
                              class: "team-image"
                            }),
                            createVNode("div", { class: "team-content" }, [
                              createVNode("h4", { class: "mb-2" }, "Dr. Swapna Narendra"),
                              createVNode("p", null, " Dr Swapna Narendra MBBS: Certified as an Anthroposophic Physician in 2010. Certified as a Trainer to teach Anthroposophic Medicine in 2018. The Founder and General Secretary of the Anthroposophic Medical Society, India Chapter, from the year 2003 to 2013. She has been the President of the same organization from 2014 to 2021. ")
                            ])
                          ]),
                          createVNode("div", { class: "team-item" }, [
                            createVNode("img", {
                              src: "/assets/images/faculty/mentor-3.jpg",
                              alt: "",
                              class: "team-image"
                            }),
                            createVNode("div", { class: "team-content" }, [
                              createVNode("h4", { class: "mb-2" }, "Dr. Wahida Murthy"),
                              createVNode("p", null, " Dr Wahida Murthy MBBS. DLO: Anthroposophic Physician certified in 2018. Also certified as Anthroposophic Healing Arts practitioner and Biography counselor. Qualified as a trainer to teach Anthroposophic Medicine. Founder, CEO of Swasthyaniketan Integrated Health care and research foundation, which is an Anthroposophic initiative. She is a founder member and currently the general Secretary of the Anthroposophic Medical Society, India chapter. ")
                            ])
                          ]),
                          createVNode("div", { class: "team-item" }, [
                            createVNode("img", {
                              src: "/assets/images/faculty/mentor-4.jpg",
                              alt: "",
                              class: "team-image"
                            }),
                            createVNode("div", { class: "team-content" }, [
                              createVNode("h4", { class: "mb-2" }, "Dr. Delna Tarapore"),
                              createVNode("p", null, " Dr Delna Tarapore DHMS, MBS(H): Qualified homeopathic doctor and has been in fulltime private practice since 1984 in Bangalore. She is also a certified Anthroposophic physician since 2015, and a certified biography consultant, and was responsible to bring Biography training to India. She is certified as a trainer for the training of Anthroposophic physicians. She is a founder member and currently the treasurer of Anthroposophic Medical Society, India Chapter. ")
                            ])
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, { class: "space-y-4" }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "team-item" }, [
                          createVNode("img", {
                            src: "/assets/images/faculty/mentor-1.jpg",
                            alt: "",
                            class: "team-image"
                          }),
                          createVNode("div", { class: "team-content" }, [
                            createVNode("h4", { class: "mb-2" }, "Dr. Veera Panch"),
                            createVNode("p", null, " Dr Veera Panch MBBS, DTM&H (UK): Qualified as an Anthroposophic physician in 2015. Certified as a trainer to teach Anthroposophic Medicine in 2016. Received her Diploma in Rhythmic Massage Therapy from the UK in April 2018. She opened India's first Anthroposophic clinic in Chennai. ")
                          ])
                        ]),
                        createVNode("div", { class: "team-item" }, [
                          createVNode("img", {
                            src: "/assets/images/faculty/mentor-2.jpg",
                            alt: "",
                            class: "team-image"
                          }),
                          createVNode("div", { class: "team-content" }, [
                            createVNode("h4", { class: "mb-2" }, "Dr. Swapna Narendra"),
                            createVNode("p", null, " Dr Swapna Narendra MBBS: Certified as an Anthroposophic Physician in 2010. Certified as a Trainer to teach Anthroposophic Medicine in 2018. The Founder and General Secretary of the Anthroposophic Medical Society, India Chapter, from the year 2003 to 2013. She has been the President of the same organization from 2014 to 2021. ")
                          ])
                        ]),
                        createVNode("div", { class: "team-item" }, [
                          createVNode("img", {
                            src: "/assets/images/faculty/mentor-3.jpg",
                            alt: "",
                            class: "team-image"
                          }),
                          createVNode("div", { class: "team-content" }, [
                            createVNode("h4", { class: "mb-2" }, "Dr. Wahida Murthy"),
                            createVNode("p", null, " Dr Wahida Murthy MBBS. DLO: Anthroposophic Physician certified in 2018. Also certified as Anthroposophic Healing Arts practitioner and Biography counselor. Qualified as a trainer to teach Anthroposophic Medicine. Founder, CEO of Swasthyaniketan Integrated Health care and research foundation, which is an Anthroposophic initiative. She is a founder member and currently the general Secretary of the Anthroposophic Medical Society, India chapter. ")
                          ])
                        ]),
                        createVNode("div", { class: "team-item" }, [
                          createVNode("img", {
                            src: "/assets/images/faculty/mentor-4.jpg",
                            alt: "",
                            class: "team-image"
                          }),
                          createVNode("div", { class: "team-content" }, [
                            createVNode("h4", { class: "mb-2" }, "Dr. Delna Tarapore"),
                            createVNode("p", null, " Dr Delna Tarapore DHMS, MBS(H): Qualified homeopathic doctor and has been in fulltime private practice since 1984 in Bangalore. She is also a certified Anthroposophic physician since 2015, and a certified biography consultant, and was responsible to bring Biography training to India. She is certified as a trainer for the training of Anthroposophic physicians. She is a founder member and currently the treasurer of Anthroposophic Medical Society, India Chapter. ")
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
                title: "Mentors",
                items: [
                  { name: "Faculty", route: "faculty" },
                  { name: "Mentors", route: "faculty.mentors" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, { class: "space-y-4" }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "team-item" }, [
                        createVNode("img", {
                          src: "/assets/images/faculty/mentor-1.jpg",
                          alt: "",
                          class: "team-image"
                        }),
                        createVNode("div", { class: "team-content" }, [
                          createVNode("h4", { class: "mb-2" }, "Dr. Veera Panch"),
                          createVNode("p", null, " Dr Veera Panch MBBS, DTM&H (UK): Qualified as an Anthroposophic physician in 2015. Certified as a trainer to teach Anthroposophic Medicine in 2016. Received her Diploma in Rhythmic Massage Therapy from the UK in April 2018. She opened India's first Anthroposophic clinic in Chennai. ")
                        ])
                      ]),
                      createVNode("div", { class: "team-item" }, [
                        createVNode("img", {
                          src: "/assets/images/faculty/mentor-2.jpg",
                          alt: "",
                          class: "team-image"
                        }),
                        createVNode("div", { class: "team-content" }, [
                          createVNode("h4", { class: "mb-2" }, "Dr. Swapna Narendra"),
                          createVNode("p", null, " Dr Swapna Narendra MBBS: Certified as an Anthroposophic Physician in 2010. Certified as a Trainer to teach Anthroposophic Medicine in 2018. The Founder and General Secretary of the Anthroposophic Medical Society, India Chapter, from the year 2003 to 2013. She has been the President of the same organization from 2014 to 2021. ")
                        ])
                      ]),
                      createVNode("div", { class: "team-item" }, [
                        createVNode("img", {
                          src: "/assets/images/faculty/mentor-3.jpg",
                          alt: "",
                          class: "team-image"
                        }),
                        createVNode("div", { class: "team-content" }, [
                          createVNode("h4", { class: "mb-2" }, "Dr. Wahida Murthy"),
                          createVNode("p", null, " Dr Wahida Murthy MBBS. DLO: Anthroposophic Physician certified in 2018. Also certified as Anthroposophic Healing Arts practitioner and Biography counselor. Qualified as a trainer to teach Anthroposophic Medicine. Founder, CEO of Swasthyaniketan Integrated Health care and research foundation, which is an Anthroposophic initiative. She is a founder member and currently the general Secretary of the Anthroposophic Medical Society, India chapter. ")
                        ])
                      ]),
                      createVNode("div", { class: "team-item" }, [
                        createVNode("img", {
                          src: "/assets/images/faculty/mentor-4.jpg",
                          alt: "",
                          class: "team-image"
                        }),
                        createVNode("div", { class: "team-content" }, [
                          createVNode("h4", { class: "mb-2" }, "Dr. Delna Tarapore"),
                          createVNode("p", null, " Dr Delna Tarapore DHMS, MBS(H): Qualified homeopathic doctor and has been in fulltime private practice since 1984 in Bangalore. She is also a certified Anthroposophic physician since 2015, and a certified biography consultant, and was responsible to bring Biography training to India. She is certified as a trainer for the training of Anthroposophic physicians. She is a founder member and currently the treasurer of Anthroposophic Medical Society, India Chapter. ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/faculty/mentors.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
