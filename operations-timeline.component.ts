import { Component, Input } from '@angular/core';
import { OperationItem } from '../../../core/models';

@Component({
  selector: 'app-operations-timeline',
  templateUrl: './operations-timeline.component.html',
  styleUrls: ['./operations-timeline.component.scss']
})
export class OperationsTimelineComponent {
  @Input() items: OperationItem[] = [];
  icon(status: string) { return status === 'DONE' ? 'check_circle' : status === 'RISK' ? 'warning' : 'hourglass_top'; }
  iconClass(status: string) { return status === 'DONE' ? 'text-emerald-500' : status === 'RISK' ? 'text-amber-500' : 'text-IMPAKT-blue'; }
}
