import React, { useState } from 'react';
import Input from '../common/Input';
import Button from '../common/Button';
import { validateCheckoutForm, isValidEmail, isValidPhone, isValidZip } from '../../utils/validators';

export default function ShippingStep({ data, onNext }) {
  const [formData, setFormData] = useState({
    fullName: data.fullName || '',
    email: data.email || '',
    phone: data.phone || '',
    address: data.address || '',
    city: data.city || '',
    state: data.state || '',
    zipCode: data.zipCode || '',
    country: data.country || 'India',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    // Validate individual field on blur
    if (field === 'fullName' && (!formData.fullName || formData.fullName.length < 2)) {
      setErrors((prev) => ({ ...prev, fullName: 'Full name is required (min 2 chars)' }));
    } else if (field === 'email' && !isValidEmail(formData.email)) {
      setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address' }));
    } else if (field === 'phone' && !isValidPhone(formData.phone)) {
      setErrors((prev) => ({ ...prev, phone: 'Valid phone number required (10+ digits)' }));
    } else if (field === 'address' && (!formData.address || formData.address.length < 5)) {
      setErrors((prev) => ({ ...prev, address: 'Street address is required' }));
    } else if (field === 'city' && !formData.city) {
      setErrors((prev) => ({ ...prev, city: 'City is required' }));
    } else if (field === 'state' && !formData.state) {
      setErrors((prev) => ({ ...prev, state: 'State/Province is required' }));
    } else if (field === 'zipCode' && !isValidZip(formData.zipCode)) {
      setErrors((prev) => ({ ...prev, zipCode: 'Valid ZIP code required' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { errors: validationErrors, isValid } = validateCheckoutForm(formData);
    if (!isValid) {
      setErrors(validationErrors);
      setTouched({
        fullName: true,
        email: true,
        phone: true,
        address: true,
        city: true,
        state: true,
        zipCode: true,
      });
      return;
    }
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="checkout-step-form" noValidate>
      <h3 className="step-section-title">Shipping & Contact Details</h3>
      <p className="step-section-desc">Please enter the destination address for your books.</p>

      <div className="form-grid-2">
        <Input
          label="Full Name"
          name="fullName"
          id="checkout-fullName"
          value={formData.fullName}
          onChange={handleChange}
          onBlur={() => handleBlur('fullName')}
          error={touched.fullName ? errors.fullName : undefined}
          isValid={touched.fullName && !errors.fullName && formData.fullName.length >= 2}
          placeholder="Enter your full name"
          required
        />
        <Input
          label="Email Address"
          type="email"
          name="email"
          id="checkout-email"
          value={formData.email}
          onChange={handleChange}
          onBlur={() => handleBlur('email')}
          error={touched.email ? errors.email : undefined}
          isValid={touched.email && !errors.email && isValidEmail(formData.email)}
          placeholder="name@example.com"
          required
        />
      </div>

      <div className="form-grid-2">
        <Input
          label="Phone Number"
          type="tel"
          name="phone"
          id="checkout-phone"
          value={formData.phone}
          onChange={handleChange}
          onBlur={() => handleBlur('phone')}
          error={touched.phone ? errors.phone : undefined}
          isValid={touched.phone && !errors.phone && isValidPhone(formData.phone)}
          placeholder="10-digit mobile number"
          required
        />
        <div className="input-group">
          <label className="input-label" htmlFor="checkout-country">
            Country <span className="input-required">*</span>
          </label>
          <select
            id="checkout-country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="input-field"
          >
            <option value="India">India</option>
            <option value="United States">United States</option>
            <option value="Canada">Canada</option>
            <option value="United Kingdom">United Kingdom</option>
            <option value="Australia">Australia</option>
            <option value="Germany">Germany</option>
          </select>
        </div>
      </div>

      <Input
        label="Street Address"
        name="address"
        id="checkout-address"
        value={formData.address}
        onChange={handleChange}
        onBlur={() => handleBlur('address')}
        error={touched.address ? errors.address : undefined}
        isValid={touched.address && !errors.address && formData.address.length >= 5}
        placeholder="Flat/House no., Building, Street"
        required
      />

      <div className="form-grid-3">
        <Input
          label="City"
          name="city"
          id="checkout-city"
          value={formData.city}
          onChange={handleChange}
          onBlur={() => handleBlur('city')}
          error={touched.city ? errors.city : undefined}
          isValid={touched.city && !errors.city && formData.city.length >= 2}
          placeholder="City"
          required
        />
        <Input
          label="State / Province"
          name="state"
          id="checkout-state"
          value={formData.state}
          onChange={handleChange}
          onBlur={() => handleBlur('state')}
          error={touched.state ? errors.state : undefined}
          isValid={touched.state && !errors.state && formData.state.length >= 2}
          placeholder="State"
          required
        />
        <Input
          label="ZIP / Postal Code"
          name="zipCode"
          id="checkout-zip"
          value={formData.zipCode}
          onChange={handleChange}
          onBlur={() => handleBlur('zipCode')}
          error={touched.zipCode ? errors.zipCode : undefined}
          isValid={touched.zipCode && !errors.zipCode && isValidZip(formData.zipCode)}
          placeholder="PIN / Postal Code"
          required
        />
      </div>

      <div className="step-actions-row">
        <div />
        <Button type="submit" variant="primary" size="lg">
          Continue to Payment →
        </Button>
      </div>
    </form>
  );
}
