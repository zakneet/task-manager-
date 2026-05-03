import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Validateur custom pour vérifier qu'une date est dans le futur
 */
export function futureDateValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null; // La validation 'required' s'en chargera
  }

  const selectedDate = new Date(control.value);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate <= today) {
    return { futureDate: true };
  }

  return null;
}
