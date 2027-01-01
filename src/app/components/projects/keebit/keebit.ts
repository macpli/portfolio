import { Component } from '@angular/core';
import { DetailLayout } from '../../../shared/detail-layout/detail-layout';
import { CardSpec } from '../../../shared/card/card';

@Component({
  selector: 'app-keebit',
  imports: [DetailLayout],
  templateUrl: './keebit.html',
})
export class Keebit {
  specs: CardSpec[] = [
    {label: 'Stack', value: 'NextJS'}
  ]
}
