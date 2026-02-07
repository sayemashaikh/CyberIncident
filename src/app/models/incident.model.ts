export interface Incident {
  id?: number;
  title: string;
  description: string;
  incidentType: string;
  reportedBy: string;
  reportedDate?: string;
}
