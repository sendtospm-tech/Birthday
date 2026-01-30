
export type Status = 'scheduled' | 'sent' | 'failed';

export interface BirthdayContact {
  id: string;
  name: string;
  email: string;
  birthday: string; // ISO date string
  scheduledDate: string; // Date to send
  scheduledTime: string; // Time to send (HH:mm)
  message: string;
  status: Status;
  interests?: string;
  tone?: string;
}

export interface GeminiResponse {
  message: string;
}
