import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageCircle, Mail, MapPin } from 'lucide-react';
import WhatsAppLink from '../components/contact/WhatsAppLink';

export default function Contact() {
  return (
    <div className="container py-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-display text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-muted-foreground">
            We're here to help! Reach out to us through any of the following channels.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              WhatsApp
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              For the fastest response, chat with us on WhatsApp. We're available to answer your questions
              about products, orders, shipping, and more.
            </p>
            <WhatsAppLink />
            <p className="text-sm text-muted-foreground">Phone: +977 9707119897</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Email
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              You can also reach us via email for inquiries, support, or feedback. We typically respond
              within 24-48 hours.
            </p>
            <p className="font-semibold">rewal1242@gmail.com</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-2 font-semibold">LifeCart Nepal</p>
            <p className="text-sm text-muted-foreground">
              Based in Nepal, serving customers worldwide
            </p>
          </CardContent>
        </Card>

        <div className="rounded-lg border border-muted bg-muted/30 p-6">
          <h3 className="mb-2 font-semibold">Business Hours</h3>
          <p className="text-sm text-muted-foreground">
            We're available to assist you 7 days a week. Response times may vary during holidays and
            weekends.
          </p>
        </div>
      </div>
    </div>
  );
}
