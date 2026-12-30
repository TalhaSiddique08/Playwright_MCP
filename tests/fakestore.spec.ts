import { expect, test } from '@playwright/test';
import Ajv from 'ajv';

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  description: string;
};

const endpoint = 'https://fakestoreapi.com/products/1';

const productSchema = {
  type: 'object',
  required: ['id', 'title', 'price', 'category', 'description'],
  properties: {
    id: { type: 'number' },
    title: { type: 'string' },
    price: { type: 'number' },
    category: { type: 'string' },
    description: { type: 'string' },
  },
  additionalProperties: true,
};

test('GET product 1 returns a valid product response', async ({ request }) => {
  const response = await request.get(endpoint);

  expect(response.status()).toBe(200);

  const body: Product = await response.json();

  for (const key of ['id', 'title', 'price', 'category', 'description'] as const) {
    expect(body).toHaveProperty(key);
  }

  const ajv = new Ajv();
  const validate = ajv.compile(productSchema);
  expect(validate(body), JSON.stringify(validate.errors)).toBe(true);

  console.log(`Product title: ${body.title}`);
  console.log(`Product price: ${body.price}`);
});
