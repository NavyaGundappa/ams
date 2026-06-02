import { mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs } from "vue/server-renderer";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "max-w-6xl mx-auto py-16 px-4" }, _attrs))}><h1 class="text-4xl font-serif mb-2">Art Therapy</h1><p class="text-gray-500 mb-8 border-b pb-4">Education &gt; Trainings &gt; Art Therapy</p><div class="grid lg:grid-cols-3 gap-12"><div class="lg:col-span-2 space-y-8"><section><h2 class="text-2xl font-bold mb-4">Course Details</h2><p class="text-gray-700 leading-relaxed"> This training program is designed for individuals seeking to integrate Anthroposophic artistic therapy into their professional practice. The curriculum covers the phenomenology of color, the healing power of form, and clinical applications for various pathologies. </p><ul class="mt-4 space-y-2 text-gray-600 italic"><li>• Duration: 4 years, part-time modules</li><li>• Certification: Recognized by the Medical Section at the Goetheanum</li></ul></section></div><div class="bg-gray-50 p-6 rounded-lg border border-gray-200 h-fit"><h2 class="text-xl font-bold mb-6">Faculty</h2><div class="space-y-6"><div class="flex items-start gap-4"><div class="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">JS</div><div><p class="font-bold">Jane Smith, PhD</p><p class="text-xs text-gray-500">Lead Art Therapy Instructor</p></div></div><div class="flex items-start gap-4"><div class="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-600">RK</div><div><p class="font-bold">Robert Koehler</p><p class="text-xs text-gray-500">Sculptural Therapy Expert</p></div></div></div></div></div></div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/faculty/art-therapy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const artTherapy = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  artTherapy as default
};
