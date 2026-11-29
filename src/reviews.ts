export type Review = { name: string; area: string; rating: 1 | 2 | 3 | 4 | 5; text: string; when: string; sample?: boolean };

/**
 * SAMPLE entries only. Replace them with real customer reviews (with the customer's permission),
 * then delete `sample: true`. Sample cards show a "SAMPLE" tag so they are never mistaken for real ones.
 */
export const reviews: Review[] = [
  { name: 'Customer name', area: 'Branch / area', rating: 5, text: 'Write what the customer said about the exchange, the delivery or the service here.', when: 'Month Year', sample: true },
  { name: 'Customer name', area: 'Branch / area', rating: 5, text: 'Short, specific reviews work best: what they ordered, how fast it arrived, how it felt.', when: 'Month Year', sample: true },
  { name: 'Customer name', area: 'Branch / area', rating: 4, text: 'Add as many as you like. The grid grows by itself.', when: 'Month Year', sample: true },
];
