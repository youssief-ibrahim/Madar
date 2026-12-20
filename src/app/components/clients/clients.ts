import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  viewChild,
  afterNextRender
} from '@angular/core';

import { SwiperContainer } from 'swiper/element';
import { SwiperOptions } from 'swiper/types';

@Component({
  selector: 'app-clients',
  imports: [],
  templateUrl: './clients.html',
  styleUrl: './clients.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Clients {

  clients = [
    { id: 1, name: 'أمبيف', nameEn: 'Ambev', image: 'assets/ambev.png' },
    { id: 2, name: 'كارلز', nameEn: 'Carles', image: 'assets/carles.png' },
    { id: 3, name: 'كولا', nameEn: 'Coca-Cola', image: 'assets/cokacola.png' },
    { id: 4, name: 'سيبير يوزه', nameEn: 'Cyper Yozah', image: 'assets/cyperYozah.png' },
    { id: 5, name: 'نيكسيس', nameEn: 'Nexus', image: 'assets/Nexus.png' },
    { id: 6, name: 'تيربونت', nameEn: 'Terpont', image: 'assets/terpont.png' },
    { id: 7, name: 'أوبير', nameEn: 'Uper', image: 'assets/uper.png' },
    { id: 8, name: 'ياناها', nameEn: 'Yamaha', image: 'assets/yamah.png' },
  ];


}