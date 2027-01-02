import type { MunicipalitySlug } from './municipalities';

export type AuditOpinion =
  'Unmodified' | 'Qualified' | 'Adverse' | 'Disclaimer';

export interface FinanceYear {
  year: number;
  /** Whole pesos, without transfers from and to other offices. */
  revenue: number;
  expenses: number;
  /** Missing where the report lists no opinion for that year. */
  opinion?: AuditOpinion;
  /** Issues that COA listed as the reasons for its opinion. */
  findings?: number;
}

export interface LocalFinance {
  url: string;
  /** Oldest first. */
  years: FinanceYear[];
}

// Commission on Audit, Annual Financial Reports on LGUs: amounts from Volume I,
// opinions from Volume II of the report for each year. Read through
// https://audits.bettergov.ph, whose page for each government links the source.
// Checked 2027-01-01. From 2020, because earlier reports count transfers as
// revenue and cannot be compared.
type Row = [
  year: number,
  revenue: number,
  expenses: number,
  opinion?: AuditOpinion,
  findings?: number,
];

const finance = (slug: string, rows: Row[]): LocalFinance => ({
  url: `https://audits.bettergov.ph/lgu/${slug}`,
  years: rows.map(([year, revenue, expenses, opinion, findings]) => ({
    year,
    revenue,
    expenses,
    opinion,
    findings,
  })),
});

export const provinceFinance = finance('province-marinduque', [
  // Volume I p. 124, Volume II p. 253
  [2020, 876_034_000, 679_105_000, 'Qualified', 7],
  // Volume I p. 111, Volume II p. 193
  [2021, 921_340_000, 773_693_000, 'Qualified', 7],
  // Volume I p. 113, Volume II p. 172
  [2022, 1_292_430_000, 887_645_000, 'Qualified', 5],
  // Volume I p. 169, Volume II p. 161
  [2023, 1_084_391_000, 891_874_000, 'Qualified', 4],
  // Volume I p. 175, Volume II p. 216
  [2024, 1_123_977_000, 994_976_000, 'Qualified', 6],
  // Volume I p. 203, Volume II p. 161
  [2025, 1_342_122_000, 1_093_548_000, 'Qualified', 7],
]);

export const municipalityFinance: Record<MunicipalitySlug, LocalFinance> = {
  boac: finance('mun-boac-marinduque', [
    // Volume I p. 152, Volume II p. 259
    [2020, 243_766_000, 191_911_000, 'Qualified', 4],
    // Volume I p. 139, Volume II p. 194
    [2021, 254_847_000, 197_686_000, 'Qualified', 7],
    // Volume I p. 146, Volume II p. 177
    [2022, 318_715_000, 201_339_000, 'Qualified', 8],
    // Volume I p. 196, Volume II p. 165
    [2023, 286_450_000, 228_940_000, 'Qualified', 5],
    // Volume I p. 202, Volume II p. 222
    [2024, 345_754_000, 260_631_000, 'Qualified', 6],
    // Volume I p. 229, Volume II p. 166
    [2025, 343_669_000, 305_538_000, 'Qualified', 3],
  ]),
  buenavista: finance('mun-buenavista-marinduque', [
    // Volume I p. 152, Volume II p. 259
    [2020, 102_251_000, 72_946_000, 'Qualified', 7],
    // Volume I p. 139, Volume II p. 194
    [2021, 109_234_000, 78_252_000, 'Qualified', 7],
    // Volume I p. 146, Volume II p. 178
    [2022, 149_907_000, 97_621_000, 'Adverse', 8],
    // Volume I p. 196, Volume II p. 166
    [2023, 129_396_000, 108_247_000, 'Qualified', 10],
    // Volume I p. 202, Volume II p. 222
    [2024, 136_673_000, 123_085_000, 'Qualified', 6],
    // Volume I p. 229, Volume II p. 166
    [2025, 162_885_000, 135_783_000, 'Qualified', 5],
  ]),
  gasan: finance('mun-gasan-marinduque', [
    // Volume I p. 152, Volume II p. 260
    [2020, 185_089_000, 143_366_000, 'Qualified', 5],
    // Volume I p. 139, Volume II p. 195
    [2021, 157_767_000, 115_520_000, 'Qualified', 6],
    // Volume I p. 146, Volume II p. 179
    [2022, 206_362_000, 134_433_000, 'Qualified', 6],
    // Volume I p. 196, Volume II p. 167
    [2023, 200_100_000, 171_117_000, 'Qualified', 6],
    // Volume I p. 202, Volume II p. 223
    [2024, 200_143_000, 162_796_000, 'Qualified', 4],
    // Volume I p. 229, Volume II p. 166
    [2025, 220_942_000, 176_164_000, 'Qualified', 5],
  ]),
  mogpog: finance('mun-mogpog-marinduque', [
    // Volume I p. 152, Volume II p. 260
    [2020, 150_064_000, 113_423_000, 'Qualified', 7],
    // Volume I p. 139, no opinion found
    [2021, 156_653_000, 122_638_000],
    // Volume I p. 146, no opinion found
    [2022, 201_621_000, 145_368_000],
    // Volume I p. 196, Volume II p. 167
    [2023, 178_612_000, 140_703_000, 'Qualified', 4],
    // Volume I p. 202, Volume II p. 224
    [2024, 190_673_000, 154_280_000, 'Qualified', 4],
    // Volume I p. 229, Volume II p. 167
    [2025, 223_398_000, 176_493_000, 'Qualified', 5],
  ]),
  'santa-cruz': finance('mun-santa-cruz-marinduque', [
    // Volume I p. 152, Volume II p. 261
    [2020, 224_213_000, 183_922_000, 'Qualified', 7],
    // Volume I p. 139, Volume II p. 201
    [2021, 245_835_000, 181_819_000, 'Qualified', 4],
    // Volume I p. 146, Volume II p. 182
    [2022, 309_940_000, 240_822_000, 'Qualified', 6],
    // Volume I p. 196, Volume II p. 168
    [2023, 276_531_000, 293_480_000, 'Qualified', 5],
    // Volume I p. 202, Volume II p. 224
    [2024, 296_543_000, 340_663_000, 'Qualified', 5],
    // Volume I p. 229, Volume II p. 168
    [2025, 363_767_000, 335_231_000, 'Qualified', 6],
  ]),
  torrijos: finance('mun-torrijos-marinduque', [
    // Volume I p. 152, Volume II p. 262
    [2020, 141_701_000, 142_186_000, 'Qualified', 3],
    // Volume I p. 139, no opinion found
    [2021, 155_360_000, 151_841_000],
    // Volume I p. 146, Volume II p. 182
    [2022, 207_288_000, 175_163_000, 'Qualified', 5],
    // Volume I p. 196, Volume II p. 168
    [2023, 184_578_000, 188_729_000, 'Qualified', 5],
    // Volume I p. 202, Volume II p. 225
    [2024, 197_735_000, 198_557_000, 'Qualified', 4],
    // Volume I p. 229, Volume II p. 168
    [2025, 241_470_000, 223_614_000, 'Qualified', 6],
  ]),
};
