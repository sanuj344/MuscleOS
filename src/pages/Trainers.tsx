import Card from "../components/ui/Card";
import { trainers } from "../data/mockData";

const Trainers = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Trainers</h2>
          <p className="text-muted">Expert team and assigned batches.</p>
        </div>
      </div>

      <div className="grid grid-3">
        {trainers.map((trainer) => (
          <Card key={trainer.name}>
            <div style={{ display: "grid", gap: 8 }}>
              <strong style={{ color: "hsl(var(--color-heading))" }}>
                {trainer.name}
              </strong>
              <span className="text-muted">{trainer.specialization}</span>
              <div>
                <span className="text-muted">Batches</span>
                <p>{trainer.batches}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Trainers;
