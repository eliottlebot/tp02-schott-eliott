import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PollutionFormComponent } from '../pollution-form/pollution-form.component';
import { PollutionRecapComponent } from '../pollution-recap/pollution-recap.component';

@Component({
  selector: 'app-declare-pollution',
  imports: [PollutionFormComponent, PollutionRecapComponent],
  templateUrl: './declare-pollution.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DeclarePollutionComponent {
  isFormSubmitted: boolean = false;
  submittedData: PollutionFormData = {} as PollutionFormData;

  onFormSubmit(formData: PollutionFormData) {
    this.isFormSubmitted = true;
    this.submittedData = formData;
  }
}
