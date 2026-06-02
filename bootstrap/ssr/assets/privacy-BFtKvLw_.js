import { unref, withCtx, createVNode, createTextVNode, useSSRContext } from "vue";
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
  __name: "privacy",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Privacy Policy" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Privacy Policy",
              items: [
                { name: "Privacy Policy", route: "privacy" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<p${_scopeId3}> AMS India is committed to protecting your personal information. This Privacy Policy explains how we use and safeguard the data you provide when using our website. Please read it carefully to understand our practices regarding your personal data. </p>`);
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Key Privacy Principles" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}>AMS India adheres to the following principles to ensure your privacy:</span><ul${_scopeId4}><li${_scopeId4}><span class="font-semibold"${_scopeId4}>Data Minimization:</span> We collect only the personal data necessary for our purposes. </li><li${_scopeId4}><span class="font-semibold"${_scopeId4}>Purpose Limitation:</span> We use your data solely for the purposes specified at the time of collection. </li><li${_scopeId4}><span class="font-semibold"${_scopeId4}>Data Retention:</span> We retain your personal data only as long as needed. </li><li${_scopeId4}><span class="font-semibold"${_scopeId4}>No Third-Party Sharing:</span> We do not share your personal data with third parties. </li></ul>`);
                            } else {
                              return [
                                createVNode("span", null, "AMS India adheres to the following principles to ensure your privacy:"),
                                createVNode("ul", null, [
                                  createVNode("li", null, [
                                    createVNode("span", { class: "font-semibold" }, "Data Minimization:"),
                                    createTextVNode(" We collect only the personal data necessary for our purposes. ")
                                  ]),
                                  createVNode("li", null, [
                                    createVNode("span", { class: "font-semibold" }, "Purpose Limitation:"),
                                    createTextVNode(" We use your data solely for the purposes specified at the time of collection. ")
                                  ]),
                                  createVNode("li", null, [
                                    createVNode("span", { class: "font-semibold" }, "Data Retention:"),
                                    createTextVNode(" We retain your personal data only as long as needed. ")
                                  ]),
                                  createVNode("li", null, [
                                    createVNode("span", { class: "font-semibold" }, "No Third-Party Sharing:"),
                                    createTextVNode(" We do not share your personal data with third parties. ")
                                  ])
                                ])
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Information We Collect" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<p class="font-semibold mb-0"${_scopeId4}>Personal Data:</p><span${_scopeId4}> While you can browse our website without providing personal data, we collect the following when you contact us or upload information: </span><ul${_scopeId4}><li${_scopeId4}>Name</li><li${_scopeId4}>Address</li><li${_scopeId4}>Email Address</li><li${_scopeId4}>Telephone Numbers (including mobile)</li><li${_scopeId4}> Other details related to our conferences (as specified in relevant documents) </li></ul><p class="font-semibold mb-0"${_scopeId4}>Technical Data:</p><span${_scopeId4}> When you visit our website, we may collect technical information, including: </span><ul${_scopeId4}><li${_scopeId4}>IP Address</li><li${_scopeId4}>Browser Type and Version</li><li${_scopeId4}>Time Zone Setting</li><li${_scopeId4}>Operating System and Platform</li><li${_scopeId4}>Browser Plug-ins</li><li${_scopeId4}>Information about your visits to the website</li></ul><span${_scopeId4}> This technical data helps us understand how users access and use our website but is not used for profiling. </span>`);
                            } else {
                              return [
                                createVNode("p", { class: "font-semibold mb-0" }, "Personal Data:"),
                                createVNode("span", null, " While you can browse our website without providing personal data, we collect the following when you contact us or upload information: "),
                                createVNode("ul", null, [
                                  createVNode("li", null, "Name"),
                                  createVNode("li", null, "Address"),
                                  createVNode("li", null, "Email Address"),
                                  createVNode("li", null, "Telephone Numbers (including mobile)"),
                                  createVNode("li", null, " Other details related to our conferences (as specified in relevant documents) ")
                                ]),
                                createVNode("p", { class: "font-semibold mb-0" }, "Technical Data:"),
                                createVNode("span", null, " When you visit our website, we may collect technical information, including: "),
                                createVNode("ul", null, [
                                  createVNode("li", null, "IP Address"),
                                  createVNode("li", null, "Browser Type and Version"),
                                  createVNode("li", null, "Time Zone Setting"),
                                  createVNode("li", null, "Operating System and Platform"),
                                  createVNode("li", null, "Browser Plug-ins"),
                                  createVNode("li", null, "Information about your visits to the website")
                                ]),
                                createVNode("span", null, " This technical data helps us understand how users access and use our website but is not used for profiling. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Use of Information" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}>We may use your personal data for the following purposes:</span><ul${_scopeId4}><li${_scopeId4}>Assessing suitability for services</li><li${_scopeId4}>Processing conference orders (including payment transactions)</li><li${_scopeId4}>Providing requested information and improving services</li><li${_scopeId4}>Notifying about service changes</li><li${_scopeId4}>Operating the website efficiently</li><li${_scopeId4}>Performing troubleshooting, testing, and statistical analysis</li><li${_scopeId4}>Ensuring website security</li></ul><span${_scopeId4}> With your explicit consent, we may also use your information to: </span><ul${_scopeId4}><li${_scopeId4}>Send promotional emails about our conferences</li><li${_scopeId4}>Update you on website features</li></ul><span${_scopeId4}> We may disclose personal information if required by law or legal proceedings. </span>`);
                            } else {
                              return [
                                createVNode("span", null, "We may use your personal data for the following purposes:"),
                                createVNode("ul", null, [
                                  createVNode("li", null, "Assessing suitability for services"),
                                  createVNode("li", null, "Processing conference orders (including payment transactions)"),
                                  createVNode("li", null, "Providing requested information and improving services"),
                                  createVNode("li", null, "Notifying about service changes"),
                                  createVNode("li", null, "Operating the website efficiently"),
                                  createVNode("li", null, "Performing troubleshooting, testing, and statistical analysis"),
                                  createVNode("li", null, "Ensuring website security")
                                ]),
                                createVNode("span", null, " With your explicit consent, we may also use your information to: "),
                                createVNode("ul", null, [
                                  createVNode("li", null, "Send promotional emails about our conferences"),
                                  createVNode("li", null, "Update you on website features")
                                ]),
                                createVNode("span", null, " We may disclose personal information if required by law or legal proceedings. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Data Protection and Security" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}> We implement appropriate technical measures to protect your personal data from unauthorized access, loss, or disclosure. However, be aware that no method of transmission over the internet is completely secure, and sending information online is at your own risk. </span>`);
                            } else {
                              return [
                                createVNode("span", null, " We implement appropriate technical measures to protect your personal data from unauthorized access, loss, or disclosure. However, be aware that no method of transmission over the internet is completely secure, and sending information online is at your own risk. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Access to Your Data" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}> You have the right to request access to your personal data. To make a request, please contact us. We may ask you to verify your identity before fulfilling your request. </span>`);
                            } else {
                              return [
                                createVNode("span", null, " You have the right to request access to your personal data. To make a request, please contact us. We may ask you to verify your identity before fulfilling your request. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Policy Updates" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}> We may update this Privacy Policy from time to time. Changes will be posted on this webpage. We encourage you to review this page periodically. If your consent to certain data processing activities is required, we will seek your permission before making changes that affect these consents. </span>`);
                            } else {
                              return [
                                createVNode("span", null, " We may update this Privacy Policy from time to time. Changes will be posted on this webpage. We encourage you to review this page periodically. If your consent to certain data processing activities is required, we will seek your permission before making changes that affect these consents. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Cookies" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}> Our website uses cookies to recognize users and enhance their experience. For more details, please refer to our Cookies Policy. </span>`);
                            } else {
                              return [
                                createVNode("span", null, " Our website uses cookies to recognize users and enhance their experience. For more details, please refer to our Cookies Policy. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Complaints" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<span${_scopeId4}> If you are dissatisfied with how we handle your personal data, you have the right to file a complaint. </span>`);
                            } else {
                              return [
                                createVNode("span", null, " If you are dissatisfied with how we handle your personal data, you have the right to file a complaint. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode("p", null, " AMS India is committed to protecting your personal information. This Privacy Policy explains how we use and safeguard the data you provide when using our website. Please read it carefully to understand our practices regarding your personal data. "),
                          createVNode(_sfc_main$2, { title: "Key Privacy Principles" }, {
                            default: withCtx(() => [
                              createVNode("span", null, "AMS India adheres to the following principles to ensure your privacy:"),
                              createVNode("ul", null, [
                                createVNode("li", null, [
                                  createVNode("span", { class: "font-semibold" }, "Data Minimization:"),
                                  createTextVNode(" We collect only the personal data necessary for our purposes. ")
                                ]),
                                createVNode("li", null, [
                                  createVNode("span", { class: "font-semibold" }, "Purpose Limitation:"),
                                  createTextVNode(" We use your data solely for the purposes specified at the time of collection. ")
                                ]),
                                createVNode("li", null, [
                                  createVNode("span", { class: "font-semibold" }, "Data Retention:"),
                                  createTextVNode(" We retain your personal data only as long as needed. ")
                                ]),
                                createVNode("li", null, [
                                  createVNode("span", { class: "font-semibold" }, "No Third-Party Sharing:"),
                                  createTextVNode(" We do not share your personal data with third parties. ")
                                ])
                              ])
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Information We Collect" }, {
                            default: withCtx(() => [
                              createVNode("p", { class: "font-semibold mb-0" }, "Personal Data:"),
                              createVNode("span", null, " While you can browse our website without providing personal data, we collect the following when you contact us or upload information: "),
                              createVNode("ul", null, [
                                createVNode("li", null, "Name"),
                                createVNode("li", null, "Address"),
                                createVNode("li", null, "Email Address"),
                                createVNode("li", null, "Telephone Numbers (including mobile)"),
                                createVNode("li", null, " Other details related to our conferences (as specified in relevant documents) ")
                              ]),
                              createVNode("p", { class: "font-semibold mb-0" }, "Technical Data:"),
                              createVNode("span", null, " When you visit our website, we may collect technical information, including: "),
                              createVNode("ul", null, [
                                createVNode("li", null, "IP Address"),
                                createVNode("li", null, "Browser Type and Version"),
                                createVNode("li", null, "Time Zone Setting"),
                                createVNode("li", null, "Operating System and Platform"),
                                createVNode("li", null, "Browser Plug-ins"),
                                createVNode("li", null, "Information about your visits to the website")
                              ]),
                              createVNode("span", null, " This technical data helps us understand how users access and use our website but is not used for profiling. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Use of Information" }, {
                            default: withCtx(() => [
                              createVNode("span", null, "We may use your personal data for the following purposes:"),
                              createVNode("ul", null, [
                                createVNode("li", null, "Assessing suitability for services"),
                                createVNode("li", null, "Processing conference orders (including payment transactions)"),
                                createVNode("li", null, "Providing requested information and improving services"),
                                createVNode("li", null, "Notifying about service changes"),
                                createVNode("li", null, "Operating the website efficiently"),
                                createVNode("li", null, "Performing troubleshooting, testing, and statistical analysis"),
                                createVNode("li", null, "Ensuring website security")
                              ]),
                              createVNode("span", null, " With your explicit consent, we may also use your information to: "),
                              createVNode("ul", null, [
                                createVNode("li", null, "Send promotional emails about our conferences"),
                                createVNode("li", null, "Update you on website features")
                              ]),
                              createVNode("span", null, " We may disclose personal information if required by law or legal proceedings. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Data Protection and Security" }, {
                            default: withCtx(() => [
                              createVNode("span", null, " We implement appropriate technical measures to protect your personal data from unauthorized access, loss, or disclosure. However, be aware that no method of transmission over the internet is completely secure, and sending information online is at your own risk. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Access to Your Data" }, {
                            default: withCtx(() => [
                              createVNode("span", null, " You have the right to request access to your personal data. To make a request, please contact us. We may ask you to verify your identity before fulfilling your request. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Policy Updates" }, {
                            default: withCtx(() => [
                              createVNode("span", null, " We may update this Privacy Policy from time to time. Changes will be posted on this webpage. We encourage you to review this page periodically. If your consent to certain data processing activities is required, we will seek your permission before making changes that affect these consents. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Cookies" }, {
                            default: withCtx(() => [
                              createVNode("span", null, " Our website uses cookies to recognize users and enhance their experience. For more details, please refer to our Cookies Policy. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Complaints" }, {
                            default: withCtx(() => [
                              createVNode("span", null, " If you are dissatisfied with how we handle your personal data, you have the right to file a complaint. ")
                            ]),
                            _: 1
                          })
                        ];
                      }
                    }),
                    _: 1
                  }, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode(_sfc_main$1, null, {
                      default: withCtx(() => [
                        createVNode("p", null, " AMS India is committed to protecting your personal information. This Privacy Policy explains how we use and safeguard the data you provide when using our website. Please read it carefully to understand our practices regarding your personal data. "),
                        createVNode(_sfc_main$2, { title: "Key Privacy Principles" }, {
                          default: withCtx(() => [
                            createVNode("span", null, "AMS India adheres to the following principles to ensure your privacy:"),
                            createVNode("ul", null, [
                              createVNode("li", null, [
                                createVNode("span", { class: "font-semibold" }, "Data Minimization:"),
                                createTextVNode(" We collect only the personal data necessary for our purposes. ")
                              ]),
                              createVNode("li", null, [
                                createVNode("span", { class: "font-semibold" }, "Purpose Limitation:"),
                                createTextVNode(" We use your data solely for the purposes specified at the time of collection. ")
                              ]),
                              createVNode("li", null, [
                                createVNode("span", { class: "font-semibold" }, "Data Retention:"),
                                createTextVNode(" We retain your personal data only as long as needed. ")
                              ]),
                              createVNode("li", null, [
                                createVNode("span", { class: "font-semibold" }, "No Third-Party Sharing:"),
                                createTextVNode(" We do not share your personal data with third parties. ")
                              ])
                            ])
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Information We Collect" }, {
                          default: withCtx(() => [
                            createVNode("p", { class: "font-semibold mb-0" }, "Personal Data:"),
                            createVNode("span", null, " While you can browse our website without providing personal data, we collect the following when you contact us or upload information: "),
                            createVNode("ul", null, [
                              createVNode("li", null, "Name"),
                              createVNode("li", null, "Address"),
                              createVNode("li", null, "Email Address"),
                              createVNode("li", null, "Telephone Numbers (including mobile)"),
                              createVNode("li", null, " Other details related to our conferences (as specified in relevant documents) ")
                            ]),
                            createVNode("p", { class: "font-semibold mb-0" }, "Technical Data:"),
                            createVNode("span", null, " When you visit our website, we may collect technical information, including: "),
                            createVNode("ul", null, [
                              createVNode("li", null, "IP Address"),
                              createVNode("li", null, "Browser Type and Version"),
                              createVNode("li", null, "Time Zone Setting"),
                              createVNode("li", null, "Operating System and Platform"),
                              createVNode("li", null, "Browser Plug-ins"),
                              createVNode("li", null, "Information about your visits to the website")
                            ]),
                            createVNode("span", null, " This technical data helps us understand how users access and use our website but is not used for profiling. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Use of Information" }, {
                          default: withCtx(() => [
                            createVNode("span", null, "We may use your personal data for the following purposes:"),
                            createVNode("ul", null, [
                              createVNode("li", null, "Assessing suitability for services"),
                              createVNode("li", null, "Processing conference orders (including payment transactions)"),
                              createVNode("li", null, "Providing requested information and improving services"),
                              createVNode("li", null, "Notifying about service changes"),
                              createVNode("li", null, "Operating the website efficiently"),
                              createVNode("li", null, "Performing troubleshooting, testing, and statistical analysis"),
                              createVNode("li", null, "Ensuring website security")
                            ]),
                            createVNode("span", null, " With your explicit consent, we may also use your information to: "),
                            createVNode("ul", null, [
                              createVNode("li", null, "Send promotional emails about our conferences"),
                              createVNode("li", null, "Update you on website features")
                            ]),
                            createVNode("span", null, " We may disclose personal information if required by law or legal proceedings. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Data Protection and Security" }, {
                          default: withCtx(() => [
                            createVNode("span", null, " We implement appropriate technical measures to protect your personal data from unauthorized access, loss, or disclosure. However, be aware that no method of transmission over the internet is completely secure, and sending information online is at your own risk. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Access to Your Data" }, {
                          default: withCtx(() => [
                            createVNode("span", null, " You have the right to request access to your personal data. To make a request, please contact us. We may ask you to verify your identity before fulfilling your request. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Policy Updates" }, {
                          default: withCtx(() => [
                            createVNode("span", null, " We may update this Privacy Policy from time to time. Changes will be posted on this webpage. We encourage you to review this page periodically. If your consent to certain data processing activities is required, we will seek your permission before making changes that affect these consents. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Cookies" }, {
                          default: withCtx(() => [
                            createVNode("span", null, " Our website uses cookies to recognize users and enhance their experience. For more details, please refer to our Cookies Policy. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Complaints" }, {
                          default: withCtx(() => [
                            createVNode("span", null, " If you are dissatisfied with how we handle your personal data, you have the right to file a complaint. ")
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
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode(PageLayout, {
                title: "Privacy Policy",
                items: [
                  { name: "Privacy Policy", route: "privacy" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    default: withCtx(() => [
                      createVNode("p", null, " AMS India is committed to protecting your personal information. This Privacy Policy explains how we use and safeguard the data you provide when using our website. Please read it carefully to understand our practices regarding your personal data. "),
                      createVNode(_sfc_main$2, { title: "Key Privacy Principles" }, {
                        default: withCtx(() => [
                          createVNode("span", null, "AMS India adheres to the following principles to ensure your privacy:"),
                          createVNode("ul", null, [
                            createVNode("li", null, [
                              createVNode("span", { class: "font-semibold" }, "Data Minimization:"),
                              createTextVNode(" We collect only the personal data necessary for our purposes. ")
                            ]),
                            createVNode("li", null, [
                              createVNode("span", { class: "font-semibold" }, "Purpose Limitation:"),
                              createTextVNode(" We use your data solely for the purposes specified at the time of collection. ")
                            ]),
                            createVNode("li", null, [
                              createVNode("span", { class: "font-semibold" }, "Data Retention:"),
                              createTextVNode(" We retain your personal data only as long as needed. ")
                            ]),
                            createVNode("li", null, [
                              createVNode("span", { class: "font-semibold" }, "No Third-Party Sharing:"),
                              createTextVNode(" We do not share your personal data with third parties. ")
                            ])
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Information We Collect" }, {
                        default: withCtx(() => [
                          createVNode("p", { class: "font-semibold mb-0" }, "Personal Data:"),
                          createVNode("span", null, " While you can browse our website without providing personal data, we collect the following when you contact us or upload information: "),
                          createVNode("ul", null, [
                            createVNode("li", null, "Name"),
                            createVNode("li", null, "Address"),
                            createVNode("li", null, "Email Address"),
                            createVNode("li", null, "Telephone Numbers (including mobile)"),
                            createVNode("li", null, " Other details related to our conferences (as specified in relevant documents) ")
                          ]),
                          createVNode("p", { class: "font-semibold mb-0" }, "Technical Data:"),
                          createVNode("span", null, " When you visit our website, we may collect technical information, including: "),
                          createVNode("ul", null, [
                            createVNode("li", null, "IP Address"),
                            createVNode("li", null, "Browser Type and Version"),
                            createVNode("li", null, "Time Zone Setting"),
                            createVNode("li", null, "Operating System and Platform"),
                            createVNode("li", null, "Browser Plug-ins"),
                            createVNode("li", null, "Information about your visits to the website")
                          ]),
                          createVNode("span", null, " This technical data helps us understand how users access and use our website but is not used for profiling. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Use of Information" }, {
                        default: withCtx(() => [
                          createVNode("span", null, "We may use your personal data for the following purposes:"),
                          createVNode("ul", null, [
                            createVNode("li", null, "Assessing suitability for services"),
                            createVNode("li", null, "Processing conference orders (including payment transactions)"),
                            createVNode("li", null, "Providing requested information and improving services"),
                            createVNode("li", null, "Notifying about service changes"),
                            createVNode("li", null, "Operating the website efficiently"),
                            createVNode("li", null, "Performing troubleshooting, testing, and statistical analysis"),
                            createVNode("li", null, "Ensuring website security")
                          ]),
                          createVNode("span", null, " With your explicit consent, we may also use your information to: "),
                          createVNode("ul", null, [
                            createVNode("li", null, "Send promotional emails about our conferences"),
                            createVNode("li", null, "Update you on website features")
                          ]),
                          createVNode("span", null, " We may disclose personal information if required by law or legal proceedings. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Data Protection and Security" }, {
                        default: withCtx(() => [
                          createVNode("span", null, " We implement appropriate technical measures to protect your personal data from unauthorized access, loss, or disclosure. However, be aware that no method of transmission over the internet is completely secure, and sending information online is at your own risk. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Access to Your Data" }, {
                        default: withCtx(() => [
                          createVNode("span", null, " You have the right to request access to your personal data. To make a request, please contact us. We may ask you to verify your identity before fulfilling your request. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Policy Updates" }, {
                        default: withCtx(() => [
                          createVNode("span", null, " We may update this Privacy Policy from time to time. Changes will be posted on this webpage. We encourage you to review this page periodically. If your consent to certain data processing activities is required, we will seek your permission before making changes that affect these consents. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Cookies" }, {
                        default: withCtx(() => [
                          createVNode("span", null, " Our website uses cookies to recognize users and enhance their experience. For more details, please refer to our Cookies Policy. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Complaints" }, {
                        default: withCtx(() => [
                          createVNode("span", null, " If you are dissatisfied with how we handle your personal data, you have the right to file a complaint. ")
                        ]),
                        _: 1
                      })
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/privacy.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
