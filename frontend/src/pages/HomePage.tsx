import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Truck, CheckCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-banner.dim_1920x600.png"
            alt="JDM Cars"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>
        <div className="container relative z-10 text-white">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
              AUTHENTIC JDM IMPORTS
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 font-medium">
              Direct from Japan. Legendary performance. Unmatched quality.
            </p>
            <Link to="/inventory">
              <Button size="lg" className="text-lg px-8 py-6 font-bold">
                Browse Inventory <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container">
          <h2 className="text-4xl font-black text-center mb-16">WHY CHOOSE US</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Verified Authenticity</h3>
              <p className="text-muted-foreground">
                Every vehicle is thoroughly inspected and verified for authenticity. We guarantee genuine JDM specifications.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Full Import Service</h3>
              <p className="text-muted-foreground">
                We handle all import logistics, customs clearance, and delivery. Your car arrives ready to drive.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-6">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">Quality Guarantee</h3>
              <p className="text-muted-foreground">
                All vehicles come with detailed condition reports and transparent pricing. No hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="text-4xl font-black mb-6">READY TO FIND YOUR DREAM CAR?</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Browse our curated selection of premium JDM vehicles. From legendary sports cars to rare classics.
          </p>
          <Link to="/inventory">
            <Button size="lg" className="text-lg px-8 py-6 font-bold">
              View All Cars <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
