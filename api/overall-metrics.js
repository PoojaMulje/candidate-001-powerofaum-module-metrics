export default function handler(req, res) {
  res.status(200).json({
    totalUsers: 1200,
    totalSubscriptions: 800,
    totalAddOnSales: 150,
    totalProTrials: 200
  });
}

