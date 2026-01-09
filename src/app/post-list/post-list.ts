import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-post-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './post-list.html',
  styleUrl: './post-list.css',
})
export class PostList implements OnInit {

  posts = [
    {
      id: 1,
      title: 'title 1',
      content: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Exercitationem quibusdam expedita sunt qui quam odit id praesentium dolores fugit doloribus 
      pariatur quod maxime corporis consectetur, tempore laborum vitae, modi necessitatibus!`
    },

      {
      id: 2,
      title: 'title 2',
      content: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Exercitationem quibusdam expedita sunt qui quam odit id praesentium dolores fugit doloribus 
      pariatur quod maxime corporis consectetur, tempore laborum vitae, modi necessitatibus!`
    },

      {
      id: 3,
      title: 'title 3',
      content: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Exercitationem quibusdam expedita sunt qui quam odit id praesentium dolores fugit doloribus 
      pariatur quod maxime corporis consectetur, tempore laborum vitae, modi necessitatibus!`
    },

      {
      id: 4,
      title: 'title 4',
      content: `Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Exercitationem quibusdam expedita sunt qui quam odit id praesentium dolores fugit doloribus 
      pariatur quod maxime corporis consectetur, tempore laborum vitae, modi necessitatibus!`
    }


  ];

  ngOnInit(): void {
    // lifecycle hook
  }
}

