import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-tasklist',
  templateUrl: './tasklist.component.html',
  styleUrl: './tasklist.component.scss'
})
export class TasklistComponent {
  tasks = [
  {
    title: 'Design Homepage Layout',
    description: 'Create wireframes and a mockup for the new homepage layout.'
  },
  {
    title: 'Update User Profile Feature',
    description: 'Enhance the user profile page with new fields and validation.'
  },
  {
    title: 'Fix Bugs in Task Management Module',
    description: 'Resolve the bugs reported in the task management module.'
  },
  {
    title: 'Develop Notification System',
    description: 'Implement a notification system for task updates.'
  },
  {
    title: 'Code Review for Authentication Module',
    description: 'Conduct a code review for the recently developed authentication module.',
  },
  ];
  newTitle = '';
  newDescription = '';
  newTitle1 = new FormControl('', Validators.required);
  newDescription1 = new FormControl('', Validators.required);


  onSubmit = () => {
    if (this.newTitle1.invalid || this.newDescription1.invalid) {
      this.newTitle1.markAsTouched();
      this.newDescription1.markAsTouched();
      return;
    }

    const newTask = {title: this.newTitle, description: this.newDescription};
    this.tasks.push(newTask);
    console.log(this.tasks);

    this.newTitle1.reset();
    this.newDescription1.reset();


  }


}
