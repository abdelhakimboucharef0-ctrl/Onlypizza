import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMenuItems,
  formatPrice,
  getRestaurantOpenStatus,
} from './restaurantHours';

test('reports Open Now during Monday-Saturday operating hours in Houston (CST/CDT)', () => {
  // Wednesday, Dec 16, 2026 at 12:30 PM CST (18:30 UTC)
  const wednesdayLunch = new Date('2026-12-16T18:30:00Z');
  const status = getRestaurantOpenStatus(wednesdayLunch);

  assert.equal(status.isOpen, true);
  assert.equal(status.statusLabel, 'Open Now');
  assert.equal(status.detailText, 'Closes at 9:00 PM');
  assert.equal(status.todayHours, '11:00 AM – 9:00 PM');
});

test('reports Closed before 11:00 AM opening on a weekday', () => {
  // Thursday, Dec 17, 2026 at 9:15 AM CST (15:15 UTC)
  const thursdayMorning = new Date('2026-12-17T15:15:00Z');
  const status = getRestaurantOpenStatus(thursdayMorning);

  assert.equal(status.isOpen, false);
  assert.equal(status.statusLabel, 'Closed');
  assert.equal(status.detailText, 'Opens today at 11:00 AM');
});

test('reports Closed on Saturday night pointing to Monday opening', () => {
  // Saturday, Dec 19, 2026 at 9:30 PM CST (Sunday 03:30 UTC)
  const saturdayLate = new Date('2026-12-20T03:30:00Z');
  const status = getRestaurantOpenStatus(saturdayLate);

  assert.equal(status.isOpen, false);
  assert.equal(status.statusLabel, 'Closed');
  assert.equal(status.detailText, 'Opens Mon at 11:00 AM');
});

test('reports Closed all day Sunday and points to tomorrow at 11:00 AM', () => {
  // Sunday, Dec 20, 2026 at 1:00 PM CST (19:00 UTC)
  const sundayAfternoon = new Date('2026-12-20T19:00:00Z');
  const status = getRestaurantOpenStatus(sundayAfternoon);

  assert.equal(status.isOpen, false);
  assert.equal(status.statusLabel, 'Closed');
  assert.equal(status.detailText, 'Opens tomorrow at 11:00 AM');
  assert.equal(status.todayHours, 'Closed');
});

test('filters menu items accurately by category and search query', () => {
  const starters = filterMenuItems('starters');
  assert.ok(starters.length >= 4);
  assert.ok(starters.every((item) => item.category === 'starters'));

  const calzoneMatch = filterMenuItems('mains', 'calzone');
  assert.equal(calzoneMatch.length, 1);
  assert.equal(calzoneMatch[0]?.id, 'four-cheese-calzone');

  const noMatch = filterMenuItems('drinks', 'pepperoni');
  assert.equal(noMatch.length, 0);
});

test('formats menu prices to two decimal places', () => {
  assert.equal(formatPrice(8.5), '$8.50');
  assert.equal(formatPrice(22.95), '$22.95');
});
