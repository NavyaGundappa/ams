import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout, b as buttonVariants } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import { _ as _sfc_main$2 } from "./event-card-BQwvWe6n.js";
import { _ as _sfc_main$3 } from "./event-image-BlKNvqIW.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "ipmt-2024",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "International Postgraduate Medical Training 2024" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "International Postgraduate Medical Training 2024",
              items: [
                { name: "Events", route: "events" },
                {
                  name: "International Postgraduate Medical Training 2024",
                  route: "event.ipmt-2024"
                }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$3, {
                          src: "ipmt-2024.jpg",
                          name: "IPMT 2024"
                        }, null, _parent4, _scopeId3));
                        _push4(`<div class="mx-auto mt-8 max-w-2xl"${_scopeId3}><h4 class="text-center uppercase"${_scopeId3}>Payment Details</h4><table${_scopeId3}><tbody${_scopeId3}><tr${_scopeId3}><td class="font-semibold pr-4"${_scopeId3}>Name</td><td${_scopeId3}>The Anthroposophic Medical Society-India Chapter</td></tr><tr${_scopeId3}><td class="font-semibold pr-4"${_scopeId3}>Bank</td><td${_scopeId3}>Central Bank of India, Indiranagar branch, Bangalore - 560038</td></tr><tr${_scopeId3}><td class="font-semibold pr-4"${_scopeId3}>Account No.</td><td${_scopeId3}>3481729748</td></tr><tr${_scopeId3}><td class="font-semibold pr-4"${_scopeId3}>Account Type</td><td${_scopeId3}>Savings / Domestic</td></tr><tr${_scopeId3}><td class="font-semibold pr-4"${_scopeId3}>IFSC Code</td><td${_scopeId3}>CBIN0281425</td></tr></tbody></table><p class="mt-4"${_scopeId3}><span class="font-semibold"${_scopeId3}>Note:</span> Please note your transaction number after making the payment and mention the same while filling the Google form given below </p></div>`);
                      } else {
                        return [
                          createVNode(_sfc_main$3, {
                            src: "ipmt-2024.jpg",
                            name: "IPMT 2024"
                          }),
                          createVNode("div", { class: "mx-auto mt-8 max-w-2xl" }, [
                            createVNode("h4", { class: "text-center uppercase" }, "Payment Details"),
                            createVNode("table", null, [
                              createVNode("tbody", null, [
                                createVNode("tr", null, [
                                  createVNode("td", { class: "font-semibold pr-4" }, "Name"),
                                  createVNode("td", null, "The Anthroposophic Medical Society-India Chapter")
                                ]),
                                createVNode("tr", null, [
                                  createVNode("td", { class: "font-semibold pr-4" }, "Bank"),
                                  createVNode("td", null, "Central Bank of India, Indiranagar branch, Bangalore - 560038")
                                ]),
                                createVNode("tr", null, [
                                  createVNode("td", { class: "font-semibold pr-4" }, "Account No."),
                                  createVNode("td", null, "3481729748")
                                ]),
                                createVNode("tr", null, [
                                  createVNode("td", { class: "font-semibold pr-4" }, "Account Type"),
                                  createVNode("td", null, "Savings / Domestic")
                                ]),
                                createVNode("tr", null, [
                                  createVNode("td", { class: "font-semibold pr-4" }, "IFSC Code"),
                                  createVNode("td", null, "CBIN0281425")
                                ])
                              ])
                            ]),
                            createVNode("p", { class: "mt-4" }, [
                              createVNode("span", { class: "font-semibold" }, "Note:"),
                              createTextVNode(" Please note your transaction number after making the payment and mention the same while filling the Google form given below ")
                            ])
                          ])
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$2, {
                          title: "IPMT 2024",
                          description: "Residential Program",
                          date: "Nov 10th - Dec 7th, 2024",
                          location: "Bangalore"
                        }, null, _parent4, _scopeId3));
                        _push4(`<a class="${ssrRenderClass(unref(buttonVariants)({ class: "w-full" }))}" href="/assets/files/IMPT 2024 Brochure.pdf" target="_blank"${_scopeId3}> Brochure </a>`);
                      } else {
                        return [
                          createVNode(_sfc_main$2, {
                            title: "IPMT 2024",
                            description: "Residential Program",
                            date: "Nov 10th - Dec 7th, 2024",
                            location: "Bangalore"
                          }),
                          createVNode("a", {
                            class: unref(buttonVariants)({ class: "w-full" }),
                            href: "/assets/files/IMPT 2024 Brochure.pdf",
                            target: "_blank"
                          }, " Brochure ", 2)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      article: withCtx(() => [
                        createVNode(_sfc_main$3, {
                          src: "ipmt-2024.jpg",
                          name: "IPMT 2024"
                        }),
                        createVNode("div", { class: "mx-auto mt-8 max-w-2xl" }, [
                          createVNode("h4", { class: "text-center uppercase" }, "Payment Details"),
                          createVNode("table", null, [
                            createVNode("tbody", null, [
                              createVNode("tr", null, [
                                createVNode("td", { class: "font-semibold pr-4" }, "Name"),
                                createVNode("td", null, "The Anthroposophic Medical Society-India Chapter")
                              ]),
                              createVNode("tr", null, [
                                createVNode("td", { class: "font-semibold pr-4" }, "Bank"),
                                createVNode("td", null, "Central Bank of India, Indiranagar branch, Bangalore - 560038")
                              ]),
                              createVNode("tr", null, [
                                createVNode("td", { class: "font-semibold pr-4" }, "Account No."),
                                createVNode("td", null, "3481729748")
                              ]),
                              createVNode("tr", null, [
                                createVNode("td", { class: "font-semibold pr-4" }, "Account Type"),
                                createVNode("td", null, "Savings / Domestic")
                              ]),
                              createVNode("tr", null, [
                                createVNode("td", { class: "font-semibold pr-4" }, "IFSC Code"),
                                createVNode("td", null, "CBIN0281425")
                              ])
                            ])
                          ]),
                          createVNode("p", { class: "mt-4" }, [
                            createVNode("span", { class: "font-semibold" }, "Note:"),
                            createTextVNode(" Please note your transaction number after making the payment and mention the same while filling the Google form given below ")
                          ])
                        ])
                      ]),
                      aside: withCtx(() => [
                        createVNode(_sfc_main$2, {
                          title: "IPMT 2024",
                          description: "Residential Program",
                          date: "Nov 10th - Dec 7th, 2024",
                          location: "Bangalore"
                        }),
                        createVNode("a", {
                          class: unref(buttonVariants)({ class: "w-full" }),
                          href: "/assets/files/IMPT 2024 Brochure.pdf",
                          target: "_blank"
                        }, " Brochure ", 2)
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
                title: "International Postgraduate Medical Training 2024",
                items: [
                  { name: "Events", route: "events" },
                  {
                    name: "International Postgraduate Medical Training 2024",
                    route: "event.ipmt-2024"
                  }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode(_sfc_main$3, {
                        src: "ipmt-2024.jpg",
                        name: "IPMT 2024"
                      }),
                      createVNode("div", { class: "mx-auto mt-8 max-w-2xl" }, [
                        createVNode("h4", { class: "text-center uppercase" }, "Payment Details"),
                        createVNode("table", null, [
                          createVNode("tbody", null, [
                            createVNode("tr", null, [
                              createVNode("td", { class: "font-semibold pr-4" }, "Name"),
                              createVNode("td", null, "The Anthroposophic Medical Society-India Chapter")
                            ]),
                            createVNode("tr", null, [
                              createVNode("td", { class: "font-semibold pr-4" }, "Bank"),
                              createVNode("td", null, "Central Bank of India, Indiranagar branch, Bangalore - 560038")
                            ]),
                            createVNode("tr", null, [
                              createVNode("td", { class: "font-semibold pr-4" }, "Account No."),
                              createVNode("td", null, "3481729748")
                            ]),
                            createVNode("tr", null, [
                              createVNode("td", { class: "font-semibold pr-4" }, "Account Type"),
                              createVNode("td", null, "Savings / Domestic")
                            ]),
                            createVNode("tr", null, [
                              createVNode("td", { class: "font-semibold pr-4" }, "IFSC Code"),
                              createVNode("td", null, "CBIN0281425")
                            ])
                          ])
                        ]),
                        createVNode("p", { class: "mt-4" }, [
                          createVNode("span", { class: "font-semibold" }, "Note:"),
                          createTextVNode(" Please note your transaction number after making the payment and mention the same while filling the Google form given below ")
                        ])
                      ])
                    ]),
                    aside: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        title: "IPMT 2024",
                        description: "Residential Program",
                        date: "Nov 10th - Dec 7th, 2024",
                        location: "Bangalore"
                      }),
                      createVNode("a", {
                        class: unref(buttonVariants)({ class: "w-full" }),
                        href: "/assets/files/IMPT 2024 Brochure.pdf",
                        target: "_blank"
                      }, " Brochure ", 2)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/events/ipmt-2024.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
