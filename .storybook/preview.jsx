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
        { value: "dark", title: "Dark" },
        { value: "pink", title: "Pink" },
        { value: "neutral", title: "Neutral" },
        { value: "oat", title: "Oat 燕麦" },
        { value: "clay", title: "Clay 陶土" },
        { value: "mint", title: "Mint 薄荷" },
      ],
    },
  },
  fontScale: {
    description: "Nimbus font scale (root font size)",
    defaultValue: "md",
    toolbar: {
      title: "Size",
      icon: "zoom",
      dynamicTitle: true,
      items: [
        { value: "sm", title: "Small (14px)" },
        { value: "md", title: "Default (16px)" },
        { value: "lg", title: "Large (18px)" },
        { value: "xl", title: "Extra large (20px)" },
      ],
    },
  },
};

const withTheme = (Story, ctx) => {
  document.documentElement.setAttribute("data-theme", ctx.globals.theme);
  document.documentElement.setAttribute("data-font-scale", ctx.globals.fontScale || "md");
  return (
    <div style={{ padding: "var(--sp-6)", background: "var(--bg)", minHeight: "100vh", fontFamily: "var(--font-sans)" }}>
      <Story />
    </div>
  );
};

export const decorators = [withTheme];
export const parameters = {
  layout: "fullscreen",
  controls: { expanded: true },
};
