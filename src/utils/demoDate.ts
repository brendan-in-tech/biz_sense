import { addMonths, format, setDate, startOfMonth } from 'date-fns';

/**
 * The sample data was written around March 2025. Move it so March lands in the
 * current month (April in the next one), keeping the day of the month, so the
 * demo never goes empty. The year in the input is ignored.
 */
export function demoDate(sample: string): string {
  const [, month, day] = sample.split('-').map(Number);
  return format(setDate(addMonths(startOfMonth(new Date()), month - 3), day), 'yyyy-MM-dd');
}
