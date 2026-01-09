import { Routes } from '@angular/router';
import { RouterModule } from '@angular/router';
import { PostList } from './post-list/post-list';
import { Home } from './home/home';
import { SinglePost } from './single-post/single-post';

export const routes: Routes = [ 
    { path: '', component: Home },

    { path: 'posts', component: PostList },
    { path: 'post/:id', component: SinglePost },
];
