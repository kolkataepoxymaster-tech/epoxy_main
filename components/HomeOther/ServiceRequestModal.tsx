'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useCreateLeadMutation } from '@/services/api/lead/lead.hooks';
import { ServiceRequestFormValues, serviceRequestSchema } from '@/services/api/lead/lead.schema';
import { useToast } from '@/hooks/useToast';
import { READINESS_OPTIONS, SERVICE_OPTIONS } from '@/json/academyData';
import { sanitizeDigits } from '@/lib/validation';
import { ReadinessOption, ServiceOption } from '@/typescript/types/common.types';
import { useModalStore } from '@/zustand/useModalStore';

const INITIAL_VALUES: ServiceRequestFormValues = {
  name: '',
  phone: '',
  pincode: '',
  service: '',
  email: '',
  readiness: '',
  notes: '',
};

export function ServiceRequestModal() {
  const { isOpen, preselectedService, closeModal } = useModalStore();
  const { success, error: showErrorToast } = useToast();
  const mutation = useCreateLeadMutation();

  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ServiceRequestFormValues>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: INITIAL_VALUES,
  });

  useEffect(() => {
    if (preselectedService) {
      setValue('service', preselectedService, { shouldValidate: true });
    }
  }, [preselectedService, setValue]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (isOpen) {
      document.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const onSubmit = async (values: ServiceRequestFormValues) => {
    setServerError(null);
    setSuccessMessage(null);

    try {
      const res = await mutation.mutateAsync({
        name: values.name.trim(),
        phone: values.phone,
        pincode: values.pincode,
        service: values.service as ServiceOption,
        email: values.email.trim() || undefined,
        readiness: values.readiness as ReadinessOption,
        notes: values.notes.trim() || undefined,
      });

      setSuccessMessage(res.message);
      success(res.message);
      reset(INITIAL_VALUES);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to submit request.';
      setServerError(message);
      showErrorToast(message);
    }
  };

  return (
    <div
      className="modal"
      role="dialog"
      aria-label="Service request"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="dialog">
        <button type="button" className="close" onClick={closeModal} aria-label="Close">
          ✕
        </button>
        <h4>Request a Service</h4>
        <p style={{ color: 'var(--muted)', fontSize: '0.9rem', marginTop: 0 }}>
          Share a few details and our team will call you back shortly.
        </p>

        {successMessage && <div className="alert alert-success">{successMessage}</div>}
        {serverError && <div className="alert alert-error">{serverError}</div>}

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
            Full Name*
          </label>
          <div className="input-icon-wrap">
            <svg width="18" height="18" fill="none" stroke="#c66a1f" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input placeholder="Enter your full name" {...register('name')} />
          </div>
          {errors.name && <span className="error-message" style={{ marginBottom: 8 }}>{errors.name.message}</span>}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
            Phone Number*
          </label>
          <div className="input-icon-wrap">
            <svg width="18" height="18" fill="none" stroke="#c66a1f" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <input
              type="tel"
              placeholder="Enter 10-digit phone number"
              maxLength={10}
              {...register('phone', {
                onChange: (e) => {
                  e.target.value = sanitizeDigits(e.target.value, 10);
                },
              })}
            />
          </div>
          {errors.phone && <span className="error-message" style={{ marginBottom: 8 }}>{errors.phone.message}</span>}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
            Pincode*
          </label>
          <div className="input-icon-wrap">
            <svg width="18" height="18" fill="none" stroke="#c66a1f" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <input
              type="text"
              placeholder="Enter 6-digit pincode"
              maxLength={6}
              {...register('pincode', {
                onChange: (e) => {
                  e.target.value = sanitizeDigits(e.target.value, 6);
                },
              })}
            />
          </div>
          {errors.pincode && <span className="error-message" style={{ marginBottom: 8 }}>{errors.pincode.message}</span>}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
            Service Type*
          </label>
          <div className="input-icon-wrap">
            <svg width="18" height="18" fill="none" stroke="#c66a1f" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
            </svg>
            <select {...register('service')}>
              <option value="">Select Service Type</option>
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          {errors.service && <span className="error-message" style={{ marginBottom: 8 }}>{errors.service.message}</span>}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
            Email
          </label>
          <div className="input-icon-wrap">
            <svg width="18" height="18" fill="none" stroke="#c66a1f" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <input
              type="email"
              placeholder="Enter email (optional)"
              {...register('email', {
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/\s/g, '');
                },
              })}
            />
          </div>
          {errors.email && <span className="error-message" style={{ marginBottom: 8 }}>{errors.email.message}</span>}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 8 }}>
            How ready are you to get started?*
          </label>
          <div className="intent-grid" style={errors.readiness ? { marginBottom: 6 } : undefined}>
            {READINESS_OPTIONS.map((opt) => (
              <label key={opt} className="intent-card">
                <input type="radio" value={opt} {...register('readiness')} />
                <div className="intent-inner">{opt}</div>
              </label>
            ))}
          </div>
          {errors.readiness && (
            <span className="error-message" style={{ marginBottom: 12 }}>
              {errors.readiness.message}
            </span>
          )}

          <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
            Additional Notes
          </label>
          <textarea
            rows={3}
            placeholder="Tell us more about your requirements (optional)"
            {...register('notes')}
          />
          {errors.notes && <span className="error-message" style={{ marginBottom: 8 }}>{errors.notes.message}</span>}

          <button
            type="submit"
            className="btn"
            disabled={mutation.isPending}
            style={{
              width: '100%',
              marginTop: 10,
              background: '#c66a1f',
              color: '#fff',
              fontWeight: 'bold',
              padding: 14,
              borderRadius: 10,
              fontSize: '1rem',
              boxShadow: '0 4px 12px rgba(198,106,31,0.3)',
            }}
          >
            {mutation.isPending ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
}
