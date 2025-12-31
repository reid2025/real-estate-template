import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "Can OFWs buy property in the Philippines?",
      answer:
        "Yes, absolutely! We specialize in assisting OFWs with remote buying, documentation, and virtual tours. We understand the unique challenges of buying property from abroad and provide dedicated support throughout the entire process.",
    },
    {
      question: "What types of properties do you offer?",
      answer:
        "We offer a comprehensive range of properties including condos, house and lot, townhouses, pre-selling units, ready-for-occupancy properties, and investment properties across the Philippines.",
    },
    {
      question: "Do you help with bank financing?",
      answer:
        "Yes, we provide complete assistance with bank loan processing and requirements. We work with various banks and can help you find the best financing options for your situation.",
    },
    {
      question: "Is it safe to buy pre-selling properties?",
      answer:
        "Yes, when guided by a licensed agent and reputable developers. We only work with trusted, established developers and ensure all legal documentation is in order to protect your investment.",
    },
    {
      question: "How much are your professional fees?",
      answer:
        "Our fees are competitive and transparent. We'll discuss all costs upfront during your free consultation so there are no surprises. Fees typically vary based on the property type and transaction.",
    },
    {
      question: "How long does the buying process take?",
      answer:
        "The timeline varies depending on the property type and financing method. Cash purchases can be faster, while financed purchases typically take 2-3 months. We'll guide you through each step and keep you informed throughout.",
    },
  ]

  return (
    <section id="faq" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Common Questions</span>
          <h2 className="font-sans text-3xl md:text-5xl font-bold mb-6 text-balance text-primary">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Everything you need to know about buying property in the Philippines
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-secondary/5 px-6 border-none rounded-xl data-[state=open]:bg-secondary/10 hover:bg-secondary/10 transition-colors duration-300">
                <AccordionTrigger className="text-left font-sans font-semibold text-lg hover:text-primary py-6 text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
