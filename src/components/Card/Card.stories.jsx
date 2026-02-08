import Card from "./Card";

export default {
  title: "Components/Card",
  component: Card,
};

export const GlobalTheme = {
  render: (_, { globals }) => (
    <Card theme={globals.theme} title="Global Theme Card">
      Theme controlled from toolbar
    </Card>
  ),
};
