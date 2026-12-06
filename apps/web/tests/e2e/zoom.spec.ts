import type { Page } from "@playwright/test";
import { addTasks, boardState, createAndOpenBoard, createList, expect, test } from "./fixtures";

/** Opens "Configuración" from the user menu and sets a zoom slider. */
async function setZoom(page: Page, label: "Tableros en Inicio" | "Dentro de un tablero", value: number) {
  await page.getByRole("button", { name: /^Cuenta de / }).click();
  await page.getByRole("button", { name: "Configuración…" }).click();
  const dialog = page.getByRole("dialog", { name: "Configuración" });
  await dialog.getByRole("slider", { name: label }).fill(String(value));
  await expect(dialog.getByText(`${Math.round(value * 100)} %`)).toBeVisible();
  await dialog.getByRole("button", { name: "Hecho" }).click();
}

const width = (page: Page, name: string) =>
  page.getByRole("region", { name }).evaluate((element) => element.getBoundingClientRect().width);

test.describe("Zoom", () => {
  test("ampliar el tablero, guardarlo y arrastrar con el ratón", async ({ appPage: page }, testInfo) => {
    await createAndOpenBoard(page, "Zoom");
    await createList(page, "Por hacer");
    await createList(page, "Hecho");
    await addTasks(page, "Por hacer", ["Revisar el registro", "Escribir el README"]);
    expect(await width(page, "Por hacer")).toBeCloseTo(264, 0);

    await setZoom(page, "Dentro de un tablero", 1.5);
    expect(await width(page, "Por hacer")).toBeCloseTo(396, 0);
    await page.reload();
    expect(await width(page, "Por hacer")).toBeCloseTo(396, 0);

    // The dragged task follows the pointer, and the others make room at the right place.
    const moved = page.getByRole("button", { name: "Escribir el README", exact: true });
    const first = page.getByRole("button", { name: "Revisar el registro", exact: true });
    const from = (await moved.boundingBox())!;
    const to = (await first.boundingBox())!;
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2);
    await page.mouse.down();
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2 - 10, { steps: 3 });
    await page.mouse.move(to.x + to.width / 2, to.y + 4, { steps: 15 });
    await page.screenshot({ path: testInfo.outputPath("arrastrando.png") });
    await page.mouse.up();
    await expect.poll(() => boardState(page)).toEqual({ "Por hacer": ["Escribir el README", "Revisar el registro"], Hecho: [] });
  });

  test("las tarjetas de Inicio cambian de tamaño sin tocar el tablero", async ({ appPage: page }) => {
    await page.getByRole("button", { name: "Crear", exact: true }).click();
    await page.getByRole("dialog").getByLabel("Nombre").fill("Tarjeta");
    await page.getByRole("dialog").getByRole("button", { name: "Crear tablero" }).click();
    const card = page.getByRole("link", { name: /Tarjeta/ });
    const before = (await card.boundingBox())!;

    await setZoom(page, "Tableros en Inicio", 1.25);
    const after = (await card.boundingBox())!;
    expect(after.height / before.height).toBeCloseTo(1.25, 1);

    await card.click();
    await createList(page, "Por hacer");
    expect(await width(page, "Por hacer")).toBeCloseTo(264, 0);
  });
});
