
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, Play, X, Maximize2,
  Menu as MenuIcon, MapPin, Clock3, Utensils,
  ShoppingBag, Truck, ChefHat, ChevronLeft,
  ChevronRight
} from "lucide-react";
import { cafeConfig, menuPages } from "./config";

const reveal = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65 }
  }
};

// Recognizable social platform icons
function BrandIcon({ brand }: { brand: string }) {
  if (brand === "WhatsApp") {
    return (
      <svg viewBox="0 0 32 32" fill="currentColor">
        <path d="M16 3A13 13 0 0 0 4.8 22.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.5a10.5 10.5 0 0 1-5.3-1.4l-.4-.2-3.9 1 1-3.8-.2-.4A10.5 10.5 0 1 1 16 26.5Zm5.8-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2l-1 1.2c-.2.2-.4.3-.7.1a8.7 8.7 0 0 1-2.6-1.6 9.5 9.5 0 0 1-1.8-2.2c-.2-.3 0-.5.1-.7l.6-.6c.2-.2.2-.4.3-.6s0-.4 0-.6-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.2 3.3 1.4 3.5 2.5 3.8 5.9 5.2c.8.3 1.4.5 1.9.6.8.2 1.5.2 2.1.1.7-.1 1.9-.8 2.1-1.5.3-.7.3-1.3.2-1.5s-.3-.2-.6-.4Z"/>
      </svg>
    );
  }

  if (brand === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.2"/>
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2.2"/>
        <circle cx="17.7" cy="6.5" r="1.3" fill="currentColor"/>
      </svg>
    );
  }

  // TikTok
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.6 3c.2 2 1.3 3.2 3.4 3.3v3.2a8.1 8.1 0 0 1-3.4-.9v6.6c0 3.4-2.7 5.8-6.1 5.8a5.5 5.5 0 0 1-5.7-5.5c0-3.5 3.1-6 6.6-5.5v3.4c-1.6-.5-3.2.4-3.2 2.1 0 1.2.9 2.1 2.2 2.1 1.4 0 2.5-.9 2.5-2.8V3h3.7Z"/>
    </svg>
  );
}

const socials = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${cafeConfig.whatsapp}`,
    cls: "whatsapp",
    description: "Chat with us and place your order",
    handle: "Order & enquiries"
  },
  {
    label: "Instagram",
    href: cafeConfig.instagram,
    cls: "instagram",
    description: "Discover our latest food creations",
    handle: "Follow our journey"
  },
  {
    label: "TikTok",
    href: cafeConfig.tiktok,
    cls: "tiktok",
    description: "Watch our cafe moments and videos",
    handle: "Watch & explore"
  }
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [menuPreview, setMenuPreview] = useState<number | null>(null);

  const [selectedCafeVideo, setSelectedCafeVideo] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const nav = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Menu", "#menu"],
    ["Videos", "#videos"],
    ["Contact", "#contact"]
  ];

  const waLink = `https://wa.me/${cafeConfig.whatsapp}?text=${encodeURIComponent(
    "Hello Roadside Cafe! I would like to place an order."
  )}`;

  return (
    <div className="site-shell">

      {/* HEADER */}
      <header className="topbar">
       <a className="brand" href="#home">
  <img className="brand-logo" src="/media/logo.png" alt="Roadside Cafe Logo"/>
  <span>ROADSIDE<small>CAFE</small></span>
</a>

        <nav className="desktop-nav">
          {nav.map(([label, href], i) => (
            <a className={i === 0 ? "active" : ""} href={href} key={label}>
              {label}
            </a>
          ))}
        </nav>

        <div className="top-actions">
          <a className="button button-small" href={waLink} target="_blank" rel="noreferrer">
            Order Now <ArrowUpRight size={16}/>
          </a>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          <MenuIcon/>
        </button>
      </header>

      {mobileOpen && (
        <nav className="mobile-nav">
          {nav.map(([label, href]) => (
            <a onClick={() => setMobileOpen(false)} href={href} key={label}>
              {label}
            </a>
          ))}
          <a href={waLink} target="_blank" rel="noreferrer">
            Order Now
          </a>
        </nav>
      )}

      <main>

        {/* HOME */}
        <section className="hero" id="home">
          <div className="hero-shade"/>
          <div className="hero-content">
            <motion.div initial="hidden" animate="visible" variants={reveal}>
              <span className="eyebrow eyebrow-orange">
                WELCOME TO ROADSIDE CAFE
              </span>
              <h1>GOOD FOOD.<br/><em>GREAT MOMENTS.</em></h1>
              <p>
                Every craving deserves something special. Welcome to
                Roadside Cafe, where great flavours bring people together.
              </p>
              <div className="hero-buttons">
                <a className="button" href="#menu">
                  Explore Our Menu <ArrowRight size={17}/>
                </a>
                <a className="button button-outline" href={waLink} target="_blank" rel="noreferrer">
                  Order Now <ArrowUpRight size={17}/>
                </a>
              </div>
            </motion.div>
          </div>
          <div className="hero-stamp">GOOD<br/>FOOD<br/><span>GOOD MOOD</span></div>
        </section>

        {/* ABOUT */}
        <section className="about section-cream section-pad" id="about">
          <motion.div className="about-photo photo-frame" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}>
            <img src="/media/cafe pic/cafe.jpg" alt="Restaurant interior"/>
            <span className="photo-tag">A PLACE TO GATHER</span>
          </motion.div>

          <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{once:true}} variants={reveal}>
            <span className="eyebrow">A LITTLE ABOUT US</span>
            <h2>MORE THAN<br/><em>JUST A CAFE.</em></h2>
            <p>
              At Roadside Cafe, we believe great food is about more than
              just taste. It's about bringing people together, sharing
              laughter and creating moments worth remembering.
            </p>
            <a className="text-link" href="#philosophy">
              Discover our story <ArrowRight size={17}/>
            </a>
          </motion.div>
          <div className="about-script">Good food.<br/>Good people.<br/><em>Good times.</em></div>
        </section>

        {/* PHILOSOPHY */}
        <section className="philosophy section-dark section-pad" id="philosophy">
          <div className="philosophy-icon"><ChefHat size={58}/></div>
          <div>
            <span className="eyebrow eyebrow-orange">WHAT WE BELIEVE</span>
            <h2>GOOD FOOD.<br/><em>HONEST FLAVOUR.</em></h2>
          </div>
          <p>
            Our philosophy is simple: serve food that makes people happy.
            We believe in quality, freshness and the little details that
            turn an ordinary meal into something special.
          </p>
        </section>

        {/* DINING */}
        <section className="dining section-cream section-pad">
          <div className="dining-copy">
            <span className="eyebrow">MAKE YOURSELF AT HOME</span>
            <h2>A PLACE FOR<br/><em>EVERY CRAVING.</em></h2>
            <p>
              Whether you're catching up with friends, enjoying a family
              meal or simply satisfying your favourite food cravings,
              Roadside Cafe is the place to be.
            </p>
          </div>

          <div className="service-list">
            <div className="service">
              <span><Utensils/></span>
              <b>Dine-In</b>
              <small>Stay a little longer</small>
            </div>
            <div className="service">
              <span><ShoppingBag/></span>
              <b>Takeaway</b>
              <small>Your favourites to go</small>
            </div>
            <div className="service">
              <span><Truck/></span>
              <b>Home Delivery</b>
              <small>Goodness at your door</small>
            </div>
          </div>
          <div className="dining-food" role="img" aria-label="Food"/>
        </section>

        {/* MENU */}
        <section className="menu-section section-dark section-pad" id="menu">
          <div className="section-heading">
            <div>
              <span className="eyebrow eyebrow-orange">FRESH FROM OUR KITCHEN</span>
              <h2>EXPLORE OUR <em>MENU.</em></h2>
            </div>
            <p>A little something for every appetite.<br/>Find your next favourite.</p>
          </div>

          <div className="menu-intro">
            <span className="menu-intro-mark"><ChefHat size={22}/></span>
            <p>Explore our complete menu through four beautifully presented pages.</p>
          </div>

          <div className="menu-pages-grid">
            {menuPages.map((page, i) => (
              <button
                className="menu-page-card"
                key={page.image}
                onClick={() => setMenuPreview(i)}
              >
                <span className="menu-page-image">
                  <img
                    src={page.image}
                    alt={page.title}
                    onError={e => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <span className="menu-page-placeholder">
                    <ChefHat size={30}/>
                    <b>ADD MENU PAGE {String(i + 1).padStart(2, "0")}</b>
                  </span>
                </span>
                <span className="menu-page-caption">
                  <b>{page.title}</b>
                  <span>View menu <ArrowUpRight size={15}/></span>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* OWNER */}
        <section className="owner section-cream section-pad" id="owner">
          <div className="owner-copy">
            <span className="eyebrow">A PERSONAL NOTE</span>
            <h2>A MESSAGE<br/><em>FROM THE OWNER.</em></h2>
            <p>
              Roadside Cafe started with a simple vision: to create a
              place where people could enjoy delicious food, feel at home
              and make beautiful memories.
            </p>
            <p>
              For us, it's never just about serving a meal. It's about
              welcoming every guest with warmth, putting passion into
              everything we prepare and making every visit worth coming back for.
            </p>
            <p>
              Thank you for being part of our journey. We look forward
              to welcoming you to Roadside Cafe.
            </p>
            <strong>— The Roadside Cafe Family</strong>
          </div>

          <button className="video-feature" onClick={() => setVideoOpen(true)}>
            <img
              src="/media/owner/owner-thumbnail.jpg"
              alt="Roadside Cafe Owner"
              className="owner-thumbnail-image"
            />
            <span className="video-overlay"/>
            <span className="video-play"><Play fill="currentColor" size={27}/></span>
            <span className="video-label">
              MEET THE OWNER
              <small>OUR STORY, IN THEIR WORDS</small>
            </span>
          </button>
        </section>

        {/* CAFE VIDEOS */}
        <section className="videos section-dark section-pad" id="videos">
          <div className="section-heading">
            <div>
              <span className="eyebrow eyebrow-orange">A TASTE OF THE ATMOSPHERE</span>
              <h2>TAKE A LOOK <em>INSIDE.</em></h2>
            </div>
            <p>
              Food, people and little moments
              <br/>
              that make Roadside Cafe special.
            </p>
          </div>

          <div className="video-grid">
            {cafeConfig.cafeVideos.map(v => (
              <div className="video-tile" key={v.src}>
                <div className="cafe-video-frame">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={v.poster || undefined}
                  >
                    <source src={v.src}/>
                  </video>

                  <button
                    className="cafe-video-expand"
                    type="button"
                    aria-label={`Enlarge ${v.title}`}
                    onClick={() =>
                      setSelectedCafeVideo({
                        src: v.src,
                        title: v.title
                      })
                    }
                  >
                    <Maximize2 size={18}/>
                  </button>
                </div>

                <span>{v.title}</span>
              </div>
            ))}
          </div>
        </section>

        {/* SOCIAL MEDIA */}
        <section className="social-section section-cream section-pad" id="contact">

          <motion.div
            className="social-intro"
            initial="hidden"
            whileInView="visible"
            viewport={{once:true}}
            variants={reveal}
          >
            <span className="eyebrow">LET'S KEEP IN TOUCH</span>
            <h2>STAY CONNECTED.<br/><em>STAY INSPIRED.</em></h2>
            <p>
              Follow Roadside Cafe and stay connected with our latest
              food creations, special moments and everything happening
              at your favourite spot.
            </p>
            <span className="social-location">
              <MapPin size={17}/> Gojra, Punjab, Pakistan
            </span>
          </motion.div>

          <div className="social-cards">
            {socials.map((social, i) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-card ${social.cls}`}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once:true}}
                transition={{delay: i * 0.1, duration: 0.4}}
              >
                <span className="social-brand-icon">
                  <BrandIcon brand={social.label}/>
                </span>

                <span className="social-card-content">
                  <strong>{social.label}</strong>
                  <small>{social.description}</small>
                  <span className="social-handle">{social.handle}</span>
                </span>

                <span className="social-arrow">
                  <ArrowUpRight size={21}/>
                </span>
              </motion.a>
            ))}
          </div>
        </section>

      </main>

     
{/* FOOTER */}
<footer className="footer">
  <div className="footer-main">
    <div className="footer-brand-section">
      <a className="brand footer-brand" href="#home">
  <img className="brand-logo footer-logo" src="/media/logo.png" alt="Roadside Cafe Logo"/>
  <span>ROADSIDE<small>CAFE</small></span>
</a>
      <p className="footer-description">
        Good food, great moments. Experience the taste,
        warmth and hospitality of Roadside Cafe.
      </p>
    </div>

    <div className="footer-column">
      <h3>Visit Us</h3>
      <div className="footer-info">
        <span><MapPin size={17}/> {cafeConfig.locationText}</span>
        <span><Clock3 size={17}/> {cafeConfig.openingHours}</span>
      </div>
    </div>

    <div className="footer-column">
      <h3>Quick Links</h3>
      <div className="footer-links">
        {nav.map(([label, href]) => (
          <a href={href} key={label}>{label}</a>
        ))}
      </div>
    </div>

    <div className="footer-column footer-connect">
      <h3>Stay Connected</h3>
      <p>Follow us and stay updated with the latest from Roadside Cafe.</p>
      <div className="footer-social">
        {socials.map(s => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
          >
            <BrandIcon brand={s.label}/>
          </a>
        ))}
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <span>© {new Date().getFullYear()} Roadside Cafe. All rights reserved.</span>
    <span>GOOD FOOD. GREAT MOMENTS.</span>
  </div>
</footer>


      {/* OWNER VIDEO MODAL */}
      {videoOpen && (
        <div className="modal-backdrop" onClick={() => setVideoOpen(false)}>
          <div className="video-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setVideoOpen(false)}>
              <X/>
            </button>
            <video controls autoPlay playsInline>
              <source src={cafeConfig.ownerVideo}/>
            </video>
          </div>
        </div>
      )}

      {/* CAFE VIDEO ENLARGE MODAL */}
      {selectedCafeVideo && (
        <div
          className="modal-backdrop cafe-video-backdrop"
          onClick={() => setSelectedCafeVideo(null)}
        >
          <div
            className="cafe-video-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedCafeVideo(null)}
              aria-label="Close video"
            >
              <X/>
            </button>

            <video
              key={selectedCafeVideo.src}
              controls
              autoPlay
              playsInline
            >
              <source src={selectedCafeVideo.src}/>
            </video>

            <p>{selectedCafeVideo.title}</p>
          </div>
        </div>
      )}

      {/* MENU IMAGE PREVIEW */}
      {menuPreview !== null && (
        <div className="modal-backdrop" onClick={() => setMenuPreview(null)}>
          <div className="menu-preview-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setMenuPreview(null)}>
              <X/>
            </button>

            <button
              className="preview-arrow preview-left"
              onClick={() => setMenuPreview((menuPreview + menuPages.length - 1) % menuPages.length)}
            >
              <ChevronLeft/>
            </button>

            <img src={menuPages[menuPreview].image} alt={menuPages[menuPreview].title}/>

            <button
              className="preview-arrow preview-right"
              onClick={() => setMenuPreview((menuPreview + 1) % menuPages.length)}
            >
              <ChevronRight/>
            </button>
            <span>{menuPages[menuPreview].title} · {menuPreview + 1} / {menuPages.length}</span>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
