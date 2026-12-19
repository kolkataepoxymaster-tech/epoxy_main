'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useEnrollOptionsQuery } from '@/services/api/course/course.hooks';
import { useSubmitEnrollmentMutation } from '@/services/api/enrollment/enrollment.hooks';
import {
  EnrollmentFormInput,
  EnrollmentFormValues,
  enrollmentSchema,
} from '@/services/api/enrollment/enrollment.schema';
import { useToast } from '@/hooks/useToast';
import { FEATURED_COURSE_FALLBACK } from '@/json/academyData';
import { ROUTES } from '@/lib/routes';
import { formatInr, sanitizeDigits } from '@/lib/validation';
import {
  AccommodationOption,
  CourseSession,
  PaymentOptionItem,
  StaffMember,
} from '@/typescript/interface/course.interface';
import { SubmitEnrollmentResponse } from '@/typescript/interface/enrollment.interface';
import { AccommodationPreviewPanel } from './AccommodationPreviewPanel';
import { EnrollSuccessModal } from './EnrollSuccessModal';
import { OrderSummaryCard } from './OrderSummaryCard';

interface EnrollFormProps {
  initialCourseName?: string;
  initialCourseFee?: number;
  initialCourseDuration?: string;
}

const DEFAULT_SESSIONS: CourseSession[] = [
  { id: 'batch-a', label: 'Upcoming Batch A – 4 Days Intensive (Guwahati, Assam)' },
  { id: 'batch-b', label: 'Upcoming Batch B – 4 Days Intensive (Guwahati, Assam)' },
];

const DEFAULT_STAFF: StaffMember[] = [
  { id: 'staff-1', name: 'Admission Desk (Guwahati)' },
  { id: 'staff-2', name: 'Lead Trainer Counselor' },
];

const DEFAULT_ENROLLMENT_VALUES: EnrollmentFormInput = {
  fullName: '',
  contactNo: '',
  address: '',
  dateOfBirth: '',
  status: '',
  nationality: '',
  gender: '',
  postcode: '',
  city: '',
  state: '',
  email: '',
  profilePhoto: null,
  aadharCard: null,
  aadharBackCard: null,
  sessionId: '',
  referralCode: '',
  staffId: '',
  roomStaying: false,
  rentAmount: '',
  accommodationId: '',
  paymentPlan: 'full',
  agreeTerms: false,
};

export function EnrollForm({
  initialCourseName,
  initialCourseFee,
  initialCourseDuration,
}: EnrollFormProps) {
  const { data: options } = useEnrollOptionsQuery();
  const submitMutation = useSubmitEnrollmentMutation();
  const { success, error: showErrorToast } = useToast();

  const courseName = initialCourseName || options?.courseName || FEATURED_COURSE_FALLBACK.name;
  const courseDuration =
    initialCourseDuration || options?.courseDuration || FEATURED_COURSE_FALLBACK.duration;
  const baseFee =
    typeof initialCourseFee === 'number' && initialCourseFee > 0
      ? initialCourseFee
      : options?.courseFee || FEATURED_COURSE_FALLBACK.price;

  const sessions = options?.sessions?.length ? options.sessions : DEFAULT_SESSIONS;
  const staff = options?.staff?.length ? options.staff : DEFAULT_STAFF;
  const accommodations: AccommodationOption[] = useMemo(
    () => options?.accommodations || [],
    [options?.accommodations],
  );

  const paymentOptions: PaymentOptionItem[] = useMemo(() => {
    if (options?.paymentOptions?.length && !initialCourseFee) {
      return options.paymentOptions;
    }
    return [
      { id: 'full', name: `${courseName} (Full Payment)`, price: baseFee },
      { id: 'part', name: 'Seat Booking / Part Payment', price: Math.round(baseFee * 0.4) },
    ];
  }, [options?.paymentOptions, initialCourseFee, courseName, baseFee]);

  const {
    register,
    control,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<EnrollmentFormInput, unknown, EnrollmentFormValues>({
    resolver: zodResolver(enrollmentSchema),
    defaultValues: DEFAULT_ENROLLMENT_VALUES,
  });

  const roomStaying = useWatch({ control, name: 'roomStaying' });
  const accommodationId = useWatch({ control, name: 'accommodationId' });
  const paymentPlan = useWatch({ control, name: 'paymentPlan' });

  const [profilePreview, setProfilePreview] = useState<string | null>(null);
  const [aadharPreview, setAadharPreview] = useState<string | null>(null);
  const [aadharBackPreview, setAadharBackPreview] = useState<string | null>(null);

  const [serverError, setServerError] = useState<string | null>(null);
  const [submission, setSubmission] = useState<SubmitEnrollmentResponse | null>(null);

  useEffect(() => {
    return () => {
      if (profilePreview) URL.revokeObjectURL(profilePreview);
      if (aadharPreview) URL.revokeObjectURL(aadharPreview);
      if (aadharBackPreview) URL.revokeObjectURL(aadharBackPreview);
    };
  }, [profilePreview, aadharPreview, aadharBackPreview]);

  const handleFileChange = (
    e: ChangeEvent<HTMLInputElement>,
    fieldName: 'profilePhoto' | 'aadharCard' | 'aadharBackCard',
    currentPreview: string | null,
    setPreview: (url: string | null) => void,
  ) => {
    const file = e.target.files?.[0] || null;
    if (currentPreview) URL.revokeObjectURL(currentPreview);
    setValue(fieldName, file, { shouldValidate: true, shouldDirty: true });
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const selectedAccommodation = useMemo(
    () => accommodations.find((a) => a.id === accommodationId) || null,
    [accommodations, accommodationId],
  );

  const selectedPlanPrice = useMemo(() => {
    const found = paymentOptions.find((p) => p.id === paymentPlan);
    return found ? found.price : baseFee;
  }, [paymentOptions, paymentPlan, baseFee]);

  const errorSummary = useMemo(() => {
    const messages = Object.values(errors)
      .map((err) => err?.message)
      .filter((msg): msg is string => Boolean(msg));
    if (serverError) {
      return [serverError, ...messages];
    }
    return messages;
  }, [errors, serverError]);

  const onInvalid = () => {
    setServerError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onSubmit = async (values: EnrollmentFormValues) => {
    setServerError(null);

    const formData = new FormData();
    formData.append('courseName', courseName);
    formData.append('courseDuration', courseDuration);
    formData.append('fullName', values.fullName.trim());
    formData.append('contactNo', values.contactNo);
    formData.append('address', values.address.trim());
    formData.append('dateOfBirth', values.dateOfBirth);
    formData.append('status', values.status);
    if (values.nationality.trim()) formData.append('nationality', values.nationality.trim());
    formData.append('gender', values.gender);
    if (values.postcode.trim()) formData.append('postcode', values.postcode.trim());
    if (values.city.trim()) formData.append('city', values.city.trim());
    if (values.state.trim()) formData.append('state', values.state.trim());
    formData.append('email', values.email.trim());
    formData.append('sessionId', values.sessionId);
    if (values.referralCode.trim()) {
      formData.append('referralCode', values.referralCode.trim().toUpperCase());
    }
    if (values.staffId) formData.append('staffId', values.staffId);
    formData.append('roomStaying', String(values.roomStaying));
    if (values.rentAmount) formData.append('rentAmount', values.rentAmount);
    if (values.accommodationId) formData.append('accommodationId', values.accommodationId);
    formData.append('paymentPlan', values.paymentPlan);
    formData.append('agreeTerms', String(values.agreeTerms));

    if (values.profilePhoto) formData.append('profilePhoto', values.profilePhoto);
    if (values.aadharCard) formData.append('aadharCard', values.aadharCard);
    if (values.aadharBackCard) formData.append('aadharBackCard', values.aadharBackCard);

    try {
      const result = await submitMutation.mutateAsync(formData);
      setSubmission(result);
      success(result.message);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to submit application.';
      setServerError(msg);
      showErrorToast(msg);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="container">
        <div className="application-layout">
          <div className="application-left">
            {errorSummary.length > 0 && (
              <div className="alert alert-error">
                <strong>Please fix the following:</strong>
                <ul style={{ margin: '6px 0 0 18px', padding: 0 }}>
                  {errorSummary.map((err) => (
                    <li key={err}>{err}</li>
                  ))}
                </ul>
              </div>
            )}

            <form id="applicationForm" onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
              <section className="form-section">
                <h3 className="section-header">A &nbsp; PERSONAL INFORMATION</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="fullName">
                      Full Name <span className="required">*</span>
                    </label>
                    <input type="text" id="fullName" {...register('fullName')} />
                    {errors.fullName && (
                      <span className="error-message">{errors.fullName.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactNo">
                      Contact No <span className="required">*</span>
                    </label>
                    <input
                      type="tel"
                      id="contactNo"
                      maxLength={10}
                      {...register('contactNo', {
                        onChange: (e) => {
                          e.target.value = sanitizeDigits(e.target.value, 10);
                        },
                      })}
                    />
                    {errors.contactNo && (
                      <span className="error-message">{errors.contactNo.message}</span>
                    )}
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="address">
                      Address <span className="required">*</span>
                    </label>
                    <input type="text" id="address" {...register('address')} />
                    {errors.address && (
                      <span className="error-message">{errors.address.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="dateOfBirth">
                      Date Of Birth <span className="required">*</span>
                    </label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      min="1900-01-01"
                      max="2100-12-31"
                      {...register('dateOfBirth')}
                    />
                    {errors.dateOfBirth && (
                      <span className="error-message">{errors.dateOfBirth.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label>
                      Status <span className="required">*</span>
                    </label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input type="radio" value="single" {...register('status')} />
                        Single
                      </label>
                      <label className="radio-label">
                        <input type="radio" value="married" {...register('status')} />
                        Married
                      </label>
                    </div>
                    {errors.status && (
                      <span className="error-message">{errors.status.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="nationality">Nationality</label>
                    <input type="text" id="nationality" {...register('nationality')} />
                  </div>

                  <div className="form-group">
                    <label>
                      Gender <span className="required">*</span>
                    </label>
                    <div className="radio-group">
                      <label className="radio-label">
                        <input type="radio" value="male" {...register('gender')} />
                        Male
                      </label>
                      <label className="radio-label">
                        <input type="radio" value="female" {...register('gender')} />
                        Female
                      </label>
                    </div>
                    {errors.gender && (
                      <span className="error-message">{errors.gender.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="postcode">Postcode</label>
                    <input type="text" id="postcode" {...register('postcode')} />
                  </div>

                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input type="text" id="city" {...register('city')} />
                  </div>

                  <div className="form-group">
                    <label htmlFor="state">State</label>
                    <input type="text" id="state" {...register('state')} />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">
                      E-Mail <span className="required">*</span>
                    </label>
                    <input type="email" id="email" {...register('email')} />
                    {errors.email && (
                      <span className="error-message">{errors.email.message}</span>
                    )}
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="profilePhoto">Profile Photo</label>
                    <input
                      type="file"
                      id="profilePhoto"
                      accept="image/*"
                      onChange={(e) =>
                        handleFileChange(e, 'profilePhoto', profilePreview, setProfilePreview)
                      }
                    />
                    {profilePreview && (
                      <img src={profilePreview} className="preview" alt="Profile preview" />
                    )}
                    {errors.profilePhoto && (
                      <span className="error-message">{errors.profilePhoto.message}</span>
                    )}
                  </div>

                  <div className="form-group full-width">
                    <div className="file-row">
                      <div>
                        <label htmlFor="aadharCard">
                          Aadhaar Card Front Side <span className="required">*</span>
                        </label>
                        <input
                          type="file"
                          id="aadharCard"
                          accept="image/*"
                          onChange={(e) =>
                            handleFileChange(e, 'aadharCard', aadharPreview, setAadharPreview)
                          }
                        />
                        {aadharPreview && (
                          <img src={aadharPreview} className="preview" alt="Aadhaar front preview" />
                        )}
                        {errors.aadharCard && (
                          <span className="error-message">{errors.aadharCard.message}</span>
                        )}
                      </div>

                      <div>
                        <label htmlFor="aadharBackCard">
                          Aadhaar Card Back Side <span className="required">*</span>
                        </label>
                        <input
                          type="file"
                          id="aadharBackCard"
                          accept="image/*"
                          onChange={(e) =>
                            handleFileChange(
                              e,
                              'aadharBackCard',
                              aadharBackPreview,
                              setAadharBackPreview,
                            )
                          }
                        />
                        {aadharBackPreview && (
                          <img
                            src={aadharBackPreview}
                            className="preview"
                            alt="Aadhaar back preview"
                          />
                        )}
                        {errors.aadharBackCard && (
                          <span className="error-message">{errors.aadharBackCard.message}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="form-section">
                <h3 className="section-header">B &nbsp; SESSION SELECTION</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="sessionId">
                      Select Session <span className="required">*</span>
                    </label>
                    <select id="sessionId" {...register('sessionId')}>
                      <option value="">Select Session</option>
                      {sessions.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                    {errors.sessionId && (
                      <span className="error-message">{errors.sessionId.message}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="referralCode">
                      Referral Code <span className="optional">(optional)</span>
                    </label>
                    <input
                      type="text"
                      id="referralCode"
                      placeholder="e.g. ABC123"
                      autoComplete="off"
                      style={{ textTransform: 'uppercase' }}
                      {...register('referralCode', {
                        onChange: (e) => {
                          e.target.value = e.target.value.toUpperCase();
                        },
                      })}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="staffSelect">
                      Admission Taken By <span className="optional">(staff)</span>
                    </label>
                    <select id="staffSelect" {...register('staffId')}>
                      <option value="">Select staff (optional)</option>
                      {staff.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </section>

              <section className="form-section">
                <h3 className="section-header">C &nbsp; STAYING INFORMATION</h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Room Staying?</label>
                    <label className="toggle-switch">
                      <input type="checkbox" {...register('roomStaying')} />
                      <span className="toggle-track">
                        <span className="toggle-thumb" />
                      </span>
                      <span className="toggle-label">{roomStaying ? 'Yes' : 'No'}</span>
                    </label>
                  </div>

                  <div className="form-group">
                    <label htmlFor="rentAmount">Rent Amount (₹)</label>
                    <input
                      type="number"
                      id="rentAmount"
                      placeholder="Enter rent if staying"
                      {...register('rentAmount')}
                    />
                  </div>
                </div>
              </section>

              {accommodations.length > 0 && (
                <section className="form-section">
                  <h3 className="section-header">
                    D &nbsp; ACCOMMODATION <span className="optional">(optional)</span>
                  </h3>
                  <p className="payment-subtitle">
                    Choose an accommodation option. The cost is added to your payment.
                  </p>
                  <div className="payment-grid">
                    {accommodations.map((acc) => (
                      <label key={acc.id} className="payment-card">
                        <input
                          type="radio"
                          value={acc.id}
                          {...register('accommodationId')}
                        />
                        <div className="payment-content">
                          <span className="payment-name">{acc.name}</span>
                          <span className="payment-price">{formatInr(acc.price)}</span>
                        </div>
                      </label>
                    ))}
                  </div>
                </section>
              )}

              <section className="form-section">
                <h3 className="payment-title">
                  {accommodations.length > 0 ? 'E' : 'D'} &nbsp; PAYMENT OPTIONS
                </h3>
                <p className="payment-subtitle">
                  Choose the payment option that best works for you.
                </p>
                <div className="payment-grid">
                  {paymentOptions.map((opt) => (
                    <label key={opt.id} className="payment-card">
                      <input type="radio" value={opt.id} {...register('paymentPlan')} />
                      <div className="payment-content">
                        <span className="payment-name">{opt.name}</span>
                        <span className="payment-price">{formatInr(opt.price)}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </section>

              <div className="form-group">
                <label className="terms-label">
                  <input type="checkbox" {...register('agreeTerms')} />
                  <span>
                    I have carefully read all the Instructions and I agree to all{' '}
                    <Link
                      href={ROUTES.TERMS}
                      className="terms-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Terms &amp; Conditions
                    </Link>
                  </span>
                </label>
                {errors.agreeTerms && (
                  <span className="error-message">{errors.agreeTerms.message}</span>
                )}
              </div>

              <div className="form-actions" style={{ marginTop: 20 }}>
                <button
                  type="submit"
                  className="submit-button"
                  disabled={submitMutation.isPending}
                >
                  {submitMutation.isPending ? 'Submitting…' : 'Submit Application'}
                </button>
              </div>
            </form>
          </div>

          <div className="application-right">
            <OrderSummaryCard
              courseName={courseName}
              courseDuration={courseDuration}
              selectedPlanPrice={selectedPlanPrice}
              selectedAccommodation={
                selectedAccommodation
                  ? { name: selectedAccommodation.name, price: selectedAccommodation.price }
                  : null
              }
            />
            <AccommodationPreviewPanel accommodation={selectedAccommodation} />
          </div>
        </div>
      </div>

      <EnrollSuccessModal submission={submission} onClose={() => setSubmission(null)} />
    </>
  );
}
