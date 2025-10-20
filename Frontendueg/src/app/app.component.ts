import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.css'],
  standalone: true,
  imports: [RouterModule],
})
export class AppComponent {
  title = 'Frontendueg';
}
