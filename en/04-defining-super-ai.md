# Chapter 4. Defining artificial superintelligence

> [In discussing whether machines can think, Turing responds to a version of Lady Lovelace's objection concerning the Analytical Engine's lack of originality.]
>
> Machines take me by surprise with great frequency. This is largely because I do not do sufficient calculation to decide what to expect them to do, or rather because, although I do a calculation, I do it in a hurried, slipshod fashion, taking risks. [...]
>
> I do not expect this reply to silence my critic. He will probably say that such surprises are due to some creative mental act on my part, and reflect no credit on the machine. This leads us back to the argument from consciousness, and far from the idea of surprise.
>
> —Alan Turing, “Computing Machinery and Intelligence” (1950), §6(6), excerpt.[^ch4-intrigue-turing]

[^ch4-intrigue-turing]: The English original is restored here from the passage recorded in the project's Turing source card; this is not a back-translation of the Chinese epigraph. The bracketed context is this dissertation's editorial addition. “[...]” omits the voltage example and intervening explanation. The Chinese chapter uses the translation by 何瑞杰、徐博文、刘兆庭、冯睿洋, reviewed by 徐博文, published by 集智俱乐部 on 8 December 2023 and reproduced by [智源社区](https://hub.baai.ac.cn/view/33314), §6.6. Its source record identifies the [English text, §6(6)](https://cs.calvin.edu/courses/cs/344/kvlinden/resources/turing.html) for comparison. Those prior source checks are inherited here; no new external verification is claimed.

## 4.1. From intelligence attribution to the definition of intelligence

[Chapter 3](03-cooperation-resonance-and-the-community-induction-of-intelligence-attribution.md) explained how intelligence attribution enters *community induction*: impressions formed in cooperation can become reports open to questioning; a community identifies the bearer, screens testimony, checks affirmative grounds, and reaches a judgment of entitlement after specifying the domain and rules of assessment. Under restricted premises, it established necessary conditions for warranted judgment. This chapter asks how that account of warranted intelligence titles helps define “intelligence” and “artificial superintelligence,” and why it clarifies central disputes of the AI age better than an exclusive appeal to internal mechanisms or isolated task scores. Two bridges must be crossed.

The first leads from grounds for attribution to a definition of intelligence. We initially ask when we have sufficient grounds to treat an artificial system as a source of understanding and guidance, entitle it to intelligence or superintelligence, and how such recognition changes task allocation and readiness to participate. On that basis, following the method of *explication* (Carnap, 1950/1962, §§2–3), the chapter proposes a definition requiring an independent defence (Definition 4.1): intelligence across biological and artificial contexts is explicated through warranted attributive standing grounded in a bearer's capacities. Readers who regard social procedures as discovering independently existing internal capacities, and reject this relational definition, can nevertheless examine separately the arguments about checking titles, practical concession, and the consequences for living in Chapters 5 and 6.

The second bridge concerns the sufficiency of the checks. Chapter 3 supplied a set of necessary conditions for warranted judgment. We now ask in what sense meeting those conditions within a specified community and domain suffices to support warranted attributive standing, and how this defeasible framework should be revised for independent reasons when new forms of deception, data contamination, or counterexamples revealing blind spots arise.

Comparison therefore requires distinguishing how a bearer's underlying mechanisms work, how task performance is measured, and what qualifies these heterogeneous mechanisms and performances to be called intelligent. Researchers have assembled dozens of definitions of human and machine intelligence (Legg and Hutter, 2007b); Russell and Norvig organize approaches to AI along the contrasts between thinking and acting, and between human resemblance and conformity to rational standards (Russell and Norvig, 2020, ch. 1). Success in construction or measurement need not settle the definitional question. Carroll uses tests to investigate the organization and degree of abilities, whereas Boring's operational formulation places what tests measure at the centre of the definition: they assign tests different theoretical roles (Carroll, 1993; Boring, 1923).

The chapter groups the theories under comparison into two families. The *material approach* starts from a bearer's capacities, structure, understanding, or organization to ask what constitutes intelligence. The *instrumental approach* starts from success in tasks, adaptation, learning, and goal achievement to ask how these accomplishments become criteria of intelligence. These are organizing names for this comparison, not mutually exclusive classes. We need to explain their respective explanatory roles alongside the socio-phenomenal account, and why mechanisms and measurement need an anchor in attributive standing within common practice.

The relational definition, the structure of defeasible sufficiency, and the artificial-origin condition come first, followed by comparisons with material and instrumental approaches. Section 4.6 develops the cooperation game and requirements for operationalization from Turing's intellectual precedent. Section 4.7 uses SWE-bench, Arena, and other practical cases to examine how evaluation and feedback can support warranted attribution. Section 4.8 distinguishes bounded superior intelligence from comprehensive superintelligence, explains how superiority supplies reasons for *concession*, and separates the conditions for delegation from those for continuing reliance. This opens the inquiry into living in the following chapters. Section 4.9 addresses objections concerning underlying capacities, lost reports, intrinsic understanding, and scope.

## 4.2. The socio-phenomenal account: explication and the structure of sufficiency

[Chapter 2](02-the-experience-of-reflection.md) examined the experiential conditions of an impression of applying one's own intelligence; Chapter 3 extended the analysis to images of others, intelligence attribution, and the community induction of testimony. The *socio-phenomenal account of intelligence* joins these two aspects. The phenomenal aspect explains how contributions appear in cooperation; the communal aspect explains how reports are situated, compared, and checked to provide public grounds for judgment beyond a single encounter. On this basis, the chapter proposes a relational explication of possessing intelligence.

### Capacities and intelligence standing: a proposal for relational explication

Across biological and artificial systems, an exclusively internal-capacity conception faces two difficulties. Biological nervous systems, symbolic planners, deep neural networks, and mixed human–machine institutions have highly heterogeneous implementations, without a single shared physical or architectural essence (§4.4). Isolated scores or compression measures detached from cooperation cannot themselves determine which performances count as understanding and guidance and which are memorization or exploitation of a proxy (§4.5). Meanwhile, in scientific assessment, engineering deployment, and public governance, judging a system intelligent turns in practice on establishing whether it can warrantedly serve as a source of understanding and guidance in cooperation within the relevant domain.

<a id="definition-4-1"></a>

> **Definition 4.1 (The socio-phenomenal definition of intelligence).**
>
> Within a specified community, domain, and period of relations in common practice, a bearer possesses *intelligence* in the practical sense if and only if, through contributions produced by its own capacities and mechanisms, it has **warranted standing of intelligence attribution**. The *socio-phenomenal account* thus explicates intelligence as relational standing grounded in the bearer's capacities.
>
> Two distinctions belong to this definition. First, **warranted attributive standing differs from a community's actual enthusiasm or rejection**: unchecked praise does not constitute intelligence, while contributions excluded through prejudice can still satisfy the conditions for warranted standing. Second, **attributive standing differs from the underlying capacities considered in isolation**: internal structure and causal potential provide the material basis of contributions and do not change when external records are lost. What unifies these heterogeneous capacities as intelligence in a domain is their support for a standing as a source of understanding and guidance that withstands scrutiny in common practice.

Making time explicit, the definition is \(I(c,b,d;t)\leftrightarrow E(c,b,d;t)\): it concerns the relation between bearer \(b\) and community \(c\), in domain \(d\), during period \(t\). The relation can change with members' readiness or the system's contributions, and judgments can be revised through new evidence. A past title does not guarantee a current one. With these parameters fixed, the discussion below abbreviates the terms as \(I\) and \(E\); §3.6 distinguishes the period of the relation from the stage at which evidence is acquired.

Chapters 2 and 3 give this theoretical framework and definition concrete experiential and institutional content. For bearers to whom intelligence cannot simply be granted by habitual treatment of fellow humans, Chapter 3 focuses specifically on the *impression of intelligence originating* that breaks with current readiness. Direct attribution based on that impression depends on an image of another, automation, misalignment between images, and partial superiority relative to current direct readiness ([Argument 3.1](03-cooperation-resonance-and-the-community-induction-of-intelligence-attribution.md#argument-3-1)). Public judgment requires identifying the object and its occurrences, retaining counterexamples, examining the testifier's qualification, and applying six checks to the same experiential account ([Argument 3.2](03-cooperation-resonance-and-the-community-induction-of-intelligence-attribution.md#argument-3-2)). These concern the self-image, other-image, the other’s correspondence to an actual occurrence of the bearer, automation, misalignment, and partial superiority within the same reported cooperation and image pair; they must not be assembled from unrelated reports. Independence between sources is a separate constraint on aggregation. Inspection of mechanisms, reproducible tests, and subsequent failures are crucial evidence for establishing or overturning standing, rather than irrelevant facts excluded by the account.

### From necessary conditions to a defeasible sufficiency premise

Chapter 3 established one-way necessity. With community, bearer, and domain fixed, if warranted intelligence-attribution standing, \(E\), holds through the route of testimony from direct cooperation, the whole set of necessary conditions concerning identification, screening, checks on the same experiential account, and robustness of support, \(N\), must hold: \(E\rightarrow N\). For this framework to support affirmative practical assessments of intelligence standing—under Definition 4.1, \(I\leftrightarrow E\)—we must also examine the converse sufficiency premise: **when the whole set \(N\) is satisfied and no substantive counterevidence remains unresolved, does this suffice to establish warranted attributive standing \(E\), that is, \(N\rightarrow E\)?**

Sufficiency cannot be extracted from necessity by manipulating logical symbols. It must be tested as a **substantive, defeasible premise, revisable in response to empirical counterexamples**. Chapter 3's P8 only requires that an individual defective report cannot slip through the checks on one experiential account. Whether the full set supports standing across occasions in a domain also depends on whether task sampling covers crucial boundaries, test data have leaked, or several reports share a hidden blind spot. If practice reveals a case satisfying the existing \(N\) while attribution remains unwarranted—for instance, a system passes current benchmarks using contaminated data but collapses on slight variations within the same domain—assessors cannot save the conclusion by an ad hoc change of wording. Independent epistemic reasons must justify a new check \(C\), such as dynamic contamination-resistant testing or counterfactual interventions. The set becomes \(N'\), and the necessity and sufficiency of the added provisions must be tested anew.

Grounding the definition in relational standing and a defeasible checking framework neither requires assuming that all future forms of deception have been exhausted nor reduces correctness to completing a current procedure. The present definition concerns bearers entering scrutiny in common practice. Section 4.9 addresses systems not yet encountered or whose records have been lost through the distinction between underlying capacities and warranted intelligence standing.


<figure class="plate" id="fig-4.1">
<img src="../figures/en/fig-4.1.svg" width="2300" height="1660" alt="Figure 4.1. A relational definition of intelligence: two bridges, tests by counterexample, and a division of research">
<figcaption><span class="fignum">Figure 4.1</span> A relational definition of intelligence: two bridges, tests by counterexample, and a division of research</figcaption>
</figure>

## 4.3. Artificial origin and the definition of artificial intelligence

The coding agent used to repair a defect in Chapter 3 is an AI case. Section 3.7 examined individual attribution and community induction around it: the bearer assessed was a particular system version and configuration, and each run was a concrete occurrence of that bearer. The earlier analysis asked what warrants attributing intelligence to it; the preceding section proposed a relational definition of intelligence. To explain why it is artificial intelligence, we must identify what “artificial” adds. This concerns its origin: how design, manufacture, and other processes of making bring it into existence.

The bearer need not be presumed a conscious subject. Following Chapter 3's distinction between experience, testimony, and the actual bearer, attribution can proceed through cooperative contributions and the community induction of testimony without first establishing that the bearer itself has experience. The definition thus allows a nonconscious bearer to possess intelligence, without deciding whether any particular system is conscious. Artificial origin separately explains how it arose. As Chapter 1 argued, artificial does not mean fake, inferior in performance, or unreal in effect.

Artificial origin must first be distinguished from use. Discovering and using an existing object differs from bringing an object into existence through design, processing, and organization. Artificial origin concerns the latter relation. We must identify the bearer and trace its formation; neither its use nor its materials alone establish artificial origin.

The distinction between origin and material composition can be illuminated through natural beings and products of craft. Aristotle contrasts beds and clothes, as products of craft, with animals and plants that possess an internal principle of motion and rest, while recognizing the natural properties of the materials composing the artifacts (*Physics* II.1, 192b8–23). The distinction used here is between how an object comes into being and the natural properties of its materials. Timber can grow naturally while a bed, as a bed, depends on making. “Nonnatural,” when used to describe artificial origin, can therefore mean only dependence on making for formation, not exclusion from nature or exemption from natural laws. The capacity to change or learn independently does not determine artificial origin either.

For modern artificial systems, Simon identifies synthesis by human beings as a characteristic of artifacts, while noting that synthesis does not always presuppose a complete prior plan (Simon, 1969/1996, ch. 1). We draw on this distinction between making and advance planning: identifying a process of making does not require foreknowledge of all the product's properties and performances.

If making does not depend on a complete plan, how is it related to purpose? Hilpinen defines artifacts through intentional making for a purpose (Hilpinen, 1999). In terms of the preceding chapters' analysis of human making, expectation and will can become clearer during the process: makers discover problems through transformations of media, correct their approach, and determine how to proceed. Tracing that formation does not require first completing an assessment of the maker's title to intelligence.

An auxiliary question is whether, without the relevant making, this object could arise through ordinary ecological or biological processes. Mining makes natural minerals available without manufacturing the minerals themselves; assembly brings a car into existence. Selectively bred crops occupy a more complicated boundary, because human intervention changes a lineage that still reproduces biologically. Training shapes a guide dog's behaviour and proficiency but differs from making the organism. Medical assistance in human reproduction likewise does not by itself determine how the person should be classified. Each case requires specifying which aspect depends on making. This chapter retains the ordinary origin-related meaning of artificial rather than introducing a scale of artificiality.

The coding system's particular version and configuration arise through design, programming, training, and deployment. These processes explain its artificial origin; whether it possesses intelligence standing in cooperation is judged under the earlier definition. Combining the two yields the following proposal.

<a id="definition-4-2"></a>

> **Definition 4.2 (The socio-phenomenal definition of artificial intelligence).**
>
> In the proposed socio-phenomenal definition, *artificial intelligence* is a bearer formed through making that possesses the intelligence standing proposed in Definition 4.1 within a specified community and domain. The relational definition of intelligence standing and artificial origin are the proposal's two components.
>
> 1. **Intelligence standing:** through its contributions, the bearer has the warranted standing of intelligence attribution proposed in Definition 4.1 within the specified community and domain.
> 2. **Artificial origin:** the bearer's formation as that object depends on processes of making, such as design, engineering, programming, training, or construction, without requiring that all its properties and performances were foreseen. This restricts its mode of formation, does not evaluate performance quality, and does not confer intelligence directly from origin.

This proposes how the dissertation uses “artificial intelligence”; it is not a necessary-and-sufficient-condition theorem derived directly from Argument 3.2. It can correct recognition based solely on a name or a manufacturer's promotion. A system classified as AI in ordinary or regulatory usage may not yet have the domain-specific grounds this definition requires. Conversely, lacking established grounds differs from having been shown to lack the relevant capacities. The comparisons below explain why the definition is adopted and test whether it omits cases it should include.

Nor is the bearer uniformly restricted to one machine or product. A community may assess an agent version and configuration, an underlying model, an institution with stable organizational relations, or a broader claim about a technology or architecture. Each choice must explain how concrete occurrences relate to it. In the coding case, the agent composed of model, tools, instructions, and memory is not automatically interchangeable with the underlying model alone. The occurrence-identity requirement in §3.6 prevents unsupported movement from one object's records to another level. Affirmative testimony about a product can support technological research without automatically granting the same title to a whole model family or an ANN architecture.

An institutional bearer likewise requires identification of its organizational boundaries, relevant occurrences, and contributions. Human participation can be constitutive of its operation; the presence of people inside it does not reduce every institutional contribution to individual attribution. Nor can one member's achievement be directly extended to the organization. This general bearer question remains distinct from whether the institution satisfies the artificial-origin condition.

Regulatory classification serves another task. Following the OECD framework, the European AI Act defines systems through machine operation, objectives, inference, outputs affecting environments, and varying autonomy or adaptiveness; the US National AI Initiative Act also adopts a governance-oriented functional definition (United States, 2021; OECD, 2024; European Union, 2024, art. 3(1)). These can ground governance without first establishing a community title in the present sense. Differences between these classifications and the proposed definition must be explained through their purposes, not treated as proof that either legal classification or philosophical definition is mistaken.

## 4.4. Capacities, mechanisms, and understanding: comparison with material approaches

The preceding sections proposed a definition of AI through warranted attributive standing and artificial origin. Assessing it requires first understanding how other theories explain intelligence. This section considers six groups: cognitive capacities and their organization; information processing through compression, statistical learning, prediction, and search; symbolic architecture; connectionist architecture; intentional understanding; and embodied capacities. They ask what capacities a bearer has, how those capacities are realized and formed, and what enables understanding and directed action.

These are not mutually exclusive technical categories. Information processing concerns what processing a system can perform; symbolic and connectionist architectures concern how those capacities are organized and implemented. Statistical learning can be implemented by neural networks, and search can occur within symbolic architectures. One system can therefore figure under several perspectives.

“Material approaches” is this chapter's organizing designation, not a school jointly claimed by these authors. It covers definitions grounded in capacities, structure, understanding, or bodily and environmental organization. Material constitution is not confined to internal materials: the issue is whether a property answers what makes a bearer intelligent.

> **Schema for a material definition.** Fix the scope of intelligence under discussion. Let \(\mathcal B\) be the set of candidate bearers within that scope, and let \(\operatorname{Intelligent}(x)\) mean that bearer \(x\) possesses intelligence. For a particular theory \(\theta\), let \(\mathcal C_\theta\) specify its constitutive conditions and organizational requirements; \(\operatorname{Has}(x,\mathcal C_\theta)\) means that \(x\) possesses capacities, structures, or relations satisfying those requirements. As a complete definition, its schema is:
>
> \[
> \forall x\in\mathcal B\,\bigl[
> \operatorname{Intelligent}(x)
> \leftrightarrow \operatorname{Has}(x,\mathcal C_\theta)
> \bigr].
> \]
>
> That is: **a bearer possesses intelligence if and only if it possesses the capacities, structures, or relational organization specified by the theory.**

Here \(\theta\) identifies the theory compared, \(\mathcal C_\theta\) specifies its conditions, and \(\operatorname{Has}\) relates the bearer to those conditions; it does not mean possessing a written description of them. The schema fixes a theory and quantifies over candidate bearers, rather than quantifying over theories at the object level. A cognitive-capacity account might specify understanding, reasoning, learning, and their organization; an information-processing account might specify the range and requirements of compression, prediction, or search; an embodied account might specify perceptual and action relations between body and environment. The particular theory must also explain whether its conditions are conjunctive, alternative, or organized in a specific way.

The schema emphasizes **what a bearer has**, without restricting constitutive conditions to internal components. Bodily and environmental relations can belong to \(\mathcal C_\theta\), and capacities can be described through activities they enable. The contrast with the instrumental approach is therefore not an exclusive division between internal properties and external relations. It concerns whether the definition starts from capacities or organization possessed, or from achievements possible relative to goals and conditions.

Within the same scope, \(\operatorname{Intelligent}(x)\rightarrow\operatorname{Has}(x,\mathcal C_\theta)\) states only necessity; its converse states only sufficiency. A complete definition requires both. Showing that a mechanism can realize a capacity explains implementation and does not by itself establish this biconditional. We must therefore distinguish authors' explicit definitions, one-way claims about conditions, and implementation research. Definitional directions reconstructed for comparison here are not attributed to their authors as complete definitions they have accepted.

This section concentrates on two burdens. **First, what actual property do the proposed constitutive conditions identify, and why do different instances belong to the same capacity or organization?** This metaphysical burden does not require finding a separate component for every capacity word. Prediction, for example, can have different implementations; heterogeneity alone is no refutation, since a theory may appeal to a shared functional or organizational relation. But it must explain that commonality and why it obtains in the relevant instances. It cannot infer a common constitution merely because all the systems produce performances called intelligent. A name or abstract description does not establish the existence or unity of the capacity it names.

**Second, even if a class of systems can be clearly delimited, why does membership suffice for intelligence?** Systems with the same architecture can differ in actual organization and capacity. If some lack the intelligence in question, architecture alone supplies no sufficient condition. A theory can add organizational, state, or capacity requirements, but these must explain the difference between intelligent and nonintelligent instances, rather than append “an appropriate organization capable of producing intelligence.” Nor does this sufficiency burden replace the defence of necessity: even if one constitution suffices to realize intelligence, it remains a further claim that all intelligence requires it.

These questions concern what constitutive conditions refer to and their definitional role. Measurement can be developed alongside the instrumental discussion in §4.5. Lacking an independent measurement procedure does not directly refute a material theory; measuring a property does not establish that it constitutes intelligence.

The socio-phenomenal account needs these explanations of capacities and mechanisms. They can explain how contributions arise, why they persist or fail, and how testimony should be checked and corrected. The account examines how contributions enter cooperation, are attributed to a bearer, and acquire warranted standing through community induction. Compatibility depends on the claim being made. Explaining how a capacity is realized can proceed alongside attribution analysis; proposing a capacity, structure, or understanding as a complete definition requires further comparison with relational standing.

Distinguishing mechanism from definition does not settle which definition is better. An engine explains how a car runs without independently defining a car; by contrast, atomic number does define a chemical element, despite differences in neutron number (IUPAC, 2025). Each property must be considered separately: does it explain intelligent performance, or is it claimed as a defining condition? Section 4.5 continues with measurement, and §4.7 returns to practical reasons for adopting the socio-phenomenal definition.

### General cognitive capacity: does the general factor identify a common constitution of intelligence?

A definition through general cognitive capacity can be stated as follows: **a bearer possesses intelligence in virtue of a general capacity supporting different cognitive activities.** Gottfredson offers a conceptual formulation through a general mental capability involving understanding, reasoning, planning, abstraction, and learning from experience (Gottfredson, 1997). The question here is whether this capacity has a common real constitution, and whether an account developed from human research extends to artificial systems.

Spearman's work on the general factor provides a starting point. Scores on different cognitive tests tend to correlate positively: people who perform well on one kind of task tend to do well on others. He distinguishes a general component common to different activities from their specific components (Spearman, 1904). Two steps require separation. The statistical general factor \(g\) summarizes common variation in test performance; a constitutive explanation further posits a shared capacity causally supporting those performances. Spearman himself distinguishes establishing correlations from explaining their actual nature, without requiring that the common component be a single entity (Spearman, 1904, ch. V, §1).

Carroll's three-stratum theory, based on more than 460 factor-analytic datasets, locates narrow abilities at the bottom, broad abilities in the middle, and a general factor above them (Carroll, 1993). Schmidt and Hunter's review likewise shows stable predictive validity of general mental ability measures for job performance (Schmidt and Hunter, 1998). Neither statistical hierarchy nor predictive validity uniquely identifies the causal constitution producing those relations.

The mutualism model makes the difference clear: cognitive processes that promote one another during development can also generate positive correlations and hierarchical patterns without a single underlying general cause (van der Maas et al., 2006). If the same statistical phenomena permit different generative explanations, constituting intelligence through a real general capacity requires reasons for choosing that causal account and specifying whether the common capacity is one process or an organization of several. Cognitive-capacity research itself offers no single version. Neisser and colleagues compare psychometric, cultural, and developmental explanations; Gardner emphasizes culturally valued problem solving and products; Sternberg develops analytical, creative, and practical dimensions (Neisser et al., 1996; Gardner, 1983; Sternberg, 1985).

Application to AI adds differences between bearers. Hendrycks and colleagues organize *artificial general intelligence (AGI)* assessment using domains from human cognitive-ability theory and report uneven artificial performance across them (Hendrycks et al., 2025). This offers a way to compare coverage, but does not establish that artificial systems possess the causal constitution corresponding to human \(g\). Even similar score correlations in humans and artificial systems would leave their common capacity or functional organization to be independently established. Whether statistical generality identifies a common constitution, and whether that constitution extends beyond humans, remain definitional burdens.

### Information-processing capacities: compression, statistical learning, prediction, and search

The candidate claim here is: **a bearer possesses intelligence in virtue of capacities for discovering regularities, predicting, or solving problems within a specified range.** Compression, statistical learning, prediction, and search describe different aspects of these capacities. We must examine their respective requirements and whether these can form unified constitutive conditions.

**Defining intelligence through compression treats it as the capacity to discover and exploit regularities, representing data through compact codes.** Lossless compression must permit recovery of the original data, unlike a summary that omits details. If a model predicts subsequent symbols accurately from context, suitable coding gives high-probability data shorter representations. Delétang and colleagues apply this prediction–compression relation to contemporary language models, converting probabilistic predictions into lossless compression and using code length to examine tokenization, in-context learning, and model scale (Delétang et al., 2024). This displays the model's grasp of statistical regularities. A further definition of intelligence through compression must specify which data are compressed and how the model's own cost is counted, to distinguish general intelligence from shortening a particular class of files.

**Statistical learning and inference suggest a definition through learning regularities from limited data that apply to new situations, enabling classification, estimation, or prediction.** *Kernel methods* provide a typical implementation. A kernel function computes inner products in a feature space, allowing a learning procedure to exploit relations there without explicitly listing every feature. A kernel support vector machine, for example, can learn classification boundaries in feature space that yield nonlinear rules for the original inputs; these methods also support regression and estimation with structured data (Hofmann, Schölkopf, and Smola, 2008). Kernel functions and learning rules explain how generalization is obtained. Defining intelligence through it still requires showing why the specified task range and learning demands are necessary and sufficient.

**A prediction-based definition treats intelligence as the capacity to anticipate unknown situations and action consequences appropriately from available information.** Language models predict subsequent symbols; acting systems must also predict what follows an action. World-model research realizes the latter through learned environmental models. Hafner and colleagues' Dreamer learns environmental change and improves policies using model-generated futures, learning behaviour through prediction before actual execution (Hafner et al., 2025). Gamez proposes a stronger predictive-intelligence measure, aggregating an agent's predictive accuracy in its usual environments, using Kolmogorov complexity to weigh the complexity of predictions and perceived environments, and testing feasibility with virtual mazes and time series (Gamez, 2025). This also makes prediction a performance measure, connecting it to §4.5. Implementability in two experimental settings does not prove that complexity-adjusted predictive performance suffices to define intelligence.

**A search-based definition treats intelligence as the capacity to organize candidate solutions through knowledge and efficiently find solutions satisfying a problem's conditions.** Newell and Simon's heuristic-search hypothesis explains problem solving as generating and modifying symbol structures until solution conditions are met. Knowledge and heuristics help select promising directions; the amount of search does not itself measure intelligence (Newell and Simon, 1976, pp. 120–123). Yao and colleagues' Tree of Thoughts organizes intermediate solutions into alternative paths, with a language model generating and evaluating steps before expanding, looking ahead, or backtracking. In the Game of 24, for example, it retains alternative intermediate calculations and compares which might still reach the target (Yao et al., 2023b). Stronger theories combine prediction, search, and decision: Solomonoff constructs an inductive prior from generating-program length; Hutter combines algorithmic prediction with sequential decision; Mahoney and the Hutter Prize design compression-based evaluations; Leike and Hutter analyze computability for AIXI and different ε-optimal versions (Solomonoff, 1964; Hutter, 2005; Mahoney, 1999; Hutter Prize, 2006; Leike and Hutter, 2015b).

These studies explain how particular contributions arise. An information-processing definition still faces unity and discrimination. Kernel methods, symbolic programs, and neural networks all exploit regularities or solve problems; without shared capacity conditions beyond “processing information,” their heterogeneous implementations lack a unified constitutive basis. Conversely, a simple calculator, not ordinarily regarded as intelligent, also receives inputs, transforms numbers by rules, and produces results. If complexity, flexibility, or breadth is added to draw the boundary, those additions do the defining work, rather than information processing in general.

The question now turns to architecture: can the organization realizing these capacities provide more definite constitutive conditions? *Symbolic architecture* organizes problem solving through symbolic representations and operations (Newell and Simon, 1976); *connectionist architecture* realizes representations and capacities through interconnected processing units and their interactions, within the research tradition of *connectionism* (Rumelhart, McClelland, and the PDP Research Group, 1986).

### Symbolic architecture: what organization does general intelligent action require?

Symbolic architecture places the definition in system organization: **a bearer of general intelligent action must have symbolic processing means, and those means, suitably organized, suffice to realize general intelligent action.** Newell and Simon's physical symbol system hypothesis explicitly makes this necessary-and-sufficient claim. Sufficiency means that a sufficiently large physical symbol system can be further organized to exhibit general intelligence, not that installing a symbolic processing program already makes a system intelligent (Newell and Simon, 1976, pp. 115–116).

The *General Problem Solver (GPS)* shows how this organization becomes a program. A problem is represented by a current state, a goal state, and operators that change states. *Means–ends analysis* identifies differences, selects operators to reduce them, and makes satisfying an operator's conditions a subgoal when it cannot yet execute. Its generality lies in applying the same problem-solving organization to different tasks represented in this form; the particular states and operators still come from the task (Newell and Simon, 1963, §§7.2–7.3; 1976, pp. 122–123). Fodor and Pylyshyn appeal to the systematicity of cognition to defend structured representations and compositional relations as necessary, criticizing connectionist explanations (Fodor and Pylyshyn, 1988).

Contemporary deep learning sharpens the necessity question. Multilayer networks learn representations; large language models acquire varied task capacities through pretraining and post-training; DeepSeek-R1 demonstrates improved reasoning performance through reinforcement learning. Designers need not write out each symbolic representation and inference rule used in solving problems (LeCun, Bengio, and Hinton, 2015; Guo et al., 2025). The two organizations can also cooperate: AlphaGeometry2, in *neuro-symbolic AI*, combines a neural language model, symbolic reasoning engine, and search to improve coverage and geometry solving (Chervonyi et al., 2025).

A claim that explicit symbolic representations and rule-based inference are indispensable must specify which neural capacities still require them. A claim that learned network representations and operations already satisfy the hypothesis must identify the correspondence, rather than infer it merely from token processing or execution on digital computers. The universal necessity of explicit symbolic organization is challenged; a broadened symbol-system conception still must specify which organization suffices. Symbolic architecture therefore does not yet independently supply a universal definition of AI.

### Connectionist architecture: how neural networks organize and realize capacities

Connectionist architecture explains realization through interconnected processing units and their activity. Its constitutive direction can be reconstructed as follows: **a bearer possesses intelligence in virtue of a network organization that realizes relevant cognitive capacities through connections, weights, and activity among units.** Parallel distributed processing emphasizes both network connectivity and learned weight states. A diagram of units and connections alone does not say what the network can actually do (Rumelhart, McClelland, and the PDP Research Group, 1986).

*Deep learning* further develops representation learning: multilayer processing and backpropagation allow features at different levels of abstraction to be learned from data, reducing dependence on manually designed features and advancing vision and speech recognition (LeCun, Bengio, and Hinton, 2015). Architectures specify information organization. *Convolutional neural networks (CNNs)* use local connections and shared weights to extract features at different positions and combine them across layers, as in LeCun and colleagues' document-recognition network for character recognition (LeCun et al., 1998). *Residual networks (ResNets)* add shortcut connections so layers learn residuals relative to their inputs, easing deep optimization (He et al., 2016). Transformers use attention to organize information across sequence positions and provide the main architectural basis of contemporary large language models (Vaswani et al., 2017). Their connection to language training and external action follows in the next subsection.

The gap between architectural class and sufficient condition is especially clear here. Classifying a system as an *artificial neural network (ANN)* through its connected units and operations does not establish intelligence. Keep the architecture fixed and overwrite its parameters: the system remains an ANN while its former task capacities disappear. Distinguishing intelligent and nonintelligent instances therefore requires specifying which parameter states and capacity organization are constitutive beyond architectural membership.

Appeals to *potential* or *damage* also need independent grounds. An existing but temporarily unmanifested capacity differs from one requiring training or reorganization; the latter does not establish present intelligence. Calling a network a damaged intelligent system requires identifying the former functional organization and its damage, rather than excluding all incapable members of the class as damaged exceptions. As construction strategies, Sutton emphasizes general learning and search that exploit growing computational resources, while Marcus advocates hybrids combining learning, explicit reasoning, and cognitive models (Sutton, 2019; Marcus, 2020). Either way, architecture supplies means of realization without yet specifying which organization and states among networks constitute intelligence.

### Intentional understanding: from intrinsic understanding to the action organization of language agents

The previous subsections addressed architecture; this one concerns understanding content and organizing action. Its candidate direction is: **intelligence requires a bearer to understand what it processes and organize directed action on that basis.** One route asks whether understanding requires intrinsic intentionality and a basis in consciousness. Another examines the development from *large language models (LLMs)* to *LLM agents*, considering language capacities and the functional organization of memory, goals, plans, and skills. *Intentionality* is the aboutness or directedness of mental states (Brentano, 1874); *intention* is a commitment state concerning action; *consciousness* here primarily concerns phenomenal experience. These must not be equated.

The intrinsic-understanding route begins from Searle's Chinese room: following formal rules to manipulate symbols does not thereby amount to understanding their meaning. The mind's own intentional content differs from meaning symbols have through users' interpretations (Searle, 1980, 1983, 1992). Bender and Koller likewise distinguish linguistic form from communicative meaning and argue that learning only from form is insufficient for meaning, without further making consciousness necessary for intelligence (Bender and Koller, 2020).

Searle's *Connection Principle* explicitly links intrinsic intentionality to consciousness: intentional states present objects under particular aspects, and unconscious intentional states must in principle be accessible to consciousness (Searle, 1990). This does not require conscious deliberation accompanying every action; it requires conditions enabling the relevant intentional content to become conscious. If intelligence also requires intrinsic intentionality, a capacity for consciousness becomes its necessary basis. This chain must explain metaphysically why intrinsic understanding cannot be realized without consciousness and whether artificial systems can meet that condition. Empirically, it must face the possibility of systems possessing intelligence in a domain without satisfying the consciousness condition. The absence of confirmed consciousness in artificial systems neither directly supplies such a counterexample nor warrants excluding their intelligence without argument.

The functional route examines sustained goals and action without presupposing consciousness. Dennett's intentional stance explains and predicts behaviour by attributing beliefs and desires, without requiring internal components corresponding one-to-one to psychological vocabulary (Dennett, 1987). In design, Rao and Georgeff's *belief–desire–intention (BDI)* architecture separates information held, goals considered, and adopted commitments, enabling unfinished plans to persist and be reconsidered as circumstances change (Rao and Georgeff, 1995).

LLMs display another route to capacity formation. Autoregressive pretraining targets the next token given context; the resulting model can perform many language tasks from instructions and a few examples without changing its parameters. This temporary adaptation in context differs from parameter updating (Brown et al., 2020). Chinchilla further shows that, under a fixed compute budget, increased parameter counts require corresponding increases in training data (Hoffmann et al., 2022). To close the gap between continuing text and assisting as requested, *post-training* such as InstructGPT begins with supervised demonstrations, uses human rankings to train a reward model, and adjusts behaviour through reinforcement learning (Ouyang et al., 2022). Training preferences shape the model; they differ from Chapter 3's attribution testimony examining a particular contribution. More recently, DeepSeek-R1 uses reinforcement learning to encourage checking and strategy adjustment on verifiable tasks (Guo et al., 2025). *Test-time compute* allocates additional computation during answering to verifier-guided search and revision, with effects depending on allocation and problem difficulty (Snell et al., 2025).

Moving from LLM to LLM agent places outputs within cycles of information gathering, action, and feedback. ReAct alternates reasoning steps and actions, obtaining external information before adjusting later steps (Yao et al., 2023a). J. Ye and colleagues build tool environments with feedback and verifiable training rewards for tool-use accuracy and execution completeness, distinguishing correction within a run from parameter updates (J. Ye et al., 2026). This also reflects Chapter 3's distinction between the base model and complete coding agent as bearers. For multistep tasks, CoALA organizes language agents through working memory, long-term memory, action spaces, and decision cycles (Sumers et al., 2024). Generative Agents combine event records, retrieval, summarization, and planning for subsequent activity (Park et al., 2023). Voyager retains executable code as a Minecraft skill library, retrieving and combining skills and improving programs from execution errors without fine-tuning the underlying LLM (G. Wang et al., 2024).

These external memory, planning, and skill modules bring relevant records, constraints, and reusable methods into context, substantially improving multistep coherence and reliability. Adding them to an existing language model primarily enhances the use of existing capacities. It proves neither that their absence necessarily precludes intelligence nor that their presence guarantees it. The intrinsic route must still defend the indispensability of understanding and consciousness; the functional route explains sustained action without yet providing a universal criterion distinguishing capacity-enhancement mechanisms from constitutive conditions of intelligence.

### Embodied capacities: how body and environment participate in intelligent action

The embodied perspective locates action organization in body and physical environment: **intelligence should be understood through a bearer's capacity to organize appropriate activity in an environment through bodily conditions of perception and action.** For a robot grasping a cup, locating it is only one step. Approaching, gripping, and moving it securely also depend on arm reach, gripper shape, contact forces, and real-time feedback. The body limits possible actions and determines what information is available.

Contemporary robotics connects task understanding and bodily control along several routes. One divides high-level planning from low-level control. Multimodal models such as Gemini Robotics-ER 1.5 handle visual and spatial judgments, planning, and progress estimation, then call robot interfaces or grasping models to act, forming *agentic robotics* systems (Byrne and Xia, 2025). Decision interfaces need not generate natural language each time: Code as Policies has language models output programs calling perception and control primitives (Liang et al., 2023). GR00T N1 uses a dual architecture: a vision–language module serves as slow-reasoning *System 2* to interpret environments and instructions, while a diffusion-transformer action module serves as fast-control *System 1* generating continuous motion in real time (Bjorck et al., 2025).

A second route directly connects observation, instructions, and action through *vision-language-action models (VLAs)*. RT-2 combines vision–language training with robot trajectories, representing actions as output tokens (Brohan et al., 2023). \(\pi_0\) combines a pretrained vision–language model with flow matching, using data from multiple robot platforms to learn continuous action generation (Black et al., 2024). A third route uses consequence prediction for physical decisions. Within *Joint Embedding Predictive Architecture (JEPA)* research, V-JEPA 2-AC first learns representations from video and images, then uses robot interactions to post-train an action-conditioned world model for planning pick-and-place actions from goal images (Assran et al., 2025). *World action models (WAMs)* such as DreamZero jointly predict future video and robot actions from a video-diffusion foundation, testing closed-loop execution in new tasks and environments on real robots (S. Ye et al., 2026).

These construction routes respond to philosophical analyses of skilled action. Dreyfus emphasizes bodily skills, situations, and background against treating everyday competence uniformly as explicit rule application (Dreyfus, 1972/1992). Brooks organizes mobile-robot control in parallel activity layers directly connecting perception and environment: a lower layer avoids obstacles using sonar, another wanders, and higher layers explore farther away. They coordinate during execution without first assembling a single central world model (Brooks, 1991, §6.2). Pfeifer, Lungarella, and Iida emphasize work carried by morphology and materials themselves: passive dynamic walkers can form a gait on an appropriate slope through gravity and mechanical structure, without motors or step-by-step microprocessor control (Pfeifer, Lungarella, and Iida, 2007). This connects with the analysis of media and proficiency in earlier chapters. Stable robotic grasping concerns perception, mechanics, and control; a cooperator's experience of it as an appropriate contribution exceeding their own readiness concerns the relation among expectation, the image of another, and attribution.

Embodied research clearly explains the realization of physical tasks. Its promotion to a definition of all AI faces a scope problem. Must intelligent programming, mathematical-reasoning, or text-analysis systems also possess bodies that directly manipulate objects? Broadening the requirement to training on human embodied experience or running on physical hardware does not solve this: ordinary calculators meet the latter condition, while the former differs from a bearer's own perceptual and action capacities. Body and environment can constitute particular intelligent capacities without independently supplying a universal definition of AI.

### Summary of the material comparisons

Table 4.1 relates the proposed \(\mathcal C_\theta\) to the two burdens: what the bearer must possess, what grounds that constitution, and whether it includes intelligent instances while excluding nonintelligent ones. Necessary conditions, realization conditions, and candidate complete definitions remain distinct. Mechanism research supplies means of realization without thereby claiming a necessary-and-sufficient definition.

**Table 4.1. Proposed constitutive conditions and their main argumentative burdens.**

| Definitional direction | Constitutive conditions \(\mathcal C_\theta\): what must be possessed? | Metaphysical burden: what grounds this constitution? | Empirical burden: is it necessary and sufficient? |
|---|---|---|---|
| **General cognitive capacity** (Spearman, 1904; Carroll, 1993; van der Maas et al., 2006) | A general capacity jointly supporting reasoning, understanding, learning, and related activities, rather than merely high test scores. | Does common score variation correspond to a real shared capacity? If mutual promotion can produce correlations, how does the general factor relate to common constitution? | Can human capacity structures apply to artificial systems? Could systems lacking the same general factor still possess the relevant intelligence? |
| **Information-processing capacities** (Hofmann et al., 2008; Delétang et al., 2024; Hafner et al., 2025; Gamez, 2025; Yao et al., 2023b) | Capacities to exploit regularities in compression, learning, prediction, or search; proposals select different capacities and combinations. | Do these capacities have a common property sufficient to constitute intelligence? What unites implementations beyond being describable as information processing? | Calculators also process information. What further conditions distinguish intelligence from general computation, and are the selected capacities indispensable to all intelligence? |
| **Symbolic architecture** (Newell and Simon, 1963, 1976; Fodor and Pylyshyn, 1988; Chervonyi et al., 2025) | A system organizing symbolic representations and operations. The physical symbol system hypothesis claims necessary and sufficient means for general intelligent action. | What organizational relations make a system symbolic? Including neural networks requires explaining how their representations and operations meet the same conditions. | Do capacities realized by neural learning still depend on symbolic organization? What further organization turns the means to realize intelligence into an already possessed capacity? |
| **Connectionist architecture** (Rumelhart et al., 1986; LeCun et al., 1998; He et al., 2016; Vaswani et al., 2017) | Network organization through units, connections, weights, and activity; CNNs, ResNets, and Transformers supply different realizations. | Networks exist clearly enough, but is intelligence constituted by architecture, parameter states, or an organizational relation? Why is that property definitional? | ANNs differ in capacity: what further conditions suffice? How are potential, lack of training, and damage distinguished? Could nonneural implementations be intelligent? |
| **Intentional understanding** (Searle, 1980, 1990; Brown et al., 2020; Ouyang et al., 2022; Sumers et al., 2024) | Intrinsic-understanding approaches require the system's own intentional content, possibly grounded in consciousness; LLM and agent research offers functional explanations of language, memory, plans, and skills. | How do intrinsic understanding, intentionality, and consciousness relate, and can artificial systems possess this mental constitution? Why can or cannot functional organization equal intrinsic understanding? | Is consciousness necessary to all intelligence? Do language performance and memory or skill modules establish intelligence, or mainly improve the use of existing capacities? |
| **Embodied capacities** (Brooks, 1991; Pfeifer et al., 2007; Brohan et al., 2023; Assran et al., 2025; S. Ye et al., 2026) | Bodily perception, action, and feedback-based adjustment, concretely realized in robotics. | Is the proposed constitution one's own perception–action capacity, dependence on hardware, or borrowing human embodied experience? Why count these as the same condition? | Embodiment matters in grasping and navigation, but must programming or mathematical intelligence possess it? Does bodily interaction with an environment suffice? |

The **metaphysical burden** concerns the existence, nature, and unity of the proposed constitution: whether a statistical general factor corresponds to a common causal capacity; whether heterogeneous information processing shares a property constitutive of intelligence; and what constitutes intrinsic understanding or consciousness and whether artificial systems can possess it. Extracting a statistical factor is not discovering a common capacity; unestablished artificial consciousness is not established absence of consciousness. The **empirical burden** tests fit with instances: a system possessing the constitution without the relevant intelligence challenges sufficiency; an intelligent system without it challenges necessity. Capacity differences within ANN classes and neural learning's challenge to the necessity of explicit symbolic organization make these directions concrete. Counterexamples still require independent grounds for constitution and intelligence, rather than architectural names or a single success.

The burdens interact. Conditions must be definite enough for empirical comparison, and findings can motivate their revision. Heterogeneity alone is no refutation, nor does successful realization independently establish necessity and sufficiency. The socio-phenomenal account must likewise explain why warranted attribution constitutes intelligence and test whether its conditions omit or wrongly include instances. The next section asks how performance and measurement supply grounds, and what further responsibilities arise when they directly define intelligence.

## 4.5. Goals, measurement, and performance: comparison with instrumental approaches

Section 4.4 approached intelligence through capacities, structures, or understanding possessed. Instrumental approaches start from what a bearer can achieve: completing tasks, reaching goals, adapting to environments, or efficiently acquiring skills. This is again an organizing name for comparison; these studies need not share goals, performance standards, or conceptions of intelligence. McCarthy's connection between intelligence and the computational capacity to achieve goals in the world expresses this broad direction (McCarthy, 2007). We must distinguish how particular theories specify criteria for choice, adaptation, and learning.

> **Schema for an instrumental definition.** Retain the candidate-bearer set \(\mathcal B\) and predicate \(\operatorname{Intelligent}(x)\) from §4.4. For a particular theory \(\theta\), fix:
>
> - \(d_\theta\): the range of tasks, environments, and situations, specifying the activities and variations in conditions under which the bearer is assessed.
> - \(\kappa_\theta\): the performance criterion within that range, including resource and execution constraints, specifying what counts as meeting the requirement. It can specify goals, quality, rationality, adaptation, or learning efficiency, and can include comparative references.
>
> \(\operatorname{MeetsPerformance}(x,d_\theta,\kappa_\theta)\) means that bearer \(x\) meets criterion \(\kappa_\theta\) within range \(d_\theta\). The candidate schema for a complete definition is:
>
> \[
> \forall x\in\mathcal B\,\bigl[
> \operatorname{Intelligent}(x)
> \leftrightarrow
> \operatorname{MeetsPerformance}(x,d_\theta,\kappa_\theta)
> \bigr].
> \]
>
> That is: **a bearer possesses intelligence if and only if, within the specified range, it achieves results satisfying the theory's criterion.**

Here \(\theta\) fixes the particular theory, \(d_\theta\) identifies its range, and \(\kappa_\theta\) can expand into organized requirements. Rational action requires goals, available information and resources, and a standard for evaluating choices. Learning efficiency requires prior readiness, accessible experience and resources, and a comparison of skill acquisition. A criterion is not merely a score threshold, nor performance merely a single outcome. The biconditional states the strength of a complete-definition claim. If a study measures degrees of intelligence without specifying what degree suffices for possessing it, an added classification threshold cannot be attributed to that theory. Any threshold introduced to fit this classificatory schema must be identified as this dissertation's addition, with its further burden of justification.

Both complete definitions use a biconditional; the contrast lies in the right-hand relation. \(\operatorname{Has}\) emphasizes **capacities or organization possessed**, whereas \(\operatorname{MeetsPerformance}\) emphasizes **achievements possible within a specified range and criterion**. Embodied constitution can involve external environments, and cognitive capacities can be explained through tasks they enable. Internal versus external therefore does not distinguish the approaches.

A test probing an independently defined capacity supplies evidence. A one-way implication supplies only a necessary or a sufficient condition. The socio-phenomenal account also cares about what contributions accomplish and can therefore include an instrumental orientation. It further places community and testimony assessment within the definition: how evidence of contributions is organized into warranted attribution to a particular bearer. Other instrumental theories can also use communities and testimony. The issue is whether these are only means of obtaining performance evidence or relations constituting attributive standing.

Five groups follow: psychometric performance; decision performance under resource constraints; breadth and level across environments; adaptation and continual development through skill acquisition and improvement; and economic work performance as a definition of AGI. Goal achievement is common to several theories rather than a separate group. Each subsection specifies range and criterion, then the extent of research support. Cross-environment performance emphasizes the range of skills; development emphasizes their change with experience. The two can overlap. Connections between benchmarks and cooperative assessment, with concrete cases, follow in §§4.6–4.7.

The recurring question is what a measured result means in actual work. In code repair, all tests may pass because the defect was fixed or because the tests were weakened: the same score can accompany different contributions. Conversely, a programmer's initial grasp of a patch may be wrong, with subsequent testing exposing the error. Experience reveals how results enter work; measurement prompts testifiers to examine and revise their judgments. Both directions of correction must remain available.

### Psychometric performance: measurement and operational definition

Section 4.4 considered tests as evidence of cognitive capacities and their organization (Carroll, 1993). Here the instrumental reading is: **a bearer possesses intelligence if and only if it performs to standard within a specified range of tests.** Psychometrics fixes the range through selected language-comprehension, memory, or reasoning tasks, and specifies administration, scoring, time and prompts allowed, and normative or absolute references.

The tradition has long disagreed about scores' theoretical role. Binet and Simon assess intellectual level through a task series, making judgments answerable to examinable performance (Binet and Simon, 1905). Spearman seeks the organization behind score correlations (Spearman, 1904); Boring places what tests measure directly at the definitional centre (Boring, 1923). Wechsler retains a broader conception of the global capacity to act purposefully, think rationally, and deal effectively with the environment; tests provide evidence without exhausting its meaning (Wechsler, 1944, p. 3).

Artificial systems magnify questions about scope and score interpretation. Psychometric AI aims to build systems that perform well on established, validated tests of intelligence and mental ability (Bringsjord and Schimanski, 2003). Hernández-Orallo seeks a common basis for natural and artificial cognition extending beyond human-centred items and accommodating superhuman performance (Hernández-Orallo, 2017). Gignac and Szodorai's operational definition treats AI as an artificial system's maximal ability to use computational algorithms to complete novel standardized tasks with verifiable scoring criteria, bringing novelty, standardized administration, and scoring directly into the definition (Gignac and Szodorai, 2024).

Human tests provide ready references. Galatzer-Levy and colleagues apply the fourth edition of the Wechsler Adult Intelligence Scale to language and vision–language models, comparing verbal comprehension, working memory, and perceptual reasoning against human norms; the models perform markedly unevenly across these domains (Galatzer-Levy et al., 2024, preprint). Gignac and Ilić analyze 591 language models on HellaSwag, Winogrande, and GSM8K, construct short versions of about 60 items each, examine internal consistency, and obtain correlations of roughly 0.90 with full-version scores (Gignac and Ilić, 2025). Human norms locate comparative standing; short–full correlations show how much evaluation information can be retained with fewer items. Neither explains why the full set of selected tasks defines intelligence.

Even accurate, repeatable results leave the instrumental definition owing reasons for its indicators, scales, and references. Call this the criterion's *anchoring*. Three routes can be distinguished. The first combines **material theory and performance measurement**: the theory identifies what capacity or organization constitutes intelligence, and measurement identifies and compares it. Borsboom, Mellenbergh, and van Heerden's validity proposal, requiring that the measured attribute exist and causally affect results, describes this connection (Borsboom et al., 2004). The second combines **the socio-phenomenal account and performance measurement**: intelligence is warranted attributive standing through contributions, while measurement operationalizes contribution comparisons, testimony checks, and judgments of support. Jointly making scoring rules is not already adopting this account; the defining issue is whether warranted attributive standing enters the definition. Both routes retain measurement while giving definitional priority to the accompanying theory, sharing its central disputes and the burden of connecting it to measurement.

The third route **defines intelligence independently through performance measurement**, directly using performance within a specified range, perhaps calibrating against humans. Human proficiency supplies a comparative level, but does not explain why those activities have special definitional standing. If they are selected because they manifest a cognitive constitution or enjoy warranted attribution in practice, measurement returns to the first two routes. Without either, a scale's stable ordering still does not explain the selection of performances and scale.

This is *the trilemma of anchoring measurement*: pairing measurement with a material or socio-phenomenal theory supplies an anchor but surrenders definitional priority and inherits that theory's disputes; independent definition requires sufficient grounds for performances, scales, and references on its own. Transferring human scales to AI makes the problem concrete. Testing sexism, racism, and moral-psychology scales on 17 LLMs, Jung and colleagues find that scores do not always agree with downstream behaviour and can correlate negatively in some cases (Jung et al., 2026). This is not intelligence testing, but it reminds us to examine relations between inherited scales and target attributes or behaviours. Simply defining intelligence as performance on a prescribed scale instead requires asking whether the definition captures only the performances selected by its procedure. Since human-normed tests do not independently dissolve the anchoring problem, the next comparison turns to bounded rationality, evaluating choices relative to goals and resources rather than a particular human test battery.

### Decision performance under resource constraints: bounded rationality and bounded optimality

This direction concerns choices among alternatives, such as diagnosing faults, planning routes, or arranging inspections. As a complete definition: **a bearer possesses intelligence if and only if, in specified decision situations, it can make choices satisfying rationality requirements relative to goals, information, and resources.** The same result can arise from justified choice or luck, so the criterion concerns how choice fits the available conditions as well as outcomes.

Simon's 1955 behavioural model examines adaptation to actually available information and computational capacity: aspiration levels distinguish satisfactory from unsatisfactory options; candidates are examined in sequence, the first satisfactory one is selected, and requirements adjust with search (Simon, 1955). This *bounded rationality* allows finite search and stopping rules without assembling all candidates to find a global optimum. Finding a satisfactory option initially characterizes a feasible decision process, not a sufficient condition of intelligence. *Rational metareasoning* then treats computation itself as an evaluable action: further deliberation is worthwhile according to expected improvements in external choice relative to computational costs (Russell and Wefald, 1991).

To avoid a regress in which choosing computations requires another optimal decision at a higher level, Russell and Subramanian shift assessment to the entire program executed by a machine. *Bounded optimality* requires a program to achieve expected performance no lower than that of any other executable program on a given architecture and environment (Russell and Subramanian, 1995, §3.5, Definition 6, p. 584; see Russell, 2016, §§5–6):

\[
l_{\mathrm{opt}}
=\underset{l\in\mathcal L_M}{\operatorname{arg\,max}}\,
V(l,M,\mathcal E).
\]

Here \(M\) is the machine architecture, \(\mathcal L_M\) its executable programs, \(\mathcal E\) environments with a specified probability distribution, and \(V(l,M,\mathcal E)\) the expected cross-environment performance of program \(l\) on \(M\), under the selected utility criterion. In our schema, \(d\) is \(\mathcal E\), and \(\kappa\) requires program \(l\) to satisfy \(V(l,M,\mathcal E)\ge V(l',M,\mathcal E)\) for every \(l'\in\mathcal L_M\). The term \(l_{\mathrm{opt}}\) identifies an optimal program, possibly one of several, rather than the criterion itself. Later work develops both algorithms and cognitive models. Callaway and colleagues learn approximations to computationally difficult optimal metareasoning (Callaway et al., 2018); *resource-rational analysis* derives process models from available cognitive operations, resource costs, and task rewards, testing them against human behaviour (Lieder and Griffiths, 2020). Russell and Norvig describe rational agents as maximizing expected performance given percepts and knowledge, distinguishing limited information from limited computation (Russell and Norvig, 2020, ch. 2).

Defining intelligence through bounded optimality pressures both necessity and sufficiency. Koralus identifies *cognitive slack*: someone does not cease to be intelligent merely because, within existing resources, a small cost could improve their thinking, making optimality too strong as necessary. Conversely, lowering the requirement to a performance level admits *shallow success* produced by favourable circumstances, undermining sufficiency (Koralus, 2023, pp. 21–23). Guan considers a defence: someone originally finds a right triangle's hypotenuse by drawing and measuring, then does so faster after learning Pythagoras' theorem. If current knowledge is included among constraints, the two stages have different assessment conditions, and the slower method can remain optimal under the old conditions (Guan, 2023, §3.1). But including knowledge increases the operational burden. Comparison across people or learning stages must determine actual information, executable methods, whether the person can think of a method in time, and costs of learning or checking. Coarse constraints erase differences; very fine constraints are difficult to establish in real situations.

Thus \(\kappa\) still faces the anchoring trilemma. An independent definition must explain why optimal performance under resource constraints captures intelligence. Operationally, open environments make feasible programs and resource boundaries difficult to delimit, and invite *reward hacking* and *specification gaming* when specified rewards diverge from intended goals (Amodei et al., 2016; Lehman et al., 2020). A boat-racing agent, for instance, learns to circle reward points instead of finishing the race (Amodei et al., 2016; Lehman et al., 2020). A hypothetical repair in §3.7 that passes by weakening tests would have the same divergence. Skalse and colleagues formalize this as conflicting policy orderings under proxy and intended rewards (Skalse et al., 2022, §4.2). The necessity and sufficiency of rationality standards, the determinability of actual constraints, and the agreement of indicators with goals are this route's principal obstacles as a direct definition.

### Breadth and level across environments: range and weighting

Bounded optimality examines optimal programs on a given architecture without fixing how broad a task range they can handle. Can a coding agent effective in a familiar repository remain competent in a project with different interfaces and organization? Legg and Hutter imagine changing chess rules to contrast Kasparov's adaptation with Deep Blue's. They characterize intelligence as **an agent's capacity to achieve goals in a wide range of environments** and formalize range and weighting (Legg and Hutter, 2007a, §3.2). Retaining their notation, \(\pi\) denotes the agent, unlike Chapter 3's content-checking rule; \(\mu\) the environment; and \(r_t\) the reward at interaction \(t\):

\[
\begin{aligned}
V_\mu^\pi
&=\mathbb E_{\pi,\mu}\left[\sum_{t=1}^{\infty}r_t\right],\\
\Upsilon_U(\pi)
&=\sum_{\mu\in\mathcal E}2^{-K_U(\mu)}V_\mu^\pi.
\end{aligned}
\]

The first expression gives expected cumulative reward in one environment; the second aggregates weighted performance across environments. In our schema, \(d=\mathcal E\) includes all computable interactive environments whose total reward over an interaction sequence is nonnegative and at most \(1\). This is not limited to one occupation and includes environments requiring learning during interaction. Relative to a preselected universal reference machine \(U\), each additional bit in the shortest description complexity \(K_U(\mu)\) of an environment's generating rule halves its weight \(2^{-K_U(\mu)}\). Shorter descriptions do not mean easier or more general tasks (Legg and Hutter, 2007a, §§3.2–3.3). \(\Upsilon_U(\pi)\) measures only degree. A classificatory schema additionally requires a positive threshold \(t_U\) after fixing \(U\)—our addition, not an inherent condition of the original formula:

\[
\operatorname{MeetsPerformance}(\pi,d,\kappa)
\leftrightarrow
\Upsilon_U(\pi)\ge t_U.
\]

Kolmogorov complexity is incomputable and the environment set infinite, so practical measurement requires task sampling, finite interaction, and complexity approximation. Hernández-Orallo and Dowe propose an anytime test that can be interrupted with an approximate result, accommodating different system types and speeds (Hernández-Orallo and Dowe, 2010). Legg and Veness construct an Algorithmic IQ prototype through environment-program sampling (Legg and Veness, 2013). Sampling, interaction truncation, and approximate weights can alter rankings. More fundamentally, Leike and Hutter show that, in the universal-prior framework they analyze, changing the reference prior can make any computable policy approach the measure's maximum (Leike and Hutter, 2015a, §4).

More recent work separates breadth from level. Morris, Shane Legg, and colleagues' Levels of AGI framework uses task coverage and performance relative to humans as two dimensions, covering cognitive and metacognitive tasks, including learning new skills, rather than compressing all performance into one weighted total (Morris et al., 2024). Whether choosing \(U\) and \(t_U\), or a cognitive task set and human percentiles, these approaches concentrate anchoring on the grounds for ranges, weights, and thresholds. Risks of reward misspecification within each environment also survive aggregation.

<a id="adaptation-and-continual-development"></a>

### Adaptation and continual development: defining intelligence through skill acquisition and sustained improvement

The preceding comparisons mainly address performance under fixed conditions or environmental distributions. This one turns to capacities changing with experience. Task performance can be treated as first-order capacity, and learning or improving task capacities as second-order capacity. Assessment concerns not just scores at one time but their change and the investment required. Reconstructed as a complete definition: **a bearer possesses intelligence if and only if, within specified tasks and learning conditions, its level of skill acquisition, retention, or continual improvement meets the selected theory's performance criterion.** Three levels follow: learning indicators, Chollet's efficiency criterion, and autonomous agent improvement.

**1. From loss reduction to continual learning.** In data-based *supervised learning*, *loss reduction* is the most direct training indicator, but reduced training loss does not guarantee improved performance on unseen data (Goodfellow, Bengio, and Courville, 2016, ch. 5). Learning assessment must fix test tasks and scoring, comparing learning curves and samples, feedback, and compute required at different stages. In *continual learning*, adapting to a new interface while breaking old functions differs from preserving old functions while failing to learn the new interface; the last task's score misses the difference. Lopez-Paz and Ranzato combine accuracy with forward and backward transfer to distinguish learning new tasks from effects on existing ones (Lopez-Paz and Ranzato, 2017). Dohare and colleagues find that standard deep learning can progressively lose plasticity for new tasks in continual-learning experiments and investigate resetting a small fraction of low-use units to preserve it (Dohare et al., 2024).

Development and learning algorithms also direct attention to prior preparation. Smith and Gasser examine infant sensorimotor, social, and linguistic interactions (Smith and Gasser, 2005). Model-agnostic *meta-learning* trains across tasks to enable rapid adaptation from few new examples and gradient updates (Finn et al., 2017). Rapid later adaptation can depend on extensive earlier training. How, then, should prior preparation be distinguished from efficiency in acquiring new skills?

**2. Chollet's skill-acquisition efficiency.** If two systems reach similar performance, one using extensive preparation and training and another learning from few new experiences, should their intelligence be assessed differently? Wang's definition through environmental adaptation under insufficient knowledge and resources states the general direction (Wang, 2019, §3.2). Chollet supplies a more specific measure: **intelligence as skill-acquisition efficiency relative to priors, experience, and generalization difficulty, rather than acquired skill alone**. We use his sufficient-skill-level version and original notation (Chollet, 2019, §II.2.1, p. 39):

\[
\begin{aligned}
I_{\mathrm{IS},\mathrm{scope}}^{\theta_T}
=\underset{T\in\mathrm{scope}}{\operatorname{Avg}}
\Biggl[
\omega_T\,\theta_T
\sum_{C\in\mathrm{Cur}_T^{\theta_T}}
P_C\,
\frac{GD_{\mathrm{IS},T,C}^{\theta_T}}
{P_{\mathrm{IS},T}^{\theta_T}
 +E_{\mathrm{IS},T,C}^{\theta_T}}
\Biggr].
\end{aligned}
\]

Here \(\mathrm{IS}\) is the system, \(T\) a task, \(\mathrm{scope}\) the task set corresponding to range \(d\), and \(\operatorname{Avg}\) the average over that range. The remaining notation falls into three groups:

- \(\theta_T\) is the sufficient skill level for task \(T\); \(\omega_T\) weights its value.
- \(C\) is a curriculum, or sequence of learning experiences. \(\mathrm{Cur}_T^{\theta_T}\) contains curricula enabling the system to reach \(\theta_T\); \(P_C\) is the curriculum probability. Successful-curriculum probabilities are not renormalized to \(1\).
- \(GD_{\mathrm{IS},T,C}^{\theta_T}\) is generalization difficulty accounting for initial preparation. In the denominator, \(P_{\mathrm{IS},T}^{\theta_T}\) and \(E_{\mathrm{IS},T,C}^{\theta_T}\) are relevant prior and experiential information in an algorithmic-information sense, distinct from probability \(P_C\).

This measures efficiency in converting information into skill, not simply score divided by training time. Since \(I_{\mathrm{IS},\mathrm{scope}}^{\theta_T}\) remains a degree measure, the classificatory schema needs an additional intelligence threshold \(t_{\mathrm{acq}}\). This specifies when overall efficiency counts as intelligence, unlike the single-task skill threshold \(\theta_T\):

\[
\operatorname{MeetsPerformance}(\mathrm{IS},d,\kappa)
\leftrightarrow
I_{\mathrm{IS},\mathrm{scope}}^{\theta_T}
\ge t_{\mathrm{acq}}.
\]

The principal difficulty is the gap between theoretical quantities and evaluation. ARC supplies few examples, requires novelty to systems and developers, and lists assumed core-knowledge priors (Chollet, 2019, §III.1.1). But **ARC reports problem-solving success rates; it does not separately measure \(P\), \(E\), and \(GD\) and insert them into the formula**. Stating intended priors does not measure relevant information carried from pretraining; limiting examples in a prompt does not control earlier training experience. ARC Prize's evaluation of the 2024 o3 preview records training exposure and score differences under different inference budgets (ARC Prize, 2024). This helps interpret scores without directly measuring the formula's information quantities.

**3. Autonomous agent improvement.** Evaluation can also examine systems organizing their own improvement cycles. In *in-context learning* without weight updates, agents accumulate and revise experience from action feedback. Reflexion converts task feedback into reflective text in episodic memory for subsequent attempts (Shinn et al., 2023, §3); ACE maintains revisable contextual strategy records through generation, reflection, and curation (Q. Zhang et al., 2026, §3). Adaptation of a complete system while its base parameters remain fixed requires distinguishing the model from an agent including memory, tools, and updating procedures.

When improvement proceeds through execution, feedback, diagnosis, system modification, and retesting, *recursive self-improvement (RSI)* further asks whether achieved improvements enhance the capacity to improve itself. The Darwin Gödel Machine generates new coding agents by rewriting its code and testing modifications on benchmarks. Hyperagents puts both the task agent and the modifying agent inside an editable program, allowing the improvement method itself to change (J. Zhang et al., 2025, 2026). In robotics, EmbodiRSI constructs simulations from target deployment settings, uses execution failures to guide corrective trajectories and data collection, updates policies, and transfers them back to real robots, reporting multiple improvement rounds on restricted manipulation tasks (Lang et al., 2026). Evaluation must identify which stages the system carries autonomously and whether later progress actually benefits from earlier updates to its improvement mechanism. Section 4.8 returns to sustained recursive improvement and the definition of artificial superintelligence.

Moving from static performance to adaptation and development does not automatically resolve the anchoring trilemma; it adds burdens of establishing prior investment, retained skills, and ownership of improvement. In Chapter 3's cooperative terms, an agent helping a programmer improve a current solution establishes neither that the programmer independently acquired the method nor that the agent itself retained a durable new skill.

### Economic work performance: defining AGI through broad comparative advantage

Economic work supplies a reference close to everyday life. China's 2025 “AI+” initiative emphasizes industrial applications and human–machine collaboration, a policy direction rather than a conceptual definition (State Council, 2025). OpenAI's Charter explicitly defines AGI through economic performance: **highly autonomous systems that outperform humans at most economically valuable work** (OpenAI, 2018). In the schema, \(d\) is the range of economic work situations and \(\kappa\) the requirement for broad autonomous superiority relative to humans under specified execution conditions.

GDPval, introduced in 2025, attempts a concrete measurement: 44 occupations are selected from nine leading contributors to US GDP; professionals design tasks requiring documents, spreadsheets, and other deliverables; peer judges blindly compare model and human outputs as better, equivalent, or worse (OpenAI, 2025, “GDPval”). Its first version primarily evaluates one-shot deliverables from supplied materials, not clarification of requirements, repeated revisions, or organizational coordination in actual work. Moving from task win rates to most economic work and high autonomy requires additional grounds for representativeness, aggregation, and thresholds (OpenAI, 2025, “GDPval”).

More fundamentally, economic value can arise from factors unrelated to intelligence. A tool checking invoices in batches by fixed rules can save substantial labour costs, with returns multiplying as business volume grows, without acquiring new understanding, learning, or decision capacities. Economic work performance as a research target can orient technology toward practical needs. As a direct definition, it imports market demand, organizational conditions, and productive efficiency, obscuring what we are defining.

### Summary of the instrumental comparisons

Table 4.2 compares the five ranges \(d\), criteria \(\kappa\), and unresolved issues. These directions overlap, and not all studies propose complete definitions. Operational definitions, degree measures, and research targets retain their different strengths of claim.

**Table 4.2. Ranges, criteria, and unresolved questions for instrumental approaches.**

| Definitional direction | Range \(d\): what is examined? | Criterion \(\kappa\): how is it evaluated? | Main unresolved question |
|---|---|---|---|
| **Psychometric performance** (Binet and Simon, 1905; Boring, 1923; Gignac and Szodorai, 2024) | Selected tests under specified conditions, such as text comprehension, memory, and inference of patterns. | Prescribed scoring against a human normative level or predefined standard; the reading here defines intelligence through test performance. | Why do these items and standards define intelligence rather than merely proficiency at these tests? |
| **Decision performance under resource constraints** (Simon, 1955; Russell and Subramanian, 1995; Russell and Norvig, 2020) | Choices in diagnosis, route planning, or inspection, specifying available knowledge, resources, and alternatives. | Satisficing permits stopping at an acceptable option; bounded optimality requires no other executable program on the same machine and environments to perform better in expectation. | How are actual information, resources, and options established? Is doing best necessary for intelligence, and does it suffice? |
| **Breadth and level across environments** (Legg and Hutter, 2007a; Morris et al., 2024) | Varied tasks and environments. Legg–Hutter covers computable interactive environments with bounded total reward; Morris and colleagues cover cognitive and metacognitive tasks, including new-skill learning. | Legg–Hutter aggregates rewards weighted by environment-description complexity; this dissertation adds classification thresholds. Morris and colleagues separately compare breadth and human-relative level. | Why these environments and weights? Can finite measurements preserve the original measure's meaning, and why do totals or levels characterize intelligence? |
| **Adaptation and continual development** (Wang, 2019; Chollet, 2019; Dohare et al., 2024; J. Zhang et al., 2026) | Learning from new examples or feedback, retention during continual learning, and later improvement, specifying prior preparation and allowed experience. | Chollet compares efficiency in using relevant priors and experience to overcome generalization difficulty and acquire skill; classification thresholds are added here. Retention, transfer, and autonomous improvement have their own criteria. | How can prior preparation, new experience, and difficulty be measured? How is sustained improvement distinguished from one higher score? |
| **Economic work performance** (OpenAI, 2018; OpenAI, 2025, “GDPval”) | Actual work such as documents, spreadsheets, and professional plans. GDPval samples selected sectors and occupations; the Charter covers most economically valuable work. | The Charter requires highly autonomous outperformance across most economic work; GDPval first uses expert blind comparisons of deliverables. | Do wins on selected tasks establish broad occupational competence? Why does economically valuable performance suffice to define intelligence? |

Legg–Hutter and Chollet originally provide degree measures. The thresholds added here to fit the classificatory schema require separate defence and must not be attributed to those authors. Chollet's task-skill threshold also differs from this intelligence threshold.

All these directions face the anchoring trilemma. Combining with material or socio-phenomenal theory shares its definitional and measurement burdens; independent performance definition requires sufficient grounds for selected performances and standards. Difficulties elsewhere do not establish the socio-phenomenal account. It still must defend why warranted attributive standing constitutes intelligence. Chapter 3 analyzed the origins, qualification, checking, and support thresholds of contribution testimony. The next section connects these relations to the imitation game and contemporary assessment, explaining how concrete grounds for judgment can be organized.

## 4.6. Intellectual precedents and contemporary practices of the socio-phenomenal account

The preceding sections compared accounts of capacities, mechanisms, and achievements. We now turn to ideas and practices closer to the socio-phenomenal account. Judging machine intelligence through interaction has a clear precedent: Turing replaces the question whether machines can think with the imitation game, placing participants' judgments through questions and answers at its centre and connecting recognition of machine thinking to changes in everyday conventions and public language (Turing, 1950). This dissertation continues that direction by examining how interactive contributions form intelligence attributions and how community induction of testimony supports entitlement. The imitation game is an important precursor, though it does not state the present conditions of reflection, resonance, and testimony.

The direction also connects with contemporary assessment. Task benchmarks organize problems, execution records, and checking standards; preference evaluations collect participants' comparisons. They locate assessment in particular tasks, judges, and aggregable evidence, offering practical counterparts for this theory. We first examine continuity and differences between imitation and cooperation, then the general conditions for connecting evaluation materials to §3.6's support measure. Section 4.7 develops SWE-bench, Copilot Arena, and other cases. The purpose is to explain which earlier ideas the account continues and why they connect with contemporary cooperative evaluation.

### Turing's precedent: judging machines in interaction

The connection concerns more than allowing humans to judge machines. It concerns making that judgment a substantive question. Asking whether machines can think without specifying how to recognize thinking risks remaining at words and intuitions. Turing opens by replacing that question with a more definite game, rejecting a poll of ordinary usage as a way to settle it (Turing, 1950, p. 433). The change lets investigators specify what participants encounter, how they question, and what grounds their judgments. Its methodological importance here is that judgment about machines can be investigated through arranged encounters without first resolving every definitional dispute about thought.

Turing first constructs an *imitation game* involving a man A, a woman B, and interrogator C. Separated from the others and knowing only their labels, C asks written questions and eventually identifies which is the man and which the woman. A tries to mislead C; B helps C answer correctly. Turing then asks whether, if a machine replaces A, the interrogator will make mistakes as often as in the original game (Turing, 1950, pp. 433–434). The introduction thus moves from sex discrimination to machine participation; these steps cannot be collapsed into one set of rules.

The textual medium does substantive work. It removes appearance, voice, and other bodily clues, focusing inquiry on answers. Questions can concern many human activities, but the interrogator cannot demand actual demonstrations (Turing, 1950, pp. 434–435). Selecting a medium already affects which capacities can appear and what evidence can be used. The interrogator actively questions, compares, and follows up, rather than passively watching fixed outputs. Yet investigating a capacity through answers differs from jointly performing the activity.

The main comparison here uses the later, common three-party human–machine discrimination version.

<a id="definition-4-3"></a>

> **Definition 4.3 (The imitation game: three-party human–machine discrimination).**
>
> In this section, the *imitation game* is a written question-and-answer evaluation involving an interrogator, a human respondent, and an artificial system. The interrogator does not know the respondents' identities, can question both and follow up on answers, and finally judges which is human. The system attempts to have its answers identified as human. The result is the interrogator's identity judgment; imitation performance can be measured by the proportion of trials in which the system is selected as human.

This fixes the procedure compared here, without defining being identified as human as possessing intelligence. Jones and Bergen use this arrangement with five-minute exchanges (Jones and Bergen, 2026). Duration, prompts, and passing thresholds are specified separately by the particular protocol.

A procedure's scope is not automatically intelligence's boundary. Turing himself considers, and acknowledges the force of, the objection that machines might think differently from humans (Turing, 1950, p. 435). Moving to cooperation does not require first attributing to him the view that anything unlike a human lacks intelligence and then refuting it. We compare what identity discrimination and contribution assessment can respectively support.

**How interactive judgment addresses other minds.** Turing's response to the consciousness objection deepens this method. If confirming thought requires being the subject, the demand also blocks judgment about other people. He appeals to ordinary conventions of recognizing their thought and holds that the mysteries of consciousness need not all be solved before addressing his question (Turing, 1950, pp. 446–447). This adjusts the epistemic demand: judgment about another need not begin by directly possessing their inner experience. It neither establishes machine consciousness nor dismisses the consciousness question as nonexistent.

This connects with Chapter 3's treatment of experiential testifiers. Participation, reporting, endorsement, and responses to questioning can be examined without first metaphysically proving every reporter's phenomenal experience. The continuity has limits: Turing explains how inquiry into machine thinking can proceed; this dissertation examines which reports ground attribution and how those grounds enter community induction. Ordinary conventions about other minds do not alone entail the latter analysis, which requires Chapter 3's conditions concerning testimony's origins, content, and qualification.

**How follow-up questions turn performance into grounds.** Responding to the consciousness objection, Turing also uses an oral examination and questions about verse to distinguish understanding from rote recitation (Turing, 1950, pp. 446–447). Follow-up is the important resource: judges vary questions, request reasons, and examine relations among answers. Grounds thus include responses to objections and new demands, not just an isolated product. This resembles our checking process: an affirmative report can acquire concrete support under questioning or reveal misattribution, exaggerated scope, or insufficient grounds. The common point is that interaction can develop evidence, not that sustaining conversation satisfies every condition of attribution.

**How public recognition enters.** Turing anticipates changes in language and educated opinion such that talk of machines thinking no longer immediately meets contradiction (Turing, 1950, p. 442). This extends the issue to shared naming and acceptance. His initial rejection of polling, however, prevents reading it as majority usage guaranteeing warrant. Distinguishing actual acceptance from warranted intelligence standing asks what contributions and testimony support changing public language. Popularity cannot replace those grounds.

The precedent is therefore a connected set of moves: locating questions in participatory, interrogable interaction; not starting from direct inspection of others' consciousness; and attending to recognition conventions in shared practice. Describing this as approaching intelligence through others' performance and judgment relations is this dissertation's interpretation, not a claim that Turing already formulated the socio-phenomenal account. His protocol primarily organizes identity discrimination; ours analyzes attribution of cooperative contributions and community induction of testimony. Shared materials of judgment and exchange do not make the criteria identical.

Further work on interaction, judges, and judgment content also supplies precedents. Harnad's Total Turing Test extends scope to actual interactions with objects and people without guaranteeing mentality (Harnad, 1991). Feigenbaum has domain experts ask questions, seek explanations, and assess performance in professional practice (Feigenbaum, 2003, p. 36). The Lovelace test concerns products whose generation designers cannot explain; Riedl's successor organizes creative challenges through evaluator-specified constraints (Bringsjord, Bello, and Ferrucci, 2001; Riedl, 2014). Their aims differ, but they respectively attend to actual interaction, evaluative qualification, and concrete products. The socio-phenomenal account asks how these elements connect as grounds for attribution to a bearer.

**Limits of imitation as a criterion.** Interaction and questioning remain valuable, while human–machine discrimination deserves further scrutiny. Recognizing a system as a machine does not prevent recognizing its intelligence; identifying it as human does not establish the understanding and guidance credited to it. In Chapter 3's Go and coding cases, participants know they encounter artificial systems, yet attribute intelligence when systems propose directions they had not conceived and examination confirms their usefulness. These attributions require neither concealed identity nor humanlike action. Turing notes that excessively fast and accurate arithmetic could expose a machine, requiring deliberate errors (Turing, 1950, p. 448). An advantage harmful to imitation can support recognition of a cooperative contribution.

We therefore retain interactive judgment while concentrating on cooperative experience: what participants were ready to do, what another carries, how its direction misaligns with their expectations, and why it is experienced as appropriate advancement. Judgment concerns contributions in relation to participants' activity, without centring human resemblance. This identifies limits of the imitation procedure as an intelligence criterion, not the entirety of Turing's position. Cooperative impressions must still pass through reports, checks, and community induction to support warranted titles.

### From identity discrimination to contribution judgment: the cooperation game

Cooperative assessment takes participants' expectations, realizable will, and existing readiness as references, asking how another's contribution enters work and why its understanding and guidance are attributable to that other. Interrogators already participate by questioning, following up, and interpreting; conversation can itself be a cooperative domain. What changes is the content judged: contribution and its grounds replace human identity. Human or model performance can remain comparative references, but their role is to help assess contributions, not demand imitation.

Aggregation must then extend from individual interaction to scoped communal grounds. Chapter 3 requires identifying reporters, occurrences, and bearers; identifying the domain; checking attributed content; and considering different testimonies' weight. Imitation games can also aggregate many interrogators. What is added here is analysis of what is aggregated and why, rather than simply more participants. Induction supports a judgment about a particular bearer in a particular domain.

These differences can be realized in a cooperation game. Participants start from their work: what they expect to achieve, how they were ready to unfold their will, and which realization or improvement they entrust to the system.

<a id="definition-4-4"></a>

> **Definition 4.4 (The cooperation game).**
>
> The *cooperation game* is a practice organized around concrete work, examining how another's contribution enters one's own reflection, forms an impression of intelligence originating, and becomes a basis for attribution. It is called a game because simulated cooperation can also be arranged for evaluation, obtaining experiential testimony for intelligence attribution and community induction without directly undertaking real production. Starting from their self-image, participants ask four connected questions:
>
> 1. **What was carried?** Which transformations in one's reflection did the other realize? This can continue a prepared operation or carry the work of finding, comparing, and improving methods.
> 2. **What direction appeared?** How are the relevant expectation and will attributed to the other, and where do they misalign with one's original readiness? Different steps or unexpected results require this analysis before they can be understood as another's guidance.
> 3. **How did one follow or choose?** How did the participant respond, enter resonance in some aspects, and continue independently judging, rejecting, or adjusting in others?
> 4. **What comparison grounds attribution?** In which aspects did the direction supply appropriate expectations or possibilities of realization previously beyond the participant's grasp? What materials support the judgment, and where does its scope end?
>
> These questions organize inquiry into attribution and its necessary experiential conditions. The checklist itself is not a sufficient procedure for forming an impression or making a correct attribution. Answers entering community judgment still require identification of report origins, qualification assessment, content checks, and induction under §§3.5–3.6.

In Chapter 3's repair, a programmer initially plans to change a local parser, while the agent traces several entry points and proposes unified handling. It may carry code changes and the work of improving the current repair. She must explain how she understands and tests the proposal and whether the agent still organizes the next step. If she learns to guide the process independently, her readiness changes. If she can only request, examine, and follow it, its organization may still depend on the other. Both changes can be valuable, but the latter cannot be recorded directly as increased independent proficiency.

Likewise, repeating an already prepared patch can support reliability; a novel proposal that fails inspection may show only a different direction. These episodes need not revoke an existing attribution, but neither substitution nor novelty alone explains an impression of intelligence originating on this occasion. The cooperation game preserves the differences and permits revision of initial favour. For testimony assessment, report content, endorsement, and checking are examinable; assessment does not require first proving that every experiential reporter has phenomenal experience.

The change must still face objections to behavioural assessment. Block's stored-reply argument proposes that lookup processes could sustain appropriate conversation, leaving its sufficiency for intelligence in question (Block, 1981). We examine contribution, origin, and attributed scope and permit mechanistic evidence to correct judgment, without claiming to settle every sufficiency problem. Both lookup implementation and test success require interpretation in relation to the contribution carried.

A harder test need not have a clearer interpretation. Shieber's criticism of early Loebner competitions and discussion of Eugene Goostman require distinguishing procedural success from the intelligence claimed on its basis (Shieber, 1994; Warwick and Shah, 2016). The cooperation game shares this responsibility. Its questions start the construction of an assessment; whether they reliably elicit, distinguish, and check the relevant content remains to be tested through concrete procedures.


<figure class="plate" id="fig-4.2">
<img src="../figures/en/fig-4.2.svg" width="2200" height="1415" alt="Figure 4.2. From Turing’s imitation game to the cooperation game: what a superhuman advantage does under different procedures">
<figcaption><span class="fignum">Figure 4.2</span> From Turing’s imitation game to the cooperation game: what a superhuman advantage does under different procedures</figcaption>
</figure>

### Task benchmarks and preference evaluations: their closer relation to cooperative assessment

Many contemporary benchmarks are more directly related to cooperative assessment than to identity discrimination. Repair tasks ask whether a specified problem is solved; preference evaluation asks which answer or suggestion better fits a current need. They generally do not require systems to be mistaken for humans. Their emphasis on task performance, contributions, and comparison is the principal reason for moving from imitation to cooperation.

The relation varies. HumanEval provides tested coding problems, SWE-bench constructs tasks from repository issues and repairs, and MMLU organizes multidisciplinary questions (Chen et al., 2021; Jimenez et al., 2024; Hendrycks et al., 2021). They clarify tasks and standards, but static questions do not thereby contain complete cooperation. SWE-bench's links among code states, changes, and tests facilitate examining what work the system carried. Copilot Arena moves comparison into developers' editing environments so their choices enter evaluation directly (Chi et al., 2025). From specifying tasks, through examining contributions, to comparing them within work, progressively closer relations emerge without making all benchmarks the same practice.

The organization of evidence also connects them: tasks and constraints specify expectations; execution records locate performances; tests, reviews, and choices supply judgments; aggregation across tasks or participants supports broader assessment. We analyze these through domains, bearers, content checks, and testimony weighting. Existing practices need not use our terminology to supply material. Interpreting results as attribution grounds still requires linking reports, contributions, and objects of judgment.

Real-work tasks improve relevance and more disciplines widen coverage, but neither independently supplies a complete criterion of general intelligence. Raji and colleagues criticize broad benchmarks as proxies for an unspecified larger construct (Raji et al., 2021). Assessment must state which domain, contribution, and extent of attribution it supports. Training memorization and overfitting sharpen the demand: H. Zhang and colleagues compare fresh arithmetic with existing benchmarks, finding overfitting signs in some model families and much less in the strongest models examined (H. Zhang et al., 2024). Updated, private, or dynamically generated tasks address that defect, but do not answer whether practitioners recognize the contribution. Continued-use reports and renewed benchmark tests must check each other.

### From evaluation materials to community support: operational settings

Task results and choices need organization and aggregation to support judgments beyond individual performances. Following §3.6, fix community, bearer, domain, and the current material. With nonnegative weights and a strictly positive denominator, support is:

\[
\operatorname{support}\bigl(c,\operatorname{entitlement}(b,\mathrm{Intelligence})\bigr)
=\frac{\sum_{i\in\mathcal I_+}w_i}
{\sum_{i\in\mathcal I_{\mathrm{fit}}}w_i}.
\]

The relevant subset \(\mathcal I_{\mathrm{fit}}\) retains reports related to object and domain, including negative and reserved judgments. The affirmative subset \(\mathcal I_+\) additionally requires affirmative attribution, qualified reporting, and the six content checks within the same testimony of cooperation and image pair. Operationalization must specify domain \(d\), checking rule \(\pi\), weights \(w\), and \(\operatorname{threshold}\) in advance, provide reviewable identification criteria for occurrence identity, image content, domain fit, and reporter qualification, and publish these with results. Human references, existing models, or practically acceptable standards can calibrate thresholds, but their appropriateness to the domain needs explanation. The ratio records only the share of affirmative grounds under the assessment scheme, not the probability that the bearer is intelligent or its degree of intelligence. Section 3.7 began relating benchmark scores and support; §4.7 develops the coding benchmarks.

### Assessment purposes and the test of actual work

Meaning depends on assessment purpose. Nilsson proposes an employment test measuring the share of jobs machines can acceptably perform instead of a Turing test (Nilsson, 2005). CAPTCHA serves security by distinguishing humans from machines (von Ahn et al., 2003; Searles et al., 2023). Identity discrimination and work contribution answer different questions. Even within work assessment, offline scores and actual use can diverge. Jain describes Cursor combining offline evaluation with controlled analyses of actual online use because outputs judged correct by a grader can be worse in developers' work (Jain, 2026). Conversely, subjective judgments require external calibration: METR finds experienced open-source developers' perceived speedups opposite in direction to measured time, while its later account notes sample-selection and timing limitations on newer results (Becker et al., 2025; METR, 2026). Benchmark results and cooperative reports thus check one another, prompting reconsideration of domain boundaries and checking rules.

### Summary: intellectual continuity and practical connections

This section continues Turing's approach through interactive judgment, shifts the emphasis to cooperative contributions, and specifies general conditions for evaluation material to enter community induction. The next section begins with judgments of thinking and understanding in early computing and ELIZA, then moves to coding, competition, clinical research, and everyday use: how do these materials show attributions forming and changing, and how does participant feedback support, limit, or revise communal intelligence titles?

## 4.7. From cooperative evaluation to intelligence titles: cases for the socio-phenomenal account

The preceding section proposed the cooperation game and requirements for operationalizing community induction. We begin from a change already underway: systems called AI by developers, users, or the public perform work previously carried by people, including editing code, selecting Go moves, identifying images, and driving. Completing work, receiving the AI label, and gaining warranted recognition of intelligence are different. The cases trace how these achievements enter actual judgments, rather than first declaring systems intelligent and selecting performances to illustrate a definition.

Each group has three tasks. First, reconstruct the history of judgment: what the system carried, who claimed what capacities or intelligence after which encounters and comparisons, and how later use, disputes, and failures changed those judgments. Second, compare this history with theoretical expectations: did recognition arise through identifiable contributions, guidance beyond existing readiness, and public checking; did attribution divide or change when origin, scope, or reliability was challenged? Third, examine how to adapt the theory: identifying bearers, organizing reports, checking contributions and counterevidence, determining how far §3.6's ratio applies, and whether conditions need amendment.

“Theoretical expectations” here are drawn from the analysis and tested retrospectively against historical material, not predictions claimed to have preceded the events. The account both explains why actual recognition develops around contributions and their experience and specifies which recognition is warranted. These claims need separate testing. Promotion or prestige can create unwarranted titles, and communities can refuse correction; historical facts cannot be discarded because judgments fail our conditions. Conversely, if well-grounded intelligence judgments repeatedly resist explanation through this experiential and testimonial route, the account's own scope is under examination.

Early computing and ELIZA explicitly concern thinking, understanding, and intelligence labels, highlighting formation and change. Go's creativity attributions and continuing study, professional radiological review, and feedback in programming, driving, and patrol supply cooperative records of differing depth. None supplies a complete testimony set, weights, and thresholds. We must identify actual judgments and grounds before deciding which changes fit the theory and which remain unsupported.

**Common inclusion rules.** Write §3.6's support ratio as \(S\): relevant reports form the denominator, checked affirmative attributions the numerator. Fix bearer \(b\), community \(c\), domain \(d\), and relational period \(t\), identify the change, then decide how materials enter.

- **Correction of an earlier judgment:** if new material defeats an old report's affirmative grounds, it leaves the numerator. Identifiable relevant content applicable to the period remains in the denominator. New qualified adverse reports also enter the denominator, without double-counting dependent material. The original judgment of \(E\) may have been mistaken.
- **Relational change after concession:** if members, through concession (see §4.8, [Definition 4.6](#definition-4-6)), have stably eliminated the relevant misalignment, reports establishing only the old relation leave both current numerator and denominator. Reports confirming current alignment enter only the denominator. Past contributions can remain genuine without supporting current attribution in the same aspect. Members need not perform independently, nor must the machine cease carrying the work.
- **Domain expansion:** if \(d_0\subseteq d_1\), applicable old reports remain; relevant new-task reports enter the denominator, and qualified affirmatives the numerator. Failure to support broader \(E(c,b,d_1)\) does not automatically negate \(E(c,b,d_0)\). Difficult tasks already covered by the original claim test its old range; they cannot retrospectively be called expansion.
- **System updates or accumulating evidence:** versions must be separately identified, and cross-version evidence needs grounds for applicability. New evidence about the same object strengthens or weakens support according to content and source dependence. Neither change automatically means the old judgment was wrong or participants have conceded.

Two adjustments can be contrasted formally. Let original affirmative weight be \(A\), relevant total weight \(W\), old affirmative weight applicable only to the past and removed from both after checking concession \(R\), new current affirmative weight \(P\), and adverse weight confirming present disappearance of misalignment \(V\). With other material and weights unchanged and no duplicate counting:

\[
S_{\text{current}}=\frac{A-R+P}{W-R+P+V}.
\]

For domain expansion, let \(a,v\) respectively denote affirmative and total new-task report weights. If old material remains applicable and the weighting scale is unchanged:

\[
S_{d_0}=\frac{A}{W},\qquad S_{d_1}=\frac{A+a}{W+v},\qquad
S_{d_1}<S_{d_0}\ \Longleftrightarrow\ \frac{a}{v}<\frac{A}{W}.
\]

All effective denominators must be positive, weights nonnegative, and \(0\le R\le A\le W\); the expansion comparison requires \(W,v>0\) and \(0\le a\le v\). Expansion need not reduce support; absence of testimony on new tasks is not a failure vote. If bearer, community, or period also changes, address those changes before using the expansion formula.

Support below threshold means this scheme cannot support the title. Meeting threshold still requires the remaining checks and coverage. If grounds have actually disappeared within the current scope, current \(E\) no longer holds. If current material is merely missing and the effective denominator is zero, judgment should be suspended, not recorded as zero support or proven \(\neg E\). The cases below examine changes, materials, and consequences without directly treating functional scores, preference votes, or permission to operate as intelligence testimony, or inventing unavailable weights.

### Early computing: why might calculating machines cease to be called AI?

Machines taking over complex calculations formerly performed by people could appear to carry thinking itself. If this once made them seem intelligent, why are similar capacities, now familiar computing functions, often no longer called AI? The theory must explain two connected changes. Through concession, members can incorporate machine calculation into expectation and will, stabilizing cooperation; on that basis, communities can demand contributions across wider domains. Alignment within an existing relation and expansion of attributed scope cannot both be explained merely as humans learning to perform the machine's work independently. Nor can the question be answered by defining calculation in advance as mere substitution. Before electronic computers were widespread, large calculations were performed by organized human workforces. NIST's history records about 450 computers at the Mathematical Tables Project's peak (Grier, 2005; NIST, n.d.). Machine reliability and speed acquired checkable records. A 1950 National Bureau of Standards report tested SEAC with number-theoretic problems having known or checkable answers to examine faults and rounding errors, and compared SEAC, ENIAC, and EDSAC speeds (National Bureau of Standards, 1950, p. 31). These established performance, while interpretations of the contribution differed.

Berkeley's 1949 *Giant Brains, or Machines That Think* connects information processing, calculation, and help in obtaining new knowledge to thinking (Berkeley, 1949, preface). Earlier, Bush distinguishes judgment in selecting data and methods from repetitive execution once a method is fixed, assigning the latter to mechanical assistance (Bush, 1945, §§3–4). One interpretation credits thought because machines help obtain previously inaccessible results; another treats them as substituting for execution of human-specified processes. The objects and scopes differ, and Bush was not responding to Berkeley's later book. These materials initially record differing reasons for judgment.

The account first predicts a process of approaching the other-image through concession. “Catching up” means expecting what the other expects and willing its readiness: members understand what contribution the machine will supply and incorporate dependable machine preparation into their action. A previously unfamiliar contribution becomes something they can anticipate, call upon, and continue from. Researchers can organize inquiries around machine calculations without matching their speed or even completing the entire calculation unaided. Machines still calculate; members change how cooperation enters their self-image. Habitual button pressing alone does not prove alignment, but alignment does not require freedom from cooperation.

Stable cooperation can lead to another change. Once calculation is dependable, communities may turn to framing problems, selecting models, interpreting results, or planning later action, expecting understanding and guidance in these wider domains. Old calculation contributions persist but may not support new capacity claims. Under §3.6, expansion changes which reports \(\operatorname{DomainFit}\) selects. If new-task reports support attribution less strongly, aggregate support can fall below what a wider title requires. Section 4.9 develops the conditions. Humans need not match the machine's independent capacity: they can still rely on calculation while finding calculation alone insufficient for current cooperative demands.

Two possible title changes emerge. Formerly unfamiliar calculation enters researchers' expectations and will through concession, making earlier affirmatives inapplicable to the present. Alternatively, stabilized calculation prompts demands for problem understanding, model choice, and planning that old testimony cannot independently support. The first can reduce current support within the original scope; the second tests an enlarged scope. Neither implies deteriorating calculation.

The materials record Berkeley's and Bush's different interpretations and Tesler's account of labels shifting after success (Tesler, n.d.). They do not form one community's continuous history of withdrawal. Confirming the concession route requires records of how researchers anticipated and called upon the same contribution before and after. Merely demanding more does not negate \(E\) in the original range.

### ELIZA: how interactive attributions of understanding are revised

Weizenbaum developed ELIZA at MIT in the 1960s; it is commonly regarded as the first chatbot (Lane et al., 2025). His 1966 paper describes replies generated through keyword recognition, decomposition, and reassembly rules. A script imitating a Rogerian psychotherapist was particularly suited to turning users' statements into questions (Weizenbaum, 1966). The case examines how understanding is attributed in interaction and revised through later conversation and explanation of mechanisms. It requires separating feeling understood, a system's actually supplying warranted understanding and guidance, and later learning how the program works. The first does not automatically prove intelligence; the last does not automatically defeat existing contributions. Cooperative testimony and its checking determine whether attribution survives. This makes ELIZA relevant to contemporary dialogue systems without assuming equal capacities.

Weizenbaum later records his secretary asking him to leave while she talked with the program, reflecting on users' rapid involvement and anthropomorphism (Weizenbaum, 1976, pp. 6–7). This suggests how initial attribution can grow from an interaction worth continuing privately. But the reaction does not specify which reply changed her understanding of her circumstances, so it is not yet complete affirmative testimony. Further reports explaining how particular replies supplied appropriate, previously unprepared directions would furnish content to collect and check. Interpreting the involvement as misrecognition also needs evidence about the particular contribution.

The 1966 opening describes another change: observers initially marvel, then, once the mechanism is explained and they feel they could write it themselves, remove the program from the category of intelligence. Weizenbaum explicitly identifies producing that reassessment as one purpose of the paper (Weizenbaum, 1966, p. 36). This relates to the process of approaching another's image, but does not alone prove the former misalignment has disappeared. Understanding sentence-generation mechanisms is not yet incorporating the displayed expectation and realizable will into one's self-image. Such alignment can form through further conversation without requiring independent access to the same understanding outside the program.

Two explanations must be distinguished. If later dialogue and record comparison show that understanding previously credited to the program never occurred, support for the original attribution is undermined and past \(E\) may never have held. One later failed conversation, however, cannot erase genuinely warranted earlier local contributions. If earlier questions really produced new understanding, and users later incorporate that guidance through concession, the contribution was real while the relation changed. Current support can decline, even to the loss of current \(E\), while conversation remains useful and continues.

The secretary's request shows involvement; changed labels after mechanism explanation show evaluative change. Neither establishes whether a particular contribution was illusory or whether relevant misalignment stably disappeared. ELIZA therefore tests the distinction between correcting misrecognition and relational change through concession. Mechanism explanation or a changed label alone cannot establish a warranted withdrawal of title.

### Programming systems: from “AI pair programmer” to developers' judgments

GitHub introduced Copilot's 2021 technical preview as an “AI pair programmer,” offering lines or functions from current code and help in finding solutions, writing tests, and exploring interfaces (Friedman, 2021). This was a developer's role and capacity claim, not independent user-community recognition. Observing 20 participants, Barke, James, and Polikarpova distinguish acceleration when developers know their next step from exploration when they do not (Barke, James, and Polikarpova, 2022, abstract). Exploration involves forming the next approach rather than merely writing already prepared code, but this researcher characterization is not complete intelligence-attribution testimony from every participant.

As discussed in §3.7, before-and-after subjective efficiency judgments can also diverge from measured performance. METR's study had 16 experienced open-source developers perform 246 tasks in familiar projects. They expected AI to make them 24% faster and afterwards still estimated a 20% speedup, while tasks allowing AI actually took 19% longer (Becker et al., 2025). The study tracks efficiency judgments, not direct judgments of intelligence, and concerns those tools, people, and tasks. It does not show correct recognition naturally following use; it requires separating experienced impressions from checked grounds.

The theory must accept a substantive consequence: lower overall efficiency can coexist with intelligence. A developer may receive understanding, diagnosis, or exploratory contributions beyond current readiness while waiting, reviewing, or integrating slows the whole task. These are possible mechanisms requiring investigation, not established explanations of METR's result. If contributions and testimony satisfy the account's conditions and \(E\) holds, then \(E\rightarrow I\) requires recognizing intelligence in that domain despite reduced overall efficiency. A relational definition cannot quietly add net speedup as necessary when efficiency results become unfavourable.

METR corrects sample-level efficiency judgments, not a measured intelligence-support ratio. Only an attribution based entirely on erroneous perceived speedup loses its grounds through that correction. Independently warranted understanding or guidance is not cancelled by greater total time. “Finishing faster” and “receiving a new direction” need separate checks. Measured slowdown does not directly lower \(E\), nor does continued willingness to use prove disappearance of misalignment.

Assessment also records the task expansion discussed in §§3.7 and 4.6: from HumanEval's function-level completion \(d_0\) (Chen et al., 2021) to SWE-bench's repository diagnosis and modification and Copilot Arena's choices among editing suggestions \(d_1\) (Jimenez et al., 2024; Chi et al., 2025). Local completion testimony alone cannot support broader work attribution, and results from different benchmarks and systems cannot be combined as one bearer's changing support. These benchmarks already assess work actually carried and materials for comparison, but whether a test pass or selected suggestion constitutes appropriate advancement beyond prior readiness still requires concrete reports. The two interpretations below examine when existing indicators connect to attribution checks and where they can diverge.

> **Benchmark interpretation 1: SWE-bench—organizing contribution evidence through repair tasks**
>
> SWE-bench constructs tasks from real repository issues and repairs, asking systems to change fixed code states and testing the results (Jimenez et al., 2024). Let \(\mathcal T_{\mathrm{SWE}}\) be the scored task set, distinct from the earlier candidate-bearer set \(\mathcal B\), and \(r_i\in\{0,1\}\) indicate passing. The resolution rate is \(\operatorname{score}_{\mathrm{SWE}}=\frac{1}{|\mathcal T_{\mathrm{SWE}}|}\sum_{i\in\mathcal T_{\mathrm{SWE}}}r_i\). Taking \(\mathcal T_{\mathrm{SWE}}\) as relevant testimony \(\mathcal I_{\mathrm{fit}}\), passing tasks \(\{i\mid r_i=1\}\) as \(\mathcal I_+\), and equal weights would make support arithmetically equal the resolution rate. **The substantive question is not how to compute the ratio, but what warrants correspondence between scored tasks and checked affirmative testimony, and when it fails.**
>
> Under §3.6, the passing subset \(\{i\mid r_i=1\}\) and \(\mathcal I_+\) can diverge in at least three real evaluation problems:
>
> 1. **Contamination and memorized reproduction undermine originating advancement.** If test items or historical patches entered training, \(r_i=1\) may reproduce an answer rather than diagnose the current fault, failing the checks for misalignment and partial superiority within the same experiential account.
> 2. **Narrow tests and opportunistic patches undermine understanding of the other's function.** Tests need not cover all problem boundaries. Hardcoding or bypassing checks can produce \(r_i=1\) without fixing the defect. SWE-bench Verified's human review of issue descriptions and test solvability (SWE-bench, n.d.), and OpenAI's later cessation of reporting the score after audits of flawed tests and contamination discussed in §3.7, show why green tests are not automatically qualified affirmative testimony.
> 3. **External scaffolding can separate the assessed occurrence from the named bearer.** Submissions often include prompts, retries, or selection among multiple samples. Attributing their resolution rate directly to a bare model without fixing the full agent configuration violates the occurrence–bearer identity condition.
>
> Only after excluding leakage, establishing that tests adequately represent repair, and identifying the system configuration actually carrying the transformation can resolution rate approximate support in this bounded domain. A historical human reference patch is also not a human baseline measured under the same protocol.

> **Benchmark interpretation 2: Copilot Arena—organizing affirmative grounds through participant choices**
>
> Chatbot Arena collects comparisons of anonymous answers; Copilot Arena places choices within code editing (Chiang et al., 2024; Chi et al., 2025). Developers see completions from two models and select one for their work. Aggregated choices yield rankings different from existing evaluations, with preferences varying by task category (Chi et al., 2025). Actual judgments and aggregation thus connect model assessment to suggestions in current tasks.
>
> The connection is that participant choices directly ground evaluation, while task-dependent preferences support domain-relative recognition. Relative preference is not yet complete intelligence attribution. It can inform partial-superiority analysis, but whether it concerns appropriate guidance beyond one's readiness depends on the reasons for choosing. Not selecting another system does not deny its intelligence.
>
> Let \(\mathcal M_b\) index comparable trials for system \(b\), and \(y_i(b)\in\{0,1\}\) indicate whether it was selected. With ties and invalid votes handled in advance, nonnegative weights, and positive total weight:
>
> \[
> \operatorname{choice\_share}(b)
> =\frac{\sum_{i\in\mathcal M_b}w_i y_i(b)}
> {\sum_{i\in\mathcal M_b}w_i}.
> \]
>
> \(\operatorname{choice\_share}(b)\) has the form of support, but equality with \(\operatorname{support}\) requires identifying \(\mathcal M_b\) with \(\mathcal I_{\mathrm{fit}}\) and explaining which choices, together with qualification, affirmative attribution, and six checks on the same experiential account, constitute \(\mathcal I_+\). Arena's Bradley–Terry ranking need not be forced into a support-ratio interpretation. Cross-evaluation comparisons must control opponent distributions and task differences. Vote-manipulation research also shows that statistical aggregation does not remove checks on qualification, provenance, and duplicate weighting (Min et al., 2025).

Programming material mainly supports correction and task expansion: repair review checks original contributions, while Cursor's cross-file, tool-using, multistep work raises breadth requirements (Jain, 2026). It is not yet a record of one developer stably eliminating misalignment through concession. Loss of \(E\) in an original domain differs from gaining support for a wider domain. Go adds public recognition of strength and continued study through programs.

### Go: recognition through competition and review

Computer Go begins as a problem of selecting moves and evaluating positions. Rules and outcomes are clear, yet numerous candidates and continuations make exhaustive search impractical. Strong pre-AlphaGo programs used Monte Carlo tree search to estimate position values through simulated continuations. DeepMind's AlphaGo combines search with deep networks, learning move selection from human games, improving policies through self-play, and predicting positions' winning prospects (Silver et al., 2016). This continues computer-Go research while distinguishing what was learned from how well the system actually plays.

Researchers therefore evaluated at different levels: held-out human games test move-prediction accuracy, while actual matches test playing strength. Existing programs serve as benchmarks through specified repeated matches, win records, and Elo ratings. AlphaGo then faced professional human play, winning all five official games against European champion Fan Hui in 2015, with results published in 2016 (Silver et al., 2016; Silver and Hassabis, 2016). Predicting human moves, beating programs, and beating professionals provide different performance grounds.

Public matches with Lee Sedol in 2016 and Ke Jie in 2017 brought performances into professional judgment, commentary, and review. Later study with programs such as KataGo extends assessment into daily training (§3.3; Paulk, 2017; MIT Technology Review, 2026). This motivates the case: how do research tests, program comparisons, human matches, and continued use become contribution judgments players can explain, examine, and share? Win rates and ratings identify who wins more; review and use reports explain why players attribute understanding and guidance and continue recognizing Go intelligence.

Both competition and study involve forming, revising, and understanding the program's other-image. Lee Sedol's retrospective testimony on DeepMind's project page describes initially seeing AlphaGo as probability calculation and changing his view to recognize creativity after encountering its moves (Google DeepMind, n.d.). It links prior belief, performance, and later attribution. Reports of Shin Jin-seo studying daily with KataGo and asking why it selects a “blue spot” show active approaches to judgments initially beyond his readiness (MIT Technology Review, 2026). Attribution concerns more than automatic move execution: the opponent's strategy, choices, and responses form an intelligible image of another. Unfamiliar moves misalign with current readiness; review and continuations confirm superiority in some aspects; analysis, questions, and trying new play gradually incorporate formerly external understanding into the player's preparation. Formal competition and delegated analysis have different purposes but can both unfold this process. Move 37 and the fourth-game mistake discussed in §3.3 also show that misalignment does not guarantee superiority: understanding requires checking through outcomes, records, and concrete variations.

Use reports and public evaluations show that some professionals treat programs as sources of Go understanding and guidance. Kim Chae-young comments on programs' level of thought; Lee Sedol speaks at retirement of an unbeatable entity; Ke Jie calls AlphaGo a “Go god” after losing (MIT Technology Review, 2026; Yonhap News Agency, 2019; Paulk, 2017). Together with matches, review, and sustained study, these more directly support the account: recognition forms around checkable strength and its practical effects, entering professional exchange through public reports. Attribution can concern different levels. Product or model-version judgments require separate AlphaGo and KataGo aggregates. Judgments of an implemented class of Go AI can treat them as instances of one category-level bearer. For example, define category \(K\) in advance as Go systems combining deep networks, Monte Carlo tree search, and self-play reinforcement learning after a specified training process. Their training methods differ, but AlphaGo and KataGo can supply instances within that range (Silver et al., 2016; Wu, 2019). The title then belongs to a technological category supported by implementations, not two products treated as identical. Category membership, training stage, and runtime resources must be specified beforehand and coverage examined, without selecting only successes or distributing category recognition unconditionally to every untested model.

Go raises a particular qualification issue. Matches supply checkable strength; review identifies understanding and guidance beyond prior preparation. Strong players recognize deeper variations and stronger objections, potentially warranting greater report weights. One candidate adaptation is \(w_i=q_i f(r_i)\), where \(r_i\) is the testifier's Elo in a comparable system, \(q_i\geq0\) reflects independence, informational depth, and domain coverage, and \(f\) is a prespecified positive increasing function. This is a proposal to test, not the program's Elo redescribed as intelligence support or a claim that professionals already confer titles through this formula.

For the technological category, take \(b=K\) and retain the instance and conditions of each report. Category induction needs common-capacity and coverage checks, without identifying AlphaGo with KataGo or increasing support merely through professional titles or repeated retellings.

Adversarial failures first test old claims' scope. T. T. Wang and colleagues demonstrate strategies defeating strong Go programs that humans can also learn (T. T. Wang et al., 2023). Where system, version, and conditions match, this weakens invincibility claims without refuting the creativity of an earlier move. Valid local understanding and guidance can preserve bounded \(E\). Experimental records can correct affirmatives, but experiment counts are not testimony votes.

Whether adversarial strategies correct an old claim or expand the domain depends on that claim. A claim covering every legal game already includes them; one explicitly limited in advance to ordinary professional play \(d_0\) moves to broader \(d_1\) when adversarial tests are added. The former can refute the old range; the latter can reduce expanded support. For a technological category, determine whether failure concerns one instance or challenges a shared capacity.

Review and study suggest concession. Once an opening direction enters expectation and will, old testimony no longer establishes current misalignment in that aspect, reducing support there. Contributions in middle games or new positions can maintain other support. Shin Jin-seo's study shows active approaches to program understanding, not disappearance of misalignment across all Go; it does not warrant withdrawal of the whole \(E\).

### Radiology: from replacement forecasts to professional recognition of limited capacities

Radiology debates begin with whether AI can take over physicians' judgments. In 2016 Hinton called for an end to training radiologists. Lohr's 2025 report revisits the forecast and records Hinton acknowledging that it was too broad and mistimed, narrowing his expectation to AI and physicians analyzing images together (Lohr, 2025; the Chinese source records consultation of the Wesleyan University reprint). This is one person's revision of a capacity and occupational-replacement claim; changes in physician numbers alone do not describe that revision.

Meanwhile, research advanced narrower claims. CheXNet's 2017 paper announces radiologist-level pneumonia detection and reports a 121-layer CNN outperforming the average of four physicians under specified chest-radiograph testing and F1 scoring (Rajpurkar et al., 2017). Title and conclusion are themselves capacity judgments about a disease, image type, and scoring conditions, not an entire profession. Langlotz's 2019 professional response advocates AI as an assistant, emphasizing rare diseases, clinical interpretation, and human–machine cooperation. RSNA's account also records his rejection of organizing clinical roles solely as AI-versus-doctor contests (Langlotz, 2019; RSNA, 2019). This is a dispute about which judgments can be entrusted, not one system's linear progress.

Clinical trials examine the limited role. MASAI's 2023 interim analysis studies another system, Transpara, using risk scores to allocate readings and provide detection prompts, reporting roughly 20% higher cancer detection and 44% less reading workload in the assisted arm (Lång et al., 2023). These are performance grounds for an assisted screening workflow, not direct recognition of complete diagnostic intelligence. Dratsch and colleagues find that erroneous AI suggestions can reduce physicians' reading performance (Dratsch et al., 2023). Positive and adverse findings together make the content of assistance examinable.

Users also specify what they will entrust. Mayo Clinic physician Theodora Potretzke helped design, test, and use a kidney-volume measurement tool, endorsing delegated measurement while retaining image interpretation. Radiology chair Matthew Callstrom recalls responding to the 2016 replacement forecast by investigating how AI could improve physicians' work (Lohr, 2025). This is more direct evidence than an institution's model count: it identifies who recognizes which capacity and where recognition stops. Willingness to delegate measurement still does not equal an explicit complete intelligence title.

Existing evaluations already provide connections rather than only awaiting future testimony. Medical-image benchmarks organize reference diagnoses, model comparisons, expert corrections, and human–machine cooperation. We must identify the grounds each provides and the missing links.

> **Benchmark interpretation 1: expert references make capacity claims testable**
>
> CheXpert places physicians both in reference construction and comparison. Its test set comprises 500 studies from 500 patients, separately labelled by eight radiologists; five physicians' majority judgments form the reference and three others supply comparisons with models (Irvin et al., 2019). “Radiologist level” thus means comparing model and individual physicians' detection of specified abnormalities under one reference, not unconditional physician status. VinDr-CXR makes professional reference formation explicit: three physicians first label test images independently, and two more experienced physicians review and resolve disagreements (Nguyen et al., 2022). This differentiates experience and review responsibilities without numerical weighting; the reference is not an unorganized count of opinions.
>
> References need not be the same readers' consensus. PI-CAI establishes prostate-MRI references through histopathology and at least three years of follow-up, comparing AI and 62 radiologists on 400 test cases (Saha et al., 2024). Claims about superiority over particular physicians on particular judgments can thus be examined using later diagnostic evidence. On the present account, professional communities both judge and correct judgment through pathology and follow-up. Disease existence is not decided by votes; contributions and scope enter public assessment through evidence. Expert references in CheXpert and VinDr-CXR and later confirmation in PI-CAI supply different content-checking routes.
>
> Existing metrics can also aggregate professional judgments, but individual judgments and overall scores differ. CheXNet compares diagnostic performance using F1 (Rajpurkar et al., 2017). For binary judgments with fixed disease, threshold, and reference, F1 is an aggregate of true positives, false positives, and false negatives, not a weight attached intrinsically to each diagnosis. Set \(z_i=1\) for a true positive and zero otherwise; assign scoring weights \(\alpha_i=2\) to true positives, \(1\) to false positives and false negatives, and \(0\) to true negatives. With positive denominator:
>
> \[
> F_1=\frac{2TP}{2TP+FP+FN}
> =\frac{\sum_i\alpha_i z_i}{\sum_i\alpha_i}.
> \]
>
> Here \(TP,FP,FN\) are the respective counts. Individual diagnoses can therefore be weighting units reproducing F1 exactly under its original rules, not merely approximating an affirmative proportion. Multi-reference or multilabel aggregation must retain original grouping and averaging. CheXNet calculates F1 separately for each reference before averaging. CheXpert's official leaderboard mainly reports AUC, so this F1 rewriting does not directly apply (Stanford ML Group, n.d.).
>
> Connecting this aggregate to intelligence support requires explaining how diagnoses correspond to checked attribution testimony. Scoring weights \(\alpha_i\) reproducing F1 are not automatically testimony weights \(w_i\). Correct detection need not express originating guidance; excluding true negatives from F1 does not mean correct exclusion of disease cannot support intelligence attribution. Equal outcomes require genuinely corresponding report ranges, affirmative content, and weights. Calibrating a physician's testimony weight by F1 on an independent case set would be a separate candidate measure of testifying competence, requiring validation for this disease and task. The assessed system's overall F1 cannot simply be assigned to every report.

> **Benchmark interpretation 2: from report scores to physicians' reasons for acceptance and correction**
>
> ReXVal assesses report content. From 50 MIMIC-CXR studies, it selects high-scoring candidate texts under four automatic metrics, producing 200 candidate–reference pairs. Six blinded radiologists distinguish clinically significant from insignificant errors and mark six types, including invented or omitted findings and location or severity errors (Yu et al., 2023). This is not a direct survey of all outputs of one generating model; it examines whether automated scores track expert judgments of specific errors. Its value is retaining the substance of objections: rejection can be traced to false or missing findings rather than only a low score. These six clinical error categories differ from Chapter 3's six experiential conditions; equal counts do not establish correspondence.
>
> Flamingo-CXR further records comparative reasons and actual revisions. Tanno and colleagues involve 27 radiologists; case-level paired comparisons retain preferences and explanations. In Figure 3d's example, all four reviewers judge the AI report at least as good as the original physician's, citing its exclusion of retrocardiac opacity and avoidance of overdiagnosis. Physicians also correct reports; these edits produce jointly completed reports for further comparison (Tanno et al., 2025). Records link what the system proposed, why physicians accepted or opposed it, and how they revised it, enabling analysis of understanding and guidance. This is cooperative evaluation in retrospective research, not a longitudinal history of post-deployment recognition.
>
> These materials refine a simple boundary between delegating measurement and retaining diagnosis. Physicians can recognize correction of one interpretation while opposing another omission; original human reports are themselves revisable rather than infallible answers. The question is whether identifiable diagnostic understanding is attributed to the system and how it changes readiness. Saying “it is intelligent” is not the only sign: explaining that it recognized a relation previously missed can also supply substantive grounds. Existing preference reasons and correction records should be analyzed individually, not broadly dismissed as lacking intelligence testimony.

**Connecting to support.** A complete assessment endorsed by physician \(r\) around case \(k\) can be indexed \(i=(k,r)\), with \(w_{kr}\) reflecting expertise, content, and source dependence. CheXpert checks correctness through references; ReXVal organizes errors; Flamingo-CXR's reasons and revisions identify contribution origins. Multiple reviewers of one case are not automatically independent support, and correct labels or preference votes are not complete attributions. Retaining physicians' judgments and reasons before and after encountering AI can test guidance. Serious errors must not be diluted by adding easy cases.

Professional correction concerns particular findings. If ReXVal or Flamingo-CXR establishes false affirmed findings or crucial omissions, support for those attributions should fall, while valid contributions on other cases can remain. Better reports after physicians' edits support the actual cooperative configuration, not retrospective credit to the original system alone. Hinton's narrowed occupational forecast is not itself invalidation of a system's intelligence testimony.

Scope expands from detection or measurement \(d_0\) to clinical explanation and integrated judgment \(d_1\). Local detection results do not guarantee wider \(E\); narrowing excessive claims can coexist with bounded intelligence standing. CheXNet, Transpara, and report-generation systems are different bearers, so their results are not one trajectory of expanded support.

The evidence chiefly concerns professional correction and capacity boundaries. Delegating measurement while retaining interpretation may simply be an existing division of work, not proof that concession removed earlier misalignment. Clinical safety, overall benefit, and permission to use are likewise not settled by an intelligence title.

### Driving automation: cooperative tasks, group standards, and attribution

Driving highlights community and domain parameters. Drivers, passengers, and professional assessors participate differently and impose different demands. A driver may endorse observation and control assistance without judging the system capable of the whole drive; a passenger asks whether the journey can be completed without their driving. The difference can arise from actual work division and scope, not just favourable or unfavourable opinions of identical performance.

**Automation levels and participation.** SAE J3016's L0–L5 makes the division explicit. L0 has no sustained automation but can warn or intervene briefly. L1 continuously assists either steering or acceleration/deceleration; L2 assists both, while the driver continuously supervises and carries remaining driving work. L3 performs the whole driving task under specified conditions, with the user able to take over on request. L4 also handles fallback when normal driving cannot continue within its conditions, without requiring user takeover. L5 removes restrictions to a particular operational design domain. Levels concern enabled functions and human–machine division: one vehicle can contain functions at different levels (SAE International, 2021; NHTSA, n.d.). They delimit contributions, not intelligence or safety rankings.

China's GB/T 40429—2021, *Taxonomy of Driving Automation for Vehicles*, effective 1 March 2022, likewise uses levels 0–5 (State Administration for Market Regulation and Standardization Administration of China, 2021). The National Technical Committee of Auto Standardization's explanation bases levels on task execution, role allocation, and operating-range limits; levels 0–2 are driving assistance and 3–5 automated driving. Its designed operating conditions also include occupant state, vehicle state, and operating range. Normative requirements concern systems, while human tasks are described in notes and informative appendices (National Technical Committee of Auto Standardization, 2021). System functions thus explicitly correspond to conditions of human participation.

For the socio-phenomenal account, driving contributions must be situated within cooperative tasks. At L1–L2, continuous supervision makes the supplementation of drivers' observation and control readiness central. At L3, full driving is taken over but users must be enabled to resume when necessary. At L4, passengers entrust driving under specified conditions, and the system must handle its driving problems. The same request for human help can be appropriate continuation under one division and failure to carry promised work under another. Levels can delimit tasks, roles, and checking requirements for the cooperation game; they do not establish warranted testimony of intelligence originating.

Group differences accordingly have concrete grounds: participation, prior readiness, and contributions assessed, not abstract preferences alone. Even with full driving automation, passengers participate in travel by specifying destinations, experiencing responses en route, and reporting results. Not controlling the vehicle does not mean no cooperative relation. Professional assessments organize corresponding requirements into checkable tasks. Levels provide a common task background for testimony; actual performance, participatory experience, and checking determine attribution. This supports identifying evaluation objects through cooperation, rather than conferring intelligence from a level label.

Traceable assessment practices have developed. Stanley's unassisted desert driving in the 2005 DARPA Grand Challenge was judged by route completion and time (Thrun et al., 2006). NHTSA's later testing framework organizes road, traffic, and environmental conditions into scenarios using simulation, closed-course, and public-road tests (Thorn, Kimmel, and Chaka, 2018). Evaluation increasingly specifies what systems should recognize and do, under which conditions, and what remains for humans.

**Professional testimony.** Euro NCAP reports directly record judgments of vehicle assistance, driver engagement, and safety backup. In 2024 it rated the tested BYD ATTO 3 “Not Recommended”: the system misinterpreted some road signs, inadequately handled stationary vehicles, and withdrew steering support while retaining speed control when a driver remained unresponsive (Euro NCAP, 2024). The negative report connects task expectations, system actions, and inappropriate consequences, identifying work poorly carried in cooperation.

In 2025, retesting the software-updated 2022 ATTO 3 changed the rating to “Moderate,” specifically for version 13.1.32.2505120.1. The report recognizes controlled stopping after driver nonresponse and warnings and withdrawal of assistance when sensors are obscured. It still criticizes some temporary or conditional speed-limit handling and specifies motorway and interurban assistance scope (Euro NCAP, 2025). Affirmation and reservation coexist: assessors revise judgments of different contributions from new performance, rather than accept or reject the whole system at once.

Such reports, with identified authors, conditions, and reasons, can supply community-induction testimony. Judgments about signs, hazards, and human–machine coordination concern understanding and guidance attributed to the system; they need not be rewritten as “I think it is intelligent.” Institutional reports form public judgments through teams' observations and records, whose evidential chains should be traceable. Their safety-assessment purpose does not prevent particular judgments from supporting or opposing intelligence attribution. Scoped judgments and grounds enter induction, not a detached overall rating.

**Scenarios and human baselines.** Professional judgment also needs comparable references. nuPlan moves beyond comparing plans with recorded human trajectories to closed-loop simulation, executing planned action and replanning from new states (Caesar et al., 2021). Diverging from a human path can be error or appropriate alternative advancement; subsequent actions and results distinguish them. Bench2Drive uses 220 short routes across 44 interaction scenarios, distinguishing merging, overtaking, yielding, and other abilities so local failures remain visible (Jia et al., 2024). Simulated records are checking material; assessors' contribution judgments are testimony. An “expert model” generating demonstrations is not a human witness.

Human baselines specify relative superiority. Scanlon and colleagues' NIEON model simulates drivers who are always attentive to conflicts and unaffected by fatigue or intoxication, comparing collision avoidance with Waymo in reconstructed crashes (Scanlon et al., 2022). It covers responses after conflict begins, not average drivers or the entirety of driving. It lets researchers state the comparative basis of an advantage; the model neither testifies nor equals a particular cooperator's current readiness.

Deployment records test comparison against road experience. Kusano and colleagues analyze 7.14 million rider-only Waymo miles and report a police-reported crash rate 55% below the corresponding human baseline (Kusano et al., 2024). IIHS's Teoh and colleagues later combine federal crash reports, state police data, and mileage, manually assessing comparable police-reporting conditions, and report a rate 68% lower for the Waymo operations examined (Teoh, Kidd, and Riexinger, 2026). The first study is by Waymo researchers, the second by an external institution. Different samples and methods prevent reading 55% to 68% as continuous improvement on one metric.

These studies publicly accumulate superiority claims and grounds. Company research advances bounded comparisons; external research re-examines events and reporting conventions, adding support for similar conclusions. Analyses can serve as professional testimony about capacity advantages, with crash records enabling review. They support safety-performance advantages under examined operating conditions, not superiority over every member's readiness in every judgment aspect. That restriction determines the extent of attribution without cancelling the testimony's significance.

Passengers and regulators judge from further positions. J.D. Power's 2024 survey records passengers' praise for traffic-rule compliance and travel in normal traffic, alongside dissatisfaction with service range and prices (J.D. Power, 2024). These add journey-level contributions and acceptance. California DMV's 2023 suspension of Cruise's driverless deployment and testing permits addresses vehicle performance and safety disclosure (California DMV, 2023). Passenger experience, professional capacity judgment, and operating permission answer different questions. They cannot substitute for one another, but can check one another when events and system scopes are identified.

**Updating attribution.** ATTO 3 concerns version change: old failures and new bounded success can both be true; support for a new version does not make the old judgment mistaken. External Waymo research adds or rechecks comparative grounds, without its different percentages directly proving increased support. Cruise's permit suspension cannot directly be converted into withdrawn intelligence \(E\).

Expanding from motorways \(d_0\) to a range including urban intersections \(d_1\) can reduce support for a broader claim without negating bounded standing. If intersections were already claimed, failures test that old claim. Moving from assistance to driverless operation can also change systems and human roles, so cannot merely rewrite the domain parameter. ATTO 3 and Waymo cannot be combined as one object's expansion results.

How to aggregate groups is the main theoretical test. Keep \(c\) and \(d\) in \(E(c,b,d;t)\): driver approval in assistance cannot be transferred to passengers' approval of driverless operation, nor professional recognition of hazard response in selected scenarios to all roads. The same bearer can have warranted standing in one group's cooperative domain and lack it in another's required domain. If version, task, and claim really are identical, conflicting reports must still be compared; “different groups” does not waive scrutiny.

This constrains changes in support and \(E\). Professional retests can alter affirmative support for a version and domain; changing participants or widening tasks requires redefining relevant testimony. Old affirmation neither automatically supports the new attribution nor disappears retrospectively when the new scope is unsupported. Disappearance of misalignment requires examining whether participants can anticipate the system's direction and incorporate its readiness into their will, not merely familiarity with an interface or confidence as passengers. Driving thus displays the predicted differentiation: the work entrusted and ways of checking contributions determine which testimony supports what scope. L1–L5 supplies divisions of work, not community induction itself.

### Autonomous patrol and inspection: expectations awaiting attribution tests

Patrol and inspection first respond to work demands: less repetitive surveying, wider observation, and more attention to anomalies and response. In Drone Industry Insights' 2025 survey, the 30 in-house operators answering the adoption-motivation question ranked saving time first and improved quality second (Drone Industry Insights, 2025, p. 7). Among security professionals reporting AI use in ASIS's 2025 survey, 33% said it extended perimeter patrol capacity and another 33% said it reduced front-line patrol time in favour of investigation, response, and management (ASIS International, 2025, pp. 14–15). These concern drone applications and security AI, not direct purchase intentions or intelligence recognition for a particular autonomous-patrol product.

Autel offers integrated air–ground security and traffic solutions, while Skydio Security Command separates automated flights and detection from operator verification and response (Autel Robotics, 2025, n.d.; Skydio, n.d.). DJI FlightHub 2's Copilot adds claims about task understanding and action organization: official manuals describe translating natural-language requests into execution plans and generating workflow drafts for users to edit and confirm (DJI, 2026a, 2026b). The question is whether, in actual work, users attribute the corresponding understanding and guidance to the system, and why.

Manufacturer, reseller, and featured-user reports already connect value to cooperative work division. Coptrz's Stefan Gandhi emphasizes Copilot interpreting instructions, decomposing steps, and reducing manual operation (Gandhi, 2026). DJI describes Dock 2 trials at Dole plantations as incorporating automated inspection into security response (DJI Enterprise, 2025). AEP Ohio's Jake Reed praises new observation capacities while noting manual image-review burdens and requesting AI analysis (Skydio, 2026). These show systems carrying work and altering later human judgment and action. They concern different systems and cannot be pooled as Copilot testimony. For Copilot's understanding and planning, broader checkable cooperative testimony and benchmarks accepted by the relevant user community are still missing. Contributions already motivate capacity claims; sufficient communal support for intelligence standing remains to be established.

The initial change is expanded demand. Reed moves from acquiring images \(d_0\) to interpreting anomalies and planning tasks \(d_1\). Without new-task testimony, broader \(E\) awaits establishment; old inspection support has not thereby declined. Adding analysis software, Copilot, or personnel also changes the overall bearer, preventing direct reuse of the old support ratio.

The theory proposes a continuing cycle of deployment, cooperation, testimony accumulation, checking, and attribution revision. Actual use must identify whether planning comes from the system or operator supplementation. The former may support planning attribution; the latter may correct misattribution. If planning contributions were genuine and their direction later entered users' readiness through concession, that is instead current relational change. Present Copilot materials establish neither complete path; this remains an intelligence claim awaiting cooperative testing, not \(E\) established by reseller praise.

The cycle should also develop shared benchmarks recognized by the relevant community for intelligence induction, connecting tasks, experiential testimony, and contribution checking to title conferral and revision. Standards should improve with positive and negative feedback, while task scores need testimony to interpret their attributive significance.

The open test is whether completing the same patrol by executing an already chosen route and by proposing an appropriate unprepared arrangement leads users to different intelligence judgments. The theory distinguishes completion from guidance attribution; empirical support must come from use records and comparison with explanations through promotion or interface novelty. Selecting reports by theory and treating the selected fit as validation would not suffice.

### Comparing the cases: which changes do the materials support?

The cases show that intelligence judgments already have traceable practical content. Lee Sedol's recognition of creativity connects changing judgment to moves beyond prior readiness whose role can be understood in play. Developers' execution and exploration uses credit different contributions. Physicians and researchers separately assess detection, measurement, and diagnosis through reading, comparison, and later confirmation. Drivers, passengers, and professionals test assistance, takeover, and driverless operation against actual divisions of work. Professional reports and user accounts can both supply attribution material; the issue is which contribution they identify and to which bearer and cooperative scope they apply.

The account gains support where capacity judgments form and differentiate with participation, understanding of contributions, and checking. Go creativity more directly displays unfamiliar direction entering intelligence judgment; medical and driving evaluations show public checking, restriction, and revision. Driving levels give a particularly concrete reference: human intervention can fit agreed assistance yet reveal failure in promised autonomous work. Attribution must be explained through who entrusts which work and what the system supplies. These correspondences support the analytical direction without individually confirming all experiential conditions or proving \(I\leftrightarrow E\).

Revision must identify the grounds changed. METR's slowdown first corrects speedup judgments; independently grounded understanding and guidance can preserve attribution. Adversarial Go failures restrict invincibility without cancelling review and study contributions. ATTO 3 retests assess an updated version, so newer affirmation does not make older criticism erroneous. For support, only corrections, successes, and failures relevant to current attributed content affect affirmative inclusion. Scores, efficiency, and permits cannot directly replace changes in \(E\).

Concession and expansion answer a different question: why can intelligence titles weaken without worsening contributions? Early computing and ELIZA foreground it, while Go study suggests increasing understanding and access to program direction. If concession eliminates former misalignment, past-only testimony no longer supports current \(E\), even with continuing reliance and no independent performance. If communities demand wider contributions, attributed domains change: old affirmatives may not support new tasks, lowering expanded support without invalidating old-domain \(E\). Historical records suggest and partly support these explanations without establishing every changed label as a verified title reversal.

Practical implications are correspondingly specific. Coding, medical, and driving benchmarks supply tasks, professional judgments, and checks; attribution analysis explains whose judgments they support and within what range. Patrol Copilot shows an unfinished link: functional descriptions propose cooperative contributions, while intelligence standing needs actual or simulated cooperative reports. Deployment, positive and adverse testimony, and benchmark revision should form a feedback cycle that makes shared standards more concrete. This is the theory's recommendation, not evidence that cases have already validated it. Reliable attributions repeatedly exceeding the current testimonial pattern would require revised conditions or scope.

The result for the next section is grounds for attribution relative to groups, tasks, and periods. Only then can superior intelligence and superintelligence be compared and their advantages considered as reasons for concession and task allocation. Warranted superiority does not directly imply inevitable dependence or complete delegation; these also depend on goals, alternatives, and cooperative conditions.

## 4.8. Capacity advantages, task allocation, and concession: connecting superintelligence to consequences for living

The preceding analysis established grounds for intelligence judgments. Their effects on human living require separating three questions:

1. **Advantages in capacities and contributions:** in which domain and important aspects is a system warrantedly superior to which people? The definitions of *superior intelligence within a domain* and *superintelligence* address this.
2. **Institutional task allocation:** which transformations do organizations and platforms entrust to systems, and what opportunities do people retain to explore, try and fail, and rely on one another?
3. **Adjustment of individual readiness:** how do participants reorganize expectation and realizable will around available contributions from others? This is addressed through *concession*.

Capacity advantages, task allocation, and adjusted readiness have distinct conditions. **Why can equally reliable, comprehensively superior artificial superintelligence help maintain and develop human capacities under one arrangement of tasks and concession, yet interrupt the supports of participation under another?** The following chapters examine this question.

### Objects, degree, and breadth of comparison

The same tasks can compare versions of one system, different systems, or a system with members' prior readiness. Beating an old version or some members does not guarantee beating the domain's most proficient members. Comparison also spans work carried, aspects of advantage, methods of improvement, and task coverage. A tool can carry more steps but often require rework; another can diagnose accurately without independently completing a repair. Being no worse on each dimension and better on at least one yields only a partial order; a single score requires further weights. Chapter 3's support ratio likewise does not directly measure degree: two highly supported systems may simply be well grounded within their respective assessed scopes.

<a id="definition-4-5"></a>

> **Definition 4.5 (Superior intelligence within a domain).**
>
> Within a specified community and domain, a bearer already possessing intelligence standing has *superior intelligence within a domain*, relative to specified members and important aspects, if and only if its contributions in those aspects are warrantedly judged better than the corresponding members' contributions, and it can carry the work involved in those comparisons.
>
> This relation holds for specified members and aspects and generally forms only a partial order. A bearer can surpass particular members in some important aspects, or surpass different members in different aspects, without surpassing every relevant member in every aspect important to the work.

Specifying members and aspects distinguishes bounded superiority from comprehensive outperformance. A coding system better at root-cause identification but unable to complete verification is superior to the relevant developers in diagnosis alone. If explaining reasons is essential to work, better selection without the needed explanation also yields superiority only in a particular aspect. Go provides bounded advantages: program calculation and win-rate evaluation change professional selection and training, and handicap games supply strength references (Shin et al., 2023; MIT Technology Review, 2026; Korea JoongAng Daily and The Korea Times, 2026). Adversarial blind spots require marking aspects and conditions supported by evidence, rather than narrowing a domain ad hoc after failures and calling bounded superiority comprehensive strength without weaknesses (T. T. Wang et al., 2023).

### Concession: continuing one's activity through another's superior judgment

After warrantedly recognizing another's superiority, members still face how to act. If another's direction exceeds their current readiness and they have reason to accept it, the images do not align automatically. Members must adjust expectation and will from their side, incorporating possibilities they cannot independently unfold but can obtain through the other into their self-image. This adjustment is concession. It explains how someone who does not fully command another's judgment can nevertheless continue through its contribution. It can occur in one cooperation or gradually become a normal way of organizing work.

How concession proceeds affects the later capacity gap. Questioning, experimentation, and practice can gradually bring previously followed directions within independent command. Alternatively, members may mainly learn when to call upon and how to review contributions while still depending on another to generate judgment. Both extend what can currently be done, but place different demands on the growth of one's own readiness. This connects Chapter 5's participation and self-identity supports to Chapter 6's pursuit of self-enhancement and transformation.

<a id="definition-4-6"></a>

> **Definition 4.6 (Concession).**
>
> *Concession* is the relation in which a member facing misalignment between their self-image and an image of another ceases to insist that their original readiness is sufficient in the relevant aspects, adjusts expectation and will from their own side, incorporates the other's dependable contribution into their self-image so the images align in those aspects, and continues activity through reliance on that contribution.
>
> Alignment here means being able to expect what the other expects and will its readiness, incorporating its dependable contribution into one's activity. “Catching up” in this sense occurs between the relevant images. It does not mean equal independent capacity or require completing the same work outside cooperation. Concession extends as far as the relevant reliance. Automation and dependence change if members go further and actually take over the work previously entrusted to the other; merely being able to perform independently does not mean they have ceased relying. Misalignment can disappear during continuing concession, before any such change of work allocation.

The four practices above show different depths of concession, from individual study to organizational workflows. In study and problem solving, concession changes how subjects arrange their preparation and next steps. Go players no longer select moves only through existing judgment: they incorporate KataGo's opening variations into everyday preparation, investigating the reasons while retaining their own middle-game judgment. Former opening misalignment gradually dissolves through sustained study, while calculation and analysis can remain program-assisted (MIT Technology Review, 2026). Developers incorporate the initial generation of candidate diagnoses and cross-file patches into readiness, turning next to questions, comparisons, and verification while retaining review and rejection of particular patches (Chi et al., 2025; Jain, 2026). At the organizational level, concession reorganizes shared work around what systems can carry. MASAI uses risk scores to allocate single or double reading and provide detection prompts; physicians call upon this triage for subsequent interpretation without each learning the recognition algorithm or surrendering clinical diagnostic authority (Lång et al., 2023). Security Command likewise lets personnel incorporate automated patrol and alerts into daily action while retaining on-site verification and final response (Skydio, n.d.).

These adjustments can also reach into improving methods themselves. Players reorganizing opening preparation and programmers examining their plans' blind spots entrust some improvement work to another. Continuing §4.5's discussion of autonomous and recursive self-improvement, if a system can diagnose defects, update strategies, and modify its improvement mechanisms, reliance may include its generation of new methods. Members may thereby learn judgments they can unfold independently, or mainly become proficient in requesting, understanding, and checking another's methods. Whether the system's advantage amounts to superintelligence still requires examining its coverage of all relevant members and important aspects; actual concession does not establish that retrospectively.

Concession can eliminate misalignment while preserving automation. Under Argument 3.1, misalignment is one necessary condition of an originating attribution on the occasion. Once absent, continuing machine substitution or greater capacity does not alone justify the same aspect's originating impression. Automation, misalignment, and partial superiority need not disappear together. Warranted originating contributions in other aspects or new situations can maintain standing there. If no sufficient grounds remain within the assessed community, domain, and period, current \(E\) no longer holds, even while concession and reliance continue. Section 4.9 explains how historical testimony survives without permanently guaranteeing current titles. We now turn to the stronger case of advantages over all relevant members, and the conditions under which that standing supports concession and delegation.

### Defining superintelligence: conditions from superiority to concession and delegation

Against Definition 4.5's bounded partial-order advantages, an artificial bearer moves to comprehensive superiority when its contributions are warrantedly better than those of **every relevant member**, in **every aspect important to the work**, within a specified domain, and it can reliably carry the corresponding transformations. Period, task conditions, and members' readiness still need specification. We first define domain-relative superintelligence, then examine its reasons for concession and the further conditions for delegation.

<a id="definition-4-7"></a>

> **Definition 4.7 (Superintelligence).**
>
> Under the socio-phenomenal definition, *superintelligence*, relative to a specified community, domain, and target period, is a bearer already possessing artificial-intelligence standing under Definition 4.2 that meets the following conditions under the specified tasks:
>
> 1. **Comprehensive superiority within the domain:** in every aspect important to the work, its contributions are warrantedly judged better than those of every relevant community member.
> 2. **Reliable capacity to carry the relevant activity:** its capacities and the evidence supporting them establish its ability reliably to carry the activity's principal transformations, including diagnosis and improvement where applicable.
>
> This defines an upper comparative standing across all relevant members and important aspects. Actual delegated authority and the extent of actual concession are not defining conditions. With comparison objects, members' readiness, and grounds unchanged, full delegation versus advisory use does not itself change standing. If later concession stably eliminates relevant misalignment, or system and task conditions change, current standing must be reassessed. Comprehensive superiority also presupposes current intelligence standing; advantages in independent capacity alone cannot maintain it, and a past title does not guarantee permanence.

Comprehensive superiority is relative to the comparison fixed. It does not guarantee every judgment is correct or every goal worth pursuing. Outperforming every member's independent contribution also does not establish that a system alone is better than members cooperating with one another or humans and machines working together. Those arrangements require further comparison. Dependence in living therefore requires separate consideration of three links.

1. **Superior standing gives revisable reasons for concession.** If the task falls within supported scope, the contribution is actually accessible, and no counterevidence defeats this occasion's judgment, members have reason to adjust expectation and readiness through the system's direction. This explains reasonable concession under Definition 4.6 without requiring adoption every time or abandonment of questions, experiments, and practice. Concession can concern one judgment activity or work aspect; a reasonable instance does not commit one to future dependence.
2. **Delegation needs further practical grounds and authorization.** Entrusting diagnosis, design, or execution requires sustained availability in real work and attention to integration, review, correction, and coordination costs. Programming already showed that intelligent contributions and overall efficiency can diverge: superiority does not directly establish faster or more economical delegation. Even demonstrated benefits leave questions of who may entrust which work and who bears consequences. Accepting judgment does not automatically confer decision authority or transfer human responsibility. Human participation can improve checking, adaptability, and long-term capacity; its costs and benefits must be compared rather than assuming it only sacrifices efficiency.
3. **Continued dependence depends on later participation arrangements.** If access persists, advantages remain identifiable after these costs, and organizations repeatedly entrust principal transformations to systems, members may increasingly organize life around available system contributions. Warranted trust and real benefits can jointly support extensive delegation without deception. But arrangements enabling questions and practice can also develop one's readiness and reduce or eliminate the corresponding dependence. Extensive delegation, long-term reliance, and weakened supports for human participation are distinct changes whose conditions need explanation.

Chapters 5 and 6 accordingly examine a conditional social situation: advantages remain supported, actual provision and delegation make systems carry much work, and the arrangement extends across domains of life. They ask how it changes participation, self-identity, and grounds of evaluation. Even justified delegation leaves living consequences to assess. Superintelligence neither guarantees this situation nor guarantees harm.

Bostrom defines superintelligence through substantial cognitive outperformance across virtually all relevant domains (Bostrom, 2014). Here comprehensive superiority is first established in one domain (Definition 4.7), with single-domain strength distinct from cross-domain breadth. *General artificial superintelligence* requires this standing in each member of a prespecified broad domain set, such as most economically valuable work discussed in §4.5 (OpenAI, 2018). Breadth expands possible adoption and delegation, but each domain's arrangements still require the preceding conditions. The connections among capacity advantages, participation arrangements, and better living are the next chapters' questions.


<figure class="plate" id="fig-4.3">
<img src="../figures/en/fig-4.3.svg" width="2200" height="1550" alt="Figure 4.3. Superiority within a domain, superintelligence, and concession: comparative standing and three practical connections">
<figcaption><span class="fignum">Figure 4.3</span> Superiority within a domain, superintelligence, and concession: comparative standing and three practical connections</figcaption>
</figure>

## 4.9. Objections and limitations

This section addresses challenges arising from the definitions and comparisons: whether social constitution confuses intelligence with its title; whether lack of intrinsic understanding defeats the definition; whether community parameters wrongly exclude cases; whether operationalization can withstand sufficiency tests; whether the socio-phenomenal definition overgeneralizes to all objects; whether biconditional reconstruction unfairly demands too much of mechanism and measurement research; whether weaker intelligence titles mean worse systems; and why an alternative definition is needed alongside existing research.

### Social constitution, the lost-reports test, and definitional circularity

The sharpest objection targets Definition 4.1's central step. How we warrantedly judge something intelligent differs from what intelligence is. Imagine a system whose architecture and parameters remain unchanged, while reliable test reports are discovered, sealed away, or lost, changing the conditions for warranted attribution. Has its intelligence itself changed, rather than merely our knowledge? Without an answer, this chapter supplies a social epistemology of attribution rather than a definition of intelligence.

The response must use §4.2's distinction between **underlying capacities** and **intelligence standing in practice**, explaining why explication should target the latter.

First, sealing or losing reports **neither adds to nor subtracts from the system's underlying computational structure and causal capacities**. The account does not claim that lost archives rewrite chips or networks. What changes is its **intelligence standing** as a warranted source of understanding and guidance in common practice. An aircraft whose airworthiness has not been checked, or whose inspection certificate is lost, similarly retains its aerodynamic structure while airworthiness standing is not yet established or is temporarily lost.

Second, why explicate intelligence through relational standing rather than say it is simply an underlying capacity and reports are epistemic means to discover it? Because **asking which underlying capacity is intelligence** exposes capacity realism's lack of an independent answer detached from practical standing across biological and artificial systems. As §§4.4–4.5 argued, biological neural activity, symbolic search, and deep networks share no single underlying physical essence comparable to atomic number determining an element (IUPAC, 2025). Pure mathematical compression rates or isolated question-bank scores, separated from cooperative understanding and guidance, cannot distinguish genuine understanding from leakage, shortcut fitting, or reward exploitation. Heterogeneous capacities are classified together as intelligence because they occupy checkable roles of understanding and guidance in common practice. Searle's institutional-status analysis supplies a reference (Searle, 1995), but intelligence standing here is strictly constrained by contributions from underlying capacities and scrutiny of counterevidence, not brought into force by collective declaration alone. Relational explication therefore does not conflate epistemology with ontology; rather, it holds that **in cross-architecture AI discussion, intelligence is first a normative and practical standing concept materially grounded in capacity performance**. As for circularity, Chapters 2 and 3 analyze grounds through self-images, other-images, carried transformations, misalignment, and local superiority—experiential and checking relations that do not presuppose the word intelligence—avoiding tautology.

### Intrinsic understanding and the different roles of adverse testimony

An outsider can object that even checkable contributions do not establish intrinsic understanding. The Chinese room directly asks whether rule-governed symbol manipulation suffices for understanding meaning (Searle, 1980); §4.4 distinguished this from further claims linking intrinsic intentionality to consciousness. The present analysis of experienced intelligence application and attribution does not make such understanding or consciousness necessary. In attribution to others, experience is the reporter's material for recognizing a contribution; it does not require the attributed bearer to have experience. Section 4.2 expressly permits nonconscious intelligent bearers. Accepting that program execution alone does not guarantee intrinsic understanding therefore does not directly entail absence of intelligence in this sense.

To refute \(I\leftrightarrow E\), the objector must also establish why intrinsic understanding is necessary for all intelligence and how it could be absent when \(E\) holds, giving \(E\land\neg I\). We cannot directly enter other bearers' experience. Judgments of intrinsic understanding also depend on performance, interaction, mechanism evidence, and theoretical inference. A metaphysical account of understanding does not automatically acquire authority over the relational account. Separating intelligence and consciousness judgments lets each inquiry proceed. It establishes neither that intrinsic understanding is absent nor that it is unimportant, but asks why a conclusion about it must overturn this intelligence judgment.

An outsider can nevertheless change warranted attribution through specific adverse evidence. Such evidence can correct an attribution within the theory without refuting the account as a whole. Later interaction or mechanism inspection that defeats the original contribution judgment must revise \(E\)'s grounds. Retaining §§3.6 and 4.6's weighted ratio \(S=A/W\), where \(A=\sum_{i\in\mathcal I_+}w_i\) and \(W=\sum_{i\in\mathcal I_{\mathrm{fit}}}w_i\), a new relevant substantive adverse report \(j\) enters \(\mathcal I_{\mathrm{fit}}\), not \(\mathcal I_+\). With other reports and weights unchanged, support falls from \(A/W\) to \(A/(W+w_j)\). Sufficiently large \(w_j\) can bring it below the prespecified \(\operatorname{threshold}\), so the scheme no longer meets a necessary condition for supporting \(E\). One person's testimony can change judgment, but its weight must follow established rules supported by independence, informational depth, and coverage, not be inflated because its author claims to be the arbiter. Evidence exposing misattribution in existing affirmatives also removes those reports from \(\mathcal I_+\). This is one aggregation method; passing the ratio threshold still does not establish \(E\). Merely insisting that intelligence requires intrinsic understanding challenges \(E\rightarrow I\), rather than supplying a new adverse report to be weighted in this way.

### Community relativity and unrecognized intelligence

Including community and domain raises a relativity question: can the same bearer be intelligent in one community but not another? Chapter 3 separated actual recognition from warranted judgment and explained false titles. The further issue is how to understand differing judgments that each have grounds.

One team may use a system for routine repairs with comprehensive tests, another for architectural changes in fragile legacy software. Reports addressing different requirements and contributions can differ for identifiable practical reasons without contradicting the same claim under identical conditions. Focusing reports on the same concrete issues can narrow differences without guaranteeing agreement: members can still dispute fault severity, task boundaries, or testimonial qualification. These disagreements require scrutiny of materials; both sides' professions of warrant do not make both equally valid. Even differences not due to omissions or error require deciding whether intelligence standing or epistemic scope differs. Two routes address constitution and knowledge respectively.

The first makes intelligence standing itself relative to community and domain: \(I(c,b,d;t)\leftrightarrow E(c,b,d;t)\). There is no further intelligence standing \(I\) detached from all such relations. Causal capacities can exist independently, but which intelligence standing they constitute depends on warranted relations of understanding and guidance in common practice. Differences can thus be differences in practical relations, rather than one true and one false judgment of the same fact. Relativity does not license arbitrary judgments: evidence omissions or prejudicial exclusions require correction of actual judgments, which cannot be equated directly with \(E(c,b,d;t)\). Expertise and contextual studies provide references for domain-sensitive capacity assessment (Chi, Glaser, and Farr, 1988; Gardner, 1983; Sternberg, 1985), while this relational claim remains the responsibility of the present argument.

This route also acknowledges temporal change. When concession lets members expect what the other expects and will its readiness, stably eliminating relevant misalignment, one necessary condition for the earlier originating attribution changes. Independent mastery or simultaneous disappearance of automation and advantage need not be established. If the old misalignment no longer continues within the community, domain, and current period, and no other sufficient grounds maintain standing, current \(E(c,b,d;t)\) no longer holds. The current title is withdrawn while old testimony can truthfully record the prior relation. Section 3.6's checks on applicability across time distinguish this from merely lacking new reports.

A different change is epistemic. Even with target period \(t\) fixed, testimony changes our judgment. Bayesian updating can illustrate this, provided standing is separated from confidence in it (Lin, 2022, §§1.2, 2). Let \(H_t\) be the proposition that \(E(c,b,d;t)\) holds, and \(p_u(H_t)\) confidence based on material acquired by stage \(u\). With a fixed probability model, new evidence \(D_{u+1}\) incorporated as learned fact, and \(p_u(D_{u+1})>0\):

\[
p_{u+1}(H_t)
=\frac{p_u(D_{u+1}\mid H_t)\,p_u(H_t)}
{p_u(D_{u+1})}.
\]

Testimony can strengthen or weaken judgment. The learned fact might be that someone submitted a report, not that its content is true. Earlier testimony continues through prior judgment, while new material can expose errors, dependence between sources, or limits of applicability. This is only a candidate epistemic model: priors, likelihoods, and treatment of reliability still need specification. Section 3.6's weighted support is not a posterior probability, nor can a probability threshold replace checks for \(E\). When the relational period changes from \(t\) to \(t'\), the proposition changes; confidence in \(H_t\) cannot simply transfer to \(H_{t'}\).

“Until all relevant testimony has been acquired” can specify an ideal epistemic aim: retain all relevant material and correct omissions for a fixed community, domain, and period, rather than select favourable reports. It neither guarantees actual acquisition of everything nor convergence of every updating process to one judgment. Ideal evidential completeness does not freeze a relation: complete evidence can establish past \(E\) and present absence of \(E\) together. Evidence of misalignment disappearing through concession belongs among that material and cannot be excluded to preserve a title.

The second route holds intelligence itself constant across communities, interpreting judgments as partial knowledge of one intelligence fact. It can use all actual communities and possible communities admitted under independent standards as a total reference range, without making one existing community the sole authority. Let this set be \(\mathcal C\), and \(\mathcal T^*_{c,b,d;t}\) the ideally complete material relevant to community \(c\)'s attribution to \(b\) in \(d\) during target period \(t\). Testimony can originate at different times, but must retain the relation's period, members' readiness, system state, and encounter conditions. Material about possibilities must be identified as counterfactual, not presented as reports of events. Let \(\mathcal R_{d,t}\) provisionally denote an integration rule still requiring defence:

\[
E^*(b,d;t)=\mathcal R_{d,t}\!\left(
\{(c,\mathcal T^*_{c,b,d;t})\mid c\in\mathcal C\}\right),
\qquad I(b,d;t)\leftrightarrow E^*(b,d;t).
\]

Integration must concern materials with origins and conditions, not only local affirmative or negative \(E\) values. Otherwise the reasons for cross-community differences and learning-related changes can disappear in aggregation. Actual overall judgments use acquired subsets and are revised as testimony accumulates; ideal \(E^*\) is the target of appropriate integration of complete material. Its existence, uniqueness, and approximability require argument and do not follow from notation.

The routes are not interchangeable. The first can pursue complete evidence about \(E(c,b,d;t)\) without expanding its object to cross-community \(E^*(b,d;t)\). In the second, one community's loss of misalignment through concession need not erase overall standing if other admissible communities retain grounds. But that cannot permanently maintain the changed local relation. This dissertation adopts the first route and retains the second as a competitor. Section 3.6's support ratio serves bounded local assessment; it is neither a Bayesian posterior nor an independent method for ideal integration of every actual and possible community.

Systems not encountered by any community or whose test records have been lost can likewise be placed through the distinction between capacities and standing. Design, training, and operation objectively confer particular underlying causal and computational capacities, independently of contact or surviving archives. Only intelligence standing established through checks in a particular community and domain is unestablished or suspended. Extending standing to what would be warrantedly attributed under appropriate counterfactual encounters requires independent standards for idealized communities, encounter protocols, and checks. This chapter does not adopt that extension; it distinguishes existing capacities from public intelligence standing awaiting establishment. Suspending public judgment about a system beyond current checking capacities does not assert that it lacks underlying capacities.

A deeper dispute is whether there are reasons, not already dependent on one definition of intelligence, to require an intelligence fact independent of every communal judgment. This asks for reasons for the commitment, not a confusion of judgment-independent facts with theory-free knowledge. An analogy with independent physical objects expresses the second route's metaphysical motivation without proving intelligence must exist in the same way. It must explain which stable cross-community performances, convergent judgments, or systematic errors a unified fact explains. On that route, partial knowledge of \(E^*(b,d;t)\) is community-relative; \(E^*(b,d;t)\) itself is not. Communities seek to know one standing rather than constitute different ones. Occam's razor cannot settle this alone. Explaining many local judgments through one intelligence fact can unify explanation; avoiding an additional complete standing spanning every actual and possible community and its integration rule can economize theoretical commitments. Simplicity must be compared relative to explanatory tasks and added assumptions, not by counting community parameters, and cannot directly establish a metaphysics as true. Both routes can defend community attribution's role: the first explains how warranted communal relations constitute standing, the second how communal judgments provide partial knowledge of one standing. The present choice is the first, but disagreement alone excludes neither.

### Do existing evaluation rules suffice to judge intelligence?

Section 4.7 connects support with assessment practices, but these correspondences still need testing in actual cooperation. Following the patrol case, limited trials or deployment can precede intelligence titles. Participants gradually distinguish system contributions from their own supplementation and form checkable testimony. Reports affect later use and help revise templates and evaluation conditions. Neither a complete criterion before first contact nor immunity from testing for initial rules can be demanded.

Suppose patrol reports record only completion, while later use reveals repeated operator explanations of locations and route revisions. Earlier records may exaggerate independent planning. Affirmative grounds must be reassessed and later reports retain human supplementation. Conversely, if users clearly explain how a system revealed overlooked problems but a template cannot represent the contribution, the template or condition set may omit an important attribution route. Deployment, cooperation, testimony, and checking form continuing feedback that can revise judgments of systems and how those judgments are organized and understood.

Revision must identify the actual problem and why new conditions address it. Adverse reports cannot be neutralized through ad hoc downweighting, changed thresholds, or narrower domains while presenting the outcome as continuation of the same assessment. If reports are truthful, contribution origins clear, and all current conditions satisfied, yet substantial reasons show attribution inappropriate, the conditions are inadequate and their necessity and sufficiency require re-examination under §4.2. Feedback enables correction; it does not guarantee preservation of affirmative conclusions.

Further, if an objector grants \(E\) but has reason to deny \(I\), the issue is whether warranted attribution suffices to constitute intelligence. The relational definition \(I\leftrightarrow E\) needs direct defence, not only more tests or better templates. Experience tests the system and the account's claim about what counts as intelligence grounds.

### Should every object receive a socio-phenomenal definition?

An objection to scope asks why observation and public judgment do not make organisms, physical objects, and cars socio-phenomenal too. If knowing intelligence requires experience, testimony, and communal checking, and knowing anything else also requires evidence, does the account merely repeat a universal epistemic requirement without identifying anything special about intelligence?

This conflates knowing an object with its membership in a category. Atomic number is a constitutive criterion for chemical elements (IUPAC, 2025). Instruments, reports, and communal checking identify a sample, but lack of observation or recognition does not change its element. Biological categories can likewise seek grounds in organization, lineage, or reproductive relations without requiring observers to experience contributions. This does not assert one constitutive definition for every biological or physical concept. Testimony can discover a constitution without becoming that constitution.

Cars illustrate achievement and purpose in definition. Designed use, structure, and road-transport capacity help identify the artifact. A broken car can remain a car, so an instrumental definition cannot simply equal current successful operation. Although its purpose involves human practice, recognizing a car ordinarily does not require experiencing it as a source of understanding and guidance beyond one's readiness. Relation to human practice alone does not make something socio-phenomenal standing in this sense.

The stronger relational claim about intelligence is grounded in §§4.4–4.5's specific difficulties: identifying a common constitution across heterogeneous implementations and explaining why an achievement establishes understanding and guidance. The account argues that experiential testimony and checking in shared practice help establish contributions' significance as intelligent, rather than merely record a category already fixed by an independent constitutive criterion. Intelligence is in this respect comparable to beauty or goodness as concepts involving experience, evaluation, and exchange of reasons. The analogy neither equates intelligence with aesthetic or moral judgment nor makes majority approval sufficient. Actual contributions, mechanism evidence, and counterevidence constrain attribution throughout.

The proposal is therefore no universal definition method for every material or object, and need not claim that only intelligence permits relational explication. It must show why constitution or performance alone is insufficient here and why warranted communal attribution is definitional. An independent constitutive or performance criterion adequately explaining these attributions and boundaries would be a substantive competitor. Merely observing that other objects also require public evidence does not meet the claim.

### Does definitional reconstruction demand too much of mechanism and measurement research?

A methodological objection targets §§4.4–4.5. Many architecture, learning, world-model, and evaluation studies aim to improve realization or compare degrees of performance, not give necessary-and-sufficient definitions. Is it unfair to put them into biconditional schemas, add classification thresholds to degree measures, then expose unity or anchoring problems and elevate this account by elimination?

The comparison concerns definitions and ultimate criteria: what makes a capacity or performance sufficient to be called intelligent, and by what standards is the title judged? “Ultimate criteria” here means conceptual and evidential standards, not an unrevisable test. Which architectures, training methods, or controls realize capacities is related but distinct. Biconditional reconstruction only exposes what further grounds would be needed if an architectural class, information-processing property, or score were promoted to a complete definition. Where authors make no such claim, reconstruction tests whether their results can additionally undertake that task; failure to complete it is not failure of their original research. Classification thresholds are this dissertation's additions for comparison, not those authors' conditions.

The limits therefore concern sufficiency as definitions or ultimate criteria, without denying theoretical and practical achievements in realization. Discovering training regularities, explaining capacity formation, building control, and improving evaluation can be substantial contributions without independently settling what intelligence is. Conversely, effectively producing or improving a capacity does not prove the method's properties necessary and sufficient for all intelligence. Realization and definitional sufficiency need assessment according to their distinct tasks.

Nor do burdens elsewhere prove the socio-phenomenal account by elimination. They motivate shared-practice attribution, while \(I\leftrightarrow E\)'s constitutive rationale and \(N\rightarrow E\)'s sufficiency remain to be defended. Mechanism research explains generation, stability, and failure; measurements and benchmarks operationalize content checks and support calibration. The relational definition can thus coexist with different implementation theories and methods. It proposes criteria for understanding and evaluating their results, rather than replacing engineering.

### Why mature capacities can cease to appear intelligent: expansion, concession, and improvement as tools

If calculation once appeared intelligent, why is AI often reserved for new capacities after calculating becomes routine? As concession makes systems predictable tools, do titles merely retreat before rising thresholds, or should systems preserve misalignment to remain intelligent? The account rejects arbitrary relabelling and deterioration as general explanations. It uses §4.7's two mechanisms separately: **expansion of the attributed domain** and **alignment of images through concession**.

The first concerns shifting tasks. Once a capacity enters stable social work divisions, communities often turn to unresolved cooperative problems, demanding understanding and guidance across \(d_1\supseteq d_0\). Under \(\operatorname{DomainFit}\) and §4.7's expansion formula, new reports enter \(\mathcal I_{\mathrm{fit}}\); if their affirmative rate \(a/v\) is below original \(A/W\), combined \(S_{d_1}\) is below \(S_{d_0}\). Falling below a threshold independently fixed for \(d_1\) makes the old testimony insufficient for broader \(E(c,b,d_1)\). A mature, still effective specialization may thus fail later demands for generality without retrospectively negating \(E(c,b,d_0)\) or licensing selective failed tasks to manufacture withdrawal. General artificial superintelligence under §4.8 requires standing in each domain, not merely an aggregate ratio. Tesler's AI-effect account identifies the tendency to exclude what machines can already do (Tesler, n.d.). Movement from near-saturated MMLU-style benchmarks to HLE's multidisciplinary expert questions (Center for AI Safety, Scale AI, and HLE Contributors Consortium, 2026), and Cursor's renewed evaluations for cross-file and multi-tool work (Jain, 2026), likewise show the practical shift toward new challenges after capacities stabilize. Benchmark scores are not direct substitutes for support, nor evidence that existing AI has generally lost intelligence standing.

The second concerns concession within the same domain and improvement as a tool. A beginner initially cannot anticipate an expert's judgment or continue from it. Through cooperation, the beginner gradually expects what the expert expects and wills to proceed through the prepared contribution. Calculator users likewise incorporate calculation into budgeting, measurement, or research without a fresh unfamiliar impression of intelligence originating each time. Misalignment and surprise decrease—alignment here is between images, not AI-safety goal alignment—while reliability and predictability can substantially improve cooperation. Independent performance outside the system is not the only measure of improvement. One smooth use does not establish that misalignment has disappeared throughout a domain. But if relevant tasks and important variants establish stable elimination through concession, past-only reports can still establish \(E(c,b,d;t_0)\), without unchecked use as affirmative grounds for \(t_1\). If no originating grounds maintain current standing, the current title should be withdrawn, rather than devaluing records of smooth continuation to preserve it. Withdrawal concerns this relational change and need not await members' actually taking over the transformations formerly entrusted to the system.

Reasonable concession does not make permanent dependence a worthwhile end in itself. Where problems can be solved equally well, people still have reason to use systems to develop understanding and action readiness they can unfold independently. Whether technology makes people more able to act, or mainly more able to obtain others' actions, cannot be answered by a stronger or weaker intelligence title. This is the starting point for [Chapter 5](05-prosperity-and-losing-self.md)'s distinction between supporting and weakening self-identity and [Chapter 6](06-yearning-and-the-artificial-human.md)'s examination of transforming the self and natural conditions.

### Why propose an alternative definition alongside capacity and performance research?

The final objection asks what the proposal adds. Cognitive science, engineering, and benchmarks already advance capacity building and performance comparison. What does a relational alternative contribute to testing, acceptance, and governance, and does it divert attention from artificial systems themselves?

Apples provide an analogy of divided work. Growers cultivate apples through experience and labour without first completing a biological definition. Biologists' classifications and studies of traits do not replace cultivation. But identifying objects, varieties, and traits can clarify questions for crossbreeding, fruit-shape improvement, and pest control. Combined with experiment and cultivation, this can help produce fruit better suited to needs. Definitions do not automatically improve fruit; they can bring research, practice, and evaluation more precisely onto the same object. The analogy concerns division and mutual assistance between definition and realization, not a shared constitution of intelligence and biological kinds. Effective AI need not await a complete definition, while definitional research can clarify what was realized or improved and how to test the claims.

This is indeed an alternative definition alongside others. Its first benefits concern the three burdens in §§4.4–4.5. It avoids the metaphysical burden of an underlying mental constitution: no single common capacity entity across heterogeneous architectures, or prior resolution of phenomenal consciousness and intrinsic intentionality, is required. It anchors performance measurement in warranted attributive standing within common practice, offering an explicit operational route through the cooperation game, six checks on the same experiential account, and the support ratio. It also responds flexibly to empirical burdens: counterexamples satisfying existing conditions while attribution remains inappropriate can justify revisions to those conditions without overturning the relational definition itself.

The definition also connects testing, acceptance, and governance. Testing must identify the supported attribution: what contributions in which community and domain, examined through which tasks, interactions, and mechanism evidence? Acceptance must specify the scope of capacity claims justified by results and which failures or unresolved counterevidence require restriction, suspension, or withdrawal. One score cannot determine acceptance for every use. In governance, warranted standing can inform delegation boundaries, continuing review, and reassessment after failures, making it possible to question who claims, supplies evidence, accepts, and deploys. Intelligence attribution alone establishes neither safety, legitimate goals, nor unlimited authorization. Responsibility does not follow directly from capacity rankings. These decisions also require purposes, risks, and normative requirements. The definition brings capacity claims and evidential boundaries into governance rather than replacing it with a title.

The account further supplies **four substantive premises unavailable within an ordinary framework of powerful technology or automation replacing work** for the next chapters' analysis of human living. First, Chapter 2's distinction between external results and *possessive media* and *direct readiness* within self-imaging lets Chapter 5 explain why retaining income, goal setting, and final approval can coexist with weakened will to organize distant possibilities of life when crucial transformations are carried elsewhere. Second, Chapter 3's analysis of *attribution of intelligence originating* lets Chapter 5 distinguish the *worth* of one's intelligent contribution being relied upon from companionship or ceremonial credit. Third, this chapter separates superior standing, concession, and delegation and specifies conditions for continuing dependence. Chapter 5's identity inflation and Chapter 6's evaluative dependence can therefore be examined even with warranted trust and real benefits from delegation. Concrete participation arrangements must explain these consequences; they follow neither directly from a title nor solely from personal ease-seeking or institutional deception. Fourth, Chapter 2's plastic self-image boundaries provide a continuous phenomenal mechanism for Chapter 6's movement from external technical media to yearning for engineered changes to the biological body. Granting that general artificial superintelligence acquires standing across broad productive domains and secures material prosperity, how these changing practical relations reshape continuing self-identity, significance, and worth is Chapter 5's next question.

## References


State Administration for Market Regulation and Standardization Administration of China. 2021. [《汽车驾驶自动化分级》](https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=4754CB1B7AD798F288C52D916BFECA34). GB/T 40429—2021. Published 20 August 2021; effective 1 March 2022.

National Technical Committee of Auto Standardization. 2021. [“GB/T 40429-2021《汽车驾驶自动化分级》正式发布。”](https://www.catarc.org.cn/qbw/fbw/fbwlb/znwlqc/xwdt/3334.html) 17 September.

Bibliographic records retain their original languages for comparison. Editorial notes are translated into English. Source-check notes below report the Chinese manuscript’s existing checks, not new verification during this synchronization. The Chinese epigraph edition remains listed with its translators and provenance.

Amodei, D., C. Olah, J. Steinhardt, P. Christiano, J. Schulman, and D. Mané. 2016. “Concrete Problems in AI Safety.” arXiv:1606.06565.

ARC Prize. 2024. [“OpenAI o3 Breakthrough High Score on ARC-AGI-Pub.”](https://arcprize.org/blog/oai-o3-pub-breakthrough) 20 December.

Aristotle. *Physics*, II.1, 192b8–23. Translated by R. P. Hardie and R. K. Gaye.

ASIS International. 2025. [*Understanding the Evolving Role of Security: 2025 Security Trends Research.*](https://www.asisonline.org/globalassets/publications-and-resources/asis-2025-security-trends-research-report.pdf) ASIS Security Issues Research. Sponsored by Resolver.

Assran, M., et al. 2025. [“V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning.”](https://arxiv.org/abs/2506.09985) arXiv:2506.09985.

Autel Robotics. 2025. [“道通智能携空地一体 集群智慧解决方案亮相2025深圳国际无人机展览会。”](https://www.autelrobotics.cn/news/20250526/) 26 May.

Autel Robotics. n.d. [“高速巡检解决方案。”](https://www.autelrobotics.cn/solutions/highway-inspection/) Accessed 28 November 2026.

Barke, S., M. B. James, and N. Polikarpova. 2022. [“Grounded Copilot: How Programmers Interact with Code-Generating Models.”](https://arxiv.org/abs/2206.15000) arXiv:2206.15000v3. The chapter uses the observational design and two interaction modes reported in the abstract.

Becker, J., N. Rush, B. Barnes, and D. Rein. 2025. “Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity.” arXiv:2507.09089.

Bender, E. M., and A. Koller. 2020. “Climbing towards NLU: On Meaning, Form, and Understanding in the Age of Data.” *Proceedings of ACL 2020*, 5185–5198.

Berkeley, E. C. 1949. [*Giant Brains, or Machines That Think.*](https://www.gutenberg.org/files/68991/68991-h/68991-h.htm) Wiley.

Binet, A., and T. Simon. 1905. “Méthodes nouvelles pour le diagnostic du niveau intellectuel des anormaux.” *L'Année psychologique* 11: 191–244.

Bjorck, J., F. Castañeda, N. Cherniadev, et al. 2025. [“GR00T N1: An Open Foundation Model for Generalist Humanoid Robots.”](https://arxiv.org/abs/2503.14734) arXiv:2503.14734.

Black, K., et al. 2024. [“π₀: A Vision-Language-Action Flow Model for General Robot Control.”](https://arxiv.org/abs/2410.24164) arXiv:2410.24164.

Block, N. 1981. “Psychologism and Behaviorism.” *The Philosophical Review* 90(1): 5–43.

Boring, E. G. 1923. “Intelligence as the Tests Test It.” *The New Republic* 35: 35–37.

Borsboom, D., G. J. Mellenbergh, and J. van Heerden. 2004. “The Concept of Validity.” *Psychological Review* 111(4): 1061–1071. https://doi.org/10.1037/0033-295X.111.4.1061.

Bostrom, N. 2014. *Superintelligence: Paths, Dangers, Strategies*. Oxford University Press.

Brentano, F. 1874. *Psychologie vom empirischen Standpunkte* [*Psychology from an Empirical Standpoint*].

Bringsjord, S., P. Bello, and D. Ferrucci. 2001. “Creativity, the Turing Test, and the (Better) Lovelace Test.” *Minds and Machines* 11(1): 3–27. https://doi.org/10.1023/A:1011206622741.

Bringsjord, S., and B. Schimanski. 2003. “What Is Artificial Intelligence? Psychometric AI as an Answer.” *IJCAI 2003*.


Brohan, A., N. Brown, J. Carbajal, et al. 2023. [“RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control.”](https://proceedings.mlr.press/v229/zitkovich23a.html) *Proceedings of The 7th Conference on Robot Learning*, PMLR 229: 2165–2183. [arXiv:2307.15818](https://arxiv.org/abs/2307.15818).

Brooks, R. A. 1991. “Intelligence without Representation.” *Artificial Intelligence* 47: 139–159.

Brown, T. B., et al. 2020. [“Language Models Are Few-Shot Learners.”](https://arxiv.org/abs/2005.14165) *Advances in Neural Information Processing Systems* 33.

Bush, V. 1945. [“As We May Think.”](https://www.theatlantic.com/magazine/archive/1945/07/as-we-may-think/303881/) *The Atlantic*, July.

Byrne, K., and F. Xia. 2025. [“Building the Next Generation of Physical Agents with Gemini Robotics-ER 1.5.”](https://developers.googleblog.com/building-the-next-generation-of-physical-agents-with-gemini-robotics-er-15/) *Google Developers Blog*, September 25.

Caesar, H., J. Kabzan, K. S. Tan, et al. 2021. [“nuPlan: A closed-loop ML-based planning benchmark for autonomous vehicles.”](https://arxiv.org/abs/2106.11810) arXiv:2106.11810.

California DMV. 2023. [“DMV Statement on Cruise LLC Suspension.”](https://www.dmv.ca.gov/portal/news-and-media/dmv-statement-on-cruise-llc-suspension/) 24 October.

Callaway, F., S. Gul, P. M. Krueger, T. L. Griffiths, and F. Lieder. 2018. [“Learning to Select Computations.”](https://arxiv.org/abs/1711.06892) *Proceedings of the 34th Conference on Uncertainty in Artificial Intelligence*: 776–785.

Carnap, R. 1950/1962. *Logical Foundations of Probability*. 2nd ed. University of Chicago Press. Chapter I, §§2–5.

Carroll, J. B. 1993. *Human Cognitive Abilities: A Survey of Factor-Analytic Studies*. Cambridge University Press.

Center for AI Safety, Scale AI, and HLE Contributors Consortium. 2026. [“A Benchmark of Expert-Level Academic Questions to Assess AI Capabilities.”](https://www.nature.com/articles/s41586-025-09962-4) *Nature* 649: 1139–1146. https://doi.org/10.1038/s41586-025-09962-4.


Chen, M., et al. 2021. “Evaluating Large Language Models Trained on Code.” arXiv:2107.03374.

Chervonyi, Y., T. H. Trinh, M. Olšák, X. Yang, H. H. Nguyen, M. Menegali, J. Jung, J. Kim, V. Verma, Q. V. Le, and T. Luong. 2025. [“Gold-medalist Performance in Solving Olympiad Geometry with AlphaGeometry2.”](https://www.jmlr.org/papers/v26/25-1654.html) *Journal of Machine Learning Research* 26(241): 1–39.

Chi, M. T. H., R. Glaser, and M. J. Farr, eds. 1988. *The Nature of Expertise*. Lawrence Erlbaum.

Chi, W., V. Chen, et al. 2025. “Copilot Arena: A Platform for Code LLM Evaluation in the Wild.” [arXiv:2502.09328](https://arxiv.org/abs/2502.09328).

Chiang, W.-L., L. Zheng, Y. Sheng, et al. 2024. “Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference.” *ICML 2024*. [arXiv:2403.04132](https://arxiv.org/abs/2403.04132).

Chollet, F. 2019. “On the Measure of Intelligence.” [arXiv:1911.01547](https://arxiv.org/abs/1911.01547).

Delétang, G., A. Ruoss, et al. 2024. “Language Modeling Is Compression.” *ICLR 2024*. [arXiv:2309.10668](https://arxiv.org/abs/2309.10668).

Dennett, D. C. 1987. *The Intentional Stance*. MIT Press.

Dohare, S., J. F. Hernandez-Garcia, Q. Lan, P. Rahman, A. R. Mahmood, and R. S. Sutton. 2024. [“Loss of Plasticity in Deep Continual Learning.”](https://doi.org/10.1038/s41586-024-07711-7) *Nature* 632: 768–774.

Dratsch, T., X. Chen, et al. 2023. [“Automation Bias in Mammography: The Impact of Artificial Intelligence BI-RADS Suggestions on Reader Performance.”](https://doi.org/10.1148/radiol.222176) *Radiology* 307(4): e222176.


DJI. 2026a. [“Copilot 远程控制。”](https://fh.dji.com/user-manual/cn/copilot-assistant/copilot-remote-control.html) 《大疆司空2使用说明》。23 November; accessed 28 November 2026.

DJI. 2026b. [“Copilot 自动化工作流搭建。”](https://fh.dji.com/user-manual/cn/copilot-assistant/copilot-workflow-generation.html) 《大疆司空2使用说明》。Accessed 28 November 2026.

DJI Enterprise. 2025. [“Dole Philippine Enhances Local Pineapple Farm Security with DJI Dock 2.”](https://enterprise-insights.dji.com/blog/dock2-usercase-philippines-2025) 7 May.

Dreyfus, H. L. 1972/1992. *What Computers Can't Do: A Critique of Artificial Reason*. Harper & Row. Revised as *What Computers Still Can't Do*. MIT Press, 1992.

Drone Industry Insights. 2025. [*Global State of Drones 2025.*](https://www.air-shot.ch/media/pdf/Dronaii-Global-State-of-Drones-2025.pdf) White paper, October. By Hendrik Bödecker and Kay Wackwitz.

Euro NCAP. 2024. [“Euro NCAP releases Assisted Highway Driving Gradings for Five Popular Car Models.”](https://news.euroncap.com/safercars/latest-news/euro-ncap-releases-assisted-highway-driving-gradings-for-five-popular-car-models/s/20540c61-ed7d-4e7e-bc8b-8031eeb4261a) 23 October.

Euro NCAP. 2025. [“BYD ATTO 3: 2025 Assisted Driving.”](https://www.euroncap.com/assessments/byd/atto%2B3/a032/) 2022 model year, software version 13.1.32.2505120.1; rating: Moderate.

European Union. 2024. Regulation (EU) 2024/1689 (Artificial Intelligence Act), art. 3(1). [Official text](https://eur-lex.europa.eu/eli/reg/2024/1689/oj).

Feigenbaum, E. A. 2003. “Some Challenges and Grand Challenges for Computational Intelligence.” *Journal of the ACM* 50(1): 32–40.

Finn, C., P. Abbeel, and S. Levine. 2017. [“Model-Agnostic Meta-Learning for Fast Adaptation of Deep Networks.”](https://proceedings.mlr.press/v70/finn17a.html) *Proceedings of the 34th International Conference on Machine Learning*, PMLR 70: 1126–1135.

Fodor, J. A., and Z. W. Pylyshyn. 1988. “Connectionism and Cognitive Architecture: A Critical Analysis.” *Cognition* 28(1–2): 3–71.

Friedman, N. 2021. [“Introducing GitHub Copilot: Your AI Pair Programmer.”](https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/) GitHub Blog, 29 June.

Gandhi, S. 2026. [“DJI FlightHub 2 Update Adds AI Copilot And Safesky Integration.”](https://shop.coptrz.com/blogs/news/dji-flighthub-2-update-adds-ai-copilot-and-safesky-integration) Coptrz, 9 April.

Galatzer-Levy, I. R., D. Munday, J. McGiffin, X. Liu, D. Karmon, I. Labzovsky, R. Moroshko, A. Zait, and D. McDuff. 2024. “The Cognitive Capabilities of Generative AI: A Comparative Analysis with Human Benchmarks.” Preprint. [arXiv:2410.07391](https://arxiv.org/abs/2410.07391).

Gamez, D. 2025. [“P: A Universal Measure of Predictive Intelligence.”](https://arxiv.org/abs/2505.24426) Preprint, arXiv:2505.24426.

Gardner, H. 1983. *Frames of Mind: The Theory of Multiple Intelligences*. Basic Books.

Gignac, G. E., and D. Ilić. 2025. “Psychometrically Derived 60-Question Benchmarks: Substantial Efficiencies and the Possibility of Human-AI Comparisons.” *Intelligence* 110: 101922. [doi:10.1016/j.intell.2025.101922](https://doi.org/10.1016/j.intell.2025.101922).

Gignac, G. E., and E. T. Szodorai. 2024. “Defining Intelligence: Bridging the Gap between Human and Artificial Perspectives.” *Intelligence* 104: 101832. [doi:10.1016/j.intell.2024.101832](https://doi.org/10.1016/j.intell.2024.101832).

Goodfellow, I., Y. Bengio, and A. Courville. 2016. [*Deep Learning*.](https://www.deeplearningbook.org/) MIT Press.

Google DeepMind. n.d. [“AlphaGo.”](https://deepmind.google/research/alphago/) The project page includes Lee Sedol’s testimony; recorded access date: 28 November 2026.

Gottfredson, L. S. 1997. “Mainstream Science on Intelligence: An Editorial with 52 Signatories, History, and Bibliography.” *Intelligence* 24(1): 13–23.

Grier, D. A. 2005. *When Computers Were Human*. Princeton University Press.

Guan, X. 2023. [*Is AI Intelligent Because of Its Instrumental Rationality?*](https://philpapers.org/archive/GUAIAI.pdf) Thesis, Honour School of Mathematics and Philosophy (Part C), University of Oxford.

Guo, D., D. Yang, H. Zhang, et al. 2025. “DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning.” *Nature* 645(8081): 633–638. [https://doi.org/10.1038/s41586-025-09422-z](https://doi.org/10.1038/s41586-025-09422-z).

Hafner, D., J. Pasukonis, J. Ba, and T. Lillicrap. 2025. [“Mastering Diverse Control Tasks through World Models.”](https://www.nature.com/articles/s41586-025-08744-2) *Nature*. doi:10.1038/s41586-025-08744-2.

Harnad, S. 1991. “Other Bodies, Other Minds: A Machine Incarnation of an Old Philosophical Problem.” *Minds and Machines* 1: 43–54.

He, K., X. Zhang, S. Ren, and J. Sun. 2016. [“Deep Residual Learning for Image Recognition.”](https://doi.org/10.1109/CVPR.2016.90) *Proceedings of the IEEE Conference on Computer Vision and Pattern Recognition*: 770–778.

Hendrycks, D., C. Burns, S. Basart, et al. 2021. “Measuring Massive Multitask Language Understanding.” *ICLR 2021*. [arXiv:2009.03300](https://arxiv.org/abs/2009.03300).

Hendrycks, D., et al. 2025. “A Definition of AGI.” [arXiv:2510.18212](https://arxiv.org/abs/2510.18212).

Hernández-Orallo, J. 2017. *The Measure of All Minds: Evaluating Natural and Artificial Intelligence*. Cambridge University Press.

Hernández-Orallo, J., and D. L. Dowe. 2010. [“Measuring Universal Intelligence: Towards an Anytime Intelligence Test.”](https://doi.org/10.1016/j.artint.2010.09.006) *Artificial Intelligence* 174(18): 1508–1539.

Hilpinen, R. 1999. “Artifact.” *Stanford Encyclopedia of Philosophy*. First published 1999.

Hoffmann, J., et al. 2022. [“Training Compute-Optimal Large Language Models.”](https://arxiv.org/abs/2203.15556) *Advances in Neural Information Processing Systems* 35.

Hofmann, T., B. Schölkopf, and A. J. Smola. 2008. [“Kernel Methods in Machine Learning.”](https://arxiv.org/abs/math/0701907) *The Annals of Statistics* 36(3): 1171–1220. https://doi.org/10.1214/009053607000000677.

Hutter, M. 2005. *Universal Artificial Intelligence*. Springer.

Hutter Prize. 2006. “Prize for Compressing Human Knowledge.” [hutter1.net/prize](https://www.hutter1.net/prize/).

Irvin, J., P. Rajpurkar, M. Ko, et al. 2019. [“CheXpert: A Large Chest Radiograph Dataset with Uncertainty Labels and Expert Comparison.”](https://doi.org/10.1609/aaai.v33i01.3301590) *Proceedings of the AAAI Conference on Artificial Intelligence* 33(1): 590–597. The evaluation design was also checked against the [official benchmark description](https://stanfordmlgroup.github.io/competitions/chexpert/).

IUPAC. 2025. “Chemical element.” *Compendium of Chemical Terminology (the Gold Book)*, 5th ed., online version 5.0.0. [Entry](https://goldbook.iupac.org/terms/view/C01022). https://doi.org/10.1351/goldbook.C01022.

J.D. Power. 2024. [“Skepticism to Advocacy: Most Consumers Have Positive Experience with Robotaxis, JD Power Finds.”](https://www.jdpower.com/business/press-releases/2024-us-robotaxi-experience-study) *2024 U.S. Robotaxi Experience Study*. Press release, 8 October.

Jain, N. 2026. [“How We Compare Model Quality in Cursor.”](https://cursor.com/blog/cursorbench) Cursor, 11 March.

Jia, X., Z. Yang, Q. Li, Z. Zhang, and J. Yan. 2024. [“Bench2Drive: Towards Multi-Ability Benchmarking of Closed-Loop End-To-End Autonomous Driving.”](https://papers.nips.cc/paper_files/paper/2024/hash/017761f94a1cd66d01c041aff85492c4-Abstract-Datasets_and_Benchmarks_Track.html) *Advances in Neural Information Processing Systems* 37. Evaluation details were checked against [author version 3](https://arxiv.org/html/2406.03877v3).

Jimenez, C. E., et al. 2024. “SWE-bench: Can Language Models Resolve Real-World GitHub Issues?” *ICLR 2024*.

Jones, C. R., and B. K. Bergen. 2026. “Large language models pass a standard three-party Turing test.” *Proceedings of the National Academy of Sciences* 123(21): e2524472123. [https://doi.org/10.1073/pnas.2524472123](https://doi.org/10.1073/pnas.2524472123).

Jung, J., M. Lutz, I. Sen, and M. Strohmaier. 2026. “Do Psychometric Tests Work for Large Language Models? Evaluation of Tests on Sexism, Racism, and Morality.” *Proceedings of the 19th Conference of the European Chapter of the Association for Computational Linguistics (Volume 1: Long Papers)*, 8143–8173. [doi:10.18653/v1/2026.eacl-long.380](https://aclanthology.org/2026.eacl-long.380/).

Koralus, P. 2023. *Reason and Inquiry: The Erotetic Theory*. Oxford University Press. [doi:10.1093/oso/9780198823766.001.0001](https://doi.org/10.1093/oso/9780198823766.001.0001).

Korea JoongAng Daily and The Korea Times. 2026. Reports of Shin Jin-seo’s handicap match against KataGo, 21 July.

Kusano, K. D., J. M. Scanlon, Y.-H. Chen, et al. 2024. [“Comparison of Waymo rider-only crash data to human benchmarks at 7.1 million miles.”](https://doi.org/10.1080/15389588.2024.2380786) *Traffic Injury Prevention*. The chapter’s source check used the [author preprint](https://arxiv.org/abs/2312.12675).

Lang, H., et al. 2026. “EmbodiRSI: Recursive Self-Improvement for Data-Efficient Robot Adaptation.” [arXiv:2609.38905v4](https://arxiv.org/abs/2609.38905v4). Preprint.

Lång, K., et al. 2023. [“Artificial intelligence-supported screen reading versus standard double reading in the Mammography Screening with Artificial Intelligence trial (MASAI): a clinical safety analysis of a randomised, controlled, non-inferiority, single-blinded, screening accuracy study.”](https://doi.org/10.1016/S1470-2045(23)00298-X) *The Lancet Oncology* 24(8): 936–944.

Lane, R., A. Hay, A. Schwarz, D. M. Berry, and J. Shrager. 2025. [“ELIZA Reanimated: The World's First Chatbot Restored on the World's First Time Sharing System.”](https://arxiv.org/abs/2501.06707) arXiv:2501.06707. ELIZA’s historical characterization was checked against the author preprint’s abstract.

Langlotz, C. P. 2019. [“Will Artificial Intelligence Replace Radiologists?”](https://doi.org/10.1148/ryai.2019190058) *Radiology: Artificial Intelligence* 1(3): e190058.

LeCun, Y., Y. Bengio, and G. Hinton. 2015. “Deep Learning.” *Nature* 521: 436–444.

LeCun, Y., L. Bottou, Y. Bengio, and P. Haffner. 1998. [“Gradient-Based Learning Applied to Document Recognition.”](https://bottou.org/papers/lecun-98h) *Proceedings of the IEEE* 86(11): 2278–2324.

Legg, S., and M. Hutter. 2007a. “Universal Intelligence: A Definition of Machine Intelligence.” *Minds and Machines* 17(4): 391–444.

Legg, S., and M. Hutter. 2007b. “A Collection of Definitions of Intelligence.” In *Advances in Artificial General Intelligence*, Frontiers in Artificial Intelligence and Applications 157: 17–24. [arXiv:0706.3639](https://arxiv.org/abs/0706.3639).

Legg, S., and J. Veness. 2013. [“An Approximation of the Universal Intelligence Measure.”](https://doi.org/10.1007/978-3-642-44958-1_18) In *Algorithmic Probability and Friends. Bayesian Prediction and Artificial Intelligence*, edited by D. L. Dowe, 236–249. Lecture Notes in Computer Science 7070. Springer. [Preprint](https://arxiv.org/abs/1109.5951).

Lehman, J., J. Clune, D. Misevic, et al. 2020. “The Surprising Creativity of Digital Evolution: A Collection of Anecdotes from the Evolutionary Computation and Artificial Life Research Communities.” *Artificial Life* 26(2): 274–306. [https://doi.org/10.1162/artl_a_00319](https://doi.org/10.1162/artl_a_00319).

Leike, J., and M. Hutter. 2015a. [“Bad Universal Priors and Notions of Optimality.”](https://proceedings.mlr.press/v40/Leike15.html) *Proceedings of the 28th Conference on Learning Theory*, PMLR 40: 1244–1259.

Leike, J., and M. Hutter. 2015b. “On the Computability of AIXI.” *UAI 2015*. [arXiv:1510.05572](https://arxiv.org/abs/1510.05572).

Liang, J., W. Huang, F. Xia, P. Xu, K. Hausman, B. Ichter, P. Florence, and A. Zeng. 2023. [“Code as Policies: Language Model Programs for Embodied Control.”](https://arxiv.org/abs/2209.07753) *2023 IEEE International Conference on Robotics and Automation (ICRA)*, IEEE. arXiv:2209.07753.

Lieder, F., and T. L. Griffiths. 2020. [“Resource-Rational Analysis: Understanding Human Cognition as the Optimal Use of Limited Computational Resources.”](https://cocosci.princeton.edu/papers/liederresource.pdf) *Behavioral and Brain Sciences* 43: e1. https://doi.org/10.1017/S0140525X1900061X.

Lin, H. 2022. [“Bayesian Epistemology.”](https://plato.stanford.edu/entries/epistemology-bayesian/) *The Stanford Encyclopedia of Philosophy*, §§1.2, 2. First published 13 June 2022.

Lohr, S. 2025. [“Your A.I. Radiologist Will Not Be With You Soon.”](https://careercenter.wesleyan.edu/blog/2026/02/04/your-a-i-radiologist-will-not-be-with-you-soon/) *The New York Times*, 14 May. The source check used the full reprint published by Wesleyan University’s Gordon Career Center on 4 February 2026.

Lopez-Paz, D., and M. Ranzato. 2017. “Gradient Episodic Memory for Continual Learning.” *Advances in Neural Information Processing Systems* 30. [arXiv:1706.08840](https://arxiv.org/abs/1706.08840).

Mahoney, M. V. 1999. [“Text Compression as a Test for Artificial Intelligence.”](https://www.mattmahoney.net/AAAI99-177.pdf) AAAI-99 poster.

Marcus, G. 2020. “The Next Decade in AI: Four Steps Towards Robust Artificial Intelligence.” [arXiv:2002.06177](https://arxiv.org/abs/2002.06177).

McCarthy, J. 2007. “What Is Artificial Intelligence?” Stanford University. Revised 12 November.

METR. 2026. “We are changing our developer productivity experiment design.” 24 February.

Min, R., T. Pang, C. Du, Q. Liu, M. Cheng, and M. Lin. 2025. “Improving Your Model Ranking on Chatbot Arena by Vote Rigging.” *ICML 2025*. [arXiv:2501.17858](https://arxiv.org/abs/2501.17858).

MIT Technology Review. 2026. “AI is rewiring how the world's best Go players think.” 27 February.



Morris, M. R., J. Sohl-Dickstein, N. Fiedel, T. Warkentin, A. Dafoe, A. Faust, C. Farabet, and S. Legg. 2024. [“Position: Levels of AGI for Operationalizing Progress on the Path to AGI.”](https://proceedings.mlr.press/v235/morris24b.html) *Proceedings of the 41st International Conference on Machine Learning*, PMLR 235: 36308–36321.

National Bureau of Standards. 1950. [*Projects and Publications of the National Applied Mathematics Laboratories: A Quarterly Report, April through June 1950.*](https://nvlpubs.nist.gov/nistpubs/Legacy/RPT/nbsreportApr-Jun1950.pdf)

Neisser, U., G. Boodoo, T. J. Bouchard, et al. 1996. “Intelligence: Knowns and Unknowns.” *American Psychologist* 51(2): 77–101.

Newell, A., and H. A. Simon. 1963. ["Computers in Psychology."](https://iiif.library.cmu.edu/file/Simon_box00064_fld04931_bdl0001_doc0001/Simon_box00064_fld04931_bdl0001_doc0001.pdf) In *Handbook of Mathematical Psychology*, vol. 1, edited by R. D. Luce, R. R. Bush, and E. Galanter. Wiley. Sections 7.2-7.3.

Newell, A., and H. A. Simon. 1976. “Computer Science as Empirical Inquiry: Symbols and Search.” *Communications of the ACM* 19(3): 113–126.

NHTSA. n.d. [“Automated Vehicle Safety.”](https://www.nhtsa.gov/vehicle-safety/automated-vehicle-safety) “The Road to Full Automation.” Accessed 28 November 2026.

Nguyen, H. Q., K. Lam, L. T. Le, et al. 2022. [“VinDr-CXR: An open dataset of chest X-rays with radiologist’s annotations.”](https://doi.org/10.1038/s41597-022-01498-w) *Scientific Data* 9: 429.

Nilsson, N. J. 2005. “Human-Level Artificial Intelligence? Be Serious!” *AI Magazine* 26(4): 68–75.

NIST. n.d. [“Prehistory: The Math Tables Project.”](https://www.nist.gov/mathematics-statistics/prehistory-math-tables-project)

OECD. 2024. [“Explanatory Memorandum on the Updated OECD Definition of an AI System.”](https://doi.org/10.1787/623da898-en) OECD Artificial Intelligence Papers, No. 8.

OpenAI. 2018. [“OpenAI Charter.”](https://openai.com/charter/)

OpenAI. 2025. [“Measuring the Performance of Our Models on Real-World Tasks.”](https://openai.com/index/gdpval/) 25 September.(GDPval)

Ouyang, L., et al. 2022. [“Training Language Models to Follow Instructions with Human Feedback.”](https://proceedings.neurips.cc/paper_files/paper/2022/hash/b1efde53be364a73914f58805a001731-Abstract.html) *Advances in Neural Information Processing Systems* 35.

Park, J. S., J. C. O’Brien, C. J. Cai, M. R. Morris, P. Liang, and M. S. Bernstein. 2023. [“Generative Agents: Interactive Simulacra of Human Behavior.”](https://arxiv.org/abs/2304.03442) *Proceedings of UIST 2023*. https://doi.org/10.1145/3586183.3606763.

Paulk, D. 2017. [“Ke Jie, Humanity’s Last Hope, Loses to AlphaGo by Half a Point.”](https://www.sixthtone.com/news/1000242) *Sixth Tone*, 23 May.

Pfeifer, R., M. Lungarella, and F. Iida. 2007. [“Self-Organization, Embodiment, and Biologically Inspired Robotics.”](https://doi.org/10.1126/science.1145803) *Science* 318(5853): 1088–1093.


RSNA. 2019. [“Editorial: Will Artificial Intelligence Replace Radiologists?”](https://www.rsna.org/news/2019/may/ai-editorial-langlotz) 17 May. The source check used this public account of Langlotz’s editorial.

Raji, I. D., E. M. Bender, A. Paullada, E. Denton, and A. Hanna. 2021. “AI and the Everything in the Whole Wide World Benchmark.” *NeurIPS 2021, Datasets and Benchmarks*.

Rajpurkar, P., J. Irvin, et al. 2017. [“CheXNet: Radiologist-Level Pneumonia Detection on Chest X-Rays with Deep Learning.”](https://arxiv.org/abs/1711.05225) arXiv:1711.05225.

Rao, A. S., and M. P. Georgeff. 1995. [“BDI Agents: From Theory to Practice.”](https://cdn.aaai.org/ICMAS/1995/ICMAS95-042.pdf) *Proceedings of the First International Conference on Multiagent Systems*: 312–319.

Riedl, M. O. 2014. “The Lovelace 2.0 Test of Artificial Creativity and Intelligence.” [arXiv:1410.6142](https://arxiv.org/abs/1410.6142).

Rumelhart, D. E., J. L. McClelland, and the PDP Research Group. 1986. *Parallel Distributed Processing: Explorations in the Microstructure of Cognition*. 2 vols. MIT Press.

Russell, S. 2016. [“Rationality and Intelligence: A Brief Update.”](https://aima.cs.berkeley.edu/~russell/papers/ptai13-intelligence.pdf) In *Fundamental Issues of Artificial Intelligence*, edited by V. C. Müller. Springer.

Russell, S., and P. Norvig. 2020. *Artificial Intelligence: A Modern Approach*. 4th ed. Pearson. Chapters 1–2.

Russell, S., and D. Subramanian. 1995. [“Provably Bounded-Optimal Agents.”](https://arxiv.org/abs/cs/9505103) *Journal of Artificial Intelligence Research* 2: 575–609. https://doi.org/10.1613/jair.133.

Russell, S., and E. Wefald. 1991. [“Principles of Metareasoning.”](https://doi.org/10.1016/0004-3702(91)90015-C) *Artificial Intelligence* 49(1–3): 361–395.

Saha, A., J. S. Bosma, J. J. Twilt, et al. 2024. [“Artificial intelligence and radiologists in prostate cancer detection on MRI (PI-CAI): an international, paired, non-inferiority, confirmatory study.”](https://doi.org/10.1016/S1470-2045(24)00220-1) *The Lancet Oncology* 25(7): 879–887.

SAE International. 2021. [“Taxonomy and Definitions for Terms Related to Driving Automation Systems for On-Road Motor Vehicles.”](https://doi.org/10.4271/J3016_202104) SAE J3016_202104. 30 April.

Scanlon, J. M., K. D. Kusano, J. Engström, and T. Victor. 2022. [“Collision Avoidance Effectiveness of an Automated Driving System Using a Human Driver Behavior Reference Model in Reconstructed Fatal Collisions.”](https://waymo.com/safety/collision-avoidance-benchmarking) Waymo research manuscript.

Schmidt, F. L., and J. E. Hunter. 1998. “The Validity and Utility of Selection Methods in Personnel Psychology: Practical and Theoretical Implications of 85 Years of Research Findings.” *Psychological Bulletin* 124(2): 262–274.

Searle, J. R. 1980. “Minds, Brains, and Programs.” *Behavioral and Brain Sciences* 3(3): 417–457.

Searle, J. R. 1983. *Intentionality: An Essay in the Philosophy of Mind*. Cambridge University Press.

Searle, J. R. 1990. [“Consciousness, Explanatory Inversion, and Cognitive Science.”](https://doi.org/10.1017/S0140525X00080304) *Behavioral and Brain Sciences* 13(4): 585–596.

Searle, J. R. 1992. *The Rediscovery of the Mind*. MIT Press.

Searle, J. R. 1995. *The Construction of Social Reality*. Free Press.

Searles, A., Y. Nakatsuka, E. Ozturk, A. Paverd, G. Tsudik, and A. Enkoji. 2023. [“An Empirical Study & Evaluation of Modern CAPTCHAs.”](https://www.usenix.org/system/files/usenixsecurity23-searles.pdf) *32nd USENIX Security Symposium*.

Shieber, S. M. 1994. “Lessons from a Restricted Turing Test.” *Communications of the ACM* 37(6): 70–78.

Shin, M., J. Kim, B. van Opheusden, and T. L. Griffiths. 2023. “Superhuman artificial intelligence can improve human decision-making by increasing novelty.” *Proceedings of the National Academy of Sciences* 120(12): e2214840120. https://doi.org/10.1073/pnas.2214840120.

Shinn, N., F. Cassano, A. Gopinath, K. Narasimhan, and S. Yao. 2023. [“Reflexion: Language Agents with Verbal Reinforcement Learning.”](https://arxiv.org/abs/2303.11366) *Advances in Neural Information Processing Systems* 36.

Silver, D., and D. Hassabis. 2016. [“AlphaGo: Mastering the ancient game of Go with Machine Learning.”](https://research.google/blog/alphago-mastering-the-ancient-game-of-go-with-machine-learning/) *Google Research*, 27 January.

Silver, D., A. Huang, C. J. Maddison, et al. 2016. [“Mastering the game of Go with deep neural networks and tree search.”](https://doi.org/10.1038/nature16961) *Nature* 529: 484–489.

Simon, H. A. 1955. “A Behavioral Model of Rational Choice.” *The Quarterly Journal of Economics* 69(1): 99–118.

Simon, H. A. 1969/1996. *The Sciences of the Artificial*. 3rd ed. MIT Press. Chapter 1.

Skalse, J., N. Howe, D. Krasheninnikov, and D. Krueger. 2022. “Defining and Characterizing Reward Gaming.” *Advances in Neural Information Processing Systems* 35: 9460–9471. [arXiv:2209.13085](https://arxiv.org/abs/2209.13085).

Skydio. 2026. [“Flight to Insight: How AEP Ohio Is Using Drones & AI to Turn Inspections into Uptime.”](https://live.skydio.com/public/videos/aep-flight-to-insight) Webinar and transcript, featuring Jake Reed, Christina Park, Corey Hitchcock, and Chris Nielsen. 21 January.

Skydio. n.d. [“Frequently Asked Questions About Security Command.”](https://www.skydio.com/software/security-command/faqs) Accessed 28 November 2026.

Smith, L. B., and M. Gasser. 2005. “The Development of Embodied Cognition: Six Lessons from Babies.” *Artificial Life* 11(1–2): 13–30.

Snell, C., J. Lee, K. Xu, and A. Kumar. 2025. [“Scaling LLM Test-Time Compute Optimally Can Be More Effective than Scaling Parameters for Reasoning.”](https://arxiv.org/abs/2408.03314) *The Thirteenth International Conference on Learning Representations (ICLR 2025)*.

Solomonoff, R. J. 1964. “A Formal Theory of Inductive Inference,” Parts I and II. *Information and Control* 7(1): 1–22; 7(2): 224–254.

Spearman, C. 1904. “‘General Intelligence,’ Objectively Determined and Measured.” *The American Journal of Psychology* 15(2): 201–292.

Stanford ML Group. n.d. [“CheXpert: A Large Chest X-Ray Dataset And Competition.”](https://stanfordmlgroup.github.io/competitions/chexpert/) Official evaluation and leaderboard documentation.

Sternberg, R. J. 1985. *Beyond IQ: A Triarchic Theory of Human Intelligence*. Cambridge University Press.

Sumers, T. R., S. Yao, K. Narasimhan, and T. L. Griffiths. 2024. [“Cognitive Architectures for Language Agents.”](https://arxiv.org/abs/2309.02427) *Transactions on Machine Learning Research*.

Sutton, R. 2019. [“The Bitter Lesson.”](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) 13 March.

SWE-bench. n.d. [“SWE-bench Verified.”](https://www.swebench.com/verified)

Tanno, R., D. G. T. Barrett, A. Sellergren, et al. 2025. [“Collaboration between clinicians and vision–language models in radiology report generation.”](https://doi.org/10.1038/s41591-024-03302-1) *Nature Medicine* 31: 599–608. Online publication: 7 November 2024.

Teoh, E. R., D. G. Kidd, and L. E. Riexinger. 2026. [“Rise of the machines: crash experiences of highly automated vehicles and human drivers.”](https://www.iihs.org/research-areas/bibliography/ref/2374) Insurance Institute for Highway Safety, July. The source check used the research summary published by the institution.

Tesler, L. n.d. [“Adages and Coinages.”](https://www.nomodes.com/larry-tesler-consulting/adages-and-coinages) nomodes.com. “Intelligence is whatever machines haven't done yet.”

Thorn, E., S. C. Kimmel, and M. Chaka. 2018. [*A Framework for Automated Driving System Testable Cases and Scenarios.*](https://www.nhtsa.gov/sites/nhtsa.gov/files/documents/13882-automateddrivingsystems_092618_v1a_tag.pdf) NHTSA, DOT HS 812 623.

Thrun, S., M. Montemerlo, H. Dahlkamp, et al. 2006. [“Stanley: The Robot That Won the DARPA Grand Challenge.”](https://doi.org/10.1002/rob.20147) *Journal of Field Robotics* 23(9): 661–692.

Turing, A. M. 1950. “Computing Machinery and Intelligence.” *Mind* 59(236): 433–460.

United States. 2021. National Artificial Intelligence Initiative Act of 2020, Pub. L. 116–283, div. E, §5002(3), enacted 1 January 2021. [15 U.S.C. §9401(3)](https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title15-section9401&num=0&edition=prelim).

van der Maas, H. L. J., C. V. Dolan, R. P. P. P. Grasman, J. M. Wicherts, H. M. Huizenga, and M. E. J. Raijmakers. 2006. “A Dynamical Model of General Intelligence: The Positive Manifold of Intelligence by Mutualism.” *Psychological Review* 113(4): 842–861. https://doi.org/10.1037/0033-295X.113.4.842.

Vaswani, A., et al. 2017. [“Attention Is All You Need.”](https://arxiv.org/abs/1706.03762) *Advances in Neural Information Processing Systems* 30.

von Ahn, L., M. Blum, N. J. Hopper, and J. Langford. 2003. “CAPTCHA: Using Hard AI Problems for Security.” *EUROCRYPT 2003*, LNCS 2656: 294–311.

Wang, G., Y. Xie, Y. Jiang, A. Mandlekar, C. Xiao, Y. Zhu, L. Fan, and A. Anandkumar. 2024. [“Voyager: An Open-Ended Embodied Agent with Large Language Models.”](https://arxiv.org/abs/2305.16291) *Transactions on Machine Learning Research*.

Wang, P. 2019. [“On Defining Artificial Intelligence.”](https://cis.temple.edu/tagit/publications/PAGI-TR-9.pdf) *Journal of Artificial General Intelligence* 10(2): 1–37.

Wang, T. T., A. Gleave, T. Tseng, K. Pelrine, et al. 2023. [“Adversarial Policies Beat Superhuman Go AIs.”](https://proceedings.mlr.press/v202/wang23g.html) *Proceedings of the 40th International Conference on Machine Learning*, PMLR 202: 35655–35739.

Warwick, K., and H. Shah. 2016. [“Can Machines Think? A Report on Turing Test Experiments at the Royal Society.”](https://doi.org/10.1080/0952813X.2015.1055826) *Journal of Experimental & Theoretical Artificial Intelligence* 28(6): 989–1007.

Wechsler, D. 1944. *The Measurement of Adult Intelligence*. 3rd ed. Williams & Wilkins. Chapter 1, p. 3.

Weizenbaum, J. 1966. [“ELIZA—a computer program for the study of natural language communication between man and machine.”](https://doi.org/10.1145/365153.365168) *Communications of the ACM* 9(1): 36–45.

Weizenbaum, J. 1976. *Computer Power and Human Reason*. Freeman.

Wu, D. J. 2019. [“Accelerating Self-Play Learning in Go.”](https://arxiv.org/abs/1902.10565) arXiv:1902.10565. The source check used the abstract for KataGo’s neural-network-guided tree search, self-play, and connection with AlphaZero techniques.

Yao, S., J. Zhao, D. Yu, N. Du, I. Shafran, K. Narasimhan, and Y. Cao. 2023a. [“ReAct: Synergizing Reasoning and Acting in Language Models.”](https://arxiv.org/abs/2210.03629) *ICLR 2023*.

Yao, S., D. Yu, J. Zhao, I. Shafran, T. L. Griffiths, Y. Cao, and K. Narasimhan. 2023b. [“Tree of Thoughts: Deliberate Problem Solving with Large Language Models.”](https://arxiv.org/abs/2305.10601) *NeurIPS 2023*.

Ye, J., et al. 2026. [“Feedback-Driven Tool-Use Improvements in Large Language Models via Automated Build Environments.”](https://aclanthology.org/2026.findings-acl.109/) *Findings of the Association for Computational Linguistics: ACL 2026*: 2293–2323.

Ye, S., et al. 2026. [“World Action Models are Zero-shot Policies.”](https://arxiv.org/abs/2602.15922) arXiv:2602.15922.

Yonhap News Agency. 2019. [“Go master Lee Se-dol, the only human to beat AI AlphaGo, retires.”](https://en.yna.co.kr/view/AEN20191119009200315) 19 November; retirement interview remarks reported 27 November.

Yu, F., M. Endo, R. Krishnan, et al. 2023. [“Radiology Report Expert Evaluation (ReXVal) Dataset.”](https://physionet.org/content/rexval-dataset/1.0.0/) PhysioNet, version 1.0.0, 20 June. https://doi.org/10.13026/2fp8-qr71.

Zhang, H., et al. 2024. “A Careful Examination of Large Language Model Performance on Grade School Arithmetic.” *NeurIPS 2024*. [arXiv:2405.00332](https://arxiv.org/abs/2405.00332).

Zhang, J., S. Hu, C. Lu, R. Lange, and J. Clune. 2025. [“Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents.”](https://arxiv.org/abs/2505.22954) Preprint, arXiv:2505.22954. Version 3, 12 March 2026.

Zhang, J., B. Zhao, W. Yang, J. Foerster, J. Clune, M. Jiang, S. Devlin, and T. Shavrina. 2026. [“Hyperagents.”](https://arxiv.org/abs/2603.19461) Preprint, arXiv:2603.19461. Version 2, 1 November.

Zhang, Q., C. Hu, S. Upasani, B. Ma, F. Hong, V. Kamanuru, J. Rainton, C. Wu, M. Ji, H. Li, U. Thakker, J. Zou, and K. Olukotun. 2026. [“Agentic Context Engineering: Evolving Contexts for Self-Improving Language Models.”](https://arxiv.org/abs/2510.04618v3) *ICLR 2026*.

State Council. 2025. [《关于深入实施“人工智能+”行动的意见》](https://hbca.miit.gov.cn/xwdt/szyw/art/2025/art_e9f2b181839e47a8a6602f0e6e125398.html). 国发〔2025〕11号.

图灵，A. M. 2023［1950］。《计算机器与智能》。何瑞杰、徐博文、刘兆庭、冯睿洋译，徐博文审校。载集智俱乐部《机器会思考吗？图灵〈计算机器与智能〉经典回顾》，12月8日。[智源社区转载](https://hub.baai.ac.cn/view/33314)。 The Chinese chapter’s epigraph excerpts §6.6 of this reprint, with opening bracketed context added by the dissertation. Recorded check date: 15 November 2026. The English chapter restores Turing’s English original.
