import { Router } from 'express';
import { z } from 'zod';

const router = Router();

const addressSchema = z.object({
  address: z.string().min(32, 'Address must be a valid Solana public key')
});

router.post('/estimate', (req, res) => {
  const parseResult = addressSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({ errors: parseResult.error.flatten().fieldErrors });
  }

  const { address } = parseResult.data;

  // TODO: integrate with shared Solana tax calculation engine
  return res.json({
    address,
    taxYear: new Date().getFullYear(),
    totalGainsUsd: 0,
    estimatedTaxUsd: 0
  });
});

export default router;
