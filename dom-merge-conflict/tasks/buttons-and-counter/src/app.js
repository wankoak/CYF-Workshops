import { Header } from "./header.js";
import { Main } from "./main.js";

export function App() {
  const body = document.createElement("body");

  const header = Header();
  body.appendChild(header);

  const main = Main();
  body.appendChild(main);

  return body;
}
