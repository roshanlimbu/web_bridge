
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FlutterFcmBridgeService } from './bridge';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'web-bridge';

  constructor(private bridge: FlutterFcmBridgeService) {}

  requestToken() {
    this.bridge.requestFCMToken();
  }
}
