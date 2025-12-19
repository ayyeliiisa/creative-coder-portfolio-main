import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { Send, Loader2, User, Mail, MessageSquare, CheckCircle } from 'lucide-react';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  email: z.string().trim().email("Invalid email").max(255, "Email too long"),
  message: z.string().trim().min(10, "Message too short").max(2000, "Message too long"),
});

export function ContactForm() {
  const { language } = useLanguage();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const isGerman = language === 'de';
  const maxMessageLength = 2000;

  const labels = {
    name: isGerman ? 'Name' : 'Name',
    email: isGerman ? 'E-Mail' : 'Email',
    message: isGerman ? 'Nachricht' : 'Message',
    send: isGerman ? 'Nachricht senden' : 'Send Message',
    sending: isGerman ? 'Wird gesendet...' : 'Sending...',
    successTitle: isGerman ? 'Nachricht gesendet!' : 'Message sent!',
    successDesc: isGerman 
      ? 'Vielen Dank! Ich werde mich bald bei dir melden.' 
      : 'Thank you! I will get back to you soon.',
    errorTitle: isGerman ? 'Fehler' : 'Error',
    errorDesc: isGerman 
      ? 'Etwas ist schief gelaufen. Bitte versuche es erneut.' 
      : 'Something went wrong. Please try again.',
    namePlaceholder: isGerman ? 'Dein Name' : 'Your name',
    emailPlaceholder: isGerman ? 'deine@email.com' : 'your@email.com',
    messagePlaceholder: isGerman ? 'Schreibe mir deine Nachricht...' : 'Write me your message...',
    successMessage: isGerman ? 'Danke für deine Nachricht!' : 'Thanks for your message!',
    sendAnother: isGerman ? 'Weitere Nachricht senden' : 'Send another message',
    minChars: isGerman ? 'Mindestens 10 Zeichen' : 'Minimum 10 characters',
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach(err => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as string] = err.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          language,
        },
      });

      if (error) throw error;

      setIsSuccess(true);
      toast({
        title: labels.successTitle,
        description: labels.successDesc,
      });

      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: labels.errorTitle,
        description: labels.errorDesc,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center mb-4">
          <CheckCircle size={32} className="text-primary-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">{labels.successMessage}</h3>
        <p className="text-muted-foreground mb-6">{labels.successDesc}</p>
        <Button
          variant="outline"
          onClick={() => setIsSuccess(false)}
          className="border-primary text-primary hover:bg-primary/10"
        >
          {labels.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name Field */}
      <div className="relative">
        <label htmlFor="name" className="block text-sm font-medium text-card-foreground mb-2">
          {labels.name}
        </label>
        <div className="relative">
          <User 
            size={18} 
            className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
              focusedField === 'name' ? 'text-primary' : 'text-muted-foreground'
            }`} 
          />
          <Input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            onFocus={() => setFocusedField('name')}
            onBlur={() => setFocusedField(null)}
            placeholder={labels.namePlaceholder}
            className={`pl-10 bg-background border-border transition-all ${
              errors.name ? 'border-destructive ring-destructive/20' : ''
            } ${focusedField === 'name' ? 'ring-2 ring-primary/20 border-primary' : ''}`}
            disabled={isSubmitting}
          />
        </div>
        {errors.name && <p className="text-destructive text-sm mt-1 animate-fade-in">{errors.name}</p>}
      </div>

      {/* Email Field */}
      <div className="relative">
        <label htmlFor="email" className="block text-sm font-medium text-card-foreground mb-2">
          {labels.email}
        </label>
        <div className="relative">
          <Mail 
            size={18} 
            className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
              focusedField === 'email' ? 'text-primary' : 'text-muted-foreground'
            }`} 
          />
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={() => setFocusedField(null)}
            placeholder={labels.emailPlaceholder}
            className={`pl-10 bg-background border-border transition-all ${
              errors.email ? 'border-destructive ring-destructive/20' : ''
            } ${focusedField === 'email' ? 'ring-2 ring-primary/20 border-primary' : ''}`}
            disabled={isSubmitting}
          />
        </div>
        {errors.email && <p className="text-destructive text-sm mt-1 animate-fade-in">{errors.email}</p>}
      </div>

      {/* Message Field */}
      <div className="relative">
        <label htmlFor="message" className="block text-sm font-medium text-card-foreground mb-2">
          {labels.message}
        </label>
        <div className="relative">
          <MessageSquare 
            size={18} 
            className={`absolute left-3 top-3 transition-colors ${
              focusedField === 'message' ? 'text-primary' : 'text-muted-foreground'
            }`} 
          />
          <Textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            onFocus={() => setFocusedField('message')}
            onBlur={() => setFocusedField(null)}
            placeholder={labels.messagePlaceholder}
            rows={5}
            maxLength={maxMessageLength}
            className={`pl-10 bg-background border-border resize-none transition-all ${
              errors.message ? 'border-destructive ring-destructive/20' : ''
            } ${focusedField === 'message' ? 'ring-2 ring-primary/20 border-primary' : ''}`}
            disabled={isSubmitting}
          />
        </div>
        <div className="flex justify-between mt-1">
          {errors.message ? (
            <p className="text-destructive text-sm animate-fade-in">{errors.message}</p>
          ) : (
            <p className="text-xs text-muted-foreground">{labels.minChars}</p>
          )}
          <span className={`text-xs ${formData.message.length > maxMessageLength * 0.9 ? 'text-destructive' : 'text-muted-foreground'}`}>
            {formData.message.length}/{maxMessageLength}
          </span>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full gradient-bg text-primary-foreground hover:opacity-90 transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {labels.sending}
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            {labels.send}
          </>
        )}
      </Button>
    </form>
  );
}
