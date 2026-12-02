import "../tokens/tokens.css";
import "../css/nimbus.css";

// Theme switcher in the Storybook toolbar — mirrors data-theme in production.
export const globalTypes = {
  theme: {
    description: "Nimbus theme",
    defaultValue: "light",
    toolbar: {
      title: "Theme",
      icon: "paintbrush",
      dynamicTitle: true,
      items: [
        { value: "light", title: "Stripe (light)" },
        { value: "dark", title: "Notion (dark)" },
        { value: "pink", title: "Pink" },
        { value: "neutral", title: "Neutral" },
      ],
    },
  },
};

const withTheme = (Story, ctx) => {
  document.documentElement.setAttribute("data-theme", ctx.globals.theme);
  return (
    <div style={{ padding: 24, background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-sans)" }}>
      <Story />
    </div>
  );
};

export const decorators = [withTheme];
export const parameters = {
  layout: "fullscreen",
  controls: { expanded: true },
};
