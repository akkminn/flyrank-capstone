// Everything on /research comes from the two papers themselves (the ICT 324
// final paper and the ICT 402 conference paper). Numbers are copied exactly
// as the papers report them, so don't round or "tidy" them here.

export type ResearchLink = { label: string; href: string };

export type Stat = { value: string; label: string };

export type ResultsTable = {
    caption: string;
    columns: string[];
    // The first cell of each row is its row header.
    rows: string[][];
    // Index into `rows` of the row to emphasise (e.g. the selected model).
    highlightRow?: number;
    highlightLabel?: string;
    note?: string;
};

export type StudyFigure = {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
};

export type Study = {
    id: string;
    title: string;
    shortTitle: string;
    course: string;
    year: string;
    authors: string[];
    role: string;
    links: ResearchLink[];
    summary: string;
    question: string;
    stats: Stat[];
    method: string[];
    tables: ResultsTable[];
    figures: StudyFigure[];
    findings: string[];
    limitations: string[];
};

const ROAD_CRASH_REPO = "https://github.com/KingZenon/research";

export const STUDIES: Study[] = [
    {
        id: "road-crash-severity",
        title: "Which Thai Road Crashes Turn Fatal? Imbalance Strategies, Temporal Validation and a UK Replication",
        shortTitle: "Which Thai road crashes turn fatal?",
        course: "ICT 324 Data Mining and Data Warehouse",
        year: "2026",
        authors: ["Aung Ko Ko Minn", "Htoo Myat Htin Lynn", "Thant Mg Mg Lwin"],
        role: "First author, in a team of three (Team AHT).",
        links: [
            {
                label: "Paper (PDF)",
                href: `${ROAD_CRASH_REPO}/blob/main/assets/deliverables/Team_AHT_ICT324_Final_Paper.pdf`,
            },
            {
                label: "Slides (PDF)",
                href: `${ROAD_CRASH_REPO}/blob/main/assets/deliverables/Team_AHT_ICT324_Final_Slides.pdf`,
            },
            { label: "Interactive site", href: "https://kingzenon.github.io/research/" },
            { label: "Code and results", href: ROAD_CRASH_REPO },
            { label: "Dataset (data.go.th)", href: "https://data.go.th/en/dataset/gdpublish-roadaccident" },
        ],
        summary:
            "About one in nine incidents on Thailand's Ministry of Transport road network is fatal, so a classifier that ignores fatal crashes can still look accurate. We classified 168,768 incidents from 2019 to 2026 as fatal, injury or property damage only, and compared five model families under four ways of handling the class imbalance, validating in time order and scoring the 2026 test year only once.",
        question:
            "Which model and imbalance strategy best finds fatal crashes across three severity classes, while keeping false alarms useful?",
        stats: [
            { value: "168,768", label: "Thai incidents, 2019 to October 2026" },
            { value: "0.660", label: "fatal recall on the 2026 test year (baseline: 0)" },
            { value: "0.851", label: "fatal ROC-AUC on the 2026 test year" },
            { value: "412,276", label: "UK collisions in the replication" },
        ],
        method: [
            "Data: the eight yearly TRAMS files from Thailand's Ministry of Transport, merged and cleaned (three date formats, coordinates outside Thailand, 1,254 duplicate rows in 2023). Seventeen features, seven categorical and ten numeric. The casualty counts define the label, so they are never features.",
            "Models: a majority-class baseline, logistic regression, a decision tree, a random forest, XGBoost and LightGBM.",
            "Imbalance strategies: plain, class weights, prior adjustment (rescaling predicted probabilities by the training class shares), and SMOTE-NC oversampling inside the training years only.",
            "Validation in time order: train on 2019–2021 and validate on 2022, then roll forward one year at a time to 2025, with nested, time-aware tuning for XGBoost and LightGBM.",
            "A selection rule fixed in code before testing (highest mean fatal F1 over the four folds), then the 2026 test year (17,454 incidents) scored once, with 95% bootstrap intervals from 1,000 resamples.",
            "Replications: the same pipeline on UK STATS19 collisions for 2021–2024 (1.5% fatal), and a motorcycle-only comparison with earlier Thai work. The process follows CRISP-DM.",
        ],
        tables: [
            {
                caption: "Thai cross-validation, mean over four temporal folds (fatal class, except macro-F1)",
                columns: ["Model and strategy", "Recall", "Precision", "F1", "PR-AUC", "Macro-F1"],
                rows: [
                    ["Majority class", "0.000", "0.000", "0.000", "0.106", "0.205"],
                    ["Logistic regression, weights", "0.556", "0.321", "0.404", "0.354", "0.498"],
                    ["Random forest, prior", "0.684", "0.305", "0.422", "0.427", "0.513"],
                    ["XGBoost, plain", "0.237", "0.577", "0.335", "0.430", "0.534"],
                    ["XGBoost, weights", "0.570", "0.365", "0.443", "0.427", "0.536"],
                    ["LightGBM, plain", "0.232", "0.594", "0.331", "0.433", "0.536"],
                    ["LightGBM, SMOTE-NC", "0.260", "0.524", "0.340", "0.408", "0.537"],
                    ["LightGBM tuned, weights", "0.560", "0.377", "0.444", "0.441", "0.549"],
                ],
                highlightRow: 7,
                highlightLabel: "selected",
                note: "A subset of the rows in the paper's Table I.",
            },
            {
                caption: "2026 test year, scored once (17,454 incidents)",
                columns: ["Metric", "Selected model (95% CI)", "Majority class"],
                rows: [
                    ["Fatal recall", "0.660 (0.636–0.682)", "0.000"],
                    ["Fatal precision", "0.347 (0.330–0.362)", "0.000"],
                    ["Fatal F1", "0.454 (0.437–0.472)", "0.000"],
                    ["Fatal PR-AUC", "0.455 (0.429–0.481)", "0.099"],
                    ["Fatal ROC-AUC", "0.851 (0.841–0.860)", "0.500"],
                    ["Macro-F1", "0.544 (0.535–0.553)", "0.207"],
                    ["Accuracy", "0.581", "0.451"],
                ],
            },
            {
                caption: "Thailand and the UK, LightGBM with fixed settings",
                columns: ["Measure", "Thailand", "UK"],
                rows: [
                    ["Fatal share, validation years", "10.6%", "1.5%"],
                    ["Plain: fatal recall", "0.232", "0.003"],
                    ["Class weights: recall / precision", "0.547 / 0.372", "0.350 / 0.056"],
                    ["Prior adjustment: recall", "0.590", "0.548"],
                    ["SMOTE-NC: recall", "0.260", "0.007"],
                    ["Plain: fatal PR-AUC", "0.433", "0.056"],
                    ["Plain: fatal ROC-AUC", "0.831", "0.774"],
                ],
            },
        ],
        figures: [
            {
                src: "/research/road-crash-precision-recall.png",
                width: 1020,
                height: 765,
                alt: "Fatal-class precision–recall curves for plain, class-weighted and SMOTE-NC LightGBM. The three curves almost coincide (average precision 0.464, 0.458 and 0.452), far above the random baseline of 0.101. Plain and SMOTE-NC decisions sit near 0.27 recall and 0.6 precision; class weights and prior adjustment sit near 0.65 recall and 0.35 precision on the same curve.",
                caption:
                    "Fatal-class precision–recall on the 2025 validation year (tuned LightGBM, trained on 2019–2024). The strategies share one curve; they only choose different points on it.",
            },
            {
                src: "/research/road-crash-feature-importance.png",
                width: 1020,
                height: 690,
                alt: "Horizontal bar chart of grouped permutation importance. First vehicle type leads by far (a drop in fatal PR-AUC of about 0.20), followed by vehicle and person counts, accident type and GPS position (about 0.07 to 0.08 each), then hour and night flag, month, province and responsible agency.",
                caption:
                    "Grouped permutation importance of the class-weighted LightGBM on the 2025 validation year. It describes what the model uses, not what causes a crash to turn fatal.",
            },
        ],
        findings: [
            "The cut-off, not model complexity, decides how many fatal crashes are found. Class weights or prior adjustment raise mean fatal recall from 0.23 to 0.55–0.59 at 0.35–0.37 precision, by moving along one unchanged precision–recall curve.",
            "SMOTE-NC did not help the boosted trees, and tuning added only about 0.010 PR-AUC.",
            "Scored once on 2026, the selected LightGBM finds 66% of fatal incidents (1,145 of 1,736), with about 1.9 false alarms per correct fatal alert. Its test F1 of 0.454 is in line with cross-validation (0.444), so there's no sign of overfitting to the validation years.",
            "The first vehicle type is the strongest signal. Fatal share also varies a lot by place: 25.2% of incidents in Mukdahan against 1.9% in Bangkok.",
            "On UK data the strategies line up in the same order, though absolute precision is far lower because fatal crashes are rarer there.",
            "Intended use: ranking incidents for follow-up, never assigning blame, setting insurance or penalising anyone, since precision is about 35%.",
        ],
        limitations: [
            "TRAMS covers the Ministry of Transport road network, not city streets, and severity comes from casualty counts, so reporting practice affects the labels.",
            "2026 is a partial year and the fatal share is drifting down; the four validation folds overlap, so their spread is only rough.",
            "Presumed cause, accident type and the people count are filed after the incident is attended, so a model limited to the first call would be weaker.",
            "One random seed, only two model families tuned, and SMOTE-NC tried at one sampling ratio. Feature importance is descriptive, not causal.",
        ],
    },
    {
        id: "ai-job-search",
        title: "The Impact of Artificial Intelligence on Internship and Job Search Outcomes Among ICT Students at Rangsit International College",
        shortTitle: "Generative AI and job-search outcomes",
        course: "ICT 402 Research Methodology in ICT (conference paper)",
        year: "2026",
        authors: ["Aung Ko Ko Minn", "Htoo Myat Htin Lynn", "Hsu Lei Yee"],
        role: "Designed the survey, built the Python cleaning and analysis pipeline, and co-authored the paper from the literature review to the results.",
        // Hosted copy of the conference paper, with the authors' student ID
        // numbers removed from the title page.
        links: [{ label: "Paper (PDF)", href: "/research/ai-job-search-outcomes-paper.pdf" }],
        summary:
            "Job platforms and generative AI now sit in almost every step of the internship hunt, yet there is little evidence on whether they help international students in Southeast Asia. We measured how the use of job platforms, AI resume and CV tools, and AI cover-letter tools relates to the outcomes of international ICT students at Rangsit International College.",
        question:
            "To what extent does the use of digital job search platforms, AI resume and CV optimisation tools, and AI cover letter generation tools relate to students' internship and job search outcomes?",
        stats: [
            { value: "63", label: "valid responses, of 76 collected" },
            { value: "β = .37", label: "AI resume/CV optimisation (p = .020)" },
            { value: "26.1%", label: "of outcome variance explained (R²)" },
            { value: "r = .65", label: "between resume and cover-letter AI use" },
        ],
        method: [
            "Framework: the Technology Acceptance Model, tested with a quantitative, cross-sectional, correlational design and three hypotheses (H1–H3), one per tool type.",
            "Survey: an anonymous Google Form shared through Facebook groups and LINE chats in June–July 2026, with consent first and a screening question limiting it to students who searched for an internship or job in 2024–2026.",
            "Instrument: four items per construct, pairing positively and negatively worded statements so careless answers could be caught.",
            "Cleaning in Python: reverse-coding, composite scoring, and removing straight-lined or self-contradicting responses (76 down to 63).",
            "Analysis: Pearson correlations and multiple linear regression, checked with Shapiro–Wilk on the residuals, skewness, variance inflation factors and Cronbach's alpha.",
        ],
        tables: [
            {
                caption: "Multiple linear regression predicting internship and job search outcomes (n = 63)",
                columns: ["Predictor", "b", "β", "t", "p", "95% CI"],
                rows: [
                    ["Job search platforms", "0.149", ".18", "1.43", ".158", "[−0.059, 0.357]"],
                    ["AI resume/CV optimisation", "0.349", ".37", "2.40", ".020", "[0.057, 0.640]"],
                    ["AI cover letter generation", "0.046", ".05", "0.34", ".738", "[−0.228, 0.320]"],
                ],
                highlightRow: 1,
                highlightLabel: "significant",
                note: "R² = .261, adjusted R² = .223, F(3, 59) = 6.94, p < .001.",
            },
            {
                caption: "Each kind of tool use against outcomes, on its own (Pearson r, n = 63)",
                columns: ["Tool use", "r with outcomes", "p"],
                rows: [
                    ["Job search platforms", ".36", ".004"],
                    ["AI resume/CV optimisation", ".48", "< .001"],
                    ["AI cover letter generation", ".35", ".004"],
                ],
            },
        ],
        figures: [],
        findings: [
            "On its own, every kind of tool use correlates positively with outcomes.",
            "Together, only AI resume and CV optimisation keeps a significant link (β = .37, p = .020), so H2 is supported and H1 and H3 are not.",
            "Students who use AI for one application document use it for the other (r = .65), so the two act as one practice; within it, the resume is where the association concentrates. That fits a pipeline where the resume must clear automated screening before anyone reads it.",
            "Effort isn't the bottleneck: 39.7% sent more than 30 applications, while 23.8% got no callbacks at all. For career services, that argues for resume-focused, ATS-aware support over simply applying more.",
        ],
        limitations: [
            "A purposive, self-selected sample of 63, below the roughly 132 that Krejcie and Morgan's table suggests for this population.",
            "Some scales are weak: only cover-letter use clears α = .70, and the outcome scale sits at α = .51, which biases associations toward zero.",
            "The design is correlational and cross-sectional, so it can't show cause, and the outcomes are self-reported.",
        ],
    },
];
