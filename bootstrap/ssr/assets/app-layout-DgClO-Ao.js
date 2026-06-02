import { unref, mergeProps, withCtx, renderSlot, useSSRContext, computed, createVNode, ref, watch, createTextVNode } from "vue";
import { ssrRenderComponent, ssrRenderSlot, ssrRenderAttrs, ssrRenderClass } from "vue/server-renderer";
import { Link } from "@inertiajs/vue3";
import { useBreakpoints, breakpointsTailwind } from "@vueuse/core";
import { useForwardPropsEmits, DialogRoot, DialogTrigger, DialogPortal, DialogContent, DialogOverlay, Primitive } from "radix-vue";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
import { cva } from "class-variance-authority";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main$a = {
  __name: "sheet",
  __ssrInlineRender: true,
  props: {
    open: { type: Boolean, required: false },
    defaultOpen: { type: Boolean, required: false },
    modal: { type: Boolean, required: false }
  },
  emits: ["update:open"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const forwarded = useForwardPropsEmits(props, emits);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogRoot), mergeProps(unref(forwarded), _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "default")
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/sheet/sheet.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const _sfc_main$9 = {
  __name: "sheet-trigger",
  __ssrInlineRender: true,
  props: {
    asChild: { type: Boolean, required: false },
    as: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogTrigger), mergeProps(props, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "default")
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/sheet/sheet-trigger.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const _sfc_main$8 = /* @__PURE__ */ Object.assign({
  inheritAttrs: false
}, {
  __name: "sheet-content",
  __ssrInlineRender: true,
  props: {
    class: { type: null, required: false },
    side: { type: null, required: false },
    forceMount: { type: Boolean, required: false },
    trapFocus: { type: Boolean, required: false },
    disableOutsidePointerEvents: { type: Boolean, required: false },
    asChild: { type: Boolean, required: false },
    as: { type: null, required: false }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const delegatedProps = computed(() => {
      const { class: _, side, ...delegated } = props;
      return delegated;
    });
    const forwarded = useForwardPropsEmits(delegatedProps, emits);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogPortal), mergeProps({ to: "#dialogs" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "overlay", {}, null, _push2, _parent2, _scopeId);
            _push2(ssrRenderComponent(unref(DialogContent), mergeProps({
              class: ["sheet-wrapper", props.class]
            }, { ...unref(forwarded), ..._ctx.$attrs }), {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push3, _parent3, _scopeId2);
                } else {
                  return [
                    renderSlot(_ctx.$slots, "default")
                  ];
                }
              }),
              _: 3
            }, _parent2, _scopeId));
          } else {
            return [
              renderSlot(_ctx.$slots, "overlay"),
              createVNode(unref(DialogContent), mergeProps({
                class: ["sheet-wrapper", props.class]
              }, { ...unref(forwarded), ..._ctx.$attrs }), {
                default: withCtx(() => [
                  renderSlot(_ctx.$slots, "default")
                ]),
                _: 3
              }, 16, ["class"])
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/sheet/sheet-content.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const _sfc_main$7 = {
  __name: "sheet-overlay",
  __ssrInlineRender: true,
  props: {
    class: { type: null, required: false }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogOverlay), mergeProps({
        class: ["sheet-overlay", __props.class]
      }, _attrs), null, _parent));
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/sheet/sheet-overlay.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const _sfc_main$6 = {
  __name: "nav-item",
  __ssrInlineRender: true,
  props: {
    href: String
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Link), mergeProps({
        href: _ctx.route(__props.href),
        class: ["nav-item", { active: _ctx.route().current(__props.href) }]
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="truncate"${_scopeId}>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "truncate" }, [
                renderSlot(_ctx.$slots, "default")
              ])
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/nav-item.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = {
  __name: "dropdown",
  __ssrInlineRender: true,
  props: {
    group: {
      type: String,
      required: true
    }
  },
  setup(__props) {
    const show = ref(false);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "dropdown-item" }, _attrs))}><div class="${ssrRenderClass([{ active: _ctx.route().current(__props.group + ".*") }, "dropdown-trigger"])}"><span>`);
      ssrRenderSlot(_ctx.$slots, "title", {}, null, _push, _parent);
      _push(`</span><i class="ri-arrow-drop-down-line"></i></div><div class="${ssrRenderClass([{ hidden: !show.value }, "dropdown-menu"])}">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div>`);
    };
  }
};
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/dropdown.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = {
  __name: "dropdown-item",
  __ssrInlineRender: true,
  props: {
    href: String
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Link), mergeProps({
        class: ["dropdown-link", { active: _ctx.route().current(__props.href) }],
        href: _ctx.route(__props.href)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="truncate"${_scopeId}>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "truncate" }, [
                renderSlot(_ctx.$slots, "default")
              ])
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/dropdown-item.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = {
  __name: "mobile-menu",
  __ssrInlineRender: true,
  setup(__props) {
    const isOpen = ref(false);
    const bp = useBreakpoints(breakpointsTailwind);
    const isDesktop = computed(() => bp.greater("lg").value);
    watch([isDesktop, isOpen], ([desktop, open]) => {
      if (desktop && open) {
        isOpen.value = false;
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(_sfc_main$a), mergeProps({
        open: isOpen.value,
        "onUpdate:open": (value) => isOpen.value = value
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(_sfc_main$9), { "as-child": "" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<button type="button" class="nav-trigger"${_scopeId2}><i class="ri-menu-line"${_scopeId2}></i></button>`);
                } else {
                  return [
                    createVNode("button", {
                      type: "button",
                      class: "nav-trigger"
                    }, [
                      createVNode("i", { class: "ri-menu-line" })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(_sfc_main$8), {
              class: "nav-mobile",
              side: "left"
            }, {
              overlay: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(unref(_sfc_main$7), { class: "nav-overlay" }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(unref(_sfc_main$7), { class: "nav-overlay" })
                  ];
                }
              }),
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="flex h-16 items-center justify-center"${_scopeId2}>`);
                  _push3(ssrRenderComponent(unref(Link), {
                    href: _ctx.route("home")
                  }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<img class="h-12" src="/assets/images/stock/logo.png" alt="Logo"${_scopeId3}>`);
                      } else {
                        return [
                          createVNode("img", {
                            class: "h-12",
                            src: "/assets/images/stock/logo.png",
                            alt: "Logo"
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div><div class="py-4"${_scopeId2}>`);
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "home" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Home`);
                      } else {
                        return [
                          createTextVNode("Home")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "about" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`About Us`);
                      } else {
                        return [
                          createTextVNode("About Us")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "education" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Education`);
                      } else {
                        return [
                          createTextVNode("Education")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "find-doctor" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Find a doctor`);
                      } else {
                        return [
                          createTextVNode("Find a doctor")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "membership" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Membership`);
                      } else {
                        return [
                          createTextVNode("Membership")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$5, { group: "event" }, {
                    title: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Events`);
                      } else {
                        return [
                          createTextVNode("Events")
                        ];
                      }
                    }),
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.ipmt-2024" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` International Postgraduate Medical Training 2024 `);
                            } else {
                              return [
                                createTextVNode(" International Postgraduate Medical Training 2024 ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.orcap" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Online Regional Conference of Asia Pacific `);
                            } else {
                              return [
                                createTextVNode(" Online Regional Conference of Asia Pacific ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.ams-ar" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` AMS Annual Retreat `);
                            } else {
                              return [
                                createTextVNode(" AMS Annual Retreat ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.hcn" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Home Care Nursing `);
                            } else {
                              return [
                                createTextVNode(" Home Care Nursing ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.tpam" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Training of Physicians in Anthroposophic Medicine `);
                            } else {
                              return [
                                createTextVNode(" Training of Physicians in Anthroposophic Medicine ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.rcam" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Regional Conference of Anthroposophic Medicine `);
                            } else {
                              return [
                                createTextVNode(" Regional Conference of Anthroposophic Medicine ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "event.oha-pac" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` One Health Asia - Pacific Anthroposophic Conference `);
                            } else {
                              return [
                                createTextVNode(" One Health Asia - Pacific Anthroposophic Conference ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$4, { href: "event.ipmt-2024" }, {
                            default: withCtx(() => [
                              createTextVNode(" International Postgraduate Medical Training 2024 ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.orcap" }, {
                            default: withCtx(() => [
                              createTextVNode(" Online Regional Conference of Asia Pacific ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.ams-ar" }, {
                            default: withCtx(() => [
                              createTextVNode(" AMS Annual Retreat ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.hcn" }, {
                            default: withCtx(() => [
                              createTextVNode(" Home Care Nursing ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.tpam" }, {
                            default: withCtx(() => [
                              createTextVNode(" Training of Physicians in Anthroposophic Medicine ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.rcam" }, {
                            default: withCtx(() => [
                              createTextVNode(" Regional Conference of Anthroposophic Medicine ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.oha-pac" }, {
                            default: withCtx(() => [
                              createTextVNode(" One Health Asia - Pacific Anthroposophic Conference ")
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$5, { group: "faculty" }, {
                    title: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Faculty`);
                      } else {
                        return [
                          createTextVNode("Faculty")
                        ];
                      }
                    }),
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "faculty.ipmt" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`IPMT`);
                            } else {
                              return [
                                createTextVNode("IPMT")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$4, { href: "faculty.mentors" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`Mentors`);
                            } else {
                              return [
                                createTextVNode("Mentors")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$4, { href: "faculty.ipmt" }, {
                            default: withCtx(() => [
                              createTextVNode("IPMT")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "faculty.mentors" }, {
                            default: withCtx(() => [
                              createTextVNode("Mentors")
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "gallery" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Gallery`);
                      } else {
                        return [
                          createTextVNode("Gallery")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(ssrRenderComponent(_sfc_main$6, { href: "contact" }, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`Contact Us`);
                      } else {
                        return [
                          createTextVNode("Contact Us")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "flex h-16 items-center justify-center" }, [
                      createVNode(unref(Link), {
                        href: _ctx.route("home")
                      }, {
                        default: withCtx(() => [
                          createVNode("img", {
                            class: "h-12",
                            src: "/assets/images/stock/logo.png",
                            alt: "Logo"
                          })
                        ]),
                        _: 1
                      }, 8, ["href"])
                    ]),
                    createVNode("div", { class: "py-4" }, [
                      createVNode(_sfc_main$6, { href: "home" }, {
                        default: withCtx(() => [
                          createTextVNode("Home")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$6, { href: "about" }, {
                        default: withCtx(() => [
                          createTextVNode("About Us")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$6, { href: "education" }, {
                        default: withCtx(() => [
                          createTextVNode("Education")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$6, { href: "find-doctor" }, {
                        default: withCtx(() => [
                          createTextVNode("Find a doctor")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$6, { href: "membership" }, {
                        default: withCtx(() => [
                          createTextVNode("Membership")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$5, { group: "event" }, {
                        title: withCtx(() => [
                          createTextVNode("Events")
                        ]),
                        default: withCtx(() => [
                          createVNode(_sfc_main$4, { href: "event.ipmt-2024" }, {
                            default: withCtx(() => [
                              createTextVNode(" International Postgraduate Medical Training 2024 ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.orcap" }, {
                            default: withCtx(() => [
                              createTextVNode(" Online Regional Conference of Asia Pacific ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.ams-ar" }, {
                            default: withCtx(() => [
                              createTextVNode(" AMS Annual Retreat ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.hcn" }, {
                            default: withCtx(() => [
                              createTextVNode(" Home Care Nursing ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.tpam" }, {
                            default: withCtx(() => [
                              createTextVNode(" Training of Physicians in Anthroposophic Medicine ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.rcam" }, {
                            default: withCtx(() => [
                              createTextVNode(" Regional Conference of Anthroposophic Medicine ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "event.oha-pac" }, {
                            default: withCtx(() => [
                              createTextVNode(" One Health Asia - Pacific Anthroposophic Conference ")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$5, { group: "faculty" }, {
                        title: withCtx(() => [
                          createTextVNode("Faculty")
                        ]),
                        default: withCtx(() => [
                          createVNode(_sfc_main$4, { href: "faculty.ipmt" }, {
                            default: withCtx(() => [
                              createTextVNode("IPMT")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$4, { href: "faculty.mentors" }, {
                            default: withCtx(() => [
                              createTextVNode("Mentors")
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$6, { href: "gallery" }, {
                        default: withCtx(() => [
                          createTextVNode("Gallery")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$6, { href: "contact" }, {
                        default: withCtx(() => [
                          createTextVNode("Contact Us")
                        ]),
                        _: 1
                      })
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(_sfc_main$9), { "as-child": "" }, {
                default: withCtx(() => [
                  createVNode("button", {
                    type: "button",
                    class: "nav-trigger"
                  }, [
                    createVNode("i", { class: "ri-menu-line" })
                  ])
                ]),
                _: 1
              }),
              createVNode(unref(_sfc_main$8), {
                class: "nav-mobile",
                side: "left"
              }, {
                overlay: withCtx(() => [
                  createVNode(unref(_sfc_main$7), { class: "nav-overlay" })
                ]),
                default: withCtx(() => [
                  createVNode("div", { class: "flex h-16 items-center justify-center" }, [
                    createVNode(unref(Link), {
                      href: _ctx.route("home")
                    }, {
                      default: withCtx(() => [
                        createVNode("img", {
                          class: "h-12",
                          src: "/assets/images/stock/logo.png",
                          alt: "Logo"
                        })
                      ]),
                      _: 1
                    }, 8, ["href"])
                  ]),
                  createVNode("div", { class: "py-4" }, [
                    createVNode(_sfc_main$6, { href: "home" }, {
                      default: withCtx(() => [
                        createTextVNode("Home")
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$6, { href: "about" }, {
                      default: withCtx(() => [
                        createTextVNode("About Us")
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$6, { href: "education" }, {
                      default: withCtx(() => [
                        createTextVNode("Education")
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$6, { href: "find-doctor" }, {
                      default: withCtx(() => [
                        createTextVNode("Find a doctor")
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$6, { href: "membership" }, {
                      default: withCtx(() => [
                        createTextVNode("Membership")
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$5, { group: "event" }, {
                      title: withCtx(() => [
                        createTextVNode("Events")
                      ]),
                      default: withCtx(() => [
                        createVNode(_sfc_main$4, { href: "event.ipmt-2024" }, {
                          default: withCtx(() => [
                            createTextVNode(" International Postgraduate Medical Training 2024 ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "event.orcap" }, {
                          default: withCtx(() => [
                            createTextVNode(" Online Regional Conference of Asia Pacific ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "event.ams-ar" }, {
                          default: withCtx(() => [
                            createTextVNode(" AMS Annual Retreat ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "event.hcn" }, {
                          default: withCtx(() => [
                            createTextVNode(" Home Care Nursing ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "event.tpam" }, {
                          default: withCtx(() => [
                            createTextVNode(" Training of Physicians in Anthroposophic Medicine ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "event.rcam" }, {
                          default: withCtx(() => [
                            createTextVNode(" Regional Conference of Anthroposophic Medicine ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "event.oha-pac" }, {
                          default: withCtx(() => [
                            createTextVNode(" One Health Asia - Pacific Anthroposophic Conference ")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$5, { group: "faculty" }, {
                      title: withCtx(() => [
                        createTextVNode("Faculty")
                      ]),
                      default: withCtx(() => [
                        createVNode(_sfc_main$4, { href: "faculty.ipmt" }, {
                          default: withCtx(() => [
                            createTextVNode("IPMT")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$4, { href: "faculty.mentors" }, {
                          default: withCtx(() => [
                            createTextVNode("Mentors")
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$6, { href: "gallery" }, {
                      default: withCtx(() => [
                        createTextVNode("Gallery")
                      ]),
                      _: 1
                    }),
                    createVNode(_sfc_main$6, { href: "contact" }, {
                      default: withCtx(() => [
                        createTextVNode("Contact Us")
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
      }, _parent));
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/partials/mobile-menu.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const cn = (...classes) => twMerge(clsx(classes));
const buttonVariants = cva("btn", {
  variants: {
    variant: {
      primary: "btn-primary",
      secondary: "btn-secondary",
      tertiary: "btn-tertiary",
      ghost: "btn-ghost"
    },
    size: {
      sm: "btn-sm",
      xl: "btn-xl",
      icon: "btn-icon"
    },
    outlined: {
      true: "btn-outlined"
    },
    rounded: {
      true: "btn-rounded"
    }
  },
  defaultVariants: {
    variant: "primary"
  }
});
const _sfc_main$2 = {
  __name: "button",
  __ssrInlineRender: true,
  props: {
    variant: {
      type: String,
      default: "primary"
    },
    size: {
      type: null,
      required: false,
      default: "md"
    },
    outlined: {
      type: Boolean,
      default: false
    },
    rounded: {
      type: Boolean,
      default: false
    },
    class: {
      type: String,
      default: ""
    },
    asChild: {
      type: Boolean,
      required: false
    },
    as: {
      type: null,
      required: false,
      default: "button"
    }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(Primitive), mergeProps({
        as: __props.as,
        "as-child": __props.asChild,
        class: unref(cn)(unref(buttonVariants)({ variant: __props.variant, size: __props.size, outlined: __props.outlined, rounded: __props.rounded }), props.class)
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
          } else {
            return [
              renderSlot(_ctx.$slots, "default")
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/button.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "navigation",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<nav${ssrRenderAttrs(mergeProps({ class: "navigation" }, _attrs))}><div class="container nav-wrap"><div class="nav-head">`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("home")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<img class="nav-logo" src="/assets/images/stock/logo.png" alt="Logo"${_scopeId}>`);
          } else {
            return [
              createVNode("img", {
                class: "nav-logo",
                src: "/assets/images/stock/logo.png",
                alt: "Logo"
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
      _push(`</div><div class="nav-main">`);
      _push(ssrRenderComponent(_sfc_main$6, { href: "home" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Home`);
          } else {
            return [
              createTextVNode("Home")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$6, { href: "about" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`About Us`);
          } else {
            return [
              createTextVNode("About Us")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$6, { href: "gallery" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Gallery`);
          } else {
            return [
              createTextVNode("Gallery")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$6, { href: "contact" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Contact Us`);
          } else {
            return [
              createTextVNode("Contact Us")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$5, { group: "event" }, {
        title: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Events`);
          } else {
            return [
              createTextVNode("Events")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.ipmt-2024" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` International Postgraduate Medical Training 2024 `);
                } else {
                  return [
                    createTextVNode(" International Postgraduate Medical Training 2024 ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.orcap" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Online Regional Conference of Asia Pacific `);
                } else {
                  return [
                    createTextVNode(" Online Regional Conference of Asia Pacific ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.ams-ar" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` AMS Annual Retreat `);
                } else {
                  return [
                    createTextVNode(" AMS Annual Retreat ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.hcn" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Home Care Nursing `);
                } else {
                  return [
                    createTextVNode(" Home Care Nursing ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.tpam" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Training of Physicians in Anthroposophic Medicine `);
                } else {
                  return [
                    createTextVNode(" Training of Physicians in Anthroposophic Medicine ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.rcam" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Regional Conference of Anthroposophic Medicine `);
                } else {
                  return [
                    createTextVNode(" Regional Conference of Anthroposophic Medicine ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "event.oha-pac" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` One Health Asia - Pacific Anthroposophic Conference `);
                } else {
                  return [
                    createTextVNode(" One Health Asia - Pacific Anthroposophic Conference ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$4, { href: "event.ipmt-2024" }, {
                default: withCtx(() => [
                  createTextVNode(" International Postgraduate Medical Training 2024 ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "event.orcap" }, {
                default: withCtx(() => [
                  createTextVNode(" Online Regional Conference of Asia Pacific ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "event.ams-ar" }, {
                default: withCtx(() => [
                  createTextVNode(" AMS Annual Retreat ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "event.hcn" }, {
                default: withCtx(() => [
                  createTextVNode(" Home Care Nursing ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "event.tpam" }, {
                default: withCtx(() => [
                  createTextVNode(" Training of Physicians in Anthroposophic Medicine ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "event.rcam" }, {
                default: withCtx(() => [
                  createTextVNode(" Regional Conference of Anthroposophic Medicine ")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "event.oha-pac" }, {
                default: withCtx(() => [
                  createTextVNode(" One Health Asia - Pacific Anthroposophic Conference ")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$5, { group: "faculty" }, {
        title: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Faculty`);
          } else {
            return [
              createTextVNode("Faculty")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$4, { href: "faculty.ipmt" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`IPMT`);
                } else {
                  return [
                    createTextVNode("IPMT")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(ssrRenderComponent(_sfc_main$4, { href: "faculty.mentors" }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Mentors`);
                } else {
                  return [
                    createTextVNode("Mentors")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$4, { href: "faculty.ipmt" }, {
                default: withCtx(() => [
                  createTextVNode("IPMT")
                ]),
                _: 1
              }),
              createVNode(_sfc_main$4, { href: "faculty.mentors" }, {
                default: withCtx(() => [
                  createTextVNode("Mentors")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_sfc_main$2, {
        class: "lg:ml-5",
        size: "xl",
        asChild: ""
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("membership")
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`Membership`);
                } else {
                  return [
                    createTextVNode("Membership")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(Link), {
                href: _ctx.route("membership")
              }, {
                default: withCtx(() => [
                  createTextVNode("Membership")
                ]),
                _: 1
              }, 8, ["href"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></nav>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/partials/navigation.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "app-layout",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
      _push(`<div class="fixed-side-actions" data-v-5d6be403><a href="tel:+919886178611" class="side-btn phone" title="Call Us" data-v-5d6be403><i class="ri-phone-line" data-v-5d6be403></i></a><a href="https://wa.me/919886178611" target="_blank" class="side-btn whatsapp" title="WhatsApp Us" data-v-5d6be403><i class="ri-whatsapp-line" data-v-5d6be403></i></a>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("about"),
        class: "side-btn specialists",
        title: "View Specialists"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<i class="ri-user-heart-line" data-v-5d6be403${_scopeId}></i>`);
          } else {
            return [
              createVNode("i", { class: "ri-user-heart-line" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><main class="wrapper" data-v-5d6be403>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main><footer class="footer" data-v-5d6be403><div class="footer-top" data-v-5d6be403><div class="container grid max-lg:auto-rows-min lg:grid-cols-3 gap-8 lg:gap-4" data-v-5d6be403><div class="lg:col-span-2 space-y-4" data-v-5d6be403><div class="widget" data-v-5d6be403><div class="widget-icon" data-v-5d6be403><i class="ri-map-pin-2-line" data-v-5d6be403></i></div><div class="widget-content" data-v-5d6be403><p class="widget-title" data-v-5d6be403> Office Address </p><span class="widget-body" data-v-5d6be403> Plot No. 159, Road No. 10, Jubilee Hills, Hyderabad - 500033, Telangana </span></div></div><div class="widget" data-v-5d6be403><div class="widget-icon" data-v-5d6be403><i class="ri-mail-line" data-v-5d6be403></i></div><div class="widget-content" data-v-5d6be403><p class="widget-title" data-v-5d6be403> Mail Us </p><a class="widget-body" href="mailto:swapnanarendra63@yahoo.com" data-v-5d6be403> swapnanarendra63@yahoo.com </a></div></div><div class="widget" data-v-5d6be403><div class="widget-icon" data-v-5d6be403><i class="ri-phone-line" data-v-5d6be403></i></div><div class="widget-content" data-v-5d6be403><p class="widget-title" data-v-5d6be403> Call Us </p><a class="widget-body" href="tel:+919886178611" data-v-5d6be403> +91 98861 78611 </a></div></div></div><div class="lg:col-span-1 flex gap-4" data-v-5d6be403><div class="flex-1" data-v-5d6be403><h6 class="text-white uppercase" data-v-5d6be403>Extras</h6><div class="footer-links" data-v-5d6be403>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("medicine")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Anthroposophic Medicine `);
          } else {
            return [
              createTextVNode(" Anthroposophic Medicine ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("ipmt")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` IPMT `);
          } else {
            return [
              createTextVNode(" IPMT ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("groups")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Groups `);
          } else {
            return [
              createTextVNode(" Groups ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("links")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Useful Links `);
          } else {
            return [
              createTextVNode(" Useful Links ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a href="https://pages.razorpay.com/amsindia" target="_blank" data-v-5d6be403> Payments </a></div></div><div class="flex-1" data-v-5d6be403><h6 class="text-white uppercase" data-v-5d6be403>Legal</h6><div class="footer-links" data-v-5d6be403>`);
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("terms")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Terms &amp; Conditions `);
          } else {
            return [
              createTextVNode(" Terms & Conditions ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("privacy")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Privacy Policy `);
          } else {
            return [
              createTextVNode(" Privacy Policy ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(unref(Link), {
        href: _ctx.route("refund")
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(` Refund Policy `);
          } else {
            return [
              createTextVNode(" Refund Policy ")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></div></div></div><div class="footer-bottom" data-v-5d6be403><div class="container" data-v-5d6be403><p data-v-5d6be403>Copyright © 2024. All Rights Reserved.</p><span data-v-5d6be403><span class="text-fern-400" data-v-5d6be403>AMS India</span> 🞄 Anthroposophic Medical Society India </span></div></div></footer><div id="dialogs" data-v-5d6be403></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/app-layout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const AppLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-5d6be403"]]);
export {
  AppLayout as A,
  _sfc_main$2 as _,
  buttonVariants as b,
  cn as c
};
