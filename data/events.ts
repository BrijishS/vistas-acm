export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  venue: string;
  type: "upcoming" | "past";
  poster?: string;
  registrationLink?: string;
  tags: string[];
}

// No events have been published yet by the VISTAS ACM chapter.
// Add events here as they are confirmed by the chapter team.
export const events: Event[] = [];
