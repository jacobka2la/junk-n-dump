import { Link, useParams } from "react-router-dom";
import PageLayout from "@/components/PageLayout";
import NotFound from "./NotFound";
export const guides = [
  {
    "slug": "house-cleanouts",
    "title": "Full House & Property Cleanouts",
    "description": "Clear unwanted household contents before a sale, move or renovation.",
    "prep": "Identify belongings to keep before pickup. Tell us which rooms, floors and storage spaces need clearing so we can plan the crew and hauling.",
    "items": "Furniture, boxes, appliances and accumulated household clutter"
  },
  {
    "slug": "apartment-cleanouts",
    "title": "Apartment & Rental Cleanouts",
    "description": "Help prepare vacant rental units for the next occupant.",
    "prep": "Property managers can coordinate access, elevator reservations and move-out deadlines with us. Confirm authorization to remove any remaining tenant belongings before scheduling.",
    "items": "Single-unit and multi-unit cleanouts, furniture and abandoned household items"
  },
  {
    "slug": "estate-cleanouts",
    "title": "Estate Cleanouts",
    "description": "Clear unwanted belongings from a family property at your own pace.",
    "prep": "Set aside documents, valuables and keepsakes first. Coordinate with the authorized estate representative and tell us which rooms or items are ready for removal.",
    "items": "Household furniture, boxes and unwanted contents"
  },
  {
    "slug": "garage-cleanouts",
    "title": "Garage Cleanouts",
    "description": "Reclaim space for parking and storage.",
    "prep": "Separate tools you want to keep and identify any chemicals or fuel before requesting a quote. Tell us whether items are accessible from the driveway.",
    "items": "Old shelving, bulky household items and storage clutter"
  },
  {
    "slug": "basement-cleanouts",
    "title": "Basement Cleanouts",
    "description": "Remove accumulated clutter from downstairs spaces.",
    "prep": "Send photos of the stairs, doorways and largest items so we can assess access and lifting requirements.",
    "items": "Furniture, boxes and unwanted storage items"
  },
  {
    "slug": "furniture-removal",
    "title": "Furniture Removal",
    "description": "Get bulky furniture out without handling the lifting yourself.",
    "prep": "Tell us the number of pieces, floor level and whether disassembly may be needed.",
    "items": "Couches, mattresses, dressers, tables and bed frames"
  },
  {
    "slug": "appliance-removal",
    "title": "Appliance Removal",
    "description": "Arrange pickup of unwanted household appliances.",
    "prep": "Tell us the appliance type and whether it is disconnected. Confirm any special handling requirements before pickup.",
    "items": "Washers, dryers, refrigerators and stoves"
  },
  {
    "slug": "hot-tub-removal",
    "title": "Hot Tub Removal",
    "description": "Arrange an assessment for an unwanted hot tub.",
    "prep": "Send dimensions and photos of the tub, gates and access path. Electrical and plumbing connections must be safely disconnected before removal.",
    "items": "Hot tubs subject to access and job assessment"
  },
  {
    "slug": "service-areas",
    "title": "Junk Removal Service Areas",
    "description": "Serving Oakland and Macomb counties in Metro Detroit from West Bloomfield.",
    "prep": "Contact us with your city and pickup details to confirm availability. Our service area includes communities such as West Bloomfield, Farmington Hills, Novi, Troy, Royal Oak, Sterling Heights and Warren.",
    "items": "Residential pickups and property management cleanouts"
  },
  {
    "slug": "pricing-faq",
    "title": "Junk Removal Pricing & FAQ",
    "description": "Get a free estimate based on your actual job.",
    "prep": "Pricing depends on volume, weight, access, labor and disposal requirements. Send photos and a description for an estimate; confirm the scope and price before work begins.",
    "items": "Single-item pickups through full property cleanouts"
  }
];
export function GuideLinks() { return <section className="section-padding bg-muted"><div className="section-container"><h2 className="heading-section mb-6">Explore our cleanout and junk removal services</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{guides.map(g => <Link key={g.slug} to={"/"+g.slug} className="card-elevated block"><h3 className="heading-card mb-2">{g.title}</h3><p>{g.description}</p><span className="text-primary font-semibold">Learn more</span></Link>)}</div></div></section>; }
export default function ServiceGuide() { const { slug } = useParams(); const g=guides.find(x=>x.slug===slug); if(!g) return <NotFound/>; return <PageLayout><section className="section-padding"><div className="section-container max-w-4xl"><span className="badge-accent mb-4">Insured • Free Estimates</span><h1 className="heading-section mb-6">{g.title} in Metro Detroit</h1><p className="text-body-lg mb-6">{g.description} Junk N Dump serves Oakland and Macomb counties, Michigan.</p><Link to="/get-a-quote" className="inline-block rounded-lg bg-primary text-primary-foreground px-6 py-4 font-semibold">Get a free quote</Link><a href="tel:+12483879026" className="inline-block px-6 py-4 font-semibold">Call (248) 387-9026</a><h2 className="heading-card mt-12 mb-4">What we can help with</h2><p className="text-body">{g.items}.</p><h2 className="heading-card mt-8 mb-4">Planning your pickup</h2><p className="text-body">{g.prep}</p><h2 className="heading-card mt-8 mb-4">Frequently asked questions</h2><h3 className="font-semibold mt-4">How much does it cost?</h3><p>Estimates depend on the amount and type of junk, access, labor and disposal costs. Contact us for a free estimate.</p><h3 className="font-semibold mt-4">Can I request same-day service?</h3><p>Same-day service may be available depending on scheduling and job size.</p><h3 className="font-semibold mt-4">Can I send photos?</h3><p>Yes. Email photos and your city to <a className="underline" href="mailto:junkndumpmi@gmail.com">junkndumpmi@gmail.com</a> to help us assess the job.</p></div></section><GuideLinks/></PageLayout>; }