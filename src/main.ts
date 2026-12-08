import { type Component, mountOn } from "reago";
import { attr, html, on } from "reago/element";
import { bindTextInput } from "reago/input";
import { signal } from "reago/reactivity";
import { router } from "reago/router";

mountOn(document.body, app);

function app(): Component {
  return [
    html.hgroup(
      html.h1("reago"),
      html.p("A small and simple reactive web framework"),
    ),
    html.nav(
      html.li(html.a(attr("href", "/"), "home")),
      html.li(html.a(attr("href", "/counter"), "counter")),
      html.li(html.a(attr("href", "/input"), "input")),
    ),
    router([
      { path: "/", component: "" },
      { path: "/counter", component: counter },
      { path: "/input", component: inputBinding },
      { component: html.h2("404 Not Found") },
    ]),
  ];
}

function counter(): Component {
  const counter = signal(0);

  return html.div(
    html.h2("counter"),
    "Counter is: ",
    counter,
    " ",
    html.button(
      "-",
      on("click", () => counter.update((counter) => counter - 1)),
    ),
    " ",
    html.button(
      "+",
      on("click", () => counter.update((counter) => counter + 1)),
    ),
  );
}

function inputBinding(): Component {
  const name = signal("");

  return html.div(
    html.h2("input two-way binding"),
    html.div(
      "Enter your name : ",
      html.input(attr("type", "text"), bindTextInput(name)),
      html.button(
        on("click", () => name.set("")),
        "clear",
      ),
    ),
    "Your name is : ",
    name,
  );
}
