const { test, expect } = require('@playwright/test');
const button = (root, name) => root.getByRole('button', { name, exact: true });
async function capture(page, info, name) {
  await page.evaluate(() => document.fonts.ready);
  await info.attach(name, { body: await page.screenshot({ animations: 'disabled' }), contentType: 'image/png' });
}
async function onboard(page) {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Lo-Fi Dummy Headline Goes Here' })).toBeVisible();
  await button(page, 'Sign In').click();
  await page.getByPlaceholder('you@email.com').fill('aanya@example.com');
  await button(page, 'Continue with Email').click();
  await page.getByPlaceholder('Enter your password').fill('Creator123!');
  await button(page, 'Log In').click();
  await page.getByPlaceholder('First name').fill('Aanya');
  await page.getByPlaceholder('Last name').fill('Kapoor');
  await page.getByPlaceholder('Choose a username').fill('aanya.qa');
  await button(page, 'Continue').click();
  await expect(page.getByRole('heading', { name: "Here's your website" })).toBeVisible();
}
async function calls(page) {
  await onboard(page);
  await button(page, 'Skip to Dashboard').click();
  await button(page, 'Set up bookings ↗').click();
  await page.getByLabel('Sunday', { exact: true }).check();
  await button(page, 'Save availability').click();
  await expect(page.getByRole('status')).toContainText('Availability saved');
  await button(page, '← Bookings').click();
  await expect(page.locator('.bk-request').first()).toBeVisible();
}
async function pendingDetails(page, name) {
  const card = page.locator('.bk-request').filter({ hasText: name });
  await card.getByRole('button', { name: 'View details ›', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'details', exact: true });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading', { name, exact: true })).toBeVisible();
  return { card, dialog };
}
test.beforeEach(async ({ page }) => {
  page.__reviewErrors = [];
  page.on('pageerror', error => page.__reviewErrors.push(error.message));
});
test.afterEach(async ({ page }) => {
  expect(page.__reviewErrors, 'Uncaught browser exceptions').toEqual([]);
});
test('website customization changes real preview and logout returns to landing', async ({ page }, info) => {
  await onboard(page);
  await button(page, 'Orange').click();
  await expect(button(page, 'Orange')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.website .previewnav b')).toHaveCSS('background-color', 'rgb(255, 75, 0)');
  const font = page.getByRole('button', { name: /Aa\s+Figtree/ });
  await font.click();
  await expect(font).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.previewgrid')).toHaveCSS('font-family', /Figtree/);
  await capture(page, info, 'website-customized');
  await button(page, 'Complete Building the Website').click();
  await button(page, 'Account options').click();
  await button(page, 'Log out').click();
  await expect(page.getByRole('heading', { name: 'Lo-Fi Dummy Headline Goes Here' })).toBeVisible();
});
test('C23 pending details: visible action buttons and decline flow', async ({ page }, info) => {
  await calls(page);
  const { card, dialog } = await pendingDetails(page, 'Priya Sharma');
  await capture(page, info, 'C23-details');
  await expect(button(dialog, 'Decline')).toBeVisible();
  await expect(button(dialog, 'Accept')).toBeVisible();
  await expect(button(dialog, 'Decline')).toBeInViewport();
  await expect(button(dialog, 'Accept')).toBeInViewport();
  await button(dialog, 'Decline').click();
  const modal = page.getByRole('dialog', { name: 'decline', exact: true });
  await expect(modal).toBeVisible();
  await button(modal, 'Fully booked this week').click();
  await modal.getByRole('textbox', { name: 'Message' }).fill('Unable to join this week.');
  await capture(page, info, 'C36-decline');
  await button(modal, 'Decline request').click();
  await expect(card).toHaveCount(0);
  await expect(page.getByRole('status')).toContainText('declined');
});
test('C23 accepts request from details and prevents repeat action', async ({ page }, info) => {
  await calls(page);
  const { card, dialog } = await pendingDetails(page, 'Rohan Mehta');
  await expect(button(dialog, 'Accept')).toBeInViewport();
  await button(dialog, 'Accept').click();
  await expect(card).toHaveCount(0);
  const row = page.locator('.bk-upcoming-row').filter({ hasText: 'Rohan Mehta' });
  await expect(row).toHaveCount(1);
  await button(row, 'More options for Rohan Mehta').click();
  await button(row, 'View details').click();
  const upcoming = page.getByRole('dialog', { name: 'details', exact: true });
  await expect(upcoming).toBeVisible();
  await expect(button(upcoming, 'Decline')).toHaveCount(0);
  await expect(button(upcoming, 'Accept')).toHaveCount(0);
  await capture(page, info, 'accepted-upcoming-details');
});
test('upcoming menu and simulated join window; collect actual icon dimensions', async ({ page }, info) => {
  await calls(page);
  await button(page, 'More options for Kabir Singh').click();
  const menu = page.locator('.bk-more');
  await expect(button(menu, 'Cancel booking')).toBeVisible();
  await expect(button(menu, 'View details')).toBeVisible();
  await capture(page, info, 'C49-more-menu');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  const icons = await page.locator('.bk-nav-content svg').evaluateAll(nodes => nodes.map(node => {
    const rect = node.getBoundingClientRect(), path = node.querySelector('path'), bbox = path?.getBBox();
    return { label: node.parentElement.textContent, width: rect.width, height: rect.height, viewBox: node.getAttribute('viewBox'), pathBounds: bbox ? {width:bbox.width,height:bbox.height}:null };
  }));
  await info.attach('sidebar-icon-dimensions', { body: Buffer.from(JSON.stringify(icons, null, 2)), contentType: 'application/json' });
  await page.getByText('Booking link and demo controls', { exact: true }).click();
  await button(page, '10 min before').click();
  const next = page.locator('.bk-next');
  await expect(button(next, 'Join call')).toBeEnabled();
  await capture(page, info, 'C48-join-window');
  await button(next, 'Join call').click();
  const join = page.getByRole('dialog', { name: 'join', exact: true });
  await expect(join).toBeVisible();
  await button(join, 'Join demo call').click();
  await expect(page.getByRole('status')).toContainText('Demo call joined');
});
test('mobile pending drawer keeps both booking actions reachable', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await calls(page);
  const { dialog } = await pendingDetails(page, 'Priya Sharma');
  await capture(page, info, 'mobile-C23');
  await expect(button(dialog, 'Decline')).toBeVisible();
  await expect(button(dialog, 'Accept')).toBeVisible();
  await button(dialog, 'Decline').scrollIntoViewIfNeeded();
  await expect(button(dialog, 'Decline')).toBeInViewport();
  await button(dialog, 'Decline').click();
  await expect(page.getByRole('dialog', { name: 'decline', exact: true })).toBeVisible();
});

test('availability controls and date selection match the reviewed interaction', async ({ page }, info) => {
  await onboard(page);
  await button(page, 'Skip to Dashboard').click();
  await button(page, 'Set up bookings ↗').click();
  await expect(page.getByRole('heading', {name:'Availability',exact:true})).toHaveCSS('font-weight','700');
  await expect(page.getByRole('button',{name:'Add hours for Monday'}).locator('svg')).toHaveCSS('width','16px');
  await page.getByLabel('Timezone').selectOption('UTC');
  await expect(page.getByLabel('Timezone')).toHaveValue('UTC');
  await page.getByLabel('Break between calls').selectOption('30 min');
  await expect(page.getByLabel('Break between calls')).toHaveValue('30 min');
  await expect(page.locator('.bk-unavailable-card').first()).toContainText('15–18');
  await expect(page.getByRole('button',{name:'Remove unavailable days'}).locator('svg')).toBeVisible();
  await capture(page,info,'availability-review');
  await button(page,'Add unavailable days').click();
  const dialog=page.getByRole('dialog',{name:'unavailable',exact:true});
  await expect(dialog.locator('.bk-date-summary')).toContainText('3 days unavailable');
  await expect(dialog.locator('.bk-conflict-call strong').first()).toHaveCSS('font-weight','700');
  await expect(dialog.locator('.bk-conflict-call strong').nth(1)).toHaveText('Mamaearth');
  await dialog.getByRole('button',{name:'Next month'}).click();
  await expect(dialog.getByText('November 2026',{exact:true})).toBeVisible();
  await dialog.getByRole('button',{name:'Previous month'}).click();
  await expect(dialog.getByText('October 2026',{exact:true})).toBeVisible();
  await capture(page,info,'unavailable-days-review');
  await button(dialog,'Cancel').click();
  await expect(dialog).toHaveCount(0);
});
test('confirmed Meera booking offers cancellation, not pending-request actions', async ({ page },info) => {
  await calls(page);
  const row=page.locator('.bk-upcoming-row').filter({hasText:'Meera Iyer'});
  await button(row,'Details').click();
  const dialog=page.getByRole('dialog',{name:'details',exact:true});
  await expect(dialog.getByRole('heading',{name:'Meera Iyer'})).toBeVisible();
  await expect(button(dialog,'Decline')).toHaveCount(0);
  await expect(button(dialog,'Accept')).toHaveCount(0);
  await expect(button(dialog,'Cancel booking')).toBeInViewport();
  await capture(page,info,'meera-upcoming-details');
  await button(dialog,'Cancel booking').click();
  const confirm=page.getByRole('dialog',{name:'cancel',exact:true});
  await expect(confirm).toBeVisible();
  await button(confirm,'Cancel booking').click();
  await expect(row).toHaveCount(0);
  await expect(page.getByRole('status')).toContainText('cancelled');
});
