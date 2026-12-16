import { Component } from '@angular/core';
import { DetailLayout } from '../../../shared/detail-layout/detail-layout';
import { CardSpec } from '../../../shared/card/card';

@Component({
  selector: 'app-homelab',
  imports: [DetailLayout],
  templateUrl: './homelab.html',
})
export class Homelab {
  specs: CardSpec[] = [
    { label: 'Orchestration', value: 'Kubernetes' },
    { label: 'Containers', value: 'Docker' },
    { label: 'OS', value: 'Linux' },
  ];
}
