import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, IndianRupee, Bed, Bath, Square, Phone, Mail, Search, X, Menu, Share2, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

// --- Sample Data (Delhi NCR focused) ---
const PROPERTIES = [
  {
    id: "dlf-cyber-park-3bhk",
    title: "DLF Cyber Park – 3BHK Luxury",
    priceCr: 2.1,
    location: "Gurugram • Sector 24",
    type: "Apartment",
    beds: 3,
    baths: 3,
    area: 1850,
    status: "For Sale",
    featured: true,
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?q=80&w=1600&auto=format&fit=crop",
    tags: ["DLF", "Luxury", "Ready to Move"],
    description:
      "Spacious corner 3BHK with park view, modular kitchen, VRV air-conditioning, clubhouse access, and 2 car parks.",
  },
  {
    id: "glenwood-jhajjar-plot",
    title: "HCBS Glenwood – Jhajjar Residential Plot",
    priceCr: 0.35,
    location: "Jhajjar • Sector 29",
    type: "Plot",
    beds: 0,
    baths: 0,
    area: 150,
    status: "For Sale",
    featured: true,
    image: "https://images.unsplash.com/photo-1502005097973-6a7082348e28?q=80&w=1600&auto=format&fit=crop",
    tags: ["RERA Received", "Investment"],
    description: "Freehold plotted development with wide roads, green belts, and near upcoming township facilities.",
  },
  {
    id: "hero-homes-2bhk-rent",
    title: "Hero Homes – 2BHK High Floor (Rent)",
    priceCr: 0.035, // 35k per month equivalent marker
    location: "Gurugram • Sector 104",
    type: "Apartment",
    beds: 2,
    baths: 2,
    area: 1250,
    status: "For Rent",
    featured: false,
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop",
    tags: ["New Paint", "Semi-Furnished"],
    description:
      "Airy 2BHK with balcony view towards green belt, modular kitchen, wardrobes, and covered car park. Near Dwarka Expressway.",
  },
  {
    id: "gurgaon-sco-sector-67",
    title: "SCO Plot – Sector 67 Golf Course Ext.",
    priceCr: 6.5,
    location: "Gurugram • Sector 67",
    type: "SCO",
    beds: 0,
    baths: 1,
    area: 300,
    status: "For Sale",
    featured: false,
    image: "https://images.unsplash.com/photo-1496302662116-35cc4f36df92?q=80&w=1600&auto=format&fit=crop",
    tags: ["High Footfall", "Lease Potential"],
    description:
      "Prime SCO plot ideal for F&B/retail/office. Excellent frontage, ample parking, and premium catchment.",
  },
  {
    id: "noida-expressway-4bhk",
    title: "Noida Expressway – 4BHK Skydeck",
    priceCr: 3.2,
    location: "Noida • Sector 137",
    type: "Apartment",
    beds: 4,
    baths: 4,
    area: 2300,
    status: "For Sale",
    featured: false,
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1600&auto=format&fit=crop",
    tags: ["Club Access", "Pool View"],
    description:
      "Bright, dual-aspect residence with deck, island kitchen, and smart home controls. 2 covered parks.",
  },
  {
    id: "gurgaon-studio-rent-dlf-phase4",
    title: "DLF Phase IV – Studio (Rent)",
    priceCr: 0.025, // 25k per month marker
    location: "Gurugram • DLF Phase IV",
    type: "Studio",
    beds: 1,
    baths: 1,
    area: 550,
    status: "For Rent",
    featured: false,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?q=80&w=1600&auto=format&fit=crop",
    tags: ["Serviced", "Walk to Galleria"],
    description:
      "Fully-loaded studio ideal for expats/young professionals. Walk to Galleria Market; housekeeping optional.",
  },
];

const CITIES = ["All", "Gurugram", "Noida", "Jhajjar", "Delhi"];
const TYPES = ["All", "Apartment", "Plot", "SCO", "Studio"];
const STATUS = ["All", "For Sale", "For Rent"];

function formatPriceCr(val) {
  // Interpret val in Cr if >= 1, else show Lakhs/Monthly text for rent markers
  if (val >= 1) return `${val.toFixed(2)} Cr`;
  if (val >= 0.01) return `${Math.round(val * 100)} Lakh`;
  return `${val}`;
}

function Navbar({ onContactClick }) {
  const [open, setOpen] = useState(false);
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-black text-white grid place-items-center font-semibold">RS</div>
          <span className="font-semibold text-lg">Realty With Saraf</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <a href="#listings" className="text-sm hover:underline">Listings</a>
          <a href="#about" className="text-sm hover:underline">About</a>
          <a href="#contact" className="text-sm hover:underline">Contact</a>
          <Button onClick={onContactClick} className="rounded-2xl">Enquire</Button>
        </div>
        <Button variant="ghost" className="md:hidden" onClick={() => setOpen(!open)}>
          <Menu className="w-5 h-5" />
        </Button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="md:hidden border-t"
          >
            <div className="px-4 py-2 flex flex-col gap-2 bg-white">
              <a onClick={() => setOpen(false)} href="#listings" className="py-2">Listings</a>
              <a onClick={() => setOpen(false)} href="#about" className="py-2">About</a>
              <a onClick={() => setOpen(false)} href="#contact" className="py-2">Contact</a>
              <Button onClick={onContactClick} className="rounded-2xl">Enquire</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function Hero() {
  return (
    <section className="pt-24 md:pt-28 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight"
          >
            Homes & Investments in Delhi NCR
          </motion.h1>
          <p className="mt-4 text-gray-600">
            Curated listings across Gurugram, Noida, Delhi & Jhajjar. Verified details, guided site visits, and end-to-end assistance.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Badge>RERA Compliant</Badge>
            <Badge variant="outline">End-to-End Support</Badge>
            <Badge variant="secondary">NRI Assistance</Badge>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1505691723518-36a5ac3b2d92?q=80&w=1600&auto=format&fit=crop"
            alt="Delhi NCR skyline"
            className="rounded-2xl shadow-lg w-full object-cover h-[320px] md:h-[380px]"
          />
          <div className="absolute -bottom-5 left-5 right-5 bg-white rounded-2xl shadow p-4 flex items-center gap-3">
            <Search className="w-5 h-5" />
            <span className="text-sm text-gray-600">Try: "DLF 3BHK in Gurugram" or "Noida Expressway 4BHK"</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Filters({ query, setQuery, city, setCity, type, setType, status, setStatus, sort, setSort }) {
  return (
    <div className="bg-white/70 backdrop-blur border rounded-2xl p-4 flex flex-wrap gap-3 items-center">
      <div className="flex-1 min-w-[220px]">
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title, tag, or locality..." />
      </div>
      <Select value={city} onValueChange={setCity}>
        <SelectTrigger className="w-[150px]"><SelectValue placeholder="City" /></SelectTrigger>
        <SelectContent>{CITIES.map((c) => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent>
      </Select>
      <Select value={type} onValueChange={setType}>
        <SelectTrigger className="w-[150px]"><SelectValue placeholder="Type" /></SelectTrigger>
        <SelectContent>{TYPES.map((t) => (<SelectItem key={t} value={t}>{t}</SelectItem>))}</SelectContent>
      </Select>
      <Select value={status} onValueChange={setStatus}>
        <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
        <SelectContent>{STATUS.map((s) => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent>
      </Select>
      <Select value={sort} onValueChange={setSort}>
        <SelectTrigger className="w-[200px]"><SelectValue placeholder="Sort by" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="featured">Featured</SelectItem>
          <SelectItem value="priceAsc">Price: Low to High</SelectItem>
          <SelectItem value="priceDesc">Price: High to Low</SelectItem>
          <SelectItem value="areaDesc">Area: Large to Small</SelectItem>
        </SelectContent>
      </Select>
      <Button variant="outline" className="rounded-2xl" onClick={() => { setQuery(""); setCity("All"); setType("All"); setStatus("All"); setSort("featured"); }}>
        <Filter className="w-4 h-4 mr-2" /> Reset
      </Button>
    </div>
  );
}

function PropertyCard({ p, onSelect }) {
  return (
    <Card className="overflow-hidden rounded-2xl hover:shadow-lg transition cursor-pointer" onClick={() => onSelect(p)}>
      <div className="h-48 w-full overflow-hidden">
        <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center justify-between gap-3">
          <span>{p.title}</span>
          {p.featured && <Badge>Featured</Badge>}
        </CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-gray-700">
        <div className="flex items-center gap-1"><MapPin className="w-4 h-4" />{p.location}</div>
        <div className="mt-2 flex items-center gap-3 flex-wrap">
          <span className="flex items-center gap-1"><IndianRupee className="w-4 h-4" />{formatPriceCr(p.priceCr)}</span>
          <span className="flex items-center gap-1"><Bed className="w-4 h-4" />{p.beds || "-"}</span>
          <span className="flex items-center gap-1"><Bath className="w-4 h-4" />{p.baths || "-"}</span>
          <span className="flex items-center gap-1"><Square className="w-4 h-4" />{p.area} sqyd/ sqft</span>
          <Badge variant={p.status === "For Sale" ? "default" : "secondary"}>{p.status}</Badge>
        </div>
        <div className="mt-2 line-clamp-2 text-gray-600">{p.description}</div>
        <div className="mt-3 flex gap-2 flex-wrap">
          {p.tags.map((t) => (<Badge key={t} variant="outline">{t}</Badge>))}
        </div>
      </CardContent>
    </Card>
  );
}

function PropertyModal({ open, onClose, p }) {
  if (!open || !p) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] max-w-3xl">
        <Card className="rounded-2xl overflow-hidden">
          <div className="relative h-64 md:h-80">
            <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
            <Button variant="secondary" size="icon" className="absolute top-3 right-3 rounded-full" onClick={onClose}><X className="w-5 h-5" /></Button>
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center justify-between gap-2 text-xl">
              {p.title}
              <div className="flex items-center gap-2">
                {p.featured && <Badge>Featured</Badge>}
                <Badge variant={p.status === "For Sale" ? "default" : "secondary"}>{p.status}</Badge>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-700"><MapPin className="w-4 h-4" /> {p.location}</div>
                <div className="flex items-center gap-2 text-gray-700"><IndianRupee className="w-4 h-4" /> {formatPriceCr(p.priceCr)}</div>
                <div className="flex items-center gap-3 flex-wrap text-gray-700">
                  <span className="flex items-center gap-1"><Bed className="w-4 h-4" /> {p.beds || "-"} Beds</span>
                  <span className="flex items-center gap-1"><Bath className="w-4 h-4" /> {p.baths || "-"} Baths</span>
                  <span className="flex items-center gap-1"><Square className="w-4 h-4" /> {p.area} Area</span>
                </div>
                <p className="text-gray-600">{p.description}</p>
                <div className="flex gap-2 flex-wrap">{p.tags.map((t) => (<Badge key={t} variant="outline">{t}</Badge>))}</div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-xl">
                  <div className="text-xs text-gray-500 mb-1">Arrange a Site Visit</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Input placeholder="Your Name" />
                    <Input placeholder="Phone / WhatsApp" />
                    <Input placeholder="Email (optional)" />
                    <Input placeholder="Preferred Date" />
                  </div>
                  <Textarea className="mt-2" placeholder="Tell us what you’re looking for…" />
                  <div className="flex gap-2 mt-3">
                    <Button className="rounded-2xl flex-1">Request Call Back</Button>
                    <Button variant="outline" className="rounded-2xl" onClick={() => navigator?.share?.({ title: p.title, url: window.location.href }).catch(()=>{})}>
                      <Share2 className="w-4 h-4 mr-2" /> Share
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold">About Realty With Saraf</h2>
          <p className="mt-3 text-gray-700">
            We help buyers and investors discover quality assets across Delhi NCR with transparent, data-backed guidance. From discovery to documentation and possession, we stay with you at each step.
          </p>
          <ul className="mt-4 list-disc list-inside text-gray-700 space-y-1">
            <li>Residential & Commercial expertise (Gurugram, Noida, Delhi, Jhajjar)</li>
            <li>Verified inventory and builder tie-ups</li>
            <li>Home loans & NRI documentation support</li>
          </ul>
        </div>
        <div className="p-6 bg-gray-50 rounded-2xl">
          <div className="text-sm text-gray-600 mb-2">Quick Contact</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-gray-800"><Phone className="w-4 h-4" /> +91-XXXXXXXXXX</div>
            <div className="flex items-center gap-2 text-gray-800"><Mail className="w-4 h-4" /> hello@realtywithsaraf.in</div>
          </div>
          <p className="mt-3 text-gray-600 text-sm">Mon–Sat • 10:30 AM – 7:00 PM (IST)</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Tell us what you’re looking for</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Full Name" />
              <Input placeholder="Phone / WhatsApp" />
              <Input placeholder="Email (optional)" />
              <Select defaultValue="Buy">
                <SelectTrigger><SelectValue placeholder="I want to" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Buy">Buy</SelectItem>
                  <SelectItem value="Rent">Rent</SelectItem>
                  <SelectItem value="Sell">Sell</SelectItem>
                </SelectContent>
              </Select>
              <Input placeholder="Location (e.g., Sector 67, Gurugram)" className="md:col-span-2" />
              <Textarea placeholder="Budget, unit type, size & any specifics..." className="md:col-span-2" />
            </div>
            <div className="mt-4 flex gap-2">
              <Button className="rounded-2xl">Submit Enquiry</Button>
              <Button variant="outline" className="rounded-2xl"><Phone className="w-4 h-4 mr-2" /> Call Now</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        <div>
          <div className="w-10 h-10 rounded-2xl bg-white text-black grid place-items-center font-semibold">RS</div>
          <div className="mt-2 font-semibold">Realty With Saraf</div>
          <p className="text-sm text-white/70 mt-2">© {new Date().getFullYear()} Realty With Saraf. All rights reserved.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Quick Links</div>
          <ul className="space-y-2 text-white/80 text-sm">
            <li><a href="#listings" className="hover:underline">Listings</a></li>
            <li><a href="#about" className="hover:underline">About</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Office</div>
          <p className="text-white/80 text-sm">Gurugram, Haryana • Delhi NCR</p>
          <p className="text-white/60 text-xs mt-2">RERA Registered Partner</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("All");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("featured");
  const [selected, setSelected] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    let list = PROPERTIES.filter((p) => {
      const inCity = city === "All" || p.location.toLowerCase().includes(city.toLowerCase());
      const inType = type === "All" || p.type === type;
      const inStatus = status === "All" || p.status === status;
      const inQuery = !q || (
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
      return inCity && inType && inStatus && inQuery;
    });

    switch (sort) {
      case "priceAsc":
        list = list.sort((a, b) => a.priceCr - b.priceCr);
        break;
      case "priceDesc":
        list = list.sort((a, b) => b.priceCr - a.priceCr);
        break;
      case "areaDesc":
        list = list.sort((a, b) => b.area - a.area);
        break;
      default:
        list = list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [query, city, type, status, sort]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onContactClick={() => setContactOpen(true)} />
      <Hero />

      {/* Listings */}
      <section id="listings" className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Featured Listings</h2>
            <div className="hidden md:block text-sm text-gray-600">{filtered.length} results</div>
          </div>
          <Filters
            query={query}
            setQuery={setQuery}
            city={city}
            setCity={setCity}
            type={type}
            setType={setType}
            status={status}
            setStatus={setStatus}
            sort={sort}
            setSort={setSort}
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filtered.map((p) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                <PropertyCard p={p} onSelect={setSelected} />
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center text-gray-600 py-12">No results. Try clearing filters.</div>
          )}
        </div>
      </section>

      <About />
      <Contact />
      <Footer />

      <PropertyModal open={!!selected} onClose={() => setSelected(null)} p={selected} />

      {/* Quick Enquiry Sheet as Slide-over */}
      <AnimatePresence>
        {contactOpen && (
          <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/50" onClick={() => setContactOpen(false)} />
            <motion.div initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }} className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-xl">
              <div className="flex items-center justify-between p-4 border-b">
                <div className="font-semibold">Quick Enquiry</div>
                <Button variant="ghost" size="icon" onClick={() => setContactOpen(false)}><X className="w-5 h-5" /></Button>
              </div>
              <div className="p-4">
                <Tabs defaultValue="buy">
                  <TabsList className="grid grid-cols-3">
                    <TabsTrigger value="buy">Buy</TabsTrigger>
                    <TabsTrigger value="rent">Rent</TabsTrigger>
                    <TabsTrigger value="sell">Sell</TabsTrigger>
                  </TabsList>
                  <TabsContent value="buy" className="mt-3">
                    <div className="space-y-3">
                      <Input placeholder="Name" />
                      <Input placeholder="Phone" />
                      <Input placeholder="Budget (e.g., 1.5–2.5 Cr)" />
                      <Input placeholder="Preferred Locations (e.g., Sector 67, 79)" />
                      <Textarea placeholder="Configuration, amenities, timeline…" />
                      <Button className="w-full rounded-2xl">Submit</Button>
                    </div>
                  </TabsContent>
                  <TabsContent value="rent" className="mt-3">
                    <div className="space-y-3">
                      <Input placeholder="Name" />
                      <Input placeholder="Phone" />
                      <Input placeholder="Budget (e.g., 25–50k/month)" />
                      <Input placeholder="Location & Furnishing" />
                      <Textarea placeholder="Move-in date, lease term…" />
                      <Button className="w-full rounded-2xl">Submit</Button>
                    </div>
                  </TabsContent>
                  <TabsContent value="sell" className="mt-3">
                    <div className="space-y-3">
                      <Input placeholder="Name" />
                      <Input placeholder="Phone" />
                      <Input placeholder="Project / Locality" />
                      <Input placeholder="Unit Size & Tower" />
                      <Textarea placeholder="Expected price, timeline…" />
                      <Button className="w-full rounded-2xl">Submit</Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
