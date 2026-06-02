import { unref, withCtx, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout, b as buttonVariants } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import { _ as _sfc_main$3 } from "./event-image-BlKNvqIW.js";
import { _ as _sfc_main$2 } from "./event-card-BQwvWe6n.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "tpam",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Training of Physicians in Anthroposophic Medicine" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Training of Physicians in Anthroposophic Medicine",
              items: [
                { name: "Events", route: "events" },
                { name: "Training of Physicians in Anthroposophic Medicine", route: "event.tpam" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$3, {
                          src: "tpam.jpg",
                          name: "Training of Physicians in Anthroposophic Medicine"
                        }, null, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode(_sfc_main$3, {
                            src: "tpam.jpg",
                            name: "Training of Physicians in Anthroposophic Medicine"
                          })
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$2, {
                          title: "Training of Physicians in Anthroposophic Medicine",
                          description: "5 years training course towards certification",
                          date: "December 14th - 20th, 2021",
                          venue: "Online"
                        }, null, _parent4, _scopeId3));
                        _push4(`<div class="space-y-2"${_scopeId3}><a class="${ssrRenderClass(unref(buttonVariants)({ class: "w-full" }))}" href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view" target="_blank"${_scopeId3}> Registration Form </a><a class="${ssrRenderClass(unref(buttonVariants)({ class: "w-full" }))}" href="https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view" target="_blank"${_scopeId3}> Brochure </a><a class="${ssrRenderClass(unref(buttonVariants)({ class: "w-full" }))}" href="https://docs.google.com/spreadsheets/d/1-E4DxJzo5s1kBQyDyS6xrYpEErQNwBDJ/edit?usp=drivesdk&amp;ouid=107406066252896194879&amp;rtpof=true&amp;sd=true" target="_blank"${_scopeId3}> Course Syllabus </a><a class="${ssrRenderClass(unref(buttonVariants)({ class: "w-full" }))}" href="https://docs.google.com/spreadsheets/d/1SDAJSkvnrgKpf5fm1pTPHK9zon54qCES/edit?usp=drivesdk&amp;ouid=107406066252896194879&amp;rtpof=true&amp;sd=true" target="_blank"${_scopeId3}> Course Time Distribution </a></div>`);
                      } else {
                        return [
                          createVNode(_sfc_main$2, {
                            title: "Training of Physicians in Anthroposophic Medicine",
                            description: "5 years training course towards certification",
                            date: "December 14th - 20th, 2021",
                            venue: "Online"
                          }),
                          createVNode("div", { class: "space-y-2" }, [
                            createVNode("a", {
                              class: unref(buttonVariants)({ class: "w-full" }),
                              href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view",
                              target: "_blank"
                            }, " Registration Form ", 2),
                            createVNode("a", {
                              class: unref(buttonVariants)({ class: "w-full" }),
                              href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view",
                              target: "_blank"
                            }, " Brochure ", 2),
                            createVNode("a", {
                              class: unref(buttonVariants)({ class: "w-full" }),
                              href: "https://docs.google.com/spreadsheets/d/1-E4DxJzo5s1kBQyDyS6xrYpEErQNwBDJ/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true",
                              target: "_blank"
                            }, " Course Syllabus ", 2),
                            createVNode("a", {
                              class: unref(buttonVariants)({ class: "w-full" }),
                              href: "https://docs.google.com/spreadsheets/d/1SDAJSkvnrgKpf5fm1pTPHK9zon54qCES/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true",
                              target: "_blank"
                            }, " Course Time Distribution ", 2)
                          ])
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      article: withCtx(() => [
                        createVNode(_sfc_main$3, {
                          src: "tpam.jpg",
                          name: "Training of Physicians in Anthroposophic Medicine"
                        })
                      ]),
                      aside: withCtx(() => [
                        createVNode(_sfc_main$2, {
                          title: "Training of Physicians in Anthroposophic Medicine",
                          description: "5 years training course towards certification",
                          date: "December 14th - 20th, 2021",
                          venue: "Online"
                        }),
                        createVNode("div", { class: "space-y-2" }, [
                          createVNode("a", {
                            class: unref(buttonVariants)({ class: "w-full" }),
                            href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view",
                            target: "_blank"
                          }, " Registration Form ", 2),
                          createVNode("a", {
                            class: unref(buttonVariants)({ class: "w-full" }),
                            href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view",
                            target: "_blank"
                          }, " Brochure ", 2),
                          createVNode("a", {
                            class: unref(buttonVariants)({ class: "w-full" }),
                            href: "https://docs.google.com/spreadsheets/d/1-E4DxJzo5s1kBQyDyS6xrYpEErQNwBDJ/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true",
                            target: "_blank"
                          }, " Course Syllabus ", 2),
                          createVNode("a", {
                            class: unref(buttonVariants)({ class: "w-full" }),
                            href: "https://docs.google.com/spreadsheets/d/1SDAJSkvnrgKpf5fm1pTPHK9zon54qCES/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true",
                            target: "_blank"
                          }, " Course Time Distribution ", 2)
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
                title: "Training of Physicians in Anthroposophic Medicine",
                items: [
                  { name: "Events", route: "events" },
                  { name: "Training of Physicians in Anthroposophic Medicine", route: "event.tpam" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode(_sfc_main$3, {
                        src: "tpam.jpg",
                        name: "Training of Physicians in Anthroposophic Medicine"
                      })
                    ]),
                    aside: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        title: "Training of Physicians in Anthroposophic Medicine",
                        description: "5 years training course towards certification",
                        date: "December 14th - 20th, 2021",
                        venue: "Online"
                      }),
                      createVNode("div", { class: "space-y-2" }, [
                        createVNode("a", {
                          class: unref(buttonVariants)({ class: "w-full" }),
                          href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view",
                          target: "_blank"
                        }, " Registration Form ", 2),
                        createVNode("a", {
                          class: unref(buttonVariants)({ class: "w-full" }),
                          href: "https://pages.razorpay.com/pl_FwNkgvz1U0nBxV/view",
                          target: "_blank"
                        }, " Brochure ", 2),
                        createVNode("a", {
                          class: unref(buttonVariants)({ class: "w-full" }),
                          href: "https://docs.google.com/spreadsheets/d/1-E4DxJzo5s1kBQyDyS6xrYpEErQNwBDJ/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true",
                          target: "_blank"
                        }, " Course Syllabus ", 2),
                        createVNode("a", {
                          class: unref(buttonVariants)({ class: "w-full" }),
                          href: "https://docs.google.com/spreadsheets/d/1SDAJSkvnrgKpf5fm1pTPHK9zon54qCES/edit?usp=drivesdk&ouid=107406066252896194879&rtpof=true&sd=true",
                          target: "_blank"
                        }, " Course Time Distribution ", 2)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/events/tpam.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
