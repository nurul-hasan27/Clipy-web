import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";

export const ROUTES = [
  {
    path: "/",
    file: "index.html",
    Page: Home,
    title: "Clipurr: clipboard history for Mac",
    description:
      "Everything you copy, one shortcut away. What you copy stays on your Mac. Free for 7 days, then pay once.",
  },
  {
    path: "/privacy",
    file: "privacy.html",
    Page: Privacy,
    title: "Privacy policy · Clipurr",
    description: "What you copy stays on your Mac. Clipurr collects no data.",
  },
  {
    path: "/support",
    file: "support.html",
    Page: Support,
    title: "Support · Clipurr",
    description: "Answers to common questions about Clipurr, and how to get in touch.",
  },
];

export const NOT_FOUND = {
  file: "404.html",
  Page: NotFound,
  title: "Page not found · Clipurr",
  description: "This page doesn’t exist.",
};

export const pageFor = (path) =>
  ROUTES.find((route) => route.path === (path.replace(/(\.html)?\/*$/, "") || "/")) ?? NOT_FOUND;
