import { unref, mergeProps, withCtx, renderSlot, useSSRContext, computed, createVNode, ref, onMounted, createTextVNode, toDisplayString, createBlock, openBlock, Fragment, renderList, createCommentVNode, withModifiers } from "vue";
import { ssrRenderComponent, ssrRenderSlot, ssrRenderAttrs, ssrRenderList, ssrRenderAttr, ssrInterpolate } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { c as cn, _ as _sfc_main$b, A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$c } from "./article-CdDmsPBJ.js";
import { useForwardPropsEmits, DialogRoot, useForwardProps, DialogTitle, DialogDescription, DialogPortal, DialogOverlay, DialogContent } from "radix-vue";
import clsx from "clsx";
import { createInjectionState } from "@vueuse/core";
import emblaCarouselVue from "embla-carousel-vue";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main$a = {
  __name: "dialog",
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/dialog/dialog.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const _sfc_main$9 = {
  __name: "dialog-title",
  __ssrInlineRender: true,
  props: {
    asChild: { type: Boolean, required: false },
    as: { type: null, required: false },
    class: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    const delegatedProps = computed(() => {
      const { class: _, ...delegated } = props;
      return delegated;
    });
    const forwardedProps = useForwardProps(delegatedProps);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogTitle), mergeProps(unref(forwardedProps), {
        class: unref(clsx)("dialog-title", props.class)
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
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/dialog/dialog-title.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const _sfc_main$8 = {
  __name: "dialog-description",
  __ssrInlineRender: true,
  props: {
    asChild: { type: Boolean, required: false },
    as: { type: null, required: false },
    class: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    const delegatedProps = computed(() => {
      const { class: _, ...delegated } = props;
      return delegated;
    });
    const forwardedProps = useForwardProps(delegatedProps);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogDescription), mergeProps(unref(forwardedProps), {
        class: props.class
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
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/dialog/dialog-description.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const _sfc_main$7 = {
  __name: "dialog-content",
  __ssrInlineRender: true,
  props: {
    forceMount: { type: Boolean, required: false },
    trapFocus: { type: Boolean, required: false },
    disableOutsidePointerEvents: { type: Boolean, required: false },
    asChild: { type: Boolean, required: false },
    as: { type: null, required: false },
    class: { type: null, required: false }
  },
  emits: [
    "escapeKeyDown",
    "pointerDownOutside",
    "focusOutside",
    "interactOutside",
    "openAutoFocus",
    "closeAutoFocus",
    "click:overlay"
  ],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const delegatedProps = computed(() => {
      const { class: _, ...delegated } = props;
      return delegated;
    });
    const forwarded = useForwardPropsEmits(delegatedProps, emits);
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(DialogPortal), mergeProps({ to: "#dialogs" }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(DialogOverlay), {
              class: "dialog-overlay",
              onClick: ($event) => _ctx.$emit("click:overlay")
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(DialogContent), mergeProps(unref(forwarded), { class: "dialog" }), {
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
              createVNode(unref(DialogOverlay), {
                class: "dialog-overlay",
                onClick: ($event) => _ctx.$emit("click:overlay")
              }, null, 8, ["onClick"]),
              createVNode(unref(DialogContent), mergeProps(unref(forwarded), { class: "dialog" }), {
                default: withCtx(() => [
                  renderSlot(_ctx.$slots, "default")
                ]),
                _: 3
              }, 16)
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
};
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/dialog/dialog-content.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const [useProvideCarousel, useInjectCarousel] = createInjectionState(
  ({ opts, orientation, plugins }, emits) => {
    const [emblaNode, emblaApi] = emblaCarouselVue(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y"
      },
      plugins
    );
    function scrollPrev() {
      var _a;
      (_a = emblaApi.value) == null ? void 0 : _a.scrollPrev();
    }
    function scrollNext() {
      var _a;
      (_a = emblaApi.value) == null ? void 0 : _a.scrollNext();
    }
    const canScrollNext = ref(false);
    const canScrollPrev = ref(false);
    const selectedScrollSnap = ref(0);
    function onSelect(api) {
      canScrollNext.value = (api == null ? void 0 : api.canScrollNext()) || false;
      canScrollPrev.value = (api == null ? void 0 : api.canScrollPrev()) || false;
      selectedScrollSnap.value = (api == null ? void 0 : api.selectedScrollSnap()) || 0;
    }
    onMounted(() => {
      var _a, _b, _c;
      if (!emblaApi.value) return;
      (_a = emblaApi.value) == null ? void 0 : _a.on("init", onSelect);
      (_b = emblaApi.value) == null ? void 0 : _b.on("reInit", onSelect);
      (_c = emblaApi.value) == null ? void 0 : _c.on("select", onSelect);
      emits("init-api", emblaApi.value);
    });
    return {
      carouselRef: emblaNode,
      carouselApi: emblaApi,
      selectedScrollSnap,
      canScrollPrev,
      canScrollNext,
      scrollPrev,
      scrollNext,
      orientation
    };
  }
);
function useCarousel() {
  const carouselState = useInjectCarousel();
  if (!carouselState)
    throw new Error("useCarousel must be used within a <Carousel />");
  return carouselState;
}
const _sfc_main$6 = {
  __name: "carousel",
  __ssrInlineRender: true,
  props: {
    opts: { type: null, required: false },
    plugins: { type: null, required: false },
    orientation: { type: String, required: false, default: "horizontal" },
    class: { type: null, required: false }
  },
  emits: ["init-api"],
  setup(__props, { expose: __expose, emit: __emit }) {
    const props = __props;
    const emits = __emit;
    const {
      selectedScrollSnap,
      canScrollNext,
      canScrollPrev,
      carouselApi,
      carouselRef,
      orientation,
      scrollNext,
      scrollPrev
    } = useProvideCarousel(props, emits);
    __expose({
      selectedScrollSnap,
      canScrollNext,
      canScrollPrev,
      carouselApi,
      carouselRef,
      orientation,
      scrollNext,
      scrollPrev
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: unref(cn)("relative", props.class),
        role: "region",
        "aria-roledescription": "carousel",
        tabindex: "0"
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {
        selectedScrollSnap: unref(selectedScrollSnap),
        canScrollNext: unref(canScrollNext),
        canScrollPrev: unref(canScrollPrev),
        carouselApi: unref(carouselApi),
        carouselRef: unref(carouselRef),
        orientation: unref(orientation),
        scrollNext: unref(scrollNext),
        scrollPrev: unref(scrollPrev)
      }, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/carousel/carousel.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = /* @__PURE__ */ Object.assign({
  inheritAttrs: false
}, {
  __name: "content",
  __ssrInlineRender: true,
  props: {
    class: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    const { carouselRef } = useCarousel();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "carouselRef",
        ref: carouselRef,
        class: "carousel"
      }, _attrs))}><div${ssrRenderAttrs(mergeProps({
        class: unref(cn)("carousel-wrapper", props.class)
      }, _ctx.$attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/carousel/content.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = {
  __name: "item",
  __ssrInlineRender: true,
  props: {
    class: { type: null, required: false }
  },
  setup(__props) {
    const props = __props;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        role: "group",
        "aria-roledescription": "slide",
        class: unref(cn)("carousel-item", props.class)
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
};
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/carousel/item.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = {
  __name: "previous",
  __ssrInlineRender: true,
  props: {
    class: { type: null, required: false },
    variant: { type: [String, null], default: "ghost" }
  },
  setup(__props) {
    const props = __props;
    const variant = computed(() => ({
      ghost: "btn-ghost",
      tertiary: "btn-tertiary"
    })[props.variant]);
    const { canScrollPrev, scrollPrev } = useCarousel();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: unref(cn)("btn btn-sm btn-rounded", variant.value, props.class),
        disabled: !unref(canScrollPrev),
        "aria-label": "previous"
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</button>`);
    };
  }
};
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/carousel/previous.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = {
  __name: "next",
  __ssrInlineRender: true,
  props: {
    class: { type: null, required: false },
    variant: { type: [String, null], default: "ghost" }
  },
  setup(__props) {
    const props = __props;
    const variant = computed(() => ({
      ghost: "btn-ghost",
      tertiary: "btn-tertiary"
    })[props.variant]);
    const { canScrollNext, scrollNext } = useCarousel();
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<button${ssrRenderAttrs(mergeProps({
        type: "button",
        class: unref(cn)("btn btn-sm btn-rounded", variant.value, props.class),
        disabled: !unref(canScrollNext),
        "aria-label": "next"
      }, _attrs))}>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</button>`);
    };
  }
};
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/ui/carousel/next.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = {
  __name: "lightbox",
  __ssrInlineRender: true,
  props: {
    images: {
      type: Array,
      required: true
    }
  },
  setup(__props) {
    const visible = ref(false);
    const index = ref(0);
    const show = (i) => {
      index.value = i;
      visible.value = true;
    };
    const hide = () => {
      visible.value = false;
      index.value = 0;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(_sfc_main$a), mergeProps({ open: visible.value }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="gallery"${_scopeId}>`);
            if (__props.images.length > 0) {
              _push2(`<!--[-->`);
              ssrRenderList(__props.images, (img, i) => {
                _push2(`<div class="gallery-item"${_scopeId}><img${ssrRenderAttr("src", img.src)}${_scopeId}></div>`);
              });
              _push2(`<!--]-->`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
            _push2(ssrRenderComponent(unref(_sfc_main$7), { "onClick:overlay": hide }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<div class="dialog-wrapper"${_scopeId2}>`);
                  _push3(ssrRenderComponent(unref(_sfc_main$6), {
                    opts: { loop: true, startIndex: index.value },
                    orientation: "horizontal",
                    class: "size-full"
                  }, {
                    default: withCtx(({ selectedScrollSnap }, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="dialog-header"${_scopeId3}><div${_scopeId3}>`);
                        _push4(ssrRenderComponent(unref(_sfc_main$9), {
                          class: "dialog-title",
                          as: "span"
                        }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`${ssrInterpolate(__props.images[selectedScrollSnap].title)}`);
                            } else {
                              return [
                                createTextVNode(toDisplayString(__props.images[selectedScrollSnap].title), 1)
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(unref(_sfc_main$8), { as: "span" }, null, _parent4, _scopeId3));
                        _push4(`</div><div class="dialog-nav"${_scopeId3}>`);
                        _push4(ssrRenderComponent(unref(_sfc_main$3), { class: "dialog-nav-btn" }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<i class="ri-arrow-left-s-line"${_scopeId4}></i>`);
                            } else {
                              return [
                                createVNode("i", { class: "ri-arrow-left-s-line" })
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(unref(_sfc_main$2), { class: "dialog-nav-btn" }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<i class="ri-arrow-right-s-line"${_scopeId4}></i>`);
                            } else {
                              return [
                                createVNode("i", { class: "ri-arrow-right-s-line" })
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$b, {
                          class: "dialog-nav-btn",
                          onClick: hide,
                          variant: "ghost",
                          size: "icon",
                          rounded: ""
                        }, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<i class="ri-close-line"${_scopeId4}></i>`);
                            } else {
                              return [
                                createVNode("i", { class: "ri-close-line" })
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                        _push4(`</div></div>`);
                        _push4(ssrRenderComponent(unref(_sfc_main$5), null, {
                          default: withCtx((_3, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<!--[-->`);
                              ssrRenderList(__props.images, (img) => {
                                _push5(ssrRenderComponent(unref(_sfc_main$4), null, {
                                  default: withCtx((_4, _push6, _parent6, _scopeId5) => {
                                    if (_push6) {
                                      _push6(`<img${ssrRenderAttr("src", img.src)}${_scopeId5}>`);
                                    } else {
                                      return [
                                        createVNode("img", {
                                          src: img.src
                                        }, null, 8, ["src"])
                                      ];
                                    }
                                  }),
                                  _: 2
                                }, _parent5, _scopeId4));
                              });
                              _push5(`<!--]-->`);
                            } else {
                              return [
                                (openBlock(true), createBlock(Fragment, null, renderList(__props.images, (img) => {
                                  return openBlock(), createBlock(unref(_sfc_main$4), null, {
                                    default: withCtx(() => [
                                      createVNode("img", {
                                        src: img.src
                                      }, null, 8, ["src"])
                                    ]),
                                    _: 2
                                  }, 1024);
                                }), 256))
                              ];
                            }
                          }),
                          _: 2
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode("div", { class: "dialog-header" }, [
                            createVNode("div", null, [
                              createVNode(unref(_sfc_main$9), {
                                class: "dialog-title",
                                as: "span"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(__props.images[selectedScrollSnap].title), 1)
                                ]),
                                _: 2
                              }, 1024),
                              createVNode(unref(_sfc_main$8), { as: "span" })
                            ]),
                            createVNode("div", { class: "dialog-nav" }, [
                              createVNode(unref(_sfc_main$3), { class: "dialog-nav-btn" }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "ri-arrow-left-s-line" })
                                ]),
                                _: 1
                              }),
                              createVNode(unref(_sfc_main$2), { class: "dialog-nav-btn" }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "ri-arrow-right-s-line" })
                                ]),
                                _: 1
                              }),
                              createVNode(_sfc_main$b, {
                                class: "dialog-nav-btn",
                                onClick: hide,
                                variant: "ghost",
                                size: "icon",
                                rounded: ""
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "ri-close-line" })
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          createVNode(unref(_sfc_main$5), null, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(__props.images, (img) => {
                                return openBlock(), createBlock(unref(_sfc_main$4), null, {
                                  default: withCtx(() => [
                                    createVNode("img", {
                                      src: img.src
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 2
                                }, 1024);
                              }), 256))
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                  _push3(`</div>`);
                } else {
                  return [
                    createVNode("div", { class: "dialog-wrapper" }, [
                      createVNode(unref(_sfc_main$6), {
                        opts: { loop: true, startIndex: index.value },
                        orientation: "horizontal",
                        class: "size-full"
                      }, {
                        default: withCtx(({ selectedScrollSnap }) => [
                          createVNode("div", { class: "dialog-header" }, [
                            createVNode("div", null, [
                              createVNode(unref(_sfc_main$9), {
                                class: "dialog-title",
                                as: "span"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(__props.images[selectedScrollSnap].title), 1)
                                ]),
                                _: 2
                              }, 1024),
                              createVNode(unref(_sfc_main$8), { as: "span" })
                            ]),
                            createVNode("div", { class: "dialog-nav" }, [
                              createVNode(unref(_sfc_main$3), { class: "dialog-nav-btn" }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "ri-arrow-left-s-line" })
                                ]),
                                _: 1
                              }),
                              createVNode(unref(_sfc_main$2), { class: "dialog-nav-btn" }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "ri-arrow-right-s-line" })
                                ]),
                                _: 1
                              }),
                              createVNode(_sfc_main$b, {
                                class: "dialog-nav-btn",
                                onClick: hide,
                                variant: "ghost",
                                size: "icon",
                                rounded: ""
                              }, {
                                default: withCtx(() => [
                                  createVNode("i", { class: "ri-close-line" })
                                ]),
                                _: 1
                              })
                            ])
                          ]),
                          createVNode(unref(_sfc_main$5), null, {
                            default: withCtx(() => [
                              (openBlock(true), createBlock(Fragment, null, renderList(__props.images, (img) => {
                                return openBlock(), createBlock(unref(_sfc_main$4), null, {
                                  default: withCtx(() => [
                                    createVNode("img", {
                                      src: img.src
                                    }, null, 8, ["src"])
                                  ]),
                                  _: 2
                                }, 1024);
                              }), 256))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["opts"])
                    ])
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("div", { class: "gallery" }, [
                __props.images.length > 0 ? (openBlock(true), createBlock(Fragment, { key: 0 }, renderList(__props.images, (img, i) => {
                  return openBlock(), createBlock("div", {
                    class: "gallery-item",
                    onClick: withModifiers(($event) => show(i), ["prevent"])
                  }, [
                    createVNode("img", {
                      src: img.src
                    }, null, 8, ["src"])
                  ], 8, ["onClick"]);
                }), 256)) : createCommentVNode("", true)
              ]),
              createVNode(unref(_sfc_main$7), { "onClick:overlay": hide }, {
                default: withCtx(() => [
                  createVNode("div", { class: "dialog-wrapper" }, [
                    createVNode(unref(_sfc_main$6), {
                      opts: { loop: true, startIndex: index.value },
                      orientation: "horizontal",
                      class: "size-full"
                    }, {
                      default: withCtx(({ selectedScrollSnap }) => [
                        createVNode("div", { class: "dialog-header" }, [
                          createVNode("div", null, [
                            createVNode(unref(_sfc_main$9), {
                              class: "dialog-title",
                              as: "span"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(__props.images[selectedScrollSnap].title), 1)
                              ]),
                              _: 2
                            }, 1024),
                            createVNode(unref(_sfc_main$8), { as: "span" })
                          ]),
                          createVNode("div", { class: "dialog-nav" }, [
                            createVNode(unref(_sfc_main$3), { class: "dialog-nav-btn" }, {
                              default: withCtx(() => [
                                createVNode("i", { class: "ri-arrow-left-s-line" })
                              ]),
                              _: 1
                            }),
                            createVNode(unref(_sfc_main$2), { class: "dialog-nav-btn" }, {
                              default: withCtx(() => [
                                createVNode("i", { class: "ri-arrow-right-s-line" })
                              ]),
                              _: 1
                            }),
                            createVNode(_sfc_main$b, {
                              class: "dialog-nav-btn",
                              onClick: hide,
                              variant: "ghost",
                              size: "icon",
                              rounded: ""
                            }, {
                              default: withCtx(() => [
                                createVNode("i", { class: "ri-close-line" })
                              ]),
                              _: 1
                            })
                          ])
                        ]),
                        createVNode(unref(_sfc_main$5), null, {
                          default: withCtx(() => [
                            (openBlock(true), createBlock(Fragment, null, renderList(__props.images, (img) => {
                              return openBlock(), createBlock(unref(_sfc_main$4), null, {
                                default: withCtx(() => [
                                  createVNode("img", {
                                    src: img.src
                                  }, null, 8, ["src"])
                                ]),
                                _: 2
                              }, 1024);
                            }), 256))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["opts"])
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
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/lightbox.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "gallery",
  __ssrInlineRender: true,
  setup(__props) {
    const images = [
      { src: "/assets/images/gallery/01.webp", title: "Image 1" },
      { src: "/assets/images/gallery/02.webp", title: "Image 2" },
      { src: "/assets/images/gallery/03.webp", title: "Image 3" },
      { src: "/assets/images/gallery/04.webp", title: "Image 4" },
      { src: "/assets/images/gallery/05.webp", title: "Image 5" },
      { src: "/assets/images/gallery/06.webp", title: "Image 6" },
      { src: "/assets/images/gallery/07.webp", title: "Image 7" },
      { src: "/assets/images/gallery/08.webp", title: "Image 8" },
      { src: "/assets/images/gallery/09.webp", title: "Image 9" },
      { src: "/assets/images/gallery/10.webp", title: "Image 10" },
      { src: "/assets/images/gallery/11.webp", title: "Image 11" },
      { src: "/assets/images/gallery/12.webp", title: "Image 12" },
      { src: "/assets/images/gallery/13.webp", title: "Image 13" },
      { src: "/assets/images/gallery/14.webp", title: "Image 14" },
      { src: "/assets/images/gallery/15.webp", title: "Image 15" },
      { src: "/assets/images/gallery/16.webp", title: "Image 16" },
      { src: "/assets/images/gallery/17.webp", title: "Image 17" },
      { src: "/assets/images/gallery/18.webp", title: "Image 18" },
      { src: "/assets/images/gallery/19.webp", title: "Image 19" },
      { src: "/assets/images/gallery/20.webp", title: "Image 20" },
      { src: "/assets/images/gallery/21.webp", title: "Image 21" },
      { src: "/assets/images/gallery/22.webp", title: "Image 22" },
      { src: "/assets/images/gallery/23.webp", title: "Image 23" },
      { src: "/assets/images/gallery/24.webp", title: "Image 24" },
      { src: "/assets/images/gallery/25.webp", title: "Image 25" },
      { src: "/assets/images/gallery/26.webp", title: "Image 26" },
      { src: "/assets/images/gallery/27.webp", title: "Image 27" },
      { src: "/assets/images/gallery/28.webp", title: "Image 28" },
      { src: "/assets/images/gallery/29.webp", title: "Image 29" },
      { src: "/assets/images/gallery/30.webp", title: "Image 30" },
      { src: "/assets/images/gallery/31.webp", title: "Image 31" },
      { src: "/assets/images/gallery/32.webp", title: "Image 32" },
      { src: "/assets/images/gallery/33.webp", title: "Image 33" },
      { src: "/assets/images/gallery/34.webp", title: "Image 34" },
      { src: "/assets/images/gallery/35.webp", title: "Image 35" },
      { src: "/assets/images/gallery/36.webp", title: "Image 36" },
      { src: "/assets/images/gallery/37.webp", title: "Image 37" },
      { src: "/assets/images/gallery/38.webp", title: "Image 38" },
      { src: "/assets/images/gallery/39.webp", title: "Image 39" },
      { src: "/assets/images/gallery/40.webp", title: "Image 40" },
      { src: "/assets/images/gallery/41.webp", title: "Image 41" },
      { src: "/assets/images/gallery/42.webp", title: "Image 42" },
      { src: "/assets/images/gallery/43.webp", title: "Image 43" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Gallery" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Gallery",
              items: [
                { name: "Gallery", route: "gallery" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$c, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$1, { images }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$1, { images })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$c, null, {
                      default: withCtx(() => [
                        createVNode(_sfc_main$1, { images })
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
                title: "Gallery",
                items: [
                  { name: "Gallery", route: "gallery" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$c, null, {
                    default: withCtx(() => [
                      createVNode(_sfc_main$1, { images })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/gallery.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
