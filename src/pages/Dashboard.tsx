import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import { newMembers, recentPayments, stats } from "../data/mockData";

const Dashboard = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Dashboard</h2>
          <p className="text-muted">Overview of your gym performance today.</p>
        </div>
      </div>

      <div className="grid grid-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <span className="text-muted">{stat.label}</span>
              <strong style={{ fontSize: "1.5rem", color: "hsl(var(--color-heading))" }}>
                {stat.value}
              </strong>
              <Badge variant="success">{stat.change}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-2">
        <Card title="Revenue Trend">
          <div className="empty-state">Chart placeholder</div>
        </Card>
        <Card title="Check-in Activity">
          <div className="empty-state">Chart placeholder</div>
        </Card>
      </div>

      <div className="grid grid-2">
        <Card title="Recent Payments">
          <table className="table">
            <thead>
              <tr>
                <th>Member</th>
                <th>Plan</th>
                <th>Date</th>
                <th>Status</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {recentPayments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.member}</td>
                  <td>{payment.plan}</td>
                  <td>{payment.date}</td>
                  <td>
                    <Badge
                      variant={
                        payment.status === "Paid"
                          ? "success"
                          : payment.status === "Pending"
                          ? "warning"
                          : "danger"
                      }
                    >
                      {payment.status}
                    </Badge>
                  </td>
                  <td>{payment.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card title="New Members">
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {newMembers.map((member) => (
              <div
                key={member.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderBottom: "1px solid hsl(var(--color-border))",
                  paddingBottom: 12,
                }}
              >
                <div>
                  <strong style={{ color: "hsl(var(--color-heading))" }}>
                    {member.name}
                  </strong>
                  <p className="text-muted">{member.plan}</p>
                </div>
                <span className="text-muted">{member.joinDate}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
