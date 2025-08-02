import { useEffect, useState } from 'react';

function App() {
  const [platformMetrics, setPlatformMetrics] = useState(null);
  const [overallMetrics, setOverallMetrics] = useState(null);

  useEffect(() => {
    // Local testing with mock data
    setPlatformMetrics({
      totalGrossRevenueCents: 15000000,
      totalCommissionCents: 3000000
    });

    setOverallMetrics({
      totalUsers: 1200,
      totalSubscriptions: 800,
      totalAddOnSales: 150,
      totalProTrials: 200
    });
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>🧘‍♀️ Admin Metrics Dashboard Stub</h1>

      {platformMetrics && (
        <div style={{ marginTop: '1.5rem' }}>
          <h2>📊 Platform Commission Metrics</h2>
          <p>Total Gross Revenue: ${(platformMetrics.totalGrossRevenueCents / 100).toLocaleString()}</p>
          <p>Total Commission: ${(platformMetrics.totalCommissionCents / 100).toLocaleString()}</p>
        </div>
      )}

      {overallMetrics && (
        <div style={{ marginTop: '2rem' }}>
          <h2>📈 Overall Metrics</h2>
          <p>Total Users: {overallMetrics.totalUsers}</p>
          <p>Total Subscriptions: {overallMetrics.totalSubscriptions}</p>
          <p>Total Add-On Sales: {overallMetrics.totalAddOnSales}</p>
          <p>Total Pro Trials: {overallMetrics.totalProTrials}</p>
        </div>
      )}
    </div>
  );
}

export default App;

