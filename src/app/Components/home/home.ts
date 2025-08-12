import { Component, OnInit } from '@angular/core';
import { Myservice } from '../../Service/myservice';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  searchTerm: string = '';
  priceSortOrder: string = '';

  filteredProducts() {
    let filtered = this.products;

    // if (!this.searchTerm) return this.products;
if(this.searchTerm){

  const term = this.searchTerm.toLowerCase();

  
  filtered =  filtered.filter((product: any) =>
    
    product.title.toLowerCase().includes(term) 
  
);
}
if (this.priceSortOrder === 'asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (this.priceSortOrder === 'desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return filtered;
  }

  constructor(private setservice: Myservice) {}
  products: any[] = [];
  // paginatedProducts: any[] = [];
  // currentPage: number = 1;
  // itemsPerPage: number = 6;

  ngOnInit(): void {
    this.setservice.getHomeData().subscribe((data) => {
      this.products = data;
      // this.updatePagination();
    });
  }

  // updatePagination(): void {
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   const endIndex = startIndex + this.itemsPerPage;
  //   this.paginatedProducts = this.products.slice(startIndex, endIndex);
  // }

  // nextPage(): void {
  //   if (this.currentPage * this.itemsPerPage < this.products.length) {
  //     this.currentPage++;
  //     this.updatePagination();
  //   }
  // }

  // prevPage(): void {
  //   if (this.currentPage > 1) {
  //     this.currentPage--;
  //     this.updatePagination();
  //   }
  // }

  //  title = 'Welcome to Al Shams Honda Center';
  //   description = 'We provide all types of motorbike spare parts and services. Get original parts at affordable prices.';
  //   services = ['Bike Repair', 'Spare Parts', 'Engine Oil', 'Accessories'];
}
