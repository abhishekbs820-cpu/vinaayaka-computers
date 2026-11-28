export const WHATSAPP_NUMBER = '919880117099';
export const WHATSAPP_DISPLAY = '+91 98801 17099';
export const PHONE_DISPLAY = '+91 98801 17099';
export const PHONE_TEL = '+919880117099';

export const SHOP_NAME = 'Vinaayaka Computers';
export const SHOP_ADDRESS = '38/4, Chikkathogur Main Rd, Opposite Apollo Pharmacy, Pragathi Nagar, Electronic City, Bengaluru 560100';

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SERVICES = [
  { id: 'cartridge-refill', label: 'Cartridge Refill' },
  { id: 'printer-jam-error', label: 'Printer Jam / Error' },
  { id: 'laptop-service', label: 'Laptop Service' },
  { id: 'student-stationery', label: 'Student Stationery' },
] as const;

export const HOURS = [
  { day: 'Monday – Friday', time: '8:00 AM – 8:30 PM' },
  { day: 'Saturday', time: '10:45 AM – 8:30 PM' },
  { day: 'Sunday', time: '10:45 AM – 8:00 PM' },
];

// Open hours: dayOfWeek (0=Sun .. 6=Sat), open minutes, close minutes
// Mon-Fri: 8:00-20:30, Sat: 10:45-20:30, Sun: 10:45-20:00
export const OPEN_HOURS: Record<number, [number, number]> = {
  1: [8 * 60, 20 * 60 + 30], // Mon
  2: [8 * 60, 20 * 60 + 30], // Tue
  3: [8 * 60, 20 * 60 + 30], // Wed
  4: [8 * 60, 20 * 60 + 30], // Thu
  5: [8 * 60, 20 * 60 + 30], // Fri
  6: [10 * 60 + 45, 20 * 60 + 30], // Sat
  0: [10 * 60 + 45, 20 * 60], // Sun
};

export function getOpenStatus(): { open: boolean; nextChange: string } {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const todayHours = OPEN_HOURS[day];

  if (!todayHours) {
    return { open: false, nextChange: 'Opens Monday at 8:00 AM' };
  }

  const [open, close] = todayHours;
  if (minutes >= open && minutes < close) {
    const closeH = Math.floor(close / 60);
    const closeM = close % 60;
    const closeStr = closeH > 12 ? `${closeH - 12}:${closeM.toString().padStart(2, '0')} PM` : `${closeH}:${closeM.toString().padStart(2, '0')} AM`;
    return { open: true, nextChange: `Closes at ${closeStr}` };
  }
  if (minutes < open) {
    const openH = Math.floor(open / 60);
    const openM = open % 60;
    const openStr = openH > 12 ? `${openH - 12}:${openM.toString().padStart(2, '0')} PM` : `${openH}:${openM.toString().padStart(2, '0')} AM`;
    return { open: false, nextChange: `Opens today at ${openStr}` };
  }
  // after close — find next open day
  const nextDay = (day + 1) % 7;
  const nextHours = OPEN_HOURS[nextDay];
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  if (nextHours) {
    const nH = Math.floor(nextHours[0] / 60);
    const nM = nextHours[0] % 60;
    const nStr = nH > 12 ? `${nH - 12}:${nM.toString().padStart(2, '0')} PM` : `${nH}:${nM.toString().padStart(2, '0')} AM`;
    return { open: false, nextChange: `Opens ${dayNames[nextDay]} at ${nStr}` };
  }
  return { open: false, nextChange: 'Opens Monday at 8:00 AM' };
}
