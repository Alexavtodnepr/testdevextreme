import { Component } from '@angular/core';
import { DxButtonModule } from 'devextreme-angular/ui/button';
import { DxDataGridModule } from 'devextreme-angular/ui/data-grid';
import { DxTextBoxModule } from 'devextreme-angular/ui/text-box';

type Task = {
  id: number;
  title: string;
  status: 'New' | 'In Progress' | 'Done';
};

@Component({
  selector: 'app-root',
  imports: [DxButtonModule, DxDataGridModule, DxTextBoxModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  appTitle = 'Angular + DevExtreme';
  newTaskTitle = '';
  tasks: Task[] = [
    { id: 1, title: 'Prepare Vercel deployment', status: 'In Progress' },
    { id: 2, title: 'Check DevExtreme styles', status: 'Done' },
    { id: 3, title: 'Add environment variables later', status: 'New' },
  ];

  addTask() {
    const title = this.newTaskTitle.trim();

    if (!title) {
      return;
    }

    this.tasks = [
      {
        id: this.tasks.length + 1,
        title,
        status: 'New',
      },
      ...this.tasks,
    ];
    this.newTaskTitle = '';
  }
}
