import type {PlanPresentation} from '@/lib/generated/platform/content';
import {parsePlanPrice, type PlanPrice} from './plan-price';

export type Billing = keyof PlanPrice;
export type PlanField<T = string> = {path: string; value: T};
export type PlanCell = PlanField<string | boolean> | Record<Billing, PlanField>;
export type PlanTable = {
  columns: {id: string; name: PlanField; description: PlanField; free: boolean}[];
  rows: {id: string; label: PlanField; values: PlanCell[]}[];
};

/** Both comparison views edit the original tier and row, even when display columns are filtered or repeated. */
export function comparisonTables(plans: PlanPresentation[], message: (key: string) => PlanField) {
  function catalogTable(group: PlanPresentation['group'], tiers: [number, string][], includeRow: (id: string) => boolean): PlanTable {
    const planIndex = plans.findIndex(plan => plan.group === group);
    const plan = plans[planIndex];
    const path = `plans.${planIndex}`;
    return {
      columns: tiers.map(([index, id]) => ({
        id, free: id === 'Free', name: {value: plan.tiers[index], path: `${path}.tiers.${index}`},
        description: message(`BrandPlans.tierDescriptions.${group}${id}`),
      })),
      rows: plan.rows.flatMap((row, rowIndex) => includeRow(row.id) ? [{
        id: row.id, label: message(row.labelKey),
        values: tiers.map(([index]) => ({value: row.values[index], path: `${path}.rows.${rowIndex}.values.${index}`})),
      }] : []),
    };
  }

  const tablet = catalogTable('tablet', [[0, 'Free'], [1, 'Lite'], [2, 'Pro']], id => !['reimagined', 'storyQuest'].includes(id));
  tablet.rows.push({id: 'connectOla', label: message('BrandPlans.tablet.connect'), values: tablet.columns.map(() => message('BrandPlans.tablet.connection'))});
  const ola = catalogTable('ola', [[0, 'Free'], [2, 'Pro']], id => ['monthlyFee', 'freeTrial', 'character', 'dayLimit'].includes(id));
  ola.rows.push({id: 'activeDetection', label: message('BrandPlans.ola.activeDetection'), values: [message('BrandPlans.ola.freeDetection'), message('BrandPlans.ola.proDetection')]});
  const one: PlanTable = {
    columns: [{id: 'one', name: message('BrandPlans.one.name'), description: message('BrandPlans.tierDescriptions.one'), free: false}],
    rows: [
      {id: 'monthlyFee', label: message('Plans.monthlyFee'), values: [{monthly: message('BrandPlans.prices.one.monthly'), yearly: message('BrandPlans.prices.one.yearly')}]},
      {id: 'freeTrial', label: message('Plans.freeTrial'), values: [message('BrandPlans.one.trial')]},
      {id: 'tablet', label: message('BrandPlans.one.tablet'), values: [message('BrandPlans.one.tabletIncluded')]},
      {id: 'ola', label: message('BrandPlans.one.ola'), values: [message('BrandPlans.one.olaIncluded')]},
    ],
  };
  return {tablet, ola, one};
}

export function planValueForPeriod(cell: PlanCell, billing: Billing) {
  if ('monthly' in cell) return {...cell[billing], fee: true};
  const fee = typeof cell.value === 'string' ? parsePlanPrice(cell.value) : null;
  return fee ? {path: cell.path, value: fee[billing], fee: true} : {...cell, fee: false};
}

export function planValueText(value: string | boolean, labels: Record<string, string>): string {
  if (typeof value === 'boolean') return value ? labels.included : labels.notIncluded;
  if (value === 'Unlimited') return labels.unlimited;
  const days = value.match(/^(\d+) days$/);
  if (days) return labels.days.replace('__COUNT__', days[1]);
  const minutes = value.match(/^(\d+) min \/ month$/);
  return minutes ? labels.minutesPerMonth.replace('__COUNT__', minutes[1]) : value;
}
