import { Routes } from '@angular/router';
import { RouterModule } from '@angular/router';
import { PostList } from './post-list/post-list';
import { Home } from './home/home';

export const routes: Routes = [ 
    { path: '', component: Home },

    { path: 'posts', component: PostList },
];
