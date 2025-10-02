import { defineMiddleware } from "astro:middleware";

// `context` and `next` are automatically typed
export const onRequest = defineMiddleware(async (context, next) => {
  // This middleware runs on every request to the Astro server
  console.log("Request made to :", context.request.url);

  if (["/login", "/register"].includes(context.url.pathname)) {
    if (context.cookies.get("token")) {
      return context.redirect("/result");
    }
  }

  if (context.url.pathname == "/result") {
    if (!context.cookies.get("token")) {
      return context.redirect("/login");
    }
  }
  return next();
});
