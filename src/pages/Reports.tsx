import Card from "../components/ui/Card";
import Skeleton from "../components/ui/Skeleton";

const Reports = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Reports</h2>
          <p className="text-muted">Revenue, churn, and performance insights.</p>
        </div>
      </div>

      <div className="grid grid-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Card key={index} title="Report snapshot">
            <div style={{ display: "grid", gap: 12 }}>
              <Skeleton height={16} />
              <Skeleton height={16} />
              <Skeleton height={120} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reports;
