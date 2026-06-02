import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import { _ as _sfc_main$3 } from "./event-image-BlKNvqIW.js";
import { _ as _sfc_main$2 } from "./event-card-BQwvWe6n.js";
import { _ as _sfc_main$4 } from "./payment.link-C5k9Kdn1.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "orcap",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Online Regional Conference of Asia Pacific" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Online Regional Conference of Asia Pacific",
              items: [
                { name: "Events", route: "events" },
                { name: "Online Regional Conference of Asia Pacific", route: "event.orcap" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$3, {
                          class: "mb-4",
                          src: "orcap-1.jpg",
                          name: "ORCAP"
                        }, null, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$3, {
                          class: "mb-8",
                          src: "orcap-2.jpg",
                          name: "ORCAP"
                        }, null, _parent4, _scopeId3));
                        _push4(`<h4 class="mb-4 text-center"${_scopeId3}>Payment Links</h4><div class="flex justify-center gap-2"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Indian Delegates `);
                            } else {
                              return [
                                createTextVNode(" Indian Delegates ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "https://pages.razorpay.com/pl_K8zv6AUYS4oIGf/view" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` International Delegates `);
                            } else {
                              return [
                                createTextVNode(" International Delegates ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(`</div><p class="mt-2 text-center text-sm text-arsenic-600"${_scopeId3}> Please note that once payment is done you will be automatically redirected to the event registration page on zoom. </p>`);
                      } else {
                        return [
                          createVNode(_sfc_main$3, {
                            class: "mb-4",
                            src: "orcap-1.jpg",
                            name: "ORCAP"
                          }),
                          createVNode(_sfc_main$3, {
                            class: "mb-8",
                            src: "orcap-2.jpg",
                            name: "ORCAP"
                          }),
                          createVNode("h4", { class: "mb-4 text-center" }, "Payment Links"),
                          createVNode("div", { class: "flex justify-center gap-2" }, [
                            createVNode(_sfc_main$4, { href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view" }, {
                              default: withCtx(() => [
                                createTextVNode(" Indian Delegates ")
                              ]),
                              _: 1
                            }),
                            createVNode(_sfc_main$4, { href: "https://pages.razorpay.com/pl_K8zv6AUYS4oIGf/view" }, {
                              default: withCtx(() => [
                                createTextVNode(" International Delegates ")
                              ]),
                              _: 1
                            })
                          ]),
                          createVNode("p", { class: "mt-2 text-center text-sm text-arsenic-600" }, " Please note that once payment is done you will be automatically redirected to the event registration page on zoom. ")
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$2, {
                          title: "Online Regional Conference of Asia Pacific",
                          date: "Sept 16th - 18th, 2022"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$2, {
                            title: "Online Regional Conference of Asia Pacific",
                            date: "Sept 16th - 18th, 2022"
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
                          class: "mb-4",
                          src: "orcap-1.jpg",
                          name: "ORCAP"
                        }),
                        createVNode(_sfc_main$3, {
                          class: "mb-8",
                          src: "orcap-2.jpg",
                          name: "ORCAP"
                        }),
                        createVNode("h4", { class: "mb-4 text-center" }, "Payment Links"),
                        createVNode("div", { class: "flex justify-center gap-2" }, [
                          createVNode(_sfc_main$4, { href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view" }, {
                            default: withCtx(() => [
                              createTextVNode(" Indian Delegates ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "https://pages.razorpay.com/pl_K8zv6AUYS4oIGf/view" }, {
                            default: withCtx(() => [
                              createTextVNode(" International Delegates ")
                            ]),
                            _: 1
                          })
                        ]),
                        createVNode("p", { class: "mt-2 text-center text-sm text-arsenic-600" }, " Please note that once payment is done you will be automatically redirected to the event registration page on zoom. ")
                      ]),
                      aside: withCtx(() => [
                        createVNode(_sfc_main$2, {
                          title: "Online Regional Conference of Asia Pacific",
                          date: "Sept 16th - 18th, 2022"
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
                title: "Online Regional Conference of Asia Pacific",
                items: [
                  { name: "Events", route: "events" },
                  { name: "Online Regional Conference of Asia Pacific", route: "event.orcap" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode(_sfc_main$3, {
                        class: "mb-4",
                        src: "orcap-1.jpg",
                        name: "ORCAP"
                      }),
                      createVNode(_sfc_main$3, {
                        class: "mb-8",
                        src: "orcap-2.jpg",
                        name: "ORCAP"
                      }),
                      createVNode("h4", { class: "mb-4 text-center" }, "Payment Links"),
                      createVNode("div", { class: "flex justify-center gap-2" }, [
                        createVNode(_sfc_main$4, { href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view" }, {
                          default: withCtx(() => [
                            createTextVNode(" Indian Delegates ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "https://pages.razorpay.com/pl_K8zv6AUYS4oIGf/view" }, {
                          default: withCtx(() => [
                            createTextVNode(" International Delegates ")
                          ]),
                          _: 1
                        })
                      ]),
                      createVNode("p", { class: "mt-2 text-center text-sm text-arsenic-600" }, " Please note that once payment is done you will be automatically redirected to the event registration page on zoom. ")
                    ]),
                    aside: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        title: "Online Regional Conference of Asia Pacific",
                        date: "Sept 16th - 18th, 2022"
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/events/orcap.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
