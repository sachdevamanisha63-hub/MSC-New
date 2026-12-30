import { useState } from "react";
import type { HomeFaqsData } from "@/data/home/homeFaqsData";
import { homeHeadingFont } from "@/types/homeHeadingFont";
import { useReveal } from "@/types/useReveal";

export default function HomeFaqs({ data }: { data: HomeFaqsData }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useReveal<HTMLElement>();
  const activeFaq = data.faqs[activeIndex];

  return (
    <section className="home-section home-faqs" ref={sectionRef}>
      <div className="container">
        <h2 className={`home-section-title home-reveal-item ${homeHeadingFont.className}`}>{data.title}</h2>

        <div className="home-faqs-layout home-reveal-item">
          <ul className="home-faqs-list">
            {data.faqs.map((faq, index) => (
              <li key={faq.question}>
                <button type="button" className="home-faqs-question" aria-expanded={index === activeIndex} onClick={() => setActiveIndex(index)}>
                  {faq.question}
                </button>
                {index === activeIndex && <p className="home-faqs-inline-answer">{faq.answer}</p>}
              </li>
            ))}
          </ul>

          <div className="home-faqs-conversation" aria-live="polite">
            <div className="home-faqs-messages" key={activeFaq.question}>
              <p className="home-faqs-bubble home-faqs-bubble-question">{activeFaq.question}</p>
              <p className="home-faqs-bubble home-faqs-bubble-answer">{activeFaq.answer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
