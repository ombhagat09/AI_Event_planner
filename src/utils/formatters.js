export function formatDate(dateStr, includeWeekday = false) {
  if (!dateStr) return '—'
  
  try {
    let d;
    if (dateStr.includes('T')) {
      d = new Date(dateStr);
    } else {
      // Check if the year is more than 4 digits (e.g. 20265)
      // HTML5 date inputs can allow up to 6 digits, which breaks standard layouts.
      const parts = dateStr.split('-');
      if (parts.length > 0 && parts[0].length > 4) {
        // Clamp year to 4 digits
        parts[0] = parts[0].substring(0, 4);
        dateStr = parts.join('-');
      }
      d = new Date(dateStr + 'T00:00:00')
    }

    if (isNaN(d.getTime())) return 'Invalid Date'

    const options = {
      month: includeWeekday ? 'long' : 'short', 
      day: 'numeric', 
      year: 'numeric',
    }
    if (includeWeekday) options.weekday = 'long';

    return d.toLocaleDateString('en-US', options)
  } catch (e) {
    return 'Invalid Date'
  }
}
