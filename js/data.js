const LAB_DATA = {
  "lab": {
    "name": "Stanic Lab",
    "fullName": "Stanic Laboratory for Reproductive Immunology",
    "tagline": "How the immune system shapes reproductive success",
    "institution": "University of Wisconsin-Madison",
    "school": "School of Medicine and Public Health",
    "department": "Department of Obstetrics and Gynecology",
    "division": "Division of Reproductive Sciences",
    "address": "",
    "twitter": "@StanicLabUW",
    "github": {
      "lab": "https://github.com/staniclab",
      "personal": "https://github.com/alexs42"
    },
    "departmentUrl": "https://www.obgyn.wisc.edu",
    "uwUrl": "https://www.wisc.edu",
    "contact": {
      "name": "Ally Torres",
      "title": "Medical Program Assistant",
      "emailEnc": "enc1:fGtsNWp6cH5HPTp6bHl5dnto",
      "phoneEnc": "enc1:PT03PTQ6PTk0Pzc9",
      "profileUrl": "https://www.obgyn.wisc.edu/directory/profile/259426545",
      "office": "McConnell Hall, 2nd Floor, 1010 Mound St., Madison, WI 53715",
      "note": "Inquiries and meeting requests for Dr. Stanic-Kostic and the lab are coordinated by Ally Torres, Medical Program Assistant."
    }
  },
  "playground": {
    "intro": "The Digital Playground is an experimental space for LLM-generated explainers, interactive calculators, animations and education content. These projects have had minimal or no human review and may contain errors. Feedback on accuracy, suggestions for improvement and ideas for new projects are encouraged and welcome.",
    "feedback": "We welcome and accept corrections of scientific or factual errors, suggestions for improvement and proposals for new projects. Use either route below to share feedback with us.",
    "items": [
      {
        "id": "legendplex-analyzer",
        "title": "LegendPlex Analyzer",
        "kind": "Research software",
        "summary": "An application, version 0.1.0, that converts the flow cytometry files of one LEGENDplex bead immunoassay plate into concentrations. It separates the two bead sizes on scatter plots, identifies each bead population by its classification signal, fits a four- or five-parameter standard curve for each analyte, estimates detection and quantification limits, and reports concentrations with and without adjustment for sample dilution. Sparse, split or uncertain bead populations are flagged for the operator to review. The analysis runs on the operator's own computer and opens in a web browser. An optional Assistant, switched off by default, can explain the plots and prepare entries for the operator to accept. It works with a language model on the local network or with a cloud service, and a request to a cloud service is shown in full and sent only after the operator confirms it. The software was checked on simulated plates and on one public data set, and it has not been validated for diagnostic or regulated use. The source code, seven guides, the licence (PolyForm Noncommercial 1.0.0) and installers for Windows 11 and macOS, which are not code-signed, are on GitHub; the application also runs from source on Windows, macOS or Linux with Python 3.10 or later. LEGENDplex is a trademark of BioLegend, Inc., and the software is independent of BioLegend.",
        "audience": "Laboratories that run LEGENDplex bead immunoassays on a flow cytometer",
        "href": "https://github.com/alexs42/LegendPlexAnalyzer",
        "links": [
          {
            "label": "Quick Start",
            "href": "https://github.com/alexs42/LegendPlexAnalyzer/blob/main/docs/QUICK-START.md"
          },
          {
            "label": "Methods and validation",
            "href": "https://github.com/alexs42/LegendPlexAnalyzer/blob/main/docs/METHODS-AND-VALIDATION.md"
          },
          {
            "label": "Installers and guides",
            "href": "https://github.com/alexs42/LegendPlexAnalyzer/releases/tag/v0.1.0"
          }
        ],
        "provenance": "Specified, directed and tested by the principal investigator; code, tests and guides written by LLM agents (Claude and Codex, with Gemini for visual review); version 0.1.0, December 19, 2026",
        "review": "Automated tests and comparison with a public data set; minimal human review of the code",
        "status": "experimental",
        "updated": "2026-12-19"
      },
      {
        "id": "dnk-trafficking",
        "title": "Decidual NK cells: traffic, function and renewal",
        "kind": "Paper explainer",
        "summary": "An illustrated companion to Vazquez, Mohamed et al. (2024), Frontiers in Immunology 14:1332943, covering human placental anatomy, decidual natural killer (dNK) cell recognition via KIR2DS1 and HLA-C2, and population balance through recruitment, division, phenotype change and death. It walks through the mouse serial intravascular staining (SIVS) experiment and published findings using original figure panels (CC BY 4.0). A separate seven-state population calculator uses constructed scenarios, not scenarios fitted to the experiments.",
        "audience": "Scientists, physician-scientists and graduate trainees",
        "href": "playground/dnk-trafficking/index.html",
        "links": [
          {
            "label": "Population calculator",
            "href": "playground/dnk-trafficking/calculator.html"
          },
          {
            "label": "Sources and methods",
            "href": "playground/dnk-trafficking/sources.html"
          }
        ],
        "paper": {
          "pmid": "38268922",
          "doi": "10.3389/fimmu.2023.1332943",
          "citation": "Vazquez J, Mohamed MA, et al. Front Immunol. 2024;14:1332943"
        },
        "provenance": "Written and built by LLM agents (Claude and Codex) with Blender-rendered animations; revision 8, September 15, 2026",
        "review": "Minimal human review",
        "status": "experimental",
        "updated": "2026-09-15"
      },
      {
        "id": "experimental-website",
        "title": "Experimental Stanic Lab Website",
        "kind": "Animated lab film",
        "summary": "A self-playing animated film about the lab, about four minutes long. Viewers can move scene by scene with the arrow keys, pause with the space bar, or leave at any time with the × button. It introduces the people, the five research themes and the collaborators as one connected map, places every publication of the lab on a timeline, and presents eleven findings from papers published since 2019, each with an animated schematic, the citation and the lab authors. It ends on an interactive map. People, themes, collaborators and publications are read from the same records as the rest of this website. The list of themes each person works on, the wording of each finding and the schematics were produced by LLMs from the biographies, theme descriptions and PubMed abstracts and have had minimal human review.",
        "audience": "Prospective trainees, collaborators and anyone curious about how the lab is organized",
        "href": "playground/experimental-website/index.html",
        "links": [
          {
            "label": "Text version",
            "href": "playground/experimental-website/index.html#text-version"
          }
        ],
        "provenance": "Designed and built by LLM agents (Claude, Codex and Gemini), November 28, 2026",
        "review": "Minimal human review",
        "status": "experimental",
        "updated": "2026-11-28"
      }
    ]
  },
  "pi": {
    "name": "Dr. Aleksandar Stanic Kostic",
    "shortName": "Aleks Stanic",
    "credentials": "MD, PhD",
    "title": "Associate Professor with Tenure",
    "roles": [
      "Vice Chair for Basic and Translational Research",
      "Division Director, Reproductive Sciences",
      "Faculty, Reproductive Endocrinology and Infertility"
    ],
    "identity": "Physician-scientist investigating how the immune system functions across the reproductive continuum — from ovarian biology through the maternal-fetal interface to postpartum recovery. Trained in fundamental NKT cell immunology before pioneering reproductive immunology approaches that integrate clinical REI practice, multi-omic technologies, and computational biology.",
    "bio": "Dr. Stanic-Kostic is a physician-scientist whose laboratory investigates immune regulation across the reproductive continuum. He trained in the Medical Scientist Training Program at Vanderbilt University, earning his PhD in NKT cell immunology before completing residency in obstetrics and gynecology at Harvard Medical School (Massachusetts General and Brigham and Women's Hospitals) and fellowship in reproductive endocrinology and infertility at Massachusetts General Hospital. Board certified in both OB/GYN and REI, he established his independent program at UW-Madison in 2014 at the intersection of clinical reproductive medicine and basic immunology. His group has made key contributions to decidual innate lymphoid cell programming, T cell clonal architecture at the maternal-fetal interface, and immune dysregulation in polycystic ovary syndrome, integrating spectral flow cytometry, CITE-seq, spatial transcriptomics, and computational approaches across human, mouse, and rhesus macaque model systems. A March of Dimes Basil O'Connor Scholar and Burroughs Wellcome Fund awardee, he authored the reproductive immunology chapter in Yen & Jaffe's Reproductive Endocrinology and served on the ASRM Practice Committee setting national guidelines for immunomodulation in IVF. As Vice Chair for Basic and Translational Research, he leads the Division of Reproductive Sciences and directs research strategy for the Department of Obstetrics and Gynecology.",
    "links": {
      "orcid": "https://orcid.org/0000-0003-1946-6436",
      "pubmed": "https://www.ncbi.nlm.nih.gov/myncbi/aleksandar.stanic-kostic.2/bibliography/public/",
      "scholar": "https://scholar.google.com/citations?user=0w_z_EoAAAAJ",
      "OB-GYN Faculty Profile": "https://www.obgyn.wisc.edu/directory/profile/46689171",
      "Stanic-Kostic Research Team (OB-GYN)": "https://www.obgyn.wisc.edu/stanic-kostic-research-team#home",
      "Endocrinology and Reproductive Physiology Program": "https://erp.wisc.edu/staff/stanic-kostic-aleksandar/",
      "Immunology Program": "https://immunology.wisc.edu/staff/stanic-md-phd-aleksandar/",
      "UW Health Provider Profile": "https://www.uwhealth.org/providers/aleksandar-stanic-kostic-md-phd"
    },
    "photo": "images/team/stanic.jpg"
  },
  "team": {
    "senior": [
      {
        "name": "Dr. Jessica Vazquez",
        "credentials": "PhD",
        "role": "Scientist I",
        "focus": "Immune architecture of the maternal-fetal interface; spatiotemporal mapping",
        "funding": "NIH K01 (2024-2029)",
        "skills": [
          "Spectral flow cytometry",
          "Visium spatial transcriptomics",
          "CITE-seq",
          "Immunofluorescence"
        ],
        "bio": "Jessica earned her BS from California State University Long Beach and MS from California State University Los Angeles before joining UW-Madison for her PhD in the Endocrinology and Reproductive Physiology program, where her doctoral work produced foundational studies on decidual innate lymphoid cells and computational flow cytometry at the maternal-fetal interface. Her postdoctoral training spanned the Stanic and Golos laboratories, building expertise across human reproductive immunology and nonhuman primate placental biology. Now as Scientist I with an NIH K01 (NIAID), she leads a research program investigating how sterile placental inflammation programs the fetal immune system using a rhesus macaque model at WNPRC, supported by additional NIH L70 and WNPRC Pilot awards. Her group developed the serial intravascular staining technique for deciphering leukocyte trafficking through the primate decidua and the cytoPipe computational pipeline for high-parameter flow cytometry. She has mentored five undergraduate researchers and serves as a peer reviewer for multiple reproductive immunology journals.",
        "initials": "JV",
        "photo": "images/team/vazquez.jpg",
        "awards": [
          "SRI President's Presenter Award (2018)",
          "AAI Minority Scientist Travel Award (2020, 2023–2025)"
        ]
      },
      {
        "name": "Dr. Andrea Wegrzynowicz",
        "credentials": "PhD",
        "role": "Postdoctoral Fellow",
        "focus": "PCOS immune mechanisms; ovarian immune environment",
        "skills": [
          "Single-cell RNA-seq",
          "CITE-seq analysis",
          "Spatial transcriptomics",
          "Bioinformatics"
        ],
        "bio": "Andrea earned her BS from Lafayette College, where she spent three years studying prion-like proteins in budding yeast, before completing her PhD in biochemistry at UW-Madison under Dr. Katherine Henzler-Wildman. Her doctoral research on small multidrug resistance transporters demonstrated that these proteins can confer either drug resistance or susceptibility depending on substrate, funded by an NIH F31 fellowship from NIAID. She joined the Stanic Lab in 2024 as an iPEnd T32 postdoctoral fellow, bringing a distinctive combination of protein biochemistry, biomolecular NMR, and computational biology to the study of ovarian immunology. Her CITE-seq analyses of follicular fluid from PCOS and control patients revealed that ovarian immune dysregulation in PCOS is distinct from peripheral blood signatures, challenging the prevailing systemic inflammation hypothesis. She is co-mentored by Dr. Laura Cooney (clinical PCOS) and Dr. Samantha Schon (U Michigan) and also leads bioinformatic analysis for the macaque spatial transcriptomics atlas.",
        "initials": "AKW",
        "photo": "images/team/wegrzynowicz.png",
        "roleNow": "Tenure-track Assistant Professor, Colby College",
        "awards": [
          "SRI President's Presenter Award (2026)",
          "Best Oral Presentation",
          "Madison Scholars Symposium (2025)"
        ]
      },
      {
        "name": "Dr. Logan Keding",
        "credentials": "PhD",
        "role": "Postdoctoral Fellow",
        "focus": "Placental biology; quantitative imaging and digital pathology",
        "skills": [
          "Quantitative image analysis",
          "MRI data analysis",
          "Flow cytometry",
          "Python/R"
        ],
        "awards": [
          "ASRI 2025 Poster Award",
          "IFPA 2025 Oral Presentation Award"
        ],
        "bio": "Logan earned his BS and MS from the University of Wisconsin-La Crosse, with master's research on endocrine disruptor biomarkers in fish hepatotoxicity models. After industry experience at MilliporeSigma and Cellular Dynamics International, he joined the Golos Laboratory at WNPRC as a research technician, where he contributed to pioneering work on placenta-derived trophoblast stem cells. He completed his PhD in the Endocrinology and Reproductive Physiology program and now continues as an iPEnd T32 postdoctoral fellow, bridging computational and wet-lab approaches to study placental injury. His work integrates quantitative MRI with Dr. Oliver Wieben (Medical Physics), automated digital histopathology using whole-slide annotation validated by pathology collaborators, and immune profiling to develop objective biomarkers of placental dysfunction. He leads the lab's transient uterine ischemia model in rhesus macaques and is building supervised machine learning models for automated placental pathology classification. His work has received presentation awards at both ASRI and IFPA.",
        "initials": "LK",
        "photo": "images/team/keding.jpg"
      }
    ],
    "graduate": [
      {
        "name": "Mona Mohamed",
        "credentials": "MD, MSc",
        "role": "PhD Candidate",
        "program": "Endocrinology and Reproductive Physiology",
        "focus": "Decidual NK cell biology; murine pregnancy models",
        "skills": [
          "Murine pregnancy models",
          "Spectral flow cytometry",
          "Confocal imaging"
        ],
        "bio": "Mona is a physician-scientist from Alexandria, Egypt, where she earned her medical degree (MBBCh) and MSc in immunology from Alexandria University. Before joining UW-Madison, she held a faculty appointment as Assistant Lecturer in the Department of Immunology and Allergy at the Medical Research Institute, teaching six graduate-level immunology modules and conducting research on macrophage innate immune receptors and cytokine responses in H. pylori infection. Her dissertation research in the Endocrinology and Reproductive Physiology program uses T-bet fate-mapping mouse models to track decidual NK cell trafficking and proliferation across gestation, combining intravascular staining, spectral flow cytometry, and confocal imaging. This work revealed gestational stage-specific transcriptional adaptation of decidual NK cells, recently published in the American Journal of Reproductive Immunology, and has been presented as oral abstracts at SRI and ASRI.",
        "initials": "MM",
        "photo": "images/team/mohamed.png",
        "awards": [
          "ASRI Travel Award (2025)",
          "ASRI Trainee Poster Competition Finalist (2025)"
        ]
      },
      {
        "name": "Marco Cordero",
        "credentials": "MS",
        "role": "PhD Student",
        "program": "Endocrinology and Reproductive Physiology",
        "focus": "Placental tissue architecture; advanced imaging methods",
        "skills": [
          "Confocal microscopy",
          "Whole-mount clearing",
          "iPSC culture",
          "CRISPR"
        ],
        "bio": "Marco is a first-generation college student who earned his BS in neuroscience from UC Riverside and MS in biomedical science from San Francisco State University, where he received the competitive CIRM Bridges to Stem Cell Research Fellowship. At UCSF, he worked with Dr. Tippi MacKenzie on prenatal gene therapy approaches, contributing to studies on alpha-thalassemia gene correction published in Cell Reports and prenatal antisense oligonucleotide treatment for spinal muscular atrophy published in Science Translational Medicine. He brings experience in iPSC culture, CRISPR gene editing, and confocal imaging to his PhD work in the Endocrinology and Reproductive Physiology program, co-mentored by Dr. Stanic and Dr. Laura Hernandez (Animal and Dairy Sciences). His dissertation focuses on digital 2D and 3D pathology of the human placenta, developing confocal imaging and whole-mount clearing methods to characterize placental architecture, with Dr. Maria Virumbrales-Munoz (OB-GYN) on his thesis committee.",
        "initials": "MC",
        "photo": "images/team/cordero.jpg",
        "awards": [
          "CIRM Bridges Science Masters Fellowship (2023)",
          "SciMed Graduate Research Scholars Fellowship, UW–Madison (2025–2026)"
        ]
      }
    ],
    "specialist": [
      {
        "name": "Fernanda Leyva Jaimes",
        "credentials": "AAS, CVT",
        "role": "Research Specialist",
        "focus": "Immunoassay development; flow cytometry; multi-project coordination",
        "skills": [
          "Multicolor flow cytometry",
          "Immunoassay platforms",
          "Primary cell isolation"
        ],
        "bio": "Fernanda built her career at UW-Madison from animal caretaker through certified veterinary technician to research specialist, developing expertise across increasingly sophisticated molecular and immunological platforms. Before joining the Stanic Lab, she contributed to cholesterol metabolism research in the Parks Lab, co-authoring a study in Cell Metabolism that integrated mouse liver co-expression networks with human lipid GWAS data. As the lab's research specialist since 2023, she manages high-dimensional spectral flow cytometry, LEGENDplex multiplex immunoassays, CITE-seq sample preparation, and primary cell isolation across human, mouse, and rhesus macaque model systems. She coordinates all technical aspects of the multi-institutional NIH R01 collaboration with the Medical College of Wisconsin and supports virtually every project in the lab, from decidual immune profiling to follicular fluid cytokine measurements. Nominated for the SMPH Dean's Research Staff Award, she has co-authored eight peer-reviewed publications and mentored over twelve trainees including undergraduates, medical students, and residents.",
        "initials": "FL",
        "photo": "images/team/fernanda.png",
        "awards": [
          "Nominee, SMPH Dean's Research Staff Award (2025)",
          "Associate degree in Veterinary Technology with Honors, Madison College (2015)"
        ]
      }
    ],
    "undergraduate": [
      {
        "name": "Riley Huddleston",
        "project": "PCOS rhesus macaque model",
        "initials": "RH",
        "bio": "Riley is conducting her honors thesis on the lab's PCOS rhesus macaque program, characterizing hormonal and immune profiles in naturally hyperandrogenic macaques as a translational model for human PCOS, in collaboration with Dr. Jenna Schmidt at WNPRC.",
        "award": "AE-PCOS 2025 travel award for a first-author oral presentation · UW–Madison Dean's List"
      },
      {
        "name": "Emily Grimes",
        "project": "PCOS immunology",
        "award": "Hilldale Undergraduate Research Fellowship · Phi Beta Kappa",
        "initials": "EG",
        "bio": "Emily received a Hilldale Undergraduate Research Fellowship for her work on the lab's PCOS immunology program. She contributes to manuscript figure analysis and pilot tissue culture experiments investigating androgen effects on immune cell cytokine secretion, in collaboration with Dr. Laura Cooney."
      },
      {
        "name": "Eavan Finnerty",
        "project": "Flow cytometry and multiplex immunoassays",
        "initials": "EF",
        "award": "UW–Madison Sophomore Research Fellowship (2026)",
        "bio": "Eavan is a UW–Madison undergraduate majoring in neurobiology who joined the lab in fall 2025, beginning with a gene expression and gene ontology analysis from the lab's PCOS program. Awarded a UW–Madison Sophomore Research Fellowship in 2026, she has since trained in flow cytometry and bead-based multiplex cytokine immunoassays and now runs cytokine and angiogenic-factor panels for a preeclampsia biomarker study and immune profiling of specimens from the lab's PCOS rhesus macaque program, while also coordinating lab organization and purchasing. She has been mentored by Dr. Andrea Wegrzynowicz, Fernanda Leyva Jaimes, and Mona Mohamed."
      },
      {
        "name": "Roghyah Hasan",
        "project": "Research assistant",
        "initials": "RoH",
        "bio": "Roghyah is a freshman in molecular and cell biology who brings clinical research experience from over 400 hours as a UW Health apprentice at the Carbone Cancer Center and prior STEM research on lignin biomass characterization.",
        "award": "National Honor Society"
      },
      {
        "name": "Xiang Yi Chen",
        "project": "Biomedical engineering research",
        "initials": "XC"
      },
      {
        "name": "Arya Choudhury",
        "project": "Placental annotation; neural networks",
        "initials": "AC",
        "bio": "Arya is developing computational approaches for automated placental annotation as part of the lab's digital pathology pipeline, building the foundation for machine learning-based histological analysis under the mentorship of Dr. Logan Keding."
      },
      {
        "name": "Sophia Schoenfeld",
        "credentials": "BS",
        "role": "M1 Medical Student, Shapiro Research Fellow",
        "project": "PCOS rhesus macaque immune profiling",
        "initials": "SS",
        "bio": "Sophia is an M1 medical student at UW School of Medicine and Public Health pursuing the Path of Distinction in Research. She earned her BS in biology with honors from UW-Madison, where her thesis with Dr. Laura Hernandez elucidated an SSRI-sensitive serotonin pathway in lactation-associated bone metabolism, contributing to publications in Biology of Reproduction and Reproduction, Fertility and Development. A Hilldale Fellow and Ginsberg Family Award recipient, she brings experience in RT-qPCR, immunohistochemistry, and ELISA from the Hernandez and Wiltbank laboratories, where she also trained nine undergraduate researchers. Her Shapiro Summer Research project focuses on immune profiling in the lab's PCOS rhesus macaque program, in collaboration with Dr. Jenna Schmidt at WNPRC.",
        "award": "Hilldale Research Fellowship (2023) · Ginsberg Family Award (2024)"
      },
      {
        "name": "Eiman Mir",
        "project": "Placental tissue annotation and analysis",
        "initials": "EM",
        "bio": "Eiman is building automated annotation pipelines for the lab's placental tissue analysis program, developing image segmentation approaches for pathological samples and contributing analysis scripts across multiple projects."
      },
      {
        "name": "Elizabeth Tressler",
        "role": "M2 Medical Student, Shapiro Research Fellow",
        "project": "Maternal hypertensive disorders biomarker research",
        "initials": "ET",
        "bio": "Elizabeth is an M2 medical student at UW School of Medicine and Public Health and Shapiro Summer Research Fellow whose project examines longitudinal serum biomarkers through ten days postpartum in patients with and without hypertensive disorders of pregnancy, in collaboration with Dr. Kara Hoppe (MFM). She presented this work at the Annual Medical Student Research Forum in November 2025 and continues contributing to the lab's translational clinical research program.",
        "award": "Outstanding Medical Student Award, UW OB/GYN Research Day (2026) · Shapiro Summer Research Fellowship (2025)"
      },
      {
        "name": "Mercy Kim",
        "role": "Visiting undergraduate, Bowdoin College (Summer 2026)",
        "project": "PCOS rhesus macaque follicular-fluid immune profiling",
        "award": "Bowdoin College summer research fellowship (2026)",
        "initials": "MK",
        "bio": "Mercy joined the lab for a ten-week summer research fellowship in 2026 as a visiting undergraduate from Bowdoin College, working with Dr. Jessica Vazquez at the Wisconsin National Primate Research Center. She profiled cytokines in follicular fluid from the lab's PCOS rhesus macaque program using bead-based multiplex immunoassays and flow cytometry, and presented her analyses, including a protein-normalized comparison of cytokine levels, at lab meetings."
      }
    ],
    "administration": [
      {
        "name": "Ally Torres",
        "role": "Medical Program Assistant",
        "focus": "Administrative support for Dr. Stanic-Kostic and the Division of Reproductive Sciences; first point of contact for inquiries and meeting requests",
        "emailEnc": "enc1:fGtsNWp6cH5HPTp6bHl5dnto",
        "phoneEnc": "enc1:PT03PTQ6PTk0Pzc9",
        "profileUrl": "https://www.obgyn.wisc.edu/directory/profile/259426545",
        "office": "McConnell Hall, 2nd Floor, 1010 Mound St., Madison, WI 53715",
        "bio": "Ally is the Medical Program Assistant who supports Dr. Stanic-Kostic in his role as Director of the Division of Reproductive Sciences, together with faculty across the Reproductive Sciences and Reproductive and Population Health divisions of the Department of Obstetrics and Gynecology. She coordinates scheduling and correspondence for the lab. Prospective trainees, collaborators, and visitors should reach the lab through her; she routes messages to Dr. Stanic-Kostic and the team.",
        "photo": "images/team/torres.jpg",
        "initials": "AT"
      }
    ]
  },
  "themes": [
    {
      "id": "mfi",
      "title": "Decidual Immune Regulation",
      "subtitle": "T cells, innate lymphoid cells, and immune-vascular crosstalk at the maternal-fetal interface",
      "summary": "Mapping the full immune landscape of the decidua across gestation — from the tissue-resident innate lymphoid cells of early pregnancy through the dynamic T cell and NK cell populations at term. Our work reveals temporal immune programming, novel restraint gene mechanisms, and the crosstalk between immune and vascular compartments that shapes pregnancy outcomes.",
      "icon": "shield",
      "image": "images/themes/theme-mfi.png",
      "color": "#1B4332",
      "detail": "Our foundational research program maps the full immune landscape of the decidua across gestation. We identified the transcriptional and functional programming of decidual innate lymphoid cells and demonstrated that the human maternal-fetal interface harbors a unique immune signature distinguishable by computational flow cytometry. Subsequent work characterized decidual T cell clonal architecture through proteogenomic and V(D)J analysis, revealed decidual-specific transcriptional programming of MAIT cells, and established serial intravascular staining as a method for deciphering leukocyte trafficking between maternal blood and decidual tissue. Most recently, T-bet fate mapping in mice has revealed gestational stage-specific transcriptional adaptation of decidual NK cells, a project led by Mona Mohamed. This work is supported by R21 AI175753 (NIAID) and underpins collaborations across all other research themes in the lab.",
      "keyPapers": [
        "41782473",
        "38268922",
        "37195197",
        "34411378",
        "32038619",
        "29030900",
        "30283441"
      ],
      "grants": [
        "R21 AI175753-01"
      ]
    },
    {
      "id": "pcos",
      "title": "PCOS Immune Mechanisms",
      "subtitle": "Ovarian-specific inflammation and immunometabolic profiling",
      "summary": "Challenging the assumption that PCOS inflammation is purely systemic. Our CITE-seq studies reveal ovarian-specific immune signatures distinct from peripheral blood, and a paradoxical pattern of lower cytokine levels but upregulated inflammatory responsiveness.",
      "icon": "layers",
      "image": "images/themes/theme-pcos.png",
      "color": "#B45309",
      "detail": "Polycystic ovary syndrome affects up to 15% of reproductive-age women, yet its immune dimensions have been largely overlooked. Our PCOS program, led by Dr. Andrea Wegrzynowicz in collaboration with Dr. Laura Cooney (REI) and Dr. Samantha Schon (U Michigan), produced the first high-dimensional immune profiling of follicular fluid and systemic circulation in PCOS patients. Using CITE-seq, we discovered that ovarian immune dysregulation in PCOS is distinct from peripheral blood signatures — a finding that fundamentally challenges the prevailing systemic inflammation hypothesis. Single-cell analysis of follicular fluid further revealed dysregulation of ovulatory immune function during ovarian stimulation. We have also reviewed the broader landscape of immune dysfunction in PCOS and maternal complications of pregnancy associated with the syndrome. Ongoing work explores the rhesus macaque as a translational model for PCOS immune mechanisms.",
      "keyPapers": [
        "41766605",
        "40861442",
        "41175857",
        "37195871"
      ],
      "grants": []
    },
    {
      "id": "pe",
      "title": "Immune Drivers of Pregnancy Complications",
      "subtitle": "Placental abruption, preeclampsia, and the immune-vascular interface",
      "summary": "Pregnancy complications such as placental abruption and preeclampsia arise where the immune, coagulation, and vascular systems meet. With Dr. Rashmi Sood (Medical College of Wisconsin) we are defining how decidual clotting triggers an immune response that drives abruption. In preeclampsia we study immune cell-endothelial interactions with Dr. Ian Bird's vascular biology group and map immune network differences between healthy and pathological pregnancies, pursuing checkpoint-based therapeutic targets.",
      "icon": "activity",
      "image": "images/themes/theme-pe.png",
      "color": "#991B1B",
      "detail": "Placental abruption and preeclampsia are leading causes of maternal and perinatal morbidity, and both involve a breakdown of the normal dialogue between immune cells, the coagulation system, and the uterine vasculature. Our closest partnership in this area is with Dr. Rashmi Sood (Medical College of Wisconsin) through a shared NIH R01 (HL163623, NHLBI) on coagulation-inflammation crosstalk in placental abruption. In mice lacking the anticoagulant receptor EPCR, decidual blood clots progress to abruption through thrombin signaling and an acute leukocyte response, and the same changes are detectable in human placentas. Our lab contributes the immune and tissue analysis: spatial transcriptomics and digital histopathology across the decidua and placenta, and immune-cell profiling of the decidua. In preeclampsia, we contribute immune profiling and analysis to studies led by Dr. Ian Bird's vascular biology group, which showed that mononuclear cells negatively regulate endothelial calcium signaling, linking immune activation to vascular dysfunction, and revealed cytokine-induced emergence of immunomodulatory endothelial subtypes in single-cell analyses of uterine artery endothelial cells. We also contribute to clinical investigations of hypertensive complications of pregnancy, including studies of CPAP treatment for obstructive sleep apnea in high-risk pregnancies and a postpartum serum biomarker study with Dr. Kara Hoppe. This theme is supported by R01 HL163623 (NHLBI, Site-PI) and connects to our tissue architecture work through placental injury quantification in the rhesus macaque model.",
      "keyPapers": [
        "41001725",
        "36717462",
        "35750926",
        "22440523"
      ],
      "grants": [
        "R01 HL163623-01A1"
      ],
      "keyPaperNotes": {
        "35750926": "with the Bazalakova lab",
        "36717462": "with the Boeldt lab",
        "41001725": "with the Bird lab",
        "41426449": "with the Bazalakova lab"
      }
    },
    {
      "id": "tissue",
      "title": "Tissue Architecture & Injury",
      "subtitle": "Quantifying placental structure, perfusion, and injury across scales",
      "summary": "Understanding how placental and decidual architecture relates to tissue function, and what goes wrong in disease. Quantitative histopathology and MRI connect local placental lesions with blood perfusion, villus morphometry examines the structures that support maternal-fetal exchange, and confocal microscopy and spatial transcriptomics add cellular and molecular context. We are developing AI-assisted histology annotation and cross-species comparisons of human, rhesus macaque, and mouse placentas to define normal tissue organization and its disruption by injury.",
      "icon": "map",
      "image": "images/themes/theme-tissue.png",
      "color": "#166534",
      "detail": "This collaborative research theme integrates imaging and molecular modalities to understand placental and decidual tissue organization across gestation. Dr. Logan Keding leads the integration of quantitative whole-slide placental histopathology with cotyledon-level MRI perfusion in the rhesus macaque, in collaboration with Dr. Oliver Wieben (Medical Physics). Two 2026 studies in Placenta linked local histopathology to perfusion in healthy pregnancy and tracked cotyledon perfusion longitudinally after thrombotic injury, and earlier work showed that MCP-1 decreases mineralization of the villous stroma, connecting inflammatory signaling to structural pathology. His current work integrates histological annotation with spatial transcriptomics to study placental injury with Dr. Rashmi Sood (Medical College of Wisconsin) and is building comparisons of normal placental organization across human, rhesus macaque, and mouse. Marco Cordero, a PhD student in Endocrinology and Reproductive Physiology, is developing quantitative villus morphometry and AI-assisted histology annotation to test how villus size, capillary organization, and proximity to lesions relate to perfusion, with extension to human tissue under development. He also brings confocal 3D imaging and immunofluorescence expertise to the program, with mentorship from Dr. Maria Virumbrales-Munoz (OB-GYN) and Dr. Laura Hernandez (Animal and Dairy Sciences). Dr. Jessica Vazquez leads the Visium FFPE spatial transcriptomics atlas of the primate maternal-fetal interface, building the first cross-gestational spatial map. This work is supported by R01 HD103443 (NICHD) and involves collaboration with Dr. Jenna Schmidt (WNPRC).",
      "keyPapers": [
        "42696960",
        "42800416",
        "40738045",
        "38375996",
        "32856695"
      ],
      "grants": [
        "R01 HD103443-01"
      ],
      "keyPaperNotes": {
        "42800416": "with the Wieben lab"
      }
    },
    {
      "id": "platforms",
      "title": "Translational Platforms",
      "subtitle": "MPS, digital pathology, AI/ML, and new approach methodologies",
      "summary": "Developing next-generation tools for reproductive immunology: decidual vessel-on-chip microphysiological systems for therapeutic testing, automated digital pathology pipelines for quantitative placental analysis, and AI/ML approaches for multi-omic data integration.",
      "icon": "cpu",
      "image": "images/themes/theme-platforms.png",
      "color": "#6B4C3B",
      "detail": "Our translational platforms program develops methodological tools that serve all other research themes. In microphysiological systems, we are building decidual vessel-on-chip models with Dr. Maria Virumbrales-Munoz (OB-GYN) for controlled testing of immune-endothelial crosstalk relevant to preeclampsia. Our computational approaches include multiparameter flow cytometry methods for characterizing peritoneal and decidual immune cells, single-cell technologies in reproductive immunology, and the cytoPipe R package for automated high-parameter flow analysis. In digital pathology, Dr. Logan Keding and Marco Cordero are developing automated QuPath pipelines and 3D confocal approaches for quantitative tissue analysis. Their machine learning work targets computer vision for histological image classification and multi-modal data integration. These platforms are supported across multiple grants including R01 AI182082 (NIAID, Co-I) and strengthen the lab's capacity for mechanistic discovery and clinical translation.",
      "keyPapers": [
        "34918286",
        "31206899",
        "37020073"
      ],
      "grants": [
        "R01 AI182082-01"
      ]
    }
  ],
  "themeConnections": [
    {
      "from": "mfi",
      "to": "pe",
      "strength": "strong"
    },
    {
      "from": "mfi",
      "to": "tissue",
      "strength": "strong"
    },
    {
      "from": "pe",
      "to": "tissue",
      "strength": "strong"
    },
    {
      "from": "tissue",
      "to": "platforms",
      "strength": "strong"
    },
    {
      "from": "pe",
      "to": "platforms",
      "strength": "moderate"
    },
    {
      "from": "pcos",
      "to": "platforms",
      "strength": "moderate"
    },
    {
      "from": "mfi",
      "to": "pcos",
      "strength": "moderate"
    }
  ],
  "models": [
    {
      "name": "Rhesus Macaque",
      "strength": "Gold standard primate model; cross-gestational sampling",
      "use": "Spatial atlas, PCOS pilot",
      "partner": "In partnership with Dr. Jenna Schmidt, Wisconsin National Primate Research Center"
    },
    {
      "name": "Human",
      "strength": "Clinical translation; biomarker validation",
      "use": "CITE-seq, clinical samples"
    },
    {
      "name": "Mouse",
      "strength": "Genetic manipulation; fate mapping",
      "use": "T-bet/NK studies"
    },
    {
      "name": "MPS (Vessel-on-chip)",
      "strength": "Controlled conditions; therapeutic testing",
      "use": "PE immune-endothelial crosstalk",
      "partner": "In partnership with Dr. Maria Virumbrales-Munoz, OB-GYN, UW-Madison"
    }
  ],
  "methods": [
    "Visium FFPE Spatial Transcriptomics",
    "CITE-seq (protein + RNA)",
    "Spectral Flow Cytometry (18+ colors)",
    "Microphysiological Systems",
    "Digital Histopathology / QuPath",
    "AI/ML Multi-Omic Integration",
    "Confocal & Fluorescent Imaging",
    "MRI-Pathology Correlation"
  ],
  "grants": [
    {
      "number": "R21 AI175753-01",
      "institute": "NIAID",
      "role": "PI",
      "status": "Active",
      "period": "through 2026"
    },
    {
      "number": "R01 HL163623-01A1",
      "institute": "NHLBI",
      "role": "Site-PI",
      "status": "Active",
      "period": "2023-2027"
    },
    {
      "number": "R01 AI182082-01",
      "institute": "NIAID",
      "role": "Co-I",
      "status": "Active",
      "period": "2024-2029"
    },
    {
      "number": "R01 HD103443-01",
      "institute": "NICHD",
      "role": "Co-I",
      "status": "Active",
      "period": "2020-2026"
    }
  ],
  "publications": [
    {
      "year": 2026,
      "title": "Ferumoxytol dynamic contrast-enhanced MRI for in vivo longitudinal cotyledon perfusion assessment with pathology correlation in a rhesus macaque thrombotic injury model",
      "authors": "Liu RY, Keding LT, Edmondson R, Vazquez J, Antony KM, Johnson KM, Shah DM, Golos TG, Stanic AK, Wieben O",
      "journal": "Placenta",
      "pmid": "42800416",
      "doi": "10.1016/j.placenta.2026.09.014",
      "theme": "tissue"
    },
    {
      "year": 2026,
      "title": "Bridging cotyledon histopathology and perfusion in healthy primate pregnancy",
      "authors": "Keding LT, Liu RY, Keding TJ, Vazquez J, Bockoven CG, Shah DM, Golos TG, Wieben O, Stanic AK",
      "journal": "Placenta",
      "pmid": "42696960",
      "doi": "10.1016/j.placenta.2026.08.340",
      "theme": "tissue"
    },
    {
      "year": 2026,
      "title": "T-bet Fate Mapping Reveals Gestational Stage-Specific Transcriptional Adaptation of Decidual NK Cells",
      "authors": "Mohamed MA, Li Y, Wegrzynowicz AK, Lindner PN, Vazquez J, Lopez GE, Stanic AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "41782473",
      "doi": "10.1111/aji.70220",
      "theme": "mfi"
    },
    {
      "year": 2026,
      "title": "Single-cell analysis of follicular fluid reveals dysregulation of ovulatory immune function in PCOS patients undergoing ovarian stimulation",
      "authors": "Wegrzynowicz AK, Banerjee S, Grimes E, Huddleston R, Jaimes FL, Cooney LG, Stanic AK",
      "journal": "Biol Reprod",
      "pmid": "41766605",
      "doi": "10.1093/biolre/ioag051",
      "theme": "pcos"
    },
    {
      "year": 2025,
      "title": "Maternal complications of pregnancy in polycystic ovary syndrome",
      "authors": "Wegrzynowicz AK, Dudley CM, Cooney LG, Stanic AK",
      "journal": "Reproduction",
      "pmid": "41175857",
      "doi": "10.1530/REP-25-0108",
      "theme": "pcos"
    },
    {
      "year": 2025,
      "title": "Single-cell analysis of uterine artery endothelial cells reveals cytokine-induced emergence of specific immunomodulatory subtypes: implications for preeclampsia",
      "authors": "Dahn RL, Lett BM, Clemente L, Austin JL, Yi FX, Boeldt DS, Stanic AK, Ong IM, Bird IM",
      "journal": "J Mol Endocrinol",
      "pmid": "41001725",
      "doi": "10.1530/JME-24-0086",
      "theme": "pe"
    },
    {
      "year": 2025,
      "title": "High-dimensional immune profiling of follicular fluid and systemic circulation reveals distinct immune signatures in women with polycystic ovary syndrome",
      "authors": "Banerjee S, Jaimes FL, Mohamed MA, Zettel A, Graupe NG, Cooney LG, Stanic AK",
      "journal": "Front Immunol",
      "pmid": "40861442",
      "doi": "10.3389/fimmu.2025.1628031",
      "theme": "pcos"
    },
    {
      "year": 2025,
      "title": "Monocyte chemoattractant Protein-1 (MCP-1) decreases mineralization of the villous stroma in the macaque placenta",
      "authors": "Keding LT, Vazquez J, Liu RY, Bove E, Dorobek J, Simmons HA, Antony KM, Racine JL, Shah DM, Wieben O, Golos TG, Stanic AK",
      "journal": "Placenta",
      "pmid": "40738045",
      "doi": "10.1016/j.placenta.2025.07.083",
      "theme": "mfi"
    },
    {
      "year": 2024,
      "title": "Decidual leukocytes respond to African lineage Zika virus infection with mild anti-inflammatory changes during acute infection in rhesus macaques",
      "authors": "Koenig MR, Vazquez J, Leyva Jaimes FB, Mitzey AM, Stanic AK, Golos TG",
      "journal": "Front Immunol",
      "pmid": "38515747",
      "doi": "10.3389/fimmu.2024.1363169",
      "theme": "mfi"
    },
    {
      "year": 2024,
      "title": "Cotyledon-Specific Flow Evaluation of Rhesus Macaque Placental Injury Using Ferumoxytol Dynamic Contrast-Enhanced MRI",
      "authors": "Chen R, Seiter D, Keding LT, Vazquez J, Antony KM, Simmons HA, Basu P, Mejia AF, Johnson KM, Stanic AK, Liu RY, Shah DM, Golos TG, Wieben O",
      "journal": "J Magn Reson Imaging",
      "pmid": "38375996",
      "doi": "10.1002/jmri.29291",
      "theme": "platforms"
    },
    {
      "year": 2023,
      "title": "Deciphering decidual leukocyte traffic with serial intravascular staining",
      "authors": "Vazquez J, Mohamed MA, Banerjee S, Keding LT, Koenig MR, Leyva Jaimes F, Fisher RC, Bove EM, Golos TG, Stanic AK",
      "journal": "Front Immunol",
      "pmid": "38268922",
      "doi": "10.3389/fimmu.2023.1332943",
      "theme": "mfi"
    },
    {
      "year": 2023,
      "title": "Proteogenomic and V(D)J Analysis of Human Decidual T Cells Highlights Unique Transcriptional Programming and Clonal Distribution",
      "authors": "Chasman DA, Welch Schwartz R, Vazquez J, Chavarria M, Jenkins ET, Lopez GE, Tyler CT, Stanic AK, Ong IM",
      "journal": "J Immunol",
      "pmid": "37195197",
      "doi": "10.4049/jimmunol.2200061",
      "theme": "mfi"
    },
    {
      "year": 2023,
      "title": "Immune Dysfunction in Polycystic Ovary Syndrome",
      "authors": "Banerjee S, Cooney LG, Stanic AK",
      "journal": "ImmunoHorizons",
      "pmid": "37195871",
      "doi": "10.4049/immunohorizons.2200033",
      "theme": "pcos"
    },
    {
      "year": 2023,
      "title": "Reproductive Scientist Development Program: Bridging the Gap to the Physician Scientist Career",
      "authors": "Lo JO, Boniface ER, Heflin A, Stanic-Kostic AK, Fuh KC, Schust DJ",
      "journal": "Reprod Sci",
      "pmid": "37020073",
      "doi": "10.1007/s43032-023-01234-8",
      "theme": "platforms"
    },
    {
      "year": 2023,
      "title": "Mononuclear Cells Negatively Regulate Endothelial Ca2+ Signaling",
      "authors": "Rengarajan A, Austin JL, Stanic AK, Patankar MS, Boeldt DS",
      "journal": "Reprod Sci",
      "pmid": "36717462",
      "doi": "10.1007/s43032-023-01164-5",
      "theme": "pe"
    },
    {
      "year": 2023,
      "title": "Determinants of non-completion of sleep apnea testing during pregnancy",
      "authors": "Antony KM, Rice AL, Bajaj S, Wiedmer AM, Jacobson N, Nick J, Eichmann A, Stanic AK, Bazalakova MH",
      "journal": "Front Sleep",
      "pmid": "41426449",
      "doi": "10.3389/frsle.2023.1144213",
      "theme": "pe"
    },
    {
      "year": 2023,
      "title": "Continuous positive airway pressure treatment of obstructive sleep apnea and hypertensive complications in high-risk pregnancy",
      "authors": "Rice AL, Bajaj S, Wiedmer AM, Jacobson N, Stanic AK, Antony KM, Bazalakova MH",
      "journal": "Sleep Breath",
      "pmid": "35750926",
      "doi": "10.1007/s11325-022-02669-0",
      "theme": "pe"
    },
    {
      "year": 2022,
      "title": "Multiparameter Flow Cytometry for Detailed Characterization of Peritoneal Immune Cells from Patients with Ovarian Cancer",
      "authors": "Vazquez J, Sheerar D, Stanic AK, Patankar MS",
      "journal": "Methods Mol Biol",
      "pmid": "34918286",
      "doi": "10.1007/978-1-0716-1956-8_3",
      "theme": "platforms"
    },
    {
      "year": 2021,
      "title": "Multiomic analysis reveals decidual-specific transcriptional programing of MAIT cells",
      "authors": "Vazquez J, Chavarria M, Chasman DA, Welch Schwartz R, Tyler CT, Lopez G, Fisher RC, Ong IM, Stanic AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "34411378",
      "doi": "10.1111/aji.13495",
      "theme": "mfi"
    },
    {
      "year": 2021,
      "title": "Identifying novel ovarian tumor biomarkers through mining of the transcriptome of circulating immune cells",
      "authors": "Uppal S, Medlin E, Felder M, Kapur A, Sterner RC, Vazquez J, Lindner PN, Stanic AK, Barroilhet L, Gonzalez-Bosquet J, Patankar MS",
      "journal": "Am J Reprod Immunol",
      "pmid": "34022086",
      "doi": "10.1111/aji.13469",
      "theme": "platforms"
    },
    {
      "year": 2021,
      "title": "The promise of placental extracellular vesicles: models and challenges for diagnosing placental dysfunction in utero",
      "authors": "Block LN, Bowman BD, Schmidt JK, Keding LT, Stanic AK, Golos TG",
      "journal": "Biol Reprod",
      "pmid": "32856695",
      "doi": "10.1093/biolre/ioaa152",
      "theme": "platforms"
    },
    {
      "year": 2020,
      "title": "Benign ovarian thecoma with markedly elevated serum inhibin B levels mimicking adult granulosa cell tumor",
      "authors": "Carballo EV, Gyorfi KM, Stanic AK, Weisman P, Flynn CG, Kushner DM",
      "journal": "Gynecol Oncol Rep",
      "pmid": "33204793",
      "doi": "10.1016/j.gore.2020.100658",
      "theme": "pcos"
    },
    {
      "year": 2020,
      "title": "Different Human Immune Lineage Compositions Are Generated in Non-Conditioned NBSGW Mice Depending on HSPC Source",
      "authors": "Hess NJ, Lindner PN, Vazquez J, Grindel S, Hudson AW, Stanic AK, Ikeda A, Hematti P, Gumperz JE",
      "journal": "Front Immunol",
      "pmid": "33193358",
      "doi": "10.3389/fimmu.2020.573406",
      "theme": "platforms"
    },
    {
      "year": 2020,
      "title": "Identification of unique clusters of T, dendritic, and innate lymphoid cells in the peritoneal fluid of ovarian cancer patients",
      "authors": "Vazquez J, Chavarria M, Lopez GE, Felder MA, Kapur A, Romo Chavez A, Karst N, Barroilhet L, Patankar MS, Stanic AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "32524661",
      "doi": "10.1111/aji.13284",
      "theme": "mfi"
    },
    {
      "year": 2020,
      "title": "The role of RORγt at maternal-fetal interface during murine pregnancy",
      "authors": "Li Y, Lopez GE, Lindner PN, Parrella L, Larson M, Sun Y, Stanic AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "32314428",
      "doi": "10.1111/aji.13250",
      "theme": "mfi"
    },
    {
      "year": 2019,
      "title": "Transcriptional and Functional Programming of Decidual Innate Lymphoid Cells",
      "authors": "Vazquez J, Chasman DA, Lopez GE, Tyler CT, Ong IM, Stanic AK",
      "journal": "Front Immunol",
      "pmid": "32038619",
      "doi": "10.3389/fimmu.2019.03065",
      "theme": "mfi"
    },
    {
      "year": 2019,
      "title": "Single-cell technologies in reproductive immunology",
      "authors": "Vazquez J, Ong IM, Stanic AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "31206899",
      "doi": "10.1111/aji.13157",
      "theme": "platforms"
    },
    {
      "year": 2018,
      "title": "Decidual-Placental Immune Landscape During Syngeneic Murine Pregnancy",
      "authors": "Li Y, Lopez GE, Vazquez J, Sun Y, Chavarria M, Lindner PN, Fredrickson S, Karst N, Stanic AK",
      "journal": "Front Immunol",
      "pmid": "30283441",
      "doi": "10.3389/fimmu.2018.02087",
      "theme": "mfi"
    },
    {
      "year": 2018,
      "title": "Computational flow cytometry analysis reveals a unique immune signature of the human maternal-fetal interface",
      "authors": "Vazquez J, Chavarria M, Li Y, Lopez GE, Stanic AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "29030900",
      "doi": "10.1111/aji.12774",
      "theme": "mfi"
    },
    {
      "year": 2017,
      "title": "NF-kappaB Protects NKT Cells from Tumor Necrosis Factor Receptor 1-induced Death",
      "authors": "Kumar A, Gordy LE, Bezbradica JS, Stanic AK, Hill TM, Boothby MR, Van Kaer L, Joyce S",
      "journal": "Sci Rep",
      "pmid": "29142275",
      "doi": "10.1038/s41598-017-15461-y",
      "theme": "mfi"
    },
    {
      "year": 2017,
      "title": "Characterization and Functional Analysis of Mouse Semi-invariant Natural T Cells",
      "authors": "Kumar A, Bezbradica JS, Stanic AK, Joyce S",
      "journal": "Curr Protoc Immunol",
      "pmid": "28369682",
      "doi": "10.1002/cpim.22",
      "theme": "platforms"
    },
    {
      "year": 2017,
      "title": "Association between peak estradiol levels and ovarian torsion among symptomatic patients receiving gonadotropin treatment",
      "authors": "Romanski PA, Melamed A, Elias KM, Stanic AK, Anchan RM",
      "journal": "J Assist Reprod Genet",
      "pmid": "28299550",
      "doi": "10.1007/s10815-017-0901-y",
      "theme": "pcos"
    },
    {
      "year": 2016,
      "title": "Comparison of GABAA Receptor alphabetagamma and alphabetadelta Expression Using Flow Cytometry and Electrophysiology",
      "authors": "Botzolakis EJ, Gurba KN, Lagrange AH, Feng HJ, Stanic AK, Hu N, Macdonald RL",
      "journal": "J Biol Chem",
      "pmid": "27493204",
      "doi": "10.1074/jbc.M115.698860",
      "theme": "platforms"
    },
    {
      "year": 2014,
      "title": "GABAA receptor biogenesis is impaired by the gamma2 subunit febrile seizure-associated mutation, GABRG2(R177G)",
      "authors": "Todd E, Gurba KN, Botzolakis EJ, Stanic AK, Macdonald RL",
      "journal": "Neurobiol Dis",
      "pmid": "24874541",
      "doi": "10.1016/j.nbd.2014.05.013",
      "theme": "platforms"
    },
    {
      "year": 2014,
      "title": "The anti-inflammatory impact of omega-3 polyunsaturated Fatty acids during the establishment of endometriosis-like lesions",
      "authors": "Attaman JA, Stanic AK, Kim M, Lynch MP, Rueda BR, Styer AK",
      "journal": "Am J Reprod Immunol",
      "pmid": "24898804",
      "doi": "10.1111/aji.12276",
      "theme": "mfi"
    },
    {
      "year": 2014,
      "title": "Dendritic cells attenuate the early establishment of endometriosis-like lesions in a murine model",
      "authors": "Stanic AK, Kim M, Styer AK, Rueda BR",
      "journal": "Reprod Sci",
      "pmid": "24594835",
      "doi": "10.1177/1933719114525267",
      "theme": "mfi"
    },
    {
      "year": 2014,
      "title": "Longitudinal expression of Toll-like receptors on dendritic cells in uncomplicated pregnancy and postpartum",
      "authors": "Young BC, Stanic AK, Panda B, Rueda BR, Panda A",
      "journal": "Am J Obstet Gynecol",
      "pmid": "24291497",
      "doi": "10.1016/j.ajog.2013.11.037",
      "theme": "mfi"
    },
    {
      "year": 2013,
      "title": "Uterine fibroids and subfertility: an update on the role of myomectomy",
      "authors": "Brady PC, Stanic AK, Styer AK",
      "journal": "Curr Opin Obstet Gynecol",
      "pmid": "23562956",
      "doi": "10.1097/GCO.0b013e3283612188",
      "theme": "pcos"
    },
    {
      "year": 2012,
      "title": "Dendritic cells in the circulation of women with preeclampsia demonstrate a pro-inflammatory bias secondary to dysregulation of TLR receptors",
      "authors": "Panda B, Panda A, Ueda I, Abrahams VM, Norwitz ER, Stanic AK, Young BC, Ecker JL, Altfeld M, Shaw AC, Rueda BR",
      "journal": "J Reprod Immunol",
      "pmid": "22440523",
      "doi": "10.1016/j.jri.2012.01.008",
      "theme": "pe"
    },
    {
      "year": 2011,
      "title": "IL-15 regulates homeostasis and terminal maturation of NKT cells",
      "authors": "Gordy LE, Bezbradica JS, Flyak AI, Spencer CT, Dunkle A, Sun J, Stanic AK, Boothby MR, He YW, Zhao Z, Van Kaer L, Joyce S",
      "journal": "J Immunol",
      "pmid": "22084435",
      "doi": "10.4049/jimmunol.1003965",
      "theme": "mfi"
    },
    {
      "year": 2006,
      "title": "Characterization and functional analysis of mouse invariant natural T (iNKT) cells",
      "authors": "Bezbradica JS, Stanic AK, Joyce S",
      "journal": "Curr Protoc Immunol",
      "pmid": "18432968",
      "doi": "10.1002/0471142735.im1413s73",
      "theme": "platforms"
    },
    {
      "year": 2006,
      "title": "Granulocyte-macrophage colony-stimulating factor regulates effector differentiation of invariant natural killer T cells during thymic ontogeny",
      "authors": "Bezbradica JS, Gordy LE, Stanic AK, Dragovic S, Hill T, Hawiger J, Unutmaz D, Van Kaer L, Joyce S",
      "journal": "Immunity",
      "pmid": "16949316",
      "doi": "10.1016/j.immuni.2006.06.017",
      "theme": "mfi"
    },
    {
      "year": 2006,
      "title": "Immune dysregulation accelerates atherosclerosis and modulates plaque composition in systemic lupus erythematosus",
      "authors": "Stanic AK, Stein CM, Morgan AC, Fazio S, Linton MF, Wakeland EK, Olsen NJ, Major AS",
      "journal": "Proc Natl Acad Sci U S A",
      "pmid": "16636270",
      "doi": "10.1073/pnas.0602311103",
      "theme": "mfi"
    },
    {
      "year": 2005,
      "title": "Distinct roles of dendritic cells and B cells in Va14Ja18 natural T cell activation in vivo",
      "authors": "Bezbradica JS, Stanic AK, Matsuki N, Bour-Jordan H, Bluestone JA, Thomas JW, Unutmaz D, Van Kaer L, Joyce S",
      "journal": "J Immunol",
      "pmid": "15814694",
      "doi": "10.4049/jimmunol.174.8.4696",
      "theme": "mfi"
    },
    {
      "year": 2005,
      "title": "Commitment toward the natural T (iNKT) cell lineage occurs at the CD4+8+ stage of thymic ontogeny",
      "authors": "Bezbradica JS, Hill T, Stanic AK, Van Kaer L, Joyce S",
      "journal": "Proc Natl Acad Sci U S A",
      "pmid": "15792999",
      "doi": "10.1073/pnas.0408449102",
      "theme": "mfi"
    },
    {
      "year": 2004,
      "title": "Quantitative and qualitative differences in proatherogenic NKT cells in apolipoprotein E-deficient mice",
      "authors": "Major AS, Wilson MT, McCaleb JL, Ru Su Y, Stanic AK, Joyce S, Van Kaer L, Fazio S, Linton MF",
      "journal": "Arterioscler Thromb Vasc Biol",
      "pmid": "15472130",
      "doi": "10.1161/01.ATV.0000147112.84168.87",
      "theme": "mfi"
    },
    {
      "year": 2004,
      "title": "Cutting edge: the ontogeny and function of Va14Ja18 natural T lymphocytes require signal processing by protein kinase C theta and NF-kappa B",
      "authors": "Stanic AK, Bezbradica JS, Park JJ, Van Kaer L, Boothby MR, Joyce S",
      "journal": "J Immunol",
      "pmid": "15067039",
      "doi": "10.4049/jimmunol.172.8.4667",
      "theme": "mfi"
    },
    {
      "year": 2004,
      "title": "NF-kappa B controls cell fate specification, survival, and molecular differentiation of immunoregulatory natural T lymphocytes",
      "authors": "Stanic AK, Bezbradica JS, Park JJ, Matsuki N, Mora AL, Van Kaer L, Boothby MR, Joyce S",
      "journal": "J Immunol",
      "pmid": "14764695",
      "doi": "10.4049/jimmunol.172.4.2265",
      "theme": "mfi"
    },
    {
      "year": 2004,
      "title": "Lipid-protein interactions: biosynthetic assembly of CD1 with lipids in the endoplasmic reticulum is evolutionarily conserved",
      "authors": "Park JJ, Kang SJ, De Silva AD, Stanic AK, Casorati G, Hachey DL, Cresswell P, Joyce S",
      "journal": "Proc Natl Acad Sci U S A",
      "pmid": "14722359",
      "doi": "10.1073/pnas.0307847100",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Another view of T cell antigen recognition: cooperative engagement of glycolipid antigens by Va14Ja18 natural T(iNKT) cell receptor [corrected]",
      "authors": "Stanic AK, Shashidharamurthy R, Bezbradica JS, Matsuki N, Yoshimura Y, Miyake S, Choi EY, Schell TD, Van Kaer L, Tevethia SS, Roopenian DC, Yamamura T, Joyce S",
      "journal": "J Immunol",
      "pmid": "14568927",
      "doi": "10.4049/jimmunol.171.9.4539",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "The response of natural killer T cells to glycolipid antigens is characterized by surface receptor down-modulation and expansion",
      "authors": "Wilson MT, Johansson C, Olivares-Villagómez D, Singh AK, Stanic AK, Wang CR, Joyce S, Wick MJ, Van Kaer L",
      "journal": "Proc Natl Acad Sci U S A",
      "pmid": "12960397",
      "doi": "10.1073/pnas.1833166100",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Antiapoptotic function of NF-kappaB in T lymphocytes is influenced by their differentiation status: roles of Fas, c-FLIP, and Bcl-xL",
      "authors": "Mora AL, Corn RA, Stanic AK, Goenka S, Aronica M, Stanley S, Ballard DW, Joyce S, Boothby M",
      "journal": "Cell Death Differ",
      "pmid": "12934078",
      "doi": "10.1038/sj.cdd.4401257",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Immunoregulatory role of CD1d in the hydrocarbon oil-induced model of lupus nephritis",
      "authors": "Yang JQ, Singh AK, Wilson MT, Satoh M, Stanic AK, Park JJ, Hong S, Gadola SD, Mizutani A, Kakumanu SR, Reeves WH, Cerundolo V, Joyce S, Van Kaer L, Singh RR",
      "journal": "J Immunol",
      "pmid": "12902521",
      "doi": "10.4049/jimmunol.171.4.2142",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Identification and simian immunodeficiency virus infection of CD1d-restricted macaque natural killer T cells",
      "authors": "Motsinger A, Azimzadeh A, Stanic AK, Johnson RP, Van Kaer L, Joyce S, Unutmaz D",
      "journal": "J Virol",
      "pmid": "12829854",
      "doi": "10.1128/jvi.77.14.8153-8158.2003",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Genetic dissection of V alpha 14J alpha 18 natural T cell number and function in autoimmune-prone mice",
      "authors": "Matsuki N, Stanic AK, Embers ME, Van Kaer L, Morel L, Joyce S",
      "journal": "J Immunol",
      "pmid": "12759418",
      "doi": "10.4049/jimmunol.170.11.5429",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Innate self recognition by an invariant, rearranged T-cell receptor and its immune consequences",
      "authors": "Stanic AK, Park JJ, Joyce S",
      "journal": "Immunology",
      "pmid": "12757612",
      "doi": "10.1046/j.1365-2567.2003.01657.x",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "The H4b minor histocompatibility antigen is caused by a combination of genetically determined and posttranslational modifications",
      "authors": "Yadav R, Yoshimura Y, Boesteanu A, Christianson GJ, Ajayi WU, Shashidharamurthy R, Stanic AK, Roopenian DC, Joyce S",
      "journal": "J Immunol",
      "pmid": "12734360",
      "doi": "10.4049/jimmunol.170.10.5133",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "CD1d-expressing dendritic cells but not thymic epithelial cells can mediate negative selection of NKT cells",
      "authors": "Chun T, Page MJ, Gapin L, Matsuda JL, Xu H, Nguyen H, Kang HS, Stanic AK, Joyce S, Koltun WA, Chorney MJ, Kronenberg M, Wang CR",
      "journal": "J Exp Med",
      "pmid": "12682110",
      "doi": "10.1084/jem.20021366",
      "theme": "mfi"
    },
    {
      "year": 2003,
      "title": "Defective presentation of the CD1d1-restricted natural Va14Ja18 NKT lymphocyte antigen caused by beta-D-glucosylceramide synthase deficiency",
      "authors": "Stanic AK, De Silva AD, Park JJ, Sriram V, Ichikawa S, Hirabyashi Y, Hayakawa K, Van Kaer L, Brutkiewicz RR, Joyce S",
      "journal": "Proc Natl Acad Sci U S A",
      "pmid": "12576547",
      "doi": "10.1073/pnas.0430327100",
      "theme": "mfi"
    },
    {
      "year": 2002,
      "title": "CD1d-restricted human natural killer T cells are highly susceptible to human immunodeficiency virus 1 infection",
      "authors": "Motsinger A, Haas DW, Stanic AK, Van Kaer L, Joyce S, Unutmaz D",
      "journal": "J Exp Med",
      "pmid": "11927631",
      "doi": "10.1084/jem.20011712",
      "theme": "mfi"
    },
    {
      "year": 2002,
      "title": "Lipid protein interactions: the assembly of CD1d1 with cellular phospholipids occurs in the endoplasmic reticulum",
      "authors": "De Silva AD, Park JJ, Matsuki N, Stanic AK, Brutkiewicz RR, Medof ME, Joyce S",
      "journal": "J Immunol",
      "pmid": "11777966",
      "doi": "10.4049/jimmunol.168.2.723",
      "theme": "mfi"
    },
    {
      "year": 2001,
      "title": "Natural killer T cell activation protects mice against experimental autoimmune encephalomyelitis",
      "authors": "Singh AK, Wilson MT, Hong S, Olivares-Villagómez D, Du C, Stanic AK, Joyce S, Sriram S, Koezuka Y, Van Kaer L",
      "journal": "J Exp Med",
      "pmid": "11748281",
      "doi": "10.1084/jem.194.12.1801",
      "theme": "mfi"
    }
  ],
  "collaborators": [
    {
      "name": "Dr. Rashmi Sood",
      "affiliation": "Medical College of Wisconsin",
      "area": "Shared NIH R01 (HL163623, NHLBI): coagulation–inflammation crosstalk in placental abruption. In mice lacking the anticoagulant receptor EPCR, decidual blood clots progress to abruption through thrombin signaling and an acute leukocyte response, changes also detected in human placentas. Our lab contributes the immune and tissue analysis: spatial transcriptomics and digital histopathology across the decidua and placenta, and immune-cell profiling of the decidua.",
      "theme": "immunology"
    },
    {
      "name": "Dr. Jenna Schmidt",
      "affiliation": "WNPRC / OB-GYN, UW-Madison",
      "area": "Macaque biology, NHP models",
      "theme": "immunology"
    },
    {
      "name": "Dr. Ian Bird",
      "affiliation": "OB-GYN, UW-Madison",
      "area": "Endothelial biology, Ca2+ signaling",
      "theme": "clinical"
    },
    {
      "name": "Dr. Laura Cooney",
      "affiliation": "REI, UW-Madison",
      "area": "Clinical PCOS",
      "theme": "clinical"
    },
    {
      "name": "Dr. Maria Virumbrales-Munoz",
      "affiliation": "OB-GYN, UW-Madison",
      "area": "Microphysiological systems",
      "theme": "engineering"
    },
    {
      "name": "Dr. Samantha Schon",
      "affiliation": "U Michigan",
      "area": "PCOS / obesity, proteomics",
      "theme": "clinical"
    },
    {
      "name": "Dr. Oliver Wieben",
      "affiliation": "Medical Physics, UW-Madison",
      "area": "MRI methodology",
      "theme": "engineering"
    },
    {
      "name": "Dr. Kara Hoppe",
      "affiliation": "MFM, OB-GYN, UW-Madison",
      "area": "Hypertensive disorders of pregnancy, clinical trials",
      "theme": "clinical"
    },
    {
      "name": "Dr. João Dorea",
      "affiliation": "Animal and Dairy Sciences, CALS, UW-Madison",
      "area": "",
      "theme": "computational"
    }
  ],
  "societiesLabel": "Professional Societies",
  "societiesDescription": "Communities where our lab presents research, shapes the field, and advocates for reproductive immunology.",
  "societies": [
    {
      "abbrev": "SRI",
      "name": "Society for Reproductive Investigation",
      "url": "https://www.sri-online.org/"
    },
    {
      "abbrev": "ASRI",
      "name": "American Society for Reproductive Immunology",
      "url": "https://www.theasri.org/"
    },
    {
      "abbrev": "ASRM",
      "name": "American Society for Reproductive Medicine",
      "url": "https://www.asrm.org/"
    },
    {
      "abbrev": "SMFM",
      "name": "Society for Maternal-Fetal Medicine",
      "url": "https://www.smfm.org/"
    },
    {
      "abbrev": "IFPA",
      "name": "International Federation of Placenta Associations",
      "url": "https://ifpaofficial.com/"
    },
    {
      "abbrev": "AAI",
      "name": "American Association of Immunologists",
      "url": "https://www.aai.org/"
    }
  ],
  "labNews": [
    {
      "date": "2026-09",
      "title": "Collaborative MRI study with the Wieben lab published in Placenta",
      "description": "A collaborative study led by Ruo-Yu Liu with Logan Keding, Jessica Vazquez, Aleks Stanic, Oliver Wieben, and colleagues used ferumoxytol-enhanced MRI to track blood perfusion in individual placental cotyledons across pregnancy in a rhesus macaque model of thrombotic injury. The team matched perfusion measurements to tissue pathology in 153 cotyledons and found that changes in perfusion correlated with villous agglutination, supporting a way to study how the placenta adapts to local injury.",
      "tags": [
        "publication"
      ]
    },
    {
      "date": "2026-08",
      "title": "Keding and Stanic Lab publish study in Placenta",
      "description": "Logan Keding is lead author on a Placenta study with lab co-authors Jessica Vazquez and Aleks Stanic, in collaboration with the Oliver Wieben and Thaddeus Golos labs. The team paired MRI measurements of placental blood flow across pregnancy with digital histopathology of 80 cotyledons from rhesus macaques. Local perfusion was associated with tissue changes, including mineralization, suggesting that placental lesions reflect a continuum of maturation and adaptation.",
      "tags": [
        "publication"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/keding-and-stanic-lab-publish-study-in-placenta"
    },
    {
      "date": "2026-05",
      "title": "Wegrzynowicz publishes an Editor's Choice article in Biology of Reproduction",
      "description": "Dr. Andrea Wegrzynowicz is lead author on a single-cell analysis of follicular fluid showing that, despite ovulation induction, the ovarian follicular environment in polycystic ovary syndrome remains immunologically dysregulated, with impaired ovulatory immune signaling and a persistent low-grade inflammatory state. The paper was featured as a Biology of Reproduction Editor's Choice article. Co-authors include Soma Banerjee, Emily Grimes, Riley Huddleston, Fernanda Leyva Jaimes, Laura Cooney, and Aleks Stanic.",
      "tags": [
        "publication",
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/wegrzynowicz-publishes-in-biology-of-reproduction"
    },
    {
      "date": "2026-04",
      "title": "Lab undergraduates present at the 2026 UW–Madison Undergraduate Symposium",
      "description": "Undergraduate researchers mentored in the lab presented posters at the UW–Madison Undergraduate Symposium on April 17, 2026: Xiang Yi Chen and Roghyah Hasan (mentored by Mona Mohamed) on the regulation of natural killer cell trafficking and adaptation during pregnancy, and Arya Choudhury and Eiman Mir (mentored by Dr. Logan Keding) on the effects of transient ischemic injury in rhesus macaque pregnancies.",
      "tags": [
        "presentation",
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/department-of-ob-gyn-mentees-share-research-at-2026-uw-madison-undergraduate-symposium"
    },
    {
      "date": "2026-03",
      "title": "Mohamed and Stanic Lab team publish in the American Journal of Reproductive Immunology",
      "description": "Mona Mohamed, MD, MSc, PhD candidate in the lab, is first author on a study using a genetic fate-mapping mouse model to follow T-bet-expressing decidual natural killer cells across pregnancy. The cells progressively silence T-bet in a tissue- and gestational-age-specific pattern, shut down cytotoxic programs, and acquire tissue-resident, regulatory features by late gestation while keeping their core identity. Co-authors include Yan Li, Andrea Wegrzynowicz, Payton Lindner, Jessica Vazquez, Gladys Lopez, and Aleks Stanic.",
      "tags": [
        "publication",
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/mohamed-and-stanic-lab-team-publish-study-in-american-journal-of-reproductive-immunology"
    },
    {
      "date": "2026-03",
      "title": "Stanic Lab at the SRI 2026 Annual Scientific Meeting",
      "description": "At the Society for Reproductive Investigation 73rd Annual Scientific Meeting in San Juan, Puerto Rico (March 24–28, 2026), Dr. Andrea Wegrzynowicz gave an oral presentation on the transcriptional landscape of the macaque maternal-fetal interface, a collaboration with Dr. Jenna Schmidt's group, and received the SRI President's Presenter Award. Mona Mohamed presented a poster on gestational stage-specific regulation of NK cell trafficking and proliferation, and Dr. Stanic-Kostic moderated the Lunch and Learn symposium “Advancing Reproductive Health Through AI.”",
      "tags": [
        "conference",
        "award",
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/division-of-reproductive-sciences-brings-research-to-sri-2026-annual-meeting"
    },
    {
      "date": "2026-01",
      "title": "Dr. Stanic appointed Vice Chair for Research",
      "description": "Effective January 2026, Dr. Stanic-Kostic begins new role as Vice Chair for Basic and Translational Research and Director of the Division of Reproductive Sciences.",
      "tags": [
        "leadership",
        "milestone"
      ]
    },
    {
      "date": "2025-10",
      "title": "Trainees in the Stanic Lab present at Upper Midwest Summit for Reproductive Science",
      "description": "Trainees in the Stanic Lab brought their research to the Upper Midwest Summit for Reproductive Science last month! The summit was held at Prentice Women's Hospital in Chicago October 13-14, 2025. The summit brings together trainees, junior and senior faculty, and other research staff and scientists",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/trainees-in-the-stanic-lab-present-at-upper-midwest-summit-for-reproductive-science"
    },
    {
      "date": "2025-10",
      "title": "Logan Keding wins ASRI 2025 Poster Award",
      "description": "Dr. Keding recognized for his work on quantitative placental injury assessment using integrated MRI and digital pathology approaches.",
      "tags": [
        "award",
        "conference"
      ]
    },
    {
      "date": "2025-10",
      "title": "Logan Keding receives IFPA 2025 Oral Presentation Award",
      "description": "Dr. Keding presents at the International Federation of Placenta Associations meeting on placental injury quantification methods.",
      "tags": [
        "award",
        "conference"
      ]
    },
    {
      "date": "2025-10",
      "title": "Stanic, Cooney research groups publish in Reproduction",
      "description": "The Stanic-Cooney research teams recently published a new article in Reproduction, led by co-first authors Andrea Wegrzynowicz, PhD (postdoctoral fellow with Drs. Stanic & Cooney) and Christina Dudley, MD (UW Ob-Gyn resident, who recently matched for Reproductive Endocrinology and Infertility (R",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-cooney-research-groups-publish-in-reproduction"
    },
    {
      "date": "2025-08",
      "title": "Logan Keding graduates from the Endocrinology and Reproductive Physiology program",
      "description": "Congratulations to Dr. Logan Keding, who completed his PhD in 2025 in the UW–Madison Endocrinology and Reproductive Physiology program with a thesis on placental insufficiency in the macaque model, mentored by Dr. Stanic-Kostic. He continues in the lab as a postdoctoral fellow, linking placental pathology, perfusion, and gene expression through overlapping spatial transcriptomic and digital histopathology analyses in humans and rhesus macaques.",
      "tags": [
        "milestone",
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/graduation-spotlight-logan-keding-graduates-from-erp-program"
    },
    {
      "date": "2025-08",
      "title": "Keding publishes study in Placenta, defends thesis on August 15",
      "description": "Logan Keding, MS, PhD candidate in the Endocrinology and Reproductive Physiology Program mentored by Aleks Stanic, MD, PhD, co-authored a new publication published in Placenta. Co-authors include Jessica Vazquez, PhD, Ruo-Yu Liu, Emily Bove, Jessica Dorobek, Heather Simmons, DVM, DACVP, Kathleen Ant",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/keding-publishes-study-in-placenta-defends-thesis-on-august-15"
    },
    {
      "date": "2025-08",
      "title": "Stanic Lab publishes in Frontiers in Immunology",
      "description": "Aleksander Stanic, MD, PhD, associate professor in the Divisions of Reproductive Endocrinology and Infertility and Reproductive Sciences, recently co-authored a publication published in Frontiers in Immunology. Soma Banerjee, PhD, currently a postdoctoral scholar in the iPEND program, was first auth",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-lab-publishes-in-frontiers-in-immunology"
    },
    {
      "date": "2025-05",
      "title": "Presentations at Department Research Day 2025",
      "description": "On May 15, 2025, the UW Department of Obstetrics and Gynecology hosted Department Research Day, an annual presentation of graduating fellows’ thesis projects, research from members of the Department of Ob-Gyn, and posters showcasing a variety of ob-gyn and reproductive health research.Margareta Pisa",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/2025-research-day"
    },
    {
      "date": "2025-05",
      "title": "Stanic Lab at the 2025 ASRI Conference",
      "description": "The American Society for Reproductive Immunology held the ASRI 2025 Annual Meeting in St. Paul, Minnesota May 18-21, 2025. Faculty and researchers from the Division of Reproductive Sciences helped shape the conference agenda and shared their research at the event, and even received conference awards",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-lab-at-the-2025-asri-conference"
    },
    {
      "date": "2025-05",
      "title": "Wegrzynowicz receives oral presentation award at Madison Scholars Symposium",
      "description": "Congratulations to Andrea Wegrzynowicz, PhD, postdoctoral trainee in the Stanic Lab in the Division of Reproductive Sciences, who received the oral presentation award at the Madison Scholars Symposium in early May 2025! The Madison Scholars Symposium was hosted by the T32 Biology of Aging and Age-Re",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/wegrzynowicz-receives-oral-presentation-award-at-madison-scholars-symposium"
    },
    {
      "date": "2025-03",
      "title": "Division of Reproductive Sciences brings research to 2025 SRI Annual Scientific Meeting",
      "description": "The Society for Reproductive Investigation hosted the 2025 Annual Scientific Meeting in Charlotte, North Carolina March 25-29, 2025. Researchers from the UW Department of Ob-Gyn Division of Reproductive Sciences led sessions, gave presentations, and brought posters to the conference. Jessica Vazquez",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/division-of-reproductive-sciences-brings-research-to-2025-sri-annual-scientific-meeting"
    },
    {
      "date": "2025-03",
      "title": "Lab presents at SRI and ASRI annual meetings",
      "description": "Multiple lab members present oral and poster abstracts at the Society for Reproductive Investigation and American Society for Reproductive Immunology meetings.",
      "tags": [
        "conference",
        "presentation"
      ]
    },
    {
      "date": "2024-11",
      "title": "Postdoc Wegrzynowicz receives SMPH Collaborate travel award",
      "description": "Congratulations to Andrea Wegrzynowicz, PhD, postdoctoral trainee in the Stanic Lab, who received a travel award at the 2024 SMPH Collaborate event! SMPH Collaborate fosters connections among investigators, researchers, and learners through the sharing of research discoveries and building of communi",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/postdoc-wegrzynowicz-receives-smph-collaborate-travel-award"
    },
    {
      "date": "2024-08",
      "title": "Jessica Vazquez awarded NIH K01",
      "description": "Dr. Vazquez receives K01 award from NIH to support her research program on maternal immune programming using the rhesus macaque model.",
      "tags": [
        "grant",
        "milestone"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/vazquez-earns-k01-grant-from-nih"
    },
    {
      "date": "2024-05",
      "title": "Stanic presents at ASRI Conference",
      "description": "Aleksandar Stanic-Kostic, MD, PhD, associate professor in the Divisions of Reproductive Endocrinology and Infertility and Reproductive Sciences, was invited to give a lecture at the 2024 American Society for Reproductive Immunology (ASRI) Conference. The meeting was held from May 18-22, 2024 in Hous",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-presents-at-asri-conference"
    },
    {
      "date": "2024-03",
      "title": "Presentations and awards at the 2024 SRI Annual Meeting",
      "description": "Congratulations to members of the Department of Ob-Gyn who brought presentations and received awards at the 2024 Society for Reproductive Investigation (SRI) Annual Scientific Meeting! The meeting was held in Vancouver, Canada, March 12-16, 2024.Jessica Vazquez, PhD, postdoctoral research scientist",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/presentations-and-awards-at-the-2024-sri-annual-meeting"
    },
    {
      "date": "2024-03",
      "title": "Stanic, Golos co-author articles in Frontiers in Immunology and Journal of Magnetic Resonance Imaging",
      "description": "Aleks Stanic, MD, PhD, associate professor in the divisions of Reproductive Endocrinology and Infertility and Reproductive Sciences, as well as Thaddeus Golos, PhD, professor in Comparative Bioscience and Ob-Gyn, co-authored recent articles in two journals.In “Decidual leukocytes respond to African",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-golos-co-author-articles-in-frontiers-in-immunology-and-journal-of-magnetic-resonance-imaging"
    },
    {
      "date": "2024-01",
      "title": "Stanic Lab publishes study in Frontiers in Immunology",
      "description": "Aleksandar Stanic-Kostic, MD, PhD, associate professor in the Divisions of Reproductive Sciences and Reproductive Endocrinology and Infertility, co-authored a new article published in Frontiers in Immunology. Postdoctoral researcher Jessica Vazquez, PhD, is lead author on the article, and co-authors",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-lab-publishes-study-in-frontiers-in-immunology"
    },
    {
      "date": "2023-09",
      "title": "Cooney, Stanic co-author publication in Women",
      "description": "Associate Professor Laura Cooney, MD, and Associate Professor Aleks Stanic-Kostic, MD, PhD, both of the UW Ob-Gyn Division of Reproductive Endocrinology and Infertility, co-authored a recent study in the journal Women. In “Rapid Ovarian Reserve Decline in a Woman with Pericentric Inv(9) Variant”, Co",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/cooney-stanic-co-author-publication-in-women"
    },
    {
      "date": "2023-07",
      "title": "Stanic, Ong Labs publish in the Journal of Immunology",
      "description": "A new study in collaboration between the Stanic and Ong research groups in the UW Department of Ob-Gyn will be published in the July 2023 issue of the Journal of Immunology!“Proteogenomic and V(D)J Analysis of Human Decidual T Cells Highlights Unique Transcriptional Programming and Clonal Distributi",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-ong-labs-publish-in-the-journal-of-immunology"
    },
    {
      "date": "2023-06",
      "title": "Golos, Stanic receive NIH R21 grant",
      "description": "Congratulations to Ted Golos, PhD, professor in the School of Veterinary Sciences and the UW Ob-Gyn Division of Reproductive Sciences, and Aleks Stanic, MD, PhD, associate professor in the Divisions of Reproductive Sciences and Reproductive Endocrinology and Infertility! They received a new NIH R21",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/golos-stanic-receive-nih-r21-grant"
    },
    {
      "date": "2023-05",
      "title": "Banerjee, Stanic, Cooney published in Immunohorizons",
      "description": "Congratulations to Endocrinology and Reproductive Physiology graduate student Soma Banerjee, MD, who is lead author on a new article in the journal Immunohorizons! Aleks Stanic-Kostic, MD, PhD, associate professor in the Divisions of Reproductive Endocrinology and Infertility and Reproductive Scienc",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/banerjee-stanic-cooney-published-in-immunohorizons"
    },
    {
      "date": "2023-03",
      "title": "UW Ob-Gyn presentations at 2023 Society for Reproductive Investigation Conference",
      "description": "In March 2023, the Society for Reproductive Investigation hosted their 70th Annual Scientific Meeting in Brisbane, Australia. Members of the UW Department of Ob-Gyn brought fantastic representation to the meeting: Irene Ong, PhD, assistant professor in the Division of Reproductive Sciences, was invi",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/uw-ob-gyn-presentations-at-2023-society-for-reproductive-investigation-conference"
    },
    {
      "date": "2022-07",
      "title": "Stanic promoted to Associate Professor with tenure",
      "description": "We are thrilled to announce that Aleks Stanic-Kostic, MD, PhD, of the UW Ob-Gyn Divisions of Reproductive Endocrinology and Infertility and Reproductive Sciences has been promoted to Associate Professor (tenure track). The promotion will be effective July 1, 2022.Since joining the UW Department of O",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-promoted-to-associate-professor-with-tenure"
    },
    {
      "date": "2022",
      "title": "Stanic, Golos earn pilot grant from Wisconsin National Primate Research Center",
      "description": "Congratulations to Aleks Stanic, MD, PhD, associate professor in the UW Ob-Gyn Divisions of Reproductive Sciences and Reproductive Endocrinology and Infertility, and Ted Golos, PhD, professor and Chair of the Department of Comparative Biosciences in the UW School of Veterinary Medicine! They are co-",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-golos-earn-pilot-grant-from-wisconsin-national-primate-research-center"
    },
    {
      "date": "2021-10",
      "title": "Stanic Lab published in American Journal of Reproductive Immunology",
      "description": "A new article out of collaborative research between Aleks Stanic-Kostic, MD, PhD and Irene Ong, PhD was published in the American Journal of Reproductive Immunology!“Multiomic analysis reveals decidual-specific transcriptional programing of MAIT cells” examines the possible role of Mucosal-Associate",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-lab-published-in-american-journal-of-reproductive-immunology"
    },
    {
      "date": "2021-07",
      "title": "Stanic presents at NICHD workshop on early pregnancy loss",
      "description": "Aleks Stanic, MD, PhD, of the UW Ob-Gyn Divisions of Reproductive Endocrinology and Infertility and Reproductive Sciences, was recently invited to speak as part of a group of experts at the NIH National Institute on Child Health and Human Development’s workshop “Idiopathic/Non-aneuploid Early Pregna",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-presents-at-nichd-workshop-on-early-pregnancy-loss"
    },
    {
      "date": "2021-05",
      "title": "Stanic earns best poster award at ASRI annual meeting",
      "description": "Our congratulations to Aleks Stanic-Kostic, MD, PhD, of the UW Ob-Gyn Divisions of Reproductive Endocrinology and Infertility and Reproductive Sciences! He attended the American Society for Reproductive Immunology virtual meeting in May, where he won the Best Poster award.\n\nStanic received the award",
      "tags": [
        "department-news"
      ],
      "sourceUrl": "https://www.obgyn.wisc.edu/ob-gyn-department-news/stanic-earns-best-poster-award-at-asri-annual-meeting"
    }
  ],
  "gallery": [
    {
      "src": "images/gallery/vazquez-stanic-poster-session.jpg",
      "caption": "Dr. Vazquez and Dr. Stanic at a poster session",
      "tags": [
        "conference"
      ]
    }
  ],
  "alumni": [
    {
      "name": "Dr. Soma Banerjee",
      "credentials": "MBBS, PhD",
      "formerRole": "PhD Student",
      "period": "2021-2024",
      "focus": "PCOS immune profiling; CITE-seq analysis",
      "currentPosition": "Postdoctoral Fellow, Dr. Manish Patankar's Laboratory, UW-Madison",
      "photo": "images/team/banerjee.jpg",
      "initials": "SB",
      "bio": "Soma is a physician-scientist who earned her MBBS from Calcutta Medical College and completed OB-GYN residency in India before pursuing research training at UW-Madison. After an MS with Dr. Manish Patankar studying glucose transport in immune cells, she returned for her PhD in the Stanic Lab, where she founded the PCOS immune profiling program. Using high-dimensional flow cytometry and CITE-seq, her doctoral work produced the first comprehensive immune characterization of paired blood and follicular fluid in PCOS patients, demonstrating that ovarian immune dysregulation is distinct from peripheral blood signatures. She defended her PhD in July 2024 and is now an iPEnd T32 postdoctoral fellow in Dr. Patankar's laboratory at UW-Madison.",
      "awards": [
        "iPEnd T32 Postdoctoral Fellowship (2024)"
      ]
    },
    {
      "name": "Dr. Yan Li",
      "credentials": "PhD",
      "formerRole": "Research Associate",
      "period": "2017-2021",
      "focus": "Murine pregnancy models; RORγt and ILC biology at the maternal-fetal interface",
      "currentPosition": "Pathology Resident, LSU Health Shreveport",
      "photo": "images/team/yanli.jpg",
      "initials": "YL",
      "bio": "Yan earned his MD from Shandong Medical University in China and PhD at UW-Madison before joining the Stanic Lab as a Research Associate, where he founded the murine pregnancy model program. His first-author studies established the decidual-placental immune landscape during syngeneic pregnancy and characterized RORγt-expressing innate lymphoid cell dynamics at the maternal-fetal interface, demonstrating their dispensability for reproductive efficiency. His foundational mouse work directly enabled the T-bet fate mapping studies that continue to define the lab's NK cell biology program. An AAI Career Development Award recipient, he is now a pathology resident at LSU Health Shreveport.",
      "awards": [
        "AAI Career Development Award (2017)",
        "Roland K. Meyer Graduate Trainee Award, UW–Madison (2015)"
      ]
    },
    {
      "name": "Sophia Beaulieu",
      "credentials": "BS",
      "formerRole": "Undergraduate Researcher",
      "period": "2023–2025",
      "focus": "Postpartum serum biomarkers in hypertensive disorders of pregnancy",
      "currentPosition": "",
      "initials": "SBe",
      "bio": "Sophia joined the lab in January 2023 as an undergraduate researcher and worked with research specialist Fernanda Leyva Jaimes on the lab's clinical biomarker program, contributing to a study of longitudinal serum biomarkers through ten days postpartum in patients with and without hypertensive disorders of pregnancy that was presented at the 2025 SRI Annual Scientific Meeting. She earned her BS in Biochemistry with a Certificate in Gender and Women's Studies from UW–Madison in May 2025, having been drawn to the lab by an interest in women's health and in the immune cell networks of the maternal-fetal interface."
    }
  ],
  "lectures": {
    "intro": "Lectures, seminars and invited talks from the lab, newest first. Each entry opens the presentation itself or its companion pages with resources and citations.",
    "items": [
      {
        "id": "2026-12-08-obgyn955",
        "date": "2026-12-08",
        "event": "OBS&GYN 955: Scientist and Society",
        "venue": "Department of Obstetrics and Gynecology, UW–Madison",
        "title": "Something Agentic this way comes: Technology and Responsible use in Science",
        "presenters": "Aleks Stanic, MD, PhD, and Ian Bird, PhD",
        "summary": "The artificial intelligence part of a session in the course OBS&GYN 955, Scientist and Society. It explains what distinguishes an algorithm from an agent, how a large language model produces text, how an agent is built around such a model, how Dr. Stanic's own use of AI agents grew over one year, and what agents promise and endanger in science.",
        "parts": [
          "Algorithms and language models",
          "From language model to agent",
          "One scientist's year with agents, measured",
          "Promise, peril and the rules"
        ],
        "image": "images/lectures/2026-12-08-obgyn955.jpg",
        "hosted": true,
        "links": [
          {
            "label": "Open the presentation",
            "href": "lectures/2026-12-08-obgyn955/index.html"
          }
        ],
        "note": "This presentation is password protected. Once opened it runs in the browser: use the arrow keys, the space bar or a tap to advance, and ? for the list of keys."
      },
      {
        "id": "2026-11-17-bright-minds",
        "date": "2026-11-17",
        "event": "WNPRC Bright Minds Seminar",
        "venue": "Wisconsin National Primate Research Center",
        "title": "The Promise, Perils, and Responsible Use of LLMs and AI Agents in Science",
        "presenters": "Aleks Stanic, MD, PhD",
        "summary": "Companion pages for the seminar: all 46 slides as a web page with three animations, five rules for using these tools, the Red Line for research data, current models and coding agents, every source behind the slides, and a worked example of an agent run.",
        "parts": [],
        "image": "images/lectures/2026-11-17-bright-minds.jpg",
        "hosted": false,
        "links": [
          {
            "label": "Follow the slides",
            "href": "https://alexs42.github.io/BrightMinds-Resources/presentation.html"
          },
          {
            "label": "Resources",
            "href": "https://alexs42.github.io/BrightMinds-Resources/read.html"
          },
          {
            "label": "Citations",
            "href": "https://alexs42.github.io/BrightMinds-Resources/citations.html"
          },
          {
            "label": "Worked example",
            "href": "https://alexs42.github.io/MRSi-Resources/explainer.html"
          },
          {
            "label": "Companion site",
            "href": "https://alexs42.github.io/BrightMinds-Resources/"
          }
        ],
        "note": "The worked example is unreviewed agent output, shown as a demonstration of method. It is not medical advice."
      },
      {
        "id": "2026-07-28-mrsi",
        "date": "2026-07-28",
        "event": "MRSi 2026, invited talk",
        "venue": "Drake Hotel, Chicago",
        "title": "Removing the Thorn From the Rose: How Best to Use LLMs",
        "presenters": "Aleksandar Stanic-Kostic, MD, PhD",
        "summary": "Companion pages for the invited talk: the whole talk as a web page, four rules for using large language models, the red line on patient data, the tools met in clinic, where to learn more, an agent demonstration comparing fresh and frozen embryo transfer, and every study behind the talk.",
        "parts": [],
        "image": "images/lectures/2026-07-28-mrsi.jpg",
        "hosted": false,
        "links": [
          {
            "label": "Follow the presentation",
            "href": "https://alexs42.github.io/MRSi-Resources/presentation.html"
          },
          {
            "label": "Resources",
            "href": "https://alexs42.github.io/MRSi-Resources/read.html"
          },
          {
            "label": "Agent demonstration",
            "href": "https://alexs42.github.io/MRSi-Resources/explainer.html"
          },
          {
            "label": "Citations",
            "href": "https://alexs42.github.io/MRSi-Resources/citations.html"
          },
          {
            "label": "Companion site",
            "href": "https://alexs42.github.io/MRSi-Resources/"
          }
        ],
        "note": "The agent demonstration is unreviewed agent output, shown as a demonstration of method. It is not a clinical document and not medical advice."
      }
    ]
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LAB_DATA;
}
