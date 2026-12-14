import { AnimatePresence, motion } from 'framer-motion';
import Icon from '../common/Icon';

/**
 * Field form có label gắn với input (htmlFor), thông báo lỗi liên kết qua aria-describedby,
 * trạng thái hợp lệ / lỗi, đếm ký tự tùy chọn.
 */
export default function FormField({ id, label, as = 'input', error, touched, value, hint, counter, inputRef, required = true, ...inputProps }) {
  const Control = as;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const hasError = Boolean(touched && error);
  const isValid = Boolean(touched && !error && value);
  const describedBy = [hasError && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={`form-field ${hasError ? 'has-error' : ''} ${isValid ? 'is-valid' : ''}`}>
      <div className="form-field__label-row">
        <label htmlFor={id}>
          {label} {required && <span className="form-field__required" aria-hidden="true">*</span>}
        </label>
        {counter && (
          <span className={`form-field__counter ${counter.current < counter.min ? 'is-short' : ''}`} aria-live="polite">
            {counter.current}/{counter.max}
          </span>
        )}
      </div>

      <div className="form-field__control">
        <Control
          id={id}
          ref={inputRef}
          value={value}
          aria-invalid={hasError}
          aria-describedby={describedBy}
          aria-required={required}
          {...inputProps}
        />
        {isValid && <Icon name="check" size={18} className="form-field__status" />}
      </div>

      {hint && !hasError && (
        <p id={hintId} className="form-field__hint">
          {hint}
        </p>
      )}

      <AnimatePresence initial={false}>
        {hasError && (
          <motion.p
            id={errorId}
            className="form-field__error"
            role="alert"
            initial={{ opacity: 0, height: 0, y: -4 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Icon name="alert" size={14} /> {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
