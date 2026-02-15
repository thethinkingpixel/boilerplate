"use client";

import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";

export default function TermsPage() {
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
                Terms of Service
              </h1>
              <p className="text-muted-foreground mb-8 text-lg">Last updated: Feb 16th, 2026</p>

              <div className="space-y-8 mt-8">
                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">1. Agreement to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    By accessing or using the services provided by us ("us", "we", or "our"), 
                    you agree to be bound by these Terms of Service. If you do not agree to these terms, 
                    please do not use our services.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">2. Description of Services</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We provide a platform offering various digital services. You acknowledge and agree that the form and nature of the services which we provide may change from time to time without prior notice to you.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">3. User Accounts</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To access certain features, you must create an account. You agree to provide accurate, 
                    current, and complete information during the registration process and to update such 
                    information to keep it accurate, current, and complete. You are responsible for 
                    safeguarding your account credentials.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">4. Acceptable Use</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    You agree not to use the service to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Violate any laws or regulations.</li>
                    <li>Infringe the rights of any third party.</li>
                    <li>Transmit any malicious code or interfere with the proper working of the service.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">5. Intellectual Property</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    The service, including its original content (excluding user-generated content), features, 
                    and functionality, is and will remain the exclusive property of us and our licensors. 
                    Our trademarks may not be used in connection with any product or service without the prior 
                    written consent.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">6. Termination</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We may terminate or suspend your account and bar access to the Service immediately, 
                    without prior notice or liability, under our sole discretion, for any reason whatsoever 
                    and without limitation, including but not limited to a breach of the Terms.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">7. Limitation of Liability</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    In no event shall we, nor our directors, employees, partners, agents, suppliers, 
                    or affiliates, be liable for any indirect, incidental, special, consequential or punitive 
                    damages, including without limitation, loss of profits, data, use, goodwill, or other 
                    intangible losses, resulting from your access to or use of or inability to access or use the Service.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-semibold text-foreground">8. Changes to Terms</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    We reserve the right, at our sole discretion, to modify or replace these Terms at any time. 
                    What constitutes a material change will be determined at our sole discretion.
                  </p>
                </section>

                <section className="space-y-4 pt-4 border-t border-border/50">
                  <h2 className="text-2xl font-semibold text-foreground">9. Contact Us</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    If you have any questions about these Terms, please contact us at: {" "}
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
