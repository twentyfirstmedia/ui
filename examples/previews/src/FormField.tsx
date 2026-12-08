import { FormField, Input, Select } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div className="tf-panel" style={{ gap: 16, maxWidth: 520 }}>
      <FormField id="ff-name" label="Workspace name" required hint="Shown in invites and mails">
        <Input id="ff-name" defaultValue="Northwind" />
      </FormField>
      <FormField id="ff-plan" label="Plan" optional>
        <Select id="ff-plan" options={["Starter", "Team", "Business"]} defaultValue="Team" />
      </FormField>
      <FormField id="ff-domain" label="Domain" error="This domain is already in use">
        <Input id="ff-domain" defaultValue="northwind.io" aria-invalid />
      </FormField>
    </div>
  );
}
