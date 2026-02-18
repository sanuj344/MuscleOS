import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { attendance as attendanceData } from "../data/mockData";
import { useToast } from "../hooks/useToast";

const Attendance = () => {
  const { push } = useToast();
  const [records, setRecords] = useState(attendanceData);

  const updateStatus = (name: string, status: "Present" | "Absent") => {
    setRecords((prev) =>
      prev.map((record) =>
        record.name === name ? { ...record, status } : record
      )
    );
    push({ title: `Marked ${name} as ${status}` });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Attendance</h2>
          <p className="text-muted">Track daily check-ins and attendance.</p>
        </div>
      </div>

      <Card title="Today">
        <table className="table">
          <thead>
            <tr>
              <th>Member</th>
              <th>Check-in</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.name}>
                <td>{record.name}</td>
                <td>{record.time}</td>
                <td>
                  <Badge variant={record.status === "Present" ? "success" : "danger"}>
                    {record.status}
                  </Badge>
                </td>
                <td style={{ display: "flex", gap: 8 }}>
                  <Button
                    variant="secondary"
                    onClick={() => updateStatus(record.name, "Present")}
                  >
                    Mark present
                  </Button>
                  <Button variant="ghost" onClick={() => updateStatus(record.name, "Absent")}
                  >
                    Mark absent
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

export default Attendance;
