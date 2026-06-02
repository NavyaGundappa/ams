import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import { _ as _sfc_main$3 } from "./event-image-BlKNvqIW.js";
import { _ as _sfc_main$4 } from "./payment.link-C5k9Kdn1.js";
import { _ as _sfc_main$2 } from "./event-card-BQwvWe6n.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "hcn",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Home Care Nursing" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Home Care Nursing",
              items: [
                { name: "Events", route: "events" },
                { name: "Home Care Nursing", route: "event.hcn" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$3, {
                          src: "hcn.jpg",
                          name: "Home Care Nursing"
                        }, null, _parent4, _scopeId3));
                        _push4(`<div class="mx-auto w-fit"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_sfc_main$4, {
                          class: "mt-4",
                          href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view"
                        }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Pay Now `);
                            } else {
                              return [
                                createTextVNode(" Pay Now ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(`</div>`);
                      } else {
                        return [
                          createVNode(_sfc_main$3, {
                            src: "hcn.jpg",
                            name: "Home Care Nursing"
                          }),
                          createVNode("div", { class: "mx-auto w-fit" }, [
                            createVNode(_sfc_main$4, {
                              class: "mt-4",
                              href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(" Pay Now ")
                              ]),
                              _: 1
                            })
                          ])
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$2, {
                          title: "Home Care Nursing",
                          date: "March 15th - 16th, 2022",
                          venue: "Online"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$2, {
                            title: "Home Care Nursing",
                            date: "March 15th - 16th, 2022",
                            venue: "Online"
                          })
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
                          src: "hcn.jpg",
                          name: "Home Care Nursing"
                        }),
                        createVNode("div", { class: "mx-auto w-fit" }, [
                          createVNode(_sfc_main$4, {
                            class: "mt-4",
                            href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(" Pay Now ")
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      aside: withCtx(() => [
                        createVNode(_sfc_main$2, {
                          title: "Home Care Nursing",
                          date: "March 15th - 16th, 2022",
                          venue: "Online"
                        })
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
                title: "Home Care Nursing",
                items: [
                  { name: "Events", route: "events" },
                  { name: "Home Care Nursing", route: "event.hcn" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode(_sfc_main$3, {
                        src: "hcn.jpg",
                        name: "Home Care Nursing"
                      }),
                      createVNode("div", { class: "mx-auto w-fit" }, [
                        createVNode(_sfc_main$4, {
                          class: "mt-4",
                          href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Pay Now ")
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    aside: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        title: "Home Care Nursing",
                        date: "March 15th - 16th, 2022",
                        venue: "Online"
                      })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/events/hcn.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
