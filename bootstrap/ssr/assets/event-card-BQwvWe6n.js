import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrInterpolate } from "vue/server-renderer";
const _sfc_main = {
  __name: "event-card",
  __ssrInlineRender: true,
  props: {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    date: String,
    venue: String,
    location: String
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "card" }, _attrs))}><h6 class="mb-2">${ssrInterpolate(__props.title)}</h6><p class="text-arsenic-600">${ssrInterpolate(__props.description)}</p><dl class="divide-y divide-arsenic-100">`);
      if (__props.location) {
        _push(`<div class="flex py-2"><dt class="flex-[1]">Location</dt><dd class="flex-[2] text-arsenic-600">${ssrInterpolate(__props.location)}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.venue) {
        _push(`<div class="flex py-2"><dt class="flex-[1]">Venue</dt><dd class="flex-[2] text-arsenic-600">${ssrInterpolate(__props.venue)}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.date) {
        _push(`<div class="flex py-2"><dt class="flex-[1]">Date</dt><dd class="flex-[2] text-arsenic-600">${ssrInterpolate(__props.date)}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dl></div>`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/components/event-card.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as _
};
