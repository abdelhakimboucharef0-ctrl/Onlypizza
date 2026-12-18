import {
  MENU_ITEMS,
  RESTAURANT_INFO,
  WEEKLY_SCHEDULE,
  type DaySchedule,
  type MenuCategoryId,
  type MenuItem,
} from '../config/restaurantData';

export interface OpenStatusResult {
  isOpen: boolean;
  statusLabel: 'Open Now' | 'Closed';
  detailText: string;
  todayHours: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function formatMinutesTo12Hour(totalMinutes: number): string {
  const hours24 = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${mins.toString().padStart(2, '0')} ${period}`;
}

export function getZonedDayAndMinutes(
  date: Date,
  timeZone: string = RESTAURANT_INFO.timezone,
): { dayIndex: number; minutesOfDay: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourPart = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
  const minutePart = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  const normalizedHour = hourPart === 24 ? 0 : hourPart;
  return {
    dayIndex: WEEKDAY_MAP[weekdayPart] ?? 1,
    minutesOfDay: normalizedHour * 60 + minutePart,
  };
}

export function getRestaurantOpenStatus(
  now: Date = new Date(),
  schedule: DaySchedule[] = WEEKLY_SCHEDULE,
  timeZone: string = RESTAURANT_INFO.timezone,
): OpenStatusResult {
  const { dayIndex, minutesOfDay } = getZonedDayAndMinutes(now, timeZone);
  const todaySchedule = schedule.find((d) => d.dayIndex === dayIndex);

  if (!todaySchedule) {
    return {
      isOpen: false,
      statusLabel: 'Closed',
      detailText: 'Hours unavailable',
      todayHours: 'Closed',
    };
  }

  if (
    todaySchedule.isOpen &&
    minutesOfDay >= todaySchedule.openMinutes &&
    minutesOfDay < todaySchedule.closeMinutes
  ) {
    return {
      isOpen: true,
      statusLabel: 'Open Now',
      detailText: `Closes at ${formatMinutesTo12Hour(todaySchedule.closeMinutes)}`,
      todayHours: todaySchedule.displayHours,
    };
  }

  if (todaySchedule.isOpen && minutesOfDay < todaySchedule.openMinutes) {
    return {
      isOpen: false,
      statusLabel: 'Closed',
      detailText: `Opens today at ${formatMinutesTo12Hour(todaySchedule.openMinutes)}`,
      todayHours: todaySchedule.displayHours,
    };
  }

  // Find next open day
  for (let offset = 1; offset <= 7; offset += 1) {
    const nextDayIndex = (dayIndex + offset) % 7;
    const nextSchedule = schedule.find((d) => d.dayIndex === nextDayIndex);
    if (nextSchedule && nextSchedule.isOpen) {
      const dayLabel = offset === 1 ? 'tomorrow' : nextSchedule.shortName;
      return {
        isOpen: false,
        statusLabel: 'Closed',
        detailText: `Opens ${dayLabel} at ${formatMinutesTo12Hour(nextSchedule.openMinutes)}`,
        todayHours: todaySchedule.displayHours,
      };
    }
  }

  return {
    isOpen: false,
    statusLabel: 'Closed',
    detailText: 'Currently closed',
    todayHours: todaySchedule.displayHours,
  };
}

export function filterMenuItems(
  category: MenuCategoryId,
  searchQuery: string = '',
  items: MenuItem[] = MENU_ITEMS,
): MenuItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    if (normalizedQuery.length > 0) {
      // When searching, match across all categories or within active category?
      // Matching within active category keeps tabs predictable and accurate.
      const matchesCategory = item.category === category;
      const matchesText =
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery) ||
        (item.note?.toLowerCase().includes(normalizedQuery) ?? false);
      return matchesCategory && matchesText;
    }
    return item.category === category;
  });
}

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
