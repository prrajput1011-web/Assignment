import { test } from '@playwright/test';
import filterData from '../test-data/filters.json';
import { ParfumPage } from '../pages/ParfumPage';

test.describe('Douglas Parfum – Single Filter Tests', () => {

  for (const data of filterData) {

    test(`Apply filter ${data.criteria} → ${data.value}`, async ({ page }) => {

      const parfumPage = new ParfumPage(page);

      await parfumPage.navigate();
      await parfumPage.acceptCookies();

      await parfumPage.applyFilter(data.criteria, data.value);
      await console.log("Executed");

    });

  }

});
