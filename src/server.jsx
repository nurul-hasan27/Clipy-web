import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";

export { NOT_FOUND, ROUTES } from "./routes";

export const render = (path) =>
  renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>
  );
