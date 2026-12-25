import { expect, test } from "@playwright/test";

test("contact form confirms a sent message and keeps the text after a failure", async ({ page }) => {
  let ok = false;
  let sent: unknown;
  await page.route("https://api.emailjs.com/**", (route) => {
    sent = route.request().postDataJSON()?.template_params;
    return route.fulfill({ status: ok ? 200 : 400, headers: { "Access-Control-Allow-Origin": "*" }, body: ok ? "OK" : "provider detail" });
  });
  await page.goto("/");
  const form = page.locator(".contact-form");
  await form.getByLabel("Full Name").fill("Test Person");
  await form.getByLabel("Email Address").fill("test@example.com");
  await form.getByLabel("Subject").fill("Hello");
  await form.getByLabel("Message").fill("A test message");
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toContainText("could not be sent");
  await expect(form).not.toContainText("provider detail");
  await expect(form.getByLabel("Message")).toHaveValue("A test message");
  ok = true;
  await form.getByRole("button").click();
  await expect(form.getByRole("status")).toContainText("Message sent");
  expect(sent).toEqual({ from_name: "Test Person", from_email: "test@example.com", subject: "Hello", message: "A test message" });
  await expect(form.getByLabel("Message")).toHaveValue("");
});
