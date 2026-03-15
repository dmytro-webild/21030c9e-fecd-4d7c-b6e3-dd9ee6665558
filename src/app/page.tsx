"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Award, Calendar, CheckCircle, Flame, Heart, Leaf, Music, Sparkles, Star, Trophy, UtensilsCrossed, Users, Wine, Zap, Facebook, Instagram, Twitter } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="icon-arrow"
      defaultTextAnimation="entrance-slide"
      borderRadius="soft"
      contentWidth="compact"
      sizing="mediumLarge"
      background="fluid"
      cardStyle="gradient-mesh"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Easy Dine"
          navItems={[
            { name: "Home", id: "home" },
            { name: "About", id: "about" },
            { name: "Menu", id: "menu" },
            { name: "Reservations", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogo
          logoText="Easy Dine Restaurant"
          description="Discover an unforgettable dining experience with our carefully curated menu, warm ambiance, and exceptional service. Whether you're celebrating a special occasion or enjoying a casual meal, Easy Dine is your perfect destination."
          buttons={[
            { text: "Reserve Now", href: "#contact" },
            { text: "View Menu" }
          ]}
          buttonAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/wide-restaurant-hall-with-wooden-table-chairs-6-persons_140725-8910.jpg"
          imageAlt="elegant restaurant dining room ambiance lighting"
          showDimOverlay={false}
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Welcome to Easy Dine"
          description="Founded in 2015, Easy Dine has been serving our community with passion and dedication. Our chef-driven menu celebrates fresh, locally-sourced ingredients transformed into memorable dishes that keep guests coming back."
          tag="Our Story"
          tagIcon={Heart}
          tagAnimation="slide-up"
          bulletPoints={[
            {
              title: "Fresh Ingredients",              description: "We source locally whenever possible to ensure the highest quality and support our community.",              icon: Leaf
            },
            {
              title: "Expert Chefs",              description: "Our culinary team brings decades of combined experience and passion to every plate.",              icon: Users
            },
            {
              title: "Warm Atmosphere",              description: "Carefully designed spaces that make every guest feel welcomed and valued.",              icon: Flame
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/hands-man-cooking-salad-cutting-fresh-vegetables-chopping-board-kitchen-cropped-shot-closeup-healthy-food-concept_74855-7331.jpg"
          imageAlt="professional chef preparing fresh food ingredients"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[
            { text: "Learn More", href: "#menu" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardOne
          title="Featured Menu Highlights"
          description="Explore our most beloved dishes, crafted with care and served with pride. Each item represents our commitment to culinary excellence."
          tag="Popular Choices"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          products={[
            {
              id: "dish-1",              name: "Pan-Seared Salmon",              price: "$28",              imageSrc: "http://img.b2bpic.net/free-photo/caesar-salad-chicken-lettuce-tomato-parmesan-anchovies-side-view_141793-3707.jpg",              imageAlt: "pan-seared salmon fillet plated elegantly"
            },
            {
              id: "dish-2",              name: "Wagyu Ribeye",              price: "$42",              imageSrc: "http://img.b2bpic.net/free-photo/gourmet-grilled-meat-platter-with-steak-sausages-roasted-potatoes_84443-72272.jpg",              imageAlt: "premium wagyu ribeye steak fine dining"
            },
            {
              id: "dish-3",              name: "Vegetable Risotto",              price: "$22",              imageSrc: "http://img.b2bpic.net/free-photo/oatmeal-porridge-with-milk-raspberries-top-view_140725-6754.jpg",              imageAlt: "creamy risotto seasonal vegetables plating"
            }
          ]}
          buttons={[
            { text: "Full Menu", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="offers" data-section="offers">
        <PricingCardEight
          title="Special Dining Packages"
          description="Experience Easy Dine with our exclusive dining packages designed to suit every occasion and budget."
          tag="Limited Time"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          plans={[
            {
              id: "casual",              badge: "Popular",              badgeIcon: Heart,
              price: "$35",              subtitle: "Per Person",              features: ["Appetizer & Main Course", "Complimentary bread & butter", "Soft beverage included"],
              buttons: [{ text: "Reserve", href: "#contact" }]
            },
            {
              id: "celebration",              badge: "Best Value",              badgeIcon: Sparkles,
              price: "$65",              subtitle: "Per Person",              features: ["3-Course Tasting Menu", "Wine or cocktail pairing", "Dessert & after-dinner coffee", "Personalized service"],
              buttons: [{ text: "Book Package", href: "#contact" }]
            },
            {
              id: "premium",              badge: "Exclusive",              badgeIcon: Trophy,
              price: "$95",              subtitle: "Per Person",              features: ["Chef's 5-Course Experience", "Premium wine selection", "Private dining option", "Chef's table available"],
              buttons: [{ text: "Inquire Now", href: "#contact" }]
            }
          ]}
          buttons={[
            { text: "View All Offers", href: "#" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardSixteen
          title="Guest Experiences"
          description="Don't just take our word for it—hear from our satisfied diners about their Easy Dine experience."
          tag="Rated 4.9/5"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          kpiItems={[
            { value: "4.9★", label: "Guest Rating" },
            { value: "5000+", label: "Happy Diners" },
            { value: "8 Years", label: "Trusted Service" }
          ]}
          testimonials={[
            {
              id: "review-1",              name: "Sarah Mitchell",              role: "Food Enthusiast",              company: "Local Food Blogger",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-smiling-woman-looking-camera_171337-12685.jpg"
            },
            {
              id: "review-2",              name: "James Rodriguez",              role: "Event Planner",              company: "Corporate Events",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/confident-african-american-businessman-black-classic-jacket-isolated-dark-background_613910-17885.jpg"
            },
            {
              id: "review-3",              name: "Emily Thompson",              role: "Wedding Guest",              company: "Recent Celebration",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiley-business-woman_23-2148603029.jpg"
            },
            {
              id: "review-4",              name: "David Chen",              role: "Regular Customer",              company: "Local Community",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-man-posing_23-2148563419.jpg"
            },
            {
              id: "review-5",              name: "Maria Santos",              role: "Business Owner",              company: "Corporate Dining",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-blonde-businesswoman-smiling-happy-standing-city_839833-14128.jpg"
            },
            {
              id: "review-6",              name: "Robert Liu",              role: "Travel Guide Writer",              company: "Travel Publications",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/positive-calm-entrepreneur-calling-mobile-phone_1262-20601.jpg"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureHoverPattern
          title="Why Choose Easy Dine?"
          description="From ambiance to service, every detail is designed to make your visit exceptional."
          tag="Dining Excellence"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          features={[
            {
              icon: UtensilsCrossed,
              title: "Culinary Expertise",              description: "Award-winning chefs craft every dish with precision and passion."
            },
            {
              icon: Sparkles,
              title: "Premium Ambiance",              description: "Elegant décor and carefully curated lighting create the perfect setting."
            },
            {
              icon: Users,
              title: "Attentive Service",              description: "Our knowledgeable staff ensures an unforgettable dining experience."
            },
            {
              icon: Leaf,
              title: "Fresh & Local",              description: "Ingredients sourced from trusted local suppliers for optimal quality."
            },
            {
              icon: Wine,
              title: "Curated Wine List",              description: "Expert selections that perfectly complement our seasonal menu."
            },
            {
              icon: Music,
              title: "Perfect Atmosphere",              description: "Soft background music and intimate spaces for special moments."
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="By The Numbers"
          description="Easy Dine's commitment to excellence reflected in our growth and guest satisfaction."
          tag="Our Achievement"
          tagIcon={Trophy}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="scale-rotate"
          metrics={[
            {
              id: "metric-1",              icon: Users,
              title: "Diners Served",              value: "15000+"
            },
            {
              id: "metric-2",              icon: Calendar,
              title: "Successful Events",              value: "500+"
            },
            {
              id: "metric-3",              icon: Award,
              title: "Awards Won",              value: "12"
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Make a Reservation"
          title="Join Us for an Unforgettable Meal"
          description="Reserve your table today and experience the Easy Dine difference. Our team looks forward to welcoming you."
          tagIcon={Calendar}
          tagAnimation="slide-up"
          background={{ variant: "plain" }}
          useInvertedBackground={true}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-dining-tables-without-food_23-2150157778.jpg"
          imageAlt="elegant table setting fine dining restaurant"
          mediaAnimation="slide-up"
          mediaPosition="left"
          inputPlaceholder="Enter your email"
          buttonText="Get in Touch"
          termsText="We'll contact you within 24 hours to confirm your reservation."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Easy Dine"
          copyrightText="© 2025 Easy Dine Restaurant. All rights reserved."
          socialLinks={[
            {
              icon: Facebook,
              href: "https://facebook.com",              ariaLabel: "Easy Dine on Facebook"
            },
            {
              icon: Instagram,
              href: "https://instagram.com",              ariaLabel: "Easy Dine on Instagram"
            },
            {
              icon: Twitter,
              href: "https://twitter.com",              ariaLabel: "Easy Dine on Twitter"
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}