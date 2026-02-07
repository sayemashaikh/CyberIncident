export interface Incident {
  id?: number;
  title: string;
  description: string;
  incidentType: string;
  severity: string;
  status?: string;
  reportedDate?: Date;
}
