import { useMemo, useState } from "react";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Drawer from "../components/ui/Drawer";
import { plans as plansData } from "../data/mockData";
import { useToast } from "../hooks/useToast";

const Plans = () => {
  const { push } = useToast();
  const [plans, setPlans] = useState(plansData);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    price: "",
    duration: "",
    benefits: "",
  });

  const errors = useMemo(() => {
    if (!touched) return {} as Record<string, string>;
    const next: Record<string, string> = {};
    if (!formState.name.trim()) next.name = "Plan name is required";
    if (!formState.price.trim()) next.price = "Price is required";
    if (!formState.duration.trim()) next.duration = "Duration is required";
    if (!formState.benefits.trim()) next.benefits = "Benefits are required";
    return next;
  }, [formState, touched]);

  const openEdit = (plan: { name: string; price: string; duration: string; benefits: string[] }) => {
    setFormState({
      name: plan.name,
      price: plan.price,
      duration: plan.duration,
      benefits: plan.benefits.join(", "),
    });
    setTouched(false);
    setDrawerOpen(true);
  };

  const handleSave = () => {
    setTouched(true);
    if (Object.keys(errors).length > 0) return;

    setPlans((prev) =>
      prev.map((plan) =>
        plan.name === formState.name
          ? {
              ...plan,
              price: formState.price.trim(),
              duration: formState.duration.trim(),
              benefits: formState.benefits
                .split(",")
                .map((item) => item.trim())
                .filter(Boolean),
            }
          : plan
      )
    );

    push({
      title: "Plan updated",
      description: `${formState.name} has been updated successfully.`,
    });
    setDrawerOpen(false);
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Plans & Memberships</h2>
          <p className="text-muted">Create, edit, and customize your offerings.</p>
        </div>
        <Button variant="secondary">Create plan</Button>
      </div>

      <div className="grid grid-3">
        {plans.map((plan) => (
          <Card key={plan.name}>
            <div style={{ display: "grid", gap: 12 }}>
              <div>
                <strong style={{ color: "hsl(var(--color-heading))" }}>{plan.name}</strong>
                <p className="text-muted">{plan.duration}</p>
              </div>
              <div style={{ fontSize: "1.5rem", color: "hsl(var(--color-heading))" }}>
                {plan.price}
              </div>
              <ul style={{ paddingLeft: 18, display: "grid", gap: 6 }}>
                {plan.benefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>
              <Button variant="secondary" onClick={() => openEdit(plan)}>
                Edit plan
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Drawer
        open={drawerOpen}
        title="Edit plan"
        onClose={() => setDrawerOpen(false)}
      >
        <div style={{ display: "grid", gap: 12 }}>
          <label>
            <span className="text-muted">Plan name</span>
            <input
              className="input"
              value={formState.name}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, name: event.target.value }))
              }
              disabled
            />
            {errors.name && <small>{errors.name}</small>}
          </label>
          <label>
            <span className="text-muted">Price</span>
            <input
              className="input"
              value={formState.price}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, price: event.target.value }))
              }
            />
            {errors.price && <small>{errors.price}</small>}
          </label>
          <label>
            <span className="text-muted">Duration</span>
            <input
              className="input"
              value={formState.duration}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, duration: event.target.value }))
              }
            />
            {errors.duration && <small>{errors.duration}</small>}
          </label>
          <label>
            <span className="text-muted">Benefits (comma separated)</span>
            <input
              className="input"
              value={formState.benefits}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, benefits: event.target.value }))
              }
            />
            {errors.benefits && <small>{errors.benefits}</small>}
          </label>
          <Button onClick={handleSave}>Save changes</Button>
        </div>
      </Drawer>
    </div>
  );
};

export default Plans;
