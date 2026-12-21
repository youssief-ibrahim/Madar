import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ScrollReveal } from '../../core/directives/scroll-reveal';

@Component({
  selector: 'app-home',
  imports: [RouterLink,ScrollReveal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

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

  services = [
    {
      id: 1,
      icon: 'fa-solid fa-solar-panel',
      title: 'أنظمة الطاقة الشمسية',
      description: 'تصميم وتركيب أنظمة الطاقة الشمسية للمنازل والمنشآت التجارية بما يناسب احتياجات الاستهلاك.'
    },
    {
      id: 2,
      icon: 'fa-solid fa-industry',
      title: 'محطات الطاقة للمصانع',
      description: 'تنفيذ محطات طاقة شمسية للمصانع والمنشآت الصناعية للمساعدة في تقليل تكاليف التشغيل والكهرباء.'
    },
    {
      id: 3,
      icon: 'fa-solid fa-battery-full',
      title: 'أنظمة تخزين الطاقة',
      description: 'توفير حلول لتخزين الطاقة باستخدام البطاريات والاستفادة منها عند الحاجة.'
    },
    {
      id: 4,
      icon: 'fa-solid fa-droplet',
      title: 'أنظمة الري بالطاقة الشمسية',
      description: 'تشغيل مضخات المياه وأنظمة الري الزراعي باستخدام الطاقة الشمسية بدلًا من مصادر الطاقة التقليدية.'
    },
    {
      id: 5,
      icon: 'fa-solid fa-chart-line',
      title: 'الاستشارات الهندسية',
      description: 'دراسة استهلاك الكهرباء وتحديد قدرة النظام والمعدات المناسبة قبل البدء في تنفيذ المشروع.'
    },
    {
      id: 6,
      icon: 'fa-solid fa-screwdriver-wrench',
      title: 'الصيانة والدعم الفني',
      description: 'متابعة أداء الأنظمة وتنظيف الألواح الشمسية وفحص المعدات للحفاظ على كفاءة التشغيل.'
    }
  ];

  experince = [
    {
      id: 1,
      icon: 'fa-solid fa-award',
      title: '+20',
      description: 'سنوات من الخبرة',
    },
    {
      id: 2,
      icon: 'fa-solid fa-solar-panel',
      title: '+200',
      description: 'مشروع منجز',
    },
    {
      id: 3,
      icon: 'fa-solid fa-headset',
      title: '24/7',
      description: 'دعم فني',
    },
    {
      id: 4,
      icon: 'fa-solid fa-leaf',
      title: '100%',
      description: 'طاقة نظيفة',
    }
  ];

}