import { MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WhatsAppLinkProps {
  variant?: 'default' | 'compact';
}

export default function WhatsAppLink({ variant = 'default' }: WhatsAppLinkProps) {
  const phoneNumber = '9779707119897';
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  if (variant === 'compact') {
    return (
      <Button variant="ghost" size="icon" asChild>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <MessageCircle className="h-5 w-5" />
        </a>
      </Button>
    );
  }

  return (
    <Button variant="outline" asChild className="gap-2">
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="h-4 w-4" />
        <span>Chat on WhatsApp</span>
      </a>
    </Button>
  );
}
