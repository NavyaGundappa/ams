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
  __name: "terms",
  __ssrInlineRender: true,
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Terms and Conditions" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "Terms and Conditions",
              items: [
                { name: "Terms and Conditions", route: "terms" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    default: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<p${_scopeId3}> Anthroposophic Medical Society provides general information and discussion about medicine, health and related subjects. The words and other content provided in this blog, and in any linked materials, are not intended and should not be construed as medical advice. If the reader or any other person has a medical concern, he or she should consult with an appropriately-licensed physician or other health care worker. </p><p${_scopeId3}> Never disregard professional medical advice or delay in seeking it because of something you have read on this blog or in any linked materials. If you think you may have a medical emergency, call your doctor immediately. </p><p${_scopeId3}> The views expressed on this blog and website have no relation to those of any academic, hospital, practice, or other institution with which the AMS India chapter is affiliated. </p>`);
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Terms of Use Agreement" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<p${_scopeId4}> This Terms of Use Agreement (“agreement”) is entered between and by “you” (the reader or any other user of this weblog, also known as AMS India Chapter blog, the “Site”), AMS India Chapter (the “Principal author”) and the AMS India Chapter blogging team (the &#39;team&#39;). Access to the Site, and any use thereof, is subject to the terms and conditions set forth herein. By accessing, reading or otherwise using the Site, you hereby agree to these terms and conditions. </p><p${_scopeId4}> This agreement contains disclaimers and other provisions that limit the Author&#39;s liability to you. Please read these terms and conditions fully and carefully. If you do not agree to be bound to each and every term and condition set forth herein, please exit the Site and do not access, read, or otherwise use information provided herein. </p><p${_scopeId4}> By accessing the Site and/or reading its content, and/or using it to find information on any other website or informational resource, you acknowledge and agree that you have read and understand these terms and conditions, that the provisions, disclosures, and disclaimers set forth herein are fair and reasonable, and that your agreement to follow and be bound by these terms and conditions is voluntary and is not the result of fraud, duress or undue influence exercised upon you by any person or entity. </p>`);
                            } else {
                              return [
                                createVNode("p", null, " This Terms of Use Agreement (“agreement”) is entered between and by “you” (the reader or any other user of this weblog, also known as AMS India Chapter blog, the “Site”), AMS India Chapter (the “Principal author”) and the AMS India Chapter blogging team (the 'team'). Access to the Site, and any use thereof, is subject to the terms and conditions set forth herein. By accessing, reading or otherwise using the Site, you hereby agree to these terms and conditions. "),
                                createVNode("p", null, " This agreement contains disclaimers and other provisions that limit the Author's liability to you. Please read these terms and conditions fully and carefully. If you do not agree to be bound to each and every term and condition set forth herein, please exit the Site and do not access, read, or otherwise use information provided herein. "),
                                createVNode("p", null, " By accessing the Site and/or reading its content, and/or using it to find information on any other website or informational resource, you acknowledge and agree that you have read and understand these terms and conditions, that the provisions, disclosures, and disclaimers set forth herein are fair and reasonable, and that your agreement to follow and be bound by these terms and conditions is voluntary and is not the result of fraud, duress or undue influence exercised upon you by any person or entity. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Disclaimer Regarding Medical Advice" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<p${_scopeId4}> The Principal author provides the Site and any services, information, opinions, content, references and links to other knowledge resources (collectively, “Content”) for informational purposes only. The Author does not provide any medical advice on the Site. </p><p${_scopeId4}> Accessing, reading or otherwise using the Site does not create a physician-patient relationship between you and the Principal author. Providing personal or medical information to the Principal author does not create a physician-patient relationship between you and the Principal author or authors. </p><p${_scopeId4}> Nothing contained in the Site is intended to establish a physician-patient relationship, to replace the services of a trained physician or health care professional, or otherwise to be a substitute for professional medical advice, diagnosis, or treatment. </p><p${_scopeId4}> You hereby agree that you shall not make any medical or health-related decision based in whole or in part on anything contained in the Site. You should not rely on any information contained in the Site and related materials in making medical, health-related, or other decisions. You should consult a licensed physician or appropriately-credentialed health care worker in your community in all matters relating to your health. </p>`);
                            } else {
                              return [
                                createVNode("p", null, " The Principal author provides the Site and any services, information, opinions, content, references and links to other knowledge resources (collectively, “Content”) for informational purposes only. The Author does not provide any medical advice on the Site. "),
                                createVNode("p", null, " Accessing, reading or otherwise using the Site does not create a physician-patient relationship between you and the Principal author. Providing personal or medical information to the Principal author does not create a physician-patient relationship between you and the Principal author or authors. "),
                                createVNode("p", null, " Nothing contained in the Site is intended to establish a physician-patient relationship, to replace the services of a trained physician or health care professional, or otherwise to be a substitute for professional medical advice, diagnosis, or treatment. "),
                                createVNode("p", null, " You hereby agree that you shall not make any medical or health-related decision based in whole or in part on anything contained in the Site. You should not rely on any information contained in the Site and related materials in making medical, health-related, or other decisions. You should consult a licensed physician or appropriately-credentialed health care worker in your community in all matters relating to your health. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Disclaimer Regarding Site Content And Related Materials" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<p${_scopeId4}> The Content may be changed without notice and is not guaranteed to be complete, correct, timely, current or up-to-date. Similar to any printed materials, the Content may become out-of-date. The Author undertakes no obligation to update any Content on the Site. The Principal author may update the Content at any time without notice, based on the Principal author&#39;s sole and absolute discretion. The Principal author reserves the right to make alterations or deletions to the Content at any time without notice. </p><p${_scopeId4}> Opinions expressed on the Site are not necessarily those of the Principal author or team. Any opinions of the Principal author have been considered in the context of certain conditions and subject to assumptions that cannot necessarily be applied to an individual case or particular circumstance. The Content may not and should not be used or relied upon for any other purpose, including, but not limited to, use in or in connection with any legal proceeding. </p><p${_scopeId4}> From time to time, the Site may contain health - or medical-related information that is sexually explicit. If you find this information offensive, you may not want to use the Site. </p>`);
                            } else {
                              return [
                                createVNode("p", null, " The Content may be changed without notice and is not guaranteed to be complete, correct, timely, current or up-to-date. Similar to any printed materials, the Content may become out-of-date. The Author undertakes no obligation to update any Content on the Site. The Principal author may update the Content at any time without notice, based on the Principal author's sole and absolute discretion. The Principal author reserves the right to make alterations or deletions to the Content at any time without notice. "),
                                createVNode("p", null, " Opinions expressed on the Site are not necessarily those of the Principal author or team. Any opinions of the Principal author have been considered in the context of certain conditions and subject to assumptions that cannot necessarily be applied to an individual case or particular circumstance. The Content may not and should not be used or relied upon for any other purpose, including, but not limited to, use in or in connection with any legal proceeding. "),
                                createVNode("p", null, " From time to time, the Site may contain health - or medical-related information that is sexually explicit. If you find this information offensive, you may not want to use the Site. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Guidelines For Posting" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<p${_scopeId4}> This Site is open to the public. You should consider comments carefully and do not post any information or ideas that you would like to keep private. By uploading or otherwise making available any information to the Principal author in the form of user generated comments or otherwise, you grant the Principal author the unlimited, perpetual right to distribute, display, publish, reproduce, reuse and copy the information contained therein. </p><p${_scopeId4}> You are responsible for the comments you post. You may not impersonate any other person through the Site. You may not post content that is defamatory, fraudulent, obscene, threatening, invasive of another person&#39;s privacy rights or that is otherwise unlawful. You may not post content that infringes on the intellectual property rights of any other person or entity. You may not post any content that includes any computer virus or other code designed to disrupt, damage, or limit the functioning of any computer software or hardware. </p><p${_scopeId4}> By submitting or posting content on the Site, you grant the Principal author, team and any company substantially under the control of the Principal author, the right to remove any content or comment that, in Principal author&#39;s sole judgment, does not comply with the terms and conditions of this Agreement or is otherwise objectionable. You also grant the Principal author and any company substantially under the control of Principal author the right to modify, adapt, and edit any content. </p>`);
                            } else {
                              return [
                                createVNode("p", null, " This Site is open to the public. You should consider comments carefully and do not post any information or ideas that you would like to keep private. By uploading or otherwise making available any information to the Principal author in the form of user generated comments or otherwise, you grant the Principal author the unlimited, perpetual right to distribute, display, publish, reproduce, reuse and copy the information contained therein. "),
                                createVNode("p", null, " You are responsible for the comments you post. You may not impersonate any other person through the Site. You may not post content that is defamatory, fraudulent, obscene, threatening, invasive of another person's privacy rights or that is otherwise unlawful. You may not post content that infringes on the intellectual property rights of any other person or entity. You may not post any content that includes any computer virus or other code designed to disrupt, damage, or limit the functioning of any computer software or hardware. "),
                                createVNode("p", null, " By submitting or posting content on the Site, you grant the Principal author, team and any company substantially under the control of the Principal author, the right to remove any content or comment that, in Principal author's sole judgment, does not comply with the terms and conditions of this Agreement or is otherwise objectionable. You also grant the Principal author and any company substantially under the control of Principal author the right to modify, adapt, and edit any content. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Disclaimer Regarding Third-Party Links" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(`<p${_scopeId4}> The Site may, from time to time, contain links to other (“third-party”) websites. These links are provided solely as a convenience and not as a guarantee or recommendation by the Principal author for the services, information, opinion or any other content on such third-party websites or as an indication of any affiliation, sponsorship or endorsement of such third-party websites. </p><p${_scopeId4}> If you decide to access a linked website, you do so at your own risk. Your use of other websites is subject to the terms of use for such sites. </p><p${_scopeId4}> The Principal author is not responsible for the content of any linked or otherwise connected web sites. The Principal author does not make any representations or guarantees regarding the privacy practices of, or the content or accuracy of materials included in, any linked or third-party websites. The inclusion of third party advertisements on the Site does not constitute an endorsement, guarantee, or recommendation. The Principal author makes no representations and/or guarantees regarding any product or service contained therein. </p>`);
                            } else {
                              return [
                                createVNode("p", null, " The Site may, from time to time, contain links to other (“third-party”) websites. These links are provided solely as a convenience and not as a guarantee or recommendation by the Principal author for the services, information, opinion or any other content on such third-party websites or as an indication of any affiliation, sponsorship or endorsement of such third-party websites. "),
                                createVNode("p", null, " If you decide to access a linked website, you do so at your own risk. Your use of other websites is subject to the terms of use for such sites. "),
                                createVNode("p", null, " The Principal author is not responsible for the content of any linked or otherwise connected web sites. The Principal author does not make any representations or guarantees regarding the privacy practices of, or the content or accuracy of materials included in, any linked or third-party websites. The inclusion of third party advertisements on the Site does not constitute an endorsement, guarantee, or recommendation. The Principal author makes no representations and/or guarantees regarding any product or service contained therein. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Disclaimer of All Warranties" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` Content made available at the Site is provided on an “as is” and “as available” basis without warranties of any kind, either express or implied. Under no circumstances, as a result of your use of the Site, will the Principal author be liable to you or to any other person for any direct, indirect, incidental, consequential, special, exemplary or other damages under any legal theory, including, without limitation, tort, contract, strict liability or otherwise, even if advised of the possibility of such damages. `);
                            } else {
                              return [
                                createTextVNode(" Content made available at the Site is provided on an “as is” and “as available” basis without warranties of any kind, either express or implied. Under no circumstances, as a result of your use of the Site, will the Principal author be liable to you or to any other person for any direct, indirect, incidental, consequential, special, exemplary or other damages under any legal theory, including, without limitation, tort, contract, strict liability or otherwise, even if advised of the possibility of such damages. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Modification" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` The Author may modify the terms and conditions of this Agreement in whole or in part at any time for any reason without any notice to you, based on her discretion. Such modified terms and conditions shall supersede these terms and conditions and shall become binding when published online on the Site. `);
                            } else {
                              return [
                                createTextVNode(" The Author may modify the terms and conditions of this Agreement in whole or in part at any time for any reason without any notice to you, based on her discretion. Such modified terms and conditions shall supersede these terms and conditions and shall become binding when published online on the Site. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                        _push4(ssrRenderComponent(_sfc_main$2, { title: "Entire Agreement" }, {
                          default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                            if (_push5) {
                              _push5(` You accept that this Agreement represents the entire understanding between you and the Author concerning use of the Site. `);
                            } else {
                              return [
                                createTextVNode(" You accept that this Agreement represents the entire understanding between you and the Author concerning use of the Site. ")
                              ];
                            }
                          }),
                          _: 1
                        }, _parent4, _scopeId3));
                      } else {
                        return [
                          createVNode("p", null, " Anthroposophic Medical Society provides general information and discussion about medicine, health and related subjects. The words and other content provided in this blog, and in any linked materials, are not intended and should not be construed as medical advice. If the reader or any other person has a medical concern, he or she should consult with an appropriately-licensed physician or other health care worker. "),
                          createVNode("p", null, " Never disregard professional medical advice or delay in seeking it because of something you have read on this blog or in any linked materials. If you think you may have a medical emergency, call your doctor immediately. "),
                          createVNode("p", null, " The views expressed on this blog and website have no relation to those of any academic, hospital, practice, or other institution with which the AMS India chapter is affiliated. "),
                          createVNode(_sfc_main$2, { title: "Terms of Use Agreement" }, {
                            default: withCtx(() => [
                              createVNode("p", null, " This Terms of Use Agreement (“agreement”) is entered between and by “you” (the reader or any other user of this weblog, also known as AMS India Chapter blog, the “Site”), AMS India Chapter (the “Principal author”) and the AMS India Chapter blogging team (the 'team'). Access to the Site, and any use thereof, is subject to the terms and conditions set forth herein. By accessing, reading or otherwise using the Site, you hereby agree to these terms and conditions. "),
                              createVNode("p", null, " This agreement contains disclaimers and other provisions that limit the Author's liability to you. Please read these terms and conditions fully and carefully. If you do not agree to be bound to each and every term and condition set forth herein, please exit the Site and do not access, read, or otherwise use information provided herein. "),
                              createVNode("p", null, " By accessing the Site and/or reading its content, and/or using it to find information on any other website or informational resource, you acknowledge and agree that you have read and understand these terms and conditions, that the provisions, disclosures, and disclaimers set forth herein are fair and reasonable, and that your agreement to follow and be bound by these terms and conditions is voluntary and is not the result of fraud, duress or undue influence exercised upon you by any person or entity. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Disclaimer Regarding Medical Advice" }, {
                            default: withCtx(() => [
                              createVNode("p", null, " The Principal author provides the Site and any services, information, opinions, content, references and links to other knowledge resources (collectively, “Content”) for informational purposes only. The Author does not provide any medical advice on the Site. "),
                              createVNode("p", null, " Accessing, reading or otherwise using the Site does not create a physician-patient relationship between you and the Principal author. Providing personal or medical information to the Principal author does not create a physician-patient relationship between you and the Principal author or authors. "),
                              createVNode("p", null, " Nothing contained in the Site is intended to establish a physician-patient relationship, to replace the services of a trained physician or health care professional, or otherwise to be a substitute for professional medical advice, diagnosis, or treatment. "),
                              createVNode("p", null, " You hereby agree that you shall not make any medical or health-related decision based in whole or in part on anything contained in the Site. You should not rely on any information contained in the Site and related materials in making medical, health-related, or other decisions. You should consult a licensed physician or appropriately-credentialed health care worker in your community in all matters relating to your health. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Disclaimer Regarding Site Content And Related Materials" }, {
                            default: withCtx(() => [
                              createVNode("p", null, " The Content may be changed without notice and is not guaranteed to be complete, correct, timely, current or up-to-date. Similar to any printed materials, the Content may become out-of-date. The Author undertakes no obligation to update any Content on the Site. The Principal author may update the Content at any time without notice, based on the Principal author's sole and absolute discretion. The Principal author reserves the right to make alterations or deletions to the Content at any time without notice. "),
                              createVNode("p", null, " Opinions expressed on the Site are not necessarily those of the Principal author or team. Any opinions of the Principal author have been considered in the context of certain conditions and subject to assumptions that cannot necessarily be applied to an individual case or particular circumstance. The Content may not and should not be used or relied upon for any other purpose, including, but not limited to, use in or in connection with any legal proceeding. "),
                              createVNode("p", null, " From time to time, the Site may contain health - or medical-related information that is sexually explicit. If you find this information offensive, you may not want to use the Site. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Guidelines For Posting" }, {
                            default: withCtx(() => [
                              createVNode("p", null, " This Site is open to the public. You should consider comments carefully and do not post any information or ideas that you would like to keep private. By uploading or otherwise making available any information to the Principal author in the form of user generated comments or otherwise, you grant the Principal author the unlimited, perpetual right to distribute, display, publish, reproduce, reuse and copy the information contained therein. "),
                              createVNode("p", null, " You are responsible for the comments you post. You may not impersonate any other person through the Site. You may not post content that is defamatory, fraudulent, obscene, threatening, invasive of another person's privacy rights or that is otherwise unlawful. You may not post content that infringes on the intellectual property rights of any other person or entity. You may not post any content that includes any computer virus or other code designed to disrupt, damage, or limit the functioning of any computer software or hardware. "),
                              createVNode("p", null, " By submitting or posting content on the Site, you grant the Principal author, team and any company substantially under the control of the Principal author, the right to remove any content or comment that, in Principal author's sole judgment, does not comply with the terms and conditions of this Agreement or is otherwise objectionable. You also grant the Principal author and any company substantially under the control of Principal author the right to modify, adapt, and edit any content. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Disclaimer Regarding Third-Party Links" }, {
                            default: withCtx(() => [
                              createVNode("p", null, " The Site may, from time to time, contain links to other (“third-party”) websites. These links are provided solely as a convenience and not as a guarantee or recommendation by the Principal author for the services, information, opinion or any other content on such third-party websites or as an indication of any affiliation, sponsorship or endorsement of such third-party websites. "),
                              createVNode("p", null, " If you decide to access a linked website, you do so at your own risk. Your use of other websites is subject to the terms of use for such sites. "),
                              createVNode("p", null, " The Principal author is not responsible for the content of any linked or otherwise connected web sites. The Principal author does not make any representations or guarantees regarding the privacy practices of, or the content or accuracy of materials included in, any linked or third-party websites. The inclusion of third party advertisements on the Site does not constitute an endorsement, guarantee, or recommendation. The Principal author makes no representations and/or guarantees regarding any product or service contained therein. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Disclaimer of All Warranties" }, {
                            default: withCtx(() => [
                              createTextVNode(" Content made available at the Site is provided on an “as is” and “as available” basis without warranties of any kind, either express or implied. Under no circumstances, as a result of your use of the Site, will the Principal author be liable to you or to any other person for any direct, indirect, incidental, consequential, special, exemplary or other damages under any legal theory, including, without limitation, tort, contract, strict liability or otherwise, even if advised of the possibility of such damages. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Modification" }, {
                            default: withCtx(() => [
                              createTextVNode(" The Author may modify the terms and conditions of this Agreement in whole or in part at any time for any reason without any notice to you, based on her discretion. Such modified terms and conditions shall supersede these terms and conditions and shall become binding when published online on the Site. ")
                            ]),
                            _: 1
                          }),
                          createVNode(_sfc_main$2, { title: "Entire Agreement" }, {
                            default: withCtx(() => [
                              createTextVNode(" You accept that this Agreement represents the entire understanding between you and the Author concerning use of the Site. ")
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
                        createVNode("p", null, " Anthroposophic Medical Society provides general information and discussion about medicine, health and related subjects. The words and other content provided in this blog, and in any linked materials, are not intended and should not be construed as medical advice. If the reader or any other person has a medical concern, he or she should consult with an appropriately-licensed physician or other health care worker. "),
                        createVNode("p", null, " Never disregard professional medical advice or delay in seeking it because of something you have read on this blog or in any linked materials. If you think you may have a medical emergency, call your doctor immediately. "),
                        createVNode("p", null, " The views expressed on this blog and website have no relation to those of any academic, hospital, practice, or other institution with which the AMS India chapter is affiliated. "),
                        createVNode(_sfc_main$2, { title: "Terms of Use Agreement" }, {
                          default: withCtx(() => [
                            createVNode("p", null, " This Terms of Use Agreement (“agreement”) is entered between and by “you” (the reader or any other user of this weblog, also known as AMS India Chapter blog, the “Site”), AMS India Chapter (the “Principal author”) and the AMS India Chapter blogging team (the 'team'). Access to the Site, and any use thereof, is subject to the terms and conditions set forth herein. By accessing, reading or otherwise using the Site, you hereby agree to these terms and conditions. "),
                            createVNode("p", null, " This agreement contains disclaimers and other provisions that limit the Author's liability to you. Please read these terms and conditions fully and carefully. If you do not agree to be bound to each and every term and condition set forth herein, please exit the Site and do not access, read, or otherwise use information provided herein. "),
                            createVNode("p", null, " By accessing the Site and/or reading its content, and/or using it to find information on any other website or informational resource, you acknowledge and agree that you have read and understand these terms and conditions, that the provisions, disclosures, and disclaimers set forth herein are fair and reasonable, and that your agreement to follow and be bound by these terms and conditions is voluntary and is not the result of fraud, duress or undue influence exercised upon you by any person or entity. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Disclaimer Regarding Medical Advice" }, {
                          default: withCtx(() => [
                            createVNode("p", null, " The Principal author provides the Site and any services, information, opinions, content, references and links to other knowledge resources (collectively, “Content”) for informational purposes only. The Author does not provide any medical advice on the Site. "),
                            createVNode("p", null, " Accessing, reading or otherwise using the Site does not create a physician-patient relationship between you and the Principal author. Providing personal or medical information to the Principal author does not create a physician-patient relationship between you and the Principal author or authors. "),
                            createVNode("p", null, " Nothing contained in the Site is intended to establish a physician-patient relationship, to replace the services of a trained physician or health care professional, or otherwise to be a substitute for professional medical advice, diagnosis, or treatment. "),
                            createVNode("p", null, " You hereby agree that you shall not make any medical or health-related decision based in whole or in part on anything contained in the Site. You should not rely on any information contained in the Site and related materials in making medical, health-related, or other decisions. You should consult a licensed physician or appropriately-credentialed health care worker in your community in all matters relating to your health. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Disclaimer Regarding Site Content And Related Materials" }, {
                          default: withCtx(() => [
                            createVNode("p", null, " The Content may be changed without notice and is not guaranteed to be complete, correct, timely, current or up-to-date. Similar to any printed materials, the Content may become out-of-date. The Author undertakes no obligation to update any Content on the Site. The Principal author may update the Content at any time without notice, based on the Principal author's sole and absolute discretion. The Principal author reserves the right to make alterations or deletions to the Content at any time without notice. "),
                            createVNode("p", null, " Opinions expressed on the Site are not necessarily those of the Principal author or team. Any opinions of the Principal author have been considered in the context of certain conditions and subject to assumptions that cannot necessarily be applied to an individual case or particular circumstance. The Content may not and should not be used or relied upon for any other purpose, including, but not limited to, use in or in connection with any legal proceeding. "),
                            createVNode("p", null, " From time to time, the Site may contain health - or medical-related information that is sexually explicit. If you find this information offensive, you may not want to use the Site. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Guidelines For Posting" }, {
                          default: withCtx(() => [
                            createVNode("p", null, " This Site is open to the public. You should consider comments carefully and do not post any information or ideas that you would like to keep private. By uploading or otherwise making available any information to the Principal author in the form of user generated comments or otherwise, you grant the Principal author the unlimited, perpetual right to distribute, display, publish, reproduce, reuse and copy the information contained therein. "),
                            createVNode("p", null, " You are responsible for the comments you post. You may not impersonate any other person through the Site. You may not post content that is defamatory, fraudulent, obscene, threatening, invasive of another person's privacy rights or that is otherwise unlawful. You may not post content that infringes on the intellectual property rights of any other person or entity. You may not post any content that includes any computer virus or other code designed to disrupt, damage, or limit the functioning of any computer software or hardware. "),
                            createVNode("p", null, " By submitting or posting content on the Site, you grant the Principal author, team and any company substantially under the control of the Principal author, the right to remove any content or comment that, in Principal author's sole judgment, does not comply with the terms and conditions of this Agreement or is otherwise objectionable. You also grant the Principal author and any company substantially under the control of Principal author the right to modify, adapt, and edit any content. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Disclaimer Regarding Third-Party Links" }, {
                          default: withCtx(() => [
                            createVNode("p", null, " The Site may, from time to time, contain links to other (“third-party”) websites. These links are provided solely as a convenience and not as a guarantee or recommendation by the Principal author for the services, information, opinion or any other content on such third-party websites or as an indication of any affiliation, sponsorship or endorsement of such third-party websites. "),
                            createVNode("p", null, " If you decide to access a linked website, you do so at your own risk. Your use of other websites is subject to the terms of use for such sites. "),
                            createVNode("p", null, " The Principal author is not responsible for the content of any linked or otherwise connected web sites. The Principal author does not make any representations or guarantees regarding the privacy practices of, or the content or accuracy of materials included in, any linked or third-party websites. The inclusion of third party advertisements on the Site does not constitute an endorsement, guarantee, or recommendation. The Principal author makes no representations and/or guarantees regarding any product or service contained therein. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Disclaimer of All Warranties" }, {
                          default: withCtx(() => [
                            createTextVNode(" Content made available at the Site is provided on an “as is” and “as available” basis without warranties of any kind, either express or implied. Under no circumstances, as a result of your use of the Site, will the Principal author be liable to you or to any other person for any direct, indirect, incidental, consequential, special, exemplary or other damages under any legal theory, including, without limitation, tort, contract, strict liability or otherwise, even if advised of the possibility of such damages. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Modification" }, {
                          default: withCtx(() => [
                            createTextVNode(" The Author may modify the terms and conditions of this Agreement in whole or in part at any time for any reason without any notice to you, based on her discretion. Such modified terms and conditions shall supersede these terms and conditions and shall become binding when published online on the Site. ")
                          ]),
                          _: 1
                        }),
                        createVNode(_sfc_main$2, { title: "Entire Agreement" }, {
                          default: withCtx(() => [
                            createTextVNode(" You accept that this Agreement represents the entire understanding between you and the Author concerning use of the Site. ")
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
                title: "Terms and Conditions",
                items: [
                  { name: "Terms and Conditions", route: "terms" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    default: withCtx(() => [
                      createVNode("p", null, " Anthroposophic Medical Society provides general information and discussion about medicine, health and related subjects. The words and other content provided in this blog, and in any linked materials, are not intended and should not be construed as medical advice. If the reader or any other person has a medical concern, he or she should consult with an appropriately-licensed physician or other health care worker. "),
                      createVNode("p", null, " Never disregard professional medical advice or delay in seeking it because of something you have read on this blog or in any linked materials. If you think you may have a medical emergency, call your doctor immediately. "),
                      createVNode("p", null, " The views expressed on this blog and website have no relation to those of any academic, hospital, practice, or other institution with which the AMS India chapter is affiliated. "),
                      createVNode(_sfc_main$2, { title: "Terms of Use Agreement" }, {
                        default: withCtx(() => [
                          createVNode("p", null, " This Terms of Use Agreement (“agreement”) is entered between and by “you” (the reader or any other user of this weblog, also known as AMS India Chapter blog, the “Site”), AMS India Chapter (the “Principal author”) and the AMS India Chapter blogging team (the 'team'). Access to the Site, and any use thereof, is subject to the terms and conditions set forth herein. By accessing, reading or otherwise using the Site, you hereby agree to these terms and conditions. "),
                          createVNode("p", null, " This agreement contains disclaimers and other provisions that limit the Author's liability to you. Please read these terms and conditions fully and carefully. If you do not agree to be bound to each and every term and condition set forth herein, please exit the Site and do not access, read, or otherwise use information provided herein. "),
                          createVNode("p", null, " By accessing the Site and/or reading its content, and/or using it to find information on any other website or informational resource, you acknowledge and agree that you have read and understand these terms and conditions, that the provisions, disclosures, and disclaimers set forth herein are fair and reasonable, and that your agreement to follow and be bound by these terms and conditions is voluntary and is not the result of fraud, duress or undue influence exercised upon you by any person or entity. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Disclaimer Regarding Medical Advice" }, {
                        default: withCtx(() => [
                          createVNode("p", null, " The Principal author provides the Site and any services, information, opinions, content, references and links to other knowledge resources (collectively, “Content”) for informational purposes only. The Author does not provide any medical advice on the Site. "),
                          createVNode("p", null, " Accessing, reading or otherwise using the Site does not create a physician-patient relationship between you and the Principal author. Providing personal or medical information to the Principal author does not create a physician-patient relationship between you and the Principal author or authors. "),
                          createVNode("p", null, " Nothing contained in the Site is intended to establish a physician-patient relationship, to replace the services of a trained physician or health care professional, or otherwise to be a substitute for professional medical advice, diagnosis, or treatment. "),
                          createVNode("p", null, " You hereby agree that you shall not make any medical or health-related decision based in whole or in part on anything contained in the Site. You should not rely on any information contained in the Site and related materials in making medical, health-related, or other decisions. You should consult a licensed physician or appropriately-credentialed health care worker in your community in all matters relating to your health. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Disclaimer Regarding Site Content And Related Materials" }, {
                        default: withCtx(() => [
                          createVNode("p", null, " The Content may be changed without notice and is not guaranteed to be complete, correct, timely, current or up-to-date. Similar to any printed materials, the Content may become out-of-date. The Author undertakes no obligation to update any Content on the Site. The Principal author may update the Content at any time without notice, based on the Principal author's sole and absolute discretion. The Principal author reserves the right to make alterations or deletions to the Content at any time without notice. "),
                          createVNode("p", null, " Opinions expressed on the Site are not necessarily those of the Principal author or team. Any opinions of the Principal author have been considered in the context of certain conditions and subject to assumptions that cannot necessarily be applied to an individual case or particular circumstance. The Content may not and should not be used or relied upon for any other purpose, including, but not limited to, use in or in connection with any legal proceeding. "),
                          createVNode("p", null, " From time to time, the Site may contain health - or medical-related information that is sexually explicit. If you find this information offensive, you may not want to use the Site. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Guidelines For Posting" }, {
                        default: withCtx(() => [
                          createVNode("p", null, " This Site is open to the public. You should consider comments carefully and do not post any information or ideas that you would like to keep private. By uploading or otherwise making available any information to the Principal author in the form of user generated comments or otherwise, you grant the Principal author the unlimited, perpetual right to distribute, display, publish, reproduce, reuse and copy the information contained therein. "),
                          createVNode("p", null, " You are responsible for the comments you post. You may not impersonate any other person through the Site. You may not post content that is defamatory, fraudulent, obscene, threatening, invasive of another person's privacy rights or that is otherwise unlawful. You may not post content that infringes on the intellectual property rights of any other person or entity. You may not post any content that includes any computer virus or other code designed to disrupt, damage, or limit the functioning of any computer software or hardware. "),
                          createVNode("p", null, " By submitting or posting content on the Site, you grant the Principal author, team and any company substantially under the control of the Principal author, the right to remove any content or comment that, in Principal author's sole judgment, does not comply with the terms and conditions of this Agreement or is otherwise objectionable. You also grant the Principal author and any company substantially under the control of Principal author the right to modify, adapt, and edit any content. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Disclaimer Regarding Third-Party Links" }, {
                        default: withCtx(() => [
                          createVNode("p", null, " The Site may, from time to time, contain links to other (“third-party”) websites. These links are provided solely as a convenience and not as a guarantee or recommendation by the Principal author for the services, information, opinion or any other content on such third-party websites or as an indication of any affiliation, sponsorship or endorsement of such third-party websites. "),
                          createVNode("p", null, " If you decide to access a linked website, you do so at your own risk. Your use of other websites is subject to the terms of use for such sites. "),
                          createVNode("p", null, " The Principal author is not responsible for the content of any linked or otherwise connected web sites. The Principal author does not make any representations or guarantees regarding the privacy practices of, or the content or accuracy of materials included in, any linked or third-party websites. The inclusion of third party advertisements on the Site does not constitute an endorsement, guarantee, or recommendation. The Principal author makes no representations and/or guarantees regarding any product or service contained therein. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Disclaimer of All Warranties" }, {
                        default: withCtx(() => [
                          createTextVNode(" Content made available at the Site is provided on an “as is” and “as available” basis without warranties of any kind, either express or implied. Under no circumstances, as a result of your use of the Site, will the Principal author be liable to you or to any other person for any direct, indirect, incidental, consequential, special, exemplary or other damages under any legal theory, including, without limitation, tort, contract, strict liability or otherwise, even if advised of the possibility of such damages. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Modification" }, {
                        default: withCtx(() => [
                          createTextVNode(" The Author may modify the terms and conditions of this Agreement in whole or in part at any time for any reason without any notice to you, based on her discretion. Such modified terms and conditions shall supersede these terms and conditions and shall become binding when published online on the Site. ")
                        ]),
                        _: 1
                      }),
                      createVNode(_sfc_main$2, { title: "Entire Agreement" }, {
                        default: withCtx(() => [
                          createTextVNode(" You accept that this Agreement represents the entire understanding between you and the Author concerning use of the Site. ")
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/terms.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
