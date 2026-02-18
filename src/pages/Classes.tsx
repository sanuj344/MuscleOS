import Card from "../components/ui/Card";
import { classesSchedule } from "../data/mockData";

const Classes = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Classes & Schedule</h2>
          <p className="text-muted">Timetable and trainer assignments.</p>
        </div>
      </div>

      <Card title="Today">
        <table className="table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Class</th>
              <th>Trainer</th>
              <th>Capacity</th>
            </tr>
          </thead>
          <tbody>
            {classesSchedule.map((session) => (
              <tr key={session.className}>
                <td>{session.time}</td>
                <td>{session.className}</td>
                <td>{session.trainer}</td>
                <td>{session.capacity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
};

export default Classes;
