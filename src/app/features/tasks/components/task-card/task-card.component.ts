import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Task } from '../../models/task.model';
import { HighlightDirective } from '../../../shared/directives/highlight.directive';

@Component({
  selector: 'app-task-card',
  standalone: false,
  templateUrl: './task-card.component.html',
  styleUrls: ['./task-card.component.scss']
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() toggleComplete = new EventEmitter<number>();
  @Output() delete = new EventEmitter<number>();
  @Output() edit = new EventEmitter<number>();
  @Output() view = new EventEmitter<number>();

  onToggleComplete(): void {
    this.toggleComplete.emit(this.task.id);
  }

  onDelete(): void {
    if (confirm(`Supprimer la tâche: "${this.task.title}" ?`)) {
      this.delete.emit(this.task.id);
    }
  }

  onEdit(): void {
    this.edit.emit(this.task.id);
  }

  onView(): void {
    this.view.emit(this.task.id);
  }

  getPriorityClass(): string {
    return `priority-${this.task.priority}`;
  }

  getStatusClass(): string {
    return `status-${this.task.status || 'pending'}`;
  }
}
