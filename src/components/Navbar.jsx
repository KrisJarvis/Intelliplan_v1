import React, { useState, useEffect } from 'react';
import { Button, IconButton, Drawer, List, ListItem, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';

const navItems = [
  { label: 'Features', id: 'features' },
  { label: 'How It Works', id: 'how-it-works' },
  { label: 'Azure Sovereignty', id: 'security' },
  { label: 'Savings Calculator', id: 'calculator' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl z-50 transition-all duration-300 rounded-2xl md:rounded-full ${
      scrolled 
        ? 'py-3 bg-white/95 backdrop-blur-md shadow-lg border border-slate-200/60' 
        : 'py-5 bg-[#F1F5F9]/85 backdrop-blur-md border border-slate-200/40'
    }`}>
      <div className="w-full px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-12">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src="/logo.png" alt="IntelliPlan Logo" className="w-10 h-10 object-contain hover:scale-105 transition-transform duration-300" />
            <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-[#003B57]">
              Intelli<span className="bg-gradient-to-r from-brand-blue to-purple-600 bg-clip-text text-transparent">Plan</span>
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8 h-full">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="font-sans text-[15px] font-semibold text-slate-700 hover:text-brand-blue transition-colors cursor-pointer relative py-1.5 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-gradient-to-r after:from-brand-blue after:to-purple-600 after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-300"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center gap-4 h-full">
            <Button
              variant="text"
              onClick={() => handleNavClick('contact')}
              sx={{ 
                textTransform: 'none', 
                fontWeight: 600,
                fontSize: '0.95rem',
                color: '#144A6D',
                fontFamily: '"Nunito Sans", sans-serif',
                borderRadius: '12px',
                px: 3,
                height: '46px',
                '&:hover': { color: '#008AE5', backgroundColor: 'rgba(0, 138, 229, 0.08)' }
              }}
            >
              Book a Demo
            </Button>
            <Button
              variant="contained"
              href="https://marketplace.microsoft.com/en-us/product/saas/intellimark.intelliplan?tab=overview&signInModalType=1&ctaType=7"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                textTransform: 'none',
                fontWeight: 700,
                fontSize: '0.95rem',
                background: 'linear-gradient(135deg, #008AE5 0%, #7C3AED 100%)',
                borderRadius: '12px',
                px: 4,
                height: '46px',
                fontFamily: '"Nunito Sans", sans-serif',
                boxShadow: '0 4px 15px rgba(0, 138, 229, 0.25)',
                border: '1px solid rgba(255,255,255,0.1)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0071DB 0%, #6D28D9 100%)',
                  boxShadow: '0 6px 22px rgba(0, 138, 229, 0.4)',
                  transform: 'translateY(-0.5px)'
                },
                transition: 'all 0.25s ease-in-out'
              }}
            >
              Get This App
            </Button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <IconButton onClick={handleDrawerToggle} color="inherit">
              <MenuIcon />
            </IconButton>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        PaperProps={{
          sx: { width: '80%', maxWidth: '300px', p: 2 }
        }}
      >
        <Box className="flex justify-between items-center mb-6">
          <span className="font-display font-bold text-lg text-brand-dark dark:text-slate-100">Menu</span>
          <IconButton onClick={handleDrawerToggle}>
            <CloseIcon className="dark:text-slate-300" />
          </IconButton>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem button key={item.id} onClick={() => handleNavClick(item.id)} sx={{ borderRadius: '8px', mb: 1 }}>
              <ListItemText 
                primary={item.label} 
                primaryTypographyProps={{ 
                  fontFamily: 'Inter, sans-serif', 
                  fontWeight: 550, 
                  color: 'inherit' 
                }} 
                className="text-slate-600 dark:text-slate-300"
              />
            </ListItem>
          ))}
          <Box className="mt-8 flex flex-col gap-4">
            <Button
              fullWidth
              variant="outlined"
              onClick={() => handleNavClick('contact')}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                borderRadius: '8px',
                borderColor: '#008AE5',
                color: '#008AE5',
                '&:hover': { borderColor: '#0071DB', backgroundColor: 'rgba(0,138,229,0.04)' }
              }}
            >
              Book a Demo
            </Button>
            <Button
              fullWidth
              variant="contained"
              href="https://marketplace.microsoft.com/en-us/product/saas/intellimark.intelliplan?tab=overview&signInModalType=1&ctaType=7"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                backgroundColor: '#008AE5',
                borderRadius: '8px',
                '&:hover': { backgroundColor: '#0071DB' }
              }}
            >
              Get This App
            </Button>
          </Box>
        </List>
      </Drawer>
    </nav>
  );
}
