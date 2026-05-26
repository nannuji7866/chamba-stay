import * as React from 'react';
import { SearchHeader } from './SearchHeader';
import { BottomNav } from './BottomNav';
import { Tent, Home, Waves, Landmark, Trees, Mountain } from 'lucide-react';

// --- Constants & Types ---

const INTER = "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', sans-serif";
const CATEGORIES = [{
  id: 'cottages',
  label: 'Cottages',
  icon: Home
}, {
  id: 'luxury',
  label: 'Luxury',
  icon: Landmark
}, {
  id: 'riverfront',
  label: 'Riverfront',
  icon: Waves
}, {
  id: 'homestays',
  label: 'Homestays',
  icon: Trees
}, {
  id: 'camping',
  label: 'Camping',
  icon: Tent
}, {
  id: 'mountain',
  label: 'Mountain View',
  icon: Mountain
}];
interface FeaturedProperty {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  tags: [string, string];
}
const FEATURED_PROPERTIES: FeaturedProperty[] = [{
  id: 'fp-1',
  image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=900&auto=format&fit=crop',
  title: 'Alpine Woodhouse',
  subtitle: 'Khajjiar Road',
  description: 'A handcrafted wooden retreat nestled in ancient deodar forests with panoramic Himalayan views.',
  price: '₹5,500/night',
  tags: ['Luxury Stay', '2 Day stay']
}, {
  id: 'fp-2',
  image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=900&auto=format&fit=crop',
  title: 'Ravi River Cottage',
  subtitle: 'Sahoo Village',
  description: "Stone-and-timber cottage steps from the Ravi, where the river's sound lulls you to sleep at dusk.",
  price: '₹3,800/night',
  tags: ['Riverfront', '3 Day stay']
}, {
  id: 'fp-3',
  image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=900&auto=format&fit=crop',
  title: 'Chamba Hilltop',
  subtitle: 'Chowari Heights',
  description: 'Perched 2,200m above sea level — sweeping valley vistas, warm fireplace, and cloud-level silence.',
  price: '₹7,200/night',
  tags: ['Top Rated', '5 Day stay']
}, {
  id: 'fp-4',
  image: 'https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=900&auto=format&fit=crop',
  title: 'Deodar Forest Lodge',
  subtitle: 'Bharmaur Road',
  description: 'An intimate forest lodge surrounded by centuries-old cedar trees and the scent of wild pine resin.',
  price: '₹4,500/night',
  tags: ['Nature Stay', '4 Day stay']
}];
interface ListingProperty {
  id: string;
  images: string[];
  name: string;
  price: string;
  description: string;
  tags: [string, string];
}
const LISTING_PROPERTIES: ListingProperty[] = [{
  id: 'lp-1',
  images: ['https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop'],
  name: 'Alpine Woodhouse',
  price: '₹5,500',
  description: "A serene cedar retreat above the Ravi valley. The kind of stillness you've been searching for.",
  tags: ['Top Pick', 'Luxury Stay']
}, {
  id: 'lp-2',
  images: ['https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop'],
  name: 'Ravi River Cottage',
  price: '₹3,800',
  description: 'Wake up to the sound of the Ravi river. Rustic comfort meets Himalayan calm.',
  tags: ['Riverfront', '3 Nights min']
}, {
  id: 'lp-3',
  images: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop'],
  name: 'Chamba Hilltop Retreat',
  price: '₹7,200',
  description: 'Panoramic views of snow-capped peaks from your private deck. Pure Himachal.',
  tags: ['Top Rated', 'Mountain View']
}, {
  id: 'lp-4',
  images: ['https://images.unsplash.com/photo-1542401886-65d6c61db217?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop'],
  name: 'Deodar Forest Lodge',
  price: '₹4,500',
  description: 'Hidden in a deodar forest, this lodge offers silence, stars, and solitude.',
  tags: ['Nature Stay', 'Forest View']
}, {
  id: 'lp-5',
  images: ['https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?q=80&w=800&auto=format&fit=crop'],
  name: 'Bhuri Singh Palace View',
  price: '₹2,800',
  description: "Steps from Chamba's heritage core. History, culture, and comfort in one stay.",
  tags: ['Heritage', 'City Centre']
}, {
  id: 'lp-6',
  images: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1537905569824-f89f14cceb68?q=80&w=800&auto=format&fit=crop', 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop'],
  name: 'Chamunda Devi Retreat',
  price: '₹3,200',
  description: 'A peaceful stay near the sacred Chamunda temple with valley views.',
  tags: ['Spiritual', 'Valley View']
}];

// --- Sub-components ---

const CategoryPicker: React.FC<{
  activeId: string;
  onSelect: (id: string) => void;
}> = ({
  activeId,
  onSelect
}) => {
  return <div style={{
    display: 'flex',
    flexDirection: 'row',
    overflowX: 'scroll',
    scrollSnapType: 'x mandatory',
    WebkitOverflowScrolling: 'touch' as React.CSSProperties['WebkitOverflowScrolling'],
    scrollbarWidth: 'none',
    msOverflowStyle: 'none',
    gap: '16px',
    paddingLeft: '20px',
    paddingRight: '20px',
    paddingTop: '16px',
    paddingBottom: '16px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #F2F2F7',
    flexWrap: 'nowrap'
  }} className="hide-scrollbar">
      {CATEGORIES.map(category => {
      const Icon = category.icon;
      const isActive = activeId === category.id;
      return <button key={category.id} onClick={() => onSelect(category.id)} style={{
        scrollSnapAlign: 'start',
        flexShrink: 0,
        width: 'calc(25% - 12px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        outline: 'none'
      }}>
            <div style={{
          width: '56px',
          height: '56px',
          borderRadius: '16px',
          background: isActive ? '#1C1C1E' : '#F2F2F7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 0.25s ease'
        }}>
              <Icon size={22} strokeWidth={2} style={{
            color: isActive ? '#FFFFFF' : '#3A3A3C',
            transition: 'color 0.25s ease',
            display: 'block'
          }} />
            </div>
            <span style={{
          fontFamily: INTER,
          fontSize: '12px',
          fontWeight: isActive ? 500 : 400,
          color: isActive ? '#1C1C1E' : '#3A3A3C',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          lineHeight: 1.4,
          letterSpacing: '0.1px',
          transition: 'color 0.25s ease, font-weight 0.25s ease'
        }}>
              {category.label}
            </span>
          </button>;
    })}
    </div>;
};
const HeroHeadline: React.FC = () => {
  return <div style={{
    paddingLeft: '20px',
    paddingRight: '20px',
    paddingTop: '20px',
    paddingBottom: '4px'
  }}>
      <h1 style={{
      fontFamily: INTER,
      fontSize: '26px',
      lineHeight: 1.25,
      letterSpacing: '-0.4px',
      margin: 0,
      color: '#1C1C1E'
    }}>
        <span style={{
        fontWeight: 300
      }}>Discover </span>
        <span style={{
        color: "#31010b",
        fontStyle: "normal",
        fontWeight: "700"
      }}>Chamba</span>
        <br />
        <span style={{
        fontWeight: 300
      }}>Stays &amp; Retreats</span>
      </h1>
    </div>;
};
const FeaturedCarousel: React.FC = () => {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const cardWidth = el.scrollWidth / FEATURED_PROPERTIES.length;
      const index = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.max(0, Math.min(index, FEATURED_PROPERTIES.length - 1)));
    };
    el.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);
  return <section style={{
    marginTop: '24px'
  }}>
      {/* Section Header */}
      <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft: '20px',
      paddingRight: '20px',
      marginBottom: '16px'
    }}>
        <h2 style={{
        fontFamily: INTER,
        fontSize: '17px',
        fontWeight: 500,
        color: '#1C1C1E',
        letterSpacing: '-0.1px',
        lineHeight: 1.3,
        margin: 0
      }}>
          Featured Properties
        </h2>
        <button style={{
        fontFamily: INTER,
        fontSize: '13px',
        fontWeight: 400,
        color: '#FF385C',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer'
      }}>
          See all
        </button>
      </div>

      {/* Carousel Track */}
      <div ref={scrollRef} style={{
      display: 'flex',
      overflowX: 'scroll',
      scrollSnapType: 'x mandatory',
      scrollBehavior: 'smooth',
      gap: '14px',
      paddingLeft: '20px',
      paddingRight: '20px',
      paddingBottom: '4px',
      msOverflowStyle: 'none',
      scrollbarWidth: 'none',
      WebkitOverflowScrolling: 'touch'
    }} className="hide-scrollbar">
        {FEATURED_PROPERTIES.map((property, index) => {
        const isAdjacent = index !== activeIndex;
        const titleLength = property.title.length;
        const cardTitleSize = titleLength > 14 ? '19px' : '22px';
        return <div key={property.id} style={{
          scrollSnapAlign: 'center',
          flexShrink: 0,
          width: 'calc(88vw)',
          maxWidth: '380px',
          height: '440px',
          borderRadius: '28px',
          overflow: 'hidden',
          position: 'relative',
          boxShadow: '0 12px 40px rgba(0,0,0,0.22), 0 4px 12px rgba(0,0,0,0.12)',
          transform: isAdjacent ? 'scale(0.94)' : 'scale(1)',
          transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
          cursor: 'pointer'
        }}>
              <img src={property.image} alt={property.title} style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            position: 'absolute',
            top: 0,
            left: 0
          }} />
              <div aria-hidden="true" style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to bottom, transparent 45%, rgba(0,0,0,0.72) 100%)',
            pointerEvents: 'none'
          }} />
              <div style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            borderRadius: '20px',
            padding: '6px 12px',
            border: '1px solid rgba(255,255,255,0.24)'
          }}>
                <span style={{
              fontFamily: INTER,
              fontSize: '13px',
              fontWeight: 600,
              color: '#FFFFFF',
              letterSpacing: '-0.1px',
              lineHeight: 1.2
            }}>
                  {property.price}
                </span>
              </div>
              <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: 0
          }}>
                <h3 style={{
              fontFamily: INTER,
              fontSize: cardTitleSize,
              fontWeight: 600,
              color: '#FFFFFF',
              letterSpacing: '-0.3px',
              lineHeight: 1.2,
              margin: 0,
              translate: "0px 7px"
            }}>
                  {property.title}
                </h3>
                <p style={{
              fontFamily: INTER,
              fontSize: '12px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.62)',
              marginTop: '3px',
              marginBottom: 0,
              letterSpacing: '0.1px',
              lineHeight: 1.4,
              textTransform: 'uppercase',
              translate: "0px 12.2px"
            }}>
                  {property.subtitle}
                </p>
                <p style={{
              fontFamily: INTER,
              fontSize: '13px',
              fontWeight: 400,
              color: 'rgba(255,255,255,0.80)',
              marginTop: '6px',
              marginBottom: 0,
              lineHeight: 1.5,
              letterSpacing: '0px',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              translate: "0px 8.41px"
            }}>
                  {property.description}
                </p>
                <div style={{
              display: 'flex',
              gap: '8px',
              marginTop: '10px',
              flexWrap: 'nowrap',
              translate: "0px 6.41px"
            }}>
                  {property.tags.map(tag => <span key={tag} style={{
                background: 'rgba(255,255,255,0.18)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.22)',
                borderRadius: '20px',
                padding: '4px 10px',
                fontFamily: INTER,
                fontSize: '11px',
                fontWeight: 400,
                color: '#FFFFFF',
                letterSpacing: '0.1px',
                lineHeight: 1.4,
                whiteSpace: 'nowrap'
              }}>
                      {tag}
                    </span>)}
                </div>
                <button style={{
              width: '100%',
              height: '46px',
              background: '#FFFFFF',
              color: '#1C1C1E',
              fontFamily: INTER,
              fontSize: '14px',
              fontWeight: 500,
              border: 'none',
              borderRadius: '14px',
              marginTop: '14px',
              cursor: 'pointer',
              boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
              letterSpacing: '-0.1px',
              flexShrink: 0
            }}>
                  Reserve
                </button>
              </div>
            </div>;
      })}
      </div>

      {/* Dot Indicators */}
      <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '6px',
      marginTop: '14px'
    }}>
        {FEATURED_PROPERTIES.map((property, index) => <div key={property.id} style={{
        width: activeIndex === index ? '18px' : '6px',
        height: '6px',
        borderRadius: '3px',
        background: activeIndex === index ? '#1C1C1E' : 'rgba(0,0,0,0.2)',
        transition: 'all 0.3s ease',
        flexShrink: 0
      }} />)}
      </div>
    </section>;
};

// --- Property Listing Card — exact reference match ---

const PropertyListingCard: React.FC<{
  property: ListingProperty;
}> = ({
  property
}) => {
  const [activeImg, setActiveImg] = React.useState(0);
  const imgScrollRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = imgScrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      const imgWidth = el.clientWidth;
      const index = Math.round(el.scrollLeft / imgWidth);
      setActiveImg(Math.max(0, Math.min(index, property.images.length - 1)));
    };
    el.addEventListener('scroll', handleScroll, {
      passive: true
    });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [property.images.length]);
  return <div style={{
    background: '#FFFFFF',
    borderRadius: '24px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.10), 0 2px 8px rgba(0,0,0,0.06)',
    padding: '10px 10px 16px 10px',
    margin: '0 20px',
    cursor: 'pointer'
  }}>
    {/* Image strip — scroll snaps per-image */}
    <div ref={imgScrollRef} style={{
      display: 'flex',
      overflowX: 'scroll',
      scrollSnapType: 'x mandatory',
      scrollBehavior: 'smooth',
      scrollbarWidth: 'none',
      msOverflowStyle: 'none',
      borderRadius: '18px',
      height: '220px',
      WebkitOverflowScrolling: 'touch'
    }} className="hide-scrollbar">
      {property.images.map((src, i) => <img key={`${property.id}-img-${i}`} src={src} alt={`${property.name} photo ${i + 1}`} style={{
        flexShrink: 0,
        width: '100%',
        height: '220px',
        objectFit: 'cover',
        scrollSnapAlign: 'start',
        borderRadius: '18px',
        display: 'block'
      }} />)}
    </div>

    {/* Dot indicators — circles, not pills */}
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '5px',
      marginTop: '10px'
    }}>
      {property.images.map((_, i) => <div key={`${property.id}-dot-${i}`} style={{
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: activeImg === i ? '#1C1C1E' : 'rgba(0,0,0,0.20)',
        transition: 'background 0.25s ease',
        flexShrink: 0
      }} />)}
    </div>

    {/* Card body */}
    <div style={{
      padding: '4px 6px 0 6px'
    }}>

      {/* Row 1: Name + Price badge */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '12px',
        gap: '10px'
      }}>
        <h3 style={{
          fontFamily: INTER,
          fontSize: '18px',
          fontWeight: 600,
          color: '#1C1C1E',
          letterSpacing: '-0.2px',
          lineHeight: 1.2,
          margin: 0,
          flex: 1,
          minWidth: 0,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}>{property.name}</h3>
        <div style={{
          background: '#1C1C1E',
          borderRadius: '20px',
          padding: '5px 12px',
          flexShrink: 0
        }}>
          <span style={{
            fontFamily: INTER,
            fontSize: '12px',
            fontWeight: 500,
            color: '#FFFFFF',
            lineHeight: 1.3,
            letterSpacing: '-0.1px',
            whiteSpace: 'nowrap'
          }}>{property.price}</span>
        </div>
      </div>

      {/* Row 2: Description — max 2 lines */}
      <p style={{
        fontFamily: INTER,
        fontSize: '13px',
        fontWeight: 400,
        color: '#6B6B6B',
        lineHeight: 1.55,
        marginTop: '7px',
        marginBottom: 0,
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>{property.description}</p>

      {/* Row 3: Tag pills */}
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '8px',
        marginTop: '10px',
        flexWrap: 'nowrap'
      }}>
        {property.tags.map(tag => <span key={tag} style={{
          background: '#F2F2F7',
          color: '#3A3A3C',
          fontFamily: INTER,
          fontSize: '11px',
          fontWeight: 400,
          padding: '5px 12px',
          borderRadius: '20px',
          lineHeight: 1.4,
          letterSpacing: '0.1px',
          whiteSpace: 'nowrap'
        }}>{tag}</span>)}
      </div>

      {/* Row 4: CTA — deep navy, full width */}
      <button style={{
        width: '100%',
        height: '50px',
        background: 'linear-gradient(135deg, #2D6A4F 0%, #40916C 40%, #52B788 100%)',
        color: '#FFFFFF',
        fontFamily: INTER,
        fontSize: '15px',
        fontWeight: 500,
        border: '1px solid rgba(255,255,255,0.22)',
        borderRadius: '16px',
        marginTop: '14px',
        cursor: 'pointer',
        letterSpacing: '0.1px',
        display: 'block',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(64,145,108,0.45), inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1px 0 rgba(0,0,0,0.12)',
        textShadow: '0 1px 2px rgba(0,0,0,0.18)'
      }}>
        <div aria-hidden="true" style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          background: 'linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.00) 100%)',
          pointerEvents: 'none'
        }} />
        <span>Book Now</span>
      </button>
    </div>
  </div>;
};

// --- Property Listings Section ---

const PropertyListings: React.FC = () => {
  return <section style={{
    marginTop: '32px'
  }}>
      {/* Section Header */}
      <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft: '20px',
      paddingRight: '20px',
      marginBottom: '18px'
    }}>
        <h2 style={{
        fontFamily: INTER,
        fontSize: '17px',
        fontWeight: 500,
        color: '#1C1C1E',
        letterSpacing: '-0.1px',
        lineHeight: 1.3,
        margin: 0
      }}>
          All Properties
        </h2>
        <button style={{
        fontFamily: INTER,
        fontSize: '13px',
        fontWeight: 400,
        color: '#FF385C',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer'
      }}>
          See all
        </button>
      </div>

      {/* Card list */}
      <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '28px',
      paddingTop: '16px',
      paddingBottom: '110px'
    }}>
        {LISTING_PROPERTIES.map(property => <PropertyListingCard key={property.id} property={property} />)}
      </div>
    </section>;
};

// --- Main Component ---

export const ExploreScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState('cottages');
  return <div className="min-h-screen bg-white pb-28">
      {/* Fixed Search Header */}
      <SearchHeader placeholder="Chamba stays" className="sticky top-0 z-50 border-none shadow-none" />

      {/* Hero Headline */}
      <HeroHeadline />

      {/* Categories */}
      <div className="sticky top-[140px] z-40">
        <CategoryPicker activeId={activeCategory} onSelect={setActiveCategory} />
      </div>

      {/* Main Content Area */}
      <main style={{
      paddingTop: '8px'
    }}>
        {/* Featured Properties Carousel */}
        <FeaturedCarousel />

        {/* Property Listings — new card design */}
        <PropertyListings />

        <div style={{
        height: '32px'
      }} />
      </main>

      {/* Fixed Bottom Navigation */}
      <BottomNav activeTab="explore" />
    </div>;
};