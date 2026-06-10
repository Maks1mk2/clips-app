import { DatePipe, NgStyle, UpperCasePipe, PercentPipe, NgFor, NgIf } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';


@Component({
  selector: 'app-example',
  imports: [NgStyle, UpperCasePipe, DatePipe, PercentPipe, NgFor, NgIf],
  templateUrl: './example.component.html',
  styleUrls: []
})
export class ExampleComponent implements OnInit {
  // 1
  image = 'image1';

  // 2
  clickMe() {
    console.log('здаров');
  }

  // 3
  name = 'куку';

  // 4
  userName = 'Макс';

  // 5
  @Input() inputName = '';

  // 8
  ngOnInit() {
    console.log('куку');
  }

  // 10
  today = new Date();

  // 11
  percentValue = 0.5;

  // 12
  uppercaseName = 'alex';

  // 15
  isLoggedIn = true;

  // 16
  users = ['Alex', 'John', 'Kate'];

  trackByUser(index: number, user: string) {
    return user;
  }
}
