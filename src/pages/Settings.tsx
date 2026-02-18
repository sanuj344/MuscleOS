import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

const Settings = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Settings</h2>
          <p className="text-muted">Gym profile, taxes, and notification rules.</p>
        </div>
      </div>

      <div className="grid grid-2">
        <Card title="Gym information">
          <div style={{ display: "grid", gap: 12 }}>
            <label>
              <span className="text-muted">Gym name</span>
              <input className="input" defaultValue="MuscleOS Downtown" />
            </label>
            <label>
              <span className="text-muted">Address</span>
              <input className="input" defaultValue="214 Market Street" />
            </label>
            <label>
              <span className="text-muted">Support email</span>
              <input className="input" defaultValue="support@muscleos.com" />
            </label>
          </div>
        </Card>

        <Card title="Taxes">
          <div style={{ display: "grid", gap: 12 }}>
            <label>
              <span className="text-muted">VAT / GST</span>
              <input className="input" defaultValue="8%" />
            </label>
            <label>
              <span className="text-muted">Tax region</span>
              <input className="input" defaultValue="California" />
            </label>
            <Button variant="secondary">Save taxes</Button>
          </div>
        </Card>
      </div>

      <Card title="Notifications">
        <div style={{ display: "grid", gap: 12 }}>
          <label>
            <span className="text-muted">Email alerts</span>
            <input className="input" defaultValue="Enabled" />
          </label>
          <label>
            <span className="text-muted">SMS reminders</span>
            <input className="input" defaultValue="Enabled" />
          </label>
          <Button>Update settings</Button>
        </div>
      </Card>
    </div>
  );
};

export default Settings;
