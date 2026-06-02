import { ref, onMounted, onUnmounted, withCtx, unref, createTextVNode, createVNode, createBlock, openBlock, Fragment, renderList, createCommentVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderComponent, ssrRenderStyle, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from "vue/server-renderer";
import { Link } from "@inertiajs/vue3";
import { A as AppLayout } from "./app-layout-DgClO-Ao.js";
import { _ as _export_sfc } from "./_plugin-vue_export-helper-1tPrXgE0.js";
import "@vueuse/core";
import "radix-vue";
import "clsx";
import "tailwind-merge";
import "class-variance-authority";
const _sfc_main = {
  __name: "home",
  __ssrInlineRender: true,
  setup(__props) {
    const currentSlide = ref(0);
    const slides = ref([
      {
        title: "International Postgraduate Medical Training (IPMT) 2024",
        subtitle: "Residential Program",
        date: "November 30th - December 7th, 2024",
        link: "/events/international-postgraduate-medical-training-2024",
        image: "/assets/images/stock/bg.webp"
      },
      {
        type: "quote",
        quote: "Anthroposophy",
        subtitle: "Wisdom of the Human Being",
        verses: [
          "The human being is bridge",
          "Between the Past",
          "And future existence;",
          "The present is momentary;",
          "The moment as Bridge.",
          "Spirit turned to soul",
          "In matter's shell,",
          "It comes from the past;"
        ],
        verses2: [
          "Soul turning to spirit",
          "In seed encased",
          "It is future bound.",
          "Grasp future",
          "Through what has been,",
          "Hope for what will become",
          "Through what is complete.",
          "So seize what is..."
        ],
        author: "Rudolf Steiner",
        reference: "Dec 24, 1920 (GA 40, p. 143)",
        image: "/assets/images/stock/bg.webp"
      },
      {
        title: "Goetheanum",
        image: "/assets/images/stock/goetheanum.webp"
      }
    ]);
    const therapies = [
      {
        icon: "ri-hand-heart-line",
        title: "Anthroposophic Nursing",
        desc: "Practiced by registered nurses with skills in external applications such as compresses, body wrapping, and Rhythmical Einreibungen."
      },
      {
        icon: "ri-body-scan-line",
        title: "Eurythmy Therapy",
        desc: "Transforms speech and music into therapeutic movement exercises. A profession unique to anthroposophic medicine."
      },
      {
        icon: "ri-palette-line",
        title: "Arts Therapy",
        desc: "Uses characteristics of colors, sounds, and sculptural forms to influence healing processes."
      },
      {
        icon: "ri-mental-health-line",
        title: "Psychotherapy",
        desc: "Considers the physical, physiological, psychological, and spiritual development of the individual."
      },
      {
        icon: "ri-user-heart-line",
        title: "Body Therapies",
        desc: "Includes Rhythmic Massage practiced by physiotherapists or osteopaths with specialized training."
      },
      {
        icon: "ri-book-open-line",
        title: "Biography Work",
        desc: "An exploration of life patterns and themes that influence the current state of well-being."
      }
    ];
    const timeline = [
      { year: "1920", title: "The Collaboration", desc: "Anthroposophic medicine was developed through a collaboration between Steiner and Wegman. Several hospitals were set up in Switzerland and Germany by 1921." },
      { year: "1925", title: "Fundamentals of Therapy", desc: "Wegman and Steiner published their core text, endorsing scientific principles while introducing insights into the human soul and spirit." },
      { year: "1976 – 2000", title: "Legal Recognition", desc: "The German Medicine Act recognized the system in 1976. It was later incorporated into national health systems in Switzerland and Brazil." },
      { year: "2009 – Present", title: "Global Strategy", desc: "The WHO adopted resolutions recognizing traditional and integrative medicine as resources to combat escalating illness and costs worldwide." }
    ];
    let autoplayInterval;
    const nextSlide = () => {
      currentSlide.value = (currentSlide.value + 1) % slides.value.length;
    };
    const prevSlide = () => {
      currentSlide.value = (currentSlide.value - 1 + slides.value.length) % slides.value.length;
    };
    const goToSlide = (index) => {
      currentSlide.value = index;
    };
    onMounted(() => {
      autoplayInterval = setInterval(nextSlide, 1e4);
    });
    onUnmounted(() => {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(AppLayout, _attrs, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<section class="carousel-section" data-v-d4014d73${_scopeId}><div class="carousel-container" data-v-d4014d73${_scopeId}><div class="carousel-slides" style="${ssrRenderStyle({ transform: `translateX(-${currentSlide.value * 100}%)` })}" data-v-d4014d73${_scopeId}><!--[-->`);
            ssrRenderList(slides.value, (slide, index) => {
              _push2(`<div class="carousel-slide" data-v-d4014d73${_scopeId}><img${ssrRenderAttr("src", slide.image)} class="slide-image" alt="Background" data-v-d4014d73${_scopeId}>`);
              if (index === 0) {
                _push2(`<div class="slide-content" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><h2 class="slide-title" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.title)}</h2><h4 class="slide-subtitle" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.subtitle)}</h4><p class="slide-date" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.date)}</p>`);
                _push2(ssrRenderComponent(unref(Link), {
                  href: slide.link,
                  class: "readMore"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`Read More <i class="fas fa-long-arrow-alt-right" data-v-d4014d73${_scopeId2}></i>`);
                    } else {
                      return [
                        createTextVNode("Read More "),
                        createVNode("i", { class: "fas fa-long-arrow-alt-right" })
                      ];
                    }
                  }),
                  _: 2
                }, _parent2, _scopeId));
                _push2(`</div></div>`);
              } else if (index === 1) {
                _push2(`<div class="slide-content" data-v-d4014d73${_scopeId}><div class="quote-container" data-v-d4014d73${_scopeId}><div class="quote-icon" data-v-d4014d73${_scopeId}><i class="fas fa-quote-right" data-v-d4014d73${_scopeId}></i></div><h2 class="quote-title" data-v-d4014d73${_scopeId}><span class="text-fern" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.quote)}</span></h2><p class="quote-subtitle" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.subtitle)}</p><div class="verse-grid" data-v-d4014d73${_scopeId}><div class="verse-column" data-v-d4014d73${_scopeId}><!--[-->`);
                ssrRenderList(slide.verses, (verse) => {
                  _push2(`<p data-v-d4014d73${_scopeId}>${ssrInterpolate(verse)}</p>`);
                });
                _push2(`<!--]--></div><div class="verse-column" data-v-d4014d73${_scopeId}><!--[-->`);
                ssrRenderList(slide.verses2, (verse) => {
                  _push2(`<p data-v-d4014d73${_scopeId}>${ssrInterpolate(verse)}</p>`);
                });
                _push2(`<!--]--></div></div><div class="quote-footer" data-v-d4014d73${_scopeId}><div class="quote-author-icon" data-v-d4014d73${_scopeId}><i class="fas fa-feather-alt" data-v-d4014d73${_scopeId}></i></div><div data-v-d4014d73${_scopeId}><p class="quote-author" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.author)}</p><p class="quote-reference" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.reference)}</p></div></div></div></div>`);
              } else if (index === 2) {
                _push2(`<div class="slide-content" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><h2 class="slide-title" data-v-d4014d73${_scopeId}>${ssrInterpolate(slide.title)}</h2></div></div>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            });
            _push2(`<!--]--></div><div class="carousel-controls" data-v-d4014d73${_scopeId}><button class="carousel-nav-btn" data-v-d4014d73${_scopeId}><i class="fas fa-chevron-left" data-v-d4014d73${_scopeId}></i></button><button class="carousel-nav-btn" data-v-d4014d73${_scopeId}><i class="fas fa-chevron-right" data-v-d4014d73${_scopeId}></i></button></div><div class="carousel-pagination" data-v-d4014d73${_scopeId}><!--[-->`);
            ssrRenderList(slides.value, (_2, index) => {
              _push2(`<span class="${ssrRenderClass(["carousel-dot", { active: currentSlide.value === index }])}" data-v-d4014d73${_scopeId}></span>`);
            });
            _push2(`<!--]--></div></div></section><section class="introduction-section" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><div class="intro-wrapper" data-v-d4014d73${_scopeId}><div class="intro-left" data-v-d4014d73${_scopeId}><div class="intro-badge" data-v-d4014d73${_scopeId}>Introduction</div><h2 class="intro-title" data-v-d4014d73${_scopeId}> Anthroposophic <br data-v-d4014d73${_scopeId}><span class="text-fern" data-v-d4014d73${_scopeId}>Medicine</span></h2><div class="title-underline" data-v-d4014d73${_scopeId}></div></div><div class="intro-right" data-v-d4014d73${_scopeId}><p class="intro-lead" data-v-d4014d73${_scopeId}> Anthroposophic medicine focuses on the <span class="text-fern-dark" data-v-d4014d73${_scopeId}>whole human being</span>, expanding the usual view of the human organism. </p><div class="intro-grid" data-v-d4014d73${_scopeId}><p data-v-d4014d73${_scopeId}>While most modern medicine focuses on physical-chemical laws at a molecular level, we observe patterns of vitality, growth, and the individual activities of soul and spirit.</p><p data-v-d4014d73${_scopeId}>Every illness is viewed as an expression of individuality. These interrelationships are included in diagnosis to foster a <span class="italic" data-v-d4014d73${_scopeId}>&quot;health-creating&quot;</span> (salutogenetic) approach.</p></div><div class="intro-link" data-v-d4014d73${_scopeId}>`);
            _push2(ssrRenderComponent(unref(Link), {
              class: "readMore",
              href: "/anthroposophic-medicine"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Explore Our Philosophy <i class="fas fa-long-arrow-alt-right" data-v-d4014d73${_scopeId2}></i>`);
                } else {
                  return [
                    createTextVNode(" Explore Our Philosophy "),
                    createVNode("i", { class: "fas fa-long-arrow-alt-right" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></div></div></section><section class="therapeutic-section" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><div class="therapeutic-wrapper" data-v-d4014d73${_scopeId}><h2 class="section-title" data-v-d4014d73${_scopeId}>Therapeutic Approach</h2><div class="therapeutic-content" data-v-d4014d73${_scopeId}><p data-v-d4014d73${_scopeId}>Anthroposophic medicine is designed to be complementary and explicitly requires its practitioners to train in conventional medicine. Anthroposophic physicians are fully trained medical doctors, and nurses are registered nurses who undertake additional training.</p><p data-v-d4014d73${_scopeId}>Treatment options are expanded with medicines extracted from the natural world, including plant, mineral, and animal preparations produced using special pharmacy procedures.</p><blockquote class="therapeutic-quote" data-v-d4014d73${_scopeId}> &quot;What unites them is a set of diagnostic frameworks designed to understand the health of the patient as a whole individual.&quot; </blockquote><p data-v-d4014d73${_scopeId}>Empathy, patient autonomy, and the formation of a strong doctor-patient relationship are central to the therapeutic approach.</p></div></div></div></section><section class="therapy-types-section" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><div class="section-header" data-v-d4014d73${_scopeId}><h2 class="section-title centered" data-v-d4014d73${_scopeId}>Types of Anthroposophic Therapy</h2><p class="section-subtitle" data-v-d4014d73${_scopeId}>Anthroposophic medical care involves a range of therapies offered by health professionals with different specializations.</p></div><div class="therapy-grid" data-v-d4014d73${_scopeId}><!--[-->`);
            ssrRenderList(therapies, (therapy, index) => {
              _push2(`<div class="therapy-card" data-v-d4014d73${_scopeId}><div class="therapy-icon" data-v-d4014d73${_scopeId}><i class="${ssrRenderClass(therapy.icon)}" data-v-d4014d73${_scopeId}></i></div><h4 class="therapy-title" data-v-d4014d73${_scopeId}>${ssrInterpolate(therapy.title)}</h4><p class="therapy-desc" data-v-d4014d73${_scopeId}>${ssrInterpolate(therapy.desc)}</p></div>`);
            });
            _push2(`<!--]--></div></div></section><section class="history-section" data-v-d4014d73${_scopeId}><div class="history-bg-blur" data-v-d4014d73${_scopeId}></div><div class="container" data-v-d4014d73${_scopeId}><div class="history-wrapper" data-v-d4014d73${_scopeId}><div class="section-header centered" data-v-d4014d73${_scopeId}><h2 class="section-title" data-v-d4014d73${_scopeId}>Our History</h2><div class="title-underline centered" data-v-d4014d73${_scopeId}></div></div><div class="history-quote-card" data-v-d4014d73${_scopeId}><p class="history-quote" data-v-d4014d73${_scopeId}> &quot;Anthroposophic medicine grew out of the belief that health is a matter of the whole person, not merely an absence of injury or disease.&quot; </p><p class="history-quote-desc" data-v-d4014d73${_scopeId}>Anthroposophic medicine at its core is a response to a reductionism in medicine – that is, the idea that health can be understood by examining only isolated parts of a system. Practitioners instead view their patients as whole people, with lifestyle, social and spiritual dimensions that contribute as much to their well-being as physical symptoms.</p></div><p class="history-intro" data-v-d4014d73${_scopeId}><span class="dropcap" data-v-d4014d73${_scopeId}>A</span>nthroposophic medicine has its origins in the wider Anthroposophic movement developed by Austrian scientist and philosopher <span class="font-bold" data-v-d4014d73${_scopeId}>Rudolf Steiner</span>. Anthroposophy aims to expand scientific processes to increase understanding of the spiritual and social dimensions. It has practical applications in Waldorf education, biodynamic agriculture, architecture (notably the Goetheaneum), and responsible banking. </p><div class="history-grid" data-v-d4014d73${_scopeId}><div class="history-card" data-v-d4014d73${_scopeId}><div class="history-image" data-v-d4014d73${_scopeId}><img src="/assets/images/stock/Rudolf Steiner.png" alt="Rudolf Steiner" data-v-d4014d73${_scopeId}></div><div class="history-card-footer" data-v-d4014d73${_scopeId}><h5 data-v-d4014d73${_scopeId}>Rudolf Steiner</h5><p data-v-d4014d73${_scopeId}>Founding Philosopher (1905)</p></div></div><div class="history-card" data-v-d4014d73${_scopeId}><div class="history-image" data-v-d4014d73${_scopeId}><img src="/assets/images/stock/Dr. Ita Wegman.png" alt="Dutch physician Ida Wegman" data-v-d4014d73${_scopeId}></div><div class="history-card-footer" data-v-d4014d73${_scopeId}><h5 data-v-d4014d73${_scopeId}>Dutch physician Ida Wegman</h5><p data-v-d4014d73${_scopeId}>Medical Pioneer (1899)</p></div></div></div><div class="timeline" data-v-d4014d73${_scopeId}><!--[-->`);
            ssrRenderList(timeline, (item, index) => {
              _push2(`<div class="timeline-item" data-v-d4014d73${_scopeId}><div class="timeline-dot" data-v-d4014d73${_scopeId}></div><h4 class="timeline-title" data-v-d4014d73${_scopeId}>${ssrInterpolate(item.year)}: ${ssrInterpolate(item.title)}</h4><p class="timeline-desc" data-v-d4014d73${_scopeId}>${ssrInterpolate(item.desc)}</p></div>`);
            });
            _push2(`<!--]--></div></div></div></section><section class="who-section" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><div class="who-card" data-v-d4014d73${_scopeId}><div class="who-content" data-v-d4014d73${_scopeId}><h3 class="who-title" data-v-d4014d73${_scopeId}>Global Standards</h3><p class="who-subtitle" data-v-d4014d73${_scopeId}>The World Health Organization issued benchmarks for training in 2023.</p><ul class="who-list" data-v-d4014d73${_scopeId}><li data-v-d4014d73${_scopeId}><i class="fas fa-shield-alt who-icon" data-v-d4014d73${_scopeId}></i><span data-v-d4014d73${_scopeId}>Ensure patient protection and global quality assurance.</span></li><li data-v-d4014d73${_scopeId}><i class="fas fa-users who-icon" data-v-d4014d73${_scopeId}></i><span data-v-d4014d73${_scopeId}>Define minimum training requirements for health workers.</span></li></ul></div><div class="who-button-wrapper" data-v-d4014d73${_scopeId}><a href="#" class="who-button" data-v-d4014d73${_scopeId}> WHO Benchmarks <i class="fas fa-external-link-alt" data-v-d4014d73${_scopeId}></i></a></div></div></div></section><section class="latest-news-section" data-v-d4014d73${_scopeId}><div class="container" data-v-d4014d73${_scopeId}><div class="news-header" data-v-d4014d73${_scopeId}><h2 class="section-title" data-v-d4014d73${_scopeId}>Latest News</h2>`);
            _push2(ssrRenderComponent(unref(Link), {
              href: "/news",
              class: "readMoreBtn"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(` Explore More <i class="fas fa-long-arrow-alt-right" data-v-d4014d73${_scopeId2}></i>`);
                } else {
                  return [
                    createTextVNode(" Explore More "),
                    createVNode("i", { class: "fas fa-long-arrow-alt-right" })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div></div></section>`);
          } else {
            return [
              createVNode("section", { class: "carousel-section" }, [
                createVNode("div", { class: "carousel-container" }, [
                  createVNode("div", {
                    class: "carousel-slides",
                    style: { transform: `translateX(-${currentSlide.value * 100}%)` }
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(slides.value, (slide, index) => {
                      return openBlock(), createBlock("div", {
                        key: index,
                        class: "carousel-slide"
                      }, [
                        createVNode("img", {
                          src: slide.image,
                          class: "slide-image",
                          alt: "Background"
                        }, null, 8, ["src"]),
                        index === 0 ? (openBlock(), createBlock("div", {
                          key: 0,
                          class: "slide-content"
                        }, [
                          createVNode("div", { class: "container" }, [
                            createVNode("h2", { class: "slide-title" }, toDisplayString(slide.title), 1),
                            createVNode("h4", { class: "slide-subtitle" }, toDisplayString(slide.subtitle), 1),
                            createVNode("p", { class: "slide-date" }, toDisplayString(slide.date), 1),
                            createVNode(unref(Link), {
                              href: slide.link,
                              class: "readMore"
                            }, {
                              default: withCtx(() => [
                                createTextVNode("Read More "),
                                createVNode("i", { class: "fas fa-long-arrow-alt-right" })
                              ]),
                              _: 2
                            }, 1032, ["href"])
                          ])
                        ])) : index === 1 ? (openBlock(), createBlock("div", {
                          key: 1,
                          class: "slide-content"
                        }, [
                          createVNode("div", { class: "quote-container" }, [
                            createVNode("div", { class: "quote-icon" }, [
                              createVNode("i", { class: "fas fa-quote-right" })
                            ]),
                            createVNode("h2", { class: "quote-title" }, [
                              createVNode("span", { class: "text-fern" }, toDisplayString(slide.quote), 1)
                            ]),
                            createVNode("p", { class: "quote-subtitle" }, toDisplayString(slide.subtitle), 1),
                            createVNode("div", { class: "verse-grid" }, [
                              createVNode("div", { class: "verse-column" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(slide.verses, (verse) => {
                                  return openBlock(), createBlock("p", { key: verse }, toDisplayString(verse), 1);
                                }), 128))
                              ]),
                              createVNode("div", { class: "verse-column" }, [
                                (openBlock(true), createBlock(Fragment, null, renderList(slide.verses2, (verse) => {
                                  return openBlock(), createBlock("p", { key: verse }, toDisplayString(verse), 1);
                                }), 128))
                              ])
                            ]),
                            createVNode("div", { class: "quote-footer" }, [
                              createVNode("div", { class: "quote-author-icon" }, [
                                createVNode("i", { class: "fas fa-feather-alt" })
                              ]),
                              createVNode("div", null, [
                                createVNode("p", { class: "quote-author" }, toDisplayString(slide.author), 1),
                                createVNode("p", { class: "quote-reference" }, toDisplayString(slide.reference), 1)
                              ])
                            ])
                          ])
                        ])) : index === 2 ? (openBlock(), createBlock("div", {
                          key: 2,
                          class: "slide-content"
                        }, [
                          createVNode("div", { class: "container" }, [
                            createVNode("h2", { class: "slide-title" }, toDisplayString(slide.title), 1)
                          ])
                        ])) : createCommentVNode("", true)
                      ]);
                    }), 128))
                  ], 4),
                  createVNode("div", { class: "carousel-controls" }, [
                    createVNode("button", {
                      class: "carousel-nav-btn",
                      onClick: prevSlide
                    }, [
                      createVNode("i", { class: "fas fa-chevron-left" })
                    ]),
                    createVNode("button", {
                      class: "carousel-nav-btn",
                      onClick: nextSlide
                    }, [
                      createVNode("i", { class: "fas fa-chevron-right" })
                    ])
                  ]),
                  createVNode("div", { class: "carousel-pagination" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(slides.value, (_2, index) => {
                      return openBlock(), createBlock("span", {
                        key: index,
                        class: ["carousel-dot", { active: currentSlide.value === index }],
                        onClick: ($event) => goToSlide(index)
                      }, null, 10, ["onClick"]);
                    }), 128))
                  ])
                ])
              ]),
              createVNode("section", { class: "introduction-section" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "intro-wrapper" }, [
                    createVNode("div", { class: "intro-left" }, [
                      createVNode("div", { class: "intro-badge" }, "Introduction"),
                      createVNode("h2", { class: "intro-title" }, [
                        createTextVNode(" Anthroposophic "),
                        createVNode("br"),
                        createVNode("span", { class: "text-fern" }, "Medicine")
                      ]),
                      createVNode("div", { class: "title-underline" })
                    ]),
                    createVNode("div", { class: "intro-right" }, [
                      createVNode("p", { class: "intro-lead" }, [
                        createTextVNode(" Anthroposophic medicine focuses on the "),
                        createVNode("span", { class: "text-fern-dark" }, "whole human being"),
                        createTextVNode(", expanding the usual view of the human organism. ")
                      ]),
                      createVNode("div", { class: "intro-grid" }, [
                        createVNode("p", null, "While most modern medicine focuses on physical-chemical laws at a molecular level, we observe patterns of vitality, growth, and the individual activities of soul and spirit."),
                        createVNode("p", null, [
                          createTextVNode("Every illness is viewed as an expression of individuality. These interrelationships are included in diagnosis to foster a "),
                          createVNode("span", { class: "italic" }, '"health-creating"'),
                          createTextVNode(" (salutogenetic) approach.")
                        ])
                      ]),
                      createVNode("div", { class: "intro-link" }, [
                        createVNode(unref(Link), {
                          class: "readMore",
                          href: "/anthroposophic-medicine"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(" Explore Our Philosophy "),
                            createVNode("i", { class: "fas fa-long-arrow-alt-right" })
                          ]),
                          _: 1
                        })
                      ])
                    ])
                  ])
                ])
              ]),
              createVNode("section", { class: "therapeutic-section" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "therapeutic-wrapper" }, [
                    createVNode("h2", { class: "section-title" }, "Therapeutic Approach"),
                    createVNode("div", { class: "therapeutic-content" }, [
                      createVNode("p", null, "Anthroposophic medicine is designed to be complementary and explicitly requires its practitioners to train in conventional medicine. Anthroposophic physicians are fully trained medical doctors, and nurses are registered nurses who undertake additional training."),
                      createVNode("p", null, "Treatment options are expanded with medicines extracted from the natural world, including plant, mineral, and animal preparations produced using special pharmacy procedures."),
                      createVNode("blockquote", { class: "therapeutic-quote" }, ' "What unites them is a set of diagnostic frameworks designed to understand the health of the patient as a whole individual." '),
                      createVNode("p", null, "Empathy, patient autonomy, and the formation of a strong doctor-patient relationship are central to the therapeutic approach.")
                    ])
                  ])
                ])
              ]),
              createVNode("section", { class: "therapy-types-section" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "section-header" }, [
                    createVNode("h2", { class: "section-title centered" }, "Types of Anthroposophic Therapy"),
                    createVNode("p", { class: "section-subtitle" }, "Anthroposophic medical care involves a range of therapies offered by health professionals with different specializations.")
                  ]),
                  createVNode("div", { class: "therapy-grid" }, [
                    (openBlock(), createBlock(Fragment, null, renderList(therapies, (therapy, index) => {
                      return createVNode("div", {
                        key: index,
                        class: "therapy-card"
                      }, [
                        createVNode("div", { class: "therapy-icon" }, [
                          createVNode("i", {
                            class: therapy.icon
                          }, null, 2)
                        ]),
                        createVNode("h4", { class: "therapy-title" }, toDisplayString(therapy.title), 1),
                        createVNode("p", { class: "therapy-desc" }, toDisplayString(therapy.desc), 1)
                      ]);
                    }), 64))
                  ])
                ])
              ]),
              createVNode("section", { class: "history-section" }, [
                createVNode("div", { class: "history-bg-blur" }),
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "history-wrapper" }, [
                    createVNode("div", { class: "section-header centered" }, [
                      createVNode("h2", { class: "section-title" }, "Our History"),
                      createVNode("div", { class: "title-underline centered" })
                    ]),
                    createVNode("div", { class: "history-quote-card" }, [
                      createVNode("p", { class: "history-quote" }, ' "Anthroposophic medicine grew out of the belief that health is a matter of the whole person, not merely an absence of injury or disease." '),
                      createVNode("p", { class: "history-quote-desc" }, "Anthroposophic medicine at its core is a response to a reductionism in medicine – that is, the idea that health can be understood by examining only isolated parts of a system. Practitioners instead view their patients as whole people, with lifestyle, social and spiritual dimensions that contribute as much to their well-being as physical symptoms.")
                    ]),
                    createVNode("p", { class: "history-intro" }, [
                      createVNode("span", { class: "dropcap" }, "A"),
                      createTextVNode("nthroposophic medicine has its origins in the wider Anthroposophic movement developed by Austrian scientist and philosopher "),
                      createVNode("span", { class: "font-bold" }, "Rudolf Steiner"),
                      createTextVNode(". Anthroposophy aims to expand scientific processes to increase understanding of the spiritual and social dimensions. It has practical applications in Waldorf education, biodynamic agriculture, architecture (notably the Goetheaneum), and responsible banking. ")
                    ]),
                    createVNode("div", { class: "history-grid" }, [
                      createVNode("div", { class: "history-card" }, [
                        createVNode("div", { class: "history-image" }, [
                          createVNode("img", {
                            src: "/assets/images/stock/Rudolf Steiner.png",
                            alt: "Rudolf Steiner"
                          })
                        ]),
                        createVNode("div", { class: "history-card-footer" }, [
                          createVNode("h5", null, "Rudolf Steiner"),
                          createVNode("p", null, "Founding Philosopher (1905)")
                        ])
                      ]),
                      createVNode("div", { class: "history-card" }, [
                        createVNode("div", { class: "history-image" }, [
                          createVNode("img", {
                            src: "/assets/images/stock/Dr. Ita Wegman.png",
                            alt: "Dutch physician Ida Wegman"
                          })
                        ]),
                        createVNode("div", { class: "history-card-footer" }, [
                          createVNode("h5", null, "Dutch physician Ida Wegman"),
                          createVNode("p", null, "Medical Pioneer (1899)")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "timeline" }, [
                      (openBlock(), createBlock(Fragment, null, renderList(timeline, (item, index) => {
                        return createVNode("div", {
                          key: index,
                          class: "timeline-item"
                        }, [
                          createVNode("div", { class: "timeline-dot" }),
                          createVNode("h4", { class: "timeline-title" }, toDisplayString(item.year) + ": " + toDisplayString(item.title), 1),
                          createVNode("p", { class: "timeline-desc" }, toDisplayString(item.desc), 1)
                        ]);
                      }), 64))
                    ])
                  ])
                ])
              ]),
              createVNode("section", { class: "who-section" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "who-card" }, [
                    createVNode("div", { class: "who-content" }, [
                      createVNode("h3", { class: "who-title" }, "Global Standards"),
                      createVNode("p", { class: "who-subtitle" }, "The World Health Organization issued benchmarks for training in 2023."),
                      createVNode("ul", { class: "who-list" }, [
                        createVNode("li", null, [
                          createVNode("i", { class: "fas fa-shield-alt who-icon" }),
                          createVNode("span", null, "Ensure patient protection and global quality assurance.")
                        ]),
                        createVNode("li", null, [
                          createVNode("i", { class: "fas fa-users who-icon" }),
                          createVNode("span", null, "Define minimum training requirements for health workers.")
                        ])
                      ])
                    ]),
                    createVNode("div", { class: "who-button-wrapper" }, [
                      createVNode("a", {
                        href: "#",
                        class: "who-button"
                      }, [
                        createTextVNode(" WHO Benchmarks "),
                        createVNode("i", { class: "fas fa-external-link-alt" })
                      ])
                    ])
                  ])
                ])
              ]),
              createVNode("section", { class: "latest-news-section" }, [
                createVNode("div", { class: "container" }, [
                  createVNode("div", { class: "news-header" }, [
                    createVNode("h2", { class: "section-title" }, "Latest News"),
                    createVNode(unref(Link), {
                      href: "/news",
                      class: "readMoreBtn"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(" Explore More "),
                        createVNode("i", { class: "fas fa-long-arrow-alt-right" })
                      ]),
                      _: 1
                    })
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/pages/home.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const home = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-d4014d73"]]);
export {
  home as default
};
