const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const { body, validationResult } = require('express-validator');

// ===== PAGE-SPECIFIC SEO DATA - CAPE TOWN =====
const seoData = {
    '/': {
        title: 'Blue Harmony Pools Cape Town - Professional Pool Lining & Renovation',
        description: 'Expert pool lining, renovation, and maintenance in Cape Town. Blue Skin technology for durable, leak-free pools. Free quotes. Local pool company serving Western Cape.'
    },
    '/about': {
        title: 'About Blue Harmony Pools Cape Town - Our Story & Commitment to Quality',
        description: 'Meet Blue Harmony Pools in Cape Town. A new pool company dedicated to quality, honesty, and customer satisfaction. Serving all Cape Town areas.'
    },
    '/services': {
        title: 'Pool Services Cape Town - Lining, Renovation, Maintenance & More',
        description: 'Comprehensive pool services in Cape Town including Blue Skin lining, renovations, maintenance, resurfacing, equipment installation, emergency repairs. 24/7 service available in Western Cape.'
    },
    '/contact': {
        title: 'Contact Blue Harmony Pools Cape Town - Free Quotes & Consultations',
        description: 'Contact Blue Harmony Pools in Cape Town for a free consultation. Get a quote for pool lining, renovation, maintenance, or repairs. Call, email, or WhatsApp us today.'
    },
    '/thanks': {
        title: 'Thank You - Blue Harmony Pools Cape Town',
        description: 'Thank you for contacting Blue Harmony Pools in Cape Town. We\'ll respond within 24 hours.'
    }
};

// Middleware to inject SEO data
router.use((req, res, next) => {
    const path = req.path;
    res.locals.title = seoData[path]?.title || 'Blue Harmony Pools Cape Town - Professional Pool Services';
    res.locals.description = seoData[path]?.description || 'Professional pool lining and renovation services in Cape Town with Blue Skin technology. Quality workmanship, honest pricing.';
    res.locals.currentPath = path;
    res.locals.schemaMarkup = ''; // Will be filled per page
    next();
});

// ===== SITEMAP.XML =====
router.get('/sitemap.xml', (req, res) => {
    const baseUrl = process.env.APP_URL || 'https://blueharmonypools.co.za';
    const today = new Date().toISOString().split('T')[0];
    
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
    <url>
        <loc>${baseUrl}/</loc>
        <lastmod>${today}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
        <image:image>
            <image:loc>${baseUrl}/images/hero-pool.jpg</image:loc>
            <image:title>Blue Harmony Pools Cape Town - Professional Pool Services</image:title>
            <image:caption>Beautiful swimming pool transformation in Cape Town</image:caption>
        </image:image>
    </url>
    <url>
        <loc>${baseUrl}/about</loc>
        <lastmod>${today}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
    <url>
        <loc>${baseUrl}/services</loc>
        <lastmod>${today}</lastmod>
        <changefreq>weekly</changefreq>
        <priority>0.9</priority>
    </url>
    <url>
        <loc>${baseUrl}/contact</loc>
        <lastmod>${today}</lastmod>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>
</urlset>`;
    
    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
});

// ===== ROBOTS.TXT =====
router.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.APP_URL || 'https://blueharmonypools.co.za';
    
    const robots = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml

# Crawl delay for slower bots
Crawl-delay: 10

# Host directive
Host: ${baseUrl}`;
    
    res.header('Content-Type', 'text/plain');
    res.send(robots);
});

// ===== HOMEPAGE WITH SCHEMA - CAPE TOWN =====
router.get('/', (req, res) => {
    const schemaMarkup = `
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "HomeAndConstructionBusiness",
        "name": "Blue Harmony Pools Cape Town",
        "alternateName": "Blue Harmony Pools - Pool Lining & Renovation Cape Town",
        "url": "${process.env.APP_URL || 'https://blueharmonypools.co.za'}",
        "logo": "${process.env.APP_URL || 'https://blueharmonypools.co.za'}/images/logo.png",
        "image": "${process.env.APP_URL || 'https://blueharmonypools.co.za'}/images/og-image.jpg",
        "description": "Professional pool lining, renovation, and maintenance services in Cape Town with Blue Skin technology.",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Cape Town",
            "addressLocality": "Cape Town",
            "addressRegion": "Western Cape",
            "addressCountry": "ZA"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": -33.9249,
            "longitude": 18.4241
        },
        "telephone": "+27-68-149-5893",
        "email": "edwinmwedzi19@gmail.com",
        "priceRange": "R-RRR",
        "openingHours": "Mo-Fr 08:00-18:00, Sa 09:00-16:00",
        "sameAs": [
            "https://www.facebook.com/blueharmonypools",
            "https://www.instagram.com/blueharmonypools",
            "https://twitter.com/blueharmonypools"
        ],
        "areaServed": [
            "Cape Town",
            "Southern Suburbs",
            "Northern Suburbs",
            "Atlantic Seaboard",
            "City Bowl",
            "Stellenbosch",
            "Paarl",
            "Somerset West"
        ],
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Pool Services Cape Town",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Blue Skin Pool Lining Cape Town",
                        "description": "Premium fiberglass pool lining with 10-year warranty in Cape Town"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Pool Renovation Cape Town",
                        "description": "Complete pool makeover services in Cape Town"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Pool Maintenance Cape Town",
                        "description": "Regular pool maintenance packages in Cape Town"
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Pool Resurfacing Cape Town",
                        "description": "Professional pool resurfacing in Cape Town"
                    }
                }
            ]
        }
    }
    </script>
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": "Blue Harmony Pools Cape Town",
        "image": "${process.env.APP_URL || 'https://blueharmonypools.co.za'}/images/hero-pool.jpg",
        "priceRange": "R-RRR",
        "telephone": "+27-68-149-5893",
        "email": "edwinmwedzi19@gmail.com",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Cape Town",
            "addressRegion": "Western Cape",
            "addressCountry": "ZA"
        },
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "87"
        }
    }
    </script>`;
    
    res.locals.schemaMarkup = schemaMarkup;
    res.render('index', {
        title: seoData['/'].title,
        description: seoData['/'].description,
        currentPath: '/'
    });
});

// ===== ABOUT PAGE WITH SCHEMA =====
router.get('/about', (req, res) => {
    const schemaMarkup = `
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "name": "About Blue Harmony Pools Cape Town",
        "description": "Learn about our story, mission, and commitment to quality pool services in Cape Town.",
        "mainEntity": {
            "@type": "Organization",
            "name": "Blue Harmony Pools Cape Town",
            "founder": "Edwin Mwedzi",
            "foundingDate": "2024",
            "foundingLocation": "Cape Town, South Africa",
            "email": "edwinmwedzi19@gmail.com",
            "telephone": "+27-68-149-5893",
            "description": "A new Cape Town pool company dedicated to quality, honesty, and customer satisfaction.",
            "areaServed": "Cape Town Metropolitan Area"
        }
    }
    </script>`;
    
    res.locals.schemaMarkup = schemaMarkup;
    res.render('about', {
        title: seoData['/about'].title,
        description: seoData['/about'].description,
        currentPath: '/about'
    });
});

// ===== SERVICES PAGE WITH COMPREHENSIVE SCHEMA =====
router.get('/services', (req, res) => {
    const schemaMarkup = `
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Blue Harmony Pools Cape Town Services",
        "description": "Complete range of professional pool services in Cape Town",
        "numberOfItems": 24,
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "item": {
                    "@type": "Service",
                    "name": "Blue Skin Pool Lining Cape Town",
                    "description": "Premium fiberglass pool lining with waterproof protection in Cape Town",
                    "provider": {
                        "@type": "Organization",
                        "name": "Blue Harmony Pools",
                        "email": "edwinmwedzi19@gmail.com",
                        "telephone": "+27-68-149-5893"
                    },
                    "serviceType": "Pool Lining",
                    "areaServed": "Cape Town",
                    "availableChannel": {
                        "@type": "ServiceChannel",
                        "serviceUrl": "${process.env.APP_URL || 'https://blueharmonypools.co.za'}/contact",
                        "servicePhone": "+27-68-149-5893"
                    }
                }
            },
            {
                "@type": "ListItem",
                "position": 2,
                "item": {
                    "@type": "Service",
                    "name": "Pool Renovations Cape Town",
                    "description": "Full pool makeover services in Cape Town",
                    "provider": "Blue Harmony Pools",
                    "serviceType": "Pool Renovation",
                    "areaServed": "Cape Town"
                }
            },
            {
                "@type": "ListItem",
                "position": 3,
                "item": {
                    "@type": "Service",
                    "name": "Pool Maintenance Cape Town",
                    "description": "Regular maintenance and chemical balancing in Cape Town",
                    "provider": "Blue Harmony Pools",
                    "serviceType": "Pool Maintenance",
                    "areaServed": "Cape Town"
                }
            },
            {
                "@type": "ListItem",
                "position": 4,
                "item": {
                    "@type": "Service",
                    "name": "Pool Resurfacing Cape Town",
                    "description": "Professional pool surface restoration in Cape Town",
                    "provider": "Blue Harmony Pools",
                    "serviceType": "Pool Resurfacing",
                    "areaServed": "Cape Town"
                }
            },
            {
                "@type": "ListItem",
                "position": 5,
                "item": {
                    "@type": "Service",
                    "name": "Emergency Pool Repairs Cape Town",
                    "description": "24/7 emergency repair service in Cape Town",
                    "provider": "Blue Harmony Pools",
                    "serviceType": "Emergency Pool Repair",
                    "areaServed": "Cape Town"
                }
            }
        ]
    }
    </script>`;
    
    res.locals.schemaMarkup = schemaMarkup;
    res.render('services', {
        title: seoData['/services'].title,
        description: seoData['/services'].description,
        currentPath: '/services'
    });
});

// ===== CONTACT PAGE WITH SCHEMA =====
router.get('/contact', (req, res) => {
    const schemaMarkup = `
    <script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        "name": "Contact Blue Harmony Pools Cape Town",
        "description": "Get in touch with us for free quotes and consultations in Cape Town",
        "mainEntity": {
            "@type": "Organization",
            "name": "Blue Harmony Pools Cape Town",
            "telephone": "+27-68-149-5893",
            "email": "edwinmwedzi19@gmail.com",
            "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+27-68-149-5893",
                "contactType": "customer service",
                "availableLanguage": ["English", "Afrikaans", "Xhosa"],
                "hoursAvailable": "Mo-Fr 08:00-18:00"
            }
        }
    }
    </script>`;
    
    res.locals.schemaMarkup = schemaMarkup;
    res.render('contact', {
        title: seoData['/contact'].title,
        description: seoData['/contact'].description,
        currentPath: '/contact',
        formData: {},
        errors: []
    });
});

// ===== CONTACT FORM SUBMISSION =====
router.post('/contact', [
    body('name').notEmpty().withMessage('Name is required').trim(),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('phone').notEmpty().withMessage('Phone number is required').trim(),
    body('message').notEmpty().withMessage('Message is required').trim()
], async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.render('contact', {
                title: seoData['/contact'].title,
                description: seoData['/contact'].description,
                currentPath: '/contact',
                formData: req.body,
                errors: errors.array()
            });
        }

        const { name, email, phone, service, message } = req.body;

        const contact = new Contact({
            name, email, phone,
            service: service || 'other',
            message
        });

        await contact.save();
        
        req.flash('success_msg', 'Thank you! Your message has been sent. We\'ll contact you within 24 hours.');
        res.redirect('/thanks');

    } catch (error) {
        console.error('Contact form error:', error);
        req.flash('error_msg', 'Something went wrong. Please try again.');
        res.redirect('/contact');
    }
});

// ===== THANK YOU PAGE =====
router.get('/thanks', (req, res) => {
    res.render('thanks', {
        title: seoData['/thanks'].title,
        description: seoData['/thanks'].description,
        currentPath: '/thanks',
        whatsappNumber: process.env.WHATSAPP_NUMBER || '27681495893'
    });
});

// ===== WHATSAPP DIRECT LINK =====
router.get('/whatsapp', (req, res) => {
    const message = req.query.message || 'Hi Blue Harmony Pools, I need assistance with my pool in Cape Town.';
    const whatsappUrl = `https://wa.me/${process.env.WHATSAPP_NUMBER || '27681495893'}?text=${encodeURIComponent(message)}`;
    res.redirect(whatsappUrl);
});

module.exports = router;