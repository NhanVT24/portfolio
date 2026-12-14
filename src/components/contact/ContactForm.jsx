import { AnimatePresence, motion } from 'framer-motion';
import { MESSAGE_MAX_LENGTH, MESSAGE_MIN_LENGTH } from '../../constants/config';
import { FORM_STATUS, useContactForm } from '../../hooks/useContactForm';
import { useToast } from '../../hooks/useToast';
import Button from '../common/Button';
import Icon from '../common/Icon';
import FormField from './FormField';

const FIELDS = [
  { name: 'name', label: 'Họ và tên', placeholder: 'Nguyễn Văn B', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'ban@congty.com', autoComplete: 'email', inputMode: 'email' },
  { name: 'subject', label: 'Tiêu đề', placeholder: 'Mời phỏng vấn vị trí Frontend Intern', autoComplete: 'off' },
];

export default function ContactForm() {
  const form = useContactForm();
  const { showToast } = useToast();
  const { values, errors, touched, status, isSubmitting } = form;

  const messageLength = values.message.trim().length;

  if (status === FORM_STATUS.SUCCESS) {
    return (
      <motion.div
        className="form-success card"
        role="status"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      >
        <motion.span
          className="form-success__icon"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 300, damping: 15 }}
        >
          <Icon name="check" size={36} strokeWidth={2.5} />
        </motion.span>
        <h3>Gửi thành công!</h3>
        <p className="muted">
          Cảm ơn <strong>{form.lastSubmission?.name}</strong>, mình đã nhận được lời nhắn “{form.lastSubmission?.subject}” và sẽ phản hồi
          qua <strong>{form.lastSubmission?.email}</strong> sớm nhất.
        </p>
        <Button
          variant="outline"
          icon="refresh"
          onClick={() => {
            form.reset();
            showToast('Bạn có thể gửi thêm lời nhắn mới.', 'info');
          }}
        >
          Gửi lời nhắn khác
        </Button>
      </motion.div>
    );
  }

  return (
    <form className="contact-form card" onSubmit={form.handleSubmit} noValidate aria-describedby="form-note">
      <div className="contact-form__grid">
        {FIELDS.map((field) => (
          <FormField
            key={field.name}
            id={`contact-${field.name}`}
            name={field.name}
            type={field.type ?? 'text'}
            label={field.label}
            placeholder={field.placeholder}
            autoComplete={field.autoComplete}
            inputMode={field.inputMode}
            value={values[field.name]}
            error={errors[field.name]}
            touched={touched[field.name]}
            onChange={form.handleChange}
            onBlur={form.handleBlur}
            inputRef={form.registerRef(field.name)}
            disabled={isSubmitting}
          />
        ))}

        <FormField
          as="textarea"
          id="contact-message"
          name="message"
          label="Nội dung"
          rows={6}
          placeholder="Xin chào, mình muốn trao đổi về…"
          value={values.message}
          error={errors.message}
          touched={touched.message}
          onChange={form.handleChange}
          onBlur={form.handleBlur}
          inputRef={form.registerRef('message')}
          disabled={isSubmitting}
          maxLength={MESSAGE_MAX_LENGTH}
          hint={`Tối thiểu ${MESSAGE_MIN_LENGTH} ký tự.`}
          counter={{ current: messageLength, min: MESSAGE_MIN_LENGTH, max: MESSAGE_MAX_LENGTH }}
        />
      </div>

      <AnimatePresence>
        {status === FORM_STATUS.ERROR && (
          <motion.p className="form-banner form-banner--error" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <Icon name="alert" size={18} /> {form.submitError}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="contact-form__footer">
        <p id="form-note" className="contact-form__note">
          <Icon name="info" size={14} />
          {form.hasDraft ? 'Bản nháp được tự động lưu trên trình duyệt.' : 'Các trường có dấu * là bắt buộc.'}
        </p>
        <div className="contact-form__actions">
          {form.hasDraft && !isSubmitting && (
            <Button variant="ghost" onClick={form.reset}>
              Xóa nháp
            </Button>
          )}
          <Button type="submit" size="lg" icon="send" loading={isSubmitting} disabled={isSubmitting}>
            {isSubmitting ? 'Đang gửi…' : 'Gửi lời nhắn'}
          </Button>
        </div>
      </div>
    </form>
  );
}
