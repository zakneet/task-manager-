import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-detail',
  standalone: false,
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.scss']
})
export class TaskDetailComponent implements OnInit {
  task: Task | undefined;
  taskId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.taskId = parseInt(id);
        this.loadTask();
      }
    });
  }

  loadTask(): void {
    if (!this.taskId) return;
    this.task = this.taskService.getTaskById(this.taskId);
  }

  onEdit(): void {
    if (this.taskId) {
      this.router.navigate(['/tasks', this.taskId, 'edit']);
    }
  }

  onDelete(): void {
    if (!this.taskId) return;

    if (confirm(`Supprimer la tâche: "${this.task?.title}" ?`)) {
      this.taskService.deleteTask(this.taskId);
      this.router.navigate(['/tasks']);
    }
  }

  onToggleComplete(): void {
    if (this.taskId) {
      this.task = this.taskService.toggleComplete(this.taskId) || this.task;
    }
  }

  onBack(): void {
    this.router.navigate(['/tasks']);
  }

  getPriorityClass(): string {
    return `priority-${this.task?.priority || 'low'}`;
  }

  getStatusClass(): string {
    return `status-${this.task?.status || 'pending'}`;
  }
}
