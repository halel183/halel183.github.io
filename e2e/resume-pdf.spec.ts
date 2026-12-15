import { expect, test, type Page } from '@playwright/test';

const PDF_URL = /AsfawHResume2026[^/]*\.pdf$/;
const WORKER_URL = /pdf\.worker[^/]*\.mjs$/;
const PDF_CANVAS = '.react-pdf__Page__canvas';
const PDF_LINK = 'a[href*="AsfawHResume2026"]';

// A canvas can exist and still be blank, so count the dark pixels drawn on it
function countInkPixels(page: Page) {
  return page.locator(PDF_CANVAS).evaluate((canvas: HTMLCanvasElement) => {
    const { data } = canvas
      .getContext('2d')!
      .getImageData(0, 0, canvas.width, canvas.height);
    let ink = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i] < 200) ink++;
    }
    return ink;
  });
}

async function expectResumeRendered(page: Page) {
  await expect(page.locator(PDF_CANVAS)).toBeVisible();
  await expect(page.locator('.react-pdf__Page__textContent')).toContainText('ASFAW');
  await expect(page.getByText('Failed to load PDF file.')).toHaveCount(0);
  await expect.poll(() => countInkPixels(page)).toBeGreaterThan(1000);
}

test.describe('resume PDF loads', () => {
  test('renders when /resume is opened directly', async ({ page }) => {
    await page.goto('/resume');
    await expectResumeRendered(page);
  });

  test('renders when reached from the nav bar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: 'Resume' }).click();
    await expectResumeRendered(page);
  });

  test('fits a phone-width screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto('/resume');
    await expectResumeRendered(page);

    const box = await page.locator(PDF_CANVAS).boundingBox();
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
  });
});

test.describe('resume PDF fails to load', () => {
  // Safari < 17.4 and Chrome < 119 don't have Promise.withResolvers, which pdf.js needs
  test('keeps the Download button in browsers pdf.js does not support', async ({ page }) => {
    await page.addInitScript(() => {
      delete (Promise as { withResolvers?: unknown }).withResolvers;
    });
    await page.goto('/resume');
    // The button renders first and the crash replaces it, so let the page settle
    await page.waitForLoadState('networkidle');
    await expect(page.getByRole('button', { name: 'Download' })).toBeVisible();
  });

  test('links to the PDF when the worker is blocked', async ({ page }) => {
    await page.route(WORKER_URL, (route) => route.fulfill({ status: 404 }));
    await page.goto('/resume');
    await expect(page.locator(PDF_LINK)).toBeVisible();
  });

  test('links to the PDF when the server returns an error', async ({ page }) => {
    await page.route(PDF_URL, (route) => route.fulfill({ status: 503 }));
    await page.goto('/resume');
    await expect(page.locator(PDF_LINK)).toBeVisible();
  });
});
