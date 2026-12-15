import React from 'react';
import { ExternalLink, Instagram, Settings } from 'lucide-react';
import type { ContactInfo } from '../types/academy';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  contact: ContactInfo;
  logoUrl?: string;
  onOpenCms: () => void;
}

export const Footer: React.FC<FooterProps> = ({ contact, logoUrl, onOpenCms }) => {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 text-neutral-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <BrandLogo variant="footer" logoUrl={logoUrl} />

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-800 hover:text-[#C8102E] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#C8102E]" aria-hidden="true" />
              {contact.instagramHandle}
            </a>
            <a
              href={contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-800 hover:text-[#C8102E] transition-colors whitespace-nowrap"
            >
              Official Website
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>
            © {new Date().getFullYear()} Airways Aviation Academy – Hyderabad. All rights reserved.
          </p>

          <button
            type="button"
            onClick={onOpenCms}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-[#C8102E] transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-[#C8102E]" aria-hidden="true" />
            Content & Enquiries Manager
          </button>
        </div>
      </div>
    </footer>
  );
};
