import { useState, useEffect } from "react";
import { 
  MapPin, 
  History, 
  Building2, 
  Droplets, 
  Stethoscope, 
  Mail, 
  Sprout, 
  School, 
  Flame, 
  Lightbulb,
  Construction, 
  Smartphone, 
  Users, 
  Trophy, 
  Palmtree, 
  Camera,
  ChevronDown,
  Info,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Menu,
  X,
  ArrowLeft,
  Mountain
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const IMAGES = {
  hero: "https://storage.googleapis.com/dala-prod-public-storage/attachments/b6dea376-45b0-4c56-9fcd-0df2ea9566bc/1781539362629_hero.jpg",
  archaeology: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/new-archaeology-detail-22947624-1781008287552.webp",
  water: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/new-water-system-867a27f6-1781008287482.webp",
  dam: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/new-dam-view-dadca0ff-1781008290233.webp",
  landscape: "https://storage.googleapis.com/dala-prod-public-storage/attachments/b6dea376-45b0-4c56-9fcd-0df2ea9566bc/1781539943112_723703192_4067530680046062_3713184758923863451_n.jpg",
  arch: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/arch-of-triumph-d33a92ad-1781008506718.webp",
  fortress: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/byzantine-fortress-fe848eea-1781008506155.webp",
  baths: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/roman-baths-095c394e-1781008506633.webp",
  mosque: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/islamic-mosque-hill-2fd3cd2f-1781008506182.webp",
  mountains: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/20b9709f-8103-40cd-b60e-6b71719ae6e5/mountains-panorama-8d47093c-1781008506695.webp"
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "الرئيسية", href: "#home" },
    { name: "التاريخ", href: "#history" },
    { name: "المرافق", href: "#facilities" },
    { name: "المعالم الأثرية", href: "#archaeology" },
    { name: "معرض الصور", href: "#gallery" },
    { name: "السياحة والجبال", href: "#tourism" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20" dir="rtl">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-md border-b shadow-sm" : "bg-transparent"}`}>
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground shadow-lg">
              <img 
                src="/favicon.jpg" 
                alt="Logo" 
                className="w-full h-full object-cover rounded-xl"
                onError={(e) => {
                  e.currentTarget.src = ""; // Fallback to Mountain icon if not found
                }}
              />
            </div>
            <span className="text-xl font-bold tracking-tight">عين طبرنق</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
            <Button size="sm">تواصل معنا</Button>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-b overflow-hidden"
            >
              <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-lg font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <Button className="w-full">تواصل معنا</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="Ain Tebournouk Landscape" 
            className="w-full h-full object-cover scale-110 animate-pulse-slow"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="secondary" className="mb-4 bg-white/10 backdrop-blur-md text-white border-white/20 px-4 py-1">
              جوهرة الشمال المنسية
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
              اكتشف سحر <br />
              <span className="text-primary-foreground/80">عين طبرنق الخالدة</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-gray-200 font-light">
              رحلة استثنائية عبر الزمن في أحضان الجبال التونسية العريقة وتراثها المعماري الفريد
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Button size="lg" className="rounded-full px-8 h-14 text-lg">
                اكتشف القرية
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg bg-white/5 backdrop-blur-md text-white border-white/20 hover:bg-white/10">
                المعالم الأثرية
              </Button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-sm font-medium opacity-70">اسحب للأسفل</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </motion.div>
        </div>
      </section>

      {/* Introduction & Quick Info */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">عين طبرنق: حكاية الأرض والإنسان</h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  تقع عين طبرنق في قلب المرتفعات الشرقية لمدينة قرنبالية، وهي قرية جبلية تفيض بالتاريخ والجمال الطبيعي، يسكنها حوالي 5000 نسمة يعتزون بهويتهم وتراثهم.
                </p>
                <p>
                  رغم التحديات التنموية التي تواجهها، تظل عين طبرنق صامدة كشاهد حي على عظمة الماضي، بانتظار مستقبل مشرق يستثمر كنوزها الطبيعية والأثرية.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="bg-background p-6 rounded-2xl shadow-sm border">
                  <h3 className="text-3xl font-bold text-primary mb-1">5000+</h3>
                  <p className="text-sm text-muted-foreground">عدد السكان</p>
                </div>
                <div className="bg-background p-6 rounded-2xl shadow-sm border">
                  <h3 className="text-3xl font-bold text-primary mb-1">9 كلم</h3>
                  <p className="text-sm text-muted-foreground">البعد عن قرنبالية</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl"
            >
              <img src={IMAGES.landscape} alt="Village View" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-primary/10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* History & Archaeology */}
      <section id="history" className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">تراثنا</Badge>
            <h2 className="text-4xl font-bold mb-4">ملحمة التاريخ والحضارة</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              من عبق العهد البوني إلى شموخ الرومان وعظمة البيزنطيين، وصولاً إلى الفتح الإسلامي المبارك، تروي عين طبرنق قصة تعاقب الأمم.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg overflow-hidden group">
              <div className="aspect-video relative overflow-hidden">
                <img src={IMAGES.archaeology} alt="Archaeology" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/20 backdrop-blur-md">العهد الروماني</Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="w-5 h-5 text-primary" />
                  الموقع الأثري
                </CardTitle>
                <CardDescription>
                  تأسس خلال الفترة القرطاجية وبلغ أوج ازدهاره في القرن الأول ميلادي.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• المنتدى الروماني والكابيتول</li>
                  <li>• قوس النصر والحصن البيزنطي</li>
                  <li>• ثلاث معابد رومانية قديمة</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg overflow-hidden group">
              <div className="aspect-video relative overflow-hidden">
                <img src={IMAGES.water} alt="Water Engineering" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/20 backdrop-blur-md">عبقرية هندسية</Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  هندسة المياه
                </CardTitle>
                <CardDescription>
                  تميزت بفن استخراج الماء والري، وهي مثال للمدن البونية المتطورة.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• صهاريج وقنوات مائية محكمة</li>
                  <li>• فن استخراج الماء من الباطن</li>
                  <li>• قنوات وأحواض توزيع ذكية</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg overflow-hidden group">
              <div className="aspect-video relative overflow-hidden">
                <div className="w-full h-full bg-primary/5 flex items-center justify-center">
                  <Building2 className="w-20 h-20 text-primary/20" />
                </div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-white/20 backdrop-blur-md">العهد الإسلامي</Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  المعالم الإسلامية
                </CardTitle>
                <CardDescription>
                  استقر بها المسلمون في بدايات الفتح، ومازال المسجد قائماً فوق قمة العيون.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• مسجد تاريخي فوق قمة العيون</li>
                  <li>• أقدم الحمامات في إفريقيا</li>
                  <li>• شاهد على العصر القديم</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4">المعرض</Badge>
            <h2 className="text-4xl font-bold mb-4">عين طبرنق في صور</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              جولة بصرية في أرجاء القرية، من قمم الجبال إلى أعماق التاريخ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
              <img src={IMAGES.arch} alt="Arch of Triumph" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">قوس النصر</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl aspect-[4/3] lg:row-span-2 lg:aspect-auto">
              <img src={IMAGES.fortress} alt="Byzantine Fortress" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">الحصن البيزنطي</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
              <img src={IMAGES.baths} alt="Roman Baths" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">الحمامات الرومانية</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
              <img src={IMAGES.mosque} alt="Islamic Mosque" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">المسجد الأثري</p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-3xl aspect-[4/3]">
              <img src={IMAGES.mountains} alt="Mountains Panorama" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                <p className="text-white font-medium">جبال المكي والبهاليل</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      </section>

      {/* Facilities Status */}
      <section id="facilities" className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
            <div>
              <Badge variant="outline" className="mb-4">الواقع المحلي</Badge>
              <h2 className="text-4xl font-bold">المرافق العمومية والخدمات</h2>
              <p className="text-muted-foreground mt-2">نظرة شاملة على وضع المرافق في القرية وتطلعات المتساكنين</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span>عادي</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <span>بحاجة لصيانة</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span>مغلق / متوقف</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FacilityCard 
              icon={<School className="w-6 h-6" />}
              title="المدرسة الابتدائية"
              date="تأسست سنة 1952"
              status="warning"
              desc="يتوجب إعادة صيانتها وتهيئتها خاصة سورها الآيل للسقوط."
            />
            <FacilityCard 
              icon={<Stethoscope className="w-6 h-6" />}
              title="مركز الصحة الأساسية"
              status="warning"
              desc="يعاني من نقص الأدوية والإطار الطبي، ومساحته لا تليق بالمنطقة."
            />
            <FacilityCard 
              icon={<Mail className="w-6 h-6" />}
              title="مركز البريد"
              status="error"
              desc="مغلق منذ 14 سنة بتعلة 'آيل للسقوط' دون تدخل لإعادة فتحه."
            />
            <FacilityCard 
              icon={<Sprout className="w-6 h-6" />}
              title="مركز الإشعاع الفلاحي"
              status="error"
              desc="مغلق نهائياً منذ 20 سنة رغم أهميته في توفير البذور والأدوية."
            />
            <FacilityCard 
              icon={<Droplets className="w-6 h-6" />}
              title="شبكة التطهير"
              status="error"
              desc="غير مطابقة للمواصفات، مما سيؤدي لانسداد البالوعات مستقبلاً."
            />
            <FacilityCard 
              icon={<Flame className="w-6 h-6" />}
              title="شبكة الغاز الطبيعي"
              status="success"
              desc="قام العديد من المواطنين بربط منازلهم بالشبكة بنجاح."
            />
            <FacilityCard 
              icon={<Lightbulb className="w-6 h-6" />}
              title="التنوير العمومي"
              status="warning"
              desc="أغلب الأحياء لا تزال تعاني من الظلام الدامس رغم الوعود."
            />
            <FacilityCard 
              icon={<Construction className="w-6 h-6" />}
              title="البنية التحتية"
              status="error"
              desc="توقف مشاريع تعبيد الأنهج والطرقات داخل القرية."
            />
            <FacilityCard 
              icon={<Smartphone className="w-6 h-6" />}
              title="الهاتف والأنترنت"
              status="success"
              desc="تغطية جيدة للشبكات مع انتظار الربط بالأنترنت الأرضي."
            />
          </div>
        </div>
      </section>

      {/* Social & Governance */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="bg-primary rounded-[3rem] p-12 text-primary-foreground relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
            
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-8">الشباب والعمل البلدي</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">نادي الشباب الريفي</h3>
                      <p className="opacity-80 leading-relaxed">
                        المتنفس الوحيد بالمنطقة، هناك مطلب لتغيير تصنيفه إلى دار شباب وتوفير ملاعب أحياء.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">الدائرة البلدية</h3>
                      <p className="opacity-80 leading-relaxed">
                        تعتبر "نقطة سوداء" حيث بقيت دائرة على الأوراق فقط دون تركيز فعلي لمقرها.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                <div className="flex items-center gap-2 mb-4 text-yellow-400">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="font-bold">تحديات عاجلة</span>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <ArrowLeft className="w-5 h-5 shrink-0 mt-1 opacity-50 rotate-180" />
                    <span>توفير محل لتركيز الدائرة البلدية بشكل فعلي.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ArrowLeft className="w-5 h-5 shrink-0 mt-1 opacity-50 rotate-180" />
                    <span>تحويل نادي الشباب الريفي إلى دار شباب متكاملة.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ArrowLeft className="w-5 h-5 shrink-0 mt-1 opacity-50 rotate-180" />
                    <span>تهيئة المسالك الفلاحية والمؤدية للمقابر.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nature & Tourism */}
      <section id="tourism" className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-8">
                  <img src={IMAGES.dam} alt="Dam" className="rounded-2xl shadow-lg w-full aspect-[3/4] object-cover" />
                  <div className="bg-primary/5 p-6 rounded-2xl border">
                    <p className="text-sm font-medium">مساحة السد</p>
                    <p className="text-2xl font-bold">95 هكتار</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-primary p-6 rounded-2xl text-primary-foreground shadow-xl">
                    <Camera className="w-8 h-8 mb-4" />
                    <h4 className="font-bold">مناظر خلابة</h4>
                    <p className="text-xs opacity-80 mt-2">مكان مثالي للرحلات والباحثين عن الهدوء.</p>
                  </div>
                  <img src={IMAGES.landscape} alt="Mountains" className="rounded-2xl shadow-lg w-full aspect-[3/4] object-cover" />
                </div>
              </div>
            </div>
            
            <div className="order-1 lg:order-2">
              <Badge variant="outline" className="mb-4">السياحة البيئية</Badge>
              <h2 className="text-4xl font-bold mb-6">سد المصري: واحة الهدوء والجمال</h2>
              <div className="space-y-6 text-lg text-muted-foreground">
                <p>
                  بمياهه الفيروزية وجباله المحيطة، يرسم سد المصري لوحة فنية تخطف الأنفاس، خاصة عند معانقة الشمس لقمم الجبال في الشروق والغروب.
                </p>
                <p>
                  منذ تشييده عام 1968، ظل السد معلماً بارزاً يتوسط جبال المكي والبهاليل، مما يجعله وجهة مثالية للسياحة البيئية والباحثين عن السكينة.
                </p>
                <div className="flex flex-wrap gap-4 mt-8">
                  <Badge variant="secondary" className="px-4 py-2 flex items-center gap-2">
                    <Palmtree className="w-4 h-4" />
                    سياحة جبلية
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 flex items-center gap-2">
                    <Droplets className="w-4 h-4" />
                    موارد مائية
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 flex items-center gap-2">
                    <Mountain className="w-4 h-4" />
                    مسالك طبيعية
                  </Badge>
                </div>
              </div>
              <Button size="lg" className="mt-10 rounded-full">
                طلب إدراج مسلك سياحي
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl font-bold mb-6">ندعوكم لزيارة عين طبرنق</h2>
            <p className="text-xl text-muted-foreground mb-10">
              "إن هذه القرية موطني وموطن أولادي وأهلي.. هي جزء لا يتجزأ من كياننا. ندعوكم للقيام بزيارة لاكتشاف هذا الكنز المخفي."
            </p>
            <div className="inline-flex flex-col items-center">
              <Button size="lg" className="h-16 px-12 rounded-full text-xl shadow-2xl shadow-primary/20 hover:scale-105 transition-transform">
                نحن بانتظاركم
              </Button>
              <p className="mt-4 text-sm text-muted-foreground italic">أهالي منطقة عين طبرنق</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                <Mountain className="w-5 h-5" />
              </div>
              <span className="font-bold">عين طبرنق</span>
            </div>
            
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">عن القرية</a>
              <a href="#" className="hover:text-primary transition-colors">التراث الأثري</a>
              <a href="#" className="hover:text-primary transition-colors">السياحة</a>
              <a href="#" className="hover:text-primary transition-colors">المرافق</a>
            </div>
            
            <div className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} عين طبرنق - جميع الحقوق محفوظة
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FacilityCard({ icon, title, desc, status, date }: { icon: React.ReactNode, title: string, desc: string, status: "success" | "warning" | "error", date?: string }) {
  const statusColors = {
    success: "bg-green-500",
    warning: "bg-yellow-500",
    error: "bg-red-500"
  };

  const statusIcons = {
    success: <CheckCircle2 className="w-4 h-4 text-green-500" />,
    warning: <Info className="w-4 h-4 text-yellow-500" />,
    error: <XCircle className="w-4 h-4 text-red-500" />
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center gap-4 space-y-0">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-muted`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{title}</CardTitle>
            <div className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
          </div>
          {date && <CardDescription className="text-xs">{date}</CardDescription>}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium">
          {statusIcons[status]}
          <span className={status === "success" ? "text-green-600" : status === "warning" ? "text-yellow-600" : "text-red-600"}>
            {status === "success" ? "متاح/جيد" : status === "warning" ? "بحاجة لتدخل" : "متوقف/آيل للسقوط"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default App;
