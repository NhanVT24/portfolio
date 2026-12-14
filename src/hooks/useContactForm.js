import { useCallback, useRef, useState } from 'react';
import { CONTACT_DRAFT_KEY } from '../constants/config';
import { sendContactMessage } from '../services/contactService';
import { validateContactForm, validateField } from '../utils/validation';
import { useLocalStorage } from './useLocalStorage';

export const INITIAL_VALUES = { name: '', email: '', subject: '', message: '' };

/** Trạng thái form: idle → submitting → success | error */
export const FORM_STATUS = { IDLE: 'idle', SUBMITTING: 'submitting', SUCCESS: 'success', ERROR: 'error' };

/**
 * Toàn bộ logic form liên hệ: lưu nháp, validate theo field (onBlur + onChange sau khi đã chạm),
 * validate toàn form khi submit, focus field lỗi đầu tiên, trạng thái loading/success/error.
 */
export function useContactForm() {
  const [values, setValues, clearDraft] = useLocalStorage(CONTACT_DRAFT_KEY, INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState(FORM_STATUS.IDLE);
  const [submitError, setSubmitError] = useState('');
  const [lastSubmission, setLastSubmission] = useState(null);
  const fieldRefs = useRef({});

  const registerRef = useCallback(
    (name) => (element) => {
      fieldRefs.current[name] = element;
    },
    [],
  );

  const handleChange = useCallback(
    (event) => {
      const { name, value } = event.target;
      setValues((prev) => ({ ...prev, [name]: value }));
      if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    },
    [setValues, touched],
  );

  const handleBlur = useCallback((event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  }, []);

  const reset = useCallback(() => {
    setValues(INITIAL_VALUES);
    clearDraft();
    setErrors({});
    setTouched({});
    setStatus(FORM_STATUS.IDLE);
    setSubmitError('');
  }, [setValues, clearDraft]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (status === FORM_STATUS.SUBMITTING) return;

    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = Object.keys(INITIAL_VALUES).find((key) => nextErrors[key]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    setStatus(FORM_STATUS.SUBMITTING);
    setSubmitError('');
    try {
      const result = await sendContactMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setLastSubmission(result);
      setValues(INITIAL_VALUES);
      clearDraft();
      setTouched({});
      setStatus(FORM_STATUS.SUCCESS);
    } catch (error) {
      setSubmitError(error.message);
      setStatus(FORM_STATUS.ERROR);
    }
  };

  const hasDraft = Object.values(values).some((v) => v.trim() !== '');

  return {
    values,
    errors,
    touched,
    status,
    submitError,
    lastSubmission,
    hasDraft,
    isSubmitting: status === FORM_STATUS.SUBMITTING,
    registerRef,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  };
}
