export default function handler(req, res) {
  res.status(200).json({
    totalGrossRevenueCents: 15000000,
    totalCommissionCents: 3000000
  });
}

