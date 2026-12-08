import { SignatureEditor } from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div className="tf-panel">
      <SignatureEditor
        defaultValue={{
          name: "Mara Ellis",
          role: "Head of Operations",
          company: "Northwind",
          phone: "+49 40 1234 567",
        }}
        fields={[
          { key: "name", label: "Name" },
          { key: "role", label: "Role" },
          { key: "company", label: "Company" },
          { key: "phone", label: "Phone" },
        ]}
        note="Added below new mails and replies from this mailbox."
      />
    </div>
  );
}
