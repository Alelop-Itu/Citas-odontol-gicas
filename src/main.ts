import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { ListaCitas} from './app/lista-citas/lista-citas';

const routes = [
  { path: '', component: AppComponent },
  { path: 'citas', component: ListaCitas }
];

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes)]
}).catch(err => console.error(err));