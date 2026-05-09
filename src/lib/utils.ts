import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Checks if two minutes have passed since the last collection
 * @param lastCollected Unix timestamp of the last collection in milliseconds
 * @returns boolean indicating if collection is available
 */
export function canCollect(lastCollected: number): boolean {
  const twoMinutesInMs = 2 * 60 * 1000;
  const now = Date.now();
  return now - lastCollected >= twoMinutesInMs;
}


export function formatQuantity(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
};

export function formatPrice (value: number): string {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1).replace(/\.0$/, '')}B`;
  } else if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  } else if (value >= 1_000) {
    return `${(value / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  }
  return value.toString();
};

/**
 * Get a friendly date label for a date
 * @param date Date or date string to format
 * @returns Formatted date string (e.g. "Today", "Tomorrow", or "Mon 26")
 */
export function getFriendlyDateLabel(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  
  // Reset times to compare dates only
  today.setHours(0, 0, 0, 0);
  tomorrow.setHours(0, 0, 0, 0);
  const compareDate = new Date(dateObj);
  compareDate.setHours(0, 0, 0, 0);
  
  if (compareDate.getTime() === today.getTime()) {
    return 'Today';
  } else if (compareDate.getTime() === tomorrow.getTime()) {
    return 'Tomorrow';
  } else {
    // Format as "Mon 26"
    return dateObj.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
  }
}

/**
 * Format date for display with proper timezone conversion
 * @param dateStr ISO date string or YYYY-MM-DD
 * @param timeStr Optional time string HH:MM:SS
 * @param timezone Optional timezone (defaults to UTC if not specified in full_date)
 * @returns Formatted time string (e.g. "3:00 PM")
 */
export function formatDate(dateStr: string, timeStr?: string, timezone?: string): string {
  try {
    // Handle different input formats
    let fullDate: Date;
    
    if (timeStr) {
      // If timezone is not specified, assume UTC
      const timeWithTZ = timezone ? `${timeStr}${timezone}` : `${timeStr}+00:00`;
      fullDate = new Date(`${dateStr}T${timeWithTZ}`);
    } else {
      fullDate = new Date(dateStr);
    }
    
    // Check if date is valid
    if (isNaN(fullDate.getTime())) {
      throw new Error('Invalid date');
    }
    
    // Format to local time
    return fullDate.toLocaleTimeString(undefined, { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true
    });
  } catch (e) {
    console.error('Error formatting date:', e);
    return 'Time TBD';
  }
}

/**
 * Format a match time with contextual information
 * @param datetime ISO string or Date object
 * @returns Formatted time string with day context if needed
 */
export function formatMatchTime(datetime: string | Date): string {
  try {
    const matchDateTime = typeof datetime === 'string' ? new Date(datetime) : datetime;
    
    // Get today's date for comparison (without time)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Clone matchDateTime to compare dates
    const matchDate = new Date(matchDateTime);
    matchDate.setHours(0, 0, 0, 0);
    
    // Format time differently based on whether it's today or another day
    if (matchDate.getTime() === today.getTime()) {
      // If today, just show time
      return matchDateTime.toLocaleTimeString(undefined, { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      });
    } else {
      // If not today, show day & time
      return matchDateTime.toLocaleString(undefined, {
        weekday: 'short',
        hour: 'numeric', 
        minute: '2-digit',
        hour12: true
      });
    }
  } catch (e) {
    console.error('Error formatting match time:', e);
    return 'Time TBD';
  }
}