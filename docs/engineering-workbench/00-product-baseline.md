# KAFIL Engineering & Simulation Workbench
## Product Baseline and Development Charter

**Document ID:** KAFIL-WB-ARCH-0001  
**Status:** PROPOSED — initial repository assessment  
**Baseline branch:** `main`  
**Working branch:** `feat/engineering-workbench-foundation`  
**Date:** 2026-12-29

---

## 1. Product intent

Evolve the existing KAFIL architecture atlas into an integrated, model-centric Systems Engineering Workbench. The product must support authoring, validating, exploring, analyzing, simulating, and presenting complex system architectures. It is not intended to remain a static architecture report or a diagram-only editor.

The authoritative engineering model is the source of truth. Diagrams, tables, scenario views, reports, and presentations are projections of that model and must not become disconnected copies.

## 2. Repository responsibilities

| Repository | Responsibility |
|---|---|
| `LogicGuard/kafil.arch` | Product application: user experience, model editor, visualization, analysis, simulation and presentation |
| `LogicGuard/kafil-system-architecture` | KAFIL domain reference: system architecture, requirements, SysML v2 packages, interface contracts, governance and traceability |

The application must consume the engineering repository through explicit, versioned import/export contracts. It must not silently rewrite authoritative source material.

## 3. Verified current-state observations

### 3.1 Application repository

Observed on the default branch at the time of assessment:

- React 19, TypeScript, Vite 8 and Tailwind CSS 4.
- `@google/genai` is present as a dependency.
- Three.js and its type package are present.
- Architecture and diagram data are primarily held in TypeScript modules under `src/engine/`.
- Existing modules include `architecture.ts`, `sysmlData.ts`, `sysmlSequenceData.ts`, `diagramAtlasData.ts`, `proposalData.ts` and related data files.
- Existing visual components include `SysMLVisualizer.tsx`, `DiagramPrimitives.tsx`, `TechnicalDiagrams.tsx`, `AtlasDiagrams.tsx` and analytical chart components.
- The current `src/App.tsx` mounts `PdfMonographDocument`; the existing SysML visualizer is not mounted by the current application entry path.
- The package scripts include `dev`, `build`, `preview` and `lint`. A dedicated test script is not declared in the inspected package manifest.

### 3.2 Engineering reference repository

The reference repository README reports:

- Seven functional layers (L1–L7) and a horizontal Common Data Fabric (F0).
- A 69-module source catalogue and 133 imported diagram specifications.
- The current `main` tree contains 47 `.sysml` files. The manifest registers 46 packages; its status is `PENDING_CI_GLOBAL_MODEL_VALIDATION`. It records a previous successful parser run against commit `06f2ecc`, while the current `main` head is `89ec5a0` and triggers a new full validation run. The README's older 26-package count is stale.
- Logical OpenAPI and AsyncAPI contracts, requirement traceability, architecture decisions, governance and validation registers.
- Architecture issues and candidate service decompositions remain subject to review; proposed items must not be represented as approved or production-verified.

These are repository-reported facts and require independent validation before they are treated as verified product capabilities. The engineering repository already contains a dedicated KASW architecture proposal at `docs/00-governance/18-engineering-workbench-architecture.md` and a visualization/simulation phase-entry plan at `docs/00-governance/15-visualization-and-simulation-phase-entry-plan.md`. KASW is explicitly outside the KAFIL operational platform boundary. Its proposed logical architecture has five cooperating subsystems (baseline/provenance intake, model assurance, architecture visualization, scenario/simulation, governance/evidence) plus an isolated execution zone. This product charter must be treated as an application-repository implementation assessment aligned to that existing KASW design, not as a replacement architecture.

## 4. Product principles

1. **Model-first:** a typed, versioned model is authoritative; views are derived.
2. **Traceability:** elements and relationships can trace to requirements, source records, decisions, interfaces and verification evidence.
3. **Semantic correctness:** diagram shape and labels must correspond to model semantics.
4. **Progressive disclosure:** support system-of-systems, system, subsystem, component and interface detail without overwhelming the canvas.
5. **Reproducibility:** imports, model transformations, simulations and exports record versions and provenance.
6. **Human authority:** AI suggestions are proposals until reviewed and accepted by an authorized user.
7. **Explicit uncertainty:** distinguish source facts, derived statements, hypotheses, proposed design and verified results.
8. **No false validation:** static checks, parser validation, simulation and stakeholder approval are separate evidence classes.
9. **Local-first engineering:** core editing and project data must remain usable in the standalone environment; external AI calls are optional integrations.
10. **Non-destructive evolution:** preserve source artefacts and use controlled migrations and adapters.

## 5. Target capability architecture (proposed)

| Capability domain | Responsibility | Initial outputs |
|---|---|---|
| Workbench shell | Projects, workspaces, navigation, command palette, panels | Application shell and project lifecycle |
| Model kernel | Typed entities, relationships, constraints, IDs, versioning | Canonical model graph and schema |
| Model repository | Persistence, history, snapshots, diff and branching | Versioned project store |
| Import/export gateway | SysML v2, JSON, CSV, OpenAPI, AsyncAPI and diagram exchange | Validated adapters and import reports |
| Architecture canvas | Multi-view graph editing, layout, grouping, filtering and drill-down | Interactive architecture views |
| Semantic analysis | Dependency, allocation, interface, impact and consistency analysis | Explainable findings |
| Simulation workbench | Behaviour models, scenarios, assumptions, execution and result comparison | Reproducible simulation runs |
| AI engineering copilot | Natural-language model proposals, model queries and review assistance | Human-approved model changes |
| Evidence and verification | Requirements coverage, test evidence, validation status and provenance | Evidence ledger and verification dashboards |
| Presentation studio | Curated storyboards, layouts, export and presenter mode | Interactive and static presentations |

This is a capability decomposition, not an approved microservice or deployment topology. Implementation boundaries are to be decided after code and runtime profiling.

## 6. Canonical model entities (initial proposal)

The model kernel should evaluate the following typed concepts:

- Project, Model, Package, View and Viewpoint
- Stakeholder, Concern, Need and Requirement
- System, Subsystem, Component and Part
- Port, Interface, Connector and Flow
- Function, Activity, Action and State
- Allocation, Dependency, Constraint and Parameter
- Scenario, Assumption, Variable, Event and SimulationRun
- Evidence, Source, Decision, VerificationCase and VerificationResult

Each element should have a stable identifier, type, name, description, lifecycle status, provenance, version and typed relationships where applicable. The schema must be mapped to SysML v2 concepts rather than inventing a competing semantics.

## 7. Delivery sequence and exit gates

### Stage 0 — Repository and runtime audit
- Inspect all application source directories, dependencies, entry points, data structures and existing tests.
- Inspect the reference repository manifests, SysML packages, contracts and validation tooling.
- Run or obtain build, lint and test evidence where an execution environment is available.
- Produce a verified inventory, gap register and architecture decision log.

**Exit gate:** current application behaviour and model/data boundaries are documented; unknowns are explicit.

### Stage 1 — Product architecture and model kernel
- Define domain model, schema versioning, identity, relationship semantics and validation rules.
- Define import/export boundaries and source provenance.
- Decide persistence and model history strategy.
- Define the architecture canvas adapter boundary.

**Exit gate:** canonical model specification, migration policy and contract tests are approved.

### Stage 2 — Interactive architecture workbench
- Replace the report-only entry experience with a project workspace while preserving the monograph as an export/presentation capability.
- Implement model-backed views, selection, inspection, filtering, navigation and edit transactions.
- Connect existing architecture and SysML data through explicit adapters.

**Exit gate:** a user can load a project, navigate system levels, inspect elements and edit a model-backed view without data loss.

### Stage 3 — Semantic analysis and traceability
- Implement relationship integrity, dependency analysis, allocation coverage, interface checks and change-impact analysis.
- Link model elements to requirements, decisions and evidence.

**Exit gate:** analysis results are reproducible, explainable and traceable to model elements.

### Stage 4 — Simulation workbench
- Define simulation profiles and supported execution semantics.
- Start with bounded, deterministic scenarios before introducing stochastic or agent-based execution.
- Capture assumptions, parameter sets, random seeds where relevant, engine version and outputs.

**Exit gate:** a scenario can be configured, executed, repeated and compared with provenance.

### Stage 5 — AI-assisted engineering
- Add structured model-query and proposal workflows.
- Require preview, diff, validation and explicit acceptance for model mutations.
- Keep provider credentials server-side or in secure runtime secrets; never commit secrets.

**Exit gate:** AI-generated changes are reviewable, reversible and validated against model contracts.

### Stage 6 — Presentation and delivery
- Build presentation storyboards from selected model views.
- Add visual themes, annotations, evidence callouts, presenter mode and deterministic export.
- Preserve traceability from every presented claim to its model/evidence source.

**Exit gate:** a presentation can be regenerated from a pinned model version and produces consistent output.

## 8. Initial risk and gap register

| ID | Finding | Risk | Required action |
|---|---|---|---|
| WB-GAP-001 | Current application entry mounts the monograph, not the SysML visualizer | Product experience is report-centric | Design a workspace shell and preserve monograph as a mode/export |
| WB-GAP-002 | Architecture data is distributed across TypeScript data modules | Model semantics and persistence may be coupled to presentation | Inventory data contracts and define adapters |
| WB-GAP-003 | Existing SysML visualizer uses hard-coded node/connector arrays | Visual state can diverge from authoritative model | Replace with model-driven projections |
| WB-GAP-004 | Reference repository has a prior parser pass recorded for an older commit, but the current manifest remains pending global validation | Current-head parser status is not established by the historical pass | Verify the CI run for the exact current HEAD and preserve its report |
| WB-GAP-005 | No test script is declared in the inspected application package manifest | Regression confidence is unclear | Audit existing tests and add explicit test commands |
| WB-GAP-006 | AI dependency exists but full AI workflow is not yet evidenced | Presence of SDK may be mistaken for integrated copilot | Trace actual call sites, API boundary and secret handling |
| WB-GAP-007 | Three.js is installed, but its product role is not established | Unnecessary 3D complexity or unused dependency | Decide 2D/3D use cases after interaction requirements |
| WB-GAP-008 | Simulation execution semantics and reproducibility contract are not yet established | Visual scenarios may be mistaken for executable simulation | Define simulation scope, engine interface and evidence format |

## 9. Architecture decisions intentionally left open

The following must be evaluated before selection:

- Graph canvas library versus custom canvas.
- 2D-first interaction and the specific justified use cases for 3D.
- Canonical persistence: relational, document, graph or hybrid.
- SysML v2 parser/interchange integration and supported conformance profile.
- Local simulation runtime and plugin contract.
- Client/server split for model validation, simulation and AI orchestration.
- Authentication, authorization and collaboration model for future multi-user operation.

No technology is selected merely because it is already installed.

## 10. Definition of done for the engineering workbench

The product is not considered complete until:

- The model is authoritative and all major views are model-backed.
- Import/export preserves identifiers, semantics and provenance to the declared support level.
- Requirements, architecture, interfaces, behaviour and evidence are traceable.
- Changes are versioned, diffable and reversible.
- Validation distinguishes syntax, semantic consistency, parser conformance, simulation evidence and stakeholder acceptance.
- Simulation runs are reproducible within declared limits.
- AI changes require review and acceptance.
- Presentations are generated from pinned model versions.
- Automated tests and build checks run in CI.
- Security, performance, accessibility and recovery acceptance criteria are measured rather than assumed.

---

**Current status:** Stage 0 in progress. The KASW logical architecture and phase-entry plan already exist in the engineering reference repository; the application repository is a separate, much smaller React atlas/report application and does not yet implement that full workbench. This charter records the initial application assessment and alignment; it does not claim that the workbench, simulation engine or any unimplemented capability already exists.

**Reference repository HEAD inspected:** `LogicGuard/kafil-system-architecture@89ec5a00156e7d292f493ca6a2073c87ce15be98`.
**Application working branch:** `feat/engineering-workbench-foundation`.
