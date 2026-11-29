import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';

const email = 'sukhmanaulakh54@gmail.com';
const whatsappNumber = '917814925762';

const whatsappMessage = encodeURIComponent(
  "Hi Sukhman, I visited your portfolio and would like to discuss a project."
);

export default function Contact() {
  return (
    <section className="section-pad contact-section" id="contact">
      <div className="container contact-inner">
        <span className="eyebrow">05 — START A CONVERSATION</span>

        <h2>
          Have a problem
          <br />
          worth <em>solving?</em>
        </h2>

        <p>
          Tell me what you are trying to make easier. It can start with a rough
          idea, a messy process or a question you have not figured out yet.
        </p>

        <div className="contact-actions">
          <a
            className="button button-light"
            href={`mailto:${email}?subject=${encodeURIComponent("Let's build something")}`}
          >
            <Mail size={16} /> Email me <ArrowUpRight size={16} />
          </a>

          <a
            className="contact-text-link"
            href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={16} />
            Message me on WhatsApp
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="contact-bottom">
          <span>OPEN TO INTERESTING PROBLEMS</span>
          <span>
            <MessageCircle size={14} />
            Based in India · Available for remote collaboration
          </span>
        </div>
      </div>
    </section>
  );
}
