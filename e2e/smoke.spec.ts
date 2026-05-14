import { test, expect } from '@playwright/test';

test('hero loads, form validates, anchor links work', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Harley Street');
  await expect(page.locator('#hero-form')).toBeVisible();

  await page.locator('#hero-form').getByRole('button', { name: /Book Free Consultation/i }).click();
  // Wait for first (empty) submission to resolve before filling fields
  await expect(page.locator('#hero-form').getByRole('button')).toBeEnabled({ timeout: 10000 });

  await page.fill('#hero-form-name', 'Jane Smith');
  await page.fill('#hero-form-phone', '12345');
  await page.fill('#hero-form-email', 'jane@example.co.uk');
  await page.locator('#hero-form').getByRole('button', { name: /Book Free Consultation/i }).click();
  await expect(page.locator('#hero-form')).toContainText(/check the form|valid|temporarily/i, { timeout: 15000 });

  // Use the footer link (the header nav link is hidden on mobile viewports)
  await page.locator('footer a[href="#menu"]').click();
  await expect(page.locator('#menu')).toBeInViewport();
});

test('schema JSON-LD is present', async ({ page }) => {
  await page.goto('/');
  const scripts = await page.locator('script[type="application/ld+json"]').allInnerTexts();
  expect(scripts.length).toBeGreaterThanOrEqual(3);
  const joined = scripts.join(' ');
  expect(joined).toContain('MedicalBusiness');
  expect(joined).toContain('FAQPage');
});
