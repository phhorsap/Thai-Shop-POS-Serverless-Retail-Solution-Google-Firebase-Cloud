import { signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Component, inject } from '@angular/core';
import { addDoc, collection,collectionGroup } from '@firebase/firestore';
import { Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { collectionData } from '@angular/fire/firestore';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms'; // อย่าลืม import สำหรับใช้ [(ngModel)]
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,  FormsModule, CommonModule,ReactiveFormsModule], 
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('my-pos-app');
 private firestore: Firestore = inject(Firestore); // เรียกใช้ Firestore
 //formgroup und formcomtroll

 items : any[] = [];
 productForm = new FormGroup({
    name: new FormControl('', [Validators.required]), // ต้องกรอกชื่อ
    price: new FormControl(0, [Validators.required, Validators.min(1)]), // ต้อง > 0
    detail: new FormControl('')
  });


  productName: string = '';
  productPrice: number = 0;
  message: string = '';

  ngOnInit() {
    const productsCollection = collection(this.firestore, 'items');
    collectionData(productsCollection, { idField: 'id' }).subscribe((data) => {
      this.items = data;
      console.log('Fetched items Firebase:', this.items);
    });
  }
  addProduct() {
    const productsCollection = collection(this.firestore, 'items');
    addDoc(productsCollection, {
      name: this.productForm.value.name,
      price: this.productForm.value.price,
      detail: this.productForm.value.detail

    }).then(() => {
      this.message = 'Product added successfully!';
      this.productName = '';
      this.productPrice = 0;
    }).catch((error) => {
      this.message = 'Error adding product: ' + error;
    }
    );
    // หลังจากเพิ่มสินค้าแล้ว ให้รีเฟรชรายการสินค้าใหม่
    collectionData(productsCollection, { idField: 'id' }).subscribe((data) => {
      this.items = data;
      console.log('Fetched items Firebase:', this.items);
    });
    this.productForm.reset(); // รีเซ็ตฟอร์มหลังจากเพิ่มสินค้าแล้ว


}
deleteProduct(productId: string) {
    console.log('Deleting product with ID:', productId);
  
}
}
