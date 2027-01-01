import { Component } from '@angular/core';
import { BackButton } from '../../shared/back-button/back-button';
import { Card, CardSpec } from '../../shared/card/card';
import { PageIntro } from '../../shared/page-intro/page-intro';

export interface KeyboardEntry {
  title: string;
  subtitle?: string;
  meta?: string;
  imageUrl?: string;
  imageAlt?: string;
  description?: string;
  specs?: CardSpec[];
  tags?: string[];
  routerLink?: string | any[];
  href?: string;
  linkLabel?: string;
}

@Component({
  selector: 'app-keyboards',
  imports: [BackButton, Card, PageIntro],
  templateUrl: './keyboards.html',
  styleUrl: './keyboards.css',
})
export class Keyboards {
  protected readonly keyboards: KeyboardEntry[] = [
    {
      title: 'HHKB Professional Hybrid Type-S',
      subtitle: '60% · Topre',
      meta: 'Daily Driver',
      imageUrl: '',
      description:
        'Compact, silenced, can be used via Bluetooth with up to four devices which makes it a great daily driver.',
      specs: [
        { label: 'Switches', value: 'Topre, silenced' },
        { label: 'Keycaps', value: 'Stock' },
        { label: 'Plate', value: 'Stock' },
      ],
      tags: ['HHKB', 'Electrocapacitive'],
    },
    {
      title: 'Realforce R1',
      subtitle: 'TKL · Topre',
      meta: 'Workhorse',
      imageUrl: '',
      description: 'Has everything it needs and nothing more. Amazing workhorse.',
      specs: [
        { label: 'Switches', value: 'Topre' },
        { label: 'Keycaps', value: 'Stock' },
        { label: 'Plate', value: 'Stock' },
      ],
      tags: ['TKL', 'Electrocapacitive'],
    },
    {
      title: 'Bauer Lite',
      subtitle: '65% · Gasket mount',
      meta: 'Budget',
      imageUrl: '',
      description: 'Compact, ',
      specs: [
        { label: 'Switches', value: 'Cherry Ergo Clear' },
        { label: 'Keycaps', value: 'GMK Oblivion' },
        { label: 'Plate', value: 'Polycarbonate' },
        { label: 'PCB', value: 'Hotswap' },
      ],
      tags: ['65%', 'Tactile', 'QMK'],
    },
    {
      title: 'TKD Cycle-8',
      subtitle: 'TKL · Gasket mount',
      meta: 'Aluminium',
      imageUrl: '',
      description: 'Great value, all aluminium body.',
      specs: [
        { label: 'Switches', value: 'Gateron Yellow' },
        { label: 'Keycaps', value: '' },
        { label: 'Plate', value: 'Polycarbonate' },
        { label: 'PCB', value: 'Hotswap' },
      ],
      tags: ['TKL', 'Linear', 'QMK'],
    },
  ];
}
