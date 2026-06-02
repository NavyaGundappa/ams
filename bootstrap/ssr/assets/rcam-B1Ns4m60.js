import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderClass } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout, b as buttonVariants } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import { _ as _sfc_main$2 } from "./event-card-BQwvWe6n.js";
import { _ as _sfc_main$3 } from "./payment.link-C5k9Kdn1.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "rcam",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Regional Conference of Anthroposophic Medicine" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Regional Conference of Anthroposophic Medicine",
              items: [
                { name: "Events", route: "events" },
                { name: "Regional Conference of Anthroposophic Medicine", route: "event.rcam" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="mb-8 text-center"${_scopeId3}><p${_scopeId3}> When I look into the sun<br${_scopeId3}> Its light speaks radiantly to me<br${_scopeId3}> of the spirit that full of grace<br${_scopeId3}> Through world existence works. </p><p${_scopeId3}> Sun, you bearer of radiance,<br${_scopeId3}> The power of your light on matter<br${_scopeId3}> Conjures life from out of Earth&#39;s<br${_scopeId3}> Immeasurably rich depths. </p><p${_scopeId3}> When I feel into my heart,<br${_scopeId3}> The spirit speaks its own word<br${_scopeId3}> of the human being that it loves<br${_scopeId3}> Through time and all eternity </p><p${_scopeId3}> Heart, you bearer of the soul,<br${_scopeId3}> The spirit power of your light<br${_scopeId3}> Conjures life out of the human being&#39;s<br${_scopeId3}> Immeasurably deep inwardness.<br${_scopeId3}> I can see, looking upward,<br${_scopeId3}> To the sun&#39;s bright orb,<br${_scopeId3}> The mighty world heart. </p><p${_scopeId3}> I can feel, looking inward,<br${_scopeId3}> To the heart&#39;s warm life:<br${_scopeId3}> The ensouled human sun. </p><p class="text-sm text-black"${_scopeId3}> Rudolf Steiner<br${_scopeId3}> for Henriette Maria Wegman (1851-1935)<br${_scopeId3}> on her 73rd birthday </p></div><img src="/assets/images/event/rcam-table.jpg"${_scopeId3}><p class="text-center text-sm text-arsenic-600"${_scopeId3}> (Last date for registration is on 28th September, 2021) </p><div class="mx-auto mt-8 w-fit"${_scopeId3}>`);
                        _push4(ssrRenderComponent(_sfc_main$3, { href: "https://pages.razorpay.com/amsindia" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Pay Now `);
                            } else {
                              return [
                                createTextVNode(" Pay Now ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(`</div>`);
                      } else {
                        return [
                          createVNode("div", { class: "mb-8 text-center" }, [
                            createVNode("p", null, [
                              createTextVNode(" When I look into the sun"),
                              createVNode("br"),
                              createTextVNode(" Its light speaks radiantly to me"),
                              createVNode("br"),
                              createTextVNode(" of the spirit that full of grace"),
                              createVNode("br"),
                              createTextVNode(" Through world existence works. ")
                            ]),
                            createVNode("p", null, [
                              createTextVNode(" Sun, you bearer of radiance,"),
                              createVNode("br"),
                              createTextVNode(" The power of your light on matter"),
                              createVNode("br"),
                              createTextVNode(" Conjures life from out of Earth's"),
                              createVNode("br"),
                              createTextVNode(" Immeasurably rich depths. ")
                            ]),
                            createVNode("p", null, [
                              createTextVNode(" When I feel into my heart,"),
                              createVNode("br"),
                              createTextVNode(" The spirit speaks its own word"),
                              createVNode("br"),
                              createTextVNode(" of the human being that it loves"),
                              createVNode("br"),
                              createTextVNode(" Through time and all eternity ")
                            ]),
                            createVNode("p", null, [
                              createTextVNode(" Heart, you bearer of the soul,"),
                              createVNode("br"),
                              createTextVNode(" The spirit power of your light"),
                              createVNode("br"),
                              createTextVNode(" Conjures life out of the human being's"),
                              createVNode("br"),
                              createTextVNode(" Immeasurably deep inwardness."),
                              createVNode("br"),
                              createTextVNode(" I can see, looking upward,"),
                              createVNode("br"),
                              createTextVNode(" To the sun's bright orb,"),
                              createVNode("br"),
                              createTextVNode(" The mighty world heart. ")
                            ]),
                            createVNode("p", null, [
                              createTextVNode(" I can feel, looking inward,"),
                              createVNode("br"),
                              createTextVNode(" To the heart's warm life:"),
                              createVNode("br"),
                              createTextVNode(" The ensouled human sun. ")
                            ]),
                            createVNode("p", { class: "text-sm text-black" }, [
                              createTextVNode(" Rudolf Steiner"),
                              createVNode("br"),
                              createTextVNode(" for Henriette Maria Wegman (1851-1935)"),
                              createVNode("br"),
                              createTextVNode(" on her 73rd birthday ")
                            ])
                          ]),
                          createVNode("img", { src: "/assets/images/event/rcam-table.jpg" }),
                          createVNode("p", { class: "text-center text-sm text-arsenic-600" }, " (Last date for registration is on 28th September, 2021) "),
                          createVNode("div", { class: "mx-auto mt-8 w-fit" }, [
                            createVNode(_sfc_main$3, { href: "https://pages.razorpay.com/amsindia" }, {
                              default: withCtx(() => [
                                createTextVNode(" Pay Now ")
                              ]),
                              _: 1
                            })
                          ])
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(ssrRenderComponent(_sfc_main$2, {
                          title: "Regional Conference of Anthroposophic Medicine",
                          description: "Human and Planetary Health",
                          date: "October 1st - 3rd, 2021",
                          venue: "Online"
                        }, null, _parent4, _scopeId3));
                        _push4(`<a class="${ssrRenderClass(unref(buttonVariants)({ class: "w-full" }))}" href="https://us02web.zoom.us/meeting/register/tZAtdeqoqD0qE9Syyca-3Zqpjh7jQYzULzUJ" target="_blank"${_scopeId3}> Register Now </a>`);
                      } else {
                        return [
                          createVNode(_sfc_main$2, {
                            title: "Regional Conference of Anthroposophic Medicine",
                            description: "Human and Planetary Health",
                            date: "October 1st - 3rd, 2021",
                            venue: "Online"
                          }),
                          createVNode("a", {
                            class: unref(buttonVariants)({ class: "w-full" }),
                            href: "https://us02web.zoom.us/meeting/register/tZAtdeqoqD0qE9Syyca-3Zqpjh7jQYzULzUJ",
                            target: "_blank"
                          }, " Register Now ", 2)
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      article: withCtx(() => [
                        createVNode("div", { class: "mb-8 text-center" }, [
                          createVNode("p", null, [
                            createTextVNode(" When I look into the sun"),
                            createVNode("br"),
                            createTextVNode(" Its light speaks radiantly to me"),
                            createVNode("br"),
                            createTextVNode(" of the spirit that full of grace"),
                            createVNode("br"),
                            createTextVNode(" Through world existence works. ")
                          ]),
                          createVNode("p", null, [
                            createTextVNode(" Sun, you bearer of radiance,"),
                            createVNode("br"),
                            createTextVNode(" The power of your light on matter"),
                            createVNode("br"),
                            createTextVNode(" Conjures life from out of Earth's"),
                            createVNode("br"),
                            createTextVNode(" Immeasurably rich depths. ")
                          ]),
                          createVNode("p", null, [
                            createTextVNode(" When I feel into my heart,"),
                            createVNode("br"),
                            createTextVNode(" The spirit speaks its own word"),
                            createVNode("br"),
                            createTextVNode(" of the human being that it loves"),
                            createVNode("br"),
                            createTextVNode(" Through time and all eternity ")
                          ]),
                          createVNode("p", null, [
                            createTextVNode(" Heart, you bearer of the soul,"),
                            createVNode("br"),
                            createTextVNode(" The spirit power of your light"),
                            createVNode("br"),
                            createTextVNode(" Conjures life out of the human being's"),
                            createVNode("br"),
                            createTextVNode(" Immeasurably deep inwardness."),
                            createVNode("br"),
                            createTextVNode(" I can see, looking upward,"),
                            createVNode("br"),
                            createTextVNode(" To the sun's bright orb,"),
                            createVNode("br"),
                            createTextVNode(" The mighty world heart. ")
                          ]),
                          createVNode("p", null, [
                            createTextVNode(" I can feel, looking inward,"),
                            createVNode("br"),
                            createTextVNode(" To the heart's warm life:"),
                            createVNode("br"),
                            createTextVNode(" The ensouled human sun. ")
                          ]),
                          createVNode("p", { class: "text-sm text-black" }, [
                            createTextVNode(" Rudolf Steiner"),
                            createVNode("br"),
                            createTextVNode(" for Henriette Maria Wegman (1851-1935)"),
                            createVNode("br"),
                            createTextVNode(" on her 73rd birthday ")
                          ])
                        ]),
                        createVNode("img", { src: "/assets/images/event/rcam-table.jpg" }),
                        createVNode("p", { class: "text-center text-sm text-arsenic-600" }, " (Last date for registration is on 28th September, 2021) "),
                        createVNode("div", { class: "mx-auto mt-8 w-fit" }, [
                          createVNode(_sfc_main$3, { href: "https://pages.razorpay.com/amsindia" }, {
                            default: withCtx(() => [
                              createTextVNode(" Pay Now ")
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      aside: withCtx(() => [
                        createVNode(_sfc_main$2, {
                          title: "Regional Conference of Anthroposophic Medicine",
                          description: "Human and Planetary Health",
                          date: "October 1st - 3rd, 2021",
                          venue: "Online"
                        }),
                        createVNode("a", {
                          class: unref(buttonVariants)({ class: "w-full" }),
                          href: "https://us02web.zoom.us/meeting/register/tZAtdeqoqD0qE9Syyca-3Zqpjh7jQYzULzUJ",
                          target: "_blank"
                        }, " Register Now ", 2)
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
                title: "Regional Conference of Anthroposophic Medicine",
                items: [
                  { name: "Events", route: "events" },
                  { name: "Regional Conference of Anthroposophic Medicine", route: "event.rcam" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode("div", { class: "mb-8 text-center" }, [
                        createVNode("p", null, [
                          createTextVNode(" When I look into the sun"),
                          createVNode("br"),
                          createTextVNode(" Its light speaks radiantly to me"),
                          createVNode("br"),
                          createTextVNode(" of the spirit that full of grace"),
                          createVNode("br"),
                          createTextVNode(" Through world existence works. ")
                        ]),
                        createVNode("p", null, [
                          createTextVNode(" Sun, you bearer of radiance,"),
                          createVNode("br"),
                          createTextVNode(" The power of your light on matter"),
                          createVNode("br"),
                          createTextVNode(" Conjures life from out of Earth's"),
                          createVNode("br"),
                          createTextVNode(" Immeasurably rich depths. ")
                        ]),
                        createVNode("p", null, [
                          createTextVNode(" When I feel into my heart,"),
                          createVNode("br"),
                          createTextVNode(" The spirit speaks its own word"),
                          createVNode("br"),
                          createTextVNode(" of the human being that it loves"),
                          createVNode("br"),
                          createTextVNode(" Through time and all eternity ")
                        ]),
                        createVNode("p", null, [
                          createTextVNode(" Heart, you bearer of the soul,"),
                          createVNode("br"),
                          createTextVNode(" The spirit power of your light"),
                          createVNode("br"),
                          createTextVNode(" Conjures life out of the human being's"),
                          createVNode("br"),
                          createTextVNode(" Immeasurably deep inwardness."),
                          createVNode("br"),
                          createTextVNode(" I can see, looking upward,"),
                          createVNode("br"),
                          createTextVNode(" To the sun's bright orb,"),
                          createVNode("br"),
                          createTextVNode(" The mighty world heart. ")
                        ]),
                        createVNode("p", null, [
                          createTextVNode(" I can feel, looking inward,"),
                          createVNode("br"),
                          createTextVNode(" To the heart's warm life:"),
                          createVNode("br"),
                          createTextVNode(" The ensouled human sun. ")
                        ]),
                        createVNode("p", { class: "text-sm text-black" }, [
                          createTextVNode(" Rudolf Steiner"),
                          createVNode("br"),
                          createTextVNode(" for Henriette Maria Wegman (1851-1935)"),
                          createVNode("br"),
                          createTextVNode(" on her 73rd birthday ")
                        ])
                      ]),
                      createVNode("img", { src: "/assets/images/event/rcam-table.jpg" }),
                      createVNode("p", { class: "text-center text-sm text-arsenic-600" }, " (Last date for registration is on 28th September, 2021) "),
                      createVNode("div", { class: "mx-auto mt-8 w-fit" }, [
                        createVNode(_sfc_main$3, { href: "https://pages.razorpay.com/amsindia" }, {
                          default: withCtx(() => [
                            createTextVNode(" Pay Now ")
                          ]),
                          _: 1
                        })
                      ])
                    ]),
                    aside: withCtx(() => [
                      createVNode(_sfc_main$2, {
                        title: "Regional Conference of Anthroposophic Medicine",
                        description: "Human and Planetary Health",
                        date: "October 1st - 3rd, 2021",
                        venue: "Online"
                      }),
                      createVNode("a", {
                        class: unref(buttonVariants)({ class: "w-full" }),
                        href: "https://us02web.zoom.us/meeting/register/tZAtdeqoqD0qE9Syyca-3Zqpjh7jQYzULzUJ",
                        target: "_blank"
                      }, " Register Now ", 2)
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/events/rcam.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
