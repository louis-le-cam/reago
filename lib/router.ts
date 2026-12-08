import type { Component } from "./index.ts";
import { computed, type Signal, signal } from "./reactivity.ts";

export interface Route {
  path?: string;
  component: Component;
}

export function router(routes: Route[]): Component {
  const url = interceptedUrlSignal();

  return computed(
    () => {
      const currentUrl = url();
      const route = routes.find((route) => routeMatches(currentUrl, route));
      return route === undefined ? [] : route.component;
    },
    { equal: () => false },
  );
}

function routeMatches(url: URL, route: Route): boolean {
  return route.path === undefined || url.pathname === route.path;
}

function interceptedUrlSignal(): Signal<URL> {
  const url = signal(new URL(window.location.href), {
    equal: (previous, value) => previous.href === value.href,
  });

  navigation.addEventListener("navigate", (event) => {
    if (
      !event.canIntercept ||
      event.hashChange ||
      event.downloadRequest !== null
    ) {
      return;
    }

    // TODO: We should pass an `handler` to `intercept` that returns a promise
    // resolving on the next render.
    // We might also want to allow user to specify custom promises to wait for
    // in this handler, to support loading a page after some resources have
    // been fetched.
    event.intercept();
    url.set(new URL(event.destination.url));
  });

  return url;
}

export function urlSignal(): Signal<URL> {
  const url = signal(new URL(window.location.href), {
    equal: (previous, value) => previous.href === value.href,
  });

  navigation.addEventListener("navigate", (event) => {
    url.set(new URL(event.destination.url));
  });

  return url;
}
