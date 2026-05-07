"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Mesa Door Systems"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Fast & Reliable Garage Door Repair in Grand Junction"
      description="Locally owned garage door experts providing honest repairs, installations, and emergency service throughout Mesa County."
      buttons={[
        {
          text: "Call Now",
          href: "tel:9705550123",
        },
        {
          text: "Get Free Estimate",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/copy-space-man-using-map-orientation_23-2148383483.jpg",
          imageAlt: "Garage door repair service in Grand Junction",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-working-her-workshop-creative-invention_23-2149067188.jpg",
          imageAlt: "Emergency garage door spring replacement",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-minimal-background-with-floor_23-2149207720.jpg",
          imageAlt: "Commercial garage door installation experts",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-using-control-box_107420-95947.jpg",
          imageAlt: "Expert garage door technician",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-owner-working_23-2148828356.jpg",
          imageAlt: "Professional garage door maintenance",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/auto-repair-man-writing-notes-while-his-customer-is-pointing-problematic-spot-vehicle-hood-workshop_637285-7704.jpg",
          imageAlt: "Mesa County local garage door pros",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Trusted Local Experts in Mesa County"
      description={[
        "Mesa Door Systems is proud to be a locally owned and operated business serving Grand Junction, Clifton, and the surrounding areas.",
        "With over 138+ five-star reviews, we focus on honesty, affordability, and exceptional customer service. We don't believe in pushy upselling—just expert garage door repair you can rely on.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "1",
          title: "Emergency Repair",
          descriptions: [
            "Fast response for urgent garage door issues in Grand Junction.",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/gate-with-metal-rolling-shutter-logistic-center-building-realistic-illustration-cargo-doors-warehouse-distribution-hub-with-roller-up-blinds-commercial-garage-with-automatic-doors_107791-3123.jpg",
        },
        {
          id: "2",
          title: "Spring Replacement",
          descriptions: [
            "Safe, expert broken spring replacement services.",
          ],
          imageSrc: "http://img.b2bpic.net/free-vector/doorlock-systems_1284-25514.jpg",
        },
        {
          id: "3",
          title: "Commercial Services",
          descriptions: [
            "Reliable garage door support for Mesa County businesses.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/push-pin-front-side-with-white-background_187299-39941.jpg",
        },
      ]}
      title="Complete Garage Door Services"
      description="Whether it's an emergency repair or a brand new installation, our team is equipped to handle it all."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Mesa Select",
          name: "Modern Residential Door",
          price: "From $999",
          rating: 5,
          reviewCount: "138",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-11707.jpg",
        },
        {
          id: "p2",
          brand: "Commercial",
          name: "Rolling Steel Door",
          price: "Custom Quote",
          rating: 5,
          reviewCount: "98",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-16090.jpg",
        },
        {
          id: "p3",
          brand: "SmartOpener",
          name: "Quiet Belt Drive Opener",
          price: "$450",
          rating: 5,
          reviewCount: "112",
          imageSrc: "http://img.b2bpic.net/free-photo/dark-indoors_23-2148098670.jpg",
        },
        {
          id: "p4",
          brand: "EnergyEfficient",
          name: "Insulated Garage Door",
          price: "From $1200",
          rating: 5,
          reviewCount: "89",
          imageSrc: "http://img.b2bpic.net/free-photo/metal-blind-texture_23-2148179846.jpg",
        },
        {
          id: "p5",
          brand: "Architectural",
          name: "Glass & Aluminum Door",
          price: "Custom Quote",
          rating: 5,
          reviewCount: "54",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13539.jpg",
        },
        {
          id: "p6",
          brand: "ProSeries",
          name: "Heavy Duty Opener",
          price: "$395",
          rating: 5,
          reviewCount: "72",
          imageSrc: "http://img.b2bpic.net/free-photo/female-mechanic-fixing-gear_1170-1422.jpg",
        },
      ]}
      title="Quality Door Options"
      description="Premium garage doors and openers tailored for your home or business."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          tag: "Starter",
          price: "$99",
          period: "/callout",
          description: "Diagnostic & inspection fee.",
          button: {
            text: "Call Now",
            href: "tel:9705550123",
          },
          featuresTitle: "Includes:",
          features: [
            "Full system inspection",
            "Lubrication & tuning",
            "Professional estimate",
          ],
        },
        {
          id: "pro",
          tag: "Popular",
          price: "$175",
          period: "/avg",
          description: "Spring replacement special.",
          button: {
            text: "Book Now",
            href: "#contact",
          },
          featuresTitle: "Includes:",
          features: [
            "Spring removal & install",
            "Safety test",
            "Warranty included",
          ],
        },
        {
          id: "premium",
          tag: "Best",
          price: "Custom",
          period: "/quote",
          description: "Full garage door installation.",
          button: {
            text: "Request Quote",
            href: "#contact",
          },
          featuresTitle: "Includes:",
          features: [
            "Custom sizing options",
            "Professional install",
            "Full system warranty",
          ],
        },
      ]}
      title="Honest & Transparent Pricing"
      description="Professional service at fair, local rates."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Homeowner",
          company: "Grand Junction",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/country-music-interpret-singing-outdoors_23-2149498452.jpg",
        },
        {
          id: "2",
          name: "Dave Anderson",
          role: "Business Owner",
          company: "Clifton",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/electrician-is-mounting-electric-sockets-white-wall-indoors_169016-17798.jpg",
        },
        {
          id: "3",
          name: "Jessica Roberts",
          role: "Homeowner",
          company: "Fruita",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friends-high-fiving-each-other-beer-pong-game_23-2149431325.jpg",
        },
        {
          id: "4",
          name: "Mike Henderson",
          role: "Commercial Manager",
          company: "Palisade",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-man-with-wireless-bluetooth-looking-window_23-2147859752.jpg",
        },
        {
          id: "5",
          name: "Lisa Peterson",
          role: "Homeowner",
          company: "Grand Junction",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/performing-housework-gentle-dreamy-atmosphere_23-2151469427.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "138+",
          label: "5-Star Reviews",
        },
        {
          value: "15+",
          label: "Years Experience",
        },
        {
          value: "100%",
          label: "Satisfaction Guaranteed",
        },
      ]}
      title="What Our Neighbors Are Saying"
      description="Join 138+ satisfied customers in Mesa County."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer emergency repairs?",
          content: "Yes, we provide 24/7 emergency service throughout Grand Junction and Mesa County.",
        },
        {
          id: "f2",
          title: "How much does a spring replacement cost?",
          content: "Costs vary based on your door type, but we offer competitive, honest pricing.",
        },
        {
          id: "f3",
          title: "Do you service commercial doors?",
          content: "Absolutely. We are fully equipped for both residential and commercial door services.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/satisfied-customer-shaking-hands-with-mechanic_1170-1275.jpg"
      mediaAnimation="blur-reveal"
      title="Frequently Asked Questions"
      description="Answers to common garage door issues."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      text="Ready to get your garage door fixed? Call our Grand Junction team today for fast, honest service."
      buttons={[
        {
          text: "Call (970) 555-0123",
          href: "tel:9705550123",
        },
        {
          text: "Get A Quote",
          href: "#contact-form",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Garage Door Repair Grand Junction",
              href: "#",
            },
            {
              label: "Broken Spring Replacement",
              href: "#",
            },
            {
              label: "Commercial Services",
              href: "#",
            },
          ],
        },
        {
          title: "Locations",
          items: [
            {
              label: "Clifton, CO",
              href: "#",
            },
            {
              label: "Grand Junction, CO",
              href: "#",
            },
            {
              label: "Fruita & Palisade",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Mesa Door Systems"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
