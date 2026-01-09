// @ts-check
import { test, expect } from '@playwright/test';
const { SetupPage } = require('../models/setup.page');

// ------------------ //
//      PLAYERS       //
// ------------------ //
test('TC006: add valid single player @smoke @player-validation', async ({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate(); 
  await setup.playersField.fill("Andrea");
  await setup.addPlayerButton.click();
  await expect(setup.allPlayers).toHaveCount(2);
  await expect(setup.allPlayers.nth(0)).toHaveValue("Andrea");
});

test('TC007: add multiple valid players @smoke @player-validation', async ({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate(); 
  // add Player 1
  await setup.playersField.fill("Andrea");
  await setup.addPlayerButton.click();
  // add Player 2
  await setup.playersField.fill("Bobbi");
  await setup.addPlayerButton.click();
  // add Player 3
  await setup.playersField.fill("Chuck");
  await setup.addPlayerButton.click();
  // verify players have been added
  await expect(setup.allPlayers).toHaveCount(4);
  await expect(setup.allPlayers.nth(0)).toHaveValue("Andrea");
  await expect(setup.allPlayers.nth(1)).toHaveValue("Bobbi");
  await expect(setup.allPlayers.nth(2)).toHaveValue("Chuck");
});

test('TC008: empty player name does not add player @player-validation', async ({ page }) => {
  const setup = new SetupPage(page);
  await setup.navigate();
  await setup.playersField.fill("");
  await setup.addPlayerButton.click();
  await expect(setup.allPlayers).toHaveCount(1);
});

test('TC009: duplicate player name is allowed @player-validation', async ({ page }) => {
  //NOTE: enhancement to NOT allow duplicates is in progress [BNK-100]
  const setup = new SetupPage(page);
  await setup.navigate(); 
  // add Player 1
  await setup.playersField.fill("Andrea");
  await setup.addPlayerButton.click();
  // add Player 2
  await setup.playersField.fill("Andrea");
  await setup.addPlayerButton.click();
  // verify duplicate player names have been added
  await expect(setup.allPlayers).toHaveCount(3);
  await expect(setup.allPlayers.nth(0)).toHaveValue("Andrea");
  await expect(setup.allPlayers.nth(1)).toHaveValue("Andrea");
});

test('TC010: special characters allowed in player name @player-validation', async ({ page }) => {
  //NOTE: enhancement to NOT allow special characters is in progress [BNK-101]
  const setup = new SetupPage(page);
  await setup.navigate(); 
  await setup.playersField.fill("AndR3@🤑!");
  await setup.addPlayerButton.click();
  await expect(setup.allPlayers).toHaveCount(2);
  await expect(setup.allPlayers.nth(0)).toHaveValue("AndR3@🤑!");
});

test('TC011: extra long player name @player-validation', async ({ page }) => {
  //NOTE: enhancement to limit player name length is in progress [BNK-102]
  const setup = new SetupPage(page);
  await setup.navigate(); 
  await setup.playersField.fill("AJjknjsdhfuihuihaushfjkuihiuewyuguywerghjasbdfbhjbhsjabhjfbhjasbldkldsjahfhfuiughuwegjfhnasbdnfakdjfskhfiusdhfhdkjashjhfkjhsajkfjksahdfj;hkfhs;dhj;sddsfsdafdfsdaf");
  await setup.addPlayerButton.click();
  await expect(setup.allPlayers).toHaveCount(2);
  await expect(setup.allPlayers.nth(0)).toHaveValue("AJjknjsdhfuihuihaushfjkuihiuewyuguywerghjasbdfbhjbhsjabhjfbhjasbldkldsjahfhfuiughuwegjfhnasbdnfakdjfskhfiusdhfhdkjashjhfkjhsajkfjksahdfj;hkfhs;dhj;sddsfsdafdfsdaf");
});



// ------------------ //
//      ROUNDS        //
// ------------------ //