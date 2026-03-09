"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import MetricCardEleven from "@/components/sections/metrics/MetricCardEleven";
import ProductCardFour from "@/components/sections/product/ProductCardFour";
import MediaAbout from "@/components/sections/about/MediaAbout";
import FeatureCardTwentySix from "@/components/sections/feature/FeatureCardTwentySix";
import TestimonialCardSixteen from "@/components/sections/testimonial/TestimonialCardSixteen";
import ContactCenter from "@/components/sections/contact/ContactCenter";
import FooterLogoReveal from "@/components/sections/footer/FooterLogoReveal";
import { Award, CheckCircle, ChefHat, Heart, MapPin, Package, ShoppingCart, Sparkles, Star, Truck, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="expand-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="mediumLarge"
      background="noiseDiagonalGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="TOKI"
          navItems={[
            { name: "Home", id: "/" },
            { name: "Menu", id: "#menu" },
            { name: "About", id: "#about" },
            { name: "Gallery", id: "#gallery" },
            { name: "Contact", id: "#contact" }
          ]}
          button={{
            text: "Call Now",            href: "tel:+201222298308"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplit
          title="Fresh Asian Flavors & Authentic Sushi in Madinaty"
          description="Premium Asian cuisine made with fresh ingredients and exceptional service. Experience the art of sushi-making and traditional Asian dishes at TOKI Restaurant."
          background={{ variant: "noiseDiagonalGradient" }}
          tag="Premium Asian Cuisine"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/sushi_23-2148142537.jpg?_wi=1"
          imageAlt="Fresh sushi platter"
          imagePosition="right"
          mediaAnimation="slide-up"
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Call Now", href: "tel:+201222298308" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="trust" data-section="trust">
        <MetricCardEleven
          title="Why Choose TOKI"
          description="We're trusted by thousands of locals for authentic, premium Asian cuisine and exceptional service."
          tag="Credibility"
          tagIcon={Award}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            {
              id: "rating",              value: "4.7★",              title: "Google Rating",              description: "Rated by 66+ verified customers",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-thanksgiving-meal-concept_23-2148629587.jpg?_wi=1",              imageAlt: "Cozy restaurant interior"
            },
            {
              id: "ingredients",              value: "100%",              title: "Fresh Ingredients",              description: "Daily sourced premium quality",              imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-people-learning-make-sushi_23-2149865319.jpg",              imageAlt: "Professional chef preparing sushi"
            },
            {
              id: "service",              value: "24/7",              title: "Exceptional Service",              description: "Friendly staff, cozy atmosphere",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-thanksgiving-meal-concept_23-2148629587.jpg?_wi=2",              imageAlt: "Restaurant dining experience"
            }
          ]}
        />
      </div>

      <div id="menu" data-section="menu">
        <ProductCardFour
          title="Featured Dishes"
          description="Discover our signature selections, handpicked for quality and taste."
          tag="Menu Highlights"
          tagIcon={Utensils}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="uniform-all-items-equal"
          products={[
            {
              id: "sushi-roll",              name: "Premium Sushi Platters",              price: "E£150-250",              variant: "Mixed Assortment • Fresh Daily",              imageSrc: "http://img.b2bpic.net/free-photo/sushi_23-2148142537.jpg?_wi=2",              imageAlt: "Sushi platter"
            },
            {
              id: "noodles",              name: "Asian Noodle Dishes",              price: "E£80-120",              variant: "Stir-fried • Made to Order",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-crab-salad-with-vegetables-wasabi-plate-soy-sauce-black_141793-11099.jpg?_wi=1",              imageAlt: "Asian noodles"
            },
            {
              id: "chicken",              name: "Sweet & Sour Chicken",              price: "E£100-140",              variant: "Crispy • Authentic Recipe",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-veggie-dishes-still-life_23-2151160896.jpg?_wi=1",              imageAlt: "Sweet and sour chicken"
            }
          ]}
          buttons={[
            { text: "View Full Menu", href: "#contact" }
          ]}
        />
      </div>

      <div id="experience" data-section="experience">
        <MediaAbout
          title="The TOKI Experience"
          description="TOKI is designed to offer a cozy dining experience with fresh Asian flavors and exceptional service. Our skilled chefs use only the finest ingredients to create dishes that delight and inspire. Every visit is an opportunity to experience authentic Asian cuisine in a warm, welcoming atmosphere."
          tag="About Us"
          tagIcon={Heart}
          tagAnimation="slide-up"
          imageSrc="http://img.b2bpic.net/free-photo/beautiful-thanksgiving-meal-concept_23-2148629587.jpg?_wi=3"
          imageAlt="Cozy TOKI restaurant interior"
          useInvertedBackground={false}
          buttons={[
            { text: "Reserve Table", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="order-options" data-section="order-options">
        <FeatureCardTwentySix
          title="How To Order"
          description="Choose the service option that works best for you."
          tag="Multiple Options"
          tagIcon={CheckCircle}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              title: "Dine-In Experience",              description: "Enjoy premium cuisine in our cozy restaurant setting with exceptional service.",              imageSrc: "http://img.b2bpic.net/free-photo/group-young-friends-having-wine-together_23-2148454148.jpg",              imageAlt: "Restaurant dining",              buttonIcon: ChefHat,
              buttonHref: "tel:+201222298308"
            },
            {
              title: "Kerbside Pickup",              description: "Order ahead and collect your food at your convenience without leaving your car.",              imageSrc: "http://img.b2bpic.net/free-photo/sushi_23-2148142537.jpg?_wi=3",              imageAlt: "Pickup service",              buttonIcon: Package,
              buttonHref: "tel:+201222298308"
            },
            {
              title: "No-Contact Delivery",              description: "Fresh food delivered safely to your door. Order online and enjoy at home.",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-crab-salad-with-vegetables-wasabi-plate-soy-sauce-black_141793-11099.jpg?_wi=2",              imageAlt: "Delivery service",              buttonIcon: Truck,
              buttonHref: "tel:+201222298308"
            },
            {
              title: "Online Ordering",              description: "Browse our menu, customize your order, and pay securely online.",              imageSrc: "http://img.b2bpic.net/free-photo/delicious-veggie-dishes-still-life_23-2151160896.jpg?_wi=2",              imageAlt: "Online ordering",              buttonIcon: ShoppingCart,
              buttonHref: "tel:+201222298308"
            }
          ]}
        />
      </div>

      <div id="reviews" data-section="reviews">
        <TestimonialCardSixteen
          title="What Our Customers Say"
          description="Real reviews from satisfied diners who love TOKI."
          tag="Customer Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "Sarah Johnson",              role: "Regular Customer",              company: "Madinaty",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-afro-american-woman_23-2148332136.jpg",              imageAlt: "Sarah Johnson"
            },
            {
              id: "2",              name: "Ahmed Hassan",              role: "Food Enthusiast",              company: "New Cairo",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-mature-businessman-looking-away_23-2147955371.jpg",              imageAlt: "Ahmed Hassan"
            },
            {
              id: "3",              name: "Mona El-Sayed",              role: "Business Owner",              company: "Rehab",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/young-blond-girl-happy-expression_1194-4516.jpg",              imageAlt: "Mona El-Sayed"
            },
            {
              id: "4",              name: "Karim Mansour",              role: "Sushi Lover",              company: "Fifth Settlement",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/happy-young-professional-posing-office_1262-21170.jpg",              imageAlt: "Karim Mansour"
            }
          ]}
          kpiItems={[
            { value: "66+", label: "Verified Reviews" },
            { value: "4.7★", label: "Average Rating" },
            { value: "100%", label: "Recommend" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCenter
          tag="Get In Touch"
          title="Craving Sushi Tonight?"
          description="Reserve your table, place an order, or get directions to TOKI Restaurant. We're open daily until 11 PM."
          tagIcon={MapPin}
          tagAnimation="slide-up"
          background={{ variant: "rotated-rays-animated" }}
          useInvertedBackground={false}
          inputPlaceholder="your@email.com"
          buttonText="Contact Us"
          termsText="We respect your privacy. Your contact information will only be used to respond to your inquiry."
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="TOKI"
          leftLink={{
            text: "Privacy Policy",            href: "#"
          }}
          rightLink={{
            text: "Terms of Service",            href: "#"
          }}
        />
      </div>
    </ThemeProvider>
  );
}
