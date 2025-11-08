import { computeTaxes } from "./tax_calc_starter";

const data = {
  gross_income: 48000,
  expenses: 3200,
  miles: 9500,
  mileage_rate: 0.70,
  se_rate: 0.153,
  income_rate: 0.12,
};

const results = computeTaxes(data);

// formatting output with currency and percentage formatting
console.log(`Mileage Deduction: $${results.mileage_deduction.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
console.log(`Total Deductions: $${results.total_deductions.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
console.log(`Net Income: $${results.net_income.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
console.log(`Self-Employment Tax: $${results.se_tax.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
console.log(`Income Tax: $${results.income_tax.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
console.log(`Total Tax: $${results.total_tax.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`);
console.log(`Effective Tax Rate: ${results.effective_rate.toFixed(2)}%`);
