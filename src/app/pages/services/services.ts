import { Component } from '@angular/core';

@Component({
  selector: 'app-services',
  imports: [],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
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
}
