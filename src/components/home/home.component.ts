import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  products = [
    {
      image: 'assets/products/Tshirts/1.jpg',
      url: 'https://amzn.to/4mZV8Jn',
    },
    {
      image: 'assets/products/Tshirts/2.jpg',
      url: 'https://amzn.to/3I7rmDz',
    },
    {
      image: 'assets/products/Tshirts/3.jpg',
      url: 'https://amzn.to/4puvw9t',
    },
    {
      image: 'assets/products/Tshirts/4.jpg',
      url: 'https://amzn.to/3IpoOAJ',
    },
    {
      image: 'assets/products/Tshirts/5.jpg',
      url: 'https://amzn.to/46eXv44',
    },
    {
      image: 'assets/products/Tshirts/6.jpg',
      url: 'https://amzn.to/4n0LNRA',
    },
    {
      image: 'assets/products/Tshirts/7.jpg',
      url: 'https://amzn.to/42q4yFT',
    },
    {
      image: 'assets/products/Tshirts/8.jpg',
      url: 'https://amzn.to/4pj8lyN',
    },
    {
      image: 'assets/products/Tshirts/9.jpg',
      url: 'https://amzn.to/46m9hcX',
    },
    {
      image: 'assets/products/Tshirts/10.jpg',
      url: 'https://amzn.to/46fCYMF',
    },
    {
      image: 'assets/products/Tshirts/11.jpg',
      url: 'https://amzn.to/4mghV2z',
    },
    {
      image: 'assets/products/Tshirts/12.jpg',
      url: 'https://amzn.to/3IjXKCP',
    },
    {
      image: 'assets/products/Tshirts/13.jpg',
      url: 'https://amzn.to/47JVrna',
    },
    {
      image: 'assets/products/Tshirts/14.jpg',
      url: 'https://amzn.to/46bfiZK',
    },
    {
      image: 'assets/products/Tshirts/15.jpg',
      url: 'https://amzn.to/41RdG6e',
    },
    {
      image: 'assets/products/Tshirts/16.jpg',
      url: 'https://amzn.to/3Inxl7c',
    },
    {
      image: 'assets/products/Tshirts/17.jpg',
      url: 'https://amzn.to/3VcGT85',
    },
    {
      image: 'assets/products/Tshirts/18.jpg',
      url: 'https://amzn.to/4m9dTJb',
    },
    {
      image: 'assets/products/Tshirts/19.jpg',
      url: 'https://amzn.to/41NrVZW',
    },
    {
      image: 'assets/products/Tshirts/20.jpg',
      url: 'https://amzn.to/46zsLfo',
    },
    {
      image: 'assets/products/Tshirts/21.jpg',
      url: 'https://amzn.to/4nyHsoJ',
    },
    {
      image: 'assets/products/Tshirts/22.jpg',
      url: 'https://amzn.to/4628Up2',
    },
    {
      image: 'assets/products/Tshirts/23.jpg',
      url: 'https://amzn.to/46i14qa',
    },
    {
      image: 'assets/products/Tshirts/24.jpg',
      url: 'https://amzn.to/46qSJAD',
    },
    {
      image: 'assets/products/Tshirts/25.jpg',
      url: 'https://amzn.to/46r5Ce0',
    },
    {
      image: 'assets/products/Tshirts/26.jpg',
      url: 'https://amzn.to/4n1xwnH',
    },
    {
      image: 'assets/products/Tshirts/27.jpg',
      url: 'https://amzn.to/3K573XS',
    },
    {
      image: 'assets/products/Tshirts/28.jpg',
      url: 'https://amzn.to/41WuPeV',
    },
    {
      image: 'assets/products/Tshirts/29.jpg',
      url: 'https://amzn.to/4mneebx',
    },
    {
      image: 'assets/products/Tshirts/30.jpg',
      url: 'https://amzn.to/4ml7wTg',
    },
    {
      image: 'assets/products/Tshirts/31.jpg',
      url: 'https://amzn.to/46cOhFi',
    },
    {
      image: 'assets/products/Tshirts/32.jpg',
      url: 'https://amzn.to/3K1Vl0g',
    },
    {
      image: 'assets/products/Tshirts/33.jpg',
      url: 'https://amzn.to/4npv3TS',
    },
    {
      image: 'assets/products/Tshirts/34.jpg',
      url: 'https://amzn.to/47F2ehR',
    },
    {
      image: 'assets/products/Tshirts/35.jpg',
      url: 'https://amzn.to/468edTS',
    },
    {
      image: 'assets/products/Tshirts/36.jpg',
      url: 'https://amzn.to/3K4GJNA',
    },
    {
      image: 'assets/products/Tshirts/37.jpg',
      url: 'https://amzn.to/4n7CNdJ',
    },
    {
      image: 'assets/products/Tshirts/38.jpg',
      url: 'https://amzn.to/4poNda9',
    },
    {
      image: 'assets/products/Tshirts/39.jpg',
      url: 'https://amzn.to/3K2JA9Q',
    },
    {
      image: 'assets/products/Tshirts/40.jpg',
      url: 'https://amzn.to/3K0T99n',
    },
    {
      image: 'assets/products/Tshirts/41.jpg',
      url: 'https://amzn.to/3K0T99n',
    },
    {
      image: 'assets/products/Tshirts/42.jpg',
      url: 'https://amzn.to/47DQe02',
    },
    {
      image: 'assets/products/Tshirts/43.jpg',
      url: 'https://amzn.to/4ntdDpt',
    },
    {
      image: 'assets/products/Tshirts/44.jpg',
      url: 'https://amzn.to/4mlsGRp',
    },
    {
      image: 'assets/products/Tshirts/45.jpg',
      url: 'https://amzn.to/42xUBGp',
    },
    {
      image: 'assets/products/Tshirts/46.jpg',
      url: 'https://amzn.to/4grqEO3',
    },
    {
      image: 'assets/products/Tshirts/47.jpg',
      url: 'https://amzn.to/47KSMcK',
    },
    {
      image: 'assets/products/Tshirts/48.jpg',
      url: 'https://amzn.to/41P5nYM',
    },
  ];
}
