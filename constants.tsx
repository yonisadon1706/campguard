
import { Unit, InspectionStatus, HistoryRecord } from './types';

export const UNITS: Unit[] = [
  { id: '1', name: 'פלגה א', description: 'נסרק לפני שעתיים', icon: 'military_tech', status: InspectionStatus.COMPLETED },
  { id: '2', name: 'פלגה ב', description: 'נסרק לפני 4 שעות', icon: 'military_tech', status: InspectionStatus.COMPLETED },
  { id: '3', name: 'פלס"ם', description: 'נסרק הבוקר', icon: 'groups', status: InspectionStatus.COMPLETED },
  { id: '4', name: 'פלגה ג', description: 'ממתין לסריקה', icon: 'military_tech', status: InspectionStatus.PENDING },
  { id: '5', name: 'הכשרה צעירה', description: 'נסרק אתמול', icon: 'verified_user', status: InspectionStatus.COMPLETED },
  { id: '6', name: 'ביה"ס', description: 'ממתין לסריקה', icon: 'school', status: InspectionStatus.PENDING },
  { id: '7', name: 'כללי', description: 'שטחים ציבוריים', icon: 'grid_view', status: InspectionStatus.PENDING },
  { id: '8', name: 'הכשרה ותיקה', description: 'נדרש טיפול חוזר', icon: 'construction', status: InspectionStatus.WARNING },
];

export const HISTORY_DATA: HistoryRecord[] = [
  { id: 'h1', unitName: 'פלס"ם', date: '12/10/23', score: 95, inspector: 'יוסי כהן', status: 'passed' },
  { id: 'h2', unitName: 'פלגה א\'', date: '10/10/23', score: 62, inspector: 'דנה לוי', status: 'needs_treatment' },
  { id: 'h3', unitName: 'סדנא', date: '08/10/23', score: 88, inspector: 'יוסי כהן', status: 'passed' },
  { id: 'h4', unitName: 'מטבח', date: '28/09/23', score: 100, inspector: 'אריאל רון', status: 'excellent' },
];
