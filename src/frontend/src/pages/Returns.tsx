import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw, AlertCircle, CheckCircle } from 'lucide-react';

export default function Returns() {
  return (
    <div className="container py-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-display text-4xl font-bold">Returns Policy</h1>
          <p className="mt-2 text-muted-foreground">
            Your satisfaction is our priority
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <RotateCcw className="h-5 w-5" />
              Return Eligibility
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              We want you to be completely satisfied with your purchase. If you're not happy with your
              order, you may be eligible for a return within 14 days of delivery.
            </p>
            <div>
              <h3 className="mb-2 font-semibold">Items must meet the following conditions:</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                  <span>Unused and in original condition</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                  <span>Original packaging intact</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                  <span>All tags and labels attached</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-600" />
                  <span>Proof of purchase provided</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Non-Returnable Items
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3">The following items cannot be returned:</p>
            <ul className="space-y-2 text-sm">
              <li>• Perishable goods</li>
              <li>• Personal care items</li>
              <li>• Items marked as final sale</li>
              <li>• Customized or personalized products</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How to Initiate a Return</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3 text-sm">
              <li>
                <strong>1. Contact Us:</strong> Reach out to our customer service team via WhatsApp or
                email with your order number and reason for return.
              </li>
              <li>
                <strong>2. Approval:</strong> Our team will review your request and provide return
                instructions if approved.
              </li>
              <li>
                <strong>3. Ship the Item:</strong> Pack the item securely and ship it to the address
                provided by our team.
              </li>
              <li>
                <strong>4. Refund Processing:</strong> Once we receive and inspect the returned item, we'll
                process your refund within 7-10 business days.
              </li>
            </ol>
            <p className="text-sm text-muted-foreground">
              Please note that return shipping costs are the responsibility of the customer unless the
              return is due to our error or a defective product.
            </p>
          </CardContent>
        </Card>

        <div className="rounded-lg border border-muted bg-muted/30 p-6">
          <h3 className="mb-2 font-semibold">Questions About Returns?</h3>
          <p className="text-sm text-muted-foreground">
            If you have any questions about our returns policy or need assistance with a return, please
            contact us. We're here to help!
          </p>
        </div>
      </div>
    </div>
  );
}
