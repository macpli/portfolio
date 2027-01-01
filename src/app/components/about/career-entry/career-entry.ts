import { Component, input } from '@angular/core';

export interface CareerRole {
  role: string;
  period: string;
  description: string;
  tags?: string[];
}

export interface CareerEntryData {
  role?: string;
  organization?: string;
  period: string;
  description?: string;
  tags?: string[];
  roles?: CareerRole[];
}

@Component({
  selector: 'li[app-career-entry]',
  imports: [],
  templateUrl: './career-entry.html',
  host: {
    class: 'relative flex flex-col gap-2',
  },
})
export class CareerEntry {
  entry = input.required<CareerEntryData>();
}
