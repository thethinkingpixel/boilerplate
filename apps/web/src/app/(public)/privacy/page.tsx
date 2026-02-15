"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

export default function PrivacyPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen relative">
      
      <div className="container mx-auto px-4 py-8 max-w-4xl relative z-10">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            className="gap-2 pl-0 hover:bg-transparent hover:text-primary"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </div>

        <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-xl">
          <CardContent className="p-8 md:p-12">
            <article className="prose prose-slate dark:prose-invert max-w-none">
              <h1 className="text-4xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                Privacy Policy
              </h1>
              <p className="text-muted-foreground mb-8 text-lg">Last updated: Feb 16th, 2026</p>

              <div className="space-y-8">
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">1. Introduction</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We ("us", "we", or "our") are committed to protecting your privacy. 
                    This Privacy Policy explains how your personal information is collected, used, and disclosed by our service.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">2. Information We Collect</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="text-xl font-medium text-foreground/90">Personal Information</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        We collect information you provide directly to us, such as when you create an account, 
                        subscribe to our newsletter, or communicate with us. This may include:
                      </p>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Name and contact information (email address)</li>
                        <li>Account credentials</li>
                        <li>Payment information (processed securely by third-party providers)</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-medium text-foreground/90">Usage Data</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        When you use our services, we automatically collect:
                      </p>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                        <li>Log data (IP address, browser type, pages visited)</li>
                        <li>Device information</li>
                        <li>Usage patterns and interaction data</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">3. How We Use Your Information</h2>
                  <p className="text-muted-foreground leading-relaxed">We use the information we collect for the following purposes:</p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>To provide, maintain, and improve our services.</li>
                    <li>To process your transactions and manage your account.</li>
                    <li>To send you technical notices, updates, security alerts, and support messages.</li>
                    <li>To respond to your comments, questions, and requests.</li>
                    <li>To monitor and analyze trends, usage, and activities in connection with our services.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">4. Data Sharing</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We do not sell your personal data. We may share your information in the following circumstances:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>
                      <strong className="text-foreground">Service Providers:</strong> With vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.
                    </li>
                    <li>
                      <strong className="text-foreground">Legal Requirements:</strong> If required to do so by law or in response to valid requests by public authorities.
                    </li>
                    <li>
                      <strong className="text-foreground">Business Transfers:</strong> In connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.
                    </li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">5. Your Rights</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Depending on your location, you may have certain rights regarding your personal information, such as the right to:
                  </p>
                  <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                    <li>Access your personal data</li>
                    <li>Correct inaccurate data</li>
                    <li>Request erasure of your data</li>
                    <li>Restrict or object to processing</li>
                    <li>Data portability</li>
                  </ul>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    To exercise these rights, please contact us using the information below.
                  </p>
                </section>

                <section className="space-y-4 pt-4 border-t border-border/50">
                  <h2 className="text-2xl font-semibold text-foreground">6. Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about this Privacy Policy, please contact us at: {" "}
                    <a href="mailto:support@example.com" className="text-primary hover:underline hover:text-primary/80 transition-colors">
                      support@example.com
                    </a>
                  </p>
                </section>
              </div>
            </article>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
