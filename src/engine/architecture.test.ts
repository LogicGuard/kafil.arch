import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHITECTURE_LAYERS,
  MOSAIC_CELLS,
  MCDM_FILTERS,
  SAMPLE_COAS,
  calculateDSI,
  evaluateMCDM,
  getLayerById,
  searchArchitectureModules,
  computeLayerYPositions,
  toPersianDigits,
  COMPETITOR_BENCHMARK,
  REQUIREMENT_CATEGORIES,
  ROADMAP_PHASES,
  STAKEHOLDER_ROLES,
} from './architecture';
import {
  FULL_INFO_REQUIREMENTS,
  FULL_OP_REQUIREMENTS,
  DETAILED_MILESTONES,
  PHASE_FINANCIAL_BURN,
  computeFinancialSummary,
} from './proposalData';
import {
  ANALYSIS_PACKAGE_TRANCHES,
  APPENDIX_B_GLOSSARY_DOMAINS,
  COMMERCIAL_PACKAGES,
  DETAILED_MODULE_CARDS,
  DIAGRAM_CATEGORIES_4_TO_15,
  FULL_69_MODULE_GROUPS,
  FULL_PACKAGE_TRANCHES,
  SCIENTIFIC_LITERATURE_POSITIONING,
  SOFTWARE_PHASE_PRICING,
  TOTAL_69_MODULES_COUNT,
} from './deliveryDocumentData';

test('architecture defines Fabric + 7 layers and 14 Mosaic C2 cells', () => {
  assert.equal(ARCHITECTURE_LAYERS.length, 8);
  assert.equal(MOSAIC_CELLS.length, 14);
  assert.equal(MCDM_FILTERS.length, 6);
  const totalWeight = MCDM_FILTERS.reduce((acc, f) => acc + f.defaultWeight, 0);
  assert.ok(Math.abs(totalWeight - 1.0) < 1e-6);
});

test('calculateDSI computes deterministic decision superiority index and guards zero denominators', () => {
  const normal = calculateDSI({
    speed: 4.5,
    quality: 0.9,
    adaptation: 0.85,
    friction: 1.2,
    uncertainty: 1.5,
  });
  assert.equal(normal, 1.91);

  const guarded = calculateDSI({
    speed: 2,
    quality: 0.8,
    adaptation: 0.5,
    friction: 0,
    uncertainty: 0,
  });
  assert.equal(guarded, 80);
});

test('evaluateMCDM ranks COAs properly and applies Doctrine-as-Code hold gate', () => {
  const defaultWeights = Object.fromEntries(MCDM_FILTERS.map((f) => [f.id, f.defaultWeight]));
  const ranked = evaluateMCDM(SAMPLE_COAS, defaultWeights);

  assert.equal(ranked.length, 4);
  assert.equal(ranked[0].rank, 1);
  assert.ok(ranked[0].weightedScore >= ranked[1].weightedScore);
  assert.ok(ranked[1].weightedScore >= ranked[2].weightedScore);

  const aggressiveCoa = ranked.find((c) => c.id === 'COA-04');
  assert.ok(aggressiveCoa);
  assert.equal(aggressiveCoa.doctrineStatus, 'hold');

  const safeCoa = ranked.find((c) => c.id === 'COA-01');
  assert.ok(safeCoa);
  assert.equal(safeCoa.doctrineStatus, 'approved');
});

test('getLayerById and searchArchitectureModules retrieve accurate modules', () => {
  const l6 = getLayerById('L6');
  assert.ok(l6);
  assert.equal(l6.titleEn, 'Simulation Edge');
  assert.ok(l6.modules.some((m) => m.id === 'M6-A'));

  const marlMatches = searchArchitectureModules('MARL', 'L6');
  assert.equal(marlMatches.length, 1);
  assert.equal(marlMatches[0].id, 'M6-E');
});

test('computeLayerYPositions monotonically increases height and expands cleanly with explodedFactor', () => {
  const compact = computeLayerYPositions(0);
  const exploded = computeLayerYPositions(1);

  assert.equal(compact.FABRIC, 0);
  assert.ok(compact.L7 > compact.L1);
  assert.ok(exploded.L7 > compact.L7);
  assert.ok(exploded.L4 - exploded.L3 > compact.L4 - compact.L3);
});

test('enriched monograph datasets maintain exact requirement, budget, and Persian numeral invariants', () => {
  const totalIR = REQUIREMENT_CATEGORIES.filter((c) => c.group === 'IR').reduce((s, c) => s + c.count, 0);
  const totalOR = REQUIREMENT_CATEGORIES.filter((c) => c.group === 'OR').reduce((s, c) => s + c.count, 0);
  assert.equal(totalIR, 50);
  assert.equal(totalOR, 40);

  const totalMonths = ROADMAP_PHASES.reduce((s, p) => s + p.personMonths, 0);
  const totalWeeks = ROADMAP_PHASES.reduce((s, p) => s + p.durationWeeks, 0);
  assert.equal(totalMonths, 96);
  assert.equal(totalWeeks, 48);

  assert.equal(COMPETITOR_BENCHMARK.length, 6);
  assert.equal(STAKEHOLDER_ROLES.length, 7);
  assert.equal(toPersianDigits('2026-S6 / 14 / 96'), '۲۰۲۶-S۶ / ۱۴ / ۹۶');
});

test('proposal datasets verify 90 discrete requirements, 14 milestones, and balanced financial totals', () => {
  assert.equal(FULL_INFO_REQUIREMENTS.length, 50);
  assert.equal(FULL_OP_REQUIREMENTS.length, 40);
  assert.equal(DETAILED_MILESTONES.length, 14);

  const fin = computeFinancialSummary();
  assert.equal(fin.totalPersonMonths, 96);
  assert.equal(fin.totalLaborMT, 14360);
  assert.equal(fin.totalCapexMT, 38000);
  assert.equal(fin.totalAnnualOpexMT, 8000);
  assert.equal(fin.total48WeekBudgetMT, 60360);
  assert.equal(fin.tranchePercentSum, 100);
  assert.equal(fin.trancheAmountSumMT, fin.total48WeekBudgetMT);
  assert.equal(fin.threeYearTcoMT, 14360 + 38000 + 24000);

  const burnLast = PHASE_FINANCIAL_BURN[PHASE_FINANCIAL_BURN.length - 1];
  assert.equal(burnLast.cumulativeMT, fin.total48WeekBudgetMT);
});

test('delivery document datasets enforce exact 69-module catalog, 4 commercial packages, 12B/48PM pricing, and 120-diagram index', () => {
  assert.equal(FULL_69_MODULE_GROUPS.length, 7);
  assert.deepEqual(
    FULL_69_MODULE_GROUPS.map((g) => g.modules.length),
    [12, 10, 10, 9, 8, 10, 10]
  );
  assert.equal(TOTAL_69_MODULES_COUNT, 69);
  assert.equal(DETAILED_MODULE_CARDS.length, 4);

  assert.equal(COMMERCIAL_PACKAGES.length, 4);
  const swMonths = SOFTWARE_PHASE_PRICING.reduce((s, p) => s + p.personMonths, 0);
  const swBudgetMT = SOFTWARE_PHASE_PRICING.reduce((s, p) => s + p.priceMT, 0);
  assert.equal(swMonths, 48);
  assert.equal(swBudgetMT, 12000);

  assert.equal(
    ANALYSIS_PACKAGE_TRANCHES.reduce((s, t) => s + t.percent, 0),
    100
  );
  assert.equal(
    ANALYSIS_PACKAGE_TRANCHES.reduce((s, t) => s + t.amountMT, 0),
    5000
  );
  assert.equal(
    FULL_PACKAGE_TRANCHES.reduce((s, t) => s + t.percent, 0),
    100
  );
  assert.equal(
    FULL_PACKAGE_TRANCHES.reduce((s, t) => s + t.amountMT, 0),
    12000
  );

  assert.equal(SCIENTIFIC_LITERATURE_POSITIONING.length, 5);
  assert.equal(DIAGRAM_CATEGORIES_4_TO_15.length, 12);
  assert.equal(APPENDIX_B_GLOSSARY_DOMAINS.length, 4);
});

import { ALL_ATLAS_DIAGRAMS, TOTAL_ATLAS_DIAGRAMS_COUNT } from './diagramAtlasData';

test('diagram atlas defines 133 unique vector diagrams across all 15 engineering categories with safe text', () => {
  assert.equal(TOTAL_ATLAS_DIAGRAMS_COUNT, 133);
  assert.equal(ALL_ATLAS_DIAGRAMS.length, 133);

  const uniqueIds = new Set(ALL_ATLAS_DIAGRAMS.map((d) => d.id));
  assert.equal(uniqueIds.size, 133);

  const countsByCat = Array.from({ length: 15 }, (_, idx) =>
    ALL_ATLAS_DIAGRAMS.filter((d) => d.categoryNum === idx + 1).length
  );
  assert.deepEqual(countsByCat, [5, 13, 21, 12, 8, 12, 10, 8, 8, 10, 6, 5, 6, 5, 4]);

  for (const diag of ALL_ATLAS_DIAGRAMS) {
    assert.ok(diag.nodes.length >= 3, `${diag.id} must define at least 3 nodes`);
    const fields = [diag.titleFa, diag.coreLabel, diag.flowNote, diag.metricTag, ...diag.nodes];
    for (const f of fields) {
      assert.ok(!f.includes('<') && !f.includes('>'), `Unsafe bracket character in ${diag.id}: ${f}`);
    }
  }
});

import { KAFIL_EMBLEM_PATH } from '../components/brand/KafilVectorLogo';
import { APPENDIX_C_START_PAGE, TOTAL_PAGES } from '../components/monograph/MonographPrimitives';
import {
  DATACENTER_READINESS_CHECKLIST,
  DEPLOYMENT_PROFILES,
  HOT_PATH_LATENCY_BUDGET,
  INFRA_RACK_TOPOLOGY,
} from './infraAppendixData';
import {
  ADMIN_OVERHEAD_BREAKDOWN,
  CAPEX_HARDWARE_ITEMS,
  CASH_FLOW_QUARTERLY,
  CONTRACTUAL_SAFEGUARDS,
  DETAILED_WBS_TASKS,
  FINANCIAL_LABOR_RATES,
  FINANCIAL_SENSITIVITY_SCENARIOS,
  INVESTOR_ROI_CASES,
  INVESTOR_UNIT_ECONOMICS,
  MODULE_CATEGORY_COSTS,
  OPEX_ANNUAL_ITEMS,
  PAYMENT_TRANCHES,
  ROLE_HR_COST_BREAKDOWN,
  ROLE_PHASE_ALLOCATION,
  computeHrCostTotals,
} from './proposalData';

test('KAFIL emblem path and document page structure invariants', () => {
  assert.equal(TOTAL_PAGES, 82);
  assert.equal(APPENDIX_C_START_PAGE, 79);
  assert.ok(KAFIL_EMBLEM_PATH.startsWith('M 367 336'));
  assert.ok(KAFIL_EMBLEM_PATH.includes('Z'));
  assert.ok(KAFIL_EMBLEM_PATH.length > 300);
});

test('financial model enforces exact arithmetic consistency across labor, capex, opex, burn curve, tranches, modules, and sensitivity scenarios', () => {
  const fin = computeFinancialSummary();

  // 1. Labor breakdown (11 staff, 96 PM, 14,360 MT, weighted avg 149.6 MT/PM)
  let sumStaff = 0;
  let sumLaborPM = 0;
  let sumLaborMT = 0;
  for (const row of FINANCIAL_LABOR_RATES) {
    assert.equal(row.personMonths * row.monthlyRateMT, row.totalMT, `Row mismatch for ${row.role}`);
    sumStaff += row.count;
    sumLaborPM += row.personMonths;
    sumLaborMT += row.totalMT;
  }
  assert.equal(sumStaff, 11);
  assert.equal(sumLaborPM, 96);
  assert.equal(sumLaborMT, 14360);
  assert.equal(fin.weightedAvgMonthlyRateMT, 149.6);

  // 2. Module-category cost breakdown matches 69 modules, 96 PM, 14,360 MT, 100%, and PHASE_FINANCIAL_BURN labor
  assert.equal(MODULE_CATEGORY_COSTS.length, 8);
  assert.equal(MODULE_CATEGORY_COSTS.reduce((s, m) => s + m.moduleCountNum, 0), 69);
  assert.equal(MODULE_CATEGORY_COSTS.reduce((s, m) => s + m.personMonths, 0), 96);
  assert.equal(MODULE_CATEGORY_COSTS.reduce((s, m) => s + m.laborShareMT, 0), 14360);
  const pctSum = MODULE_CATEGORY_COSTS.reduce((s, m) => s + m.percentShare, 0);
  assert.ok(Math.abs(pctSum - 100) < 0.01, `Module percent share sum ${pctSum} !== 100`);

  assert.equal(MODULE_CATEGORY_COSTS[0].laborShareMT, PHASE_FINANCIAL_BURN[0].laborMT);
  assert.equal(MODULE_CATEGORY_COSTS[1].laborShareMT + MODULE_CATEGORY_COSTS[2].laborShareMT, PHASE_FINANCIAL_BURN[1].laborMT);
  assert.equal(MODULE_CATEGORY_COSTS[3].laborShareMT, PHASE_FINANCIAL_BURN[2].laborMT);
  assert.equal(MODULE_CATEGORY_COSTS[4].laborShareMT, PHASE_FINANCIAL_BURN[3].laborMT);
  assert.equal(MODULE_CATEGORY_COSTS[5].laborShareMT, PHASE_FINANCIAL_BURN[4].laborMT);
  assert.equal(MODULE_CATEGORY_COSTS[6].laborShareMT, PHASE_FINANCIAL_BURN[5].laborMT);
  assert.equal(MODULE_CATEGORY_COSTS[7].laborShareMT, PHASE_FINANCIAL_BURN[6].laborMT);

  // 3. CAPEX + OPEX items reconcile to totals
  assert.equal(CAPEX_HARDWARE_ITEMS.reduce((s, c) => s + c.totalMT, 0), 38000);
  assert.equal(OPEX_ANNUAL_ITEMS.reduce((s, o) => s + o.annualMT, 0), 8000);

  // 4. Phase Financial Burn S-Curve reconciles horizontally and vertically
  let runningCum = 0;
  let burnPM = 0;
  let burnLabor = 0;
  let burnCapex = 0;
  let burnOpex = 0;
  for (let i = 0; i < PHASE_FINANCIAL_BURN.length; i++) {
    const p = PHASE_FINANCIAL_BURN[i];
    assert.equal(p.laborMT + p.capexMT + p.opexMT, p.phaseTotalMT, `Phase total mismatch at index ${i}`);
    runningCum += p.phaseTotalMT;
    assert.equal(p.cumulativeMT, runningCum, `Cumulative burn mismatch at index ${i}`);
    assert.equal(p.personMonths, ROADMAP_PHASES[i].personMonths, `PM mismatch vs ROADMAP_PHASES at index ${i}`);
    burnPM += p.personMonths;
    burnLabor += p.laborMT;
    burnCapex += p.capexMT;
    burnOpex += p.opexMT;
  }
  assert.equal(burnPM, 96);
  assert.equal(burnLabor, 14360);
  assert.equal(burnCapex, 38000);
  assert.equal(burnOpex, 8000);
  assert.equal(runningCum, 60360);

  // 5. Turnkey Payment Tranches match exact percentage of 60,360 MT
  for (const pt of PAYMENT_TRANCHES) {
    assert.equal(Math.round((pt.percent / 100) * fin.total48WeekBudgetMT), pt.laborAndCapexShareMT);
  }
  assert.equal(fin.threeYearTcoMT, 76360);

  // 6. Sensitivity scenarios satisfy Year1 = CAPEX + Labor + OPEX and 3Y TCO = CAPEX + Labor + 3 * OPEX
  for (const sc of FINANCIAL_SENSITIVITY_SCENARIOS) {
    assert.equal(sc.capexMT + sc.laborMT + sc.opexAnnualMT, sc.year1BudgetMT, `Year 1 budget mismatch in ${sc.scenario}`);
    assert.equal(sc.capexMT + sc.laborMT + sc.opexAnnualMT * 3, sc.tco3YMT, `3Y TCO mismatch in ${sc.scenario}`);
  }
  const baseCase = FINANCIAL_SENSITIVITY_SCENARIOS[1];
  assert.equal(baseCase.year1BudgetMT, fin.total48WeekBudgetMT);
  assert.equal(baseCase.tco3YMT, fin.threeYearTcoMT);

  // 7. Track A Software-only pricing (250 MT/PM, cumulative 46 weeks, standalone +250 MT handover)
  let swCumWeeks = 0;
  for (const sp of SOFTWARE_PHASE_PRICING) {
    assert.equal(sp.personMonths * 250, sp.priceMT, `Software phase price mismatch at ${sp.phase}`);
    swCumWeeks += sp.durationWeeks;
    assert.equal(sp.gateWeek, swCumWeeks, `Software cumulative gateWeek mismatch at ${sp.phase}`);
  }
  assert.equal(swCumWeeks, 46);
  const bootstrapPhaseSum = SOFTWARE_PHASE_PRICING.slice(0, 2).reduce((s, p) => s + p.priceMT, 0);
  const analysisPhaseSum = SOFTWARE_PHASE_PRICING.slice(0, 3).reduce((s, p) => s + p.priceMT, 0);
  const decisionPhaseSum = SOFTWARE_PHASE_PRICING.slice(0, 4).reduce((s, p) => s + p.priceMT, 0);
  assert.equal(bootstrapPhaseSum + 250, COMMERCIAL_PACKAGES[0].priceBillion * 1000);
  assert.equal(analysisPhaseSum + 250, COMMERCIAL_PACKAGES[1].priceBillion * 1000);
  assert.equal(decisionPhaseSum + 250, COMMERCIAL_PACKAGES[2].priceBillion * 1000);
  assert.equal(SOFTWARE_PHASE_PRICING.reduce((s, p) => s + p.priceMT, 0), COMMERCIAL_PACKAGES[3].priceBillion * 1000);
});

test('commercial proposal datasets enforce FTE capacity limits, 28 WBS tasks per-phase parity, quarterly cash flow, and safeguards', () => {
  const fin = computeFinancialSummary();

  // 1. 7x7 Role-Phase Allocation Matrix strictly obeys FTE capacity & matches rates, Track A, and Phase Burn
  assert.equal(ROLE_PHASE_ALLOCATION.length, 7);
  for (let rIdx = 0; rIdx < ROLE_PHASE_ALLOCATION.length; rIdx++) {
    const role = ROLE_PHASE_ALLOCATION[rIdx];
    const rateRef = FINANCIAL_LABOR_RATES[rIdx];
    assert.equal(role.role, rateRef.role);
    assert.equal(role.headcount, rateRef.count);
    assert.equal(role.monthlyRateMT, rateRef.monthlyRateMT);
    assert.equal(role.totalPM, rateRef.personMonths);
    assert.equal(role.totalMT, rateRef.totalMT);

    const rowPM = role.phasePMs.reduce((s, pm) => s + pm, 0);
    assert.equal(rowPM, role.totalPM, `Role phase PM sum mismatch for ${role.code}`);
    assert.equal(rowPM * role.monthlyRateMT, role.totalMT);

    // Physical FTE capacity limit per phase
    for (let pIdx = 0; pIdx < 7; pIdx++) {
      const phaseCap = role.headcount * Math.ceil(ROADMAP_PHASES[pIdx].durationWeeks / 4);
      assert.ok(
        role.phasePMs[pIdx] <= phaseCap,
        `FTE over-allocation for ${role.code} in phase ${pIdx}: ${role.phasePMs[pIdx]} > ${phaseCap}`
      );
    }
  }
  assert.equal(
    ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.trackAPMs, 0),
    48
  );

  // Column sums match ROADMAP_PHASES.personMonths and PHASE_FINANCIAL_BURN.laborMT
  for (let pIdx = 0; pIdx < 7; pIdx++) {
    const colPM = ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.phasePMs[pIdx], 0);
    const colMT = ROLE_PHASE_ALLOCATION.reduce((s, r) => s + r.phasePMs[pIdx] * r.monthlyRateMT, 0);
    assert.equal(colPM, ROADMAP_PHASES[pIdx].personMonths);
    assert.equal(colMT, PHASE_FINANCIAL_BURN[pIdx].laborMT);
  }

  // 2. Detailed WBS 28 tasks reconcile per task, per phase, and per role against ROLE_PHASE_ALLOCATION
  assert.equal(DETAILED_WBS_TASKS.length, 28);
  const rateByCode = Object.fromEntries(ROLE_PHASE_ALLOCATION.map((r) => [r.code, r.monthlyRateMT]));
  for (const task of DETAILED_WBS_TASKS) {
    let taskPM = 0;
    let taskCost = 0;
    for (const [code, pm] of Object.entries(task.roleBreakdown)) {
      taskPM += pm;
      taskCost += pm * rateByCode[code];
    }
    assert.equal(taskPM, task.personMonths, `Task PM mismatch at ${task.id}`);
    assert.equal(taskCost, task.costMT, `Task cost mismatch at ${task.id}`);
  }
  for (let pIdx = 0; pIdx < 7; pIdx++) {
    const phaseTasks = DETAILED_WBS_TASKS.filter((t) => t.phaseId === pIdx);
    assert.equal(phaseTasks.length, 4);
    assert.equal(phaseTasks.reduce((s, t) => s + t.personMonths, 0), PHASE_FINANCIAL_BURN[pIdx].personMonths);
    assert.equal(phaseTasks.reduce((s, t) => s + t.costMT, 0), PHASE_FINANCIAL_BURN[pIdx].laborMT);
  }

  // 3. Quarterly & Multi-year Cash Flow reconciles cleanly to 60,360 Y1 and 76,360 3Y TCO
  assert.equal(CASH_FLOW_QUARTERLY.length, 6);
  let cumOut = 0;
  let cumIn = 0;
  for (const cf of CASH_FLOW_QUARTERLY) {
    assert.equal(cf.laborOutMT + cf.capexOutMT + cf.opexOutMT, cf.totalOutflowMT);
    cumOut += cf.totalOutflowMT;
    cumIn += cf.trancheInflowMT;
    assert.equal(cf.cumOutflowMT, cumOut);
    assert.equal(cf.cumInflowMT, cumIn);
  }
  const y1Cash = CASH_FLOW_QUARTERLY.slice(0, 4);
  assert.equal(y1Cash.reduce((s, c) => s + c.laborOutMT, 0), fin.totalLaborMT);
  assert.equal(y1Cash.reduce((s, c) => s + c.capexOutMT, 0), fin.totalCapexMT);
  assert.equal(y1Cash.reduce((s, c) => s + c.opexOutMT, 0), fin.totalAnnualOpexMT);
  assert.equal(y1Cash.reduce((s, c) => s + c.totalOutflowMT, 0), fin.total48WeekBudgetMT);
  assert.equal(y1Cash.reduce((s, c) => s + c.trancheInflowMT, 0), fin.total48WeekBudgetMT);
  assert.equal(cumOut, fin.threeYearTcoMT);
  assert.equal(cumIn, fin.threeYearTcoMT);

  // 4. Investor Unit Economics, ROI Cases, and Contractual Safeguards
  assert.equal(INVESTOR_UNIT_ECONOMICS.length, 6);
  assert.equal(INVESTOR_ROI_CASES.length, 4);
  assert.equal(CONTRACTUAL_SAFEGUARDS.length, 6);

  // 5. Role HR Cost Breakdown (Gross, Direct Labor, Insurance, Tax, Overhead & Statutory Accrual)
  assert.equal(ROLE_HR_COST_BREAKDOWN.length, 7);
  for (let i = 0; i < ROLE_HR_COST_BREAKDOWN.length; i++) {
    const hr = ROLE_HR_COST_BREAKDOWN[i];
    const rate = FINANCIAL_LABOR_RATES[i];
    assert.equal(hr.role, rate.role);
    assert.equal(hr.headcount, rate.count);
    assert.equal(hr.totalPM, rate.personMonths);
    assert.equal(hr.monthlyRateMT, rate.monthlyRateMT);
    assert.equal(hr.totalMT, rate.totalMT);
    assert.equal(
      hr.netSalaryMT + hr.employeeAndSuppInsMT + hr.payrollTaxMT,
      hr.grossSalaryMT,
      `Gross salary mismatch for ${hr.code}`
    );
    assert.equal(
      hr.grossSalaryMT + hr.employerInsuranceMT,
      hr.directLaborMT,
      `Direct labor mismatch for ${hr.code}`
    );
    assert.equal(
      hr.directLaborMT + hr.adminOverheadMT,
      hr.monthlyRateMT,
      `Monthly all-in rate mismatch for ${hr.code}`
    );
    assert.equal(hr.totalPM * hr.monthlyRateMT, hr.totalMT);
  }

  const hrTotals = computeHrCostTotals();
  assert.equal(hrTotals.totalNetSalaryMT, 8098);
  assert.equal(hrTotals.totalEmployeeAndSuppInsMT, 506);
  assert.equal(hrTotals.totalPayrollTaxMT, 1586);
  assert.equal(hrTotals.totalGrossSalaryMT, 10190);
  assert.equal(hrTotals.totalEmployerInsuranceMT, 1660);
  assert.equal(hrTotals.totalDirectLaborMT, 11850);
  assert.equal(hrTotals.totalInsuranceMT, 2166);
  assert.equal(hrTotals.totalStatutoryAccrualMT, 620);
  assert.equal(hrTotals.totalPureOverheadMT, 1890);
  assert.equal(hrTotals.totalAdminOverheadMT, 2510);
  assert.equal(hrTotals.totalDirectAndStatutoryMT, 12470);
  assert.equal(hrTotals.grandTotalLaborMT, 14360);
  assert.equal(hrTotals.avgOverheadPerPmMT, 26.15);
  assert.equal(
    hrTotals.totalNetSalaryMT +
      hrTotals.totalInsuranceMT +
      hrTotals.totalPayrollTaxMT +
      hrTotals.totalAdminOverheadMT,
    14360
  );
  const hrPctSum =
    hrTotals.avgGrossPct +
    hrTotals.avgEmployerInsPct +
    hrTotals.avgOverheadPct;
  assert.ok(Math.abs(hrPctSum - 100) < 0.2, `HR pct sum ${hrPctSum} !== 100`);

  assert.equal(ADMIN_OVERHEAD_BREAKDOWN.length, 5);
  assert.equal(
    ADMIN_OVERHEAD_BREAKDOWN.reduce((s, item) => s + item.total48WeekMT, 0),
    hrTotals.totalAdminOverheadMT
  );
  assert.ok(
    Math.abs(
      ADMIN_OVERHEAD_BREAKDOWN.reduce((s, item) => s + item.perPmMT, 0) -
        hrTotals.avgOverheadPerPmMT
    ) < 0.01
  );
  const admPctSum = ADMIN_OVERHEAD_BREAKDOWN.reduce((s, item) => s + item.shareOfOverheadPct, 0);
  assert.ok(Math.abs(admPctSum - 100) < 0.05, `Admin overhead pct sum ${admPctSum} !== 100`);
});

test('infrastructure technical appendix (Appendix C) reconciles rack CAPEX, power, U, deployment profiles, and latency budget', () => {
  assert.equal(INFRA_RACK_TOPOLOGY.length, 5);
  assert.equal(INFRA_RACK_TOPOLOGY.reduce((s, r) => s + r.capexMT, 0), 38000);
  assert.equal(INFRA_RACK_TOPOLOGY.reduce((s, r) => s + r.unitsU, 0), 60);
  assert.equal(INFRA_RACK_TOPOLOGY.reduce((s, r) => s + r.powerKw, 0), 35);

  for (let i = 0; i < INFRA_RACK_TOPOLOGY.length; i++) {
    assert.equal(INFRA_RACK_TOPOLOGY[i].capexMT, CAPEX_HARDWARE_ITEMS[i].totalMT);
  }

  assert.equal(DEPLOYMENT_PROFILES.length, 4);
  assert.equal(HOT_PATH_LATENCY_BUDGET.length, 5);
  assert.equal(HOT_PATH_LATENCY_BUDGET.reduce((s, l) => s + l.latencyMs, 0), 340);
  assert.equal(HOT_PATH_LATENCY_BUDGET.reduce((s, l) => s + l.slaLimitMs, 0), 1000);
  assert.equal(DATACENTER_READINESS_CHECKLIST.length, 4);
});




