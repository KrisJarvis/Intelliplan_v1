import React from 'react';
import ShieldIcon from '@mui/icons-material/Security';
import KeyIcon from '@mui/icons-material/VpnKey';
import CodeIcon from '@mui/icons-material/Code';
import HubIcon from '@mui/icons-material/Hub';

export default function AzureSecurity() {
  return (
    <section id="security" className="w-full py-20 bg-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full opacity-10 blur-[80px] bg-brand-blue/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column (Security Info cards) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-600">
                <ShieldIcon />
              </div>
              <h3 className="font-display font-semibold text-base text-brand-dark">Zero-Copy Sovereignty</h3>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                Your historical databases, logs, and sensitive customer transaction metrics remain entirely within your Azure tenant boundaries. We never copy or transfer data to external servers.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <KeyIcon />
              </div>
              <h3 className="font-display font-semibold text-base text-brand-dark">Microsoft Entra ID (AAD)</h3>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                Configure access controls natively. Identity management, authentication protocols, and role-based access control (RBAC) are powered directly by your Azure Active Directory settings.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-600">
                <HubIcon />
              </div>
              <h3 className="font-display font-semibold text-base text-brand-dark">Private Link Endpoints</h3>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                Establish private, encrypted channels between Azure SQL, Synapse Analytics, and IntelliPlan nodes. Keep your pipeline traffic off the public internet.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-600">
                <CodeIcon />
              </div>
              <h3 className="font-display font-semibold text-base text-brand-dark">Compliance & Auditing</h3>
              <p className="font-sans text-xs text-slate-500 leading-relaxed">
                Natively logs optimization and forecast runs to Azure Monitor. Align effortlessly with GDPR, HIPAA, and SOC2 compliance audits using native Microsoft tooling.
              </p>
            </div>

          </div>

          {/* Right Column (Sales Pitch & Callout) */}
          <div className="lg:col-span-5 flex flex-col gap-6 text-left">
            <span className="text-xs font-medium text-violet-600 uppercase tracking-widest">Security</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-dark leading-tight">
              Your data stays in your Azure tenant
            </h2>
            <p className="font-sans text-slate-500 leading-relaxed text-sm">
              Unlike other supply chain SaaS platforms that force you to replicate sensitive ERP data to third-party databases, IntelliPlan installs as an **Azure-Native Application**.
            </p>
            <p className="font-sans text-slate-500 leading-relaxed text-sm">
              Your planning tables, margin calculations, and proprietary algorithms stay 100% within your secure cloud boundary, governed by your company's own security policies.
            </p>

            <div className="border-t border-slate-100 pt-6 mt-2">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-brand-blue font-bold shrink-0">
                  AZ
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm text-slate-800">Microsoft Azure Certified Partner</h4>
                  <p className="font-sans text-xs text-slate-400">Available to purchase via Microsoft Azure Portal with Azure Consumption Commitment (MACC) credits.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
