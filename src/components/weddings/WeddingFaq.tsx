import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const weddingFaqItems = [
  {
    question: "How does live streaming work?",
    answer: "We will set up multiple cameras and switch between them to capture all the action from the best angles. With our team onsite you will simply have to relax and enjoy your wedding day.",
  },
  {
    question: "How and when will I get my video?",
    answer: "A recording of your live stream is available within 7-10 business days of your ceremony. If you've purchased a USB you will receive your drive in the mail following your ceremony.",
  },
  {
    question: "What platforms do you use?",
    answer: "We provide various platforms to support our couple's preferences. We can use Youtube or Zoom. Our Youtube options are the most popular option for our couples. This platform allows guests to be free from distractions so they can sit back, relax and enjoy the beautiful ceremony.",
  },
  {
    question: "Can our guests interact?",
    answer: "That depends on the platform - Youtube allows viewers to comment. We can also stream via Zoom and allow your online guests to interact visually as well.",
  },
  {
    question: "How is audio captured and incorporated?",
    answer: "Sound is essential to us. We also have multiple ways of capturing audio to give your viewers a high-quality listening experience. We can retrieve sound from your DJ's sounding board, your venue's sound system, or we always bring our own lapel mic's that are small and discrete. This way, we always ensure your voices are heard crystal clear for your virtual guests.",
  },
  {
    question: "For live streaming, what if my venue doesn't have Wi-Fi?",
    answer: "For our Gold and Silver packages, we provide our own wifi router if your venue requires it. The Gold and Silver package ensures that we don't run into challenges if the venue has a weak wifi connection.",
  },
  {
    question: "Do you have travelling fees?",
    answer: "Yes, our coverage expands to all of Ontario. The first 70km outside of the Toronto core is included in our base rate and $50.00 for every additional 70km.",
  },
  {
    question: "If I live stream, can anyone online see my video?",
    answer: "We provide you with a private streaming page that is visible only to those with whom you've shared the link.",
  },
  {
    question: "How do we share our live stream and will it be private?",
    answer: "We provide you with a private unlisted link that is visible only to those with whom you've shared the link with. Your landing page (Dream-Page) is also a private unlisted link that is visible to those with whom you've shared the link with.",
  },
  {
    question: "What's needed to reserve my date?",
    answer: "We require a 50% retainer and a signed contract to reserve your date.",
  },
  {
    question: "How does payment work?",
    answer: "We accept bank email transfer, debit/credit cards or PayPal. 50% is required to reserve your date and the remaining amount is due 1 week before the wedding.",
  },
  {
    question: "What if I need to cancel or reschedule?",
    answer: "By reserving your date, we are saying \"no\" to other couples who may be interested. If you cancel completely, you will be refunded however much you've paid minus the 50% retainer which is non-refundable. If you need to reschedule, that's not a problem! We'll do our best to accommodate your new date and be flexible. If your new date is more than a year out, your remaining balance is subjected to yearly inflation.",
  },
  {
    question: "What happens if we need more hours than originally booked?",
    answer: "Don't worry, we will never leave you hanging on your wedding day. If you would like us to stay for additional hours onsite, we charge an hourly rate and request that payment is provided prior to the video being delivered.",
  },
  {
    question: "Do you offer a highlight film as well?",
    answer: "Yes, we can create a highlight film of your wedding day. Please don't hesitate to ask and we can create a custom package to suit your desired request.",
  },
];

export const WeddingFaq = () => (
  <section className="py-20 bg-secondary">
    <div className="container mx-auto px-4 max-w-3xl">
      <h2 className="font-display text-3xl md:text-4xl text-primary text-center mb-4">Wedding FAQs</h2>
      <p className="font-body text-muted-foreground text-center mb-10">Answers about your livestream, recording, privacy, travel and booking.</p>
      <Accordion type="single" collapsible className="w-full">
        {weddingFaqItems.map((item, index) => (
          <AccordionItem key={item.question} value={`wedding-faq-${index}`} className="border-b border-border">
            <AccordionTrigger className="text-left font-body text-accent hover:text-accent/80 uppercase tracking-wider text-xs md:text-sm font-semibold py-5">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground font-body text-sm leading-relaxed pb-6">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);
