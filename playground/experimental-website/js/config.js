/*
 * Experimental Stanic Lab Website: page configuration.
 *
 * People, research themes, collaborators and grants are read from ../../js/data.js
 * (LAB_DATA) when the page loads. This file holds only what data.js does not:
 * the wording of each step, the display colours, and the list of research themes
 * each person works on. That list was compiled from the "focus" and "bio" text of
 * each person and from the theme descriptions in data.js, and was reviewed by the
 * principal investigator on November 30, 2026. A name that no longer
 * exists in data.js is ignored; a person missing from the list is drawn without
 * threads.
 */
(function (root) {
  'use strict';

  var config = {
    title: 'Experimental Stanic Lab Website',

    /* Order of the themes around the ring. Every neighbouring pair is a
       connection listed in LAB_DATA.themeConnections. */
    ring: ['mfi', 'pe', 'tissue', 'platforms', 'pcos'],

    /* Bright display colour for each theme on the dark stage. The colours in
       data.js are tuned for light pages and are too dark to glow. */
    glow: {
      mfi: '#5BE49B',
      pcos: '#FFB547',
      pe: '#FF6B6B',
      tissue: '#4CC9F0',
      platforms: '#B69CFF'
    },

    colors: {
      ink: '#0A0714',
      surface: '#15102A',
      text: '#F3EEE6',
      dim: '#A79FB8',
      person: '#F3EEE6',
      collaborator: '#E7D9FF',
      maternal: '#FF8FA3',
      fetal: '#7CC6FF'
    },

    /* Themes each current member works on. Keys are names exactly as written in
       data.js. An empty list means the public text names no specific theme. */
    memberThemes: {
      'Dr. Aleksandar Stanic Kostic': ['mfi', 'pcos', 'pe', 'tissue', 'platforms'],
      'Dr. Jessica Vazquez': ['mfi', 'tissue', 'platforms'],
      'Dr. Andrea Wegrzynowicz': ['pcos', 'tissue'],
      'Dr. Logan Keding': ['tissue', 'platforms'],
      'Mona Mohamed': ['mfi'],
      'Marco Cordero': ['tissue', 'platforms'],
      'Fernanda Leyva Jaimes': ['mfi', 'pcos'],
      'Riley Huddleston': ['pcos'],
      'Emily Grimes': ['pcos'],
      'Eavan Finnerty': ['pcos', 'pe'],
      'Roghyah Hasan': [],
      'Xiang Yi Chen': [],
      'Arya Choudhury': ['tissue', 'platforms'],
      'Sophia Schoenfeld': ['pcos'],
      'Eiman Mir': ['tissue', 'platforms'],
      'Elizabeth Tressler': ['pe'],
      'Mercy Kim': ['pcos']
    },

    /* Themes each former member worked on. */
    alumniThemes: {
      'Dr. Soma Banerjee': ['pcos'],
      'Dr. Yan Li': ['mfi'],
      'Sophia Beaulieu': ['pe']
    },

    /* Collaborator links are found automatically: a collaborator is joined to a
       theme when the theme text in data.js names them, and to a person when
       that person's biography names them. The three lists below adjust that
       rule where the text of data.js says more, or less, than the rule finds. */

    /* Added: the biographies of two students and the "Rhesus Macaque" model
       entry describe the PCOS macaque programme as a collaboration with
       Dr. Schmidt, although the PCOS theme text does not name her. */
    extraCollaboratorThemes: {
      'Dr. Jenna Schmidt': ['pcos']
    },

    /* Removed: the tissue theme text names Dr. Virumbrales-Munoz as a mentor of
       one student, which is drawn as a link to that student instead. */
    excludeCollaboratorThemes: {
      'Dr. Maria Virumbrales-Munoz': ['tissue']
    },

    /* Added: the tissue theme text says Dr. Keding studies placental injury
       with Dr. Sood, although his biography does not name her. */
    extraCollaboratorPeople: {
      'Dr. Rashmi Sood': ['Dr. Logan Keding']
    },

    /* Added "works with" pairs stated in a theme text rather than a biography:
       Dr. Keding and Marco Cordero develop the digital pathology pipelines
       together (Translational Platforms). */
    extraPeerLinks: [
      ['Dr. Logan Keding', 'Marco Cordero']
    ],

    /* Core members are drawn larger than undergraduate and medical students,
       former members and collaborators (direction of the principal investigator,
       November 28, 2026). "coreTiers" names the groups of data.js that count as
       core; "coreScale" gives how many times larger their circles are in the
       people grid, on the map, and in the author row of a discovery step. */
    coreTiers: ['pi', 'senior', 'graduate', 'specialist'],
    coreScale: { grid: 1.6, map: 1.45, discovery: 2 },

    /* Papers from this year onward are counted as "recent" on the timeline step. */
    recentSince: 2019,

    /* Seconds each kind of step is held during playback, and the length of the
       move between two steps. */
    timing: { question: 8, people: 8, themes: 8, collaborators: 8, papers: 9, focus: 7, discovery: 12, explore: 0, transition: 1.5 },

    /* Wording of each step. Text in {braces} is replaced with a number counted
       from the data: {people} current members drawn, {multi} members with more
       than one theme, {alumni} former members drawn, {collaborators}
       collaborators with at least one documented link, {papers} publications
       listed in data.js, {firstYear} the earliest publication year,
       {recentPapers} publications from {recentYear} onward.

       A step of kind "focus" introduces one theme. A step of kind "discovery"
       presents one finding: its wording was written from the abstract of the
       paper(s) named in "pmids", and "people" and "collaborators" list the
       authors who are drawn on the map (names exactly as in data.js). "vignette"
       names the animated schematic drawn by js/vignettes.js, and "labels" holds
       every word that schematic may display. */
    steps: [
      {
        id: 'question',
        kind: 'question',
        nav: 'The question',
        headlineFrom: 'lab.tagline',
        body: 'The Stanic Lab at the University of Wisconsin–Madison studies immune regulation across the reproductive continuum, from ovarian biology through the maternal-fetal interface to postpartum recovery.',
        labels: { upper: 'Maternal tissue', lower: 'Fetal tissue' }
      },
      {
        id: 'people',
        kind: 'people',
        nav: 'The people',
        headline: 'Our lab’s e pluribus unum.',
        body: '{people} people. The principal investigator, scientists, postdoctoral fellows, graduate students and research specialist are drawn larger, with the undergraduate and medical students who work alongside them beneath.'
      },
      {
        id: 'themes',
        kind: 'themes',
        nav: 'The themes',
        headline: 'Five research themes run through the lab.',
        body: 'A thread joins each person to every theme they work on. {multi} of the {people} work on more than one, and the principal investigator is joined to all five. {alumni} former members appear as dashed circles beside the themes they worked on.'
      },
      {
        id: 'collaborators',
        kind: 'collaborators',
        nav: 'The collaborators',
        headline: 'The work reaches beyond the lab.',
        body: '{collaborators} collaborators at UW–Madison, the Medical College of Wisconsin and the University of Michigan connect to the themes and to the people who work with them.'
      },
      {
        id: 'papers',
        kind: 'papers',
        nav: 'The papers',
        headline: '{papers} papers since {firstYear}.',
        body: 'Each dot is one publication, placed by year and coloured by research theme. {recentPapers} have appeared since {recentYear}. The next scenes show what some of them found.'
      },

      { id: 'focus-mfi', kind: 'focus', theme: 'mfi' },
      {
        id: 'd-ilc', kind: 'discovery', theme: 'mfi', pmids: ['32038619'], vignette: 'ilc',
        title: 'Two previously undescribed innate lymphoid cell types in the human decidua',
        finding: 'Dimensionality reduction and transcriptomic analysis of decidual innate lymphoid cells (ILCs) revealed two novel CD56-bright populations with low T-bet and divergent Eomes expression. Individual cells produced several factors at once, with a preference for interferon-γ and VEGF.',
        short: 'Two novel CD56-bright innate lymphoid cell populations in the decidua, each cell producing several factors, chiefly interferon-γ and VEGF.',
        people: ['Dr. Jessica Vazquez', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: [],
        labels: { cloud: 'Decidual innate lymphoid cells', found: 'Two novel CD56-bright populations', differ: 'T-bet low, Eomes divergent', out1: 'IFN-γ', out2: 'VEGF' }
      },
      {
        id: 'd-tcell', kind: 'discovery', theme: 'mfi', pmids: ['37195197'], vignette: 'tcell',
        title: 'Decidual T cells restrain inflammation and are less clonally diverse',
        finding: 'Single-cell sequencing of RNA, surface proteins and T cell receptors in decidual and matched blood T cells showed a tissue-specific programme in the decidua. Negative regulators of inflammation (DUSP, TNFAIP3, ZFP36) are overexpressed, some CD8 clusters express PD-1, CTLA-4, TIGIT and LAG3, and specific decidual populations have reduced receptor diversity.',
        short: 'Decidual T cells overexpress negative regulators of inflammation, and specific populations have reduced T cell receptor diversity compared with matched blood.',
        people: ['Dr. Jessica Vazquez', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: [],
        labels: { left: 'Maternal blood', right: 'Decidua', brakes: 'DUSP, TNFAIP3, ZFP36', checkpoints: 'PD-1, CTLA-4, TIGIT, LAG3', diverse: 'Many clonotypes', restricted: 'Reduced receptor diversity' }
      },
      {
        id: 'd-sivs', kind: 'discovery', theme: 'mfi', pmids: ['38268922'], vignette: 'sivs',
        title: 'Timing the traffic of immune cells into the decidua',
        finding: 'Serial intravascular staining gives two labelled anti-CD45 antibodies through the bloodstream at different times before tissue collection, which separates cells still inside vessels from recent immigrants and from cells already in the tissue. In mice, recent immigrants increased in mid to late gestation. In macaques, labelled cells lay near blood vessels 5 minutes after infusion and deeper in the decidual stroma after 2 hours.',
        short: 'Two antibody labels given through the blood at different times separate cells still in vessels, recent immigrants, and cells already resident in the decidua.',
        people: ['Dr. Jessica Vazquez', 'Mona Mohamed', 'Dr. Logan Keding', 'Fernanda Leyva Jaimes', 'Dr. Soma Banerjee', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: [],
        link: { label: 'Open the illustrated explainer of this paper', href: '../dnk-trafficking/index.html' },
        labels: { vessel: 'Maternal blood', tissue: 'Decidua', first: 'First label, 24 hours before collection', second: 'Second label, 5 minutes before collection', resident: 'No label: already in the tissue', recent: 'First label only: recent immigrant', intravascular: 'Second label: still in the vessel' }
      },
      {
        id: 'd-dnk', kind: 'discovery', theme: 'mfi', pmids: ['41782473'], vignette: 'dnk',
        title: 'Decidual NK cells adapt as pregnancy advances',
        finding: 'In a T-bet fate-mapping mouse, natural killer (NK) cells with a history of T-bet expression progressively lowered T-bet in the decidua and placenta yet kept core NK cell markers. Interferon-γ and cytotoxic pathways were dampened and tissue-residency regulators increased. By late gestation, cytotoxic tissue-resident NK cells declined while regulatory and conventional subsets expanded.',
        short: 'Fate-mapped decidual NK cells lower T-bet across gestation, dampen cytotoxic pathways, and shift from cytotoxic tissue-resident toward regulatory and conventional subsets.',
        people: ['Mona Mohamed', 'Dr. Andrea Wegrzynowicz', 'Dr. Jessica Vazquez', 'Dr. Yan Li', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: [],
        labels: { axis: 'Gestation', mid: 'Mid', late: 'Late', history: 'History of T-bet expression (permanent red mark)', tbet: 'T-bet now', s1: 'Cytotoxic tissue-resident', s2: 'Regulatory', s3: 'Conventional' }
      },

      { id: 'focus-pcos', kind: 'focus', theme: 'pcos' },
      {
        id: 'd-compartments', kind: 'discovery', theme: 'pcos', pmids: ['40861442'], vignette: 'compartments',
        title: 'The ovarian follicle has its own immune signature',
        finding: 'In women undergoing in vitro fertilization, plasma at oocyte retrieval held higher concentrations of IL-2, IL-4, IL-9, IL-17A, TNF-α and MCP-1 than follicular fluid, whereas follicular fluid was enriched in the angiogenic factors VEGF and EGF. Follicular fluid from women with polycystic ovary syndrome (PCOS) contained more classical monocytes, with a trend toward more CTLA4-positive regulatory T cells.',
        short: 'Plasma and follicular fluid carry different cytokines and angiogenic factors, and PCOS follicular fluid contains more classical monocytes.',
        people: ['Dr. Soma Banerjee', 'Fernanda Leyva Jaimes', 'Mona Mohamed', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: ['Dr. Laura Cooney'],
        labels: { blood: 'Plasma at oocyte retrieval', follicle: 'Follicular fluid', cytokines: 'IL-2, IL-4, IL-9, IL-17A, TNF-α, MCP-1', angiogenic: 'VEGF, EGF', control: 'Control', pcos: 'PCOS', monocytes: 'Classical monocytes' }
      },
      {
        id: 'd-signalling', kind: 'discovery', theme: 'pcos', pmids: ['41766605'], vignette: 'signalling',
        title: 'Ovulatory immune signalling is disrupted in the PCOS follicle',
        finding: 'Single-cell analysis of RNA and surface proteins in blood and follicular fluid showed that follicles are immunologically distinct from the circulation in women with and without PCOS. Control follicles showed acute, immune-directed ovulatory signalling. PCOS follicles lacked key pro-ovulatory cell-to-cell communication and showed chronic low-grade inflammation with fibrotic features.',
        short: 'Control follicles show acute, ordered ovulatory immune signalling; PCOS follicles lack key pro-ovulatory communication and show chronic low-grade inflammation.',
        people: ['Dr. Andrea Wegrzynowicz', 'Dr. Soma Banerjee', 'Emily Grimes', 'Riley Huddleston', 'Fernanda Leyva Jaimes', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: ['Dr. Laura Cooney'],
        labels: { control: 'Control follicle', pcos: 'PCOS follicle', ordered: 'Acute, ordered ovulatory signalling', missing: 'Pro-ovulatory communication missing', chronic: 'Chronic low-grade inflammation' }
      },

      { id: 'focus-pe', kind: 'focus', theme: 'pe' },
      {
        id: 'd-calcium', kind: 'discovery', theme: 'pe', pmids: ['36717462'], vignette: 'calcium',
        title: 'Immune cells dampen calcium signalling in endothelium',
        finding: 'Blood mononuclear cells placed with human umbilical vein endothelial cells reduced the calcium signal that the endothelium produces in response to ATP, and activated mononuclear cells reduced it further. Blocking protein secretion by the immune cells restored the signal, which points to secreted proteins as the mediators.',
        short: 'Mononuclear cells reduce ATP-stimulated calcium signalling in endothelial cells; blocking their protein secretion restores it.',
        people: ['Dr. Aleksandar Stanic Kostic'],
        collaborators: [],
        labels: { endothelium: 'Endothelial cells', atp: 'ATP', signal: 'Calcium signal', alone: 'Endothelium alone', withCells: 'With mononuclear cells', blocked: 'Immune-cell secretion blocked' }
      },
      {
        id: 'd-subtypes', kind: 'discovery', theme: 'pe', pmids: ['41001725'], vignette: 'subtypes',
        title: 'Uterine artery endothelium exists as immunomodulatory subtypes',
        finding: 'Single-cell analysis of uterine artery endothelial cells from late-pregnant sheep found five subtypes with distinct chemokine and cytokine secretion and immunomodulatory properties. TNF and IL-1β regulate the subtypes differently, so early exposure to these cytokines could push some endothelial cells toward immunomodulatory behaviour.',
        short: 'Uterine artery endothelial cells fall into five subtypes that TNF and IL-1β regulate differently.',
        people: ['Dr. Aleksandar Stanic Kostic'],
        collaborators: ['Dr. Ian Bird'],
        labels: { before: 'Uterine artery endothelial cells', after: 'Five subtypes', cytokines: 'TNF, IL-1β', response: 'Each subtype responds differently' }
      },

      { id: 'focus-tissue', kind: 'focus', theme: 'tissue' },
      {
        id: 'd-cotyledons', kind: 'discovery', theme: 'tissue', pmids: ['42696960'], vignette: 'cotyledons',
        title: 'Linking the histology of each cotyledon to its blood supply',
        finding: 'In seven healthy macaque pregnancies, MRI measured maternal blood perfusion of each placental cotyledon at three time points, and stained slides of the same cotyledons were annotated near term. Histopathology associated with maternal vascular malperfusion explained most of the variance and was associated with increasing perfusion across gestation, whereas cotyledons with more stromal mineralization had low perfusion throughout pregnancy.',
        short: 'Cotyledon by cotyledon, MRI perfusion across gestation was matched to annotated histology; more stromal mineralization went with low perfusion.',
        people: ['Dr. Logan Keding', 'Dr. Jessica Vazquez', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: ['Dr. Oliver Wieben'],
        labels: { mri: 'MRI perfusion at three time points', histology: 'Histology of the same cotyledon', low: 'Low perfusion', high: 'High perfusion', mineral: 'Stromal mineralization' }
      },
      {
        id: 'd-mcp1', kind: 'discovery', theme: 'tissue', pmids: ['40738045'], vignette: 'mcp1',
        title: 'MCP-1 reduces mineralization of the villous stroma',
        finding: 'Monocyte chemoattractant protein-1 (MCP-1) injected at a supraphysiological dose into the maternal-fetal interface of pregnant macaques increased leukocyte clustering and decreased mineralization within the villous stroma. The decrease in mineralization persisted to term, with a proportional increase in decidual dendritic cells and without impairing maternal blood perfusion or fetal growth.',
        short: 'A high dose of MCP-1 at the macaque maternal-fetal interface increased leukocyte clustering and decreased mineralization of the villous stroma.',
        people: ['Dr. Logan Keding', 'Dr. Jessica Vazquez', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: ['Dr. Oliver Wieben'],
        labels: { saline: 'Saline', treated: 'MCP-1', villus: 'Placental villus', mineral: 'Mineral deposits', leukocytes: 'Leukocyte clusters', chemokine: 'MCP-1' }
      },

      { id: 'focus-platforms', kind: 'focus', theme: 'platforms' },
      {
        id: 'd-longitudinal', kind: 'discovery', theme: 'platforms', pmids: ['38375996', '42800416'], vignette: 'longitudinal',
        title: 'Following blood flow in single cotyledons through pregnancy',
        finding: 'Ferumoxytol dynamic contrast-enhanced MRI measured maternal blood flow in individual cotyledons of the macaque placenta before and after a local fibrin sealant injection that models thrombotic injury. Perfusion domains seen by MRI were largely consistent across gestation and matched term cotyledons mostly one to one, with 153 cotyledons paired to their pathology, and changes in perfusion over time correlated with villous agglutination injury.',
        short: 'Contrast MRI follows blood flow in individual placental cotyledons across gestation and pairs each with its pathology after a modelled thrombotic injury.',
        people: ['Dr. Logan Keding', 'Dr. Jessica Vazquez', 'Dr. Aleksandar Stanic Kostic'],
        collaborators: ['Dr. Oliver Wieben'],
        labels: { t1: 'Day 100', t2: 'Day 115', t3: 'Day 145', injection: 'Fibrin sealant injection, day 101', domain: 'One perfusion domain, one cotyledon', flow: 'Perfusion', injured: 'Injured cotyledon' }
      },

      {
        id: 'explore',
        kind: 'explore',
        nav: 'The whole lab',
        headline: 'The whole lab on one page.',
        body: 'Select a person, a theme or a collaborator to see what they connect to.',
        links: [
          { label: 'Meet the people', href: '../../people.html' },
          { label: 'Read the research', href: '../../research.html' },
          { label: 'Connect with us', href: '../../people.html#connect' },
          { label: 'Text version', href: '#text-version' },
          { label: 'Back to the Digital Playground', href: '../../playground.html' }
        ]
      }
    ],

    labels: {
      back: 'Digital Playground',
      people: 'People',
      alumni: 'Former members',
      collaborators: 'Collaborators',
      funding: 'Funding',
      themes: 'Research themes',
      mentoring: 'Works with',
      connected: 'Connected to',
      keyPapers: 'Key papers',
      findings: 'Findings shown in the animation',
      fromTheLab: 'Authors from the lab',
      withCollaborators: 'With',
      pubmed: 'PubMed',
      paper: 'Paper',
      previous: 'Previous scene',
      next: 'Next scene',
      play: 'Play',
      pause: 'Pause',
      replay: 'Play again from the start',
      skip: 'Skip the animation and go to the full map',
      textVersion: 'Text version of this page',
      textVersionIntro: 'Everything shown in the animation above, as plain lists. People, themes, collaborators, publications and funding come from the same records as the rest of this website.',
      allPapers: 'All publications',
      recentBracket: 'since',
      legendPerson: 'Lab member',
      legendAlumni: 'Former member',
      legendCollaborator: 'Collaborator',
      legendTheme: 'Research theme',
      legendPaper: 'Publication',
      noScript: 'This page is an animated map of the people, research themes, collaborations and publications of the Stanic Lab. It needs JavaScript. The same information is on the People and Research pages.',
      peoplePage: 'View on the People page',
      researchPage: 'Read more on the Research page',
      clear: 'Clear selection'
    }
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = config; }
  root.EXPLAB_CONFIG = config;
})(typeof window !== 'undefined' ? window : globalThis);
