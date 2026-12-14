import PageTransition from '../components/common/PageTransition';
import SectionHeading from '../components/common/SectionHeading';
import ContactChannels from '../components/contact/ContactChannels';
import ContactForm from '../components/contact/ContactForm';
import '../components/contact/Contact.css';

export default function Contact() {
  return (
    <PageTransition variant="flip" title="Liên hệ">
      <div className="container">
        <SectionHeading
          as="h1"
          eyebrow="Contact"
          title="Liên hệ với mình"
          description="Có cơ hội thực tập, dự án hay chỉ muốn chào hỏi? Gửi lời nhắn bên dưới hoặc qua các kênh khác."
        />
        <div className="contact-layout">
          <section aria-labelledby="form-title">
            <h2 id="form-title" className="visually-hidden">
              Form liên hệ
            </h2>
            <ContactForm />
          </section>
          <ContactChannels />
        </div>
      </div>
    </PageTransition>
  );
}
