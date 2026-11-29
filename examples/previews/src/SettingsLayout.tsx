import {
  Button,
  SecretField,
  Segmented,
  SettingsLayout,
  SettingsRow,
  Switch,
} from "@twentyfirstmedia/ui-core";

export default function Preview() {
  return (
    <div className="tf-panel">
      <SettingsLayout
        sections={[
          {
            title: "Appearance",
            text: "Theme and density for this browser.",
            children: <Segmented defaultValue="System" options={["System", "Light", "Dark"]} />,
          },
          {
            title: "Notifications",
            text: "What reaches your phone.",
            children: [
              <Switch key={1} spread defaultChecked>
                Approvals waiting on me
              </Switch>,
              <Switch key={2} spread>
                Weekly digest
              </Switch>,
            ],
          },
        ]}
        footer={<Button icon="check">Save changes</Button>}
      >
        {/* rows as children, in the same classes */}
        <SettingsRow title="API key" text="Used by the CLI. Entered once, never shown again.">
          <SecretField writeOnly stored label="API key" onSave={() => {}} />
        </SettingsRow>
      </SettingsLayout>
    </div>
  );
}
