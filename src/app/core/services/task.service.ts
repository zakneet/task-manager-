import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, computed, signal } from 'rxjs';
import { Task, CreateTaskDTO, UpdateTaskDTO, TaskStatus } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasksSubject = new BehaviorSubject<Task[]>(this.getInitialTasks());
  public tasks$ = this.tasksSubject.asObservable();

  public pendingTasks$ = this.tasks$.pipe(
    // Will be computed when needed
  );

  private nextId = 6;

  constructor() {}

  /**
   * Récupère toutes les tâches
   */
  getTasks(): Observable<Task[]> {
    return this.tasks$;
  }

  /**
   * Récupère une tâche par ID
   */
  getTaskById(id: number): Task | undefined {
    return this.tasksSubject.value.find(task => task.id === id);
  }

  /**
   * Ajoute une nouvelle tâche
   */
  addTask(taskData: CreateTaskDTO): Task {
    const newTask: Task = {
      id: this.nextId++,
      ...taskData,
      completed: false,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const tasks = [...this.tasksSubject.value, newTask];
    this.tasksSubject.next(tasks);
    return newTask;
  }

  /**
   * Met à jour une tâche
   */
  updateTask(id: number, updates: UpdateTaskDTO): Task | undefined {
    const tasks = this.tasksSubject.value;
    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
      return undefined;
    }

    const updatedTask = { ...tasks[index], ...updates };
    tasks[index] = updatedTask;
    this.tasksSubject.next([...tasks]);
    return updatedTask;
  }

  /**
   * Supprime une tâche
   */
  deleteTask(id: number): boolean {
    const tasks = this.tasksSubject.value.filter(t => t.id !== id);
    if (tasks.length === this.tasksSubject.value.length) {
      return false; // Not found
    }
    this.tasksSubject.next(tasks);
    return true;
  }

  /**
   * Toggle l'état de complétude d'une tâche
   */
  toggleComplete(id: number): Task | undefined {
    const task = this.getTaskById(id);
    if (!task) return undefined;

    const newStatus: TaskStatus = task.completed ? 'pending' : 'completed';
    return this.updateTask(id, { 
      completed: !task.completed,
      status: newStatus
    });
  }

  /**
   * Récupère le nombre de tâches complétées
   */
  getCompletedCount(): number {
    return this.tasksSubject.value.filter(t => t.completed).length;
  }

  /**
   * Récupère le nombre total de tâches
   */
  getTotalCount(): number {
    return this.tasksSubject.value.length;
  }

  /**
   * Récupère les tâches filtrées par statut
   */
  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasksSubject.value.filter(t => t.status === status);
  }

  /**
   * Récupère les tâches filtrées par priorité
   */
  getTasksByPriority(priority: string): Task[] {
    return this.tasksSubject.value.filter(t => t.priority === priority);
  }

  /**
   * Données initiales pour la démo
   */
  private getInitialTasks(): Task[] {
    return [
      {
        id: 1,
        title: 'Configurer le projet Angular',
        description: 'Mettre en place la structure de base et les modules',
        priority: 'high',
        dueDate: '2026-04-25',
        completed: false,
        tags: ['setup', 'angular'],
        status: 'in-progress',
        createdAt: '2026-04-21'
      },
      {
        id: 2,
        title: 'Créer les composants',
        description: 'TaskCard, TaskList, TaskForm, TaskDetail',
        priority: 'high',
        dueDate: '2026-04-28',
        completed: false,
        tags: ['components'],
        status: 'pending',
        createdAt: '2026-04-21'
      },
      {
        id: 3,
        title: 'Mettre en place le routing',
        description: 'Dashboard, Tasks, TaskDetail, NotFound',
        priority: 'medium',
        dueDate: '2026-04-27',
        completed: false,
        tags: ['routing'],
        status: 'pending',
        createdAt: '2026-04-21'
      },
      {
        id: 4,
        title: 'Ajouter le formulaire réactif',
        description: 'TaskFormComponent avec validateurs custom',
        priority: 'medium',
        dueDate: '2026-04-26',
        completed: false,
        tags: ['forms', 'reactive'],
        status: 'pending',
        createdAt: '2026-04-21'
      },
      {
        id: 5,
        title: 'Intégrer HttpClient',
        description: 'TaskApiService avec interceptor d\'auth',
        priority: 'medium',
        dueDate: '2026-05-01',
        completed: false,
        tags: ['http', 'api'],
        status: 'pending',
        createdAt: '2026-04-21'
      }
    ];
  }
}
