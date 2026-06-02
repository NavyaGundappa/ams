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
  __name: "groups",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Groups" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Groups",
              items: [
                { name: "Groups", route: "groups" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, { class: "w-full lg:flex" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="w-full max-lg:mb-8"${_scopeId3}><h4 class="highlight"${_scopeId3}>Medical Groups</h4><ul${_scopeId3}><li${_scopeId3}>Physicians</li></ul></div><div class="w-full"${_scopeId3}><h4 class="highlight"${_scopeId3}>Non-Medical Groups</h4><ul${_scopeId3}><li${_scopeId3}>Teachers</li><li${_scopeId3}>Parents</li><li${_scopeId3}>Curative Educators and Special Educators</li><li${_scopeId3}>Bio Dynamic farming</li><li${_scopeId3}>Psychologists and Psychotherapists</li><li${_scopeId3}>Physiotherapists &amp; Occupational therapists</li></ul></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "w-full max-lg:mb-8" }, [
                            createVNode("h4", { class: "highlight" }, "Medical Groups"),
                            createVNode("ul", null, [
                              createVNode("li", null, "Physicians")
                            ])
                          ]),
                          createVNode("div", { class: "w-full" }, [
                            createVNode("h4", { class: "highlight" }, "Non-Medical Groups"),
                            createVNode("ul", null, [
                              createVNode("li", null, "Teachers"),
                              createVNode("li", null, "Parents"),
                              createVNode("li", null, "Curative Educators and Special Educators"),
                              createVNode("li", null, "Bio Dynamic farming"),
                              createVNode("li", null, "Psychologists and Psychotherapists"),
                              createVNode("li", null, "Physiotherapists & Occupational therapists")
                            ])
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, { class: "w-full lg:flex" }, {
                      default: withCtx(() => [
                        createVNode("div", { class: "w-full max-lg:mb-8" }, [
                          createVNode("h4", { class: "highlight" }, "Medical Groups"),
                          createVNode("ul", null, [
                            createVNode("li", null, "Physicians")
                          ])
                        ]),
                        createVNode("div", { class: "w-full" }, [
                          createVNode("h4", { class: "highlight" }, "Non-Medical Groups"),
                          createVNode("ul", null, [
                            createVNode("li", null, "Teachers"),
                            createVNode("li", null, "Parents"),
                            createVNode("li", null, "Curative Educators and Special Educators"),
                            createVNode("li", null, "Bio Dynamic farming"),
                            createVNode("li", null, "Psychologists and Psychotherapists"),
                            createVNode("li", null, "Physiotherapists & Occupational therapists")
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
                title: "Groups",
                items: [
                  { name: "Groups", route: "groups" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, { class: "w-full lg:flex" }, {
                    default: withCtx(() => [
                      createVNode("div", { class: "w-full max-lg:mb-8" }, [
                        createVNode("h4", { class: "highlight" }, "Medical Groups"),
                        createVNode("ul", null, [
                          createVNode("li", null, "Physicians")
                        ])
                      ]),
                      createVNode("div", { class: "w-full" }, [
                        createVNode("h4", { class: "highlight" }, "Non-Medical Groups"),
                        createVNode("ul", null, [
                          createVNode("li", null, "Teachers"),
                          createVNode("li", null, "Parents"),
                          createVNode("li", null, "Curative Educators and Special Educators"),
                          createVNode("li", null, "Bio Dynamic farming"),
                          createVNode("li", null, "Psychologists and Psychotherapists"),
                          createVNode("li", null, "Physiotherapists & Occupational therapists")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/groups.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
