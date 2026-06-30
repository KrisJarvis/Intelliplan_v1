import React, { useState } from 'react';
import { TextField, Button, Select, MenuItem, InputLabel, FormControl, Alert, Box } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    industry: '',
    revenue: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.industry) newErrors.industry = 'Please select an industry';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="contact" className="w-full py-20 bg-gradient-to-b from-white to-[#e0f2fe]/30 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute left-[-10%] bottom-[-10%] w-96 h-96 rounded-full opacity-10 blur-[80px] bg-brand-blue/30 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Pitch Panel (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <span className="text-xs font-medium text-brand-blue uppercase tracking-widest">Get in touch</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark leading-tight">
              Talk to our team
            </h2>
            <p className="font-sans text-slate-500 leading-relaxed text-sm">
              Schedule a personalized consultation with our supply chain engineers. Learn how IntelliPlan can integrate with your existing databases to recover lost revenue and slash stockout rates.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex gap-3 items-center">
                <CheckCircleOutlinedIcon className="text-green-500" sx={{ fontSize: 20 }} />
                <span className="font-sans text-xs text-slate-600 font-medium">1-on-1 architecture review</span>
              </div>
              <div className="flex gap-3 items-center">
                <CheckCircleOutlinedIcon className="text-green-500" sx={{ fontSize: 20 }} />
                <span className="font-sans text-xs text-slate-600 font-medium">Custom savings projection using your data volumes</span>
              </div>
              <div className="flex gap-3 items-center">
                <CheckCircleOutlinedIcon className="text-green-500" sx={{ fontSize: 20 }} />
                <span className="font-sans text-xs text-slate-600 font-medium">Co-setup assistance in your Azure sandbox</span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 mt-2">
              <span className="text-xs font-bold text-slate-400 block mb-2 uppercase">Or Get It Instantly</span>
              <a 
                href="https://marketplace.microsoft.com/en-us/product/saas/intellimark.intelliplan?tab=overview&signInModalType=1&ctaType=7"
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs font-semibold text-brand-blue hover:text-brand-blue-dark flex items-center gap-1 transition-colors"
              >
                Go to Microsoft Azure Marketplace &rarr;
              </a>
            </div>
          </div>

          {/* Form Panel (Right) */}
          <div className="lg:col-span-7 bg-white border border-slate-200/60 rounded-3xl p-6 md:p-8 shadow-xl shadow-slate-100">
            {submitted ? (
              <Box className="flex flex-col items-center justify-center text-center py-12 gap-4">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-2">
                  <CheckCircleOutlinedIcon sx={{ fontSize: 36 }} />
                </div>
                <h3 className="font-display font-bold text-2xl text-brand-dark">Demo Request Received!</h3>
                <p className="font-sans text-sm text-slate-500 max-w-sm">
                  Thank you for reaching out. One of our Azure-certified supply chain engineers will email you within 24 hours to schedule your session.
                </p>
                <Button 
                  variant="outlined" 
                  onClick={() => setSubmitted(false)}
                  sx={{ 
                    mt: 2, 
                    textTransform: 'none', 
                    fontWeight: 600, 
                    borderColor: '#008AE5', 
                    color: '#008AE5',
                    '&:hover': { borderColor: '#0071DB', backgroundColor: 'rgba(0,138,229,0.04)' }
                  }}
                >
                  Send another message
                </Button>
              </Box>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <h3 className="font-display font-bold text-xl text-brand-dark mb-2">Book Your Demo</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Full Name *"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    error={!!errors.fullName}
                    helperText={errors.fullName}
                    variant="outlined"
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                  />
                  <TextField
                    fullWidth
                    label="Business Email *"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={!!errors.email}
                    helperText={errors.email}
                    variant="outlined"
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <TextField
                    fullWidth
                    label="Company Name *"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    error={!!errors.company}
                    helperText={errors.company}
                    variant="outlined"
                    size="small"
                    sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                  />
                  <FormControl fullWidth size="small" error={!!errors.industry}>
                    <InputLabel id="industry-label">Industry *</InputLabel>
                    <Select
                      labelId="industry-label"
                      label="Industry *"
                      name="industry"
                      value={formData.industry}
                      onChange={handleChange}
                      sx={{ borderRadius: '8px' }}
                    >
                      <MenuItem value="retail">Retail & E-commerce</MenuItem>
                      <MenuItem value="manufacturing">Manufacturing</MenuItem>
                      <MenuItem value="logistics">Logistics & Transport</MenuItem>
                      <MenuItem value="finance">Finance & Capital Markets</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </div>

                <FormControl fullWidth size="small">
                  <InputLabel id="revenue-label">Estimated Monthly Revenue</InputLabel>
                  <Select
                    labelId="revenue-label"
                    label="Estimated Monthly Revenue"
                    name="revenue"
                    value={formData.revenue}
                    onChange={handleChange}
                    sx={{ borderRadius: '8px' }}
                  >
                    <MenuItem value="under-100k">Under $100k</MenuItem>
                    <MenuItem value="100k-500k">$100k - $500k</MenuItem>
                    <MenuItem value="500k-2m">$500k - $2M</MenuItem>
                    <MenuItem value="above-2m">Above $2M</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Tell us about your forecasting or inventory challenges..."
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  variant="outlined"
                  size="small"
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<SendIcon />}
                  sx={{
                    textTransform: 'none',
                    fontWeight: 700,
                    backgroundColor: '#008AE5',
                    borderRadius: '8px',
                    py: 1.2,
                    mt: 1,
                    fontFamily: 'Inter',
                    boxShadow: '0 4px 14px rgba(0, 138, 229, 0.25)',
                    '&:hover': { backgroundColor: '#0071DB' }
                  }}
                >
                  Request Demo Session
                </Button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
