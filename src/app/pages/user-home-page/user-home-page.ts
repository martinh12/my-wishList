import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-user-home-page',
  imports: [],
  templateUrl: './user-home-page.html',
  styleUrl: './user-home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserHomePage {}
