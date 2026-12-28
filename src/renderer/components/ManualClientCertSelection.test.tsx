import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";

import { Connection } from "../../shared/pb/types";
import ManualClientCertSelection from "./ManualClientCertSelection";

const Form = () => {
  const [connection, setConnection] = useState<Connection>({ remoteAddr: "" });
  return <ManualClientCertSelection connection={connection} onChangeConnection={setConnection} />;
};

const field = (name: string) =>
  document.querySelector<HTMLTextAreaElement>(`textarea[placeholder*="paste the ${name}"]`)!;

const paste = (name: string, text: string) =>
  act(() => {
    field(name).setRangeText(text);
    field(name).dispatchEvent(new Event("input", { bubbles: true }));
  });

it("keeps the pasted certificate and key in their own fields", () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.body.appendChild(document.createElement("div"));
  act(() => createRoot(container).render(<Form />));

  paste("cert", "cert pem");
  paste("key", "key pem");

  expect(field("cert").value).toBe("cert pem");
  expect(field("key").value).toBe("key pem");
});
