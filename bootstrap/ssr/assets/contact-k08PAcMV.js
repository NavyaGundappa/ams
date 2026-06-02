import { mergeProps, useSSRContext, unref, withCtx, createTextVNode, createVNode, createBlock, openBlock, Fragment, renderList, toDisplayString } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderSlot, ssrIncludeBooleanAttr, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { _ as _sfc_main$4, A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$5 } from "./article-layout-Cw5fVSBD.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main$3 = {
  __name: "form-input",
  __ssrInlineRender: true,
  props: {
    id: {
      type: String,
      required: true
    },
    type: {
      type: String,
      default: "text"
    },
    required: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      default: ""
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "form-item" }, _attrs))}><label class="form-label"${ssrRenderAttr("for", __props.id)}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(` `);
      if (__props.required) {
        _push(`<span class="form-required">*</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</label><input${ssrRenderAttr("id", __props.id)}${ssrRenderAttr("type", __props.type)} class="form-input"${ssrRenderAttr("placeholder", __props.placeholder)}${ssrIncludeBooleanAttr(__props.required) ? " required" : ""}></div>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/form/form-input.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {
  __name: "form-text",
  __ssrInlineRender: true,
  props: {
    id: {
      type: String,
      required: true
    },
    required: {
      type: Boolean,
      default: false
    },
    placeholder: {
      type: String,
      default: ""
    },
    rows: Number
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "form-item" }, _attrs))}><label class="form-label"${ssrRenderAttr("for", __props.id)}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(` `);
      if (__props.required) {
        _push(`<span class="form-required">*</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</label><textarea${ssrRenderAttr("id", __props.id)}${ssrRenderAttr("rows", __props.rows)} class="form-text"${ssrRenderAttr("placeholder", __props.placeholder)}${ssrIncludeBooleanAttr(__props.required) ? " required" : ""}></textarea></div>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/form/form-text.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "contact-form",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "flex flex-col" }, _attrs))}>`);
      _push(ssrRenderComponent(unref(_sfc_main$3), {
        id: "name",
        placeholder: "Enter Name",
        required: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Name `);
          } else {
            return [
              createTextVNode(" Name ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(_sfc_main$3), {
        id: "email",
        type: "email",
        placeholder: "Enter Email",
        required: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Email `);
          } else {
            return [
              createTextVNode(" Email ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="form-group">`);
      _push(ssrRenderComponent(unref(_sfc_main$3), {
        id: "subject",
        placeholder: "Enter Subject",
        required: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Subject `);
          } else {
            return [
              createTextVNode(" Subject ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(_sfc_main$3), {
        id: "phone",
        placeholder: "Enter Phone Number",
        required: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Phone `);
          } else {
            return [
              createTextVNode(" Phone ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      _push(ssrRenderComponent(unref(_sfc_main$2), {
        id: "message",
        placeholder: "Enter Message",
        rows: 5,
        required: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Message `);
          } else {
            return [
              createTextVNode(" Message ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="form-actions">`);
      _push(ssrRenderComponent(_sfc_main$4, {
        type: "submit",
        variant: "secondary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Send Your Message`);
          } else {
            return [
              createTextVNode("Send Your Message")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$4, {
        type: "reset",
        variant: "secondary",
        outlined: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Reset`);
          } else {
            return [
              createTextVNode("Reset")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></form>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/contact-form.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "contact",
  __ssrInlineRender: true,
  setup(__props) {
    const officeBearers = [
      { role: "President", name: "Dr. Swapna Narendra" },
      { role: "Vice President", name: "Dr. Malarvizhi Periasami" },
      { role: "General Secretary", name: "Dr. Wahida M Shaikh" },
      { role: "Joint Secretary", name: "Dr. Karthiyaini Mahadevan" },
      { role: "Treasurer", name: "Dr. Delna Tarapore" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Contact Us" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Get in Touch",
              items: [{ name: "Contact Us", route: "contact" }]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$5, { reverse: "" }, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"${_scopeId3}><h3 class="text-2xl font-bold text-gray-800 mb-6"${_scopeId3}>Send us a Message</h3>`);
                        _push4(ssrRenderComponent(_sfc_main$1, null, null, _parent4, _scopeId3));
                        _push4(`</div>`);
                      } else {
                        return [
                          createVNode("div", { class: "bg-white p-6 rounded-2xl shadow-sm border border-gray-100" }, [
                            createVNode("h3", { class: "text-2xl font-bold text-gray-800 mb-6" }, "Send us a Message"),
                            createVNode(_sfc_main$1)
                          ])
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="flex flex-col gap-6"${_scopeId3}><div class="card overflow-hidden border-none shadow-md"${_scopeId3}><h5 class="card-header with-icon highlight bg-arsenic-700 text-white p-4 flex items-center gap-2"${_scopeId3}><i class="ri-user-star-fill text-xl"${_scopeId3}></i> Office Bearers </h5><div class="p-5 bg-white"${_scopeId3}><div class="space-y-4"${_scopeId3}><!--[-->`);
                        ssrRenderList(officeBearers, (person) => {
                          _push4(`<div class="border-b border-gray-50 pb-2 last:border-0"${_scopeId3}><p class="text-xs uppercase tracking-wider text-gray-400 font-bold"${_scopeId3}>${ssrInterpolate(person.role)}</p><p class="text-arsenic-600 font-medium"${_scopeId3}>${ssrInterpolate(person.name)}</p></div>`);
                        });
                        _push4(`<!--]--><div${_scopeId3}><p class="text-xs uppercase tracking-wider text-gray-400 font-bold"${_scopeId3}>Executive Members</p><p class="text-arsenic-600 font-medium"${_scopeId3}>Dr. Lakshmi Prasanna, Dr. Sangita Sohi</p></div></div></div></div><div class="grid grid-cols-1 gap-4"${_scopeId3}><div class="group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"${_scopeId3}><div class="flex items-start gap-4"${_scopeId3}><div class="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors"${_scopeId3}><i class="ri-map-pin-2-fill"${_scopeId3}></i></div><div${_scopeId3}><h6 class="font-bold text-gray-800"${_scopeId3}>Office Address</h6><p class="text-sm text-gray-600 leading-relaxed"${_scopeId3}>Plot No 159, Road No 10, Jubilee Hills, Hyderabad - 500033, Telangana</p></div></div></div><a href="tel:+919886178611" class="group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"${_scopeId3}><div class="flex items-center gap-4"${_scopeId3}><div class="p-3 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors"${_scopeId3}><i class="ri-phone-fill"${_scopeId3}></i></div><div${_scopeId3}><h6 class="font-bold text-gray-800"${_scopeId3}>Phone</h6><p class="text-sm text-gray-600"${_scopeId3}>+91 9886178611</p></div></div></a><a href="mailto:swapnanarendra63@yahoo.com" class="group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"${_scopeId3}><div class="flex items-center gap-4"${_scopeId3}><div class="p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors"${_scopeId3}><i class="ri-mail-fill"${_scopeId3}></i></div><div${_scopeId3}><h6 class="font-bold text-gray-800"${_scopeId3}>Email</h6><p class="text-sm text-gray-600 break-all"${_scopeId3}>swapnanarendra63@yahoo.com</p></div></div></a></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "flex flex-col gap-6" }, [
                            createVNode("div", { class: "card overflow-hidden border-none shadow-md" }, [
                              createVNode("h5", { class: "card-header with-icon highlight bg-arsenic-700 text-white p-4 flex items-center gap-2" }, [
                                createVNode("i", { class: "ri-user-star-fill text-xl" }),
                                createTextVNode(" Office Bearers ")
                              ]),
                              createVNode("div", { class: "p-5 bg-white" }, [
                                createVNode("div", { class: "space-y-4" }, [
                                  (openBlock(), createBlock(Fragment, null, renderList(officeBearers, (person) => {
                                    return createVNode("div", {
                                      key: person.role,
                                      class: "border-b border-gray-50 pb-2 last:border-0"
                                    }, [
                                      createVNode("p", { class: "text-xs uppercase tracking-wider text-gray-400 font-bold" }, toDisplayString(person.role), 1),
                                      createVNode("p", { class: "text-arsenic-600 font-medium" }, toDisplayString(person.name), 1)
                                    ]);
                                  }), 64)),
                                  createVNode("div", null, [
                                    createVNode("p", { class: "text-xs uppercase tracking-wider text-gray-400 font-bold" }, "Executive Members"),
                                    createVNode("p", { class: "text-arsenic-600 font-medium" }, "Dr. Lakshmi Prasanna, Dr. Sangita Sohi")
                                  ])
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "grid grid-cols-1 gap-4" }, [
                              createVNode("div", { class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all" }, [
                                createVNode("div", { class: "flex items-start gap-4" }, [
                                  createVNode("div", { class: "p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors" }, [
                                    createVNode("i", { class: "ri-map-pin-2-fill" })
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("h6", { class: "font-bold text-gray-800" }, "Office Address"),
                                    createVNode("p", { class: "text-sm text-gray-600 leading-relaxed" }, "Plot No 159, Road No 10, Jubilee Hills, Hyderabad - 500033, Telangana")
                                  ])
                                ])
                              ]),
                              createVNode("a", {
                                href: "tel:+919886178611",
                                class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                              }, [
                                createVNode("div", { class: "flex items-center gap-4" }, [
                                  createVNode("div", { class: "p-3 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors" }, [
                                    createVNode("i", { class: "ri-phone-fill" })
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("h6", { class: "font-bold text-gray-800" }, "Phone"),
                                    createVNode("p", { class: "text-sm text-gray-600" }, "+91 9886178611")
                                  ])
                                ])
                              ]),
                              createVNode("a", {
                                href: "mailto:swapnanarendra63@yahoo.com",
                                class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                              }, [
                                createVNode("div", { class: "flex items-center gap-4" }, [
                                  createVNode("div", { class: "p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors" }, [
                                    createVNode("i", { class: "ri-mail-fill" })
                                  ]),
                                  createVNode("div", null, [
                                    createVNode("h6", { class: "font-bold text-gray-800" }, "Email"),
                                    createVNode("p", { class: "text-sm text-gray-600 break-all" }, "swapnanarendra63@yahoo.com")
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
                  _push3(`<div class="mt-12 relative rounded-2xl overflow-hidden h-64 md:h-80 shadow-inner group"${_scopeId2}><img class="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105" src="/assets/images/stock/ams-map.webp" alt="Office Location"${_scopeId2}><div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"${_scopeId2}></div><a href="https://maps.google.com" target="_blank" class="absolute bottom-6 right-6 bg-white px-6 py-3 rounded-full shadow-lg font-bold text-gray-800 flex items-center gap-2 hover:bg-gray-50 transition-colors"${_scopeId2}><i class="ri-external-link-line"${_scopeId2}></i> View on Google Maps </a></div>`);
                } else {
                  return [
                    createVNode(_sfc_main$5, { reverse: "" }, {
                      article: withCtx(() => [
                        createVNode("div", { class: "bg-white p-6 rounded-2xl shadow-sm border border-gray-100" }, [
                          createVNode("h3", { class: "text-2xl font-bold text-gray-800 mb-6" }, "Send us a Message"),
                          createVNode(_sfc_main$1)
                        ])
                      ]),
                      aside: withCtx(() => [
                        createVNode("div", { class: "flex flex-col gap-6" }, [
                          createVNode("div", { class: "card overflow-hidden border-none shadow-md" }, [
                            createVNode("h5", { class: "card-header with-icon highlight bg-arsenic-700 text-white p-4 flex items-center gap-2" }, [
                              createVNode("i", { class: "ri-user-star-fill text-xl" }),
                              createTextVNode(" Office Bearers ")
                            ]),
                            createVNode("div", { class: "p-5 bg-white" }, [
                              createVNode("div", { class: "space-y-4" }, [
                                (openBlock(), createBlock(Fragment, null, renderList(officeBearers, (person) => {
                                  return createVNode("div", {
                                    key: person.role,
                                    class: "border-b border-gray-50 pb-2 last:border-0"
                                  }, [
                                    createVNode("p", { class: "text-xs uppercase tracking-wider text-gray-400 font-bold" }, toDisplayString(person.role), 1),
                                    createVNode("p", { class: "text-arsenic-600 font-medium" }, toDisplayString(person.name), 1)
                                  ]);
                                }), 64)),
                                createVNode("div", null, [
                                  createVNode("p", { class: "text-xs uppercase tracking-wider text-gray-400 font-bold" }, "Executive Members"),
                                  createVNode("p", { class: "text-arsenic-600 font-medium" }, "Dr. Lakshmi Prasanna, Dr. Sangita Sohi")
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "grid grid-cols-1 gap-4" }, [
                            createVNode("div", { class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all" }, [
                              createVNode("div", { class: "flex items-start gap-4" }, [
                                createVNode("div", { class: "p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors" }, [
                                  createVNode("i", { class: "ri-map-pin-2-fill" })
                                ]),
                                createVNode("div", null, [
                                  createVNode("h6", { class: "font-bold text-gray-800" }, "Office Address"),
                                  createVNode("p", { class: "text-sm text-gray-600 leading-relaxed" }, "Plot No 159, Road No 10, Jubilee Hills, Hyderabad - 500033, Telangana")
                                ])
                              ])
                            ]),
                            createVNode("a", {
                              href: "tel:+919886178611",
                              class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                            }, [
                              createVNode("div", { class: "flex items-center gap-4" }, [
                                createVNode("div", { class: "p-3 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors" }, [
                                  createVNode("i", { class: "ri-phone-fill" })
                                ]),
                                createVNode("div", null, [
                                  createVNode("h6", { class: "font-bold text-gray-800" }, "Phone"),
                                  createVNode("p", { class: "text-sm text-gray-600" }, "+91 9886178611")
                                ])
                              ])
                            ]),
                            createVNode("a", {
                              href: "mailto:swapnanarendra63@yahoo.com",
                              class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                            }, [
                              createVNode("div", { class: "flex items-center gap-4" }, [
                                createVNode("div", { class: "p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors" }, [
                                  createVNode("i", { class: "ri-mail-fill" })
                                ]),
                                createVNode("div", null, [
                                  createVNode("h6", { class: "font-bold text-gray-800" }, "Email"),
                                  createVNode("p", { class: "text-sm text-gray-600 break-all" }, "swapnanarendra63@yahoo.com")
                                ])
                              ])
                            ])
                          ])
                        ])
                      ]),
                      _: 1
                    }),
                    createVNode("div", { class: "mt-12 relative rounded-2xl overflow-hidden h-64 md:h-80 shadow-inner group" }, [
                      createVNode("img", {
                        class: "absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105",
                        src: "/assets/images/stock/ams-map.webp",
                        alt: "Office Location"
                      }),
                      createVNode("div", { class: "absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" }),
                      createVNode("a", {
                        href: "https://maps.google.com",
                        target: "_blank",
                        class: "absolute bottom-6 right-6 bg-white px-6 py-3 rounded-full shadow-lg font-bold text-gray-800 flex items-center gap-2 hover:bg-gray-50 transition-colors"
                      }, [
                        createVNode("i", { class: "ri-external-link-line" }),
                        createTextVNode(" View on Google Maps ")
                      ])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(PageLayout, {
                title: "Get in Touch",
                items: [{ name: "Contact Us", route: "contact" }]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$5, { reverse: "" }, {
                    article: withCtx(() => [
                      createVNode("div", { class: "bg-white p-6 rounded-2xl shadow-sm border border-gray-100" }, [
                        createVNode("h3", { class: "text-2xl font-bold text-gray-800 mb-6" }, "Send us a Message"),
                        createVNode(_sfc_main$1)
                      ])
                    ]),
                    aside: withCtx(() => [
                      createVNode("div", { class: "flex flex-col gap-6" }, [
                        createVNode("div", { class: "card overflow-hidden border-none shadow-md" }, [
                          createVNode("h5", { class: "card-header with-icon highlight bg-arsenic-700 text-white p-4 flex items-center gap-2" }, [
                            createVNode("i", { class: "ri-user-star-fill text-xl" }),
                            createTextVNode(" Office Bearers ")
                          ]),
                          createVNode("div", { class: "p-5 bg-white" }, [
                            createVNode("div", { class: "space-y-4" }, [
                              (openBlock(), createBlock(Fragment, null, renderList(officeBearers, (person) => {
                                return createVNode("div", {
                                  key: person.role,
                                  class: "border-b border-gray-50 pb-2 last:border-0"
                                }, [
                                  createVNode("p", { class: "text-xs uppercase tracking-wider text-gray-400 font-bold" }, toDisplayString(person.role), 1),
                                  createVNode("p", { class: "text-arsenic-600 font-medium" }, toDisplayString(person.name), 1)
                                ]);
                              }), 64)),
                              createVNode("div", null, [
                                createVNode("p", { class: "text-xs uppercase tracking-wider text-gray-400 font-bold" }, "Executive Members"),
                                createVNode("p", { class: "text-arsenic-600 font-medium" }, "Dr. Lakshmi Prasanna, Dr. Sangita Sohi")
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "grid grid-cols-1 gap-4" }, [
                          createVNode("div", { class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all" }, [
                            createVNode("div", { class: "flex items-start gap-4" }, [
                              createVNode("div", { class: "p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors" }, [
                                createVNode("i", { class: "ri-map-pin-2-fill" })
                              ]),
                              createVNode("div", null, [
                                createVNode("h6", { class: "font-bold text-gray-800" }, "Office Address"),
                                createVNode("p", { class: "text-sm text-gray-600 leading-relaxed" }, "Plot No 159, Road No 10, Jubilee Hills, Hyderabad - 500033, Telangana")
                              ])
                            ])
                          ]),
                          createVNode("a", {
                            href: "tel:+919886178611",
                            class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                          }, [
                            createVNode("div", { class: "flex items-center gap-4" }, [
                              createVNode("div", { class: "p-3 bg-green-50 text-green-600 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors" }, [
                                createVNode("i", { class: "ri-phone-fill" })
                              ]),
                              createVNode("div", null, [
                                createVNode("h6", { class: "font-bold text-gray-800" }, "Phone"),
                                createVNode("p", { class: "text-sm text-gray-600" }, "+91 9886178611")
                              ])
                            ])
                          ]),
                          createVNode("a", {
                            href: "mailto:swapnanarendra63@yahoo.com",
                            class: "group p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
                          }, [
                            createVNode("div", { class: "flex items-center gap-4" }, [
                              createVNode("div", { class: "p-3 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors" }, [
                                createVNode("i", { class: "ri-mail-fill" })
                              ]),
                              createVNode("div", null, [
                                createVNode("h6", { class: "font-bold text-gray-800" }, "Email"),
                                createVNode("p", { class: "text-sm text-gray-600 break-all" }, "swapnanarendra63@yahoo.com")
                              ])
                            ])
                          ])
                        ])
                      ])
                    ]),
                    _: 1
                  }),
                  createVNode("div", { class: "mt-12 relative rounded-2xl overflow-hidden h-64 md:h-80 shadow-inner group" }, [
                    createVNode("img", {
                      class: "absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105",
                      src: "/assets/images/stock/ams-map.webp",
                      alt: "Office Location"
                    }),
                    createVNode("div", { class: "absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" }),
                    createVNode("a", {
                      href: "https://maps.google.com",
                      target: "_blank",
                      class: "absolute bottom-6 right-6 bg-white px-6 py-3 rounded-full shadow-lg font-bold text-gray-800 flex items-center gap-2 hover:bg-gray-50 transition-colors"
                    }, [
                      createVNode("i", { class: "ri-external-link-line" }),
                      createTextVNode(" View on Google Maps ")
                    ])
                  ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/contact.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
