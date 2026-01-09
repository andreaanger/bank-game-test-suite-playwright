// @ts-check
import { test, expect } from '@playwright/test';
const { SetupPage } = require('../models/setup.page');


test('TC001: setup page has title @smoke', async ({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate(); 
  await expect(page).toHaveTitle(process.env.APP_TITLE);
});

test('TC002: setup page has game title header @smoke', async ({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate();
  await expect(setup.title).toHaveText(process.env.APP_HEADER_TITLE);
})

test("TC003: setup page has 'players' section @smoke", async ({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate();
  await expect(setup.playersLabel).toBeVisible();
  await expect(setup.playersField).toBeVisible();
  await expect(setup.addPlayerButton).toBeVisible();
});

test("TC004: setup page has 'rounds' section @smoke", async({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate();
  await expect(setup.roundsLabel).toBeVisible();
  await expect(setup.rounds10Select).toBeVisible();
  await expect(setup.rounds15Select).toBeVisible();
  await expect(setup.rounds20Select).toBeVisible();
});

test("TC005: setup page has 'Start Game' button @smoke", async({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate();
  await expect(setup.startGameButton).toBeVisible();
});

test.afterAll(async () => {
  console.log("smoke.spec test execution complete");
});