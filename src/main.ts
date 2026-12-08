import { type Component, mountOn } from "reago";
import { attr, html, on } from "reago/element";
import { bindTextInput } from "reago/input";
import { signal } from "reago/reactivity";

mountOn(document.body, app);

function app(): Component {
  return [
    html.hgroup(
      html.h1("reago"),
      html.p("A small and simple reactive web framework"),
    ),
    counter,
    inputBinding,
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
