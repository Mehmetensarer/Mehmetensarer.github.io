/**
 * Portfolyo veri dosyası (TR / EN metinler, sosyal bağlantılar, projeler).
 *
 * Nasıl güncellenir?
 * 1. Sosyal bağlantılar için `social` nesnesindeki TODO alanlarını doldurun.
 *    Boş bırakılan (`""`) alanlar arayüzde otomatik olarak gizlenir; sahte link üretilmez.
 * 2. Yeni proje eklemek için `projects` dizisine mevcut nesnelerden birini kopyalayıp
 *    `id`, `status` ("active" veya "completed"), `repoUrl`, `context`, `date`,
 *    `summary`, `problemApproach`, `highlights`, `cardTags` ve `tags` alanlarını güncelleyin.
 * 3. `index.html` dosyasına `file://` üzerinden de açılabilsin diye ES module yerine
 *    `window.PORTFOLIO_DATA` kullanılmıştır.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Mehmet Ensar Er",
    year: 2026
  },

  social: {
    github: "https://github.com/Mehmetensarer",
    linkedin: "https://www.linkedin.com/in/mehmet-ensar-er-9480b0381/",
    instagram: "https://www.instagram.com/mehmetensarer/",
    email: "xmehmetensarer@gmail.com"
  },

  i18n: {
    tr: {
      meta: {
        title: "Mehmet Ensar Er — Robotik ve Yapay Zekâ",
        description:
          "Kocaeli Üniversitesi Robotik ve Yapay Zekâ öğrencisi Mehmet Ensar Er'in gömülü sistemler, bilgisayarlı görü ve yazılım projeleri."
      },
      nav: {
        projects: "Projeler",
        about: "Hakkımda",
        contact: "İletişim",
        skipToContent: "İçeriğe geç",
        primaryLabel: "Ana gezinme",
        themeToLight: "Açık temaya geç",
        themeToDark: "Koyu temaya geç",
        langSwitchLabel: "Dil seçimi"
      },
      hero: {
        eyebrow: "KOCAELİ ÜNİVERSİTESİ · ROBOTİK VE YAPAY ZEKÂ",
        socialLabel: "Sosyal bağlantılar",
        summary:
          "Gömülü sistemler, bilgisayarlı görü ve yazılım geliştirme odağında çalışan bir Robotik ve Yapay Zekâ öğrencisiyim. Donanım kısıtlarını, düşük gecikmeli iletişimi ve kontrol mantığını bir arada ele alan projeler geliştiriyorum."
      },
      projectsSection: {
        heading: "Projeler",
        filterGroupLabel: "Proje durumu filtresi",
        filters: {
          all: "Tümü",
          active: "Aktif",
          completed: "Geçmiş"
        },
        statusLabels: {
          active: "Aktif",
          completed: "Tamamlandı"
        },
        readDetails: "Detayları oku",
        emptyState: {
          active: "Şu anda bu listede aktif olarak işaretlenmiş bir proje bulunmuyor. Yeni çalışmalar eklendikçe burada yer alacak.",
          completed: "Bu filtrede listelenecek proje bulunmuyor.",
          all: "Henüz eklenmiş bir proje bulunmuyor."
        },
        drawer: {
          close: "Kapat",
          problemApproach: "Problem ve Yaklaşım",
          highlights: "Öne Çıkan Teknik Detaylar",
          technologies: "Kullanılan Teknolojiler ve Donanımlar",
          repoLink: "GitHub Deposu"
        }
      },
      aboutSection: {
        heading: "Hakkımda ve Teknik Odak",
        bio: "Yazılım geliştirme temelimin üzerine Kocaeli Üniversitesi'nde aldığım Robotik ve Yapay Zekâ eğitimini inşa ediyorum. Çalışmalarımda ekran tarafındaki algoritma ve servisleri, mikrodenetleyici ve aktüatör seviyesindeki gerçek fiziksel kısıtlarla birleştirmeye odaklanıyorum.",
        groups: [
          {
            title: "Gömülü Sistemler & Donanım",
            items: [
              "ESP32-S3",
              "ESP32-CAM (OV2640 / OV3660)",
              "Raspberry Pi 4",
              "C++ (Arduino)",
              "LEDC PWM",
              "USB Serial (UART)",
              "SG90 Mikro Servo"
            ]
          },
          {
            title: "Bilgisayarlı Görü & Algoritmalar",
            items: [
              "Python",
              "OpenCV",
              "NumPy",
              "Win32 GDI (BitBlt)",
              "Dijkstra",
              "Held-Karp DP (TSP)",
              "BFS",
              "Flood-Fill"
            ]
          },
          {
            title: "Yazılım, Ağ & Araçlar",
            items: [
              "aiohttp",
              "Tailscale",
              "systemd",
              "mDNS",
              "PySerial",
              "Pygame",
              "pytest",
              "HTML / CSS / JavaScript"
            ]
          }
        ]
      },
      contactSection: {
        heading: "İletişim",
        lead: "Projeler, teknik konular veya iş birliği için aşağıdaki bağlantılar üzerinden ulaşabilirsiniz.",
        labels: {
          github: "GitHub",
          linkedin: "LinkedIn",
          instagram: "Instagram",
          email: "E-posta"
        },
        copy: "Kopyala",
        copied: "Kopyalandı",
        copyEmailAria: "E-posta adresini panoya kopyala",
        pendingNote: "Diğer iletişim kanalları (LinkedIn, Instagram, E-posta) js/data.js dosyasına eklendiğinde burada görüntülenecektir.",
        footer: "© 2026 Mehmet Ensar Er"
      }
    },

    en: {
      meta: {
        title: "Mehmet Ensar Er — Robotics & Artificial Intelligence",
        description:
          "Embedded systems, computer vision, and software projects by Mehmet Ensar Er, Robotics and Artificial Intelligence student at Kocaeli University."
      },
      nav: {
        projects: "Projects",
        about: "About",
        contact: "Contact",
        skipToContent: "Skip to content",
        primaryLabel: "Primary navigation",
        themeToLight: "Switch to light theme",
        themeToDark: "Switch to dark theme",
        langSwitchLabel: "Language selection"
      },
      hero: {
        eyebrow: "KOCAELI UNIVERSITY · ROBOTICS & ARTIFICIAL INTELLIGENCE",
        socialLabel: "Social links",
        summary:
          "I am a Robotics and Artificial Intelligence student focused on embedded systems, computer vision, and software development. I build projects that bring together hardware constraints, low-latency communication, and control logic."
      },
      projectsSection: {
        heading: "Projects",
        filterGroupLabel: "Project status filter",
        filters: {
          all: "All",
          active: "Active",
          completed: "Past"
        },
        statusLabels: {
          active: "Active",
          completed: "Completed"
        },
        readDetails: "Read details",
        emptyState: {
          active: "There are currently no projects marked as active in this list. New work will appear here as it is added.",
          completed: "No projects match this filter.",
          all: "No projects have been added yet."
        },
        drawer: {
          close: "Close",
          problemApproach: "Problem & Approach",
          highlights: "Key Technical Highlights",
          technologies: "Technologies & Hardware",
          repoLink: "GitHub Repository"
        }
      },
      aboutSection: {
        heading: "About & Technical Focus",
        bio: "Building on a high-school software development foundation, I am pursuing Robotics and Artificial Intelligence at Kocaeli University. My work focuses on connecting software algorithms and services with the real physical constraints of microcontrollers, sensors, and actuators.",
        groups: [
          {
            title: "Embedded Systems & Hardware",
            items: [
              "ESP32-S3",
              "ESP32-CAM (OV2640 / OV3660)",
              "Raspberry Pi 4",
              "C++ (Arduino)",
              "LEDC PWM",
              "USB Serial (UART)",
              "SG90 Micro Servo"
            ]
          },
          {
            title: "Computer Vision & Algorithms",
            items: [
              "Python",
              "OpenCV",
              "NumPy",
              "Win32 GDI (BitBlt)",
              "Dijkstra",
              "Held-Karp DP (TSP)",
              "BFS",
              "Flood-Fill"
            ]
          },
          {
            title: "Software, Networking & Tools",
            items: [
              "aiohttp",
              "Tailscale",
              "systemd",
              "mDNS",
              "PySerial",
              "Pygame",
              "pytest",
              "HTML / CSS / JavaScript"
            ]
          }
        ]
      },
      contactSection: {
        heading: "Contact",
        lead: "You can reach out through the links below regarding projects, technical questions, or collaboration.",
        labels: {
          github: "GitHub",
          linkedin: "LinkedIn",
          instagram: "Instagram",
          email: "Email"
        },
        copy: "Copy",
        copied: "Copied",
        copyEmailAria: "Copy email address to clipboard",
        pendingNote: "Additional contact channels (LinkedIn, Instagram, Email) will appear here once added to js/data.js.",
        footer: "© 2026 Mehmet Ensar Er"
      }
    }
  },

  projects: [
    {
      id: "otonom-yilan-robotu",
      status: "completed",
      repoUrl: "https://github.com/Mehmetensarer/Otonom_Yilan_Robotu",
      title: {
        tr: "Kapalı Döngü Otonom Yılan Robotu",
        en: "Closed-Loop Autonomous Snake Robot"
      },
      context: {
        tr: "Kocaeli Üniversitesi (FOİMYO — Robotik ve Yapay Zeka 2. Sınıf)",
        en: "Kocaeli University (FOİMYO — Robotics & AI, 2nd Year)"
      },
      date: {
        tr: "Aralık 2026",
        en: "December 2026"
      },
      summary: {
        tr: "Bilgisayar monitöründe çalışan bir Yılan oyununu yazılım/sanal tuş müdahalesi olmadan; harici kamera, görüntü işleme ve klavye yön tuşlarına fiziksel olarak basan dört mikro servo motor ile otonom yöneten kapalı döngü robotik kontrol sistemidir.",
        en: "A closed-loop robotic control system that autonomously plays a Snake game running on a PC monitor without software hooks or virtual keypresses, using an external camera, computer vision, and four micro servos physically pressing the keyboard arrow keys."
      },
      problemApproach: {
        tr: "Standart oyun botları doğrudan belleğe veya işletim sistemi girdilerine eriştiği için kamera parlaması, akış gecikmesi ve mekanik tepki süresi gibi fiziksel kısıtları barındırmaz. Bu projede monitöre dışarıdan bakan bir ESP32-CAM (OV3660) akışı Python/OpenCV tarafında işlenip rota kararı üretilir; karar USB seri port (115200 baud) üzerinden tek bayt (U, D, L, R) olarak ESP32-S3 kartına iletilir ve ilgili SG90 servo klavyedeki yön tuşuna fiziksel olarak basarak kapalı döngüyü tamamlar.",
        en: "Standard game bots read game state from memory or inject virtual inputs, bypassing real-world constraints such as screen glare, stream latency, and actuator response time. In this system, an external ESP32-CAM (OV3660) watches the monitor, a Python/OpenCV pipeline computes the next safe move, and single-byte direction commands (U, D, L, R) are sent over USB serial (115200 baud) to an ESP32-S3 that drives four SG90 servos positioned over the keyboard arrow keys."
      },
      highlights: {
        tr: [
          {
            title: "Düşük Gecikmeli Görüntü Yakalama ve Yansıma Filtresi",
            detail:
              "cv2.VideoCapture tampon gecikmesini aşmak için CameraWebServer (SVGA) akışı Windows GDI BitBlt (Win32ScreenGrabber, 60+ FPS) ile yakalanır; otomatik beyaz çerçeve ROI kırpma ve çift katmanlı HSV + BGR kanal baskınlığı filtresiyle ekran parlamaları elenir."
          },
          {
            title: "Mantıksal Gövde Takibi ve Rota Planlama",
            detail:
              "Yılan gövdesi kameradan okunmak yerine kafa adımları ve 1.60 s TTL yem hafızasıyla bellekte takip edilir (LogicalSnakeTracker). Dönüş maliyetli Dijkstra (10/11), çoklu yemler için Held-Karp Bitmask DP (TSP), BFS tabanlı kuyruk erişim kontrolü ve Flood-Fill ile duvar/köşe/tuzak kaçışı uygulanır."
          },
          {
            title: "Donanım PWM ve Zamanlama Senkronizasyonu",
            detail:
              "ESP32-S3 üzerinde kütüphanesiz 50 Hz 12-bit LEDC PWM ile aynı anda yalnızca 1 servo sürülür (95 ms basış, 220 ms zorunlu kalkış, 540 ms sonunda PWM kesme). Toplam 315 ms bas-kalk süresi ve tek yuvalı bekleyen komut tamponu (pendingIdx), 1.5 FPS (666 ms) oyun adımı ve 30 Hz klavye olay döngüsüyle senkronize çalışır."
          },
          {
            title: "Güç İzolasyonu ve Saha Kalibrasyonu",
            detail:
              "4× SG90 servolar harici 4×AA (6V) pil hattı ve ortak GND ile beslenir; ESP32-S3 Core 3.x sahte brownout (E BOD) reset sorunu giderilmiş ve tuş sıkışmasını önlemek için tüm yönler canlı seri kalibrasyonla güvenli 42°–48° vuruş aralığına çekilmiştir."
          }
        ],
        en: [
          {
            title: "Low-Latency Capture and Glare Filtering",
            detail:
              "To avoid cv2.VideoCapture MJPEG buffer lag, the CameraWebServer (SVGA) stream is captured via Windows GDI BitBlt (Win32ScreenGrabber, 60+ FPS), followed by automatic white-border ROI trimming and dual-layer HSV + BGR channel-dominance masking to reject monitor reflections."
          },
          {
            title: "Logical Body Tracking and Path Planning",
            detail:
              "Instead of segmenting the green snake body visually, the full body is maintained deterministically from head steps and a 1.60 s TTL food memory (LogicalSnakeTracker). Navigation combines turn-penalized Dijkstra (10/11 cost), Held-Karp Bitmask DP (TSP) for multi-food modes, BFS tail-reachability checks, and Flood-Fill escape logic."
          },
          {
            title: "Hardware PWM and Closed-Loop Timing",
            detail:
              "The ESP32-S3 drives servos directly with 50 Hz 12-bit LEDC PWM under a single-active-servo constraint (95 ms press, 220 ms mandatory return, PWM cut after 540 ms). The 315 ms actuation cycle and single-slot pending command buffer (pendingIdx) stay within the 1.5 FPS (666 ms) Pygame tick while polling keyboard events at 30 Hz."
          },
          {
            title: "Power Isolation and Mechanical Calibration",
            detail:
              "All four SG90 servos run on an external 4×AA (6V) battery rail with Common GND isolated from the board's 3.3V/5V pins; false E BOD brownout resets on ESP32-S3 Core 3.x were resolved and press angles were calibrated over serial to 42°–48° strokes to prevent keycap jamming."
          }
        ]
      },
      cardTags: ["ESP32-S3", "ESP32-CAM", "OpenCV", "Python", "LEDC PWM"],
      tags: [
        "ESP32-S3",
        "ESP32-CAM (OV3660)",
        "SG90 Mikro Servo",
        "Arduino C++",
        "LEDC PWM",
        "USB Serial (UART)",
        "Python",
        "OpenCV",
        "NumPy",
        "Pygame",
        "PySerial",
        "Win32 GDI (BitBlt)",
        "Dijkstra",
        "Held-Karp DP (TSP)",
        "BFS",
        "Flood-Fill",
        "HTML/CSS",
        "GitHub Pages"
      ]
    },
    {
      id: "esp32cam-tailscale-bridge",
      status: "completed",
      repoUrl: "https://github.com/Mehmetensarer/esp32cam-tailscale-bridge",
      title: {
        tr: "ESP32-CAM ve Raspberry Pi 4 Güvenli Canlı Kamera Köprüsü",
        en: "ESP32-CAM & Raspberry Pi 4 Secure Live Camera Bridge"
      },
      context: {
        tr: "Kişisel Proje",
        en: "Personal Project"
      },
      date: {
        tr: "2026",
        en: "2026"
      },
      summary: {
        tr: "ESP32-CAM modülünden Raspberry Pi 4 ve Tailscale üzerinden şifreli, kimlik doğrulamalı canlı MJPEG yayını sunan ve izleyici yokken cihazı otomatik uyku moduna alan uzaktan izleme sistemi.",
        en: "A remote monitoring system that serves encrypted, authenticated live MJPEG video from an ESP32-CAM through a Raspberry Pi 4 and Tailscale bridge, automatically putting the camera to sleep when idle."
      },
      problemApproach: {
        tr: "ESP32-CAM cihazını yönlendiricide port açmadan internet üzerinden güvenli şekilde izlemek ve sürekli yayın kaynaklı ısınmayı önlemek gerekiyordu. Bu amaçla ESP32-CAM yalnızca yerel ağda kontrol (80) ve akış (81) uç noktaları sunarken, aynı ağdaki Raspberry Pi 4 üzerinde çalışan aiohttp tabanlı köprü servisi Tailscale Funnel/Serve arkasında HTTPS erişimi, kimlik doğrulama, tek üst akıştan çoklu izleyiciye dağıtım ve otomatik uyandırma/uyutma yönetimini üstlendi.",
        en: "Exposing an ESP32-CAM over the internet without router port forwarding while preventing overheating from continuous streaming required separating network exposure and power management from the microcontroller. The ESP32-CAM serves control (80) and stream (81) endpoints strictly on the local network, while an aiohttp bridge on a Raspberry Pi 4 behind Tailscale Funnel/Serve handles HTTPS access, authentication, single-upstream MJPEG fan-out, and wake/sleep lifecycle control."
      },
      highlights: {
        tr: [
          {
            title: "Otomatik termal ve güç yönetimi",
            detail:
              "Uyku modunda esp_camera_deinit() ve PWDN=HIGH ile kamera sensörü kapatılır, işlemci 80 MHz ve WIFI_PS_MIN_MODEM moduna düşürülür; izleyici bağlandığında 240 MHz'e çıkılarak yaklaşık 1–2 saniyede yayın başlatılır. İzleyici sayısı sıfıra düştüğünde RPi 4 üzerinde 5 dakikalık geri sayım, bağlantı kopmasına karşı ESP32 tarafında 5 dakika 30 saniyelik fail-safe sayaç çalışır."
          },
          {
            title: "Düşük gecikmeli MJPEG hattı",
            detail:
              "ESP32-CAM tarafında fb_count=3, CAMERA_GRAB_LATEST, Core 1 üzerinde ayrılmış akış sunucusu ve TCP_NODELAY kullanıldı. RPi 4 tarafında tek üst akıştan maxsize=1 kuyrukla çoklu izleyiciye dağıtım yapıldı; web arayüzüne canlı FPS göstergesi ve çalışma zamanı OV2640 sensör ayarları (çözünürlük, JPEG kalitesi, parlaklık, kontrast, doygunluk, pozlama, ISO tavanı, yatay/dikey çevirme) eklendi."
          },
          {
            title: "Katmanlı güvenlik",
            detail:
              "Dış erişimde Tailscale Funnel/Serve HTTPS, scrypt parola özeti, çıkışta iptal edilebilen HMAC-SHA256 imzalı HttpOnly; SameSite=Strict; Secure oturum çerezi, CSRF ve Origin doğrulaması ile 15 dakikalık kilitlemeli brute-force hız sınırı uygulandı. Yerel ağda ESP32-CAM ile RPi 4 arasındaki iletişim X-API-Key ile korundu."
          },
          {
            title: "Dağıtım ve doğrulama",
            detail:
              "Servis systemd birimi olarak yapılandırıldı; ESP32-CAM tarafında mDNS keşfi, önbellekli köprü IP çözümlemesi ve otomatik yerel ağ kaydı uygulandı. Kimlik doğrulama, kilitleme, wake/sleep kurtarma ve fan-out davranışları pytest ile yazılan 4 entegrasyon testiyle doğrulandı."
          }
        ],
        en: [
          {
            title: "Automatic thermal and power management",
            detail:
              "In sleep mode, the camera sensor is powered down via esp_camera_deinit() and PWDN=HIGH, with the CPU scaled to 80 MHz and WIFI_PS_MIN_MODEM enabled; when a viewer connects, it ramps to 240 MHz and resumes streaming in roughly 1–2 seconds. A 5-minute idle sleep timer runs on the RPi 4 when viewers drop to zero, backed by a 5m30s fail-safe watchdog on the ESP32 against disconnects."
          },
          {
            title: "Low-latency MJPEG pipeline",
            detail:
              "The ESP32-CAM firmware uses fb_count=3, CAMERA_GRAB_LATEST, a dedicated stream server task pinned to Core 1, and TCP_NODELAY. The RPi 4 bridge fans out a single upstream feed to multiple viewers via maxsize=1 queues and exposes a live FPS readout plus runtime OV2640 sensor controls (resolution, JPEG quality, brightness, contrast, saturation, exposure, gain ceiling, mirror/flip)."
          },
          {
            title: "Layered security",
            detail:
              "External access uses Tailscale Funnel/Serve HTTPS, scrypt password hashing, HMAC-SHA256 signed HttpOnly; SameSite=Strict; Secure cookies with logout revocation, CSRF and Origin checks, and brute-force rate limiting with a 15-minute lockout. LAN communication between the ESP32-CAM and RPi 4 is authenticated with an X-API-Key."
          },
          {
            title: "Deployment and verification",
            detail:
              "The bridge runs as a systemd service with automated deployment scripts, mDNS discovery, cached bridge IP resolution, and LAN auto-registration on the ESP32-CAM. Auth, lockout, wake/sleep recovery, and fan-out flows are covered by 4 pytest integration tests."
          }
        ]
      },
      cardTags: ["ESP32-CAM", "Raspberry Pi 4", "aiohttp", "Tailscale", "systemd"],
      tags: [
        "ESP32-CAM (OV2640)",
        "Raspberry Pi 4",
        "C++ (Arduino)",
        "Python",
        "aiohttp",
        "Tailscale",
        "HTML/CSS/JavaScript",
        "systemd",
        "mDNS",
        "pytest"
      ]
    }
  ]
};
