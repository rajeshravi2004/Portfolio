import { expect, test } from "@playwright/test";

test("contact form confirms a sent message and keeps the text after a failure", async ({ page }) => {
  let ok = false;
  await page.route("**/api/contact", (route) => ok ? route.fulfill({ json: { ok: true } }) : route.fulfill({ status: 502, json: { error: "Your message could not be sent. Please email me directly instead." } }));
  await page.goto("/");
  const form = page.locator(".contact-form");
  await form.getByLabel("Full Name").fill("Test Person");
  await form.getByLabel("Email Address").fill("test@example.com");
  await form.getByLabel("Subject").fill("Hello");
  await form.getByLabel("Message").fill("A test message");
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toContainText("could not be sent");
  await expect(form.getByLabel("Message")).toHaveValue("A test message");
  ok = true;
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toContainText("Message sent");
  await expect(form.getByLabel("Message")).toHaveValue("");
});
