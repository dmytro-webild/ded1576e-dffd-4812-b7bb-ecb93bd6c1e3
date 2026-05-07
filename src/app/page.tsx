"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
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
        { name: "Home", id: "hero" },
        { name: "Services", id: "services" },
        { name: "About", id: "about" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="Mesa Door Systems"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{ variant: "plain" }}
      title="Fast, Local Garage Door Repair in Grand Junction, CO"
      description="Mesa Door Systems provides trusted garage door repair, spring replacement, and expert installation for homeowners and businesses in Grand Junction, Clifton, and across Mesa County."
      buttons={[
        { text: "Call Today: (970) 555-0123", href: "tel:9705550123" },
        { text: "Free Estimate", href: "#contact" },
      ]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/copy-space-man-using-map-orientation_23-2148383483.jpg", imageAlt: "Garage door repair expert in Grand Junction" },
        { imageSrc: "http://img.b2bpic.net/free-photo/woman-working-her-workshop-creative-invention_23-2149067188.jpg", imageAlt: "Garage door maintenance Clifton CO" },
        { imageSrc: "http://img.b2bpic.net/free-photo/abstract-minimal-background-with-floor_23-2149207720.jpg", imageAlt: "Residential garage door services Mesa County" },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Your Trusted Local Experts in Grand Junction & Clifton"
      description={[
        "Serving the Grand Junction and Clifton communities with pride, Mesa Door Systems specializes in reliable garage door repair and installation.",        "As a locally owned business, we are committed to providing top-quality service throughout Mesa County. Whether it's a broken spring in Clifton or a new door installation in Grand Junction, we bring unmatched expertise and community values to every project."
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
          id: "1",          title: "Emergency Repair",          descriptions: ["24/7 fast-response garage door repair for homes and businesses in Grand Junction and surrounding Mesa County."],
          imageSrc: "http://img.b2bpic.net/free-vector/gate-with-metal-rolling-shutter-logistic-center-building-realistic-illustration-cargo-doors-warehouse-distribution-hub-with-roller-up-blinds-commercial-garage-with-automatic-doors_107791-3123.jpg"
        },
        {
          id: "2",          title: "Spring Replacement",          descriptions: ["Professional and safe broken garage door spring replacement in Grand Junction and Clifton, CO."],
          imageSrc: "http://img.b2bpic.net/free-vector/doorlock-systems_1284-25514.jpg"
        },
        {
          id: "3",          title: "Commercial Garage Doors",          descriptions: ["Reliable, heavy-duty garage door support and installation for local Grand Junction businesses."],
          imageSrc: "http://img.b2bpic.net/free-photo/push-pin-front-side-with-white-background_187299-39941.jpg"
        },
      ]}
      title="Expert Garage Door Services in Mesa County"
      description="We deliver high-quality, professional garage door solutions for the Grand Junction area."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        { id: "p1", brand: "Mesa Series", name: "Residential Garage Doors", price: "Contact Us", rating: 5, reviewCount: "138", imageSrc: "http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-11707.jpg" },
        { id: "p2", brand: "Commercial", name: "Heavy Duty Steel Doors", price: "Custom Quote", rating: 5, reviewCount: "98", imageSrc: "http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-16090.jpg" },
        { id: "p3", brand: "SmartOpen", name: "Belt Drive Openers", price: "Ask Today", rating: 5, reviewCount: "112", imageSrc: "http://img.b2bpic.net/free-photo/dark-indoors_23-2148098670.jpg" },
      ]}
      title="Top-Tier Garage Door Solutions"
      description="Explore our premium selection of residential and commercial garage door products available in Grand Junction and Clifton."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        { id: "1", name: "Sarah M.", role: "Homeowner", company: "Grand Junction", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/country-music-interpret-singing-outdoors_23-2149498452.jpg" },
        { id: "2", name: "Dave A.", role: "Local Business", company: "Clifton", rating: 5, imageSrc: "http://img.b2bpic.net/free-photo/electrician-is-mounting-electric-sockets-white-wall-indoors_169016-17798.jpg" },
      ]}
      kpiItems={[
        { value: "138+", label: "5-Star Reviews" },
        { value: "15+", label: "Years Local Service" },
        { value: "100%", label: "Customer Satisfaction" },
      ]}
      title="Trusted by Grand Junction Neighbors"
      description="Join hundreds of satisfied residents in Mesa County who trust Mesa Door Systems."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        { id: "f1", title: "Do you service Clifton, CO?", content: "Yes, we are proudly serving all of Clifton and surrounding Mesa County areas with fast garage door repairs." },
        { id: "f2", title: "Can you handle emergency garage issues?", content: "Absolutely. Mesa Door Systems is available for emergency garage door repairs in Grand Junction." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/satisfied-customer-shaking-hands-with-mechanic_1170-1275.jpg"
      title="FAQs"
      description="Common questions about garage door services in Grand Junction."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      title="Contact Your Local Experts"
      description="Located in the heart of Grand Junction. Call us today for professional garage door support or send us a request online."
      inputs={[
          { name: "name", type: "text", placeholder: "Full Name", required: true },
          { name: "phone", type: "tel", placeholder: "Phone Number", required: true },
          { name: "address", type: "text", placeholder: "Service Address", required: true }
      ]}
      textarea={{ name: "message", placeholder: "How can we help with your garage door?", required: true }}
      buttonText="Get Your Free Local Quote"
      mediaPosition="right"
      useInvertedBackground={true}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Mesa Door Systems | Proudly Serving Grand Junction & Clifton, CO"
      leftLink={{ text: "(970) 555-0123", href: "tel:9705550123" }}
      rightLink={{ text: "Service Area", href: "#services" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}