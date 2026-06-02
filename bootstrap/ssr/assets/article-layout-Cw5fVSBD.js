import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderSlot } from "vue/server-renderer";
const _sfc_main = {
  __name: "article-layout",
  __ssrInlineRender: true,
  props: {
    reverse: {
      type: Boolean,
      default: false
    }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["container content", { "reverse": __props.reverse }]
      }, _attrs))}><article class="article">`);
      ssrRenderSlot(_ctx.$slots, "article", {}, null, _push, _parent);
      _push(`</article><aside class="sidebar">`);
      ssrRenderSlot(_ctx.$slots, "aside", {}, null, _push, _parent);
      _push(`</aside></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/layouts/article-layout.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
