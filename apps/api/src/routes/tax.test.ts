import request from 'supertest';
import { app } from '../app';

describe('POST /tax/estimate', () => {
  it('rejects invalid payloads', async () => {
    const response = await request(app).post('/tax/estimate').send({ address: 'short' });
    expect(response.status).toBe(400);
  });

  it('responds with a stubbed tax estimate', async () => {
    const response = await request(app)
      .post('/tax/estimate')
      .send({ address: '4Nd1m4Vrb7z9sWsQ8Xyz6JXxyP1kV1aSMh5vPR9mXPo2' });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      address: expect.any(String),
      taxYear: expect.any(Number)
    });
  });
});
