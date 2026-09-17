import { Link, useNavigate } from "@tanstack/react-router";
import { Heart, Menu, Search, ShoppingBag, ShoppingCart, UserRound, X, ArrowRight, ChevronDown, Minus, Plus, Grid2X2, Rows3, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { products, money, type Product } from "@/lib/store-data";
import hero from "@/assets/vastra-hero-monochrome.png";
import story from "@/assets/vastra-story-monochrome.png";
import sareesImage from "@/assets/category-sarees.png";
import coordsImage from "@/assets/category-coords.png";
import festiveImage from "@/assets/category-festive.png";
import readyToWearImage from "@/assets/category-ready-to-wear.png";
import blousesImage from "@/assets/category-blouses.png";
import homeImage from "@/assets/category-home.png";

type CartLine = Product & { quantity: number; size: string };

const categories = [
  { label: "Sarees", image: sareesImage },
  { label: "Co-ords", image: coordsImage },
  { label: "Festive", image: festiveImage },
  { label: "Ready to wear", image: readyToWearImage },
  { label: "Blouses", image: blousesImage },
  { label: "Home", image: homeImage },
];

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try { return JSON.parse(window.localStorage.getItem(key) ?? "") as T; } catch { return fallback; }
}

export function StoreShell({ children }: { children: React.ReactNode }) {
  const [offer, setOffer] = useState(true);
  const [menu, setMenu] = useState(false);
  const [searching, setSearching] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<CartLine[]>([]);
  const navigate = useNavigate();
  useEffect(() => {
    const syncCart = () => setCart(readLocal<CartLine[]>("vastra-cart", []));
    syncCart();
    window.addEventListener("vastra-cart-updated", syncCart);
    return () => window.removeEventListener("vastra-cart-updated", syncCart);
  }, []);
  useEffect(() => { window.localStorage.setItem("vastra-cart", JSON.stringify(cart)); }, [cart]);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const remove = (slug: string) => setCart((lines) => lines.filter((line) => line.slug !== slug));
  const submitSearch = (event: FormEvent) => { event.preventDefault(); setSearching(false); navigate({ to: "/collections", search: { q: query } }); };
  return <div className="min-h-screen bg-background pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-foreground md:pb-0">
    {offer && <div className="relative bg-primary px-10 py-2 text-center text-[11px] font-semibold text-primary-foreground sm:text-xs">FREE SHIPPING ACROSS INDIA ON ORDERS ABOVE ₹1,999 <Button aria-label="Dismiss offer" variant="ghost" size="icon" onClick={() => setOffer(false)} className="absolute right-2 top-1/2 h-7 w-7 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/15"><X /></Button></div>}
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto grid h-16 max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 sm:h-20 sm:px-6">
        <Button variant="ghost" size="icon" aria-label="Open menu" onClick={() => setMenu(true)} className="lg:hidden"><Menu /></Button>
        <Link to="/" className="min-w-0 font-display text-2xl font-semibold tracking-[0.18em] text-primary sm:text-3xl">VASTRAA.</Link>
        <nav className="hidden items-center justify-center gap-8 text-xs font-semibold uppercase lg:flex">
          <Link to="/collections" search={{ q: "" }}>New in</Link><Link to="/collections" search={{ q: "Sarees" }}>Sarees</Link><Link to="/collections" search={{ q: "Co-ords" }}>Co-ords</Link><Link to="/collections" search={{ q: "Festive" }}>Festive</Link><Link to="/about">Our story</Link>
        </nav>
        <div className="flex shrink-0 items-center justify-end">
          <Button variant="ghost" size="icon" aria-label="Search" onClick={() => setSearching(true)}><Search /></Button>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex"><Link to="/account" aria-label="Account"><UserRound /></Link></Button>
          <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex"><Link to="/wishlist" aria-label="Wishlist"><Heart /></Link></Button>
          <Button variant="ghost" size="icon" aria-label={`Cart with ${count} items`} onClick={() => setCartOpen(true)} className="relative"><ShoppingBag />{count > 0 && <span className="absolute right-0 top-0 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] text-primary-foreground">{count}</span>}</Button>
        </div>
      </div>
    </header>
    {children}
    <footer className="mt-20 bg-footer text-footer-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div><div className="font-display text-3xl">VASTRAA.</div><p className="mt-4 max-w-xs text-sm leading-6 text-footer-muted">Clothes with a little mischief, made slowly by hands that know their craft.</p></div>
        <FooterList title="Shop" items={["Sarees", "Co-ords", "Ready to wear", "Home"]} />
        <FooterList title="Help" items={["Size guide", "Shipping & returns", "FAQ", "Contact"]} />
        <form onSubmit={(e) => e.preventDefault()}><p className="text-sm font-semibold uppercase">Letters from us</p><p className="mt-3 text-xs text-footer-muted">New drops, studio stories and good news only.</p><div className="mt-4 flex border-b border-footer-muted"><input required type="email" aria-label="Email address" placeholder="Email address" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none placeholder:text-footer-muted"/><Button type="submit" variant="ghost" size="icon" className="text-footer-foreground"><ArrowRight /></Button></div></form>
      </div>
      <div className="border-t border-footer-muted/30 px-5 py-5 text-center text-[10px] uppercase text-footer-muted">© 2026 Vastraa · Made with patience in India</div>
    </footer>
    <nav aria-label="Mobile navigation" className="fixed inset-x-0 bottom-0 z-40 grid h-[calc(4.5rem+env(safe-area-inset-bottom))] grid-cols-5 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_oklch(0_0_0/0.08)] md:hidden">
      <Button asChild variant="ghost" className="h-[4.5rem] min-w-0 flex-col gap-1 px-1 py-2 font-normal">
        <Link to="/account"><UserRound className="h-5 w-5"/><span className="text-[10px]">Login</span></Link>
      </Button>
      <Button variant="ghost" onClick={() => setMenu(true)} className="h-[4.5rem] min-w-0 flex-col gap-1 px-1 py-2 font-normal">
        <Grid2X2 className="h-5 w-5"/><span className="text-[10px]">Categories</span>
      </Button>
      <Button variant="ghost" aria-label="Search" onClick={() => setSearching(true)} className="relative h-[4.5rem] min-w-0 flex-col gap-1 px-1 pb-2 pt-10 font-normal">
        <span className="absolute -top-5 grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg"><Search className="h-5 w-5"/></span><span className="text-[10px]">Search</span>
      </Button>
      <Button asChild variant="ghost" className="h-[4.5rem] min-w-0 flex-col gap-1 px-1 py-2 font-normal">
        <Link to="/collections" search={{ q: "" }}><Sparkles className="h-5 w-5"/><span className="text-[10px]">New Arrivals</span></Link>
      </Button>
      <Button variant="ghost" aria-label={`Cart with ${count} items`} onClick={() => setCartOpen(true)} className="relative h-[4.5rem] min-w-0 flex-col gap-1 px-1 py-2 font-normal">
        <span className="relative"><ShoppingCart className="h-5 w-5"/>{count > 0 && <span className="absolute -right-3 -top-2 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[9px] text-primary-foreground">{count}</span>}</span><span className="text-[10px]">Cart</span>
      </Button>
    </nav>
    {menu && <Overlay onClose={() => setMenu(false)} side="left"><div className="flex flex-col gap-5 p-6 pt-16 font-display text-3xl"><Link to="/collections" search={{ q: "" }} onClick={() => setMenu(false)}>New in</Link><Link to="/collections" search={{ q: "Sarees" }} onClick={() => setMenu(false)}>Sarees</Link><Link to="/collections" search={{ q: "Co-ords" }} onClick={() => setMenu(false)}>Co-ords</Link><Link to="/about" onClick={() => setMenu(false)}>Our story</Link></div></Overlay>}
    {searching && <div className="fixed inset-x-0 top-0 z-50 bg-background p-5 shadow-lg"><form onSubmit={submitSearch} className="mx-auto flex max-w-4xl items-center gap-3"><Search className="shrink-0"/><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search sarees, colours, moods…" className="min-w-0 flex-1 bg-transparent py-3 font-display text-xl outline-none"/><Button type="button" variant="ghost" size="icon" aria-label="Close search" onClick={() => setSearching(false)}><X /></Button></form>{query && <div className="mx-auto max-w-4xl border-t border-border py-3 text-sm">{products.filter(p => p.name.toLowerCase().includes(query.toLowerCase())).slice(0,3).map(p => <Link key={p.slug} to="/product/$slug" params={{slug:p.slug}} className="block py-2">{p.name}</Link>)}</div>}</div>}
    {cartOpen && <Overlay onClose={() => setCartOpen(false)} side="right"><div className="flex h-full flex-col"><div className="flex items-center justify-between border-b border-border p-5"><h2 className="font-display text-2xl">Your bag ({count})</h2><Button variant="ghost" size="icon" aria-label="Close cart" onClick={() => setCartOpen(false)}><X /></Button></div><div className="flex-1 overflow-y-auto p-5">{cart.length === 0 ? <div className="grid h-64 place-items-center text-center"><div><ShoppingBag className="mx-auto mb-3 text-muted-foreground"/><p>Your bag is waiting for something lovely.</p></div></div> : cart.map(line => <div key={line.slug} className="grid grid-cols-[80px_1fr_auto] gap-3 border-b border-border py-4"><img src={line.image} alt="" className="aspect-[3/4] w-20 object-cover"/><div><p className="text-sm font-semibold">{line.name}</p><p className="mt-1 text-xs text-muted-foreground">Size {line.size} · Qty {line.quantity}</p><p className="mt-2 text-sm">{money(line.price * line.quantity)}</p></div><Button variant="ghost" size="icon" aria-label="Remove item" onClick={() => remove(line.slug)}><X /></Button></div>)}</div><div className="border-t border-border p-5"><div className="mb-4 flex justify-between font-semibold"><span>Subtotal</span><span>{money(total)}</span></div><Button className="h-12 w-full uppercase">Checkout</Button></div></div></Overlay>}
  </div>;
}

function Overlay({ children, onClose, side }: {children: React.ReactNode; onClose: () => void; side: "left"|"right"}) { return <div className="fixed inset-0 z-50 bg-overlay" onClick={onClose}><div onClick={e => e.stopPropagation()} className={`absolute inset-y-0 ${side === "left" ? "left-0" : "right-0"} w-[min(92vw,430px)] bg-background shadow-2xl`}>{children}</div></div> }
function FooterList({ title, items }: {title:string;items:string[]}) { return <div><p className="text-sm font-semibold uppercase">{title}</p><ul className="mt-3 space-y-2 text-xs text-footer-muted">{items.map(item => <li key={item}>{item}</li>)}</ul></div> }

export function HomePage() {
  return <StoreShell><main>
    <section className="relative min-h-[520px] overflow-hidden sm:min-h-[650px]"><img src={hero} width={1600} height={900} alt="Three women in contemporary handwoven sarees in a monochrome studio" className="absolute inset-0 h-full w-full object-cover object-center"/><div className="absolute inset-0 bg-hero-shade"/><div className="relative mx-auto flex min-h-[520px] max-w-7xl items-end px-5 pb-14 sm:min-h-[650px] sm:items-center sm:pb-0"><div className="max-w-lg text-primary-foreground"><p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">The festive edit</p><h1 className="font-display text-5xl font-light leading-[1.05] sm:text-7xl">Wear your joy out loud.</h1><p className="mt-5 max-w-sm text-sm leading-6">Handwoven stories, unexpected colour, and silhouettes made for moving.</p><Button asChild className="mt-7 h-12 bg-background px-7 text-foreground hover:bg-background/90"><Link to="/collections" search={{q:"Festive"}}>Shop the edit <ArrowRight/></Link></Button></div></div></section>
    <div className="border-y border-border bg-accent py-3 text-center text-[11px] font-semibold uppercase">First order? Take 10% off with code HELLOVAS</div>
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><SectionTitle eyebrow="Find your thing" title="Shop by mood"/><div className="mt-8 flex gap-5 overflow-x-auto pb-3 sm:grid sm:grid-cols-6">{categories.map(c => <Link key={c.label} to="/collections" search={{q:c.label}} className="w-28 shrink-0 text-center sm:w-auto"><img src={c.image} loading="lazy" alt={`${c.label} editorial`} className="mx-auto aspect-square w-full rounded-full border border-border object-cover object-top transition duration-500"/><span className="mt-3 block text-xs font-semibold uppercase">{c.label}</span></Link>)}</div></section>
    <ProductSection title="Fresh from the studio" eyebrow="New arrivals" items={products.slice(0,4)}/>
    <section className="relative mx-auto my-16 min-h-[360px] max-w-7xl overflow-hidden sm:min-h-[480px]"><img src={story} loading="lazy" width={1600} height={640} alt="Women sharing a moment inside a handloom textile studio" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute inset-0 bg-story-shade"/><div className="relative flex min-h-[360px] items-end p-7 text-primary-foreground sm:min-h-[480px] sm:p-12"><div><p className="text-xs font-semibold uppercase">Made of many stories</p><h2 className="mt-2 max-w-xl font-display text-4xl font-light sm:text-6xl">Designed for the perfectly imperfect life.</h2><Button asChild variant="outline" className="mt-6 border-primary-foreground bg-transparent text-primary-foreground hover:bg-primary-foreground hover:text-foreground"><Link to="/about">Meet Vastraa</Link></Button></div></div></section>
    <ProductSection title="The blouse edit" eyebrow="A closer look" items={products.slice(12,16)}/>
    <ProductSection title="Everybody’s favourites" eyebrow="Bestsellers" items={products.slice(8,12)}/>
    <ProductSection title="Five new drapes" eyebrow="The saree journal" items={products.slice(16,21)}/>
    <ProductSection title="The new blouse study" eyebrow="Craft in close-up" items={products.slice(21,26)}/>
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6"><SectionTitle eyebrow="Your size, your rules" title="Blouses that meet you where you are"/><div className="mt-8 grid grid-cols-3 gap-px bg-border sm:grid-cols-6">{["2XS","XS","S","M","L","XL+"].map((s,i) => <Link key={s} to="/collections" search={{q:"Blouses"}} className="bg-background py-7 text-center"><span className="font-display text-2xl">{s}</span><span className="mt-1 block text-[9px] uppercase text-muted-foreground">Size {i+1}</span></Link>)}</div></section>
    <section className="bg-accent py-16"><div className="mx-auto max-w-5xl px-5 text-center"><p className="text-xs font-semibold uppercase">Love notes</p><blockquote className="mt-5 font-display text-3xl leading-snug sm:text-5xl">“It felt like the saree already knew me. Soft, joyful, and not one bit precious.”</blockquote><p className="mt-5 text-xs font-semibold uppercase">— Nandita, Bengaluru</p></div></section>
  </main></StoreShell>
}

function SectionTitle({eyebrow,title}:{eyebrow:string;title:string}) { return <div className="text-center"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p><h2 className="mt-2 font-display text-3xl font-light sm:text-5xl">{title}</h2></div> }
function ProductSection({title,eyebrow,items}:{title:string;eyebrow:string;items:Product[]}) { return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6"><SectionTitle title={title} eyebrow={eyebrow}/><div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-4 sm:gap-x-5 lg:grid-cols-5">{items.map(p => <ProductCard key={p.slug} product={p}/>)}</div><div className="mt-10 text-center"><Button asChild variant="outline"><Link to="/collections" search={{q:""}}>View all <ArrowRight/></Link></Button></div></section> }

export function ProductCard({product}:{product:Product}) {
  const [liked,setLiked] = useState(false);
  useEffect(() => setLiked(readLocal<string[]>("vastra-wishlist",[]).includes(product.slug)),[product.slug]);
  const toggle = () => { const current=readLocal<string[]>("vastra-wishlist",[]); const next=current.includes(product.slug)?current.filter(s=>s!==product.slug):[...current,product.slug]; window.localStorage.setItem("vastra-wishlist",JSON.stringify(next)); setLiked(next.includes(product.slug)); };
  return <article className="group relative"><Link to="/product/$slug" params={{slug:product.slug}}><div className="relative overflow-hidden bg-muted"><img src={product.image} loading="lazy" width={1200} height={1200} alt={product.name} className="aspect-[3/4] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"/>{product.badge && <span className="absolute left-2 top-2 bg-background px-2 py-1 text-[9px] font-semibold uppercase">{product.badge}</span>}</div><h3 className="mt-3 text-sm font-medium uppercase tracking-[0.04em]">{product.name}</h3><p className="mt-1 text-xs text-muted-foreground">{product.fabric} · {product.color}</p><p className="mt-2 text-sm font-semibold">{money(product.price)}</p></Link><Button variant="ghost" size="icon" aria-label="Toggle wishlist" onClick={toggle} className="absolute right-1 top-1 bg-background/80"> <Heart className={liked?"fill-primary text-primary":""}/></Button></article>
}

export function CollectionPage({query}:{query:string}) {
  const [filter,setFilter]=useState(query); const [grid,setGrid]=useState(true);
  const shown=useMemo(()=>products.filter(p => !filter || `${p.name} ${p.category} ${p.color} ${p.fabric}`.toLowerCase().includes(filter.toLowerCase())),[filter]);
  return <StoreShell><main className="mx-auto max-w-7xl px-4 py-10 sm:px-6"><p className="text-center text-[10px] font-semibold uppercase text-primary">The whole wardrobe</p><h1 className="mt-2 text-center font-display text-4xl sm:text-6xl">Shop all</h1><div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-y border-border py-4 sm:flex"><div className="flex min-w-0 gap-2 overflow-x-auto">{["","Sarees","Blouses","Co-ords","Silk","Cotton","Linen"].map(f => <Button key={f||"all"} variant={filter===f?"default":"outline"} size="sm" onClick={()=>setFilter(f)}>{f||"All"}</Button>)}</div><div className="flex shrink-0"><Button variant="ghost" size="icon" onClick={()=>setGrid(true)} aria-label="Grid view"><Grid2X2/></Button><Button variant="ghost" size="icon" onClick={()=>setGrid(false)} aria-label="List view"><Rows3/></Button></div></div><p className="py-5 text-xs text-muted-foreground">{shown.length} pieces</p><div className={grid?"grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-4 sm:gap-5":"grid gap-5 sm:grid-cols-2"}>{shown.map(p=><ProductCard key={p.slug} product={p}/>)}</div></main></StoreShell>
}

export function ProductPage({slug}:{slug:string}) {
 const product=products.find(p=>p.slug===slug); const [size,setSize]=useState("M"); const [qty,setQty]=useState(1); const [message,setMessage]=useState("");
 if (!product) return <InfoPage title="Piece not found" eyebrow="Oh, stitch"><p>This piece has wandered off. Browse the collection to find another favourite.</p></InfoPage>;
 const add=()=>{const cart=readLocal<CartLine[]>("vastra-cart",[]); const existing=cart.find(l=>l.slug===product.slug&&l.size===size); const next=existing?cart.map(l=>l===existing?{...l,quantity:l.quantity+qty}:l):[...cart,{...product,quantity:qty,size}]; window.localStorage.setItem("vastra-cart",JSON.stringify(next)); setMessage("Added to your bag"); window.dispatchEvent(new Event("vastra-cart-updated"));};
 return <StoreShell><main className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14"><div className="grid grid-cols-2 gap-2"><img src={product.image} alt={product.name} className="col-span-2 w-full object-cover"/><img src={product.image} alt="Back detail" className="w-full object-cover"/><img src={product.image} alt="Textile detail" className="w-full object-cover"/></div><div className="lg:sticky lg:top-28 lg:self-start"><p className="text-[10px] font-semibold uppercase text-primary">{product.category}</p><h1 className="mt-2 font-display text-4xl">{product.name}</h1><p className="mt-3 text-lg">{money(product.price)}</p><p className="mt-2 text-xs text-muted-foreground">Inclusive of all taxes</p><div className="mt-8 flex items-center justify-between"><span className="text-xs font-semibold uppercase">Choose size</span><Link to="/size-guide" className="text-xs underline">Size guide</Link></div><div className="mt-3 grid grid-cols-5 gap-2">{["XS","S","M","L","XL"].map(s=><Button key={s} variant={size===s?"default":"outline"} onClick={()=>setSize(s)}>{s}</Button>)}</div><div className="mt-6 flex gap-3"><div className="flex h-12 items-center border border-border"><Button variant="ghost" size="icon" onClick={()=>setQty(Math.max(1,qty-1))}><Minus/></Button><span className="w-8 text-center text-sm">{qty}</span><Button variant="ghost" size="icon" onClick={()=>setQty(qty+1)}><Plus/></Button></div><Button onClick={add} className="h-12 flex-1 uppercase">Add to bag</Button></div>{message&&<p className="mt-3 text-center text-xs font-semibold text-primary">{message}</p>}<p className="mt-8 text-sm leading-7 text-muted-foreground">A soft, easy drape with craft in every thread. Made in small batches by artisan partners and finished by hand.</p>{["Details & care","Delivery & returns","Our craft promise"].map(x=><div key={x} className="flex items-center justify-between border-b border-border py-5 text-sm font-semibold">{x}<ChevronDown className="h-4 w-4"/></div>)}</div></main><ProductSection title="Complete the look" eyebrow="You may also love" items={products.filter(p=>p.slug!==product.slug).slice(0,4)}/></StoreShell>
}

export function InfoPage({title,eyebrow,children}:{title:string;eyebrow:string;children:React.ReactNode}) { return <StoreShell><main className="mx-auto max-w-3xl px-5 py-16 sm:py-24"><p className="text-center text-[10px] font-semibold uppercase text-primary">{eyebrow}</p><h1 className="mt-3 text-center font-display text-5xl sm:text-7xl">{title}</h1><div className="prose-store mt-12">{children}</div></main></StoreShell> }