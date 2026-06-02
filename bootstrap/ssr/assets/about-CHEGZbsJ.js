import { ref, unref, withCtx, createVNode, toDisplayString, createBlock, openBlock, Fragment, renderList, createCommentVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import { Head, Link } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { P as PageLayout } from "./page-layout-CC1h__Fx.js";
import { _ as _sfc_main$1 } from "./article-layout-Cw5fVSBD.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    const showMoreGlimpses = ref(false);
    const workingGroupMembers = [
      {
        id: 1,
        name: "Dr. P. Harihara Murthy",
        role: "President & Founder Member",
        slug: "dr-p-harihara-murthy",
        photo: "https://ui-avatars.com/api/?name=Dr.+P.+Harihara+Murthy&background=44916F&color=ffffff&size=400",
        details: {
          qualification: "MBBS, MS (ENT)",
          experience: "Nearly 4 decades",
          specialization: "ENT Specialist, Head & Neck Surgeon, Integrated Medicine",
          currentPositions: [
            "Owner - Surgical Clinic, Bengaluru",
            "Consultant - Apollo Spectra Hospital, Bengaluru",
            "Consultant - Trustwell Hospitals, Bengaluru"
          ],
          achievements: [
            "Worked at Kidwai Memorial Institute of Oncology",
            "Faculty at Devaraj Urs M College, Kolar",
            "Pioneer and core faculty of International Integrated Oncology Training",
            "Completed 4 cycles of training in India and Thailand under Medical Section of Goetheanum"
          ],
          contributions: "Mentors young surgeons in ENT surgeries and trains doctors in Anthroposophic medicine",
          email: "harihara@ams-india.org",
          phone: "+91 98765 43210",
          location: "Bengaluru, India",
          bio: "An ENT specialist and Head & Neck surgeon with nearly 4 decades of experience. He incorporates integrated medicine and traditional complementary medicines in the management of his patients. He is the pioneer and core faculty of the International Integrated Oncology training, a certificate course that completed 4 cycles in India and Thailand under the supervision of the Medical Section of Goetheanum, Dornach, Switzerland. Apart from mentoring young surgeons in ENT surgeries, he also trains doctors in Anthroposophic medicine."
        }
      },
      {
        id: 2,
        name: "Dr. Deval Doshi",
        role: "Secretary",
        slug: "dr-deval-doshi",
        photo: "/assets/images/faculty/Dr%20Deval,%20secretary%20of%20AMS.JPG",
        fallbackPhoto: "https://ui-avatars.com/api/?name=Dr.+Deval+Doshi&background=44916F&color=ffffff&size=400",
        details: {
          qualification: "M.B.,B.S (Mumbai), Family Physician",
          certification: "Certified Anthroposophic Psychotherapist (IFAPA) 2024",
          specialization: "Family Medicine, Anthroposophic Psychotherapy",
          email: "deval@ams-india.org",
          phone: "+91 98765 43211",
          location: "Mumbai, India",
          bio: "Dr. Deval Doshi is a Family Physician from Mumbai who has expanded her practice to include Anthroposophic Psychotherapy. She received her certification from IFAPA in 2024 and is committed to bringing holistic mental health care to her patients."
        }
      },
      {
        id: 3,
        name: "Dr. Karthiyayini A",
        role: "Joint Secretary",
        slug: "dr-karthiyayini-a",
        photo: "/assets/images/faculty/Dr%20Karthiyayini%20A.jpg",
        fallbackPhoto: "https://ui-avatars.com/api/?name=Dr.+Karthiyayini+A&background=44916F&color=ffffff&size=400",
        details: {
          qualification: "MBBS, DNB, PGDN (Developmental Neurology)",
          specialization: "Child Development, Developmental Neurology",
          currentPositions: [
            "Consultant for Child Development at Sparrc Institute of Sports Medicine",
            "Wellness Head for all Communities at Colombia Pacific Pvt Ltd",
            "Guest Faculty teaching anatomy and physiology to Yoga students at KYM, Chennai",
            "School Doctor at Tatva - Waldorf inspired school, Chennai",
            "Visiting Consultant at Kreeya - Centre for exploration and learning (specialised education for neurodiverse children)",
            "Visiting Consultant at Deep Roots - Waldorf inspired Kindergarten school"
          ],
          email: "karthiyayini@ams-india.org",
          phone: "+91 98765 43212",
          location: "Chennai, India",
          bio: "Dr. Karthiyayini A is a dedicated child development specialist with expertise in developmental neurology. She works extensively with Waldorf-inspired educational institutions and specializes in supporting neurodiverse children. Her unique approach combines medical expertise with anthroposophic principles to provide comprehensive care for children's developmental needs."
        }
      },
      {
        id: 4,
        name: "Dr. Sheeja Medhar",
        role: "Treasurer",
        slug: "dr-sheeja-medhar",
        photo: "/assets/images/faculty/Dr%20Sheeja,%20Treasurer.jpg",
        fallbackPhoto: "https://ui-avatars.com/api/?name=Dr.+Sheeja+Medhar&background=44916F&color=ffffff&size=400",
        details: {
          qualification: "BHMS",
          certification: "Certified Anthroposophic Physician (CH)",
          specialization: "Integrated Health practitioner",
          email: "sheeja@ams-india.org",
          phone: "+91 98765 43213",
          location: "India",
          bio: "Dr. Sheeja Medhar is a Certified Anthroposophic Physician with a background in Homeopathy. As an Integrated Health practitioner, she combines the wisdom of Anthroposophic Medicine with her homeopathic training to provide comprehensive, holistic healthcare."
        }
      },
      {
        id: 5,
        name: "Dr. Sri Divya",
        role: "Executive Member",
        slug: "dr-sri-divya",
        photo: "/assets/images/faculty/divya.png",
        fallbackPhoto: "https://ui-avatars.com/api/?name=Dr.+Sri+Divya&background=44916F&color=ffffff&size=400",
        details: {
          qualification: "MBBS",
          specialization: "Anthroposophic Medicine",
          email: "sridivya@ams-india.org",
          phone: "+91 98765 43214",
          location: "India",
          bio: "Dr. Sri Divya is an active executive member of AMS India Chapter, contributing to the organization's growth and development. She is passionate about promoting Anthroposophic Medicine and its integration with conventional healthcare practices."
        }
      }
    ];
    const handleImageError = (event, member) => {
      event.target.src = member.fallbackPhoto || `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=44916F&color=ffffff&size=400`;
    };
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "About Us" }, null, _parent));
      _push(ssrRenderComponent(AppLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(PageLayout, {
              title: "About Us",
              items: [
                { name: "About Us", route: "about" }
              ]
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(ssrRenderComponent(_sfc_main$1, null, {
                    article: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="mb-12 text-gray-700"${_scopeId3}><h5 class="text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2"${_scopeId3}>Glimpses of the AMS - India Chapter</h5><div class="space-y-4 text-justify leading-relaxed"${_scopeId3}><p class="text-sm"${_scopeId3}> In 2000, Dr. Susanna Reubake, an Anthroposophic Physician, came to India and initiated the interest of Anthroposophy and A.M. in two doctors: Dr. Lakshmi Prasanna and Dr. Swapna Narendra. The visit to IPMT in the Philippines by these two doctors spurred their interest and commitment to starting the organisation in India and thence came the IPMTs to India. </p><p class="text-sm"${_scopeId3}> The first 4 IPMT programs were held in Hyderabad starting in 2004. The movement has now travelled to Bangalore, Tamil Nadu, Mumbai, and Kolkata, and has now come back to Mumbai. As interest among other doctors grew, there was a need for focused programs, leading to expansion where bodies of medical professionals are now training in Anthroposophic Medicine, bolstered by the certification of doctors from varied specialities. </p>`);
                        if (showMoreGlimpses.value) {
                          _push4(`<div class="space-y-4 pt-2 border-t border-[#B2D9C4]/30 mt-4 animate-in fade-in duration-500"${_scopeId3}><p class="text-sm"${_scopeId3}> While we have in all the centuries of civilisation, been enamoured with the development of science and technology, and much invested in the developments that make ones work and living apparently easier and liveable. We have in the process been involved in the excesses of human endeavour that has come with a price. </p><p class="text-sm"${_scopeId3}> If one were to look back in the last 5 decades, what is obvious is that, there is a growing disconnect with ones own relationships—be they professional or personal. The material development and wealth created has been at the cost of depleting warmth and kinship. In fact ones own disconnect with oneself has been the cause for a growing number of illnesses. While the illnesses have found favour with modern medical methods and treatment is available, the root of the problem does not get addressed well enough. </p><p class="text-sm"${_scopeId3}> When understanding the illness is necessary, the understanding of the person with the illness is more important. The wisdom of the Human being is the bedrock on which rests the management and therapy of disease. Rudolf Steiner (1861-1925), an Austrian spiritual scientist and Initiate, propounded the philosophy that today is called Anthroposophy (Anthropos—Human being, Sophia—Wisdom). The basis for all that is governing the planet earth, Man is at the epicentre of it. </p><p class="text-sm"${_scopeId3}> Anthroposophy has its headquarters in the Goetheanum in Dornach, Switzerland. This body governs the functioning of its different arms that encompasses General Anthroposophy, Anthroposophic Medicine, Eurythmy, Art Therapy, Biodynamic Farming, Economy, Architecture, Community, and Waldorf Pedagogy. You can learn more at <a href="https://www.goetheanum.org" target="_blank" class="text-[#44916F] font-bold hover:underline"${_scopeId3}>www.goetheanum.org</a>. </p></div>`);
                        } else {
                          _push4(`<!---->`);
                        }
                        _push4(`<button class="mt-2 text-sm font-bold text-[#C29470] hover:text-[#44916F] transition-colors flex items-center gap-1"${_scopeId3}>${ssrInterpolate(showMoreGlimpses.value ? "Show Less" : "Know More")} <svg xmlns="http://www.w3.org/2000/svg" class="${ssrRenderClass([showMoreGlimpses.value ? "rotate-180" : "", "h-4 w-4"])}" fill="none" viewBox="0 0 24 24" stroke="currentColor"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"${_scopeId3}></path></svg></button></div></div><div class="grid md:grid-cols-2 gap-6 mb-12"${_scopeId3}><div class="bg-[#B2D9C4]/10 p-6 rounded-xl border-l-4 border-[#44916F] shadow-sm"${_scopeId3}><h4 class="text-xl font-bold text-[#44916F] mb-3"${_scopeId3}>Mission</h4><p class="text-gray-700 leading-relaxed text-sm"${_scopeId3}> To develop and promote all inclusive perspective to view human being as a whole, not just his physical manifestation but his psychoemotional influences his environment, his interactions that contribute/influence his health and wellbeing. Our focus is salutogenesis, a state of being healthy, not just being disease free. </p></div><div class="bg-[#C29470]/10 p-6 rounded-xl border-l-4 border-[#C29470] shadow-sm"${_scopeId3}><h4 class="text-xl font-bold text-[#44916F] mb-3"${_scopeId3}>Vision</h4><ul class="text-gray-700 leading-relaxed text-sm space-y-2 list-disc list-inside marker:text-[#C29470]"${_scopeId3}><li${_scopeId3}>Facilitate and enable medical practitioners and therapist a holistic effective and fruitful approach to healing.</li><li${_scopeId3}>Facilitate exposure and training of professionals by conducting in-person and online course, programmes and workshops.</li><li${_scopeId3}>Facilitate periodic online and in-person professional gathering to promote and support interactions and learning among professionals.</li><li${_scopeId3}>Conduct workshop for the communities to help them have access to Anthroposophic medicine and Anthroposophic therapies.</li><li${_scopeId3}>Promoting and developing the practice of AM in India.</li></ul></div></div><div class="mb-12"${_scopeId3}><h5 class="text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2"${_scopeId3}>The Philosophy</h5><div class="bg-white p-6 rounded-lg border border-[#B2D9C4] mb-8"${_scopeId3}><h6 class="text-lg font-bold text-[#44916F] mb-4 text-center"${_scopeId3}>Understanding the Human Being</h6><div class="grid sm:grid-cols-2 gap-4"${_scopeId3}><div class="p-4 bg-white rounded-lg border border-[#C29470]/30"${_scopeId3}><span class="block font-bold text-[#44916F]"${_scopeId3}>Physical Body</span><span class="text-xs font-bold text-[#C29470] uppercase"${_scopeId3}>Annamaya Kosha</span><p class="text-sm mt-2"${_scopeId3}>Condensed, hard, and inanimate; shared with the mineral world.</p></div><div class="p-4 bg-white rounded-lg border border-[#C29470]/30"${_scopeId3}><span class="block font-bold text-[#44916F]"${_scopeId3}>Etheric Body</span><span class="text-xs font-bold text-[#C29470] uppercase"${_scopeId3}>Pranamaya Kosha</span><p class="text-sm mt-2"${_scopeId3}>The life force shared with plants; has water as its element.</p></div><div class="p-4 bg-white rounded-lg border border-[#C29470]/30"${_scopeId3}><span class="block font-bold text-[#44916F]"${_scopeId3}>Astral Body</span><span class="text-xs font-bold text-[#C29470] uppercase"${_scopeId3}>Monomaya Kosha</span><p class="text-sm mt-2"${_scopeId3}>Movement and feelings shared with the animal world; has air as its element.</p></div><div class="p-4 bg-white rounded-lg border border-[#C29470]/30"${_scopeId3}><span class="block font-bold text-[#44916F]"${_scopeId3}>Ego Body</span><span class="text-xs font-bold text-[#C29470] uppercase"${_scopeId3}>Vignanamaya Kosha</span><p class="text-sm mt-2"${_scopeId3}>The singular ability to think, choose, and judge; related to warmth or fire.</p></div></div></div><div class="mt-12"${_scopeId3}><h6 class="text-xl font-bold text-[#44916F] mb-6"${_scopeId3}>The Three Functional Parts of the Human Being</h6><div class="space-y-6"${_scopeId3}><div class="flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40"${_scopeId3}><div class="hidden sm:block text-[#44916F] font-bold text-2xl opacity-40"${_scopeId3}>01</div><div${_scopeId3}><p class="font-bold text-[#44916F] block mb-2 text-base"${_scopeId3}>Nerve Sense System</p><p class="text-sm text-gray-700 leading-relaxed"${_scopeId3}> Streams from above downwards into all parts of the body, governing the actions of the human being. The thinking human uses this element to ensure different parts of the body are properly governed and moved to function. </p></div></div><div class="flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40"${_scopeId3}><div class="hidden sm:block text-[#44916F] font-bold text-2xl opacity-40"${_scopeId3}>02</div><div${_scopeId3}><p class="font-bold text-[#44916F] block mb-2 text-base"${_scopeId3}>Rhythmic System</p><p class="text-sm text-gray-700 leading-relaxed"${_scopeId3}> Located in the middle, comprising the heart and lungs, which function incessantly until death. This system facilitates the taking in of air and purification of blood through rhythmic oxygenation. </p></div></div><div class="flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40"${_scopeId3}><div class="hidden sm:block text-[#44916F] font-bold text-2xl opacity-40"${_scopeId3}>03</div><div${_scopeId3}><p class="font-bold text-[#44916F] block mb-2 text-base"${_scopeId3}>Metabolic Movement or Limb System</p><p class="text-sm text-gray-700 leading-relaxed"${_scopeId3}> The lower aspect of the physical body that provides essential energy and fuel. It converts consumed food into something acceptable—a &quot;taking-ownership-of&quot; situation that facilitates usage across the body. </p></div></div></div><div class="mt-6 p-4 bg-[#C29470]/5 border-l-4 border-[#C29470] rounded-r-lg italic text-sm text-gray-700"${_scopeId3}> Good health is a prerequisite of balancing the cold, clinical hardened part of the Nerve Sense system with the warming, mobile Metabolic movement system. </div></div></div><div class="mb-12 bg-white rounded-xl shadow-sm border border-[#B2D9C4] overflow-hidden"${_scopeId3}><div class="bg-[#44916F] px-6 py-4"${_scopeId3}><h5 class="text-xl font-bold text-white"${_scopeId3}>Current Tasks of AMS</h5></div><div class="p-6 bg-[#B2D9C4]/5"${_scopeId3}><ul class="space-y-4"${_scopeId3}><li class="flex items-start"${_scopeId3}><svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId3}></path></svg><span class="text-gray-700 text-sm font-medium"${_scopeId3}>Supporting, developing and facilitating new initiatives/streams of Anthroposophic Medicine.</span></li><li class="flex items-start"${_scopeId3}><svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId3}></path></svg><span class="text-gray-700 text-sm font-medium"${_scopeId3}>Regulating and supporting to set up best practices for smooth functioning and delivery of various streams.</span></li><li class="flex items-start"${_scopeId3}><svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId3}></path></svg><span class="text-gray-700 text-sm font-medium"${_scopeId3}>Recognising duly trained Physicians and therapists and supporting their need to establish the stream.</span></li><li class="flex items-start"${_scopeId3}><svg class="w-5 h-5 text-[#C29470] mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"${_scopeId3}><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"${_scopeId3}></path></svg><span class="text-gray-700 text-sm font-medium"${_scopeId3}>Support conduct of Clinical studies for enriching the work done in India.</span></li></ul></div></div><div class="space-y-12"${_scopeId3}><div${_scopeId3}><h5 class="text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2"${_scopeId3}>Our Interactions</h5><div class="bg-white p-6 rounded-lg border border-[#B2D9C4]"${_scopeId3}><p class="text-gray-700 mb-6 text-sm"${_scopeId3}> We work together and support like minded organisations in briging this new paradigm in healing to be accessible to professionals, care givers and patients. </p><div class="flex flex-wrap gap-4"${_scopeId3}><a href="https://www.ivaa.info" target="_blank" class="px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"${_scopeId3}> Member of IVAA </a><a href="https://www.goetheanum.org" target="_blank" class="px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"${_scopeId3}> Medical Section of Goetheanum </a></div></div></div><div${_scopeId3}><h5 class="text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2"${_scopeId3}>The Different Arms of Anthroposophy</h5><p class="text-sm text-gray-700 mb-6"${_scopeId3}>Anthroposophy encompasses varied fields of human endeavour:</p><div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3"${_scopeId3}><!--[-->`);
                        ssrRenderList([
                          "Anthroposophic Medicine & Integrative Therapies",
                          "Pedagogy (Waldorf Schools)",
                          "Agriculture (Biodynamic Farming)",
                          "Eurythmy",
                          "Artistic Therapy",
                          "Curative Education",
                          "Camphill Movement",
                          "Architecture",
                          "Economy",
                          "Community Development"
                        ], (arm) => {
                          _push4(`<div class="p-3 bg-white border border-[#B2D9C4] rounded-lg text-center flex items-center justify-center min-h-[80px]"${_scopeId3}><span class="text-[10px] font-bold text-[#44916F] uppercase leading-tight"${_scopeId3}>${ssrInterpolate(arm)}</span></div>`);
                        });
                        _push4(`<!--]--></div></div><div${_scopeId3}><h5 class="text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2"${_scopeId3}>Our Collaborators</h5><div class="grid grid-cols-2 md:grid-cols-4 gap-4"${_scopeId3}><!--[-->`);
                        ssrRenderList(["Medical section Goetheanum", "AMS of Asia Pacific", "Individual organizations", "ASI", "Art therapy", "Eurythmy India", "Waldorf associations", "BDAI"], (collab) => {
                          _push4(`<div class="flex items-center justify-center p-3 border border-[#B2D9C4]/40 rounded-lg text-center bg-white h-20 text-[10px] font-bold text-[#44916F] uppercase tracking-tighter"${_scopeId3}>${ssrInterpolate(collab)}</div>`);
                        });
                        _push4(`<!--]--></div></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "mb-12 text-gray-700" }, [
                            createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2" }, "Glimpses of the AMS - India Chapter"),
                            createVNode("div", { class: "space-y-4 text-justify leading-relaxed" }, [
                              createVNode("p", { class: "text-sm" }, " In 2000, Dr. Susanna Reubake, an Anthroposophic Physician, came to India and initiated the interest of Anthroposophy and A.M. in two doctors: Dr. Lakshmi Prasanna and Dr. Swapna Narendra. The visit to IPMT in the Philippines by these two doctors spurred their interest and commitment to starting the organisation in India and thence came the IPMTs to India. "),
                              createVNode("p", { class: "text-sm" }, " The first 4 IPMT programs were held in Hyderabad starting in 2004. The movement has now travelled to Bangalore, Tamil Nadu, Mumbai, and Kolkata, and has now come back to Mumbai. As interest among other doctors grew, there was a need for focused programs, leading to expansion where bodies of medical professionals are now training in Anthroposophic Medicine, bolstered by the certification of doctors from varied specialities. "),
                              showMoreGlimpses.value ? (openBlock(), createBlock("div", {
                                key: 0,
                                class: "space-y-4 pt-2 border-t border-[#B2D9C4]/30 mt-4 animate-in fade-in duration-500"
                              }, [
                                createVNode("p", { class: "text-sm" }, " While we have in all the centuries of civilisation, been enamoured with the development of science and technology, and much invested in the developments that make ones work and living apparently easier and liveable. We have in the process been involved in the excesses of human endeavour that has come with a price. "),
                                createVNode("p", { class: "text-sm" }, " If one were to look back in the last 5 decades, what is obvious is that, there is a growing disconnect with ones own relationships—be they professional or personal. The material development and wealth created has been at the cost of depleting warmth and kinship. In fact ones own disconnect with oneself has been the cause for a growing number of illnesses. While the illnesses have found favour with modern medical methods and treatment is available, the root of the problem does not get addressed well enough. "),
                                createVNode("p", { class: "text-sm" }, " When understanding the illness is necessary, the understanding of the person with the illness is more important. The wisdom of the Human being is the bedrock on which rests the management and therapy of disease. Rudolf Steiner (1861-1925), an Austrian spiritual scientist and Initiate, propounded the philosophy that today is called Anthroposophy (Anthropos—Human being, Sophia—Wisdom). The basis for all that is governing the planet earth, Man is at the epicentre of it. "),
                                createVNode("p", { class: "text-sm" }, [
                                  createTextVNode(" Anthroposophy has its headquarters in the Goetheanum in Dornach, Switzerland. This body governs the functioning of its different arms that encompasses General Anthroposophy, Anthroposophic Medicine, Eurythmy, Art Therapy, Biodynamic Farming, Economy, Architecture, Community, and Waldorf Pedagogy. You can learn more at "),
                                  createVNode("a", {
                                    href: "https://www.goetheanum.org",
                                    target: "_blank",
                                    class: "text-[#44916F] font-bold hover:underline"
                                  }, "www.goetheanum.org"),
                                  createTextVNode(". ")
                                ])
                              ])) : createCommentVNode("", true),
                              createVNode("button", {
                                onClick: ($event) => showMoreGlimpses.value = !showMoreGlimpses.value,
                                class: "mt-2 text-sm font-bold text-[#C29470] hover:text-[#44916F] transition-colors flex items-center gap-1"
                              }, [
                                createTextVNode(toDisplayString(showMoreGlimpses.value ? "Show Less" : "Know More") + " ", 1),
                                (openBlock(), createBlock("svg", {
                                  xmlns: "http://www.w3.org/2000/svg",
                                  class: ["h-4 w-4", showMoreGlimpses.value ? "rotate-180" : ""],
                                  fill: "none",
                                  viewBox: "0 0 24 24",
                                  stroke: "currentColor"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M19 9l-7 7-7-7"
                                  })
                                ], 2))
                              ], 8, ["onClick"])
                            ])
                          ]),
                          createVNode("div", { class: "grid md:grid-cols-2 gap-6 mb-12" }, [
                            createVNode("div", { class: "bg-[#B2D9C4]/10 p-6 rounded-xl border-l-4 border-[#44916F] shadow-sm" }, [
                              createVNode("h4", { class: "text-xl font-bold text-[#44916F] mb-3" }, "Mission"),
                              createVNode("p", { class: "text-gray-700 leading-relaxed text-sm" }, " To develop and promote all inclusive perspective to view human being as a whole, not just his physical manifestation but his psychoemotional influences his environment, his interactions that contribute/influence his health and wellbeing. Our focus is salutogenesis, a state of being healthy, not just being disease free. ")
                            ]),
                            createVNode("div", { class: "bg-[#C29470]/10 p-6 rounded-xl border-l-4 border-[#C29470] shadow-sm" }, [
                              createVNode("h4", { class: "text-xl font-bold text-[#44916F] mb-3" }, "Vision"),
                              createVNode("ul", { class: "text-gray-700 leading-relaxed text-sm space-y-2 list-disc list-inside marker:text-[#C29470]" }, [
                                createVNode("li", null, "Facilitate and enable medical practitioners and therapist a holistic effective and fruitful approach to healing."),
                                createVNode("li", null, "Facilitate exposure and training of professionals by conducting in-person and online course, programmes and workshops."),
                                createVNode("li", null, "Facilitate periodic online and in-person professional gathering to promote and support interactions and learning among professionals."),
                                createVNode("li", null, "Conduct workshop for the communities to help them have access to Anthroposophic medicine and Anthroposophic therapies."),
                                createVNode("li", null, "Promoting and developing the practice of AM in India.")
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "mb-12" }, [
                            createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "The Philosophy"),
                            createVNode("div", { class: "bg-white p-6 rounded-lg border border-[#B2D9C4] mb-8" }, [
                              createVNode("h6", { class: "text-lg font-bold text-[#44916F] mb-4 text-center" }, "Understanding the Human Being"),
                              createVNode("div", { class: "grid sm:grid-cols-2 gap-4" }, [
                                createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                  createVNode("span", { class: "block font-bold text-[#44916F]" }, "Physical Body"),
                                  createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Annamaya Kosha"),
                                  createVNode("p", { class: "text-sm mt-2" }, "Condensed, hard, and inanimate; shared with the mineral world.")
                                ]),
                                createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                  createVNode("span", { class: "block font-bold text-[#44916F]" }, "Etheric Body"),
                                  createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Pranamaya Kosha"),
                                  createVNode("p", { class: "text-sm mt-2" }, "The life force shared with plants; has water as its element.")
                                ]),
                                createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                  createVNode("span", { class: "block font-bold text-[#44916F]" }, "Astral Body"),
                                  createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Monomaya Kosha"),
                                  createVNode("p", { class: "text-sm mt-2" }, "Movement and feelings shared with the animal world; has air as its element.")
                                ]),
                                createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                  createVNode("span", { class: "block font-bold text-[#44916F]" }, "Ego Body"),
                                  createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Vignanamaya Kosha"),
                                  createVNode("p", { class: "text-sm mt-2" }, "The singular ability to think, choose, and judge; related to warmth or fire.")
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "mt-12" }, [
                              createVNode("h6", { class: "text-xl font-bold text-[#44916F] mb-6" }, "The Three Functional Parts of the Human Being"),
                              createVNode("div", { class: "space-y-6" }, [
                                createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                                  createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "01"),
                                  createVNode("div", null, [
                                    createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Nerve Sense System"),
                                    createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, " Streams from above downwards into all parts of the body, governing the actions of the human being. The thinking human uses this element to ensure different parts of the body are properly governed and moved to function. ")
                                  ])
                                ]),
                                createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                                  createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "02"),
                                  createVNode("div", null, [
                                    createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Rhythmic System"),
                                    createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, " Located in the middle, comprising the heart and lungs, which function incessantly until death. This system facilitates the taking in of air and purification of blood through rhythmic oxygenation. ")
                                  ])
                                ]),
                                createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                                  createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "03"),
                                  createVNode("div", null, [
                                    createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Metabolic Movement or Limb System"),
                                    createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, ' The lower aspect of the physical body that provides essential energy and fuel. It converts consumed food into something acceptable—a "taking-ownership-of" situation that facilitates usage across the body. ')
                                  ])
                                ])
                              ]),
                              createVNode("div", { class: "mt-6 p-4 bg-[#C29470]/5 border-l-4 border-[#C29470] rounded-r-lg italic text-sm text-gray-700" }, " Good health is a prerequisite of balancing the cold, clinical hardened part of the Nerve Sense system with the warming, mobile Metabolic movement system. ")
                            ])
                          ]),
                          createVNode("div", { class: "mb-12 bg-white rounded-xl shadow-sm border border-[#B2D9C4] overflow-hidden" }, [
                            createVNode("div", { class: "bg-[#44916F] px-6 py-4" }, [
                              createVNode("h5", { class: "text-xl font-bold text-white" }, "Current Tasks of AMS")
                            ]),
                            createVNode("div", { class: "p-6 bg-[#B2D9C4]/5" }, [
                              createVNode("ul", { class: "space-y-4" }, [
                                createVNode("li", { class: "flex items-start" }, [
                                  (openBlock(), createBlock("svg", {
                                    class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24"
                                  }, [
                                    createVNode("path", {
                                      "stroke-linecap": "round",
                                      "stroke-linejoin": "round",
                                      "stroke-width": "2",
                                      d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    })
                                  ])),
                                  createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Supporting, developing and facilitating new initiatives/streams of Anthroposophic Medicine.")
                                ]),
                                createVNode("li", { class: "flex items-start" }, [
                                  (openBlock(), createBlock("svg", {
                                    class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24"
                                  }, [
                                    createVNode("path", {
                                      "stroke-linecap": "round",
                                      "stroke-linejoin": "round",
                                      "stroke-width": "2",
                                      d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    })
                                  ])),
                                  createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Regulating and supporting to set up best practices for smooth functioning and delivery of various streams.")
                                ]),
                                createVNode("li", { class: "flex items-start" }, [
                                  (openBlock(), createBlock("svg", {
                                    class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24"
                                  }, [
                                    createVNode("path", {
                                      "stroke-linecap": "round",
                                      "stroke-linejoin": "round",
                                      "stroke-width": "2",
                                      d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    })
                                  ])),
                                  createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Recognising duly trained Physicians and therapists and supporting their need to establish the stream.")
                                ]),
                                createVNode("li", { class: "flex items-start" }, [
                                  (openBlock(), createBlock("svg", {
                                    class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24"
                                  }, [
                                    createVNode("path", {
                                      "stroke-linecap": "round",
                                      "stroke-linejoin": "round",
                                      "stroke-width": "2",
                                      d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                    })
                                  ])),
                                  createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Support conduct of Clinical studies for enriching the work done in India.")
                                ])
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "space-y-12" }, [
                            createVNode("div", null, [
                              createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2" }, "Our Interactions"),
                              createVNode("div", { class: "bg-white p-6 rounded-lg border border-[#B2D9C4]" }, [
                                createVNode("p", { class: "text-gray-700 mb-6 text-sm" }, " We work together and support like minded organisations in briging this new paradigm in healing to be accessible to professionals, care givers and patients. "),
                                createVNode("div", { class: "flex flex-wrap gap-4" }, [
                                  createVNode("a", {
                                    href: "https://www.ivaa.info",
                                    target: "_blank",
                                    class: "px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"
                                  }, " Member of IVAA "),
                                  createVNode("a", {
                                    href: "https://www.goetheanum.org",
                                    target: "_blank",
                                    class: "px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"
                                  }, " Medical Section of Goetheanum ")
                                ])
                              ])
                            ]),
                            createVNode("div", null, [
                              createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "The Different Arms of Anthroposophy"),
                              createVNode("p", { class: "text-sm text-gray-700 mb-6" }, "Anthroposophy encompasses varied fields of human endeavour:"),
                              createVNode("div", { class: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3" }, [
                                (openBlock(), createBlock(Fragment, null, renderList([
                                  "Anthroposophic Medicine & Integrative Therapies",
                                  "Pedagogy (Waldorf Schools)",
                                  "Agriculture (Biodynamic Farming)",
                                  "Eurythmy",
                                  "Artistic Therapy",
                                  "Curative Education",
                                  "Camphill Movement",
                                  "Architecture",
                                  "Economy",
                                  "Community Development"
                                ], (arm) => {
                                  return createVNode("div", {
                                    key: arm,
                                    class: "p-3 bg-white border border-[#B2D9C4] rounded-lg text-center flex items-center justify-center min-h-[80px]"
                                  }, [
                                    createVNode("span", { class: "text-[10px] font-bold text-[#44916F] uppercase leading-tight" }, toDisplayString(arm), 1)
                                  ]);
                                }), 64))
                              ])
                            ]),
                            createVNode("div", null, [
                              createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "Our Collaborators"),
                              createVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-4" }, [
                                (openBlock(), createBlock(Fragment, null, renderList(["Medical section Goetheanum", "AMS of Asia Pacific", "Individual organizations", "ASI", "Art therapy", "Eurythmy India", "Waldorf associations", "BDAI"], (collab) => {
                                  return createVNode("div", {
                                    key: collab,
                                    class: "flex items-center justify-center p-3 border border-[#B2D9C4]/40 rounded-lg text-center bg-white h-20 text-[10px] font-bold text-[#44916F] uppercase tracking-tighter"
                                  }, toDisplayString(collab), 1);
                                }), 64))
                              ])
                            ])
                          ])
                        ];
                      }
                    }),
                    aside: withCtx((_3, _push4, _parent4, _scopeId3) => {
                      if (_push4) {
                        _push4(`<div class="bg-white rounded-xl shadow-md border border-[#C29470]/30 overflow-hidden sticky top-4"${_scopeId3}><div class="bg-[#44916F] p-4"${_scopeId3}><h5 class="text-white font-bold m-0 text-lg"${_scopeId3}>Working Group</h5><p class="text-[#B2D9C4] text-xs"${_scopeId3}>AMS India Office Bearers</p></div><div class="p-5 space-y-6"${_scopeId3}><!--[-->`);
                        ssrRenderList(workingGroupMembers, (member) => {
                          _push4(`<div class="flex items-center gap-4 group cursor-pointer"${_scopeId3}>`);
                          _push4(ssrRenderComponent(unref(Link), {
                            href: `/about-us/people/${member.slug}`,
                            class: "flex items-center gap-4 flex-1"
                          }, {
                            default: withCtx((_4, _push5, _parent5, _scopeId4) => {
                              if (_push5) {
                                _push5(`<img${ssrRenderAttr("src", member.photo)}${ssrRenderAttr("alt", member.name)} class="w-12 h-12 rounded-full border-2 border-[#C29470] p-0.5 hover:border-[#44916F] transition-colors object-cover"${_scopeId4}><div${_scopeId4}><p class="text-[10px] font-bold text-[#C29470] uppercase"${_scopeId4}>${ssrInterpolate(member.role)}</p><p class="text-sm font-bold text-[#44916F] group-hover:text-[#C29470] transition-colors"${_scopeId4}>${ssrInterpolate(member.name)}</p></div>`);
                              } else {
                                return [
                                  createVNode("img", {
                                    src: member.photo,
                                    alt: member.name,
                                    class: "w-12 h-12 rounded-full border-2 border-[#C29470] p-0.5 hover:border-[#44916F] transition-colors object-cover",
                                    onError: (event) => handleImageError(event, member)
                                  }, null, 40, ["src", "alt", "onError"]),
                                  createVNode("div", null, [
                                    createVNode("p", { class: "text-[10px] font-bold text-[#C29470] uppercase" }, toDisplayString(member.role), 1),
                                    createVNode("p", { class: "text-sm font-bold text-[#44916F] group-hover:text-[#C29470] transition-colors" }, toDisplayString(member.name), 1)
                                  ])
                                ];
                              }
                            }),
                            _: 2
                          }, _parent4, _scopeId3));
                          _push4(`</div>`);
                        });
                        _push4(`<!--]--></div></div>`);
                      } else {
                        return [
                          createVNode("div", { class: "bg-white rounded-xl shadow-md border border-[#C29470]/30 overflow-hidden sticky top-4" }, [
                            createVNode("div", { class: "bg-[#44916F] p-4" }, [
                              createVNode("h5", { class: "text-white font-bold m-0 text-lg" }, "Working Group"),
                              createVNode("p", { class: "text-[#B2D9C4] text-xs" }, "AMS India Office Bearers")
                            ]),
                            createVNode("div", { class: "p-5 space-y-6" }, [
                              (openBlock(), createBlock(Fragment, null, renderList(workingGroupMembers, (member) => {
                                return createVNode("div", {
                                  key: member.id,
                                  class: "flex items-center gap-4 group cursor-pointer"
                                }, [
                                  createVNode(unref(Link), {
                                    href: `/about-us/people/${member.slug}`,
                                    class: "flex items-center gap-4 flex-1"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode("img", {
                                        src: member.photo,
                                        alt: member.name,
                                        class: "w-12 h-12 rounded-full border-2 border-[#C29470] p-0.5 hover:border-[#44916F] transition-colors object-cover",
                                        onError: (event) => handleImageError(event, member)
                                      }, null, 40, ["src", "alt", "onError"]),
                                      createVNode("div", null, [
                                        createVNode("p", { class: "text-[10px] font-bold text-[#C29470] uppercase" }, toDisplayString(member.role), 1),
                                        createVNode("p", { class: "text-sm font-bold text-[#44916F] group-hover:text-[#C29470] transition-colors" }, toDisplayString(member.name), 1)
                                      ])
                                    ]),
                                    _: 2
                                  }, 1032, ["href"])
                                ]);
                              }), 64))
                            ])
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
                        createVNode("div", { class: "mb-12 text-gray-700" }, [
                          createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2" }, "Glimpses of the AMS - India Chapter"),
                          createVNode("div", { class: "space-y-4 text-justify leading-relaxed" }, [
                            createVNode("p", { class: "text-sm" }, " In 2000, Dr. Susanna Reubake, an Anthroposophic Physician, came to India and initiated the interest of Anthroposophy and A.M. in two doctors: Dr. Lakshmi Prasanna and Dr. Swapna Narendra. The visit to IPMT in the Philippines by these two doctors spurred their interest and commitment to starting the organisation in India and thence came the IPMTs to India. "),
                            createVNode("p", { class: "text-sm" }, " The first 4 IPMT programs were held in Hyderabad starting in 2004. The movement has now travelled to Bangalore, Tamil Nadu, Mumbai, and Kolkata, and has now come back to Mumbai. As interest among other doctors grew, there was a need for focused programs, leading to expansion where bodies of medical professionals are now training in Anthroposophic Medicine, bolstered by the certification of doctors from varied specialities. "),
                            showMoreGlimpses.value ? (openBlock(), createBlock("div", {
                              key: 0,
                              class: "space-y-4 pt-2 border-t border-[#B2D9C4]/30 mt-4 animate-in fade-in duration-500"
                            }, [
                              createVNode("p", { class: "text-sm" }, " While we have in all the centuries of civilisation, been enamoured with the development of science and technology, and much invested in the developments that make ones work and living apparently easier and liveable. We have in the process been involved in the excesses of human endeavour that has come with a price. "),
                              createVNode("p", { class: "text-sm" }, " If one were to look back in the last 5 decades, what is obvious is that, there is a growing disconnect with ones own relationships—be they professional or personal. The material development and wealth created has been at the cost of depleting warmth and kinship. In fact ones own disconnect with oneself has been the cause for a growing number of illnesses. While the illnesses have found favour with modern medical methods and treatment is available, the root of the problem does not get addressed well enough. "),
                              createVNode("p", { class: "text-sm" }, " When understanding the illness is necessary, the understanding of the person with the illness is more important. The wisdom of the Human being is the bedrock on which rests the management and therapy of disease. Rudolf Steiner (1861-1925), an Austrian spiritual scientist and Initiate, propounded the philosophy that today is called Anthroposophy (Anthropos—Human being, Sophia—Wisdom). The basis for all that is governing the planet earth, Man is at the epicentre of it. "),
                              createVNode("p", { class: "text-sm" }, [
                                createTextVNode(" Anthroposophy has its headquarters in the Goetheanum in Dornach, Switzerland. This body governs the functioning of its different arms that encompasses General Anthroposophy, Anthroposophic Medicine, Eurythmy, Art Therapy, Biodynamic Farming, Economy, Architecture, Community, and Waldorf Pedagogy. You can learn more at "),
                                createVNode("a", {
                                  href: "https://www.goetheanum.org",
                                  target: "_blank",
                                  class: "text-[#44916F] font-bold hover:underline"
                                }, "www.goetheanum.org"),
                                createTextVNode(". ")
                              ])
                            ])) : createCommentVNode("", true),
                            createVNode("button", {
                              onClick: ($event) => showMoreGlimpses.value = !showMoreGlimpses.value,
                              class: "mt-2 text-sm font-bold text-[#C29470] hover:text-[#44916F] transition-colors flex items-center gap-1"
                            }, [
                              createTextVNode(toDisplayString(showMoreGlimpses.value ? "Show Less" : "Know More") + " ", 1),
                              (openBlock(), createBlock("svg", {
                                xmlns: "http://www.w3.org/2000/svg",
                                class: ["h-4 w-4", showMoreGlimpses.value ? "rotate-180" : ""],
                                fill: "none",
                                viewBox: "0 0 24 24",
                                stroke: "currentColor"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M19 9l-7 7-7-7"
                                })
                              ], 2))
                            ], 8, ["onClick"])
                          ])
                        ]),
                        createVNode("div", { class: "grid md:grid-cols-2 gap-6 mb-12" }, [
                          createVNode("div", { class: "bg-[#B2D9C4]/10 p-6 rounded-xl border-l-4 border-[#44916F] shadow-sm" }, [
                            createVNode("h4", { class: "text-xl font-bold text-[#44916F] mb-3" }, "Mission"),
                            createVNode("p", { class: "text-gray-700 leading-relaxed text-sm" }, " To develop and promote all inclusive perspective to view human being as a whole, not just his physical manifestation but his psychoemotional influences his environment, his interactions that contribute/influence his health and wellbeing. Our focus is salutogenesis, a state of being healthy, not just being disease free. ")
                          ]),
                          createVNode("div", { class: "bg-[#C29470]/10 p-6 rounded-xl border-l-4 border-[#C29470] shadow-sm" }, [
                            createVNode("h4", { class: "text-xl font-bold text-[#44916F] mb-3" }, "Vision"),
                            createVNode("ul", { class: "text-gray-700 leading-relaxed text-sm space-y-2 list-disc list-inside marker:text-[#C29470]" }, [
                              createVNode("li", null, "Facilitate and enable medical practitioners and therapist a holistic effective and fruitful approach to healing."),
                              createVNode("li", null, "Facilitate exposure and training of professionals by conducting in-person and online course, programmes and workshops."),
                              createVNode("li", null, "Facilitate periodic online and in-person professional gathering to promote and support interactions and learning among professionals."),
                              createVNode("li", null, "Conduct workshop for the communities to help them have access to Anthroposophic medicine and Anthroposophic therapies."),
                              createVNode("li", null, "Promoting and developing the practice of AM in India.")
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "mb-12" }, [
                          createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "The Philosophy"),
                          createVNode("div", { class: "bg-white p-6 rounded-lg border border-[#B2D9C4] mb-8" }, [
                            createVNode("h6", { class: "text-lg font-bold text-[#44916F] mb-4 text-center" }, "Understanding the Human Being"),
                            createVNode("div", { class: "grid sm:grid-cols-2 gap-4" }, [
                              createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                createVNode("span", { class: "block font-bold text-[#44916F]" }, "Physical Body"),
                                createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Annamaya Kosha"),
                                createVNode("p", { class: "text-sm mt-2" }, "Condensed, hard, and inanimate; shared with the mineral world.")
                              ]),
                              createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                createVNode("span", { class: "block font-bold text-[#44916F]" }, "Etheric Body"),
                                createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Pranamaya Kosha"),
                                createVNode("p", { class: "text-sm mt-2" }, "The life force shared with plants; has water as its element.")
                              ]),
                              createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                createVNode("span", { class: "block font-bold text-[#44916F]" }, "Astral Body"),
                                createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Monomaya Kosha"),
                                createVNode("p", { class: "text-sm mt-2" }, "Movement and feelings shared with the animal world; has air as its element.")
                              ]),
                              createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                                createVNode("span", { class: "block font-bold text-[#44916F]" }, "Ego Body"),
                                createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Vignanamaya Kosha"),
                                createVNode("p", { class: "text-sm mt-2" }, "The singular ability to think, choose, and judge; related to warmth or fire.")
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "mt-12" }, [
                            createVNode("h6", { class: "text-xl font-bold text-[#44916F] mb-6" }, "The Three Functional Parts of the Human Being"),
                            createVNode("div", { class: "space-y-6" }, [
                              createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                                createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "01"),
                                createVNode("div", null, [
                                  createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Nerve Sense System"),
                                  createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, " Streams from above downwards into all parts of the body, governing the actions of the human being. The thinking human uses this element to ensure different parts of the body are properly governed and moved to function. ")
                                ])
                              ]),
                              createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                                createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "02"),
                                createVNode("div", null, [
                                  createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Rhythmic System"),
                                  createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, " Located in the middle, comprising the heart and lungs, which function incessantly until death. This system facilitates the taking in of air and purification of blood through rhythmic oxygenation. ")
                                ])
                              ]),
                              createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                                createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "03"),
                                createVNode("div", null, [
                                  createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Metabolic Movement or Limb System"),
                                  createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, ' The lower aspect of the physical body that provides essential energy and fuel. It converts consumed food into something acceptable—a "taking-ownership-of" situation that facilitates usage across the body. ')
                                ])
                              ])
                            ]),
                            createVNode("div", { class: "mt-6 p-4 bg-[#C29470]/5 border-l-4 border-[#C29470] rounded-r-lg italic text-sm text-gray-700" }, " Good health is a prerequisite of balancing the cold, clinical hardened part of the Nerve Sense system with the warming, mobile Metabolic movement system. ")
                          ])
                        ]),
                        createVNode("div", { class: "mb-12 bg-white rounded-xl shadow-sm border border-[#B2D9C4] overflow-hidden" }, [
                          createVNode("div", { class: "bg-[#44916F] px-6 py-4" }, [
                            createVNode("h5", { class: "text-xl font-bold text-white" }, "Current Tasks of AMS")
                          ]),
                          createVNode("div", { class: "p-6 bg-[#B2D9C4]/5" }, [
                            createVNode("ul", { class: "space-y-4" }, [
                              createVNode("li", { class: "flex items-start" }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                  })
                                ])),
                                createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Supporting, developing and facilitating new initiatives/streams of Anthroposophic Medicine.")
                              ]),
                              createVNode("li", { class: "flex items-start" }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                  })
                                ])),
                                createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Regulating and supporting to set up best practices for smooth functioning and delivery of various streams.")
                              ]),
                              createVNode("li", { class: "flex items-start" }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                  })
                                ])),
                                createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Recognising duly trained Physicians and therapists and supporting their need to establish the stream.")
                              ]),
                              createVNode("li", { class: "flex items-start" }, [
                                (openBlock(), createBlock("svg", {
                                  class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                  fill: "none",
                                  stroke: "currentColor",
                                  viewBox: "0 0 24 24"
                                }, [
                                  createVNode("path", {
                                    "stroke-linecap": "round",
                                    "stroke-linejoin": "round",
                                    "stroke-width": "2",
                                    d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                  })
                                ])),
                                createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Support conduct of Clinical studies for enriching the work done in India.")
                              ])
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "space-y-12" }, [
                          createVNode("div", null, [
                            createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2" }, "Our Interactions"),
                            createVNode("div", { class: "bg-white p-6 rounded-lg border border-[#B2D9C4]" }, [
                              createVNode("p", { class: "text-gray-700 mb-6 text-sm" }, " We work together and support like minded organisations in briging this new paradigm in healing to be accessible to professionals, care givers and patients. "),
                              createVNode("div", { class: "flex flex-wrap gap-4" }, [
                                createVNode("a", {
                                  href: "https://www.ivaa.info",
                                  target: "_blank",
                                  class: "px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"
                                }, " Member of IVAA "),
                                createVNode("a", {
                                  href: "https://www.goetheanum.org",
                                  target: "_blank",
                                  class: "px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"
                                }, " Medical Section of Goetheanum ")
                              ])
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "The Different Arms of Anthroposophy"),
                            createVNode("p", { class: "text-sm text-gray-700 mb-6" }, "Anthroposophy encompasses varied fields of human endeavour:"),
                            createVNode("div", { class: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3" }, [
                              (openBlock(), createBlock(Fragment, null, renderList([
                                "Anthroposophic Medicine & Integrative Therapies",
                                "Pedagogy (Waldorf Schools)",
                                "Agriculture (Biodynamic Farming)",
                                "Eurythmy",
                                "Artistic Therapy",
                                "Curative Education",
                                "Camphill Movement",
                                "Architecture",
                                "Economy",
                                "Community Development"
                              ], (arm) => {
                                return createVNode("div", {
                                  key: arm,
                                  class: "p-3 bg-white border border-[#B2D9C4] rounded-lg text-center flex items-center justify-center min-h-[80px]"
                                }, [
                                  createVNode("span", { class: "text-[10px] font-bold text-[#44916F] uppercase leading-tight" }, toDisplayString(arm), 1)
                                ]);
                              }), 64))
                            ])
                          ]),
                          createVNode("div", null, [
                            createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "Our Collaborators"),
                            createVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-4" }, [
                              (openBlock(), createBlock(Fragment, null, renderList(["Medical section Goetheanum", "AMS of Asia Pacific", "Individual organizations", "ASI", "Art therapy", "Eurythmy India", "Waldorf associations", "BDAI"], (collab) => {
                                return createVNode("div", {
                                  key: collab,
                                  class: "flex items-center justify-center p-3 border border-[#B2D9C4]/40 rounded-lg text-center bg-white h-20 text-[10px] font-bold text-[#44916F] uppercase tracking-tighter"
                                }, toDisplayString(collab), 1);
                              }), 64))
                            ])
                          ])
                        ])
                      ]),
                      aside: withCtx(() => [
                        createVNode("div", { class: "bg-white rounded-xl shadow-md border border-[#C29470]/30 overflow-hidden sticky top-4" }, [
                          createVNode("div", { class: "bg-[#44916F] p-4" }, [
                            createVNode("h5", { class: "text-white font-bold m-0 text-lg" }, "Working Group"),
                            createVNode("p", { class: "text-[#B2D9C4] text-xs" }, "AMS India Office Bearers")
                          ]),
                          createVNode("div", { class: "p-5 space-y-6" }, [
                            (openBlock(), createBlock(Fragment, null, renderList(workingGroupMembers, (member) => {
                              return createVNode("div", {
                                key: member.id,
                                class: "flex items-center gap-4 group cursor-pointer"
                              }, [
                                createVNode(unref(Link), {
                                  href: `/about-us/people/${member.slug}`,
                                  class: "flex items-center gap-4 flex-1"
                                }, {
                                  default: withCtx(() => [
                                    createVNode("img", {
                                      src: member.photo,
                                      alt: member.name,
                                      class: "w-12 h-12 rounded-full border-2 border-[#C29470] p-0.5 hover:border-[#44916F] transition-colors object-cover",
                                      onError: (event) => handleImageError(event, member)
                                    }, null, 40, ["src", "alt", "onError"]),
                                    createVNode("div", null, [
                                      createVNode("p", { class: "text-[10px] font-bold text-[#C29470] uppercase" }, toDisplayString(member.role), 1),
                                      createVNode("p", { class: "text-sm font-bold text-[#44916F] group-hover:text-[#C29470] transition-colors" }, toDisplayString(member.name), 1)
                                    ])
                                  ]),
                                  _: 2
                                }, 1032, ["href"])
                              ]);
                            }), 64))
                          ])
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
                title: "About Us",
                items: [
                  { name: "About Us", route: "about" }
                ]
              }, {
                default: withCtx(() => [
                  createVNode(_sfc_main$1, null, {
                    article: withCtx(() => [
                      createVNode("div", { class: "mb-12 text-gray-700" }, [
                        createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2" }, "Glimpses of the AMS - India Chapter"),
                        createVNode("div", { class: "space-y-4 text-justify leading-relaxed" }, [
                          createVNode("p", { class: "text-sm" }, " In 2000, Dr. Susanna Reubake, an Anthroposophic Physician, came to India and initiated the interest of Anthroposophy and A.M. in two doctors: Dr. Lakshmi Prasanna and Dr. Swapna Narendra. The visit to IPMT in the Philippines by these two doctors spurred their interest and commitment to starting the organisation in India and thence came the IPMTs to India. "),
                          createVNode("p", { class: "text-sm" }, " The first 4 IPMT programs were held in Hyderabad starting in 2004. The movement has now travelled to Bangalore, Tamil Nadu, Mumbai, and Kolkata, and has now come back to Mumbai. As interest among other doctors grew, there was a need for focused programs, leading to expansion where bodies of medical professionals are now training in Anthroposophic Medicine, bolstered by the certification of doctors from varied specialities. "),
                          showMoreGlimpses.value ? (openBlock(), createBlock("div", {
                            key: 0,
                            class: "space-y-4 pt-2 border-t border-[#B2D9C4]/30 mt-4 animate-in fade-in duration-500"
                          }, [
                            createVNode("p", { class: "text-sm" }, " While we have in all the centuries of civilisation, been enamoured with the development of science and technology, and much invested in the developments that make ones work and living apparently easier and liveable. We have in the process been involved in the excesses of human endeavour that has come with a price. "),
                            createVNode("p", { class: "text-sm" }, " If one were to look back in the last 5 decades, what is obvious is that, there is a growing disconnect with ones own relationships—be they professional or personal. The material development and wealth created has been at the cost of depleting warmth and kinship. In fact ones own disconnect with oneself has been the cause for a growing number of illnesses. While the illnesses have found favour with modern medical methods and treatment is available, the root of the problem does not get addressed well enough. "),
                            createVNode("p", { class: "text-sm" }, " When understanding the illness is necessary, the understanding of the person with the illness is more important. The wisdom of the Human being is the bedrock on which rests the management and therapy of disease. Rudolf Steiner (1861-1925), an Austrian spiritual scientist and Initiate, propounded the philosophy that today is called Anthroposophy (Anthropos—Human being, Sophia—Wisdom). The basis for all that is governing the planet earth, Man is at the epicentre of it. "),
                            createVNode("p", { class: "text-sm" }, [
                              createTextVNode(" Anthroposophy has its headquarters in the Goetheanum in Dornach, Switzerland. This body governs the functioning of its different arms that encompasses General Anthroposophy, Anthroposophic Medicine, Eurythmy, Art Therapy, Biodynamic Farming, Economy, Architecture, Community, and Waldorf Pedagogy. You can learn more at "),
                              createVNode("a", {
                                href: "https://www.goetheanum.org",
                                target: "_blank",
                                class: "text-[#44916F] font-bold hover:underline"
                              }, "www.goetheanum.org"),
                              createTextVNode(". ")
                            ])
                          ])) : createCommentVNode("", true),
                          createVNode("button", {
                            onClick: ($event) => showMoreGlimpses.value = !showMoreGlimpses.value,
                            class: "mt-2 text-sm font-bold text-[#C29470] hover:text-[#44916F] transition-colors flex items-center gap-1"
                          }, [
                            createTextVNode(toDisplayString(showMoreGlimpses.value ? "Show Less" : "Know More") + " ", 1),
                            (openBlock(), createBlock("svg", {
                              xmlns: "http://www.w3.org/2000/svg",
                              class: ["h-4 w-4", showMoreGlimpses.value ? "rotate-180" : ""],
                              fill: "none",
                              viewBox: "0 0 24 24",
                              stroke: "currentColor"
                            }, [
                              createVNode("path", {
                                "stroke-linecap": "round",
                                "stroke-linejoin": "round",
                                "stroke-width": "2",
                                d: "M19 9l-7 7-7-7"
                              })
                            ], 2))
                          ], 8, ["onClick"])
                        ])
                      ]),
                      createVNode("div", { class: "grid md:grid-cols-2 gap-6 mb-12" }, [
                        createVNode("div", { class: "bg-[#B2D9C4]/10 p-6 rounded-xl border-l-4 border-[#44916F] shadow-sm" }, [
                          createVNode("h4", { class: "text-xl font-bold text-[#44916F] mb-3" }, "Mission"),
                          createVNode("p", { class: "text-gray-700 leading-relaxed text-sm" }, " To develop and promote all inclusive perspective to view human being as a whole, not just his physical manifestation but his psychoemotional influences his environment, his interactions that contribute/influence his health and wellbeing. Our focus is salutogenesis, a state of being healthy, not just being disease free. ")
                        ]),
                        createVNode("div", { class: "bg-[#C29470]/10 p-6 rounded-xl border-l-4 border-[#C29470] shadow-sm" }, [
                          createVNode("h4", { class: "text-xl font-bold text-[#44916F] mb-3" }, "Vision"),
                          createVNode("ul", { class: "text-gray-700 leading-relaxed text-sm space-y-2 list-disc list-inside marker:text-[#C29470]" }, [
                            createVNode("li", null, "Facilitate and enable medical practitioners and therapist a holistic effective and fruitful approach to healing."),
                            createVNode("li", null, "Facilitate exposure and training of professionals by conducting in-person and online course, programmes and workshops."),
                            createVNode("li", null, "Facilitate periodic online and in-person professional gathering to promote and support interactions and learning among professionals."),
                            createVNode("li", null, "Conduct workshop for the communities to help them have access to Anthroposophic medicine and Anthroposophic therapies."),
                            createVNode("li", null, "Promoting and developing the practice of AM in India.")
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "mb-12" }, [
                        createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "The Philosophy"),
                        createVNode("div", { class: "bg-white p-6 rounded-lg border border-[#B2D9C4] mb-8" }, [
                          createVNode("h6", { class: "text-lg font-bold text-[#44916F] mb-4 text-center" }, "Understanding the Human Being"),
                          createVNode("div", { class: "grid sm:grid-cols-2 gap-4" }, [
                            createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                              createVNode("span", { class: "block font-bold text-[#44916F]" }, "Physical Body"),
                              createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Annamaya Kosha"),
                              createVNode("p", { class: "text-sm mt-2" }, "Condensed, hard, and inanimate; shared with the mineral world.")
                            ]),
                            createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                              createVNode("span", { class: "block font-bold text-[#44916F]" }, "Etheric Body"),
                              createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Pranamaya Kosha"),
                              createVNode("p", { class: "text-sm mt-2" }, "The life force shared with plants; has water as its element.")
                            ]),
                            createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                              createVNode("span", { class: "block font-bold text-[#44916F]" }, "Astral Body"),
                              createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Monomaya Kosha"),
                              createVNode("p", { class: "text-sm mt-2" }, "Movement and feelings shared with the animal world; has air as its element.")
                            ]),
                            createVNode("div", { class: "p-4 bg-white rounded-lg border border-[#C29470]/30" }, [
                              createVNode("span", { class: "block font-bold text-[#44916F]" }, "Ego Body"),
                              createVNode("span", { class: "text-xs font-bold text-[#C29470] uppercase" }, "Vignanamaya Kosha"),
                              createVNode("p", { class: "text-sm mt-2" }, "The singular ability to think, choose, and judge; related to warmth or fire.")
                            ])
                          ])
                        ]),
                        createVNode("div", { class: "mt-12" }, [
                          createVNode("h6", { class: "text-xl font-bold text-[#44916F] mb-6" }, "The Three Functional Parts of the Human Being"),
                          createVNode("div", { class: "space-y-6" }, [
                            createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                              createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "01"),
                              createVNode("div", null, [
                                createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Nerve Sense System"),
                                createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, " Streams from above downwards into all parts of the body, governing the actions of the human being. The thinking human uses this element to ensure different parts of the body are properly governed and moved to function. ")
                              ])
                            ]),
                            createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                              createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "02"),
                              createVNode("div", null, [
                                createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Rhythmic System"),
                                createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, " Located in the middle, comprising the heart and lungs, which function incessantly until death. This system facilitates the taking in of air and purification of blood through rhythmic oxygenation. ")
                              ])
                            ]),
                            createVNode("div", { class: "flex gap-4 p-5 bg-[#B2D9C4]/10 rounded-xl border border-[#B2D9C4]/40" }, [
                              createVNode("div", { class: "hidden sm:block text-[#44916F] font-bold text-2xl opacity-40" }, "03"),
                              createVNode("div", null, [
                                createVNode("p", { class: "font-bold text-[#44916F] block mb-2 text-base" }, "Metabolic Movement or Limb System"),
                                createVNode("p", { class: "text-sm text-gray-700 leading-relaxed" }, ' The lower aspect of the physical body that provides essential energy and fuel. It converts consumed food into something acceptable—a "taking-ownership-of" situation that facilitates usage across the body. ')
                              ])
                            ])
                          ]),
                          createVNode("div", { class: "mt-6 p-4 bg-[#C29470]/5 border-l-4 border-[#C29470] rounded-r-lg italic text-sm text-gray-700" }, " Good health is a prerequisite of balancing the cold, clinical hardened part of the Nerve Sense system with the warming, mobile Metabolic movement system. ")
                        ])
                      ]),
                      createVNode("div", { class: "mb-12 bg-white rounded-xl shadow-sm border border-[#B2D9C4] overflow-hidden" }, [
                        createVNode("div", { class: "bg-[#44916F] px-6 py-4" }, [
                          createVNode("h5", { class: "text-xl font-bold text-white" }, "Current Tasks of AMS")
                        ]),
                        createVNode("div", { class: "p-6 bg-[#B2D9C4]/5" }, [
                          createVNode("ul", { class: "space-y-4" }, [
                            createVNode("li", { class: "flex items-start" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                })
                              ])),
                              createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Supporting, developing and facilitating new initiatives/streams of Anthroposophic Medicine.")
                            ]),
                            createVNode("li", { class: "flex items-start" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                })
                              ])),
                              createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Regulating and supporting to set up best practices for smooth functioning and delivery of various streams.")
                            ]),
                            createVNode("li", { class: "flex items-start" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                })
                              ])),
                              createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Recognising duly trained Physicians and therapists and supporting their need to establish the stream.")
                            ]),
                            createVNode("li", { class: "flex items-start" }, [
                              (openBlock(), createBlock("svg", {
                                class: "w-5 h-5 text-[#C29470] mr-3 mt-1",
                                fill: "none",
                                stroke: "currentColor",
                                viewBox: "0 0 24 24"
                              }, [
                                createVNode("path", {
                                  "stroke-linecap": "round",
                                  "stroke-linejoin": "round",
                                  "stroke-width": "2",
                                  d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                })
                              ])),
                              createVNode("span", { class: "text-gray-700 text-sm font-medium" }, "Support conduct of Clinical studies for enriching the work done in India.")
                            ])
                          ])
                        ])
                      ]),
                      createVNode("div", { class: "space-y-12" }, [
                        createVNode("div", null, [
                          createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-4 border-b border-[#B2D9C4]/50 pb-2" }, "Our Interactions"),
                          createVNode("div", { class: "bg-white p-6 rounded-lg border border-[#B2D9C4]" }, [
                            createVNode("p", { class: "text-gray-700 mb-6 text-sm" }, " We work together and support like minded organisations in briging this new paradigm in healing to be accessible to professionals, care givers and patients. "),
                            createVNode("div", { class: "flex flex-wrap gap-4" }, [
                              createVNode("a", {
                                href: "https://www.ivaa.info",
                                target: "_blank",
                                class: "px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"
                              }, " Member of IVAA "),
                              createVNode("a", {
                                href: "https://www.goetheanum.org",
                                target: "_blank",
                                class: "px-4 py-2 border border-[#44916F] text-sm font-medium rounded-md text-[#44916F] hover:bg-[#44916F] hover:text-white transition"
                              }, " Medical Section of Goetheanum ")
                            ])
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "The Different Arms of Anthroposophy"),
                          createVNode("p", { class: "text-sm text-gray-700 mb-6" }, "Anthroposophy encompasses varied fields of human endeavour:"),
                          createVNode("div", { class: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3" }, [
                            (openBlock(), createBlock(Fragment, null, renderList([
                              "Anthroposophic Medicine & Integrative Therapies",
                              "Pedagogy (Waldorf Schools)",
                              "Agriculture (Biodynamic Farming)",
                              "Eurythmy",
                              "Artistic Therapy",
                              "Curative Education",
                              "Camphill Movement",
                              "Architecture",
                              "Economy",
                              "Community Development"
                            ], (arm) => {
                              return createVNode("div", {
                                key: arm,
                                class: "p-3 bg-white border border-[#B2D9C4] rounded-lg text-center flex items-center justify-center min-h-[80px]"
                              }, [
                                createVNode("span", { class: "text-[10px] font-bold text-[#44916F] uppercase leading-tight" }, toDisplayString(arm), 1)
                              ]);
                            }), 64))
                          ])
                        ]),
                        createVNode("div", null, [
                          createVNode("h5", { class: "text-2xl font-semibold text-[#44916F] mb-6 border-b border-[#B2D9C4]/50 pb-2" }, "Our Collaborators"),
                          createVNode("div", { class: "grid grid-cols-2 md:grid-cols-4 gap-4" }, [
                            (openBlock(), createBlock(Fragment, null, renderList(["Medical section Goetheanum", "AMS of Asia Pacific", "Individual organizations", "ASI", "Art therapy", "Eurythmy India", "Waldorf associations", "BDAI"], (collab) => {
                              return createVNode("div", {
                                key: collab,
                                class: "flex items-center justify-center p-3 border border-[#B2D9C4]/40 rounded-lg text-center bg-white h-20 text-[10px] font-bold text-[#44916F] uppercase tracking-tighter"
                              }, toDisplayString(collab), 1);
                            }), 64))
                          ])
                        ])
                      ])
                    ]),
                    aside: withCtx(() => [
                      createVNode("div", { class: "bg-white rounded-xl shadow-md border border-[#C29470]/30 overflow-hidden sticky top-4" }, [
                        createVNode("div", { class: "bg-[#44916F] p-4" }, [
                          createVNode("h5", { class: "text-white font-bold m-0 text-lg" }, "Working Group"),
                          createVNode("p", { class: "text-[#B2D9C4] text-xs" }, "AMS India Office Bearers")
                        ]),
                        createVNode("div", { class: "p-5 space-y-6" }, [
                          (openBlock(), createBlock(Fragment, null, renderList(workingGroupMembers, (member) => {
                            return createVNode("div", {
                              key: member.id,
                              class: "flex items-center gap-4 group cursor-pointer"
                            }, [
                              createVNode(unref(Link), {
                                href: `/about-us/people/${member.slug}`,
                                class: "flex items-center gap-4 flex-1"
                              }, {
                                default: withCtx(() => [
                                  createVNode("img", {
                                    src: member.photo,
                                    alt: member.name,
                                    class: "w-12 h-12 rounded-full border-2 border-[#C29470] p-0.5 hover:border-[#44916F] transition-colors object-cover",
                                    onError: (event) => handleImageError(event, member)
                                  }, null, 40, ["src", "alt", "onError"]),
                                  createVNode("div", null, [
                                    createVNode("p", { class: "text-[10px] font-bold text-[#C29470] uppercase" }, toDisplayString(member.role), 1),
                                    createVNode("p", { class: "text-sm font-bold text-[#44916F] group-hover:text-[#C29470] transition-colors" }, toDisplayString(member.name), 1)
                                  ])
                                ]),
                                _: 2
                              }, 1032, ["href"])
                            ]);
                          }), 64))
                        ])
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
