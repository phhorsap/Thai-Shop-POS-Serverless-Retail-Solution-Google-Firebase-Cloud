import { bootstrapApplication } from '@angular/platform-browser';
import { provideZonelessChangeDetection } from '@angular/core'; // ใช้ชื่อที่ถูกต้องตามที่ TS แนะนำ
import { App } from './app/app';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

const firebaseConfig = {
  apiKey: "",
  authDomain: "" ,
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  measurementId: ""
};

bootstrapApplication(App, { providers: [
    // 1. เปิดโหมด Zoneless เพื่อตัดปัญหา Zone.js
    provideZonelessChangeDetection(), 
    // 2. เดินสายไฟให้ Firebase App
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    // 3. เดินสายไฟให้ Firestore (ตัวเจ้าปัญหา NG0201)
    provideFirestore(() => getFirestore())
  ] })
  .catch((err) => console.error(err));
