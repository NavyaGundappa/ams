import { unref, withCtx, createTextVNode, createVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { Head } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-CdDmsPBJ.js";
import { _ as _sfc_main$2 } from "./policy-item-DMlQCecd.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "refund",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Refund Policy" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Refund Policy",
              items: [
                { name: "Refund Policy", route: "refund" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<p class="text-arsenic-600"${_scopeId3}> Thank you for registering for our online conference hosted by AMS India Chapter at www.amsindiachapter.in. We want to ensure your satisfaction with our services. Here&#39;s how our refund policy works: </p>`);
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Money-Back Guarentee" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` We offer a partial refund for all registrations. If you are unsatisfied with the services and decide not to attend our programs/training, we will deduct 15% from your registration amount and process the remainder as a refund. `);
                            } else {
                              return [
                                createTextVNode(" We offer a partial refund for all registrations. If you are unsatisfied with the services and decide not to attend our programs/training, we will deduct 15% from your registration amount and process the remainder as a refund. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Reimbursement Eligibility" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` You may request a partial reimbursement within 14 calendar days of your registration or up to 7 days before the program/training starts, whichever comes first. `);
                            } else {
                              return [
                                createTextVNode(" You may request a partial reimbursement within 14 calendar days of your registration or up to 7 days before the program/training starts, whichever comes first. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Refund Expiry" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Requests made after this period will not be eligible for a refund. `);
                            } else {
                              return [
                                createTextVNode(" Requests made after this period will not be eligible for a refund. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Issues" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` If you are unable to attend the program/training due to personal or technical reasons, AMS India Chapter cannot transfer your participation to another event nor take responsibility for your absence. `);
                            } else {
                              return [
                                createTextVNode(" If you are unable to attend the program/training due to personal or technical reasons, AMS India Chapter cannot transfer your participation to another event nor take responsibility for your absence. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(`<p class="mt-8 text-arsenic-600"${_scopeId3}> For any questions or refund requests, please contact us. We&#39;re here to help! </p>`);
                      } else {
                        return [
                          createVNode("p", { class: "text-arsenic-600" }, " Thank you for registering for our online conference hosted by AMS India Chapter at www.amsindiachapter.in. We want to ensure your satisfaction with our services. Here's how our refund policy works: "),
                          createVNode(_sfc_main$2, { title: "Money-Back Guarentee" }, {
                            default: withCtx(() => [
                              createTextVNode(" We offer a partial refund for all registrations. If you are unsatisfied with the services and decide not to attend our programs/training, we will deduct 15% from your registration amount and process the remainder as a refund. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Reimbursement Eligibility" }, {
                            default: withCtx(() => [
                              createTextVNode(" You may request a partial reimbursement within 14 calendar days of your registration or up to 7 days before the program/training starts, whichever comes first. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Refund Expiry" }, {
                            default: withCtx(() => [
                              createTextVNode(" Requests made after this period will not be eligible for a refund. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Issues" }, {
                            default: withCtx(() => [
                              createTextVNode(" If you are unable to attend the program/training due to personal or technical reasons, AMS India Chapter cannot transfer your participation to another event nor take responsibility for your absence. ")
                            ]),
                            _: 1
                          }),
                          createVNode("p", { class: "mt-8 text-arsenic-600" }, " For any questions or refund requests, please contact us. We're here to help! ")
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      default: withCtx(() => [
                        createVNode("p", { class: "text-arsenic-600" }, " Thank you for registering for our online conference hosted by AMS India Chapter at www.amsindiachapter.in. We want to ensure your satisfaction with our services. Here's how our refund policy works: "),
                        createVNode(_sfc_main$2, { title: "Money-Back Guarentee" }, {
                          default: withCtx(() => [
                            createTextVNode(" We offer a partial refund for all registrations. If you are unsatisfied with the services and decide not to attend our programs/training, we will deduct 15% from your registration amount and process the remainder as a refund. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Reimbursement Eligibility" }, {
                          default: withCtx(() => [
                            createTextVNode(" You may request a partial reimbursement within 14 calendar days of your registration or up to 7 days before the program/training starts, whichever comes first. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Refund Expiry" }, {
                          default: withCtx(() => [
                            createTextVNode(" Requests made after this period will not be eligible for a refund. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Issues" }, {
                          default: withCtx(() => [
                            createTextVNode(" If you are unable to attend the program/training due to personal or technical reasons, AMS India Chapter cannot transfer your participation to another event nor take responsibility for your absence. ")
                          ]),
                          _: 1
                        }),
                        createVNode("p", { class: "mt-8 text-arsenic-600" }, " For any questions or refund requests, please contact us. We're here to help! ")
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
                title: "Refund Policy",
                items: [
                  { name: "Refund Policy", route: "refund" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    default: withCtx(() => [
                      createVNode("p", { class: "text-arsenic-600" }, " Thank you for registering for our online conference hosted by AMS India Chapter at www.amsindiachapter.in. We want to ensure your satisfaction with our services. Here's how our refund policy works: "),
                      createVNode(_sfc_main$2, { title: "Money-Back Guarentee" }, {
                        default: withCtx(() => [
                          createTextVNode(" We offer a partial refund for all registrations. If you are unsatisfied with the services and decide not to attend our programs/training, we will deduct 15% from your registration amount and process the remainder as a refund. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Reimbursement Eligibility" }, {
                        default: withCtx(() => [
                          createTextVNode(" You may request a partial reimbursement within 14 calendar days of your registration or up to 7 days before the program/training starts, whichever comes first. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Refund Expiry" }, {
                        default: withCtx(() => [
                          createTextVNode(" Requests made after this period will not be eligible for a refund. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Issues" }, {
                        default: withCtx(() => [
                          createTextVNode(" If you are unable to attend the program/training due to personal or technical reasons, AMS India Chapter cannot transfer your participation to another event nor take responsibility for your absence. ")
                        ]),
                        _: 1
                      }),
                      createVNode("p", { class: "mt-8 text-arsenic-600" }, " For any questions or refund requests, please contact us. We're here to help! ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/refund.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
