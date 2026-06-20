export const clerkAppearance = {
  variables: {
    colorPrimary: "#aa3bff",
    colorText: "#08060d",
    colorTextSecondary: "#6b6375",
    colorBackground: "#fff",
    colorInputBackground: "#f4f3ec",
    colorInputText: "#08060d",
    borderRadius: "8px",
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
  },
  elements: {
    card: {
      boxShadow: "none",
      border: "none",
      background: "transparent",
    },
    headerTitle: { display: "none" },
    headerSubtitle: { display: "none" },
    socialButtonsBlockButton: {
      border: "1px solid #e5e4e7",
      background: "#fff",
    },
    formButtonPrimary: {
      backgroundColor: "#aa3bff",
      "&:hover": { backgroundColor: "#962fd9" },
    },
    footerActionLink: {
      color: "#aa3bff",
      "&:hover": { color: "#962fd9" },
    },
  },
};
