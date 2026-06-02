import { unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout, _ as _sfc_main$2 } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-CdDmsPBJ.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "membership",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Membership" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Membership at AMS India",
              items: [
                { name: "Membership", route: "membership" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<p class="text-center"${_scopeId3}> Download the membership form for permanent or associate membership below: </p><div class="flex justify-center gap-2"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_sfc_main$2, null, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`Permanent Members`);
                            } else {
                              return [
                                createTextVNode("Permanent Members")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, null, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`Associate Members`);
                            } else {
                              return [
                                createTextVNode("Associate Members")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(`</div>`);
                      } else {
                        return [
                          createVNode("p", { class: "text-center" }, " Download the membership form for permanent or associate membership below: "),
                          createVNode("div", { class: "flex justify-center gap-2" }, [
                            createVNode(_sfc_main$2, null, {
                              default: withCtx(() => [
                                createTextVNode("Permanent Members")
                              ]),
                              _: 1
                            }),
                            createVNode(_sfc_main$2, null, {
                              default: withCtx(() => [
                                createTextVNode("Associate Members")
                              ]),
                              _: 1
                            })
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
                        createVNode("p", { class: "text-center" }, " Download the membership form for permanent or associate membership below: "),
                        createVNode("div", { class: "flex justify-center gap-2" }, [
                          createVNode(_sfc_main$2, null, {
                            default: withCtx(() => [
                              createTextVNode("Permanent Members")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, null, {
                            default: withCtx(() => [
                              createTextVNode("Associate Members")
                            ]),
                            _: 1
                          })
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
                title: "Membership at AMS India",
                items: [
                  { name: "Membership", route: "membership" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    default: withCtx(() => [
                      createVNode("p", { class: "text-center" }, " Download the membership form for permanent or associate membership below: "),
                      createVNode("div", { class: "flex justify-center gap-2" }, [
                        createVNode(_sfc_main$2, null, {
                          default: withCtx(() => [
                            createTextVNode("Permanent Members")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, null, {
                          default: withCtx(() => [
                            createTextVNode("Associate Members")
                          ]),
                          _: 1
                        })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/membership.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
