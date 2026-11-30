import { expect, test } from "@playwright/test";
import { attachDiagnostics, gotoSection, login } from "./support/app.js";

const closedStatuses = ["Kapalı (İnfaz)", "Kapalı (Haricen Tahsil)", "Kapalı (Takipsizlik)", "Kapalı (Yetkisizlik)"];

test("İcra dosyalarında kapanış sebepli durumlar filtrede ve aramada seçilebilir", async ({ page }) => {
  const diagnostics = attachDiagnostics(page, { ignoreFetchAbortNoise: true });
  await login(page);
  await gotoSection(page, "cases");
  await page.locator('[data-file-filter="İcra Dosyası"]').first().click();

  const fileStatusOptions = await page.locator("#fileStatusFilter option").allTextContents();
  expect(fileStatusOptions).toContain("Kapalı");
  for (const status of closedStatuses) expect(fileStatusOptions).toContain(status);

  const searchStatusOptions = await page.locator("#searchCaseStatus option").allTextContents();
  for (const status of closedStatuses) expect(searchStatusOptions).toContain(status);

  diagnostics.assertClean();
});
