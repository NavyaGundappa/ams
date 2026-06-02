import { unref, withCtx, createBlock, createTextVNode, openBlock, createVNode, toDisplayString, createCommentVNode, Fragment, renderList, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderAttr, ssrInterpolate, ssrRenderList } from "vue/server-renderer";
import { Head, Link } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "show",
  __ssrInlineRender: true,
  props: {
    member: Object
  },
  setup(__props) {
    const props = __props;
    const { member } = props;
    const handleImageError = (event) => {
      event.target.src = member.fallbackPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=44916F&color=ffffff&size=400`;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), {
        title: `${unref(member).name} - AMS India`
      }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="min-h-screen bg-gradient-to-br from-gray-50 to-[#B2D9C4]/20 py-12 px-4 sm:px-6 lg:px-8"${_scopeId}><div class="max-w-6xl mx-auto"${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: _ctx.route("about"),
              class: "inline-flex items-center gap-2 text-[#44916F] hover:text-[#C29470] transition-colors mb-6 group"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<svg class="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId2}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"${_scopeId2}></path></svg> Back to About Us `);
                } else {
                  return [
                    (openBlock(), createBlock("svg", {
                      class: "w-5 h-5 group-hover:-translate-x-1 transition-transform",
                      fill: "none",
                      stroke: "currentColor",
                      viewBox: "0 0 24 24"
                    }, [
                      createVNode("path", {
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "stroke-width": "2",
                        d: "M10 19l-7-7m0 0l7-7m-7 7h18"
                      })
                    ])),
                    createTextVNode(" Back to About Us ")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="bg-white rounded-2xl shadow-xl overflow-hidden border border-[#B2D9C4]/30"${_scopeId}><div class="md:flex"${_scopeId}><div class="md:w-2/5 bg-gradient-to-br from-[#44916F] to-[#2d5e46] p-8 flex items-center justify-center"${_scopeId}><div class="relative"${_scopeId}><div class="absolute inset-0 rounded-full bg-white/10 animate-pulse"${_scopeId}></div><img${ssrRenderAttr("src", unref(member).photo)}${ssrRenderAttr("alt", unref(member).name)} class="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-white shadow-2xl mx-auto"${_scopeId}><div class="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#C29470] text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg"${_scopeId}>${ssrInterpolate(unref(member).role)}</div></div></div><div class="md:w-3/5 p-8 md:p-10"${_scopeId}><h1 class="text-3xl md:text-4xl lg:text-5xl font-bold text-[#44916F] mb-2"${_scopeId}>${ssrInterpolate(unref(member).name)}</h1><div class="h-1 w-20 bg-[#C29470] rounded-full mb-6"${_scopeId}></div><div class="space-y-6"${_scopeId}>`);
            if (unref(member).details.qualification) {
              _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>Qualification</p><p class="text-gray-700 font-medium"${_scopeId}>${ssrInterpolate(unref(member).details.qualification)}</p></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(member).details.specialization) {
              _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>Specialization</p><p class="text-gray-700"${_scopeId}>${ssrInterpolate(unref(member).details.specialization)}</p></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(member).details.experience || unref(member).details.certification) {
              _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>${ssrInterpolate(unref(member).details.experience ? "Experience" : "Certification")}</p><p class="text-gray-700"${_scopeId}>${ssrInterpolate(unref(member).details.experience || unref(member).details.certification)}</p></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(member).details.currentPositions && unref(member).details.currentPositions.length) {
              _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>Current Positions</p><ul class="list-disc list-inside text-gray-700 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(member).details.currentPositions, (position) => {
                _push2(`<li${_scopeId}>${ssrInterpolate(position)}</li>`);
              });
              _push2(`<!--]--></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(member).details.achievements && unref(member).details.achievements.length) {
              _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>Key Achievements</p><ul class="list-disc list-inside text-gray-700 space-y-1"${_scopeId}><!--[-->`);
              ssrRenderList(unref(member).details.achievements, (achievement) => {
                _push2(`<li${_scopeId}>${ssrInterpolate(achievement)}</li>`);
              });
              _push2(`<!--]--></ul></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            if (unref(member).details.contributions) {
              _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>Contributions</p><p class="text-gray-700"${_scopeId}>${ssrInterpolate(unref(member).details.contributions)}</p></div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="flex items-start gap-3"${_scopeId}><svg class="w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"${_scopeId}></path></svg><div${_scopeId}><p class="text-xs font-semibold text-[#C29470] uppercase tracking-wider"${_scopeId}>Biography</p><p class="text-gray-600 leading-relaxed"${_scopeId}>${ssrInterpolate(unref(member).details.bio)}</p></div></div>`);
            if (unref(member).details.email || unref(member).details.phone || unref(member).details.location) {
              _push2(`<div class="pt-4 border-t border-gray-200"${_scopeId}><p class="text-sm font-semibold text-[#44916F] mb-3"${_scopeId}>Contact Information</p><div class="space-y-2"${_scopeId}>`);
              if (unref(member).details.email) {
                _push2(`<div class="flex items-center gap-2 text-sm"${_scopeId}><svg class="w-4 h-4 text-[#C29470]" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"${_scopeId}></path></svg><a${ssrRenderAttr("href", `mailto:${unref(member).details.email}`)} class="text-gray-600 hover:text-[#44916F] transition-colors"${_scopeId}>${ssrInterpolate(unref(member).details.email)}</a></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(member).details.phone) {
                _push2(`<div class="flex items-center gap-2 text-sm"${_scopeId}><svg class="w-4 h-4 text-[#C29470]" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"${_scopeId}></path></svg><span class="text-gray-600"${_scopeId}>${ssrInterpolate(unref(member).details.phone)}</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              if (unref(member).details.location) {
                _push2(`<div class="flex items-center gap-2 text-sm"${_scopeId}><svg class="w-4 h-4 text-[#C29470]" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"${_scopeId}></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"${_scopeId}></path></svg><span class="text-gray-600"${_scopeId}>${ssrInterpolate(unref(member).details.location)}</span></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div></div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div></div></div></div>`);
          } else {
            return [
              createVNode("div", { class: "min-h-screen bg-gradient-to-br from-gray-50 to-[#B2D9C4]/20 py-12 px-4 sm:px-6 lg:px-8" }, [
                createVNode("div", { class: "max-w-6xl mx-auto" }, [
                  createVNode(unref(Link), {
                    href: _ctx.route("about"),
                    class: "inline-flex items-center gap-2 text-[#44916F] hover:text-[#C29470] transition-colors mb-6 group"
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock("svg", {
                        class: "w-5 h-5 group-hover:-translate-x-1 transition-transform",
                        fill: "none",
                        stroke: "currentColor",
                        viewBox: "0 0 24 24"
                      }, [
                        createVNode("path", {
                          "stroke-linecap": "round",
                          "stroke-linejoin": "round",
                          "stroke-width": "2",
                          d: "M10 19l-7-7m0 0l7-7m-7 7h18"
                        })
                      ])),
                      createTextVNode(" Back to About Us ")
                    ]),
                    _: 1
                  }, 8, ["href"]),
                  createVNode("div", { class: "bg-white rounded-2xl shadow-xl overflow-hidden border border-[#B2D9C4]/30" }, [
                    createVNode("div", { class: "md:flex" }, [
                      createVNode("div", { class: "md:w-2/5 bg-gradient-to-br from-[#44916F] to-[#2d5e46] p-8 flex items-center justify-center" }, [
                        createVNode("div", { class: "relative" }, [
                          createVNode("div", { class: "absolute inset-0 rounded-full bg-white/10 animate-pulse" }),
                          createVNode("img", {
                            src: unref(member).photo,
                            alt: unref(member).name,
                            class: "relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-white shadow-2xl mx-auto",
                            onError: handleImageError
                          }, null, 40, ["src", "alt"]),
                          createVNode("div", { class: "absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-[#C29470] text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap shadow-lg" }, toDisplayString(unref(member).role), 1)
                        ])
                      ]),
                      createVNode("div", { class: "md:w-3/5 p-8 md:p-10" }, [
                        createVNode("h1", { class: "text-3xl md:text-4xl lg:text-5xl font-bold text-[#44916F] mb-2" }, toDisplayString(unref(member).name), 1),
                        createVNode("div", { class: "h-1 w-20 bg-[#C29470] rounded-full mb-6" }),
                        createVNode("div", { class: "space-y-6" }, [
                          unref(member).details.qualification ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "flex items-start gap-3"
                          }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, "Qualification"),
                              createVNode("p", { class: "text-gray-700 font-medium" }, toDisplayString(unref(member).details.qualification), 1)
                            ])
                          ])) : createCommentVNode("", true),
                          unref(member).details.specialization ? (openBlock(), createBlock("div", {
                            key: 1,
                            class: "flex items-start gap-3"
                          }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, "Specialization"),
                              createVNode("p", { class: "text-gray-700" }, toDisplayString(unref(member).details.specialization), 1)
                            ])
                          ])) : createCommentVNode("", true),
                          unref(member).details.experience || unref(member).details.certification ? (openBlock(), createBlock("div", {
                            key: 2,
                            class: "flex items-start gap-3"
                          }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, toDisplayString(unref(member).details.experience ? "Experience" : "Certification"), 1),
                              createVNode("p", { class: "text-gray-700" }, toDisplayString(unref(member).details.experience || unref(member).details.certification), 1)
                            ])
                          ])) : createCommentVNode("", true),
                          unref(member).details.currentPositions && unref(member).details.currentPositions.length ? (openBlock(), createBlock("div", {
                            key: 3,
                            class: "flex items-start gap-3"
                          }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, "Current Positions"),
                              createVNode("ul", { class: "list-disc list-inside text-gray-700 space-y-1" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(member).details.currentPositions, (position) => {
                                  return openBlock(), createBlock("li", { key: position }, toDisplayString(position), 1);
                                }), 128))
                              ])
                            ])
                          ])) : createCommentVNode("", true),
                          unref(member).details.achievements && unref(member).details.achievements.length ? (openBlock(), createBlock("div", {
                            key: 4,
                            class: "flex items-start gap-3"
                          }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, "Key Achievements"),
                              createVNode("ul", { class: "list-disc list-inside text-gray-700 space-y-1" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(unref(member).details.achievements, (achievement) => {
                                  return openBlock(), createBlock("li", { key: achievement }, toDisplayString(achievement), 1);
                                }), 128))
                              ])
                            ])
                          ])) : createCommentVNode("", true),
                          unref(member).details.contributions ? (openBlock(), createBlock("div", {
                            key: 5,
                            class: "flex items-start gap-3"
                          }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, "Contributions"),
                              createVNode("p", { class: "text-gray-700" }, toDisplayString(unref(member).details.contributions), 1)
                            ])
                          ])) : createCommentVNode("", true),
                          createVNode("div", { class: "flex items-start gap-3" }, [
                            (openBlock(), createBlock("svg", {
                              class: "w-5 h-5 text-[#44916F] mt-0.5 flex-shrink-0",
                              fill: "none",
                              stroke: "currentColor",
                              viewBox: "0 0 24 24"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M4 6h16M4 12h16M4 18h7"
                              })
                            ])),
                            createVNode("div", null, [
                              createVNode("p", { class: "text-xs font-semibold text-[#C29470] uppercase tracking-wider" }, "Biography"),
                              createVNode("p", { class: "text-gray-600 leading-relaxed" }, toDisplayString(unref(member).details.bio), 1)
                            ])
                          ]),
                          unref(member).details.email || unref(member).details.phone || unref(member).details.location ? (openBlock(), createBlock("div", {
                            key: 6,
                            class: "pt-4 border-t border-gray-200"
                          }, [
                            createVNode("p", { class: "text-sm font-semibold text-[#44916F] mb-3" }, "Contact Information"),
                            createVNode("div", { class: "space-y-2" }, [
                              unref(member).details.email ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "flex items-center gap-2 text-sm"
                              }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-4 h-4 text-[#C29470]",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                  })
                                ])),
                                createVNode("a", {
                                  href: `mailto:${unref(member).details.email}`,
                                  class: "text-gray-600 hover:text-[#44916F] transition-colors"
                                }, toDisplayString(unref(member).details.email), 9, ["href"])
                              ])) : createCommentVNode("", true),
                              unref(member).details.phone ? (openBlock(), createBlock("div", {
                                key: 1,
                                class: "flex items-center gap-2 text-sm"
                              }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-4 h-4 text-[#C29470]",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                                  })
                                ])),
                                createVNode("span", { class: "text-gray-600" }, toDisplayString(unref(member).details.phone), 1)
                              ])) : createCommentVNode("", true),
                              unref(member).details.location ? (openBlock(), createBlock("div", {
                                key: 2,
                                class: "flex items-center gap-2 text-sm"
                              }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-4 h-4 text-[#C29470]",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                  }),
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                  })
                                ])),
                                createVNode("span", { class: "text-gray-600" }, toDisplayString(unref(member).details.location), 1)
                              ])) : createCommentVNode("", true)
                            ])
                          ])) : createCommentVNode("", true)
                        ])
                      ])
                    ])
                  ])
                ])
              ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/about/people/show.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
