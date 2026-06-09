"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import { Coffee, Flame, Mountain, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="glass-elevated"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Experience",
          id: "#about",
        },
        {
          name: "Gallery",
          id: "#gallery",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="SONORA RD"
      button={{
        text: "Reserve Your Stay",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "cell-wave",
      }}
      title="Experience Colorado's Most Peaceful Escape"
      description="Nestled beneath the breathtaking peaks of Mt. Blanca, Sonora RD offers an extraordinary retreat where comfort, privacy, and natural beauty exist in perfect harmony."
      buttons={[
        {
          text: "Reserve Your Stay",
          href: "#contact",
        },
        {
          text: "Explore The Property",
          href: "#about",
        },
      ]}
      videoSrc="http://img.b2bpic.net/free-photo/people-relaxing-their-wooden-home_23-2151335828.jpg?_wi=1"
      imageAlt="Cinematic view of Mt. Blanca and luxury retreat"
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/people-relaxing-their-wooden-home_23-2151335828.jpg?_wi=2"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104578.jpg",
          alt: "Smiling diverse person",
        },
        {
          src: "http://img.b2bpic.net/free-photo/employee-working-with-trendy-clothes_482257-78860.jpg",
          alt: "Happy professional",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pretty-shy-woman-smiling-while-looking-away_273609-12420.jpg",
          alt: "Friendly face",
        },
        {
          src: "http://img.b2bpic.net/free-photo/relieved-happy-triumphing-attractive-european-woman-wearing-pink-knitted-sweater-yelling-yes_1258-229262.jpg",
          alt: "Joyful person",
        },
        {
          src: "http://img.b2bpic.net/free-photo/analysis-progress-management-organization-flow-chart_53876-167080.jpg",
          alt: "Content individual",
        },
      ]}
      avatarText="Over 100+ happy guests"
      marqueeItems={[
        {
          type: "text",
          text: "Unforgettable Colorado Retreat",
        },
        {
          type: "text",
          text: "Peaceful Mountain Sanctuary",
        },
        {
          type: "text",
          text: "Luxury Meets Wilderness",
        },
        {
          type: "text",
          text: "Breathtaking Mt. Blanca Views",
        },
        {
          type: "text",
          text: "Your Private Escape",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="auto"
      testimonials={[
        {
          id: "1",
          name: "Joyce V.",
          handle: "@joycev",
          testimonial: "It's quiet and very comfortable. A truly restorative experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/sad-man-looking-camera-sulking-feeling-distressed-standing-light-blue-background_1258-153245.jpg",
        },
        {
          id: "2",
          name: "George C.",
          handle: "@georgec",
          testimonial: "Awesome view of Mt. Blanca. The panorama is simply incredible.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/casual-businessman_1098-13382.jpg",
        },
        {
          id: "3",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "Wonderful escape! Every detail is thoughtfully designed for luxury.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-spending-time-together-beach_52683-87462.jpg",
        },
        {
          id: "4",
          name: "Emily R.",
          handle: "@emilyr",
          testimonial: "An extraordinary retreat, offering peace and solitude like no other.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-spectacular-woman-laughing-front_197531-19644.jpg",
        },
        {
          id: "5",
          name: "David L.",
          handle: "@davidl",
          testimonial: "The perfect escape from the city. I felt completely rejuvenated.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-hiker-with-positive-gesture_23-2147629457.jpg",
        },
      ]}
      showRating={true}
      title="Guest Reflections"
      description="Hear directly from our guests about their unparalleled experiences at Sonora RD, where peace, comfort, and breathtaking views await."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={true}
      heading={[
        {
          type: "text",
          content: "Discover a Different Pace of Life",
        },
      ]}
      description="At Sonora RD, mornings begin with golden mountain light and endless horizons. Spend your days exploring untouched landscapes, reconnecting with nature, and enjoying a level of tranquility that's increasingly rare. This is more than a destination. It's a return to what matters. Hidden within one of Colorado's most spectacular regions, Sonora RD was created for travelers seeking something increasingly rare: Space. Silence. And unforgettable beauty. Whether you're escaping for a weekend retreat, a family gathering, or a restorative getaway, every detail is designed to help you slow down and reconnect."
      imageSrc="http://img.b2bpic.net/free-photo/vertical-shot-mountains-covered-grass-blue-sky_181624-12565.jpg"
      imageAlt="Massive image of Mt. Blanca"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "views",
          title: "Unmatched Views",
          description: "Wake up to sweeping panoramas of Mt. Blanca and Colorado's most dramatic landscapes.",
          tag: "Nature's Canvas",
          imageSrc: "http://img.b2bpic.net/free-photo/highland-vegetation-modest-summer-unusually-beautiful-colors-blooms-autumn-before-cold-weather-blueberries-bright-red-coniferous-forest-green-orange-buk-mountains-sinie-fantastic-charm_146671-19050.jpg",
          imageAlt: "Panoramic mountain view from a luxury cabin",
        },
        {
          id: "privacy",
          title: "Absolute Privacy",
          description: "Experience true seclusion, far from crowds, noise, and distractions, in your private haven.",
          tag: "Secluded Serenity",
          imageSrc: "http://img.b2bpic.net/free-photo/rear-view-man-standing-grass-looking-lake_23-2147870182.jpg",
          imageAlt: "Secluded mountain cabin in a forest",
        },
        {
          id: "comfort",
          title: "Exceptional Comfort",
          description: "Thoughtfully designed accommodations that blend rustic authenticity with modern luxury.",
          tag: "Refined Living",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-holding-book_23-2149141904.jpg",
          imageAlt: "Luxury cabin interior with rustic and modern design",
        },
      ]}
      title="Your Mountain Sanctuary Awaits"
      description="Experience the unique blend of natural splendor and refined comfort that defines Sonora RD."
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={true}
      products={[
        {
          id: "image-1",
          name: "Sunset over Mt. Blanca",
          price: "",
          variant: "Golden Hour",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-skyscape-daytime_23-2149265550.jpg",
          imageAlt: "Mt. Blanca sunset with dramatic sky colors",
        },
        {
          id: "image-2",
          name: "Starry Night Skies",
          price: "",
          variant: "Cosmic Display",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-sitting-logs-near-campfire-mountains-sky-full-stars_651396-3451.jpg",
          imageAlt: "Starry night sky over mountains",
        },
        {
          id: "image-3",
          name: "Luxury Interiors",
          price: "",
          variant: "Elegant Comfort",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-timber-house-interior-with-wooden-decor-furnishings_23-2151263583.jpg",
          imageAlt: "Luxury cabin interior with cozy living room",
        },
        {
          id: "image-4",
          name: "Wildlife Encounters",
          price: "",
          variant: "Natural Beauty",
          imageSrc: "http://img.b2bpic.net/free-photo/view-wild-elk-with-urban-landscape_23-2150938728.jpg",
          imageAlt: "Deer in a mountain meadow",
        },
        {
          id: "image-5",
          name: "Open Meadows",
          price: "",
          variant: "Vast Landscapes",
          imageSrc: "http://img.b2bpic.net/free-photo/extra-long-shot-peaceful-landscape-with-trees_23-2148980226.jpg",
          imageAlt: "Open mountain meadow with wildflowers",
        },
        {
          id: "image-6",
          name: "Fireside Evenings",
          price: "",
          variant: "Warm Ambiance",
          imageSrc: "http://img.b2bpic.net/free-photo/three-friends-drinking-water-sitting-by-bonfire_23-2149282576.jpg",
          imageAlt: "Outdoor fire pit at evening with stars",
        },
      ]}
      title="Every View Tells a Story"
      description="Immerse yourself in the captivating beauty and luxurious details of Sonora RD through our curated gallery."
    />
  </div>

  <div id="moments" data-section="moments">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          icon: Coffee,
          title: "Sunrise Coffee",
          value: "Watch first light paint the mountains.",
        },
        {
          id: "m2",
          icon: Star,
          title: "Stargazing",
          value: "Experience dark skies untouched by city lights.",
        },
        {
          id: "m3",
          icon: Mountain,
          title: "Mountain Exploration",
          value: "Discover trails, wildlife, and breathtaking scenery.",
        },
        {
          id: "m4",
          icon: Flame,
          title: "Fireside Evenings",
          value: "End each day surrounded by warmth and silence.",
        },
      ]}
      title="Signature Moments"
      description="Curated experiences designed to deepen your connection with nature and create lasting memories at Sonora RD."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Your Escape Awaits"
      title="The Mountains Are Calling"
      description="Trade noise for silence, stress for peace, and routine for unforgettable moments. Located in Southern Colorado's breathtaking mountain landscape, Sonora RD offers easy access to outdoor adventure while preserving complete serenity."
      inputPlaceholder="Your Email Address"
      buttonText="Get Updates"
      termsText="By clicking Get Updates you're confirming that you agree with our Terms and Conditions."
      buttons={[
        {
          text: "Reserve Your Stay",
          href: "#",
        },
        {
          text: "Contact Us",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/mountains-cloudy-sky_198169-28.jpg"
      imageAlt="Aerial map of Sonora RD location"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Experience",
              href: "#about",
            },
            {
              label: "Gallery",
              href: "#gallery",
            },
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
        {
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
          ],
        },
        {
          items: [
            {
              label: "Phone: +1 719-555-1234",
              href: "tel:+17195551234",
            },
            {
              label: "Email: info@sonorard.com",
              href: "mailto:info@sonorard.com",
            },
            {
              label: "Address: 123 Mountain Rd, Colorado",
              href: "#",
            },
          ],
        },
      ]}
      logoText="SONORA RD"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
