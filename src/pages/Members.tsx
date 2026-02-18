import { useMemo, useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import Drawer from "../components/ui/Drawer";
import { members as membersData } from "../data/mockData";
import { useToast } from "../hooks/useToast";

const Members = () => {
  const { push } = useToast();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [members, setMembers] = useState(membersData);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    plan: "",
  });
  const [touched, setTouched] = useState(false);

  const errors = useMemo(() => {
    if (!touched) return {} as Record<string, string>;
    const next: Record<string, string> = {};
    if (!formState.name.trim()) next.name = "Name is required";
    if (!formState.email.includes("@")) next.email = "Valid email required";
    if (!formState.phone.trim()) next.phone = "Phone is required";
    if (!formState.plan.trim()) next.plan = "Plan is required";
    return next;
  }, [formState, touched]);

  const handleSubmit = () => {
    setTouched(true);
    if (Object.keys(errors).length > 0) return;
    const newMember = {
      name: formState.name.trim(),
      email: formState.email.trim(),
      phone: formState.phone.trim(),
      plan: formState.plan.trim(),
      joinDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Active",
    };

    setMembers((prev) => [newMember, ...prev]);

    push({
      title: "Member added",
      description: `${formState.name} has been added successfully.`,
    });
    setDrawerOpen(false);
    setFormState({ name: "", email: "", phone: "", plan: "" });
    setTouched(false);
  };

  const updateStatus = (
    email: string,
    status: "Active" | "Pending" | "Inactive"
  ) => {
    setMembers((prev) =>
      prev.map((member) =>
        member.email === email ? { ...member, status } : member
      )
    );
    const member = members.find((item) => item.email === email);
    push({
      title: "Membership updated",
      description: `${member?.name ?? "Member"} set to ${status}.`,
    });
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h2 className="page-title">Members</h2>
          <p className="text-muted">Manage memberships and profiles.</p>
        </div>
        <Button onClick={() => setDrawerOpen(true)}>Add member</Button>
      </div>

      <Card>
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Plan</th>
              <th>Join date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.email}>
                <td>{member.name}</td>
                <td>{member.phone}</td>
                <td>{member.email}</td>
                <td>{member.plan}</td>
                <td>{member.joinDate}</td>
                <td>
                  <Badge
                    variant={
                      member.status === "Active"
                        ? "success"
                        : member.status === "Pending"
                        ? "warning"
                        : "danger"
                    }
                  >
                    {member.status}
                  </Badge>
                </td>
                <td style={{ display: "flex", gap: 8 }}>
                  <Button
                    variant="secondary"
                    onClick={() => updateStatus(member.email, "Active")}
                    disabled={member.status === "Active"}
                  >
                    Active
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => updateStatus(member.email, "Pending")}
                    disabled={member.status === "Pending"}
                  >
                    Pending
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => updateStatus(member.email, "Inactive")}
                    disabled={member.status === "Inactive"}
                  >
                    Inactive
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Drawer
        open={drawerOpen}
        title="Add new member"
        onClose={() => setDrawerOpen(false)}
      >
        <div style={{ display: "grid", gap: 12 }}>
          <label>
            <span className="text-muted">Name</span>
            <input
              className="input"
              value={formState.name}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, name: event.target.value }))
              }
            />
            {errors.name && <small>{errors.name}</small>}
          </label>
          <label>
            <span className="text-muted">Email</span>
            <input
              className="input"
              value={formState.email}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, email: event.target.value }))
              }
            />
            {errors.email && <small>{errors.email}</small>}
          </label>
          <label>
            <span className="text-muted">Phone</span>
            <input
              className="input"
              value={formState.phone}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, phone: event.target.value }))
              }
            />
            {errors.phone && <small>{errors.phone}</small>}
          </label>
          <label>
            <span className="text-muted">Plan</span>
            <input
              className="input"
              value={formState.plan}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, plan: event.target.value }))
              }
            />
            {errors.plan && <small>{errors.plan}</small>}
          </label>
          <Button onClick={handleSubmit}>Save member</Button>
        </div>
      </Drawer>
    </div>
  );
};

export default Members;
