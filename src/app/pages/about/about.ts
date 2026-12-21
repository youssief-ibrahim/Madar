import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ScrollReveal } from '../../core/directives/scroll-reveal';

@Component({
  selector: 'app-about',
  imports: [RouterLink, ScrollReveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  values = [
    {
      id: 1,
      icon: 'fa-solid fa-bullseye',
      title: 'رسالتنا',
      description: 'تقديم حلول طاقة شمسية تساعد عملاءنا على تقليل تكاليف الكهرباء والاستفادة من مصادر الطاقة النظيفة.'
    },
    {
      id: 2,
      icon: 'fa-regular fa-eye',
      title: 'رؤيتنا',
      description: 'أن نساهم في انتشار استخدام الطاقة المتجددة في مصر وتوفير حلول تناسب مختلف القطاعات.'
    },
    {
      id: 3,
      icon: 'fa-regular fa-heart',
      title: 'قيمنا',
      description: 'الجودة في التنفيذ، والشفافية مع العملاء، والالتزام بالمواعيد، والاهتمام بسلامة فريق العمل.'
    }
  ];

  quality = [
    {
      id: 1,
      icon: 'fa-solid fa-shield-halved',
      title: 'السلامة المهنية',
      description: 'الاهتمام بمعايير السلامة أثناء التركيب والتشغيل.'
    },
    {
      id: 2,
      icon: 'fa-solid fa-user-gear',
      title: 'فريق هندسي متخصص',
      description: 'تصميم وتنفيذ أنظمة الطاقة الشمسية.'
    },
    {
      id: 3,
      icon: 'fa-solid fa-bolt',
      title: 'كفاءة الطاقة',
      description: 'اختيار الأنظمة المناسبة لتحقيق أفضل استفادة من الطاقة.'
    },
    {
      id: 4,
      icon: 'fa-solid fa-solar-panel',
      title: 'جودة المعدات',
      description: 'الاهتمام بجودة الألواح والمعدات المستخدمة.'
    },
    {
      id: 5,
      icon: 'fa-solid fa-clipboard-check',
      title: 'متابعة الأداء',
      description: 'فحص الأنظمة ومتابعة كفاءة التشغيل.'
    },
    {
      id: 6,
      icon: 'fa-solid fa-headset',
      title: 'الدعم الفني',
      description: 'خدمات الصيانة والمتابعة بعد التركيب.'
    }
  ];

  steps = [
    {
      id: 1,
      icon: 'fa-solid fa-clipboard-list',
      title: 'معاينة الموقع',
      description: 'زيارة الموقع ودراسة المساحة المتاحة واحتياجات استهلاك الكهرباء.'
    },
    {
      id: 2,
      icon: 'fa-solid fa-pen-ruler',
      title: 'التصميم الهندسي',
      description: 'تحديد قدرة النظام وإعداد المخططات واختيار المعدات المناسبة.'
    },
    {
      id: 3,
      icon: 'fa-solid fa-solar-panel',
      title: 'التوريد والتركيب',
      description: 'توريد المعدات وتركيب الألواح الشمسية والتوصيلات الكهربائية.'
    },
    {
      id: 4,
      icon: 'fa-solid fa-bolt',
      title: 'الاختبار والتشغيل',
      description: 'فحص النظام والتأكد من سلامة التوصيلات وكفاءة التشغيل.'
    },
    {
      id: 5,
      icon: 'fa-solid fa-screwdriver-wrench',
      title: 'الصيانة والمتابعة',
      description: 'متابعة أداء النظام وتقديم خدمات الصيانة والدعم الفني.'
    }
  ];

}