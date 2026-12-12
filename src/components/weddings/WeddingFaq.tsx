import { weddingFaqItems } from "@/lib/wedding-faq";
export const WeddingFaq = () => (
  <section className="wrap section options">
    <h2 className="display">Wedding FAQs</h2>
    <div>
      {weddingFaqItems.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  </section>
);
