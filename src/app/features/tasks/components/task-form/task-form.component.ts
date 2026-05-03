import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, CreateTaskDTO } from '../../models/task.model';
import { futureDateValidator } from '../../validators/future-date.validator';

@Component({
  selector: 'app-task-form',
  standalone: false,
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.scss']
})
export class TaskFormComponent implements OnInit {
  form!: FormGroup;
  isEditMode = false;
  taskId: number | null = null;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initializeForm();
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id && id !== 'new') {
        this.isEditMode = true;
        this.taskId = parseInt(id);
        this.loadTask();
      }
    });
  }

  initializeForm(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(500)]],
      priority: ['medium', [Validators.required]],
      dueDate: ['', [Validators.required, futureDateValidator]],
      tags: this.fb.array([])
    });
  }

  loadTask(): void {
    if (!this.taskId) return;

    const task = this.taskService.getTaskById(this.taskId);
    if (task) {
      this.form.patchValue({
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: this.formatDateForInput(task.dueDate)
      });

      // Charger les tags
      const tagsArray = this.form.get('tags') as FormArray;
      if (task.tags && task.tags.length > 0) {
        task.tags.forEach(tag => {
          tagsArray.push(this.fb.control(tag));
        });
      }
    }
  }

  get tagsArray(): FormArray {
    return this.form.get('tags') as FormArray;
  }

  addTag(): void {
    this.tagsArray.push(this.fb.control(''));
  }

  removeTag(index: number): void {
    this.tagsArray.removeAt(index);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.errorMessage = 'Veuillez remplir correctement le formulaire.';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    const formValue = this.form.value;
    const tags = formValue.tags.filter((tag: string) => tag.trim().length > 0);

    const taskData: CreateTaskDTO = {
      title: formValue.title,
      description: formValue.description,
      priority: formValue.priority,
      dueDate: formValue.dueDate,
      tags: tags
    };

    try {
      if (this.isEditMode && this.taskId) {
        this.taskService.updateTask(this.taskId, taskData);
      } else {
        this.taskService.addTask(taskData);
      }

      this.router.navigate(['/tasks']);
    } catch (error) {
      this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
    } finally {
      this.isSubmitting = false;
    }
  }

  onCancel(): void {
    this.router.navigate(['/tasks']);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) return `${fieldName} est requis.`;
    if (field.errors['minlength']) return `${fieldName} doit contenir au moins ${field.errors['minlength'].requiredLength} caractères.`;
    if (field.errors['maxlength']) return `${fieldName} ne peut pas dépasser ${field.errors['maxlength'].requiredLength} caractères.`;
    if (field.errors['futureDate']) return 'La date doit être dans le futur.';

    return '';
  }

  private formatDateForInput(date: string | Date): string {
    const d = new Date(date);
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${month}-${day}`;
  }
}
