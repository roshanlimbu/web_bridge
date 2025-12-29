    import { Injectable } from '@angular/core';
    import { HttpClient } from '@angular/common/http';
    import { Observable } from 'rxjs';

    @Injectable({ providedIn: 'root' })
    export class FlutterFcmBridgeService {
      constructor(private http: HttpClient) {}

      isFlutterApp(): boolean {
        return typeof (window as any).FlutterFCM !== 'undefined';
      }

      async requestFCMToken(): Promise<string | null> {
        if (!this.isFlutterApp()) {
          console.log('Not running inside Flutter WebView.');
          return null;
        }
        try {
          const token = await (window as any).FlutterFCM.getToken();
          console.log('FCM Token received from Flutter:', token);
          this.sendTokenToServer(token);
          return token;
        } catch (err) {
          console.error('Error getting FCM token:', err);
          return null;
        }
      }

      sendTokenToServer(token: string): void {
        alert('Token to send: ' + token);
      }
    }
