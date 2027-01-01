import { Component } from '@angular/core';
import { BackButton } from '../../shared/back-button/back-button';
import { PageIntro } from '../../shared/page-intro/page-intro';
import { CareerEntry, CareerEntryData } from './career-entry/career-entry';

@Component({
  selector: 'app-about',
  imports: [BackButton, PageIntro, CareerEntry],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About{
  protected readonly careerEntries: CareerEntryData[] = [
    {
      role: 'Fullstack Developer',
      organization: 'Comarch · ERP Sector, Logistics Department',
      period: 'Jul 2025 - Jan 2027',
      description:
        'Worked in an agile Scrum environment on a complex ERP system - Comarch XL Web. Building and maintaining features across the stack. Embracing AI tools & workflows as well as adjusting the APIs for consumption by AI Agents.',
      tags: ['Angular', '.NET', 'Scrum'],
    },
    {
      role: 'Front-End Training Program',
      organization: 'EPAM · 8-week program',
      period: '2024 - 2025',
      description:
        "Focused on practical front-end projects in an agile international team while finishing my Master's degree (the app I built during my thesis is available on my GitHub).",
      tags: ['React', 'Agile'],
    },
    {
      organization: 'ABIS',
      period: 'Jul 2023 - Jul 2024',
      roles: [
        {
          role: 'Fullstack Developer Intern',
          period: 'Aug 2023 - Jul 2024',
          description:
            "Transitioned to a part-time internship after the apprenticeship, continuing fullstack development while completing my Bachelor's and starting my Master's degree.",
          tags: ['Angular', '.NET'],
        },
        {
          role: 'Apprentice Fullstack Developer',
          period: 'Jul 2023',
          description:
            "Started my professional career during my Bachelor's degree maintaining legacy production projects in .NET before moving on to modern web applications in Angular.",
          tags: ['Angular', '.NET'],
        },
      ],
    },
  ];
}
