window.DNK_LESSON = {
  "hero": {
    "title": "Decidual NK cells: traffic and renewal",
    "lead": "Decidual natural killer (dNK) cells help shape the maternal–fetal interface. Their abundance reflects recruitment, division and loss. Serial intravascular staining (SIVS) relates vascular exposure to phenotype; modeling asks which processes can explain population behavior."
  },
  "anatomy": {
    "title": "A tissue interface with two circulations",
    "lead": "Human dNK cells occupy the decidua, where fetal extravillous trophoblast invades maternal tissue. Keep this compartment distinct from the maternal blood bathing placental villi.",
    "locations": [
      {
        "id": "A",
        "title": "Decidua basalis",
        "text": "Decidua is transformed maternal endometrium containing stromal cells, vessels and immune cells. Here, dNK cells encounter invasive extravillous trophoblast beneath the placental attachment."
      },
      {
        "id": "B",
        "title": "Maternal spiral artery",
        "text": "Maternal spiral arteries deliver blood to the intervillous space. Leukocytes inside a decidual vessel occupy a different compartment from cells in the surrounding stroma."
      },
      {
        "id": "C",
        "title": "Placental villus",
        "text": "Fetal villi have a continuous trophoblast covering and contain fetal capillaries. Anchoring villi give rise to extravillous trophoblast that invades the decidua."
      },
      {
        "id": "D",
        "title": "Maternal intervillous blood",
        "text": "Maternal blood flows outside the villi. Finding an NK cell in this blood compartment does not establish that it migrated from decidual tissue."
      },
      {
        "id": "E",
        "title": "Fetal villous capillary",
        "text": "Fetal blood stays inside villous capillaries and connects to the umbilical circulation. Maternal and fetal blood remain separated by intervening tissue."
      }
    ],
    "overview_hotspots": {
      "uterus": {
        "title": "Uterine wall and placental attachment",
        "text": "The placental attachment occupies the uterine wall, where maternal arteries and veins connect the placenta to the uterine circulation through decidual tissue.",
        "label": "Uterus"
      },
      "decidua": {
        "title": "Decidua basalis",
        "text": "The decidua basalis underlies the placental disc. Its stromal, vascular and immune compartments form the maternal tissue interface encountered by invading trophoblast.",
        "label": "Decidua basalis"
      },
      "placenta": {
        "title": "Villous placenta",
        "text": "Branching fetal villi occupy a maternal blood space, combining an extensive exchange surface with anchoring structures that connect the placenta to the decidua.",
        "label": "Placenta"
      },
      "fetus": {
        "title": "Fetal and amniotic compartments",
        "text": "The fetus occupies the amniotic compartment and exchanges substances with maternal blood through the placenta. Its circulation reaches the placenta through the umbilical cord.",
        "label": "Fetus"
      },
      "cord": {
        "title": "Umbilical circulation",
        "text": "Two umbilical arteries carry fetal blood toward the placenta; one umbilical vein returns it. These vessels connect the fetal and placental vascular circuits.",
        "label": "Umbilical cord"
      }
    },
    "caption": "Human villous placentation with established maternal perfusion. Select a label to identify its compartment.",
    "source": {
      "label": "Anatomy and flow: Burton et al. (2009)",
      "url": "https://doi.org/10.1016/j.placenta.2009.02.009"
    }
  },
  "molecules": {
    "title": "KIR2DS1 links recognition to migration",
    "lead": "KIR2DS1, an activating receptor on human dNK cells, recognizes fetal HLA-C2. Receptor stimulation can increase granulocyte–macrophage colony-stimulating factor (GM-CSF); separate culture experiments link this cytokine to trophoblast migration.",
    "animation": {
      "title": "KIR2DS1, GM-CSF and trophoblast migration",
      "system": "Human experiments in culture; the animation connects separate assays.",
      "body": "Purple KIR, gold HLA and copper GM-CSF distinguish receptor, ligand and cytokine. The sequence combines evidence from receptor stimulation and a separate trophoblast migration experiment.",
      "phases": [
        {
          "headline": "HLA-C2 engagement",
          "text": "Activating KIR2DS1 recognises the C2 epitope group on HLA-C."
        },
        {
          "headline": "GM-CSF secretion",
          "text": "Receptor stimulation increases cytokine output in responsive dNK preparations."
        },
        {
          "headline": "Trophoblast migration",
          "text": "More primary trophoblast crosses a Transwell filter over 48 hours with added GM-CSF."
        }
      ],
      "figure_note": "This conceptual sequence connects separate experiments, not a time-lapse in pregnancy. Figure 6G used JEG-3 cells and conditioned supernatant; Figure 6H tested primary trophoblast with recombinant GM-CSF. [Xiong et al., 2013](https://www.jci.org/articles/view/68991)"
    },
    "source": {
      "label": "Xiong et al. (2013), Figure 6",
      "url": "https://www.jci.org/articles/view/68991"
    }
  },
  "populations": {
    "title": "Several processes shape the same population",
    "lead": "Recruitment and division add cells; exit and death remove them. Phenotype change redistributes measured subsets. These events can occur in different cells, so a tissue count alone cannot reveal their relative contributions.",
    "equation": "Tissue change = recruitment + division − exit − loss",
    "events": [
      {
        "id": "crossing",
        "title": "Transendothelial migration into decidual stroma",
        "conclusion": "Entry adds a cell to the tissue pool. The route shown is an illustrative leukocyte crossing.",
        "source": {
          "id": "muller1993",
          "label": "Muller et al., 1993",
          "url": "https://doi.org/10.1084/jem.178.2.449"
        },
        "phases": [
          {
            "headline": "Junctional engagement precedes crossing",
            "text": "An arrested cell engages an endothelial junction before moving through it."
          },
          {
            "headline": "Diapedesis into the interstitium",
            "text": "The NK cell passes between endothelial cells from the vascular lumen into decidual stroma."
          }
        ]
      },
      {
        "id": "proliferation",
        "title": "Local proliferation of uterine NK cells",
        "conclusion": "Local division contributes to uterine NK expansion in mouse pregnancy.",
        "source": {
          "id": "sojka2018",
          "label": "Sojka et al., 2018",
          "url": "https://doi.org/10.4049/jimmunol.1800651"
        },
        "phases": [
          {
            "headline": "Division within the stromal compartment",
            "text": "The cell divides locally without a simultaneous recruitment event."
          },
          {
            "headline": "Daughter persistence determines net expansion",
            "text": "The daughters contribute to expansion according to their subsequent survival and retention."
          }
        ]
      },
      {
        "id": "differentiation",
        "title": "Acquisition of a uterine NK phenotype",
        "conclusion": "CD49a acquisition changes phenotype; CD49a alone does not establish ancestry.",
        "source": {
          "id": "barahona2026",
          "label": "Barahona et al., 2026",
          "url": "https://elifesciences.org/articles/109878"
        },
        "phases": [
          {
            "headline": "Surface integrins mark phenotype change",
            "text": "Gray CD49a/β1 complexes appear on the same cell."
          },
          {
            "headline": "Subset membership changes without division",
            "text": "Changing marker abundance can move an existing NK cell between cytometry gates."
          }
        ]
      },
      {
        "id": "apoptosis",
        "title": "Apoptosis and phagocytic clearance",
        "conclusion": "Mouse studies support uterine NK apoptosis. Macrophage clearance is illustrated schematically.",
        "source": {
          "id": "kusakabe2005",
          "label": "Kusakabe et al., 2005",
          "url": "https://doi.org/10.1262/jrd.16086"
        },
        "phases": [
          {
            "headline": "Apoptotic changes precede clearance",
            "text": "The cell condenses as it undergoes apoptosis within the tissue."
          },
          {
            "headline": "Macrophage engulfment clears the corpse",
            "text": "Phagocytosis removes dead material; it does not represent viable-cell egress."
          }
        ]
      }
    ],
    "key": "Illustrative surface profiles: lavender NKp46, purple KIR, gold HLA, blue CXCR4 and gray integrins. Molecular colors are separate from the pulse-label channels below."
  },
  "sivs": {
    "title": "Two labels reveal vascular exposure",
    "lead": "In mouse SIVS, two injections of fluorescent anti-CD45 label blood-accessible leukocytes at different times. After tissue collection and dissociation, flow cytometry measures both labels within a defined cell gate.",
    "animation_steps": [
      {
        "id": "compartments",
        "title": "Vascular and stromal compartments",
        "system": "Decidual tissue",
        "body": "Dissociation mixes vascular and extravascular leukocytes. Pulse labels preserve information about vascular accessibility before collection.",
        "conclusion": "",
        "phases": []
      },
      {
        "id": "first",
        "title": "First vascular exposure window",
        "system": "Pulse A · AF488",
        "body": "At −24 hours, AF488-conjugated anti-CD45 labels blood-accessible leukocytes green. Retained A records this earlier exposure.",
        "conclusion": "",
        "phases": []
      },
      {
        "id": "exchange",
        "title": "Candidate trajectories between pulses",
        "system": "Interval before terminal labeling",
        "body": "An A-labeled cell enters the stroma; unlabeled cells enter the blood field from unspecified sources. These are illustrated possibilities, not tracked experimental trajectories.",
        "conclusion": "",
        "phases": []
      },
      {
        "id": "second",
        "title": "Terminal vascular exposure window",
        "system": "Pulse B · AF647",
        "body": "At −5 minutes, AF647-conjugated anti-CD45 labels accessible leukocytes magenta. Cells carrying both labels have a pale combined display.",
        "conclusion": "",
        "phases": []
      },
      {
        "id": "readout",
        "title": "Lineage-gated pulse pairs",
        "system": "A/B fluorescence",
        "body": "After collection, tissue is dissociated. Flow cytometry identifies viable single leukocytes, applies a lineage gate and measures A and B on each cell. The four pairs below report exposure history.",
        "conclusion": "",
        "phases": []
      }
    ],
    "collection_panels": [
      {
        "title": "Tissue recovery",
        "text": "Collection includes blood-accessible and extravascular leukocytes.",
        "alt": "Collected decidual tissue containing vascular and stromal compartments."
      },
      {
        "title": "Single-cell suspension",
        "text": "Dissociation removes spatial context while retained pulse labels remain measurable.",
        "alt": "Mixed leukocytes released from decidual tissue."
      },
      {
        "title": "Lineage-gated dual-channel event",
        "text": "Viable single leukocytes enter a defined lineage gate before A/B classification.",
        "alt": "Gated event positioned by A and B fluorescence."
      }
    ],
    "groups": [
      {
        "id": "cc",
        "title": "A+B+ · CC",
        "name": "continuously circulating",
        "pair": "++",
        "measurement": "A and B exceed their positivity thresholds.",
        "history": "Accessible during both exposure windows.",
        "conclusion": "The study designation records two accessibility observations.",
        "alternative": "A cell can leave blood, enter tissue and return before B."
      },
      {
        "id": "ri",
        "title": "A+B− · RI",
        "name": "recent immigrants",
        "pair": "+-",
        "measurement": "A is retained; B remains below threshold.",
        "history": "Earlier vascular exposure followed by terminal inaccessibility.",
        "conclusion": "Validated delivery, exclusion, clearance and retention support interval recruitment into tissue.",
        "alternative": "Failure to deliver B to a vascular compartment can produce the same pair."
      },
      {
        "id": "re",
        "title": "A−B+ · RE",
        "name": "recent stromal emigrants",
        "pair": "-+",
        "measurement": "B exceeds threshold; retained A is undetectable.",
        "history": "Terminally accessible without a detectable first label.",
        "conclusion": "This pair does not establish local decidual egress.",
        "alternative": "Unlabeled systemic input, return from unsampled tissue or loss of A can produce it."
      },
      {
        "id": "tl",
        "title": "A−B− · TL",
        "name": "tissue localized",
        "pair": "--",
        "measurement": "Neither label exceeds threshold.",
        "history": "No detectable retained label from either window.",
        "conclusion": "Compatible with cells already extravascular before A, including earlier arrivals.",
        "alternative": "Loss of detectable A can also place an interval immigrant in this category."
      }
    ],
    "controls": {
      "title": "Validation of exposure and label persistence",
      "essential": "Blood staining tests pulse delivery; stromal exclusion tests compartment specificity. First-label retention and clearance of active free antibody define which earlier exposures remain detectable. Cytometry controls set the A/B positivity thresholds.",
      "detail": "In [Vazquez et al., Figure 1D](https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2023.1332943/full), serum obtained 24 hours after A did not label control splenocytes. This supports absence of active free A at that time; it neither dates the end of the initial exposure window nor measures bound-label retention throughout the chase."
    },
    "sources": [
      {
        "id": "vazquez-2024",
        "title": "Mouse decidual SIVS and cynomolgus feasibility",
        "authors": "Vazquez J, Mohamed MA, Banerjee S, et al.",
        "year": 2024,
        "journal": "Frontiers in Immunology",
        "doi": "10.3389/fimmu.2023.1332943",
        "url": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2023.1332943/full",
        "supports": "Mouse protocol, operational categories, serum control and cynomolgus single-pulse experiment."
      },
      {
        "id": "potter-2021",
        "title": "Macaque SIVS method development",
        "authors": "Potter EL, Gideon HP, Tkachev V, et al.",
        "year": 2021,
        "journal": "Science Translational Medicine",
        "doi": "10.1126/scitranslmed.abb4582",
        "url": "https://pubmed.ncbi.nlm.nih.gov/33441427/",
        "supports": "Foundational macaque SIVS methodology."
      },
      {
        "id": "mortlock-2022",
        "title": "Rhesus NK labeling kinetics outside pregnancy",
        "authors": "Mortlock RD, Wu C, Potter EL, et al.",
        "year": 2022,
        "journal": "Frontiers in Immunology",
        "doi": "10.3389/fimmu.2021.772332",
        "url": "https://pubmed.ncbi.nlm.nih.gov/35095846/",
        "supports": "Nonpregnant rhesus NK labeling kinetics."
      }
    ],
    "figure_note": "Green A = AF488; magenta B = AF647; pale = A+B+. Whole-cell color enlarges surface labeling. Cell numbers and paths are illustrative.",
    "identifiability": "An A+B− cell supports interval recruitment when labeling is validated. SIVS reports exposure; ancestry and individual migration paths require complementary measurements.",
    "binding_note": "Each pulse first shows upstream intravenous delivery and an enlarged antibody–CD45 binding example. The dye remains conjugated to antibody, and cell color develops after binding. During B exposure, green A antibodies remain while magenta B antibodies bind additional illustrated CD45 sites."
  },
  "evidence": {
    "title": "What the laboratory study found",
    "lead": "The laboratory’s 2024 study combined SIVS, phenotype and tissue localization. Select one of three findings from the same publication.",
    "findings": [
      {
        "id": "sivs-mouse-gestational-series",
        "title": "Recent exposure changes across gestation",
        "limit": "These are leukocyte fractions; the denominator is not an absolute NK-cell count.",
        "source": {
          "label": "Vazquez, Mohamed and colleagues (2024)",
          "url": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2023.1332943/full"
        },
        "figure": {
          "number": 2,
          "default": "D",
          "panels": [
            {
              "id": "C",
              "label": "2C · Terminal inaccessibility",
              "box": [
                0,
                360,
                350,
                558
              ]
            },
            {
              "id": "D",
              "label": "2D · RI and TL within B−",
              "box": [
                398,
                420,
                848,
                498
              ]
            }
          ],
          "read": "In 2C, the y-axis is the percentage of recovered live CD45+ leukocytes inaccessible to the terminal label: (RI + TL) / all four classes. In 2D, the denominator changes to that B− subset: RI / (RI + TL) and TL / (RI + TL). Read the gestational groups from left to right; the two percentages in 2D are complementary.",
          "caption": "Mouse uterus/decidua; two anti-CD45 pulses. Panels C–D show median and interquartile range. Virgin n = 12; GD6–8 n = 2; GD12–15 n = 6; GD16–18 n = 5. One-way ANOVA with Tukey comparisons; significance symbols are retained from the original panel. This is a total-leukocyte gate, not an NK-specific count."
        },
        "tab": "Gestation",
        "result": "Among recovered mouse leukocytes, the terminally inaccessible fraction decreased across gestation (2C). Within that B− pool, the first-label-positive fraction increased in mid/late gestation (2D)."
      },
      {
        "id": "sivs-mouse-lineage-phenotype",
        "title": "Phenotype and exposure history overlap",
        "limit": "The broader innate-lymphocyte gate is not mature NK-only, and the comparison does not track individual phenotype conversion.",
        "source": {
          "label": "Vazquez, Mohamed and colleagues (2024)",
          "url": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2023.1332943/full"
        },
        "figure": {
          "number": 3,
          "default": "D",
          "panels": [
            {
              "id": "D",
              "label": "3D · Phenotype and label class",
              "box": [
                0,
                1210,
                950,
                686
              ]
            }
          ],
          "read": "Read each cluster across the marker-expression heatmap, its distribution among CC/RE/RI/TL, and its frequency across gestation. CD49a-positive clusters can contain first-label-only RI cells: tissue-associated phenotype and recent vascular exposure are compatible observations in the same sampled population.",
          "caption": "Six mice: two virgin, two GD6–8 and two GD12–18. The parent gate is live CD45+ CD3− TCRβ− CD11c− CD19− Ly6G−; FlowSOM partitions this broader innate-lymphocyte gate into eight clusters. Heatmap values are scaled marker expression. Population colors in this published panel do not denote AF488/AF647 channels."
        },
        "tab": "Phenotype",
        "result": "CD49a-positive clusters included A+B− cells. A tissue-associated phenotype can therefore coexist with recent vascular exposure in the sampled population."
      },
      {
        "id": "sivs-cynomolgus-single-pulse",
        "title": "A separate primate feasibility experiment",
        "limit": "Two cynomolgus macaques, one per interval: this demonstrates feasibility and localization, without separating timing from animal differences.",
        "source": {
          "label": "Vazquez, Mohamed and colleagues (2024)",
          "url": "https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2023.1332943/full"
        },
        "figure": {
          "number": 4,
          "default": "E",
          "panels": [
            {
              "id": "E",
              "label": "4E · Label and tissue position",
              "box": [
                0,
                1100,
                1654,
                993
              ]
            }
          ],
          "read": "Compare the H&E sections on the left with fluorescence and higher-magnification views to the right. Nuclear DAPI signal supplies tissue context; arrows identify labeled leukocytes. The rows belong to different animals, sampled five minutes and two hours after the single infusion.",
          "caption": "Two pregnant cynomolgus macaques at GD155, one animal per interval; one anti-CD45–AF555 pulse. Original 20×/40× labels are retained. The image supports anatomical localization of label; timing and animal differences cannot be separated by this comparison."
        },
        "tab": "Primate feasibility",
        "result": "After a single anti-CD45–AF555 pulse, labeled cells appeared near/in vessels at 5 minutes and deeper in stroma at 2 hours."
      }
    ]
  },
  "model": {
    "specification": {
      "title": "State definitions and the summed tissue balance",
      "paragraphs": [
        "States are disjoint on one arbitrary abundance scale; time is gestational days, first-order rates are per day, and systemic inputs are units per day. The tissue balance is immigration plus local division minus egress minus loss.",
        "Summing the five tissue equations cancels internal differentiation, conversion and maturation, so those terms do not enter dN/dt directly, though by shifting composition they alter later division and loss. Division occurs only in R and I and is density-limited."
      ],
      "states": [
        {
          "symbol": "Vp",
          "name": "Vascular precursor pool",
          "meaning": "Systemic precursor input plus P egress; extravasates into P; washout and loss."
        },
        {
          "symbol": "Vc",
          "name": "Pooled vascular NK state",
          "meaning": "Systemic conventional NK (cNK) input and returning I, M and C share one pool, which supplies C."
        },
        {
          "symbol": "P",
          "name": "Tissue precursor",
          "meaning": "Receives Vp, differentiates into I, egresses to Vp, and is lost."
        },
        {
          "symbol": "R",
          "name": "Initially resident-like state",
          "meaning": "Proliferates, undergoes loss and transitions to M; no direct egress."
        },
        {
          "symbol": "I",
          "name": "Immature/adapting state",
          "meaning": "Merges P differentiation and C conversion; proliferates, transitions to M, egresses and is lost."
        },
        {
          "symbol": "M",
          "name": "Mature-like state",
          "meaning": "Merges R and I routes; egresses and is lost; no proliferation here."
        },
        {
          "symbol": "C",
          "name": "Tissue cNK-like state",
          "meaning": "Receives Vc, including returning cells as an assumed phenotype reset; converts to I, egresses and is lost."
        }
      ],
      "balance": "dN/dt = kxp·Vp + kxc·Vc + g(N)[pR(t)·R + pI(t)·I] − ke(P+I+M+C) − [δP·P + δR(t)·R + δI·I + δM(t)·M + δC·C]",
      "equation_note": "kxp/kxc denote extravasation and ke egress; pR/pI are division rates and δ terms composite loss rates. g(N)=max(0,1−N/K) suppresses division at capacity K without imposing a ceiling on N. Gaussian input/proliferation functions and logistic late-loss functions are prescribed model assumptions."
    },
    "assumptions": "R, I and M are latent phenotypic states without validated, mutually exclusive cytometry gates. I and M merge routes; Vc pools systemic and returning cells, progressively erasing ancestry resolution. Abundance is not an origin fraction, and unlabeled does not imply resident. Composite loss can include unmodeled phenotype disappearance and cannot be read as apoptosis alone. Recovery bias, antibody clearance, permeability changes and gate shifts are unmodeled.",
    "measurement_links": [
      {
        "measurement": "Absolute counts with sampling and recovery controls",
        "constraint": "Constrain abundance scale and time course; cannot separate immigration from division, or loss from egress."
      },
      {
        "measurement": "Five-minute intravascular staining and 24-hour/five-minute SIVS",
        "constraint": "Constrain terminal accessibility and paired exposure history; with counts and a label/recovery model they constrain exchange without uniquely identifying crossing number or origin."
      },
      {
        "measurement": "EdU/BrdU DNA-synthesis pulse–chase",
        "constraint": "Constrains production and transition timing given pulse exposure, retention and dilution; a Ki-67-positive fraction does not directly measure division rate."
      },
      {
        "measurement": "Annexin V or caspase staining",
        "constraint": "Constrains occupancy of a death-associated state; a death rate also needs signal duration and clearance kinetics."
      },
      {
        "measurement": "Fate mapping, parabiosis, adoptive transfer",
        "constraint": "Provenance estimates require design-specific calibration; source-resolved states or ancestry tags must retain origin through I, M and Vc."
      }
    ],
    "conclusion": "Counts constrain net balance: increased immigration or division can produce the same rise, while egress or loss can produce the same decline. Joint inference requires mapping states to dissected anatomy, cytometry gates, precursor inclusion, antibody accessibility and recovery, then normalizing to the experimental denominator."
  },
  "anatomy_anchors": {
    "overview": {
      "uterus": [
        0.29259,
        0.31147
      ],
      "decidua": [
        0.69742,
        0.45975
      ],
      "placenta": [
        0.66296,
        0.40027
      ],
      "fetus": [
        0.44568,
        0.45752
      ],
      "cord": [
        0.56358,
        0.51187
      ]
    },
    "attachment": {
      "decidua": [
        0.20068,
        0.77516
      ],
      "maternal": [
        0.16667,
        0.4818
      ],
      "fetal": [
        0.40816,
        0.40624
      ],
      "villus": [
        0.6102,
        0.3044
      ],
      "cord": [
        0.50544,
        0.12882
      ],
      "artery": [
        0.30612,
        0.8245
      ],
      "vein": [
        0.7381,
        0.84881
      ],
      "evt": [
        0.47959,
        0.75099
      ]
    }
  }
};
