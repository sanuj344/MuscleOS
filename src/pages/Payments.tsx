import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { payments as paymentsData } from "../data/mockData";
import { useToast } from "../hooks/useToast";

const Payments = () => {
  const { push } = useToast();
  const [payments, setPayments] = useState(paymentsData);

  const updateStatus = (
    id: string,
    status: "Paid" | "Pending" | "Failed"
  ) => {
    setPayments((prev) =>
      prev.map((payment) =>
        payment.id === id ? { ...payment, status } : payment
      )
    );
    const payment = payments.find((item) => item.id === id);
    push({
      title: "Payment updated",
      description: `${payment?.member ?? "Member"} marked ${status}.`,
    });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Payments</h2>
          <p className="text-muted">View all payment activity and statuses.</p>
        </div>
      </div>

      <Card>
        <table className="table">
          <thead>
            <tr>
              <th>Payment ID</th>
              <th>Member</th>
              <th>Date</th>
              <th>Status</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.id}</td>
                <td>{payment.member}</td>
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
                <td style={{ display: "flex", gap: 8 }}>
                  <Button
                    variant="secondary"
                    onClick={() => updateStatus(payment.id, "Paid")}
                    disabled={payment.status === "Paid"}
                  >
                    Paid
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => updateStatus(payment.id, "Pending")}
                    disabled={payment.status === "Pending"}
                  >
                    Pending
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => updateStatus(payment.id, "Failed")}
                    disabled={payment.status === "Failed"}
                  >
                    Failed
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default Payments;
