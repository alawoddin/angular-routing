import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import { PostList } from "./post-list/post-list";
import { Observable, observeOn } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PostList, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('angular-route');

  constructor () {}

  ngOnInit() {
    const obsTest$ = new Observable (observe => {
      console.log('printed from observe')
    }).subscribe();

    const obsTest = function() {
    console.log("printing the obs testing")
  }

  obsTest(); 
  }

  
}
