import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderSlot } from "vue/server-renderer";
import { mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { Link } from "@inertiajs/vue3";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main$1 = {
  __name: "breadcrumb",
  __ssrInlineRender: true,
  props: {
    items: {
      type: Array,
      default: () => []
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "breadcrumb" }, _attrs))}><ul class="container breadcrumb-list"><li class="breadcrumb-home">`);
      _push(ssrRenderComponent(unref(Link), { href: "/" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="ri-home-2-line"${_scopeId}></span>`);
          } else {
            return [
              createVNode("span", { class: "ri-home-2-line" })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</li>`);
      if (__props.items.length > 0) {
        _push(`<!--[-->`);
        ssrRenderList(__props.items, (item, index) => {
          _push(`<!--[--><li class="breadcrumb-separator"><span class="ri-arrow-right-s-line"></span></li><li class="${ssrRenderClass([{ current: index === __props.items.length - 1 }, "breadcrumb-item"])}">`);
          if (_ctx.route().has(item.route) && index !== __props.items.length - 1) {
            _push(ssrRenderComponent(unref(Link), {
              href: _ctx.route(item.route)
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`${ssrInterpolate(item.name)}`);
                } else {
                  return [
                    createTextVNode(toDisplayString(item.name), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          } else {
            _push(`<span>${ssrInterpolate(item.name)}</span>`);
          }
          _push(`</li><!--]-->`);
        });
        _push(`<!--]-->`);
      } else {
        _push(`<!---->`);
      }
      _push(`</ul></div>`);
    };
  }
};
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/breadcrumb.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "page-layout",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      required: true
    },
    items: {
      type: Array,
      default: () => []
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[--><header class="header" data-v-742e04d8><div class="banner" data-v-742e04d8><div class="container banner-wrapper" data-v-742e04d8><h1 class="banner-title" data-v-742e04d8>${ssrInterpolate(__props.title)}</h1></div></div>`);
      _push(ssrRenderComponent(_sfc_main$1, { items: __props.items }, null, _parent));
      _push(`</header><div class="page-container" data-v-742e04d8><aside class="floating-sidebar" data-v-742e04d8><div class="nav-item doctor" data-v-742e04d8><span class="icon" data-v-742e04d8>🩺</span><a href="#" class="label" data-v-742e04d8>Find a Doctor</a></div><div class="nav-item education" data-v-742e04d8><span class="icon" data-v-742e04d8>📚</span><a href="#" class="label" data-v-742e04d8>Education</a></div><div class="nav-item contact" data-v-742e04d8><span class="icon" data-v-742e04d8>📞</span><a href="contact" class="label btn-reset" data-v-742e04d8>Contact Us</a></div></aside><main class="main-content" data-v-742e04d8><div class="container" data-v-742e04d8>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div></main></div><!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/page-layout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const PageLayout = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-742e04d8"]]);
export {
  PageLayout as P
};
